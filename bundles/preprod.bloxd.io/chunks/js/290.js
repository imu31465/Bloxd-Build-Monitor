export const id = 290;
export const ids = [290, 295];
export const modules = {
  56721: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(56655),
      QI = sI(43621);
    let TI = !1;

    function eI() {
      TI || (TI = !0, QI.b.prototype._sphericalPolynomialTargetSize = 0, QI.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(QI.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = WI.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((II => {
              this._texture._sphericalPolynomial = II, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(II) {
          this._texture && (this._texture._sphericalPolynomial = II)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  40346: (II, RI, sI) => {
    sI.d(RI, {
      Color3: () => WI.e,
      e: () => WI.f
    });
    var WI = sI(40354);
    (0, WI.i)()
  },
  40930: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(40938);
    class QI {
      static GetPlanes(II) {
        const RI = [];
        for (let sI = 0; sI < 6; sI++) RI.push(new WI.c(0, 0, 0, 0));
        return QI.GetPlanesToRef(II, RI), RI
      }
      static GetNearPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[2], RI.normal.y = sI[7] + sI[6], RI.normal.z = sI[11] + sI[10], RI.d = sI[15] + sI[14], RI.normalize()
      }
      static GetFarPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[2], RI.normal.y = sI[7] - sI[6], RI.normal.z = sI[11] - sI[10], RI.d = sI[15] - sI[14], RI.normalize()
      }
      static GetLeftPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[0], RI.normal.y = sI[7] + sI[4], RI.normal.z = sI[11] + sI[8], RI.d = sI[15] + sI[12], RI.normalize()
      }
      static GetRightPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[0], RI.normal.y = sI[7] - sI[4], RI.normal.z = sI[11] - sI[8], RI.d = sI[15] - sI[12], RI.normalize()
      }
      static GetTopPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[1], RI.normal.y = sI[7] - sI[5], RI.normal.z = sI[11] - sI[9], RI.d = sI[15] - sI[13], RI.normalize()
      }
      static GetBottomPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[1], RI.normal.y = sI[7] + sI[5], RI.normal.z = sI[11] + sI[9], RI.d = sI[15] + sI[13], RI.normalize()
      }
      static GetPlanesToRef(II, RI) {
        QI.GetNearPlaneToRef(II, RI[0]), QI.GetFarPlaneToRef(II, RI[1]), QI.GetLeftPlaneToRef(II, RI[2]), QI.GetRightPlaneToRef(II, RI[3]), QI.GetTopPlaneToRef(II, RI[4]), QI.GetBottomPlaneToRef(II, RI[5])
      }
      static IsPointInFrustum(II, RI) {
        for (let sI = 0; sI < 6; sI++)
          if (RI[sI].dotCoordinate(II) < 0) return !1;
        return !0
      }
    }
  },
  40938: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(40244);
    class QI {
      constructor(II, RI, sI, QI) {
        this.normal = new WI.n(II, RI, sI), this.d = QI
      }
      AeI() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new QI(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let II = this.normal.getHashCode();
        return II = 397 * II ^ this.d, II
      }
      normalize() {
        const II = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RI = 0;
        return 0 !== II && (RI = 1 / II), this.normal.x *= RI, this.normal.y *= RI, this.normal.z *= RI, this.d *= RI, this
      }
      transform(II) {
        const RI = QI._TmpMatrix;
        II.invertToRef(RI);
        const sI = RI.m,
          WI = this.normal.x,
          TI = this.normal.y,
          eI = this.normal.z,
          gI = this.d,
          MI = WI * sI[0] + TI * sI[1] + eI * sI[2] + gI * sI[3],
          OI = WI * sI[4] + TI * sI[5] + eI * sI[6] + gI * sI[7],
          lI = WI * sI[8] + TI * sI[9] + eI * sI[10] + gI * sI[11],
          AI = WI * sI[12] + TI * sI[13] + eI * sI[14] + gI * sI[15];
        return new QI(MI, OI, lI, AI)
      }
      dotCoordinate(II) {
        return this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z + this.d
      }
      copyFromPoints(II, RI, sI) {
        const WI = RI.x - II.x,
          QI = RI.y - II.y,
          TI = RI.z - II.z,
          eI = sI.x - II.x,
          gI = sI.y - II.y,
          MI = sI.z - II.z,
          OI = QI * MI - TI * gI,
          lI = TI * eI - WI * MI,
          AI = WI * gI - QI * eI,
          cI = Math.sqrt(OI * OI + lI * lI + AI * AI);
        let zI;
        return zI = 0 !== cI ? 1 / cI : 0, this.normal.x = OI * zI, this.normal.y = lI * zI, this.normal.z = AI * zI, this.d = -(this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z), this
      }
      isFrontFacingTo(II, RI) {
        return WI.n.Dot(this.normal, II) <= RI
      }
      signedDistanceTo(II) {
        return WI.n.Dot(II, this.normal) + this.d
      }
      static FromArray(II) {
        return new QI(II[0], II[1], II[2], II[3])
      }
      static FromPoints(II, RI, sI) {
        const WI = new QI(0, 0, 0, 0);
        return WI.copyFromPoints(II, RI, sI), WI
      }
      static FromPositionAndNormal(II, RI) {
        const sI = new QI(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(II, RI, sI)
      }
      static FromPositionAndNormalToRef(II, RI, sI) {
        return sI.normal.VV(RI), sI.normal.normalize(), sI.d = -II.dot(sI.normal), sI
      }
      static SignedDistanceToPlaneFromPositionAndNormal(II, RI, sI) {
        const QI = -(RI.x * II.x + RI.y * II.y + RI.z * II.z);
        return WI.n.Dot(sI, RI) + QI
      }
    }
    QI._TmpMatrix = WI.c.Identity()
  },
  40238: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Matrix: () => WI.c,
      Quaternion: () => WI.d,
      RegisterMathVector: () => WI.g,
      TmpVectors: () => WI.i,
      Vector2: () => WI.j,
      VJ: () => WI.n,
      Vector4: () => WI.r
    });
    var WI = sI(40244);
    (0, WI.g)()
  },
  41269: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      constructor(II, RI, sI, WI) {
        this.x = II, this.y = RI, this.width = sI, this.height = WI
      }
      toGlobal(II, RI) {
        return new WI(this.x * II, this.y * RI, this.width * II, this.height * RI)
      }
      toGlobalToRef(II, RI, sI) {
        return sI.x = this.x * II, sI.y = this.y * RI, sI.width = this.width * II, sI.height = this.height * RI, this
      }
      clone() {
        return new WI(this.x, this.y, this.width, this.height)
      }
    }
  },
  56655: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(43612),
      eI = sI(40249),
      gI = sI(40354);
    class MI {
      constructor(II, RI, sI, WI) {
        this.name = II, this.worldAxisForNormal = RI, this.worldAxisForFileX = sI, this.worldAxisForFileY = WI
      }
    }
    class OI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.rU()?.iJ().flushFramebuffer();
        const RI = II.getSize().width,
          sI = II._sphericalPolynomialTargetSize,
          WI = sI > 0 ? this._NearestPow2Floor(sI) : 0,
          QI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          TI = WI > 0 && WI < RI && QI,
          eI = TI ? Math.max(0, Math.round(Math.log2(RI / WI))) : 0,
          gI = TI ? Math.max(1, Math.floor(RI / Math.pow(2, eI))) : RI,
          MI = II.readPixels(0, eI, void 0, !1),
          OI = II.readPixels(1, eI, void 0, !1);
        let lI, AI;
        II.isRenderTarget ? (lI = II.readPixels(3, eI, void 0, !1), AI = II.readPixels(2, eI, void 0, !1)) : (lI = II.readPixels(2, eI, void 0, !1), AI = II.readPixels(3, eI, void 0, !1));
        const cI = II.readPixels(4, eI, void 0, !1),
          zI = II.readPixels(5, eI, void 0, !1),
          JI = II.gammaSpace,
          qI = WI > 0 && WI < RI && !TI;
        return new Promise((II => {
          Promise.all([OI, MI, lI, AI, cI, zI]).then((sI => {
            let [QI, TI, eI, MI, OI, lI] = sI, AI = gI;
            if (qI) {
              const II = 4;
              QI = this._DownsampleFace(QI, RI, WI, II), TI = this._DownsampleFace(TI, RI, WI, II), eI = this._DownsampleFace(eI, RI, WI, II), MI = this._DownsampleFace(MI, RI, WI, II), OI = this._DownsampleFace(OI, RI, WI, II), lI = this._DownsampleFace(lI, RI, WI, II), AI = WI
            }
            const cI = {
              size: AI,
              right: TI,
              left: QI,
              up: eI,
              down: MI,
              front: OI,
              back: lI,
              format: 5,
              type: QI instanceof Float32Array ? 1 : 0,
              gammaSpace: JI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(cI))
          }))
        }))
      }
      static _AreaElement(II, RI) {
        return Math.atan2(II * RI, Math.sqrt(II * II + RI * RI + 1))
      }
      static _DownsampleFace(II, RI, sI, WI) {
        const QI = II instanceof Float32Array ? II : Float32Array.from(II),
          TI = sI * sI * WI,
          eI = new Float32Array(TI),
          gI = RI / sI,
          MI = 1 / (gI * gI);
        for (let lI = 0; lI < sI; lI++) {
          const II = Math.floor(lI * gI),
            TI = Math.floor((lI + 1) * gI);
          for (let OI = 0; OI < sI; OI++) {
            const AI = Math.floor(OI * gI),
              cI = Math.floor((OI + 1) * gI),
              zI = (lI * sI + OI) * WI;
            for (let sI = 0; sI < WI; sI++) {
              let gI = 0;
              for (let eI = II; eI < TI; eI++)
                for (let II = AI; II < cI; II++) gI += QI[(eI * RI + II) * WI + sI];
              eI[zI + sI] = gI * MI
            }
          }
        }
        if (II instanceof Float32Array) return eI;
        const OI = new(0, II.constructor)(TI);
        for (let lI = 0; lI < TI; lI++) OI[lI] = eI[lI] + .5 | 0;
        return OI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = RI > 0 ? this._NearestPow2Floor(RI) : 0;
        if (sI > 0 && II.size > sI) {
          const RI = 5 === II.format ? 4 : 3,
            WI = ["right", "left", "up", "down", "front", "back"],
            QI = {};
          for (const TI of WI) QI[TI] = this._DownsampleFace(II[TI], II.size, sI, RI);
          II = {
            ...II,
            ...QI,
            size: sI
          }
        }
        const WI = new TI.d;
        let MI = 0;
        const OI = 2 / II.size,
          lI = OI,
          AI = .5 * OI,
          cI = AI - 1;
        for (let TI = 0; TI < 6; TI++) {
          const RI = this._FileFaces[TI],
            sI = II[RI.name];
          let zI = cI;
          const JI = 5 === II.format ? 4 : 3;
          for (let TI = 0; TI < II.size; TI++) {
            let qI = cI;
            for (let lI = 0; lI < II.size; lI++) {
              const cI = RI.worldAxisForFileX.scale(qI).add(RI.worldAxisForFileY.scale(zI)).add(RI.worldAxisForNormal);
              cI.normalize();
              const XI = this._AreaElement(qI - AI, zI - AI) - this._AreaElement(qI - AI, zI + AI) - this._AreaElement(qI + AI, zI - AI) + this._AreaElement(qI + AI, zI + AI);
              let wI = sI[TI * II.size * JI + lI * JI + 0],
                EI = sI[TI * II.size * JI + lI * JI + 1],
                kI = sI[TI * II.size * JI + lI * JI + 2];
              isNaN(wI) && (wI = 0), isNaN(EI) && (EI = 0), isNaN(kI) && (kI = 0), 0 === II.type && (wI /= 255, EI /= 255, kI /= 255), II.gammaSpace && (wI = Math.pow((0, QI.Clamp)(wI), eI.g), EI = Math.pow((0, QI.Clamp)(EI), eI.g), kI = Math.pow((0, QI.Clamp)(kI), eI.g));
              const bI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(wI, EI, kI);
                if (II > bI) {
                  const RI = bI / II;
                  wI *= RI, EI *= RI, kI *= RI
                }
              } else wI = (0, QI.Clamp)(wI, 0, bI), EI = (0, QI.Clamp)(EI, 0, bI), kI = (0, QI.Clamp)(kI, 0, bI);
              const xI = new gI.e(wI, EI, kI);
              WI.addLight(cI, xI, XI), MI += XI, qI += OI
            }
            zI += lI
          }
        }
        const zI = 6 * (4 * Math.PI) / 6 / MI;
        return WI.scaleInPlace(zI), WI.convertIncidentRadianceToIrradiance(), WI.convertIrradianceToLambertianRadiance(), TI.f.FromHarmonics(WI)
      }
    }
    OI._FileFaces = [new MI("right", new WI.n(1, 0, 0), new WI.n(0, 0, -1), new WI.n(0, -1, 0)), new MI("left", new WI.n(-1, 0, 0), new WI.n(0, 0, 1), new WI.n(0, -1, 0)), new MI("up", new WI.n(0, 1, 0), new WI.n(1, 0, 0), new WI.n(0, 0, 1)), new MI("down", new WI.n(0, -1, 0), new WI.n(1, 0, 0), new WI.n(0, 0, -1)), new MI("front", new WI.n(0, 0, 1), new WI.n(1, 0, 0), new WI.n(0, -1, 0)), new MI("back", new WI.n(0, 0, -1), new WI.n(-1, 0, 0), new WI.n(0, -1, 0))], OI.MAX_HDRI_VALUE = 4096, OI.PRESERVE_CLAMPED_COLORS = !1
  },
  56532: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI.h,
      e: () => WI.l
    });
    var WI = sI(43673);
    (0, WI.r)()
  },
  41089: (II, RI, sI) => {
    function WI() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (II => {
        const RI = 16 * Math.random() | 0;
        return ("x" === II ? RI : 3 & RI | 8).toString(16)
      }))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  56694: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(56678),
      QI = sI(56700);
    class TI {
      static ExpandRGBDTexture(II) {
        const RI = II._texture;
        if (!RI || !II.isRGBD) return;
        const QI = RI.iJ(),
          TI = QI.getCaps(),
          eI = RI.isReady;
        let gI = !1;
        TI.textureHalfFloatRender && TI.textureHalfFloatLinearFiltering ? (gI = !0, RI.type = 2) : TI.textureFloatRender && TI.textureFloatLinearFiltering && (gI = !0, RI.type = 1), gI && (RI.isReady = !1, RI._isRGBD = !1, RI.invertY = !1);
        const MI = async () => {
          const TI = QI.isWebGPU,
            eI = TI ? 1 : 0;
          RI.isReady = !1, TI ? await sI.e(695).then((() => sI(67219))) : await sI.e(677).then((() => sI(67228)));
          const gI = new WI.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, QI, !1, void 0, RI.type, void 0, null, !1, void 0, eI);
          gI.externalTextureSamplerBinding = !0;
          const MI = QI.createRenderTargetTexture(RI.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: RI.samplingMode,
            type: RI.type,
            format: 5
          });
          gI.onEffectCreatedObservable.addOnce((sI => {
            sI.executeWhenCompiled((() => {
              gI.onApply = II => {
                II._bindTexture("textureSampler", RI), II.setFloat2("scale", 1, 1)
              }, II.rU()?.postProcessManager.directRender([gI], MI, !0), QI.restoreDefaultFramebuffer(), QI._releaseTexture(RI), gI && gI.dispose(), MI._swapAndDie(RI), RI.isReady = !0
            }))
          }))
        };
        gI && (eI ? MI() : II.onLoadObservable.addOnce(MI))
      }
      static async EncodeTextureToRGBD(II, RI) {
        let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return RI.iJ().isWebGPU ? await sI.e(696).then((() => sI(67245))) : await sI.e(678).then((() => sI(67240))), await (0, QI.d)("rgbdEncode", II, RI, WI, 1, 5)
      }
    }
  },
  67044: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AsyncLoop: () => WI.c,
      RegisterTools: () => WI.g,
      Tools: () => WI.j,
      className: () => WI.m
    });
    var WI = sI(43721);
    (0, WI.g)()
  },
  56735: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    class WI {
      constructor(II) {
        this._pendingActions = new Array, this._workerInfos = II.map((II => ({
          workerPromise: Promise.resolve(II),
          idle: !0
        })))
      }
      dispose() {
        for (const II of this._workerInfos) II.workerPromise.then((II => {
          II.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(II) {
        this._executeOnIdleWorker(II) || this._pendingActions.push(II)
      }
      _executeOnIdleWorker(II) {
        for (const RI of this._workerInfos)
          if (RI.idle) return this._execute(RI, II), !0;
        return !1
      }
      _execute(II, RI) {
        II.idle = !1, II.workerPromise.then((sI => {
          RI(sI, (() => {
            const RI = this._pendingActions.shift();
            RI ? this._execute(II, RI) : II.idle = !0
          }))
        }))
      }
    }
    class QI extends WI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI.DefaultOptions;
        super([]), this._maxWorkers = II, this._createWorkerAsync = RI, this._options = sI
      }
      push(II) {
        if (!this._executeOnIdleWorker(II))
          if (this._workerInfos.length < this._maxWorkers) {
            const RI = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(RI), this._execute(RI, II)
          } else this._pendingActions.push(II)
      }
      _execute(II, RI) {
        II.timeoutId && (clearTimeout(II.timeoutId), delete II.timeoutId), super._execute(II, ((sI, WI) => {
          RI(sI, (() => {
            WI(), II.idle && (II.timeoutId = setTimeout((() => {
              II.workerPromise.then((II => {
                II.terminate()
              }));
              const RI = this._workerInfos.indexOf(II); - 1 !== RI && this._workerInfos.splice(RI, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    QI.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67082: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AbstractThreeMfSerializer: () => Ng,
      BVHExporter: () => re,
      ContentTypeFileName: () => qg,
      DefaultXmlSerializerFormatOptions: () => Ye,
      DefaultXmlSerializerNumberOptions: () => fe,
      EXT_lights_area: () => EQ,
      EXT_mesh_gpu_instancing: () => BW,
      EXT_texture_avif: () => ee,
      EXT_texture_webp: () => se,
      GLTF2Export: () => mW,
      GLTFData: () => OI,
      GetXmlFieldMeta: () => me,
      GetXmlName: () => Ve,
      IsQualifiedName: () => de,
      KHR_draco_mesh_compression: () => hW,
      KHR_interactivity: () => AQ,
      KHR_lights_punctual: () => gQ,
      KHR_materials_anisotropy: () => SQ,
      KHR_materials_clearcoat: () => rQ,
      KHR_materials_coat: () => CQ,
      KHR_materials_diffuse_roughness: () => VT,
      KHR_materials_diffuse_transmission: () => BQ,
      KHR_materials_dispersion: () => UQ,
      KHR_materials_emissive_strength: () => aQ,
      KHR_materials_fuzz: () => cT,
      KHR_materials_ior: () => hQ,
      KHR_materials_iridescence: () => WT,
      KHR_materials_openpbr: () => fT,
      KHR_materials_sheen: () => gT,
      KHR_materials_specular: () => XT,
      KHR_materials_transmission: () => bT,
      KHR_materials_unlit: () => vT,
      KHR_materials_volume: () => jT,
      KHR_materials_volume_scatter: () => CT,
      KHR_texture_basisu: () => yT,
      KHR_texture_transform: () => uT,
      Known3mfRelationshipTypes: () => Xg,
      KnownI3mfContentType: () => lg,
      Matrix3d: () => Sg,
      MatrixFormatter: () => Hg,
      ModelFileName: () => zg,
      NumberFormatter: () => ue,
      OBJExport: () => eI,
      Object3dDirName: () => cg,
      OpenXmlContentTypesNamespace: () => Mg,
      OpenXmlRelationshipsNamespace: () => Og,
      RegisterEXT_lights_area: () => bQ,
      RegisterEXT_mesh_gpu_instancing: () => fW,
      RegisterEXT_texture_avif: () => Me,
      RegisterEXT_texture_webp: () => Qe,
      RegisterKHR_draco_mesh_compression: () => RQ,
      RegisterKHR_interactivity: () => zQ,
      RegisterKHR_lights_punctual: () => OQ,
      RegisterKHR_materials_anisotropy: () => pQ,
      RegisterKHR_materials_clearcoat: () => jQ,
      RegisterKHR_materials_coat: () => iQ,
      RegisterKHR_materials_diffuse_roughness: () => BT,
      RegisterKHR_materials_diffuse_transmission: () => fQ,
      RegisterKHR_materials_dispersion: () => uQ,
      RegisterKHR_materials_emissive_strength: () => PQ,
      RegisterKHR_materials_fuzz: () => JT,
      RegisterKHR_materials_ior: () => RT,
      RegisterKHR_materials_iridescence: () => TT,
      RegisterKHR_materials_openpbr: () => UT,
      RegisterKHR_materials_sheen: () => OT,
      RegisterKHR_materials_specular: () => ET,
      RegisterKHR_materials_transmission: () => ST,
      RegisterKHR_materials_unlit: () => rT,
      RegisterKHR_materials_volume: () => ZT,
      RegisterKHR_materials_volume_scatter: () => iT,
      RegisterKHR_texture_basisu: () => Ie,
      RegisterKHR_texture_transform: () => aT,
      RelationshipDirName: () => Ag,
      RelationshipFileName: () => Jg,
      ResolveFormatOptions: () => Ge,
      ResolveNumberOptions: () => Ue,
      STLExport: () => Oe,
      ST_ObjectType: () => gg,
      ST_Unit: () => eg,
      StringXmlWriter: () => sg,
      ThreeDimModelNamespace: () => Qg,
      ThreeMf: () => ag,
      ThreeMfBase: () => Vg,
      ThreeMfBaseMaterials: () => mg,
      ThreeMfBuild: () => Dg,
      ThreeMfComponent: () => ig,
      ThreeMfComponents: () => Fg,
      ThreeMfComponentsBuilder: () => fg,
      ThreeMfContentType: () => Eg,
      ThreeMfContentTypes: () => wg,
      ThreeMfDocument: () => xg,
      ThreeMfDocumentBuilder: () => ug,
      ThreeMfItem: () => Bg,
      ThreeMfMaterialBuilder: () => Ug,
      ThreeMfMesh: () => jg,
      ThreeMfMeshBuilder: () => Yg,
      ThreeMfMeta: () => vg,
      ThreeMfMetadataGroup: () => Kg,
      ThreeMfModel: () => pg,
      ThreeMfModelBuilder: () => Gg,
      ThreeMfObject: () => dg,
      ThreeMfObjectBuilder: () => tg,
      ThreeMfRelationship: () => bg,
      ThreeMfRelationships: () => kg,
      ThreeMfResources: () => rg,
      ThreeMfSerializer: () => yg,
      ThreeMfSerializerGlobalConfiguration: () => og,
      ThreeMfTriangle: () => Cg,
      ThreeMfTriangles: () => Lg,
      ThreeMfVertex: () => Zg,
      ThreeMfVertices: () => ng,
      ToQualifiedString: () => te,
      TokenType: () => Ig,
      TriangleSetsNamespace: () => Tg,
      USDZExportAsync: () => ve,
      Utf8XmlWriterToBytes: () => Wg,
      XmlAttr: () => Fe,
      XmlBuilder: () => Rg,
      XmlElem: () => ie,
      XmlIgnore: () => Ce,
      XmlName: () => Le,
      XmlNameToParts: () => Be,
      XmlSerializer: () => ye,
      _ConvertToGLTFPBRMetallicRoughness: () => Ks,
      _SolveMetallic: () => vs,
      __IGLTFExporterExtension: () => gI
    });
    var WI = sI(40238),
      QI = sI(67044),
      TI = sI(43932);
    class eI {
      static OBJ(II, RI, sI, eI) {
        const gI = [];
        let MI = 1,
          OI = 1;
        RI && (sI || (sI = "mat"), gI.push("mtllib " + sI + ".mtl"));
        for (let lI = 0; lI < II.length; lI++) {
          const sI = II[lI],
            AI = sI.name || `mesh${lI}}`;
          gI.push(`o ${AI}`);
          let cI = null;
          if (eI) {
            const II = sI.computeWorldMatrix(!0);
            cI = new WI.Matrix, II.invertToRef(cI), sI.bakeTransformIntoVertices(II)
          }
          if (RI) {
            const II = sI.material;
            II && gI.push("usemtl " + II.id)
          }
          const zI = sI.geometry;
          if (!zI) {
            QI.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const JI = zI.getVerticesData("position"),
            qI = zI.getVerticesData("normal"),
            XI = zI.getVerticesData("uv"),
            wI = zI.ceI();
          let EI = 0,
            kI = 0;
          if (!JI || !wI) {
            QI.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const bI = II[0].rU().useRightHandedSystem ? 1 : -1;
          for (let II = 0; II < JI.length; II += 3) gI.push("v " + JI[II] * bI + " " + JI[II + 1] + " " + JI[II + 2]), EI++;
          if (null != qI)
            for (let II = 0; II < qI.length; II += 3) gI.push("vn " + qI[II] * bI + " " + qI[II + 1] + " " + qI[II + 2]);
          if (null != XI)
            for (let II = 0; II < XI.length; II += 2) gI.push("vt " + XI[II] + " " + XI[II + 1]), kI++;
          const xI = ["", "", ""],
            SI = (sI.material || sI.rU().defaultMaterial)._getEffectiveOrientation(sI),
            [HI, pI] = SI === TI.d.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let II = 0; II < wI.length; II += 3) {
            const RI = [String(wI[II] + MI), String(wI[II + HI] + MI), String(wI[II + pI] + MI)],
              sI = [String(wI[II] + OI), String(wI[II + HI] + OI), String(wI[II + pI] + OI)],
              WI = RI,
              QI = null != XI ? sI : xI,
              TI = null != qI ? RI : xI;
            gI.push("f " + WI[0] + "/" + QI[0] + "/" + TI[0] + " " + WI[1] + "/" + QI[1] + "/" + TI[1] + " " + WI[2] + "/" + QI[2] + "/" + TI[2])
          }
          eI && cI && sI.bakeTransformIntoVertices(cI), MI += EI, OI += kI
        }
        return gI.join("\n")
      }
      static MTL(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const sI = [],
          WI = II.material;
        sI.push("newmtl " + RI), sI.push("  Ns " + WI.specularPower.toFixed(4)), sI.push("  Ni 1.5000"), sI.push("  d " + WI.alpha.toFixed(4)), sI.push("  Tr 0.0000"), sI.push("  Tf 1.0000 1.0000 1.0000"), sI.push("  illum 2"), sI.push("  Ka " + WI.ambientColor.r.toFixed(4) + " " + WI.ambientColor.g.toFixed(4) + " " + WI.ambientColor.b.toFixed(4)), sI.push("  Kd " + WI.diffuseColor.r.toFixed(4) + " " + WI.diffuseColor.g.toFixed(4) + " " + WI.diffuseColor.b.toFixed(4)), sI.push("  Ks " + WI.specularColor.r.toFixed(4) + " " + WI.specularColor.g.toFixed(4) + " " + WI.specularColor.b.toFixed(4)), sI.push("  Ke " + WI.emissiveColor.r.toFixed(4) + " " + WI.emissiveColor.g.toFixed(4) + " " + WI.emissiveColor.b.toFixed(4));
        WI.ambientTexture && sI.push("  map_Ka " + WI.ambientTexture.name), WI.diffuseTexture && sI.push("  map_Kd " + WI.diffuseTexture.name), WI.specularTexture && sI.push("  map_Ks " + WI.specularTexture.name), WI.bumpTexture && sI.push("  map_bump -imfchan z " + WI.bumpTexture.name), WI.opacityTexture && sI.push("  map_d " + WI.opacityTexture.name);
        return sI.join("\n")
      }
    }
    var gI = 0,
      MI = sI(56532);
    class OI {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const II in this.files) {
          const RI = this.files[II],
            sI = new Blob([RI], {
              type: (0, MI.b)(II)
            });
          QI.Tools.Download(sI, II)
        }
      }
    }
    var lI = sI(44778),
      AI = sI(44713),
      cI = sI(56528),
      zI = sI(44729),
      JI = sI(43448),
      qI = sI(40261),
      XI = sI(40346),
      wI = sI(40271);
    const EI = wI.HighestCommonFactor,
      kI = {
        ...wI,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: EI
      };
    var bI = sI(56700),
      xI = sI(44751),
      SI = sI(56480),
      HI = sI(56486),
      pI = sI(56713);
    (0, pI.RegisterDumpTools)();
    var vI = sI(43623),
      KI = sI(43626),
      rI = sI(41907),
      dI = sI(43738),
      jI = sI(44123),
      nI = sI(56694);
    let ZI = 0;
    const LI = (II, RI, sI, WI) => {
        if (!II[sI]) {
          const QI = II.useDelayedTextureLoading;
          II.useDelayedTextureLoading = !1;
          const TI = II._blockEntityCollection;
          II._blockEntityCollection = !1;
          const eI = jI.d.CreateFromBase64String(RI, WI + ZI++, II, !0, !1, jI.d.BILINEAR_SAMPLINGMODE);
          II._blockEntityCollection = TI;
          const gI = II.iJ().getLoadedTexturesCache(),
            MI = gI.indexOf(eI.getInternalTexture()); - 1 !== MI && gI.splice(MI, 1), eI.isRGBD = !0, eI.wrapU = jI.d.CLAMP_ADDRESSMODE, eI.wrapV = jI.d.CLAMP_ADDRESSMODE, II[sI] = eI, II.useDelayedTextureLoading = QI, nI.c.ExpandRGBDTexture(eI);
          const OI = II.iJ().FJ.add((() => {
            eI.isRGBD = !0;
            const RI = II.onBeforeRenderObservable.add((() => {
              eI.isReady() && (II.onBeforeRenderObservable.remove(RI), nI.c.ExpandRGBDTexture(eI))
            }))
          }));
          II.aU.add((() => {
            II.iJ().FJ.remove(OI)
          }))
        }
        return II[sI]
      },
      CI = II => LI(II, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      FI = II => LI(II, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      iI = II => LI(II, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var mI = sI(43714),
      VI = sI(40244),
      DI = sI(43774),
      BI = sI(43927),
      tI = sI(44016);
    class fI extends BI.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let YI = (() => {
      var II, RI, sI, WI, QI, TI, eI, gI, MI, OI;
      let lI, AI, cI, zI, JI, qI, XI, wI, EI, kI = tI.c,
        bI = [],
        xI = [],
        SI = [],
        HI = [],
        pI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [];
      return II = class extends kI {
        get useEnergyConservation() {
          return (0, vI.d)(this, RI, "f")
        }
        set useEnergyConservation(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, vI.d)(this, sI, "f")
        }
        set useSmithVisibilityHeightCorrelated(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get useSphericalHarmonics() {
          return (0, vI.d)(this, WI, "f")
        }
        set useSphericalHarmonics(II) {
          (0, vI.h)(this, WI, II, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, vI.d)(this, QI, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(II) {
          (0, vI.h)(this, QI, II, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, vI.d)(this, TI, "f")
        }
        set mixIblRadianceWithIrradiance(II) {
          (0, vI.h)(this, TI, II, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, vI.d)(this, eI, "f")
        }
        set useLegacySpecularEnergyConservation(II) {
          (0, vI.h)(this, eI, II, "f")
        }
        get baseDiffuseModel() {
          return (0, vI.d)(this, gI, "f")
        }
        set baseDiffuseModel(II) {
          (0, vI.h)(this, gI, II, "f")
        }
        get dielectricSpecularModel() {
          return (0, vI.d)(this, MI, "f")
        }
        set dielectricSpecularModel(II) {
          (0, vI.h)(this, MI, II, "f")
        }
        get conductorSpecularModel() {
          return (0, vI.d)(this, OI, "f")
        }
        set conductorSpecularModel(II) {
          (0, vI.h)(this, OI, II, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(lI) {
          let AI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(lI, "PBRBRDF", 90, new fI, AI), this._useEnergyConservation = II.DEFAULT_USE_ENERGY_CONSERVATION, RI.set(this, (0, vI.l)(this, bI, II.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, vI.l)(this, xI), II.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), sI.set(this, (0, vI.l)(this, SI, II.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, vI.l)(this, HI), II.DEFAULT_USE_SPHERICAL_HARMONICS), WI.set(this, (0, vI.l)(this, pI, II.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, vI.l)(this, rI), II.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), QI.set(this, (0, vI.l)(this, dI, II.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, vI.l)(this, jI), II.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), TI.set(this, (0, vI.l)(this, nI, II.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, vI.l)(this, ZI), II.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), eI.set(this, (0, vI.l)(this, LI, II.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, vI.l)(this, CI), II.DEFAULT_DIFFUSE_MODEL), gI.set(this, (0, vI.l)(this, FI, II.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, vI.l)(this, iI), II.DEFAULT_DIELECTRIC_SPECULAR_MODEL), MI.set(this, (0, vI.l)(this, mI, II.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, vI.l)(this, VI), II.DEFAULT_CONDUCTOR_SPECULAR_MODEL), OI.set(this, (0, vI.l)(this, DI, II.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, vI.l)(this, BI), this._internalMarkAllSubMeshesAsMiscDirty = lI._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(II) {
          II.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, II.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, II.SPHERICAL_HARMONICS = this._useSphericalHarmonics, II.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, II.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, II.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, II.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, II.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, II.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, QI = new WeakMap, TI = new WeakMap, eI = new WeakMap, gI = new WeakMap, MI = new WeakMap, OI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(kI[Symbol.metadata] ?? null) : void 0;
        lI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], AI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], cI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], zI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], JI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], qI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], XI = [(0, KI.D)("baseDiffuseModel"), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], wI = [(0, KI.D)("dielectricSpecularModel"), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], EI = [(0, KI.D)("conductorSpecularModel"), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], (0, vI.k)(II, null, lI, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: II => "useEnergyConservation" in II,
            get: II => II.useEnergyConservation,
            set: (II, RI) => {
              II.useEnergyConservation = RI
            }
          },
          metadata: RI
        }, bI, xI), (0, vI.k)(II, null, AI, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: II => "useSmithVisibilityHeightCorrelated" in II,
            get: II => II.useSmithVisibilityHeightCorrelated,
            set: (II, RI) => {
              II.useSmithVisibilityHeightCorrelated = RI
            }
          },
          metadata: RI
        }, SI, HI), (0, vI.k)(II, null, cI, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: II => "useSphericalHarmonics" in II,
            get: II => II.useSphericalHarmonics,
            set: (II, RI) => {
              II.useSphericalHarmonics = RI
            }
          },
          metadata: RI
        }, pI, rI), (0, vI.k)(II, null, zI, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: II => "useSpecularGlossinessInputEnergyConservation" in II,
            get: II => II.useSpecularGlossinessInputEnergyConservation,
            set: (II, RI) => {
              II.useSpecularGlossinessInputEnergyConservation = RI
            }
          },
          metadata: RI
        }, dI, jI), (0, vI.k)(II, null, JI, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: II => "mixIblRadianceWithIrradiance" in II,
            get: II => II.mixIblRadianceWithIrradiance,
            set: (II, RI) => {
              II.mixIblRadianceWithIrradiance = RI
            }
          },
          metadata: RI
        }, nI, ZI), (0, vI.k)(II, null, qI, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: II => "useLegacySpecularEnergyConservation" in II,
            get: II => II.useLegacySpecularEnergyConservation,
            set: (II, RI) => {
              II.useLegacySpecularEnergyConservation = RI
            }
          },
          metadata: RI
        }, LI, CI), (0, vI.k)(II, null, XI, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: II => "baseDiffuseModel" in II,
            get: II => II.baseDiffuseModel,
            set: (II, RI) => {
              II.baseDiffuseModel = RI
            }
          },
          metadata: RI
        }, FI, iI), (0, vI.k)(II, null, wI, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: II => "dielectricSpecularModel" in II,
            get: II => II.dielectricSpecularModel,
            set: (II, RI) => {
              II.dielectricSpecularModel = RI
            }
          },
          metadata: RI
        }, mI, VI), (0, vI.k)(II, null, EI, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: II => "conductorSpecularModel" in II,
            get: II => II.conductorSpecularModel,
            set: (II, RI) => {
              II.conductorSpecularModel = RI
            }
          },
          metadata: RI
        }, DI, BI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II.DEFAULT_USE_ENERGY_CONSERVATION = !0, II.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, II.DEFAULT_USE_SPHERICAL_HARMONICS = !0, II.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, II.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, II.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, II.DEFAULT_DIFFUSE_MODEL = 0, II.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, II.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, II
    })();
    var UI = sI(43915),
      GI = sI(40354),
      uI = sI(43921),
      NI = sI(43746),
      aI = sI(43993),
      oI = sI(43985),
      PI = sI(44e3),
      yI = sI(43974);
    class hI extends BI.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let IR = (() => {
      var II, RI, sI, WI, QI, TI, eI, gI, MI, OI;
      let lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI = tI.c,
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [],
        DI = [],
        BI = [],
        fI = [],
        YI = [],
        UI = [],
        uI = [],
        NI = [],
        aI = [],
        PI = [],
        IR = [],
        RR = [],
        sR = [],
        WR = [],
        QR = [],
        TR = [],
        eR = [],
        gR = [];
      return II = class extends pI {
        get isEnabled() {
          return (0, vI.d)(this, RI, "f")
        }
        set isEnabled(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        get indexOfRefraction() {
          return (0, vI.d)(this, sI, "f")
        }
        set indexOfRefraction(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get texture() {
          return (0, vI.d)(this, WI, "f")
        }
        set texture(II) {
          (0, vI.h)(this, WI, II, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, vI.d)(this, QI, "f")
        }
        set useRoughnessFromMainTexture(II) {
          (0, vI.h)(this, QI, II, "f")
        }
        get textureRoughness() {
          return (0, vI.d)(this, TI, "f")
        }
        set textureRoughness(II) {
          (0, vI.h)(this, TI, II, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, vI.d)(this, eI, "f")
        }
        set remapF0OnInterfaceChange(II) {
          (0, vI.h)(this, eI, II, "f")
        }
        get bumpTexture() {
          return (0, vI.d)(this, gI, "f")
        }
        set bumpTexture(II) {
          (0, vI.h)(this, gI, II, "f")
        }
        get isTintEnabled() {
          return (0, vI.d)(this, MI, "f")
        }
        set isTintEnabled(II) {
          (0, vI.h)(this, MI, II, "f")
        }
        get tintTexture() {
          return (0, vI.d)(this, OI, "f")
        }
        set tintTexture(II) {
          (0, vI.h)(this, OI, II, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(lI) {
          let AI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(lI, "PBRClearCoat", 100, new hI, AI), this._isEnabled = !1, RI.set(this, (0, vI.l)(this, rI, !1)), this.intensity = ((0, vI.l)(this, dI), (0, vI.l)(this, jI, 1)), this.roughness = ((0, vI.l)(this, nI), (0, vI.l)(this, ZI, 0)), this._indexOfRefraction = ((0, vI.l)(this, LI), II._DefaultIndexOfRefraction), sI.set(this, (0, vI.l)(this, CI, II._DefaultIndexOfRefraction)), this._texture = ((0, vI.l)(this, FI), null), WI.set(this, (0, vI.l)(this, iI, null)), this._useRoughnessFromMainTexture = ((0, vI.l)(this, mI), !0), QI.set(this, (0, vI.l)(this, VI, !0)), this._textureRoughness = ((0, vI.l)(this, DI), null), TI.set(this, (0, vI.l)(this, BI, null)), this._remapF0OnInterfaceChange = ((0, vI.l)(this, fI), !0), eI.set(this, (0, vI.l)(this, YI, !0)), this._bumpTexture = ((0, vI.l)(this, UI), null), gI.set(this, (0, vI.l)(this, uI, null)), this._isTintEnabled = ((0, vI.l)(this, NI), !1), MI.set(this, (0, vI.l)(this, aI, !1)), this.tintColor = ((0, vI.l)(this, PI), (0, vI.l)(this, IR, GI.e.White())), this.tintColorAtDistance = ((0, vI.l)(this, RR), (0, vI.l)(this, sR, 1)), this.tintThickness = ((0, vI.l)(this, WR), (0, vI.l)(this, QR, 1)), this._tintTexture = ((0, vI.l)(this, TR), null), OI.set(this, (0, vI.l)(this, eR, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vI.l)(this, gR), this._internalMarkAllSubMeshesAsTexturesDirty = lI._dirtyCallbacks[1]
        }
        isReadyForSubMesh(II, RI, sI) {
          if (!this._isEnabled) return !0;
          const WI = this._material._disableBumpMap;
          if (II._areTexturesDirty && RI.texturesEnabled) {
            if (this._texture && oI.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && oI.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (sI.getCaps().standardDerivatives && this._bumpTexture && oI.e.ClearCoatBumpTextureEnabled && !WI && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && oI.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(RI, sI) {
          this._isEnabled ? (RI.CLEARCOAT = !0, RI.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, RI.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, RI._areTexturesDirty && sI.texturesEnabled && (this._texture && oI.e.ClearCoatTextureEnabled ? (0, yI.bb)(this._texture, RI, "CLEARCOAT_TEXTURE") : RI.CLEARCOAT_TEXTURE = !1, this._textureRoughness && oI.e.ClearCoatTextureEnabled ? (0, yI.bb)(this._textureRoughness, RI, "CLEARCOAT_TEXTURE_ROUGHNESS") : RI.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && oI.e.ClearCoatBumpTextureEnabled ? (0, yI.bb)(this._bumpTexture, RI, "CLEARCOAT_BUMP") : RI.CLEARCOAT_BUMP = !1, RI.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === II._DefaultIndexOfRefraction, this._isTintEnabled ? (RI.CLEARCOAT_TINT = !0, this._tintTexture && oI.e.ClearCoatTintTextureEnabled ? ((0, yI.bb)(this._tintTexture, RI, "CLEARCOAT_TINT_TEXTURE"), RI.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : RI.CLEARCOAT_TINT_TEXTURE = !1) : (RI.CLEARCOAT_TINT = !1, RI.CLEARCOAT_TINT_TEXTURE = !1))) : (RI.CLEARCOAT = !1, RI.CLEARCOAT_TEXTURE = !1, RI.CLEARCOAT_TEXTURE_ROUGHNESS = !1, RI.CLEARCOAT_BUMP = !1, RI.CLEARCOAT_TINT = !1, RI.CLEARCOAT_TINT_TEXTURE = !1, RI.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, RI.CLEARCOAT_DEFAULTIOR = !1, RI.CLEARCOAT_TEXTUREDIRECTUV = 0, RI.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, RI.CLEARCOAT_BUMPDIRECTUV = 0, RI.CLEARCOAT_REMAP_F0 = !1, RI.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, RI.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(II, RI, sI, WI) {
          if (!this._isEnabled) return;
          const QI = WI.materialDefines,
            TI = this._material.isFrozen,
            eI = this._material._disableBumpMap,
            gI = this._material._invertNormalMapX,
            MI = this._material._invertNormalMapY;
          if (!II.useUbo || !TI || !II.isSync) {
            (this._texture || this._textureRoughness) && oI.e.ClearCoatTextureEnabled && (II.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, yI.x)(this._texture, II, "clearCoat"), this._textureRoughness && !QI.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, yI.x)(this._textureRoughness, II, "clearCoatRoughness")), this._bumpTexture && sI.getCaps().standardDerivatives && oI.e.ClearCoatTextureEnabled && !eI && (II.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, yI.x)(this._bumpTexture, II, "clearCoatBump"), RI._mirroredCameraPosition ? II.updateFloat2("vClearCoatTangentSpaceParams", gI ? 1 : -1, MI ? 1 : -1) : II.updateFloat2("vClearCoatTangentSpaceParams", gI ? -1 : 1, MI ? -1 : 1)), this._tintTexture && oI.e.ClearCoatTintTextureEnabled && (II.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, yI.x)(this._tintTexture, II, "clearCoatTint")), II.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const WI = 1 - this._indexOfRefraction,
              TI = 1 + this._indexOfRefraction,
              OI = Math.pow(-WI / TI, 2),
              lI = 1 / this._indexOfRefraction;
            II.updateFloat4("vClearCoatRefractionParams", OI, lI, WI, TI), this._isTintEnabled && (II.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), II.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          RI.texturesEnabled && (this._texture && oI.e.ClearCoatTextureEnabled && II.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !QI.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && oI.e.ClearCoatTextureEnabled && II.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && sI.getCaps().standardDerivatives && oI.e.ClearCoatBumpTextureEnabled && !eI && II.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && oI.e.ClearCoatTintTextureEnabled && II.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(II) {
          return this._texture === II || (this._textureRoughness === II || (this._bumpTexture === II || this._tintTexture === II))
        }
        getActiveTextures(II) {
          this._texture && II.push(this._texture), this._textureRoughness && II.push(this._textureRoughness), this._bumpTexture && II.push(this._bumpTexture), this._tintTexture && II.push(this._tintTexture)
        }
        getAnimatables(II) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && II.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && II.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && II.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && II.push(this._tintTexture)
        }
        dispose(II) {
          II && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(II, RI, sI) {
          return II.CLEARCOAT_BUMP && RI.addFallback(sI++, "CLEARCOAT_BUMP"), II.CLEARCOAT_TINT && RI.addFallback(sI++, "CLEARCOAT_TINT"), II.CLEARCOAT && RI.addFallback(sI++, "CLEARCOAT"), sI
        }
        getSamplers(II) {
          II.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, QI = new WeakMap, TI = new WeakMap, eI = new WeakMap, gI = new WeakMap, MI = new WeakMap, OI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(pI[Symbol.metadata] ?? null) : void 0;
        lI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], AI = [(0, KI.D)()], cI = [(0, KI.D)()], zI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], JI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], qI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], XI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], wI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], EI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], kI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], bI = [(0, KI.h)()], xI = [(0, KI.D)()], SI = [(0, KI.D)()], HI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], (0, vI.k)(II, null, lI, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isEnabled" in II,
            get: II => II.isEnabled,
            set: (II, RI) => {
              II.isEnabled = RI
            }
          },
          metadata: RI
        }, rI, dI), (0, vI.k)(II, null, zI, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: II => "indexOfRefraction" in II,
            get: II => II.indexOfRefraction,
            set: (II, RI) => {
              II.indexOfRefraction = RI
            }
          },
          metadata: RI
        }, CI, FI), (0, vI.k)(II, null, JI, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: II => "texture" in II,
            get: II => II.texture,
            set: (II, RI) => {
              II.texture = RI
            }
          },
          metadata: RI
        }, iI, mI), (0, vI.k)(II, null, qI, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "useRoughnessFromMainTexture" in II,
            get: II => II.useRoughnessFromMainTexture,
            set: (II, RI) => {
              II.useRoughnessFromMainTexture = RI
            }
          },
          metadata: RI
        }, VI, DI), (0, vI.k)(II, null, XI, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: II => "textureRoughness" in II,
            get: II => II.textureRoughness,
            set: (II, RI) => {
              II.textureRoughness = RI
            }
          },
          metadata: RI
        }, BI, fI), (0, vI.k)(II, null, wI, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: II => "remapF0OnInterfaceChange" in II,
            get: II => II.remapF0OnInterfaceChange,
            set: (II, RI) => {
              II.remapF0OnInterfaceChange = RI
            }
          },
          metadata: RI
        }, YI, UI), (0, vI.k)(II, null, EI, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "bumpTexture" in II,
            get: II => II.bumpTexture,
            set: (II, RI) => {
              II.bumpTexture = RI
            }
          },
          metadata: RI
        }, uI, NI), (0, vI.k)(II, null, kI, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isTintEnabled" in II,
            get: II => II.isTintEnabled,
            set: (II, RI) => {
              II.isTintEnabled = RI
            }
          },
          metadata: RI
        }, aI, PI), (0, vI.k)(II, null, HI, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "tintTexture" in II,
            get: II => II.tintTexture,
            set: (II, RI) => {
              II.tintTexture = RI
            }
          },
          metadata: RI
        }, eR, gR), (0, vI.k)(null, null, AI, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: II => "intensity" in II,
            get: II => II.intensity,
            set: (II, RI) => {
              II.intensity = RI
            }
          },
          metadata: RI
        }, jI, nI), (0, vI.k)(null, null, cI, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: II => "roughness" in II,
            get: II => II.roughness,
            set: (II, RI) => {
              II.roughness = RI
            }
          },
          metadata: RI
        }, ZI, LI), (0, vI.k)(null, null, bI, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: II => "tintColor" in II,
            get: II => II.tintColor,
            set: (II, RI) => {
              II.tintColor = RI
            }
          },
          metadata: RI
        }, IR, RR), (0, vI.k)(null, null, xI, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: II => "tintColorAtDistance" in II,
            get: II => II.tintColorAtDistance,
            set: (II, RI) => {
              II.tintColorAtDistance = RI
            }
          },
          metadata: RI
        }, sR, WR), (0, vI.k)(null, null, SI, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: II => "tintThickness" in II,
            get: II => II.tintThickness,
            set: (II, RI) => {
              II.tintThickness = RI
            }
          },
          metadata: RI
        }, QR, TR), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II._DefaultIndexOfRefraction = 1.5, II
    })();
    class RR extends BI.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let sR = (() => {
      var II, RI, sI, WI;
      let QI, TI, eI, gI, MI, OI, lI, AI = tI.c,
        cI = [],
        zI = [],
        JI = [],
        qI = [],
        XI = [],
        wI = [],
        EI = [],
        kI = [],
        bI = [],
        xI = [],
        SI = [],
        HI = [],
        pI = [],
        rI = [];
      return II = class extends AI {
        get isEnabled() {
          return (0, vI.d)(this, RI, "f")
        }
        set isEnabled(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        get texture() {
          return (0, vI.d)(this, sI, "f")
        }
        set texture(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get thicknessTexture() {
          return (0, vI.d)(this, WI, "f")
        }
        set thicknessTexture(II) {
          (0, vI.h)(this, WI, II, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(QI) {
          let TI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(QI, "PBRIridescence", 110, new RR, TI), this._isEnabled = !1, RI.set(this, (0, vI.l)(this, cI, !1)), this.intensity = ((0, vI.l)(this, zI), (0, vI.l)(this, JI, 1)), this.minimumThickness = ((0, vI.l)(this, qI), (0, vI.l)(this, XI, II._DefaultMinimumThickness)), this.maximumThickness = ((0, vI.l)(this, wI), (0, vI.l)(this, EI, II._DefaultMaximumThickness)), this.indexOfRefraction = ((0, vI.l)(this, kI), (0, vI.l)(this, bI, II._DefaultIndexOfRefraction)), this._texture = ((0, vI.l)(this, xI), null), sI.set(this, (0, vI.l)(this, SI, null)), this._thicknessTexture = ((0, vI.l)(this, HI), null), WI.set(this, (0, vI.l)(this, pI, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vI.l)(this, rI), this._internalMarkAllSubMeshesAsTexturesDirty = QI._dirtyCallbacks[1]
        }
        isReadyForSubMesh(II, RI) {
          if (!this._isEnabled) return !0;
          if (II._areTexturesDirty && RI.texturesEnabled) {
            if (this._texture && oI.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && oI.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(II, RI) {
          this._isEnabled ? (II.IRIDESCENCE = !0, II._areTexturesDirty && RI.texturesEnabled && (this._texture && oI.e.IridescenceTextureEnabled ? (0, yI.bb)(this._texture, II, "IRIDESCENCE_TEXTURE") : II.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && oI.e.IridescenceTextureEnabled ? (0, yI.bb)(this._thicknessTexture, II, "IRIDESCENCE_THICKNESS_TEXTURE") : II.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (II.IRIDESCENCE = !1, II.IRIDESCENCE_TEXTURE = !1, II.IRIDESCENCE_THICKNESS_TEXTURE = !1, II.IRIDESCENCE_TEXTUREDIRECTUV = 0, II.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(II, RI) {
          if (!this._isEnabled) return;
          const sI = this._material.isFrozen;
          II.useUbo && sI && II.isSync || ((this._texture || this._thicknessTexture) && oI.e.IridescenceTextureEnabled && (II.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, yI.x)(this._texture, II, "iridescence"), this._thicknessTexture && (0, yI.x)(this._thicknessTexture, II, "iridescenceThickness")), II.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), RI.texturesEnabled && (this._texture && oI.e.IridescenceTextureEnabled && II.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && oI.e.IridescenceTextureEnabled && II.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(II) {
          return this._texture === II || this._thicknessTexture === II
        }
        getActiveTextures(II) {
          this._texture && II.push(this._texture), this._thicknessTexture && II.push(this._thicknessTexture)
        }
        getAnimatables(II) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && II.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && II.push(this._thicknessTexture)
        }
        dispose(II) {
          II && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(II, RI, sI) {
          return II.IRIDESCENCE && RI.addFallback(sI++, "IRIDESCENCE"), sI
        }
        getSamplers(II) {
          II.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(AI[Symbol.metadata] ?? null) : void 0;
        QI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], TI = [(0, KI.D)()], eI = [(0, KI.D)()], gI = [(0, KI.D)()], MI = [(0, KI.D)()], OI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], lI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], (0, vI.k)(II, null, QI, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isEnabled" in II,
            get: II => II.isEnabled,
            set: (II, RI) => {
              II.isEnabled = RI
            }
          },
          metadata: RI
        }, cI, zI), (0, vI.k)(II, null, OI, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: II => "texture" in II,
            get: II => II.texture,
            set: (II, RI) => {
              II.texture = RI
            }
          },
          metadata: RI
        }, SI, HI), (0, vI.k)(II, null, lI, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "thicknessTexture" in II,
            get: II => II.thicknessTexture,
            set: (II, RI) => {
              II.thicknessTexture = RI
            }
          },
          metadata: RI
        }, pI, rI), (0, vI.k)(null, null, TI, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: II => "intensity" in II,
            get: II => II.intensity,
            set: (II, RI) => {
              II.intensity = RI
            }
          },
          metadata: RI
        }, JI, qI), (0, vI.k)(null, null, eI, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: II => "minimumThickness" in II,
            get: II => II.minimumThickness,
            set: (II, RI) => {
              II.minimumThickness = RI
            }
          },
          metadata: RI
        }, XI, wI), (0, vI.k)(null, null, gI, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: II => "maximumThickness" in II,
            get: II => II.maximumThickness,
            set: (II, RI) => {
              II.maximumThickness = RI
            }
          },
          metadata: RI
        }, EI, kI), (0, vI.k)(null, null, MI, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: II => "indexOfRefraction" in II,
            get: II => II.indexOfRefraction,
            set: (II, RI) => {
              II.indexOfRefraction = RI
            }
          },
          metadata: RI
        }, bI, xI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II._DefaultMinimumThickness = 100, II._DefaultMaximumThickness = 400, II._DefaultIndexOfRefraction = 1.3, II
    })();
    class WR extends BI.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let QR = (() => {
      var II, RI, sI, WI;
      let QI, TI, eI, gI, MI, OI = tI.c,
        lI = [],
        AI = [],
        cI = [],
        zI = [],
        JI = [],
        qI = [],
        XI = [],
        wI = [],
        EI = [],
        kI = [];
      return II = class extends OI {
        get isEnabled() {
          return (0, vI.d)(this, RI, "f")
        }
        set isEnabled(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        set angle(II) {
          this.direction.x = Math.cos(II), this.direction.y = Math.sin(II)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, vI.d)(this, sI, "f")
        }
        set texture(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get legacy() {
          return (0, vI.d)(this, WI, "f")
        }
        set legacy(II) {
          (0, vI.h)(this, WI, II, "f")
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
        constructor(II) {
          let QI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(II, "PBRAnisotropic", 110, new WR, QI), this._isEnabled = !1, RI.set(this, (0, vI.l)(this, lI, !1)), this.intensity = ((0, vI.l)(this, AI), (0, vI.l)(this, cI, 1)), this.direction = ((0, vI.l)(this, zI), (0, vI.l)(this, JI, new VI.j(1, 0))), this._texture = ((0, vI.l)(this, qI), null), sI.set(this, (0, vI.l)(this, XI, null)), this._legacy = ((0, vI.l)(this, wI), !1), WI.set(this, (0, vI.l)(this, EI, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vI.l)(this, kI), this._internalMarkAllSubMeshesAsTexturesDirty = II._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = II._dirtyCallbacks[16]
        }
        isReadyForSubMesh(II, RI) {
          return !this._isEnabled || !(II._areTexturesDirty && RI.texturesEnabled && this._texture && oI.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(II, RI, sI) {
          this._isEnabled ? (II.ANISOTROPIC = this._isEnabled, this._isEnabled && !sI.isVerticesDataPresent(DI.i.TangentKind) && (II._needUVs = !0, II.MAINUV1 = !0), II._areTexturesDirty && RI.texturesEnabled && (this._texture && oI.e.AnisotropicTextureEnabled ? (0, yI.bb)(this._texture, II, "ANISOTROPIC_TEXTURE") : II.ANISOTROPIC_TEXTURE = !1), II._areMiscDirty && (II.ANISOTROPIC_LEGACY = this._legacy)) : (II.ANISOTROPIC = !1, II.ANISOTROPIC_TEXTURE = !1, II.ANISOTROPIC_TEXTUREDIRECTUV = 0, II.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(II, RI) {
          if (!this._isEnabled) return;
          const sI = this._material.isFrozen;
          II.useUbo && sI && II.isSync || (this._texture && oI.e.AnisotropicTextureEnabled && (II.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, yI.x)(this._texture, II, "anisotropy")), II.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), RI.texturesEnabled && this._texture && oI.e.AnisotropicTextureEnabled && II.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(II) {
          return this._texture === II
        }
        getActiveTextures(II) {
          this._texture && II.push(this._texture)
        }
        getAnimatables(II) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && II.push(this._texture)
        }
        dispose(II) {
          II && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(II, RI, sI) {
          return II.ANISOTROPIC && RI.addFallback(sI++, "ANISOTROPIC"), sI
        }
        getSamplers(II) {
          II.push("anisotropySampler")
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
        parse(II, RI, sI) {
          super.parse(II, RI, sI), void 0 === II.legacy && (this.legacy = !0)
        }
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(OI[Symbol.metadata] ?? null) : void 0;
        QI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], TI = [(0, KI.D)()], eI = [(0, KI.w)()], gI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], MI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], (0, vI.k)(II, null, QI, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isEnabled" in II,
            get: II => II.isEnabled,
            set: (II, RI) => {
              II.isEnabled = RI
            }
          },
          metadata: RI
        }, lI, AI), (0, vI.k)(II, null, gI, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: II => "texture" in II,
            get: II => II.texture,
            set: (II, RI) => {
              II.texture = RI
            }
          },
          metadata: RI
        }, XI, wI), (0, vI.k)(II, null, MI, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: II => "legacy" in II,
            get: II => II.legacy,
            set: (II, RI) => {
              II.legacy = RI
            }
          },
          metadata: RI
        }, EI, kI), (0, vI.k)(null, null, TI, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: II => "intensity" in II,
            get: II => II.intensity,
            set: (II, RI) => {
              II.intensity = RI
            }
          },
          metadata: RI
        }, cI, zI), (0, vI.k)(null, null, eI, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: II => "direction" in II,
            get: II => II.direction,
            set: (II, RI) => {
              II.direction = RI
            }
          },
          metadata: RI
        }, JI, qI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II
    })();
    class TR extends BI.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let eR = (() => {
      var II, RI, sI, WI, QI, TI, eI, gI;
      let MI, OI, lI, AI, cI, zI, JI, qI, XI, wI = tI.c,
        EI = [],
        kI = [],
        bI = [],
        xI = [],
        SI = [],
        HI = [],
        pI = [],
        rI = [],
        dI = [],
        jI = [],
        nI = [],
        ZI = [],
        LI = [],
        CI = [],
        FI = [],
        iI = [],
        mI = [],
        VI = [];
      return II = class extends wI {
        get isEnabled() {
          return (0, vI.d)(this, RI, "f")
        }
        set isEnabled(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, vI.d)(this, sI, "f")
        }
        set linkSheenWithAlbedo(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get texture() {
          return (0, vI.d)(this, WI, "f")
        }
        set texture(II) {
          (0, vI.h)(this, WI, II, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, vI.d)(this, QI, "f")
        }
        set useRoughnessFromMainTexture(II) {
          (0, vI.h)(this, QI, II, "f")
        }
        get roughness() {
          return (0, vI.d)(this, TI, "f")
        }
        set roughness(II) {
          (0, vI.h)(this, TI, II, "f")
        }
        get textureRoughness() {
          return (0, vI.d)(this, eI, "f")
        }
        set textureRoughness(II) {
          (0, vI.h)(this, eI, II, "f")
        }
        get albedoScaling() {
          return (0, vI.d)(this, gI, "f")
        }
        set albedoScaling(II) {
          (0, vI.h)(this, gI, II, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(II) {
          let MI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(II, "Sheen", 120, new TR, MI), this._isEnabled = !1, RI.set(this, (0, vI.l)(this, EI, !1)), this._linkSheenWithAlbedo = ((0, vI.l)(this, kI), !1), sI.set(this, (0, vI.l)(this, bI, !1)), this.intensity = ((0, vI.l)(this, xI), (0, vI.l)(this, SI, 1)), this.color = ((0, vI.l)(this, HI), (0, vI.l)(this, pI, GI.e.White())), this._texture = ((0, vI.l)(this, rI), null), WI.set(this, (0, vI.l)(this, dI, null)), this._useRoughnessFromMainTexture = ((0, vI.l)(this, jI), !0), QI.set(this, (0, vI.l)(this, nI, !0)), this._roughness = ((0, vI.l)(this, ZI), null), TI.set(this, (0, vI.l)(this, LI, null)), this._textureRoughness = ((0, vI.l)(this, CI), null), eI.set(this, (0, vI.l)(this, FI, null)), this._albedoScaling = ((0, vI.l)(this, iI), !1), gI.set(this, (0, vI.l)(this, mI, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, vI.l)(this, VI), this._internalMarkAllSubMeshesAsTexturesDirty = II._dirtyCallbacks[1]
        }
        isReadyForSubMesh(II, RI) {
          if (!this._isEnabled) return !0;
          if (II._areTexturesDirty && RI.texturesEnabled) {
            if (this._texture && oI.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && oI.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(II, RI) {
          this._isEnabled ? (II.SHEEN = !0, II.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, II.SHEEN_ROUGHNESS = null !== this._roughness, II.SHEEN_ALBEDOSCALING = this._albedoScaling, II.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, II._areTexturesDirty && RI.texturesEnabled && (this._texture && oI.e.SheenTextureEnabled ? ((0, yI.bb)(this._texture, II, "SHEEN_TEXTURE"), II.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : II.SHEEN_TEXTURE = !1, this._textureRoughness && oI.e.SheenTextureEnabled ? (0, yI.bb)(this._textureRoughness, II, "SHEEN_TEXTURE_ROUGHNESS") : II.SHEEN_TEXTURE_ROUGHNESS = !1)) : (II.SHEEN = !1, II.SHEEN_TEXTURE = !1, II.SHEEN_TEXTURE_ROUGHNESS = !1, II.SHEEN_LINKWITHALBEDO = !1, II.SHEEN_ROUGHNESS = !1, II.SHEEN_ALBEDOSCALING = !1, II.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, II.SHEEN_GAMMATEXTURE = !1, II.SHEEN_TEXTUREDIRECTUV = 0, II.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(II, RI, sI, WI) {
          if (!this._isEnabled) return;
          const QI = WI.materialDefines,
            TI = this._material.isFrozen;
          II.useUbo && TI && II.isSync || ((this._texture || this._textureRoughness) && oI.e.SheenTextureEnabled && (II.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, yI.x)(this._texture, II, "sheen"), this._textureRoughness && !QI.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, yI.x)(this._textureRoughness, II, "sheenRoughness")), II.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && II.updateFloat("vSheenRoughness", this._roughness)), RI.texturesEnabled && (this._texture && oI.e.SheenTextureEnabled && II.setTexture("sheenSampler", this._texture), this._textureRoughness && !QI.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && oI.e.SheenTextureEnabled && II.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(II) {
          return this._texture === II || this._textureRoughness === II
        }
        getActiveTextures(II) {
          this._texture && II.push(this._texture), this._textureRoughness && II.push(this._textureRoughness)
        }
        getAnimatables(II) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && II.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && II.push(this._textureRoughness)
        }
        dispose(II) {
          II && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(II, RI, sI) {
          return II.SHEEN && RI.addFallback(sI++, "SHEEN"), sI
        }
        getSamplers(II) {
          II.push("sheenSampler", "sheenRoughnessSampler")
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
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, QI = new WeakMap, TI = new WeakMap, eI = new WeakMap, gI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(wI[Symbol.metadata] ?? null) : void 0;
        MI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], OI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], lI = [(0, KI.D)()], AI = [(0, KI.h)()], cI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], zI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], JI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], qI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], XI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], (0, vI.k)(II, null, MI, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isEnabled" in II,
            get: II => II.isEnabled,
            set: (II, RI) => {
              II.isEnabled = RI
            }
          },
          metadata: RI
        }, EI, kI), (0, vI.k)(II, null, OI, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: II => "linkSheenWithAlbedo" in II,
            get: II => II.linkSheenWithAlbedo,
            set: (II, RI) => {
              II.linkSheenWithAlbedo = RI
            }
          },
          metadata: RI
        }, bI, xI), (0, vI.k)(II, null, cI, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: II => "texture" in II,
            get: II => II.texture,
            set: (II, RI) => {
              II.texture = RI
            }
          },
          metadata: RI
        }, dI, jI), (0, vI.k)(II, null, zI, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "useRoughnessFromMainTexture" in II,
            get: II => II.useRoughnessFromMainTexture,
            set: (II, RI) => {
              II.useRoughnessFromMainTexture = RI
            }
          },
          metadata: RI
        }, nI, ZI), (0, vI.k)(II, null, JI, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: II => "roughness" in II,
            get: II => II.roughness,
            set: (II, RI) => {
              II.roughness = RI
            }
          },
          metadata: RI
        }, LI, CI), (0, vI.k)(II, null, qI, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: II => "textureRoughness" in II,
            get: II => II.textureRoughness,
            set: (II, RI) => {
              II.textureRoughness = RI
            }
          },
          metadata: RI
        }, FI, iI), (0, vI.k)(II, null, XI, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: II => "albedoScaling" in II,
            get: II => II.albedoScaling,
            set: (II, RI) => {
              II.albedoScaling = RI
            }
          },
          metadata: RI
        }, mI, VI), (0, vI.k)(null, null, lI, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: II => "intensity" in II,
            get: II => II.intensity,
            set: (II, RI) => {
              II.intensity = RI
            }
          },
          metadata: RI
        }, SI, HI), (0, vI.k)(null, null, AI, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: II => "color" in II,
            get: II => II.color,
            set: (II, RI) => {
              II.color = RI
            }
          },
          metadata: RI
        }, pI, rI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II
    })();
    class gR extends BI.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let MR = (() => {
      var II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI;
      let wI, EI, kI, bI, xI, SI, HI, pI, rI, dI, jI, nI, ZI, LI, CI, FI, iI, mI, DI, BI, fI, YI, UI, uI, NI, aI, PI, hI, IR, RR, sR = tI.c,
        WR = [],
        QR = [],
        TR = [],
        eR = [],
        MR = [],
        OR = [],
        lR = [],
        AR = [],
        cR = [],
        zR = [],
        JR = [],
        qR = [],
        XR = [],
        wR = [],
        ER = [],
        kR = [],
        bR = [],
        xR = [],
        SR = [],
        HR = [],
        pR = [],
        vR = [],
        KR = [],
        rR = [],
        dR = [],
        jR = [],
        nR = [],
        ZR = [],
        LR = [],
        CR = [],
        FR = [],
        iR = [],
        mR = [],
        VR = [],
        DR = [],
        BR = [],
        tR = [],
        fR = [],
        YR = [],
        UR = [],
        GR = [],
        uR = [],
        NR = [],
        aR = [],
        oR = [],
        PR = [],
        yR = [],
        hR = [],
        Is = [],
        Rs = [],
        ss = [],
        Ws = [],
        Qs = [],
        Ts = [],
        es = [],
        gs = [],
        Ms = [],
        Os = [],
        ls = [],
        As = [];
      return II = class extends sR {
        get isRefractionEnabled() {
          return (0, vI.d)(this, RI, "f")
        }
        set isRefractionEnabled(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        get isTranslucencyEnabled() {
          return (0, vI.d)(this, sI, "f")
        }
        set isTranslucencyEnabled(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get isDispersionEnabled() {
          return (0, vI.d)(this, WI, "f")
        }
        set isDispersionEnabled(II) {
          (0, vI.h)(this, WI, II, "f")
        }
        get isScatteringEnabled() {
          return (0, vI.d)(this, QI, "f")
        }
        set isScatteringEnabled(II) {
          (0, vI.h)(this, QI, II, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(II) {
          this._scene.enableSubSurfaceForPrePass() && II && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(II))
        }
        get useAlbedoToTintRefraction() {
          return (0, vI.d)(this, TI, "f")
        }
        set useAlbedoToTintRefraction(II) {
          (0, vI.h)(this, TI, II, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, vI.d)(this, eI, "f")
        }
        set useAlbedoToTintTranslucency(II) {
          (0, vI.h)(this, eI, II, "f")
        }
        get thicknessTexture() {
          return (0, vI.d)(this, gI, "f")
        }
        set thicknessTexture(II) {
          (0, vI.h)(this, gI, II, "f")
        }
        get refractionTexture() {
          return (0, vI.d)(this, MI, "f")
        }
        set refractionTexture(II) {
          (0, vI.h)(this, MI, II, "f")
        }
        get indexOfRefraction() {
          return (0, vI.d)(this, OI, "f")
        }
        set indexOfRefraction(II) {
          (0, vI.h)(this, OI, II, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(II) {
          const RI = II >= 1 ? II : -1;
          this._volumeIndexOfRefraction !== RI && (this._volumeIndexOfRefraction = RI, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, vI.d)(this, lI, "f")
        }
        set invertRefractionY(II) {
          (0, vI.h)(this, lI, II, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, vI.d)(this, AI, "f")
        }
        set linkRefractionWithTransparency(II) {
          (0, vI.h)(this, AI, II, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, vI.d)(this, cI, "f")
        }
        set useMaskFromThicknessTexture(II) {
          (0, vI.h)(this, cI, II, "f")
        }
        get refractionIntensityTexture() {
          return (0, vI.d)(this, zI, "f")
        }
        set refractionIntensityTexture(II) {
          (0, vI.h)(this, zI, II, "f")
        }
        get translucencyIntensityTexture() {
          return (0, vI.d)(this, JI, "f")
        }
        set translucencyIntensityTexture(II) {
          (0, vI.h)(this, JI, II, "f")
        }
        get translucencyColorTexture() {
          return (0, vI.d)(this, qI, "f")
        }
        set translucencyColorTexture(II) {
          (0, vI.h)(this, qI, II, "f")
        }
        get useGltfStyleTextures() {
          return (0, vI.d)(this, XI, "f")
        }
        set useGltfStyleTextures(II) {
          (0, vI.h)(this, XI, II, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(II) {
          this.legacyTranslucency = II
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
        constructor(wI) {
          let EI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(wI, "PBRSubSurface", 130, new gR, EI), this._isRefractionEnabled = !1, RI.set(this, (0, vI.l)(this, WR, !1)), this._isTranslucencyEnabled = ((0, vI.l)(this, QR), !1), sI.set(this, (0, vI.l)(this, TR, !1)), this._isDispersionEnabled = ((0, vI.l)(this, eR), !1), WI.set(this, (0, vI.l)(this, MR, !1)), this._isScatteringEnabled = ((0, vI.l)(this, OR), !1), QI.set(this, (0, vI.l)(this, lR, !1)), this._scatteringDiffusionProfileIndex = ((0, vI.l)(this, AR), (0, vI.l)(this, cR, 0)), this.refractionIntensity = ((0, vI.l)(this, zR), (0, vI.l)(this, JR, 1)), this.translucencyIntensity = ((0, vI.l)(this, qR), (0, vI.l)(this, XR, 1)), this._useAlbedoToTintRefraction = ((0, vI.l)(this, wR), !1), TI.set(this, (0, vI.l)(this, ER, !1)), this._useAlbedoToTintTranslucency = ((0, vI.l)(this, kR), !1), eI.set(this, (0, vI.l)(this, bR, !1)), this._thicknessTexture = ((0, vI.l)(this, xR), null), gI.set(this, (0, vI.l)(this, SR, null)), this._refractionTexture = ((0, vI.l)(this, HR), null), MI.set(this, (0, vI.l)(this, pR, null)), this._indexOfRefraction = ((0, vI.l)(this, vR), 1.5), OI.set(this, (0, vI.l)(this, KR, 1.5)), this._volumeIndexOfRefraction = ((0, vI.l)(this, rR), (0, vI.l)(this, dR, -1)), this._invertRefractionY = ((0, vI.l)(this, jR), !1), lI.set(this, (0, vI.l)(this, nR, !1)), this._linkRefractionWithTransparency = ((0, vI.l)(this, ZR), !1), AI.set(this, (0, vI.l)(this, LR, !1)), this.minimumThickness = ((0, vI.l)(this, CR), (0, vI.l)(this, FR, 0)), this.maximumThickness = ((0, vI.l)(this, iR), (0, vI.l)(this, mR, 1)), this.useThicknessAsDepth = ((0, vI.l)(this, VR), (0, vI.l)(this, DR, !1)), this.tintColor = ((0, vI.l)(this, BR), (0, vI.l)(this, tR, GI.e.White())), this.tintColorAtDistance = ((0, vI.l)(this, fR), (0, vI.l)(this, YR, 1)), this.dispersion = ((0, vI.l)(this, UR), (0, vI.l)(this, GR, 0)), this.diffusionDistance = ((0, vI.l)(this, uR), (0, vI.l)(this, NR, GI.e.White())), this._useMaskFromThicknessTexture = ((0, vI.l)(this, aR), !1), cI.set(this, (0, vI.l)(this, oR, !1)), this._refractionIntensityTexture = ((0, vI.l)(this, PR), null), zI.set(this, (0, vI.l)(this, yR, null)), this._translucencyIntensityTexture = ((0, vI.l)(this, hR), null), JI.set(this, (0, vI.l)(this, Is, null)), this.translucencyColor = ((0, vI.l)(this, Rs), (0, vI.l)(this, ss, null)), this._translucencyColorTexture = ((0, vI.l)(this, Ws), null), qI.set(this, (0, vI.l)(this, Qs, null)), this._useGltfStyleTextures = ((0, vI.l)(this, Ts), !0), XI.set(this, (0, vI.l)(this, es, !0)), this.applyAlbedoAfterSubSurface = ((0, vI.l)(this, gs), (0, vI.l)(this, Ms, II.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, vI.l)(this, Os), (0, vI.l)(this, ls, II.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, vI.l)(this, As), this._scene = wI.rU(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = wI._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = wI._dirtyCallbacks[32]
        }
        isReadyForSubMesh(II, RI) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (II._areTexturesDirty && RI.texturesEnabled) {
            if (this._thicknessTexture && oI.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && oI.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && oI.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && oI.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const II = this._getRefractionTexture(RI);
            if (II && oI.e.RefractionTextureEnabled && !II.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(II, RI) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return II.SUBSURFACE = !1, II.SS_DISPERSION = !1, II.SS_TRANSLUCENCY = !1, II.SS_SCATTERING = !1, II.SS_REFRACTION = !1, II.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, II.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, II.SS_THICKNESSANDMASK_TEXTURE = !1, II.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, II.SS_HAS_THICKNESS = !1, II.SS_REFRACTIONINTENSITY_TEXTURE = !1, II.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, II.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, II.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, II.SS_REFRACTIONMAP_3D = !1, II.SS_REFRACTIONMAP_OPPOSITEZ = !1, II.SS_LODINREFRACTIONALPHA = !1, II.SS_GAMMAREFRACTION = !1, II.SS_RGBDREFRACTION = !1, II.SS_LINEARSPECULARREFRACTION = !1, II.SS_LINKREFRACTIONTOTRANSPARENCY = !1, II.SS_ALBEDOFORREFRACTIONTINT = !1, II.SS_ALBEDOFORTRANSLUCENCYTINT = !1, II.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, II.SS_USE_THICKNESS_AS_DEPTH = !1, II.SS_USE_GLTF_TEXTURES = !1, II.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, II.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, II.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(II.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (II._areTexturesDirty) {
            if (II.SUBSURFACE = !0, II.SS_DISPERSION = this._isDispersionEnabled, II.SS_TRANSLUCENCY = this._isTranslucencyEnabled, II.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, II.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, II.SS_SCATTERING = this._isScatteringEnabled, II.SS_THICKNESSANDMASK_TEXTURE = !1, II.SS_REFRACTIONINTENSITY_TEXTURE = !1, II.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, II.SS_HAS_THICKNESS = !1, II.SS_USE_GLTF_TEXTURES = !1, II.SS_REFRACTION = !1, II.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, II.SS_REFRACTIONMAP_3D = !1, II.SS_GAMMAREFRACTION = !1, II.SS_RGBDREFRACTION = !1, II.SS_LINEARSPECULARREFRACTION = !1, II.SS_REFRACTIONMAP_OPPOSITEZ = !1, II.SS_LODINREFRACTIONALPHA = !1, II.SS_LINKREFRACTIONTOTRANSPARENCY = !1, II.SS_ALBEDOFORREFRACTIONTINT = !1, II.SS_ALBEDOFORTRANSLUCENCYTINT = !1, II.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, II.SS_USE_THICKNESS_AS_DEPTH = !1, II.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, II.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, II._areTexturesDirty && RI.texturesEnabled && (this._thicknessTexture && oI.e.ThicknessTextureEnabled && (0, yI.bb)(this._thicknessTexture, II, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && oI.e.RefractionIntensityTextureEnabled && (0, yI.bb)(this._refractionIntensityTexture, II, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && oI.e.TranslucencyIntensityTextureEnabled && (0, yI.bb)(this._translucencyIntensityTexture, II, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && oI.e.TranslucencyColorTextureEnabled && ((0, yI.bb)(this._translucencyColorTexture, II, "SS_TRANSLUCENCYCOLOR_TEXTURE"), II.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), II.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, II.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, II.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, II.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && RI.texturesEnabled) {
              const sI = this._getRefractionTexture(RI);
              sI && oI.e.RefractionTextureEnabled && (II.SS_REFRACTION = !0, II.SS_REFRACTIONMAP_3D = sI.isCube, II.SS_GAMMAREFRACTION = sI.gammaSpace, II.SS_RGBDREFRACTION = sI.isRGBD, II.SS_LINEARSPECULARREFRACTION = sI.linearSpecularLOD, II.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && sI.isCube ? !sI.invertZ : sI.invertZ, II.SS_LODINREFRACTIONALPHA = sI.lodLevelInAlpha, II.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, II.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, II.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = sI.isCube && sI.boundingBoxSize, II.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (II.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(II, RI, sI, WI) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) II.updateFloat2("vThicknessParam", 0, 0);
            else {
              WI.getRenderingMesh().getWorldMatrix().decompose(VI.i.VJ[0]);
              const RI = Math.max(Math.abs(VI.i.VJ[0].x), Math.abs(VI.i.VJ[0].y), Math.abs(VI.i.VJ[0].z));
              II.updateFloat2("vThicknessParam", this.minimumThickness * RI, (this.maximumThickness - this.minimumThickness) * RI)
            }
        }
        bindForSubMesh(II, RI, sI, WI) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const QI = WI.materialDefines,
            TI = this._material.isFrozen,
            eI = this._material.realTimeFiltering,
            gI = QI.LODBASEDMICROSFURACE,
            MI = this._getRefractionTexture(RI);
          if (!II.useUbo || !TI || !II.isSync) {
            if (this._thicknessTexture && oI.e.ThicknessTextureEnabled && (II.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, yI.x)(this._thicknessTexture, II, "thickness")), this._refractionIntensityTexture && oI.e.RefractionIntensityTextureEnabled && QI.SS_REFRACTIONINTENSITY_TEXTURE && (II.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, yI.x)(this._refractionIntensityTexture, II, "refractionIntensity")), this._translucencyColorTexture && oI.e.TranslucencyColorTextureEnabled && QI.SS_TRANSLUCENCYCOLOR_TEXTURE && (II.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, yI.x)(this._translucencyColorTexture, II, "translucencyColor")), this._translucencyIntensityTexture && oI.e.TranslucencyIntensityTextureEnabled && QI.SS_TRANSLUCENCYINTENSITY_TEXTURE && (II.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, yI.x)(this._translucencyIntensityTexture, II, "translucencyIntensity")), MI && oI.e.RefractionTextureEnabled) {
              II.nsI("refractionMatrix", MI.getRefractionTextureMatrix());
              let RI = 1;
              MI.isCube || MI.depth && (RI = MI.depth);
              const sI = MI.getSize().width,
                WI = this.volumeIndexOfRefraction;
              if (II.updateFloat4("vRefractionInfos", MI.level, 1 / WI, RI, this._invertRefractionY ? -1 : 1), II.updateFloat4("vRefractionMicrosurfaceInfos", sI, MI.lodGenerationScale, MI.lodGenerationOffset, 1 / this.indexOfRefraction), eI && II.updateFloat2("vRefractionFilteringInfo", sI, Math.log2(sI)), MI.boundingBoxSize) {
                const RI = MI;
                II.updateVector3("vRefractionPosition", RI.boundingBoxPosition), II.updateVector3("vRefractionSize", RI.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && II.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), II.updateColor3("vDiffusionDistance", this.diffusionDistance), II.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), II.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), II.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), II.updateFloat("dispersion", this.dispersion)
          }
          RI.texturesEnabled && (this._thicknessTexture && oI.e.ThicknessTextureEnabled && II.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && oI.e.RefractionIntensityTextureEnabled && QI.SS_REFRACTIONINTENSITY_TEXTURE && II.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && oI.e.TranslucencyIntensityTextureEnabled && QI.SS_TRANSLUCENCYINTENSITY_TEXTURE && II.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && oI.e.TranslucencyColorTextureEnabled && QI.SS_TRANSLUCENCYCOLOR_TEXTURE && II.setTexture("translucencyColorSampler", this._translucencyColorTexture), MI && oI.e.RefractionTextureEnabled && (gI ? II.setTexture("refractionSampler", MI) : (II.setTexture("refractionSampler", MI._lodTextureMid || MI), II.setTexture("refractionSamplerLow", MI._lodTextureLow || MI), II.setTexture("refractionSamplerHigh", MI._lodTextureHigh || MI))))
        }
        _getRefractionTexture(II) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? II.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(II) {
          oI.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && II.push(this._refractionTexture)
        }
        hasTexture(II) {
          return this._thicknessTexture === II || (this._refractionTexture === II || (this._refractionIntensityTexture === II || (this._translucencyIntensityTexture === II || this._translucencyColorTexture === II)))
        }
        hasRenderTargetTextures() {
          return !!(oI.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(II) {
          this._thicknessTexture && II.push(this._thicknessTexture), this._refractionTexture && II.push(this._refractionTexture), this._refractionIntensityTexture && II.push(this._refractionIntensityTexture), this._translucencyColorTexture && II.push(this._translucencyColorTexture), this._translucencyIntensityTexture && II.push(this._translucencyIntensityTexture)
        }
        getAnimatables(II) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && II.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && II.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && II.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && II.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && II.push(this._translucencyIntensityTexture)
        }
        dispose(II) {
          II && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(II, RI, sI) {
          return II.SS_SCATTERING && RI.addFallback(sI++, "SS_SCATTERING"), II.SS_TRANSLUCENCY && RI.addFallback(sI++, "SS_TRANSLUCENCY"), sI
        }
        getSamplers(II) {
          II.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, QI = new WeakMap, TI = new WeakMap, eI = new WeakMap, gI = new WeakMap, MI = new WeakMap, OI = new WeakMap, lI = new WeakMap, AI = new WeakMap, cI = new WeakMap, zI = new WeakMap, JI = new WeakMap, qI = new WeakMap, XI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(sR[Symbol.metadata] ?? null) : void 0;
        wI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], EI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], kI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], bI = [(0, KI.D)(), (0, KI.c)("_markScenePrePassDirty")], xI = [(0, KI.D)()], SI = [(0, KI.D)()], HI = [(0, KI.D)()], pI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], rI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], dI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], jI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], nI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ZI = [(0, KI.D)()], LI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], CI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], FI = [(0, KI.D)()], iI = [(0, KI.D)()], mI = [(0, KI.D)()], DI = [(0, KI.h)()], BI = [(0, KI.D)()], fI = [(0, KI.D)()], YI = [(0, KI.h)()], UI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], uI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], NI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], aI = [(0, KI.h)()], PI = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], hI = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], IR = [(0, KI.D)()], RR = [(0, KI.D)()], (0, vI.k)(II, null, wI, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isRefractionEnabled" in II,
            get: II => II.isRefractionEnabled,
            set: (II, RI) => {
              II.isRefractionEnabled = RI
            }
          },
          metadata: RI
        }, WR, QR), (0, vI.k)(II, null, EI, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isTranslucencyEnabled" in II,
            get: II => II.isTranslucencyEnabled,
            set: (II, RI) => {
              II.isTranslucencyEnabled = RI
            }
          },
          metadata: RI
        }, TR, eR), (0, vI.k)(II, null, kI, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isDispersionEnabled" in II,
            get: II => II.isDispersionEnabled,
            set: (II, RI) => {
              II.isDispersionEnabled = RI
            }
          },
          metadata: RI
        }, MR, OR), (0, vI.k)(II, null, bI, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isScatteringEnabled" in II,
            get: II => II.isScatteringEnabled,
            set: (II, RI) => {
              II.isScatteringEnabled = RI
            }
          },
          metadata: RI
        }, lR, AR), (0, vI.k)(II, null, pI, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: II => "useAlbedoToTintRefraction" in II,
            get: II => II.useAlbedoToTintRefraction,
            set: (II, RI) => {
              II.useAlbedoToTintRefraction = RI
            }
          },
          metadata: RI
        }, ER, kR), (0, vI.k)(II, null, rI, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: II => "useAlbedoToTintTranslucency" in II,
            get: II => II.useAlbedoToTintTranslucency,
            set: (II, RI) => {
              II.useAlbedoToTintTranslucency = RI
            }
          },
          metadata: RI
        }, bR, xR), (0, vI.k)(II, null, dI, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "thicknessTexture" in II,
            get: II => II.thicknessTexture,
            set: (II, RI) => {
              II.thicknessTexture = RI
            }
          },
          metadata: RI
        }, SR, HR), (0, vI.k)(II, null, jI, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "refractionTexture" in II,
            get: II => II.refractionTexture,
            set: (II, RI) => {
              II.refractionTexture = RI
            }
          },
          metadata: RI
        }, pR, vR), (0, vI.k)(II, null, nI, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: II => "indexOfRefraction" in II,
            get: II => II.indexOfRefraction,
            set: (II, RI) => {
              II.indexOfRefraction = RI
            }
          },
          metadata: RI
        }, KR, rR), (0, vI.k)(II, null, LI, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: II => "invertRefractionY" in II,
            get: II => II.invertRefractionY,
            set: (II, RI) => {
              II.invertRefractionY = RI
            }
          },
          metadata: RI
        }, nR, ZR), (0, vI.k)(II, null, CI, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: II => "linkRefractionWithTransparency" in II,
            get: II => II.linkRefractionWithTransparency,
            set: (II, RI) => {
              II.linkRefractionWithTransparency = RI
            }
          },
          metadata: RI
        }, LR, CR), (0, vI.k)(II, null, UI, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "useMaskFromThicknessTexture" in II,
            get: II => II.useMaskFromThicknessTexture,
            set: (II, RI) => {
              II.useMaskFromThicknessTexture = RI
            }
          },
          metadata: RI
        }, oR, PR), (0, vI.k)(II, null, uI, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "refractionIntensityTexture" in II,
            get: II => II.refractionIntensityTexture,
            set: (II, RI) => {
              II.refractionIntensityTexture = RI
            }
          },
          metadata: RI
        }, yR, hR), (0, vI.k)(II, null, NI, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "translucencyIntensityTexture" in II,
            get: II => II.translucencyIntensityTexture,
            set: (II, RI) => {
              II.translucencyIntensityTexture = RI
            }
          },
          metadata: RI
        }, Is, Rs), (0, vI.k)(II, null, PI, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "translucencyColorTexture" in II,
            get: II => II.translucencyColorTexture,
            set: (II, RI) => {
              II.translucencyColorTexture = RI
            }
          },
          metadata: RI
        }, Qs, Ts), (0, vI.k)(II, null, hI, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: II => "useGltfStyleTextures" in II,
            get: II => II.useGltfStyleTextures,
            set: (II, RI) => {
              II.useGltfStyleTextures = RI
            }
          },
          metadata: RI
        }, es, gs), (0, vI.k)(null, null, xI, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: II => "_scatteringDiffusionProfileIndex" in II,
            get: II => II._scatteringDiffusionProfileIndex,
            set: (II, RI) => {
              II._scatteringDiffusionProfileIndex = RI
            }
          },
          metadata: RI
        }, cR, zR), (0, vI.k)(null, null, SI, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: II => "refractionIntensity" in II,
            get: II => II.refractionIntensity,
            set: (II, RI) => {
              II.refractionIntensity = RI
            }
          },
          metadata: RI
        }, JR, qR), (0, vI.k)(null, null, HI, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: II => "translucencyIntensity" in II,
            get: II => II.translucencyIntensity,
            set: (II, RI) => {
              II.translucencyIntensity = RI
            }
          },
          metadata: RI
        }, XR, wR), (0, vI.k)(null, null, ZI, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: II => "_volumeIndexOfRefraction" in II,
            get: II => II._volumeIndexOfRefraction,
            set: (II, RI) => {
              II._volumeIndexOfRefraction = RI
            }
          },
          metadata: RI
        }, dR, jR), (0, vI.k)(null, null, FI, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: II => "minimumThickness" in II,
            get: II => II.minimumThickness,
            set: (II, RI) => {
              II.minimumThickness = RI
            }
          },
          metadata: RI
        }, FR, iR), (0, vI.k)(null, null, iI, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: II => "maximumThickness" in II,
            get: II => II.maximumThickness,
            set: (II, RI) => {
              II.maximumThickness = RI
            }
          },
          metadata: RI
        }, mR, VR), (0, vI.k)(null, null, mI, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: II => "useThicknessAsDepth" in II,
            get: II => II.useThicknessAsDepth,
            set: (II, RI) => {
              II.useThicknessAsDepth = RI
            }
          },
          metadata: RI
        }, DR, BR), (0, vI.k)(null, null, DI, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: II => "tintColor" in II,
            get: II => II.tintColor,
            set: (II, RI) => {
              II.tintColor = RI
            }
          },
          metadata: RI
        }, tR, fR), (0, vI.k)(null, null, BI, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: II => "tintColorAtDistance" in II,
            get: II => II.tintColorAtDistance,
            set: (II, RI) => {
              II.tintColorAtDistance = RI
            }
          },
          metadata: RI
        }, YR, UR), (0, vI.k)(null, null, fI, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: II => "dispersion" in II,
            get: II => II.dispersion,
            set: (II, RI) => {
              II.dispersion = RI
            }
          },
          metadata: RI
        }, GR, uR), (0, vI.k)(null, null, YI, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: II => "diffusionDistance" in II,
            get: II => II.diffusionDistance,
            set: (II, RI) => {
              II.diffusionDistance = RI
            }
          },
          metadata: RI
        }, NR, aR), (0, vI.k)(null, null, aI, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: II => "translucencyColor" in II,
            get: II => II.translucencyColor,
            set: (II, RI) => {
              II.translucencyColor = RI
            }
          },
          metadata: RI
        }, ss, Ws), (0, vI.k)(null, null, IR, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: II => "applyAlbedoAfterSubSurface" in II,
            get: II => II.applyAlbedoAfterSubSurface,
            set: (II, RI) => {
              II.applyAlbedoAfterSubSurface = RI
            }
          },
          metadata: RI
        }, Ms, Os), (0, vI.k)(null, null, RR, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: II => "legacyTranslucency" in II,
            get: II => II.legacyTranslucency,
            set: (II, RI) => {
              II.legacyTranslucency = RI
            }
          },
          metadata: RI
        }, ls, As), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, II.DEFAULT_LEGACY_TRANSLUCENCY = !1, II
    })();
    var OR = sI(44008),
      lR = sI(43982),
      AR = sI(44018),
      cR = sI(44021),
      zR = sI(44025),
      JR = sI(44028),
      qR = sI(44035),
      XR = sI(44037),
      wR = sI(43516);
    const ER = {
      effect: null,
      subMesh: null
    };
    class kR extends((0, qR.d)((0, JR.b)(BI.c))) {}
    class bR extends((0, uI.g)(kR)) {
      constructor(II) {
        super(II), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class xR extends((0, XR.d)(aI.e)) {}
    let SR = (() => {
      var II, RI;
      let WI, QI = xR,
        eI = [],
        gI = [];
      return II = class extends QI {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(II) {
          this._realTimeFiltering = II, this.ZQI(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(II) {
          this._realTimeFilteringQuality = II, this.ZQI(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, vI.d)(this, RI, "f")
        }
        set debugMode(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        constructor(sI, WI) {
          super(sI, WI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || II.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new VI.r(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = II.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = GI.e.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new GI.e(0, 0, 0), this._albedoColor = new GI.e(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new GI.e(1, 1, 1), this._reflectionColor = new GI.e(1, 1, 1), this._emissiveColor = new GI.e(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = II.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new dI.g(16), this._globalAmbientColor = new GI.e(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, RI.set(this, (0, vI.l)(this, eI, 0)), this.debugLimit = ((0, vI.l)(this, gI), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new YI(this), this.clearCoat = new IR(this), this.iridescence = new sR(this), this.anisotropy = new QR(this), this.sheen = new eR(this), this.subSurface = new MR(this), this.detailMap = new OR.c(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), oI.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = CI(this.rU()), this.prePassConfiguration = new UI.c
        }
        get hasRenderTargetTextures() {
          return !!(oI.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === II.PBRMATERIAL_OPAQUE || this._transparencyMode === II.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === II.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== II.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(II, RI, sI) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const WI = RI._drawWrapper;
          if (WI.effect && this.isFrozen && WI._wasPreviouslyReady && WI._wasPreviouslyUsingInstances === sI) return !0;
          RI.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), RI.materialDefines = new bR(this._eventInfo.defineNames));
          const QI = RI.materialDefines;
          if (this._isReadyForSubMesh(RI)) return !0;
          const TI = this.rU(),
            eI = TI.iJ();
          if (QI._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, TI.texturesEnabled)) {
            if (this._albedoTexture && oI.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && oI.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && oI.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && oI.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && oI.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const II = this._getReflectionTexture();
            if (II && oI.e.ReflectionTextureEnabled) {
              if (!II.isReadyOrNotBlocking()) return !1;
              if (II.irradianceTexture) {
                if (!II.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!II.sphericalPolynomial && II.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && oI.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && oI.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (oI.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (eI.getCaps().standardDerivatives && this._bumpTexture && oI.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && oI.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = QI, this._eventInfo.subMesh = RI, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (QI._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (QI.AREALIGHTUSED || QI.CLUSTLIGHT_BATCH)
            for (let AI = 0; AI < II.lightSources.length; AI++)
              if (!II.lightSources[AI]._isReady()) return !1;
          if (eI.getCaps().standardDerivatives || II.isVerticesDataPresent(DI.i.NormalKind) || (II.createNormals(!0), rI.c.Warn("PBRMaterial: Normals have been created for the mesh: " + II.name)), !(0, yI.d)(TI, II, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const gI = RI.effect,
            MI = QI._areLightsDisposed,
            OI = this._prepareEffect(II, RI.getRenderingMesh(), QI, this.onCompiled, this.onError, sI, null);
          let lI = !1;
          if (OI)
            if (this._onEffectCreatedObservable && (ER.effect = OI, ER.subMesh = RI, this._onEffectCreatedObservable.notifyObservers(ER)), this.allowShaderHotSwapping && gI && !OI.isReady()) {
              if (QI.markAsUnprocessed(), lI = this.isFrozen, MI) return QI._areLightsDisposed = !0, !1
            } else TI.resetCachedMaterial(), RI.setEffect(OI, QI, this._materialContext);
          return !(!RI.effect || !RI.effect.isReady()) && (QI._renderId = TI.getRenderId(), WI._wasPreviouslyReady = !lI, WI._wasPreviouslyUsingInstances = !!sI, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(RI, sI, WI) {
          let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(RI, sI, WI, eI, gI), !WI.isDirty) return null;
          WI.markAsProcessed();
          const MI = this.rU().iJ(),
            OI = new PI.d;
          let lI = 0;
          WI.USESPHERICALINVERTEX && OI.addFallback(lI++, "USESPHERICALINVERTEX"), WI.FOG && OI.addFallback(lI, "FOG"), WI.SPECULARAA && OI.addFallback(lI, "SPECULARAA"), WI.POINTSIZE && OI.addFallback(lI, "POINTSIZE"), WI.LOGARITHMICDEPTH && OI.addFallback(lI, "LOGARITHMICDEPTH"), WI.PARALLAX && OI.addFallback(lI, "PARALLAX"), WI.PARALLAX_RHS && OI.addFallback(lI, "PARALLAX_RHS"), WI.PARALLAXOCCLUSION && OI.addFallback(lI++, "PARALLAXOCCLUSION"), WI.ENVIRONMENTBRDF && OI.addFallback(lI++, "ENVIRONMENTBRDF"), WI.TANGENT && OI.addFallback(lI++, "TANGENT"), WI.BUMP && OI.addFallback(lI++, "BUMP"), lI = (0, yI.A)(WI, OI, this._maxSimultaneousLights, lI), WI.SPECULARTERM && OI.addFallback(lI++, "SPECULARTERM"), WI.USESPHERICALFROMREFLECTIONMAP && OI.addFallback(lI++, "USESPHERICALFROMREFLECTIONMAP"), WI.USEIRRADIANCEMAP && OI.addFallback(lI++, "USEIRRADIANCEMAP"), WI.LIGHTMAP && OI.addFallback(lI++, "LIGHTMAP"), WI.NORMAL && OI.addFallback(lI++, "NORMAL"), WI.AMBIENT && OI.addFallback(lI++, "AMBIENT"), WI.EMISSIVE && OI.addFallback(lI++, "EMISSIVE"), WI.VERTEXCOLOR && OI.addFallback(lI++, "VERTEXCOLOR"), WI.MORPHTARGETS && OI.addFallback(lI++, "MORPHTARGETS"), WI.MULTIVIEW && OI.addFallback(0, "MULTIVIEW");
          const AI = [DI.i.PositionKind];
          WI.NORMAL && AI.push(DI.i.NormalKind), WI.TANGENT && AI.push(DI.i.TangentKind);
          for (let II = 1; II <= 6; ++II) WI["UV" + II] && AI.push(`uv${1===II?"":II}`);
          WI.VERTEXCOLOR && AI.push(DI.i.ColorKind), (0, yI.H)(AI, RI, WI, OI), (0, yI.L)(AI, WI), (0, yI.O)(AI, RI, WI), (0, yI.D)(AI, RI, WI);
          let cI = "pbr";
          const zI = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            JI = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, yI.mb)(zI, JI, !0);
          const qI = ["Material", "Scene", "Mesh"],
            XI = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: WI.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = OI, this._eventInfo.fallbackRank = lI, this._eventInfo.defines = WI, this._eventInfo.uniforms = zI, this._eventInfo.attributes = AI, this._eventInfo.samplers = JI, this._eventInfo.uniformBuffersNames = qI, this._eventInfo.customCode = void 0, this._eventInfo.mesh = RI, this._eventInfo.indexParameters = XI, this._callbackPluginEventGeneric(128, this._eventInfo), zR.c.AddUniformsAndSamplers(zI, JI), UI.c.AddUniforms(zI), UI.c.AddSamplers(JI), (0, lR.d)(zI), this._useVertexPulling) {
            const II = sI?.geometry;
            II && (this._vertexPullingMetadata = (0, AR.e)(II), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((II, RI) => {
              zI.push(`vp_${RI}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          NI.e && (NI.e.PrepareUniforms(zI, WI), NI.e.PrepareSamplers(JI, WI)), (0, yI.ob)({
            uniformsNames: zI,
            uniformBuffersNames: qI,
            samplers: JI,
            defines: WI,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const wI = {};
          this.customShaderNameResolve && (cI = this.customShaderNameResolve(cI, zI, qI, JI, WI, AI, wI));
          const EI = WI.toString(),
            kI = MI.createEffect(cI, {
              attributes: AI,
              uniformsNames: zI,
              uniformBuffersNames: qI,
              samplers: JI,
              defines: EI,
              fallbacks: OI,
              onCompiled: QI,
              onError: TI,
              indexParameters: XI,
              processFinalCode: wI.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: WI.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: II._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, MI);
          return this._eventInfo.customCode = void 0, kI
        }
        _prepareDefines(RI, sI, WI) {
          let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const eI = sI.hasThinInstances,
            gI = this.rU(),
            MI = gI.iJ();
          (0, yI.$)(gI, RI, WI, !0, this._maxSimultaneousLights, this._disableLighting), WI._needNormals = !0, (0, yI.eb)(gI, WI);
          const OI = this.needAlphaBlendingForMesh(RI) && this.rU().useOrderIndependentTransparency;
          if ((0, yI.ib)(gI, WI, this.canRenderToMRT && !OI), (0, yI.fb)(gI, WI, OI), zR.c.PrepareDefines(MI.currentRenderPassId, RI, WI), WI.METALLICWORKFLOW = this.isMetallicWorkflow(), WI._areTexturesDirty) {
            WI._needUVs = !1;
            for (let II = 1; II <= 6; ++II) WI["MAINUV" + II] = !1;
            if (gI.texturesEnabled) {
              WI.ALBEDODIRECTUV = 0, WI.BASE_WEIGHTDIRECTUV = 0, WI.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, WI.AMBIENTDIRECTUV = 0, WI.OPACITYDIRECTUV = 0, WI.EMISSIVEDIRECTUV = 0, WI.REFLECTIVITYDIRECTUV = 0, WI.MICROSURFACEMAPDIRECTUV = 0, WI.METALLIC_REFLECTANCEDIRECTUV = 0, WI.REFLECTANCEDIRECTUV = 0, WI.BUMPDIRECTUV = 0, WI.LIGHTMAPDIRECTUV = 0, MI.getCaps().textureLOD && (WI.LODBASEDMICROSFURACE = !0), this._albedoTexture && oI.e.DiffuseTextureEnabled ? ((0, yI.bb)(this._albedoTexture, WI, "ALBEDO"), WI.GAMMAALBEDO = this._albedoTexture.gammaSpace) : WI.ALBEDO = !1, this._baseWeightTexture && oI.e.BaseWeightTextureEnabled ? (0, yI.bb)(this._baseWeightTexture, WI, "BASE_WEIGHT") : WI.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && oI.e.BaseDiffuseRoughnessTextureEnabled ? (0, yI.bb)(this._baseDiffuseRoughnessTexture, WI, "BASE_DIFFUSE_ROUGHNESS") : WI.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && oI.e.AmbientTextureEnabled ? ((0, yI.bb)(this._ambientTexture, WI, "AMBIENT"), WI.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : WI.AMBIENT = !1, this._opacityTexture && oI.e.OpacityTextureEnabled ? ((0, yI.bb)(this._opacityTexture, WI, "OPACITY"), WI.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : WI.OPACITY = !1;
              const II = this._getReflectionTexture(),
                RI = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || MI.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, yI._)(gI, II, WI, this.realTimeFiltering, this.realTimeFilteringQuality, !RI), this._lightmapTexture && oI.e.LightmapTextureEnabled ? ((0, yI.bb)(this._lightmapTexture, WI, "LIGHTMAP"), WI.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, WI.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, WI.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : WI.LIGHTMAP = !1, this._emissiveTexture && oI.e.EmissiveTextureEnabled ? ((0, yI.bb)(this._emissiveTexture, WI, "EMISSIVE"), WI.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : WI.EMISSIVE = !1, oI.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, yI.bb)(this._metallicTexture, WI, "REFLECTIVITY"), WI.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, WI.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, WI.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, WI.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, WI.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, yI.bb)(this._reflectivityTexture, WI, "REFLECTIVITY"), WI.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, WI.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, WI.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : WI.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (WI.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, yI.bb)(this._metallicReflectanceTexture, WI, "METALLIC_REFLECTANCE"), WI.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : WI.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, yI.bb)(this._reflectanceTexture, WI, "REFLECTANCE"), WI.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : WI.REFLECTANCE = !1) : (WI.METALLIC_REFLECTANCE = !1, WI.REFLECTANCE = !1), this._microSurfaceTexture ? (0, yI.bb)(this._microSurfaceTexture, WI, "MICROSURFACEMAP") : WI.MICROSURFACEMAP = !1) : (WI.REFLECTIVITY = !1, WI.MICROSURFACEMAP = !1), MI.getCaps().standardDerivatives && this._bumpTexture && oI.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, yI.bb)(this._bumpTexture, WI, "BUMP"), this._useParallax && this._albedoTexture && oI.e.DiffuseTextureEnabled ? (WI.PARALLAX = !0, WI.PARALLAX_RHS = gI.useRightHandedSystem, WI.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : WI.PARALLAX = !1, WI.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (WI.BUMP = !1, WI.PARALLAX = !1, WI.PARALLAX_RHS = !1, WI.PARALLAXOCCLUSION = !1, WI.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && oI.e.ReflectionTextureEnabled ? (WI.ENVIRONMENTBRDF = !0, WI.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (WI.ENVIRONMENTBRDF = !1, WI.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? WI.ALPHAFROMALBEDO = !0 : WI.ALPHAFROMALBEDO = !1
            }
            WI.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === II.LIGHTFALLOFF_STANDARD ? (WI.USEPHYSICALLIGHTFALLOFF = !1, WI.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === II.LIGHTFALLOFF_GLTF ? (WI.USEPHYSICALLIGHTFALLOFF = !1, WI.USEGLTFLIGHTFALLOFF = !0) : (WI.USEPHYSICALLIGHTFALLOFF = !0, WI.USEGLTFLIGHTFALLOFF = !1), WI.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? WI.TWOSIDEDLIGHTING = !0 : WI.TWOSIDEDLIGHTING = !1, WI.MIRRORED = !!gI._mirroredCameraPosition, WI.SPECULARAA = MI.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(WI._areTexturesDirty || WI._areMiscDirty) && (WI.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, WI.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, WI.ALPHABLEND = this.needAlphaBlendingForMesh(RI), WI.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, WI.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), WI._areTexturesDirty && (WI.TEXTURE_REPETITION_MODE = MI.version > 1 || MI.isWebGPU ? this.textureRepetitionMode : 0), WI._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(WI), WI.FORCENORMALFORWARD = this._forceNormalForward, WI.RADIANCEOCCLUSION = this._useRadianceOcclusion, WI.HORIZONOCCLUSION = this._useHorizonOcclusion, WI._areMiscDirty && ((0, yI.cb)(RI, gI, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RI), WI, this._applyDecalMapAfterDetailMap, this._useVertexPulling, sI, this._isVertexOutputInvariant), WI.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !RI.isVerticesDataPresent(DI.i.NormalKind), WI.DEBUGMODE = this._debugMode), (0, yI.X)(gI, MI, this, WI, !!QI, TI, eI), this._eventInfo.defines = WI, this._eventInfo.mesh = RI, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, yI.T)(RI, WI, !0, !0, !0, this._transparencyMode !== II.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(II, RI, sI) {
          const WI = {
            clipPlane: !1,
            useInstances: !1,
            ...sI
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const sI = new bR(this._eventInfo.defineNames),
              QI = this._prepareEffect(II, II, sI, void 0, void 0, WI.useInstances, WI.clipPlane);
            this._onEffectCreatedObservable && (ER.effect = QI, ER.subMesh = null, this._onEffectCreatedObservable.notifyObservers(ER)), QI.isReady() ? RI && RI(this) : QI.onCompileObservable.add((() => {
              RI && RI(this)
            }))
          })()
        }
        buildUniformLayout() {
          const II = this._uniformBuffer;
          II.addUniform("vAlbedoInfos", 2), II.addUniform("vBaseWeightInfos", 2), II.addUniform("vBaseDiffuseRoughnessInfos", 2), II.addUniform("vAmbientInfos", 4), II.addUniform("vOpacityInfos", 2), II.addUniform("vEmissiveInfos", 2), II.addUniform("vLightmapInfos", 2), II.addUniform("vReflectivityInfos", 3), II.addUniform("vMicroSurfaceSamplerInfos", 2), II.addUniform("vBumpInfos", 3), II.addUniform("albedoMatrix", 16), II.addUniform("baseWeightMatrix", 16), II.addUniform("baseDiffuseRoughnessMatrix", 16), II.addUniform("ambientMatrix", 16), II.addUniform("opacityMatrix", 16), II.addUniform("emissiveMatrix", 16), II.addUniform("lightmapMatrix", 16), II.addUniform("reflectivityMatrix", 16), II.addUniform("microSurfaceSamplerMatrix", 16), II.addUniform("bumpMatrix", 16), II.addUniform("vTangentSpaceParams", 2), II.addUniform("vAlbedoColor", 4), II.addUniform("baseWeight", 1), II.addUniform("baseDiffuseRoughness", 1), II.addUniform("vLightingIntensity", 4), II.addUniform("pointSize", 1), II.addUniform("vReflectivityColor", 4), II.addUniform("vEmissiveColor", 3), II.addUniform("vAmbientColor", 3), II.addUniform("vDebugMode", 2), II.addUniform("vMetallicReflectanceFactors", 4), II.addUniform("vMetallicReflectanceInfos", 2), II.addUniform("metallicReflectanceMatrix", 16), II.addUniform("vReflectanceInfos", 2), II.addUniform("reflectanceMatrix", 16), II.addUniform("cameraInfo", 4), II.addUniform("vTextureRepetitionHexTilingParams", 4), (0, yI.kb)(II, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(II, RI, sI) {
          const WI = this.rU(),
            QI = sI.materialDefines;
          if (!QI) return;
          const TI = sI.effect;
          if (!TI) return;
          this._activeEffect = TI, RI.getMeshUniformBuffer().bindToEffect(TI, "Mesh"), RI.transferToEffect(II);
          const eI = WI.iJ();
          this._uniformBuffer.bindToEffect(TI, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, WI, RI, II, this.isFrozen), zR.c.Bind(eI.currentRenderPassId, this._activeEffect, RI, II, this);
          const gI = WI.activeCamera;
          gI ? this._uniformBuffer.updateFloat4("cameraInfo", gI.minZ, gI.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const MI = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", MI[0], MI[1], MI[2], MI[3]), this._eventInfo.subMesh = sI, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), QI.OBJECTSPACE_NORMALMAP && (II.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const OI = this._mustRebind(WI, TI, sI, RI.visibility),
            lI = eI._features.needToAlwaysBindUniformBuffers;
          (0, yI.e)(RI, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, AR.d)(this._activeEffect, this._vertexPullingMetadata);
          let AI = null;
          const cI = this._uniformBuffer;
          if (OI) {
            if (this.bindViewProjection(TI), AI = this._getReflectionTexture(), !cI.useUbo || !this.isFrozen || !cI.isSync || sI._drawWrapper._forceRebindOnNextCall) {
              if (WI.texturesEnabled && (this._albedoTexture && oI.e.DiffuseTextureEnabled && (cI.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, yI.x)(this._albedoTexture, cI, "albedo")), this._baseWeightTexture && oI.e.BaseWeightTextureEnabled && (cI.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, yI.x)(this._baseWeightTexture, cI, "baseWeight")), this._baseDiffuseRoughnessTexture && oI.e.BaseDiffuseRoughnessTextureEnabled && (cI.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, yI.x)(this._baseDiffuseRoughnessTexture, cI, "baseDiffuseRoughness")), this._ambientTexture && oI.e.AmbientTextureEnabled && (cI.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, yI.x)(this._ambientTexture, cI, "ambient")), this._opacityTexture && oI.e.OpacityTextureEnabled && (cI.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, yI.x)(this._opacityTexture, cI, "opacity")), this._emissiveTexture && oI.e.EmissiveTextureEnabled && (cI.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, yI.x)(this._emissiveTexture, cI, "emissive")), this._lightmapTexture && oI.e.LightmapTextureEnabled && (cI.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, yI.x)(this._lightmapTexture, cI, "lightmap")), oI.e.SpecularTextureEnabled && (this._metallicTexture ? (cI.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, yI.x)(this._metallicTexture, cI, "reflectivity")) : this._reflectivityTexture && (cI.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, yI.x)(this._reflectivityTexture, cI, "reflectivity")), this._metallicReflectanceTexture && (cI.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, yI.x)(this._metallicReflectanceTexture, cI, "metallicReflectance")), this._reflectanceTexture && QI.REFLECTANCE && (cI.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, yI.x)(this._reflectanceTexture, cI, "reflectance")), this._microSurfaceTexture && (cI.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, yI.x)(this._microSurfaceTexture, cI, "microSurfaceSampler"))), this._bumpTexture && eI.getCaps().standardDerivatives && oI.e.BumpTextureEnabled && !this._disableBumpMap && (cI.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, yI.x)(this._bumpTexture, cI, "bump"), WI._mirroredCameraPosition ? cI.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : cI.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, yI.i)(WI, QI, cI, this._reflectionColor, AI, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && cI.updateFloat("pointSize", this.pointSize), QI.METALLICWORKFLOW) {
                GI.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, GI.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const II = this.subSurface?._indexOfRefraction ?? 1.5,
                  RI = 1;
                GI.k.Color4[0].b = II;
                const sI = Math.pow((II - RI) / (II + RI), 2);
                GI.k.Color4[0].a = sI, cI.updateDirectColor4("vReflectivityColor", GI.k.Color4[0]), cI.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else cI.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              cI.updateColor3("vEmissiveColor", oI.e.EmissiveTextureEnabled ? this._emissiveColor : GI.e.BlackReadOnly), !QI.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? cI.updateColor4("vAlbedoColor", this._albedoColor, 1) : cI.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), cI.updateFloat("baseWeight", this._baseWeight), cI.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * WI.environmentIntensity, this._lightingInfos.w = this._specularIntensity, cI.updateVector4("vLightingIntensity", this._lightingInfos), WI.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), cI.updateColor3("vAmbientColor", this._globalAmbientColor), cI.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            WI.texturesEnabled && (this._albedoTexture && oI.e.DiffuseTextureEnabled && cI.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && oI.e.BaseWeightTextureEnabled && cI.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && oI.e.BaseDiffuseRoughnessTextureEnabled && cI.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && oI.e.AmbientTextureEnabled && cI.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && oI.e.OpacityTextureEnabled && cI.setTexture("opacitySampler", this._opacityTexture), (0, yI.k)(WI, QI, cI, AI, this.realTimeFiltering), QI.ENVIRONMENTBRDF && cI.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && oI.e.EmissiveTextureEnabled && cI.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && oI.e.LightmapTextureEnabled && cI.setTexture("lightmapSampler", this._lightmapTexture), oI.e.SpecularTextureEnabled && (this._metallicTexture ? cI.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && cI.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && cI.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && QI.REFLECTANCE && cI.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && cI.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && eI.getCaps().standardDerivatives && oI.e.BumpTextureEnabled && !this._disableBumpMap && cI.setTexture("bumpSampler", this._bumpTexture)), this.rU().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(RI) && this.rU().depthPeelingRenderer.bind(TI), this._eventInfo.subMesh = sI, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, lR.h)(this._activeEffect, this, WI), this.bindEyePosition(TI)
          } else lI && (this._needToBindSceneUbo = !0);
          !OI && this.isFrozen && !lI || !WI.lightsEnabled || this._disableLighting || (0, yI.o)(WI, RI, this._activeEffect, QI, this._maxSimultaneousLights), !OI && this.isFrozen || ((WI.fogEnabled && RI.applyFog && WI.fogMode !== mI.g.FOGMODE_NONE || AI || this.subSurface.refractionTexture || RI.receiveShadows || QI.PREPASS || QI.CLUSTLIGHT_BATCH) && this.bindView(TI), (0, yI.g)(WI, RI, this._activeEffect, !0), QI.NUM_MORPH_INFLUENCERS && (0, yI.q)(RI, this._activeEffect), QI.BAKED_VERTEX_ANIMATION_TEXTURE && RI.bakedVertexAnimationManager?.bind(TI, QI.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, yI.p)(QI, this._activeEffect, WI)), this._afterBind(RI, this._activeEffect, sI), cI.update()
        }
        getAnimatables() {
          const II = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && II.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && II.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && II.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && II.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && II.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && II.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && II.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? II.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && II.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && II.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && II.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && II.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && II.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && II.push(this._microSurfaceTexture), II
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.rU().environmentTexture
        }
        getActiveTextures() {
          const II = super.getActiveTextures();
          return this._albedoTexture && II.push(this._albedoTexture), this._baseWeightTexture && II.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && II.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && II.push(this._ambientTexture), this._opacityTexture && II.push(this._opacityTexture), this._reflectionTexture && II.push(this._reflectionTexture), this._emissiveTexture && II.push(this._emissiveTexture), this._reflectivityTexture && II.push(this._reflectivityTexture), this._metallicTexture && II.push(this._metallicTexture), this._metallicReflectanceTexture && II.push(this._metallicReflectanceTexture), this._reflectanceTexture && II.push(this._reflectanceTexture), this._microSurfaceTexture && II.push(this._microSurfaceTexture), this._bumpTexture && II.push(this._bumpTexture), this._lightmapTexture && II.push(this._lightmapTexture), II
        }
        hasTexture(II) {
          return !!super.hasTexture(II) || (this._albedoTexture === II || (this._baseWeightTexture === II || (this._baseDiffuseRoughnessTexture === II || (this._ambientTexture === II || (this._opacityTexture === II || (this._reflectionTexture === II || (this._emissiveTexture === II || (this._reflectivityTexture === II || (this._metallicTexture === II || (this._metallicReflectanceTexture === II || (this._reflectanceTexture === II || (this._microSurfaceTexture === II || (this._bumpTexture === II || this._lightmapTexture === II)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const II = this.rU().enableSubSurfaceForPrePass();
          return II && (II.enabled = !0), !0
        }
        dispose(II, RI) {
          this._breakShaderLoadedCheck = !0, RI && (this._environmentBRDFTexture && this.rU().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(II, RI)
        }
      }, RI = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(QI[Symbol.metadata] ?? null) : void 0;
        WI = [(0, KI.c)("_markAllSubMeshesAsMiscDirty")], (0, vI.k)(II, null, WI, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: II => "debugMode" in II,
            get: II => II.debugMode,
            set: (II, RI) => {
              II.debugMode = RI
            }
          },
          metadata: RI
        }, eI, gI), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II.PBRMATERIAL_OPAQUE = TI.d.MATERIAL_OPAQUE, II.PBRMATERIAL_ALPHATEST = TI.d.MATERIAL_ALPHATEST, II.PBRMATERIAL_ALPHABLEND = TI.d.MATERIAL_ALPHABLEND, II.PBRMATERIAL_ALPHATESTANDBLEND = TI.d.MATERIAL_ALPHATESTANDBLEND, II.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, II.LIGHTFALLOFF_PHYSICAL = 0, II.LIGHTFALLOFF_GLTF = 1, II.LIGHTFALLOFF_STANDARD = 2, II.ForceGLSL = !1, II._ShaderLoader = new cR.b((() => [Promise.all([sI.e(670), sI.e(681)]).then((() => sI(67353))), Promise.all([sI.e(675), sI.e(671), sI.e(733), sI.e(684), sI.e(732)]).then((() => sI(67375)))]), (() => [Promise.all([sI.e(689), sI.e(691), sI.e(698)]).then((() => sI(67464))), Promise.all([sI.e(689), sI.e(692), sI.e(736), sI.e(702), sI.e(735)]).then((() => sI(67486)))])), II
    })();
    Object.getOwnPropertyDescriptor(SR.prototype, "decalMap") || Object.defineProperty(SR.prototype, "decalMap", (0, wR.g)("PBRBaseMaterial", "decalMap")), (0, sI(56721).b)();
    var HR = sI(43645);
    var pR = sI(43721),
      vR = sI(56703),
      KR = sI(43459),
      rR = sI(43469),
      dR = sI(43567);
    let jR = !1;
    const nR = new GI.f,
      ZR = new GI.f;
    class LR extends vR.d {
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
      set wrapU(II) {
        if (this._textures)
          for (let RI = 0; RI < this._textures.length; RI++) this._textures[RI].wrapU = II
      }
      set wrapV(II) {
        if (this._textures)
          for (let RI = 0; RI < this._textures.length; RI++) this._textures[RI].wrapV = II
      }
      constructor(II, RI, sI, WI, QI, TI) {
        const eI = !(!QI || !QI.generateMipMaps) && QI.generateMipMaps,
          gI = !(!QI || !QI.generateDepthTexture) && QI.generateDepthTexture,
          MI = QI && QI.depthTextureFormat ? QI.depthTextureFormat : 15,
          OI = !QI || void 0 === QI.doNotChangeAspectRatio || QI.doNotChangeAspectRatio,
          lI = !(!QI || !QI.drawOnlyOnFirstAttachmentByDefault) && QI.drawOnlyOnFirstAttachmentByDefault;
        if (super(II, RI, WI, eI, OI, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), jR || (jR = !0, rR.ThinEngine.prototype.restoreSingleAttachment = function() {
            const II = this._gl;
            this.bindAttachments([II.BACK])
          }, rR.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const II = this._gl;
            this.bindAttachments([II.COLOR_ATTACHMENT0])
          }, rR.ThinEngine.prototype.buildTextureLayout = function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const sI = this._gl,
              WI = [];
            if (RI) WI.push(sI.BACK);
            else
              for (let QI = 0; QI < II.length; QI++) II[QI] ? WI.push(sI["COLOR_ATTACHMENT" + QI]) : WI.push(sI.NONE);
            return WI
          }, rR.ThinEngine.prototype.bindAttachments = function(II) {
            const RI = this._gl,
              sI = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, sI)
              for (let WI = 0; WI < II.length; WI++) II[WI] !== RI.NONE && sI[WI] && (0, dR.g)(sI[WI].format) && (this._integerMRTAttachmentsMask |= 1 << WI);
            RI.drawBuffers(II)
          }, rR.ThinEngine.prototype.clearAttachments = function(II, RI, sI, WI) {
            let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const eI = this._currentRenderTarget?.textures;
            let gI = !1;
            if (sI && II && eI)
              for (let MI = 0; MI < RI.length; MI++) {
                const II = eI[MI];
                if (RI[MI] !== this._gl.NONE && II && (0, dR.g)(II.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  gI = !0;
                  break
                }
              }
            if (!gI || !II || !eI) return this.bindAttachments(RI), void this.clear(II, sI, WI, QI, TI);
            this.bindAttachments(RI), this._applyColorWriteState();
            for (let MI = 0; MI < RI.length; MI++) {
              const sI = eI[MI];
              if (RI[MI] !== this._gl.NONE && sI) {
                let RI = II;
                if ((0, dR.g)(sI.format)) {
                  const WI = (0, dR.k)(sI.type);
                  RI = WI ? nR : ZR;
                  const QI = WI ? 255 : 1;
                  RI.r = Math.round(II.r * QI), RI.g = Math.round(II.g * QI), RI.b = Math.round(II.b * QI), RI.a = Math.round(II.a * QI)
                }
                this._clearColorAttachment(MI, RI, sI.format, sI.type)
              }
            }
            if (WI || QI) {
              const II = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, WI, QI, TI)
              } finally {
                this._integerMRTAttachmentsMask = II
              }
            }
          }, rR.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              sI = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, II.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(II), RI || this.generateMipMapsMultiFramebuffer(II), sI && (II._MSAAFramebuffer && this._bindUnboundFramebuffer(II._framebuffer), sI()), this._bindUnboundFramebuffer(null)
          }, rR.ThinEngine.prototype.createMultipleRenderTarget = function(II, RI) {
            let sI, WI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              QI = !1,
              TI = !0,
              eI = !1,
              gI = !1,
              MI = 1,
              OI = 1,
              lI = [],
              AI = [],
              cI = [],
              zI = [],
              JI = [],
              qI = [],
              XI = [],
              wI = [],
              EI = [],
              kI = !1;
            const bI = this._createHardwareRenderTargetWrapper(!0, !1, II);
            void 0 !== RI && (QI = void 0 !== RI.generateMipMaps && RI.generateMipMaps, TI = void 0 === RI.generateDepthBuffer || RI.generateDepthBuffer, eI = void 0 !== RI.generateStencilBuffer && RI.generateStencilBuffer, gI = void 0 !== RI.generateDepthTexture && RI.generateDepthTexture, MI = RI.VOI ?? 1, OI = RI.samples ?? OI, lI = RI.types || lI, AI = RI.samplingModes || AI, cI = RI.useSRGBBuffers || cI, zI = RI.formats || zI, JI = RI.targetTypes || JI, qI = RI.faceIndex || qI, XI = RI.layerIndex || XI, wI = RI.layerCounts || wI, EI = RI.labels || EI, kI = RI.dontCreateTextures ?? !1, this.cq > 1 && (13 === RI.depthTextureFormat || 17 === RI.depthTextureFormat || 16 === RI.depthTextureFormat || 14 === RI.depthTextureFormat || 18 === RI.depthTextureFormat) && (sI = RI.depthTextureFormat)), void 0 === sI && (sI = eI ? 13 : 14);
            const xI = this._gl,
              SI = this._currentFramebuffer,
              HI = xI.createFramebuffer();
            this._bindUnboundFramebuffer(HI);
            const pI = II.width ?? II,
              vI = II.height ?? II,
              KI = [],
              dI = [],
              jI = this.cq > 1 && (13 === sI || 17 === sI || 18 === sI);
            bI.label = RI?.label ?? "MultiRenderTargetWrapper", bI._framebuffer = HI, bI._generateDepthBuffer = gI || TI, bI._generateStencilBuffer = gI ? jI : eI, bI._depthStencilBuffer = this._setupFramebufferDepthAttachments(bI._generateStencilBuffer, bI._generateDepthBuffer, pI, vI, 1, sI), bI._attachments = dI;
            for (let nI = 0; nI < MI; nI++) {
              let II = AI[nI] || 3,
                RI = lI[nI] || 0,
                sI = cI[nI] || !1;
              const WI = zI[nI] || 5,
                TI = JI[nI] || 3553,
                eI = wI[nI] ?? 1;
              (1 !== RI || this._caps.textureFloatLinearFiltering) && (2 !== RI || this._caps.textureHalfFloatLinearFiltering) || (II = 1);
              const gI = this._getSamplingParameters(II, QI);
              1 !== RI || this._caps.textureFloat || (RI = 0, rI.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), sI = sI && this._caps.supportSRGBBuffers && (this.cq > 1 || this.isWebGPU);
              const MI = this.cq > 1,
                OI = xI[MI ? "COLOR_ATTACHMENT" + nI : "COLOR_ATTACHMENT" + nI + "_WEBGL"];
              if (dI.push(OI), -1 === TI || kI) continue;
              const qI = new KR.c(this, 6);
              KI[nI] = qI, xI.activeTexture(xI["TEXTURE" + nI]), xI.bindTexture(TI, qI._hardwareTexture.underlyingResource), xI.texParameteri(TI, xI.TEXTURE_MAG_FILTER, gI.mag), xI.texParameteri(TI, xI.TEXTURE_MIN_FILTER, gI.min), xI.texParameteri(TI, xI.TEXTURE_WRAP_S, xI.CLAMP_TO_EDGE), xI.texParameteri(TI, xI.TEXTURE_WRAP_T, xI.CLAMP_TO_EDGE);
              const XI = this._getRGBABufferInternalSizedFormat(RI, WI, sI),
                SI = this._getInternalFormat(WI),
                HI = this._getWebGLTextureType(RI);
              if (!MI || 35866 !== TI && 32879 !== TI)
                if (34067 === TI) {
                  for (let II = 0; II < 6; II++) xI.texImage2D(xI.TEXTURE_CUBE_MAP_POSITIVE_X + II, 0, XI, pI, vI, 0, SI, HI, null);
                  qI.isCube = !0
                } else xI.texImage2D(xI.TEXTURE_2D, 0, XI, pI, vI, 0, SI, HI, null);
              else 35866 === TI ? qI.is2DArray = !0 : qI.is3D = !0, qI.baseDepth = qI.depth = eI, xI.texImage3D(TI, 0, XI, pI, vI, eI, 0, SI, HI, null);
              QI && xI.generateMipmap(TI), this._bindTextureDirectly(TI, null), qI.baseWidth = pI, qI.baseHeight = vI, qI.width = pI, qI.height = vI, qI.isReady = !0, qI.samples = 1, qI.generateMipMaps = QI, qI.samplingMode = II, qI.type = RI, qI._useSRGBBuffer = sI, qI.format = WI, qI.label = EI[nI] ?? bI.label + "-Texture" + nI, this._internalTexturesCache.push(qI)
            }
            if (gI && this._caps.depthTextureExtension && !kI) {
              const II = new KR.c(this, 14);
              let RI = 5,
                WI = xI.DEPTH_COMPONENT16,
                TI = xI.DEPTH_COMPONENT,
                eI = xI.UNSIGNED_SHORT,
                gI = xI.DEPTH_ATTACHMENT;
              this.cq < 2 ? WI = xI.DEPTH_COMPONENT : 14 === sI ? (RI = 1, eI = xI.FLOAT, WI = xI.DEPTH_COMPONENT32F) : 18 === sI ? (RI = 0, eI = xI.FLOAT_32_UNSIGNED_INT_24_8_REV, WI = xI.DEPTH32F_STENCIL8, TI = xI.DEPTH_STENCIL, gI = xI.DEPTH_STENCIL_ATTACHMENT) : 16 === sI ? (RI = 0, eI = xI.UNSIGNED_INT, WI = xI.DEPTH_COMPONENT24, gI = xI.DEPTH_ATTACHMENT) : 13 !== sI && 17 !== sI || (RI = 12, eI = xI.UNSIGNED_INT_24_8, WI = xI.DEPTH24_STENCIL8, TI = xI.DEPTH_STENCIL, gI = xI.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(xI.TEXTURE_2D, II, !0), xI.texParameteri(xI.TEXTURE_2D, xI.TEXTURE_MAG_FILTER, xI.NEAREST), xI.texParameteri(xI.TEXTURE_2D, xI.TEXTURE_MIN_FILTER, xI.NEAREST), xI.texParameteri(xI.TEXTURE_2D, xI.TEXTURE_WRAP_S, xI.CLAMP_TO_EDGE), xI.texParameteri(xI.TEXTURE_2D, xI.TEXTURE_WRAP_T, xI.CLAMP_TO_EDGE), xI.texImage2D(xI.TEXTURE_2D, 0, WI, pI, vI, 0, TI, eI, null), xI.framebufferTexture2D(xI.FRAMEBUFFER, gI, xI.TEXTURE_2D, II._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(xI.TEXTURE_2D, null), bI._depthStencilTexture = II, bI._depthStencilTextureWithStencil = jI, II.baseWidth = pI, II.baseHeight = vI, II.width = pI, II.height = vI, II.isReady = !0, II.samples = 1, II.generateMipMaps = QI, II.samplingMode = 1, II.format = sI, II.type = RI, II.label = bI.label + "-DepthStencil", KI[MI] = II, this._internalTexturesCache.push(II)
            }
            if (bI.setTextures(KI), WI && xI.drawBuffers(dI), this._bindUnboundFramebuffer(SI), bI.setLayerAndFaceIndices(XI, qI), this.resetTextureCache(), kI) {
              if (OI > 1) {
                const II = xI.createFramebuffer();
                if (!II) throw new Error("Unable to create multi sampled framebuffer");
                bI._samples = OI, bI._MSAAFramebuffer = II, MI > 0 && WI && (this._bindUnboundFramebuffer(II), xI.drawBuffers(dI), this._bindUnboundFramebuffer(SI))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(bI, OI, WI);
            return bI
          }, rR.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(II, RI) {
            let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.cq < 2 || !II) return 1;
            if (II.samples === RI) return RI;
            const WI = this._gl;
            RI = Math.min(RI, this.getCaps().maxMSAASamples), II._depthStencilBuffer && (WI.deleteRenderbuffer(II._depthStencilBuffer), II._depthStencilBuffer = null), II._MSAAFramebuffer && (WI.deleteFramebuffer(II._MSAAFramebuffer), II._MSAAFramebuffer = null);
            const QI = II._attachments.length;
            for (let eI = 0; eI < QI; eI++) {
              const RI = II.textures[eI]._hardwareTexture;
              RI?.releaseMSAARenderBuffers()
            }
            if (RI > 1 && "function" === typeof WI.renderbufferStorageMultisample) {
              const TI = WI.createFramebuffer();
              if (!TI) throw new Error("Unable to create multi sampled framebuffer");
              II._MSAAFramebuffer = TI, this._bindUnboundFramebuffer(TI);
              const eI = [];
              for (let sI = 0; sI < QI; sI++) {
                const QI = II.textures[sI],
                  TI = QI._hardwareTexture,
                  gI = WI[this.cq > 1 ? "COLOR_ATTACHMENT" + sI : "COLOR_ATTACHMENT" + sI + "_WEBGL"],
                  MI = this._createRenderBuffer(QI.width, QI.height, RI, -1, this._getRGBABufferInternalSizedFormat(QI.type, QI.format, QI._useSRGBBuffer), gI);
                if (!MI) throw new Error("Unable to create multi sampled framebuffer");
                TI.addMSAARenderBuffer(MI), QI.samples = RI, eI.push(gI)
              }
              sI && WI.drawBuffers(eI)
            } else this._bindUnboundFramebuffer(II._framebuffer);
            const TI = II._depthStencilTexture ? II._depthStencilTexture.format : void 0;
            return II._depthStencilBuffer = this._setupFramebufferDepthAttachments(II._generateStencilBuffer, II._generateDepthBuffer, II.width, II.height, RI, TI), this._bindUnboundFramebuffer(null), II._samples = RI, RI
          }, rR.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(II) {
            const RI = II,
              sI = this._gl;
            if (RI.isMulti)
              for (let WI = 0; WI < RI._attachments.length; WI++) {
                const II = RI.textures[WI];
                !II?.generateMipMaps || II?.isCube || II?.is3D || (this._bindTextureDirectly(sI.TEXTURE_2D, II, !0), sI.generateMipmap(sI.TEXTURE_2D), this._bindTextureDirectly(sI.TEXTURE_2D, null))
              }
          }, rR.ThinEngine.prototype.resolveMultiFramebuffer = function(II) {
            const RI = II,
              sI = this._gl;
            if (!RI._MSAAFramebuffer || !RI.isMulti) return;
            let WI = RI.resolveMSAAColors ? sI.COLOR_BUFFER_BIT : 0;
            WI |= RI._generateDepthBuffer && RI.resolveMSAADepth ? sI.DEPTH_BUFFER_BIT : 0, WI |= RI._generateStencilBuffer && RI.resolveMSAAStencil ? sI.STENCIL_BUFFER_BIT : 0;
            const QI = RI._attachments,
              TI = QI.length;
            sI.bindFramebuffer(sI.READ_FRAMEBUFFER, RI._MSAAFramebuffer), sI.bindFramebuffer(sI.DRAW_FRAMEBUFFER, RI._framebuffer);
            for (let eI = 0; eI < TI; eI++) {
              const II = RI.textures[eI];
              for (let RI = 0; RI < TI; RI++) QI[RI] = sI.NONE;
              QI[eI] = sI[this.cq > 1 ? "COLOR_ATTACHMENT" + eI : "COLOR_ATTACHMENT" + eI + "_WEBGL"], sI.readBuffer(QI[eI]), sI.drawBuffers(QI), sI.blitFramebuffer(0, 0, II.width, II.height, 0, 0, II.width, II.height, WI, sI.NEAREST)
            }
            for (let eI = 0; eI < TI; eI++) QI[eI] = sI[this.cq > 1 ? "COLOR_ATTACHMENT" + eI : "COLOR_ATTACHMENT" + eI + "_WEBGL"];
            sI.drawBuffers(QI), sI.bindFramebuffer(this._gl.FRAMEBUFFER, RI._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = TI;
        const AI = [],
          cI = [],
          zI = [],
          JI = [],
          qI = [],
          XI = [],
          wI = [],
          EI = [];
        this._initTypes(sI, AI, cI, zI, JI, qI, XI, wI, EI, QI);
        const kI = !QI || void 0 === QI.generateDepthBuffer || QI.generateDepthBuffer,
          bI = !(!QI || void 0 === QI.generateStencilBuffer) && QI.generateStencilBuffer,
          xI = QI && QI.samples ? QI.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: cI,
          generateMipMaps: eI,
          generateDepthBuffer: kI,
          generateStencilBuffer: bI,
          generateDepthTexture: gI,
          depthTextureFormat: MI,
          types: AI,
          VOI: sI,
          useSRGBBuffers: zI,
          samples: xI,
          formats: JI,
          targetTypes: qI,
          faceIndex: XI,
          layerIndex: wI,
          layerCounts: EI,
          labels: TI,
          label: II
        }, this._count = sI, this._drawOnlyOnFirstAttachmentByDefault = lI, sI > 0 && (this._createInternalTextures(), this._createTextures(TI))
      }
      _initTypes(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        for (let lI = 0; lI < II; lI++) OI && OI.types && void 0 !== OI.types[lI] ? RI.push(OI.types[lI]) : RI.push(OI && OI.defaultType ? OI.defaultType : 0), OI && OI.samplingModes && void 0 !== OI.samplingModes[lI] ? sI.push(OI.samplingModes[lI]) : sI.push(jI.d.BILINEAR_SAMPLINGMODE), OI && OI.useSRGBBuffers && void 0 !== OI.useSRGBBuffers[lI] ? WI.push(OI.useSRGBBuffers[lI]) : WI.push(!1), OI && OI.formats && void 0 !== OI.formats[lI] ? QI.push(OI.formats[lI]) : QI.push(5), OI && OI.targetTypes && void 0 !== OI.targetTypes[lI] ? TI.push(OI.targetTypes[lI]) : TI.push(3553), OI && OI.faceIndex && void 0 !== OI.faceIndex[lI] ? eI.push(OI.faceIndex[lI]) : eI.push(0), OI && OI.layerIndex && void 0 !== OI.layerIndex[lI] ? gI.push(OI.layerIndex[lI]) : gI.push(0), OI && OI.layerCounts && void 0 !== OI.layerCounts[lI] ? MI.push(OI.layerCounts[lI]) : MI.push(1)
      }
      _createInternaTextureIndexMapping() {
        const II = {},
          RI = [];
        if (!this._renderTarget) return RI;
        const sI = this._renderTarget.textures;
        for (let WI = 0; WI < sI.length; WI++) {
          const QI = sI[WI];
          if (!QI) continue;
          const TI = II[QI.uniqueId];
          void 0 !== TI ? RI[WI] = TI : II[QI.uniqueId] = WI
        }
        return RI
      }
      _rebuild() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || II) return;
        const WI = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), RI && (this._releaseTextures(), this._createTextures(sI));
        const QI = this._renderTarget.textures;
        for (let TI = 0; TI < QI.length; TI++) {
          const II = this._textures[TI];
          void 0 !== WI[TI] && this._renderTarget.setTexture(QI[WI[TI]], TI), II._texture = QI[TI], II._texture && (II._noMipmap = !II._texture.useMipMaps, II._useSRGBBuffer = II._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let II = 0; II < this._textures.length; II++) this._textures[II]._texture = null, this._textures[II].dispose()
      }
      _createTextures(II) {
        const RI = this._renderTarget.textures;
        this._textures = [];
        for (let sI = 0; sI < RI.length; sI++) {
          const WI = new jI.d(null, this.rU());
          II?.[sI] && (WI.name = II[sI]), WI._texture = RI[sI], WI._texture && (WI._noMipmap = !WI._texture.useMipMaps, WI._useSRGBBuffer = WI._texture._useSRGBBuffer), this._textures.push(WI)
        }
      }
      setInternalTexture(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === RI && (this._texture = II), this.renderTarget.setTexture(II, RI, sI), this.textures[RI] || (this.textures[RI] = new jI.d(null, this.rU()), this.textures[RI].name = this._textureNames?.[RI] ?? this.textures[RI].name), this.textures[RI]._texture = II, this.textures[RI]._noMipmap = !II.useMipMaps, this.textures[RI]._useSRGBBuffer = II._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[RI] = II.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[RI] = II.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[RI] = II._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[RI])) {
          let sI;
          sI = II.is2DArray ? 35866 : II.isCube ? 34067 : II.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[RI] = sI
        }
      }
      setLayerAndFaceIndex(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[II] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[II] = RI), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[II] = sI), this.renderTarget.setLayerAndFaceIndex(II, RI, sI))
      }
      setLayerAndFaceIndices(II, RI) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = II, this._multiRenderTargetOptions.faceIndex = RI, this.renderTarget.setLayerAndFaceIndices(II, RI))
      }
      get samples() {
        return this._samples
      }
      set samples(II) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(II) : this._samples = II
      }
      resize(II) {
        this._processSizeParameter(II), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(II, RI, sI) {
        this._multiRenderTargetOptions.VOI = II, this._count = II;
        const WI = [],
          QI = [],
          TI = [],
          eI = [],
          gI = [],
          MI = [],
          OI = [],
          lI = [];
        this._textureNames = sI, this._initTypes(II, WI, QI, TI, eI, gI, MI, OI, lI, RI), this._multiRenderTargetOptions.types = WI, this._multiRenderTargetOptions.samplingModes = QI, this._multiRenderTargetOptions.useSRGBBuffers = TI, this._multiRenderTargetOptions.formats = eI, this._multiRenderTargetOptions.targetTypes = gI, this._multiRenderTargetOptions.faceIndex = MI, this._multiRenderTargetOptions.layerIndex = OI, this._multiRenderTargetOptions.layerCounts = lI, this._multiRenderTargetOptions.labels = sI, this._rebuild(!1, !0, sI)
      }
      _unbindFrameBuffer(II, RI) {
        this._renderTarget && II.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(RI)
        }))
      }
      dispose() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), II ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const II = this._renderTarget?.textures;
        if (II) {
          for (let RI = II.length - 1; RI >= 0; RI--) this._textures[RI]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var CR = sI(43805);
    class FR {
      constructor(II) {
        this.name = CR.e.NAME_GEOMETRYBUFFERRENDERER, this.Uq = II
      }
      register() {
        this.Uq._gatherRenderTargetsStage.registerStep(CR.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(II) {
        this.Uq._geometryBufferRenderer && II.push(this.Uq._geometryBufferRenderer.getGBuffer())
      }
    }
    let iR = !1;
    var mR;
    ! function(II) {
      II[II.Small = 0] = "Small", II[II.Medium = 1] = "Medium", II[II.Large = 2] = "Large", II[II.ExtraLarge = 3] = "ExtraLarge"
    }(mR || (mR = {}));
    const VR = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      DR = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class BR {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(II) {
        if (II && this._enableMeshBlendTag && !this._scene.iJ().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = II
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(II) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = II, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(II, RI) {
        II === BR.POSITION_TEXTURE_TYPE ? (this._positionIndex = RI, this._enablePosition = !0) : II === BR.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = RI, this._enableVelocity = !0) : II === BR.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = RI, this._enableVelocityLinear = !0) : II === BR.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = RI, this._enableReflectivity = !0) : II === BR.DEPTH_TEXTURE_TYPE ? (this._depthIndex = RI, this._enableDepth = !0) : II === BR.NORMAL_TEXTURE_TYPE ? (this._normalIndex = RI, this._enableNormal = !0) : II === BR.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = RI, this._enableScreenspaceDepth = !0) : II === BR.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = RI, this._enableIrradiance = !0) : II === BR.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = RI, this._enableObjectId = !0) : II === BR.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = RI, this._enableMeshBlendTag = !0)
      }
      _setAttachments(II) {
        this._attachmentsFromPrePass = II
      }
      _linkInternalTexture(II) {
        this._multiRenderTarget.setInternalTexture(II, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(II) {
        this._multiRenderTarget.renderList = II
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(II) {
        switch (II) {
          case BR.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case BR.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case BR.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case BR.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case BR.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case BR.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case BR.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case BR.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case BR.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case BR.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(II) {
        this._enableDepth = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(II) {
        this._enableNormal = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(II) {
        this._enablePosition = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(II) {
        this._enableVelocity = II, II || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = II
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(II) {
        this._enableVelocityLinear = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(II) {
        this._enableReflectivity = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(II) {
        this._enableScreenspaceDepth = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(II) {
        this._enableIrradiance = II, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(II) {
        if (II && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (II && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (II && !this._enableObjectId && !this._linkedWithPrePass) {
          const II = this._scene.iJ(),
            RI = Math.min(II.getCaps().maxDrawBuffers ?? 1, 8),
            sI = this._assignRenderTargetIndices()[0] + 1;
          if (II.getCaps().drawBuffersExtension && sI > RI) throw new Error(`GeometryBufferRenderer: ${sI} color attachments were requested, but this engine supports at most ${RI}`)
        }
        this._enableObjectId = II, II || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(II) {
        if (this._enableMeshBlendTag !== II) {
          if (II) {
            const II = this._scene.iJ();
            if (! function(II) {
                return "NATIVE" !== II.shaderPlatformName && (II.isWebGPU || 2 === II.cq)
              }(II)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !II.isWebGPU && !II.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const RI = Math.min(II.getCaps().maxDrawBuffers ?? 1, 8),
                sI = this._assignRenderTargetIndices()[0] + 1;
              if (II.getCaps().drawBuffersExtension && sI > RI) throw new Error(`GeometryBufferRenderer: ${sI} color attachments were requested, but this engine supports at most ${RI}`)
            }
          }
          this._enableMeshBlendTag = II, II || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get Uq() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        var QI;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new GI.f(0, 0, 0, 0), this._clearDepthColor = new GI.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = II, this._ratioOrDimensions = RI, this._useUbo = II.iJ().supportsUniformBuffers, this._depthFormat = sI, this._textureTypesAndFormats = WI || {}, this._initShaderSourceAsync(), QI = BR, iR || (iR = !0, Object.defineProperty(mI.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(II) {
            II && II.isSupported && (this._geometryBufferRenderer = II)
          },
          enumerable: !0,
          configurable: !0
        }), mI.g.prototype.enableGeometryBufferRenderer = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            sI = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new QI(this, II, RI, sI), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, mI.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, QI._SceneComponentInitialization = II => {
          let RI = II._getComponent(CR.e.NAME_GEOMETRYBUFFERRENDERER);
          RI || (RI = new FR(II), II.fTI(RI))
        }), BR._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.iJ().isWebGPU && !BR.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([sI.e(690).then((() => sI(67699))), Promise.all([sI.e(689), sI.e(701)]).then((() => sI(67708)))])) : await Promise.all([sI.e(673).then((() => sI(67714))), sI.e(672).then((() => sI(67721)))]), this._shadersLoaded = !0
      }
      isReady(II, RI) {
        if (!this._shadersLoaded) return !1;
        const sI = II.tJ();
        if (sI && sI.disableDepthWrite) return !1;
        if (function(II) {
            return II._isGaussianSplatting || "GaussianSplattingMesh" === (RI = II.getClassName()) || "GaussianSplattingStream" === RI;
            var RI
          }(II.getMesh())) return !1;
        const WI = [],
          QI = [DI.i.PositionKind],
          TI = II.getMesh();
        TI.isVerticesDataPresent(DI.i.NormalKind) && (WI.push("#define HAS_NORMAL_ATTRIBUTE"), QI.push(DI.i.NormalKind));
        let eI = !1,
          gI = !1;
        if (sI) {
          let II = !1;
          if (sI.needAlphaTestingForMesh(TI) && sI.getAlphaTestTexture() && (WI.push("#define ALPHATEST"), WI.push(`#define ALPHATEST_UV${sI.getAlphaTestTexture().coordinatesIndex+1}`), II = !0), (sI.bumpTexture || sI.normalTexture || sI.geometryNormalTexture) && oI.e.BumpTextureEnabled) {
            const RI = sI.bumpTexture || sI.normalTexture || sI.geometryNormalTexture;
            WI.push("#define BUMP"), WI.push(`#define BUMP_UV${RI.coordinatesIndex+1}`), II = !0
          }
          if (this._enableReflectivity) {
            let RI = !1;
            if ("PBRMetallicRoughnessMaterial" === sI.getClassName()) sI.metallicRoughnessTexture && (WI.push("#define ORMTEXTURE"), WI.push(`#define REFLECTIVITY_UV${sI.metallicRoughnessTexture.coordinatesIndex+1}`), WI.push("#define METALLICWORKFLOW"), II = !0, RI = !0), null != sI.metallic && (WI.push("#define METALLIC"), WI.push("#define METALLICWORKFLOW"), RI = !0), null != sI.roughness && (WI.push("#define ROUGHNESS"), WI.push("#define METALLICWORKFLOW"), RI = !0), RI && (sI.baseTexture && (WI.push("#define ALBEDOTEXTURE"), WI.push(`#define ALBEDO_UV${sI.baseTexture.coordinatesIndex+1}`), sI.baseTexture.gammaSpace && WI.push("#define GAMMAALBEDO"), II = !0), sI.baseColor && WI.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === sI.getClassName()) sI.specularGlossinessTexture ? (WI.push("#define SPECULARGLOSSINESSTEXTURE"), WI.push(`#define REFLECTIVITY_UV${sI.specularGlossinessTexture.coordinatesIndex+1}`), II = !0, sI.specularGlossinessTexture.gammaSpace && WI.push("#define GAMMAREFLECTIVITYTEXTURE")) : sI.specularColor && WI.push("#define REFLECTIVITYCOLOR"), null != sI.glossiness && WI.push("#define GLOSSINESS");
            else if ("PBRMaterial" === sI.getClassName()) sI.metallicTexture && (WI.push("#define ORMTEXTURE"), WI.push(`#define REFLECTIVITY_UV${sI.metallicTexture.coordinatesIndex+1}`), WI.push("#define METALLICWORKFLOW"), II = !0, RI = !0), null != sI.metallic && (WI.push("#define METALLIC"), WI.push("#define METALLICWORKFLOW"), RI = !0), null != sI.roughness && (WI.push("#define ROUGHNESS"), WI.push("#define METALLICWORKFLOW"), RI = !0), RI ? (sI.albedoTexture && (WI.push("#define ALBEDOTEXTURE"), WI.push(`#define ALBEDO_UV${sI.albedoTexture.coordinatesIndex+1}`), sI.albedoTexture.gammaSpace && WI.push("#define GAMMAALBEDO"), II = !0), sI.albedoColor && WI.push("#define ALBEDOCOLOR")) : (sI.reflectivityTexture ? (WI.push("#define SPECULARGLOSSINESSTEXTURE"), WI.push(`#define REFLECTIVITY_UV${sI.reflectivityTexture.coordinatesIndex+1}`), sI.reflectivityTexture.gammaSpace && WI.push("#define GAMMAREFLECTIVITYTEXTURE"), II = !0) : sI.reflectivityColor && WI.push("#define REFLECTIVITYCOLOR"), null != sI.microSurface && WI.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === sI.getClassName()) sI.specularTexture && (WI.push("#define REFLECTIVITYTEXTURE"), WI.push(`#define REFLECTIVITY_UV${sI.specularTexture.coordinatesIndex+1}`), sI.specularTexture.gammaSpace && WI.push("#define GAMMAREFLECTIVITYTEXTURE"), II = !0), sI.specularColor && WI.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === sI.getClassName()) {
              const RI = sI;
              WI.push("#define METALLIC"), WI.push("#define ROUGHNESS"), RI._useRoughnessFromMetallicTextureGreen && RI.baseMetalnessTexture ? (WI.push("#define ORMTEXTURE"), WI.push(`#define REFLECTIVITY_UV${RI.baseMetalnessTexture.coordinatesIndex+1}`), II = !0) : RI.baseMetalnessTexture ? (WI.push("#define METALLIC_TEXTURE"), WI.push(`#define METALLIC_UV${RI.baseMetalnessTexture.coordinatesIndex+1}`), II = !0) : RI.specularRoughnessTexture && (WI.push("#define ROUGHNESS_TEXTURE"), WI.push(`#define ROUGHNESS_UV${RI.specularRoughnessTexture.coordinatesIndex+1}`), II = !0), RI.baseColorTexture && (WI.push("#define ALBEDOTEXTURE"), WI.push(`#define ALBEDO_UV${RI.baseColorTexture.coordinatesIndex+1}`), RI.baseColorTexture.gammaSpace && WI.push("#define GAMMAALBEDO"), II = !0), RI.baseColor && WI.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (WI.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === sI.getClassName())) {
            const RI = sI;
            RI.subsurfaceWeight > 0 && RI.subsurfaceWeightTexture && (WI.push("#define SUBSURFACE_WEIGHT"), WI.push(`#define SUBSURFACEWEIGHT_UV${RI.subsurfaceWeightTexture.coordinatesIndex+1}`), II = !0), RI.transmissionWeight > 0 && RI.transmissionWeightTexture && (WI.push("#define TRANSMISSION_WEIGHT"), WI.push(`#define TRANSMISSIONWEIGHT_UV${RI.transmissionWeightTexture.coordinatesIndex+1}`), II = !0)
          }
          II && (WI.push("#define NEED_UV"), TI.isVerticesDataPresent(DI.i.UVKind) && (QI.push(DI.i.UVKind), WI.push("#define UV1"), eI = !0), TI.isVerticesDataPresent(DI.i.UV2Kind) && (QI.push(DI.i.UV2Kind), WI.push("#define UV2"), gI = !0))
        }
        if (this._enableDepth && (WI.push("#define DEPTH"), WI.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (WI.push("#define NORMAL"), WI.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (WI.push("#define POSITION"), WI.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (WI.push("#define VELOCITY"), WI.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(TI) && WI.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (WI.push("#define VELOCITY_LINEAR"), WI.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(TI) && WI.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (WI.push("#define REFLECTIVITY"), WI.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (WI.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), WI.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          WI.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), WI.push("#define IRRADIANCE");
          const II = this._scene;
          if (II.environmentTexture) {
            const RI = {};
            let QI = !1,
              TI = 0;
            "OpenPBRMaterial" !== sI.getClassName() && "StandardMaterial" !== sI.getClassName() && "PBRMetallicRoughnessMaterial" !== sI.getClassName() && "PBRSpecularGlossinessMaterial" !== sI.getClassName() && "PBRMaterial" !== sI.getClassName() || (QI = !!sI.realtimeFiltering, TI = sI.realtimeFilteringQuality || 0), (0, yI._)(II, II.environmentTexture, RI, QI, TI, !0);
            for (const II in RI) RI[II] && WI.push("#define " + II);
            RI.USEIRRADIANCEMAP || WI.push("#define SPHERICAL_HARMONICS");
            const eI = II.postProcessRenderPipelineManager.supportedPipelines.find((II => "IBLShadowsRenderPipeline" === II.getClassName()));
            if (eI) {
              const II = eI;
              II._getAccumulatedTexture() && (WI.push("#define IBL_SHADOW_TEXTURE"), II.coloredShadows && WI.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (WI.push("#define OBJECT_ID"), WI.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (WI.push("#define MESH_BLEND_TAG"), WI.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && WI.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && WI.push("#define ENCODE_NORMAL"), TI.useBones && TI.computeBonesUsingShaders && TI.skeleton ? (QI.push(DI.i.MatricesIndicesKind), QI.push(DI.i.MatricesWeightsKind), TI.numBoneInfluencers > 4 && (QI.push(DI.i.MatricesIndicesExtraKind), QI.push(DI.i.MatricesWeightsExtraKind)), WI.push("#define NUM_BONE_INFLUENCERS " + TI.numBoneInfluencers), WI.push("#define BONETEXTURE " + TI.skeleton.isUsingTextureForMatrices), WI.push("#define BonesPerMesh " + (TI.skeleton.bones.length + 1))) : (WI.push("#define NUM_BONE_INFLUENCERS 0"), WI.push("#define BONETEXTURE false"), WI.push("#define BonesPerMesh 0"));
        const MI = TI.morphTargetManager ? (0, yI.P)(TI.morphTargetManager, WI, QI, TI, !0, !0, !1, eI, gI, !1) : 0;
        RI && (WI.push("#define INSTANCES"), (0, yI.sb)(QI, this._enableVelocity || this._enableVelocityLinear), II.getRenderingMesh().hasThinInstances && WI.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? WI.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : WI.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, lR.m)(sI, this._scene, WI);
        const OI = this._scene.iJ(),
          lI = II._getDrawWrapper(void 0, !0),
          AI = lI.defines,
          cI = WI.join("\n");
        return AI !== cI && lI.setEffect(OI.createEffect("geometry", {
          attributes: QI,
          uniformsNames: DR,
          samplers: VR,
          defines: cI,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: MI
          },
          shaderLanguage: this.shaderLanguage
        }, OI), cI), lI.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(II) {
        if (this._enableObjectId && 1 !== II) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== II) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = II
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.iJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.Uq.iJ()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Uq.iJ().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const II = [],
          RI = [];
        let sI = 0;
        return this._enableDepth && (this._depthIndex = sI, sI++, II.push("gBuffer_Depth"), RI.push(this._textureTypesAndFormats[BR.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = sI, sI++, II.push("gBuffer_Normal"), RI.push(this._textureTypesAndFormats[BR.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = sI, sI++, II.push("gBuffer_Position"), RI.push(this._textureTypesAndFormats[BR.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = sI, sI++, II.push("gBuffer_Velocity"), RI.push(this._textureTypesAndFormats[BR.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = sI, sI++, II.push("gBuffer_VelocityLinear"), RI.push(this._textureTypesAndFormats[BR.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = sI, sI++, II.push("gBuffer_Reflectivity"), RI.push(this._textureTypesAndFormats[BR.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = sI, sI++, II.push("gBuffer_ScreenspaceDepth"), RI.push(this._textureTypesAndFormats[BR.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = sI, sI++, II.push("gBuffer_Irradiance"), RI.push(this._textureTypesAndFormats[BR.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = sI, sI++, II.push("gBuffer_ObjectId"), RI.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = sI, sI++, II.push("gBuffer_MeshBlendTag"), RI.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [sI, II, RI]
      }
      _createRenderTargets() {
        const II = this._scene.iJ(),
          [RI, sI, WI] = this._assignRenderTargetIndices(),
          QI = Math.min(II.getCaps().maxDrawBuffers ?? 1, 8);
        if (II.getCaps().drawBuffersExtension && RI > QI) throw new Error(`GeometryBufferRenderer: ${RI} color attachments were requested, but this engine supports at most ${QI}`);
        let eI = 0;
        II._caps.textureFloat && II._caps.textureFloatLinearFiltering ? eI = 1 : II._caps.textureHalfFloat && II._caps.textureHalfFloatLinearFiltering && (eI = 2);
        const gI = this._getRenderTargetDimensions(),
          MI = [],
          OI = [],
          lI = [];
        for (const TI of WI) TI ? (MI.push(TI.textureType), OI.push(TI.textureFormat), lI.push(TI.samplingMode ?? 2)) : (MI.push(eI), OI.push(5), lI.push(2));
        if (this._normalsAreUnsigned = 11 === MI[BR.NORMAL_TEXTURE_TYPE] || 13 === MI[BR.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new LR("gBuffer", gI, RI, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: MI,
            formats: OI,
            samplingModes: lI,
            depthTextureFormat: this._depthFormat
          }, sI.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = jI.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = jI.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const AI = [!0],
          cI = [!1],
          zI = [!0];
        for (let TI = 1; TI < RI; ++TI) AI.push(!0), zI.push(!1), cI.push(!0);
        const JI = II.buildTextureLayout(AI),
          qI = II.buildTextureLayout(cI),
          XI = II.buildTextureLayout(zI);
        this._multiRenderTarget.onClearObservable.add((II => {
          const RI = this.useSpecificClearForDepthTexture ? qI : JI;
          II.clearAttachments(this._clearColor, RI, !0, !0, !0), this.useSpecificClearForDepthTexture && II.clearAttachments(this._clearDepthColor, XI, !0, !1, !1), II.bindAttachments(JI)
        })), this._resizeObserver = II.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const wI = II => {
          const RI = II.getRenderingMesh(),
            sI = II.getEffectiveMesh(),
            WI = this._scene,
            QI = WI.iJ(),
            eI = II.tJ();
          if (!eI) return;
          if (sI._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[sI.uniqueId] && (this._previousTransformationMatrices[sI.uniqueId] = {
              FA: VI.c.Identity(),
              viewProjection: WI.getTransformMatrix()
            }, RI.skeleton)) {
            const II = RI.skeleton.getTransformMatrices(RI);
            this._previousBonesTransformationMatrices[RI.uniqueId] = this._copyBonesTransformationMatrices(II, new Float32Array(II.length))
          }
          const gI = RI._getInstancesRenderList(II._id, !!II.getReplacementMesh());
          if (gI.mustReturn) return;
          const MI = QI.getCaps().instancedArrays && (null !== gI.visibleInstances[II._id] || RI.hasThinInstances),
            OI = sI.getWorldMatrix();
          if (this.isReady(II, MI)) {
            const lI = II._getDrawWrapper();
            if (!lI) return;
            const AI = lI.effect;
            let cI;
            QI.enableEffect(lI), MI || RI._bind(II, AI, eI.fillMode), this._useUbo ? ((0, yI.u)(AI, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (AI.setMatrix("viewProjection", WI.getTransformMatrix()), AI.setMatrix("view", WI.getViewMatrix()), this._scene.bindEyePosition(AI, "vEyePosition"));
            if (RI._instanceDataStorage.isFrozen || !eI.backFaceCulling && null === eI.sideOrientation) cI = RI._effectiveSideOrientation;
            else {
              const II = sI._getWorldMatrixDeterminant();
              cI = eI._getEffectiveOrientation(RI), II < 0 && (cI = cI === TI.d.ClockWiseSideOrientation ? TI.d.CounterClockWiseSideOrientation : TI.d.ClockWiseSideOrientation)
            }
            if (eI._preBind(lI, cI), eI.needAlphaTestingForMesh(sI)) {
              const II = eI.getAlphaTestTexture();
              II && (AI.setTexture("diffuseSampler", II), AI.setMatrix("diffuseMatrix", II.getTextureMatrix()), AI.setFloat("alphaCutOff", eI.alphaCutOff ?? .4))
            }
            if ((eI.bumpTexture || eI.normalTexture || eI.geometryNormalTexture) && WI.iJ().getCaps().standardDerivatives && oI.e.BumpTextureEnabled) {
              const II = eI.bumpTexture || eI.normalTexture || eI.geometryNormalTexture;
              AI.setFloat3("vBumpInfos", II.coordinatesIndex, 1 / II.level, eI.parallaxScaleBias), AI.setMatrix("bumpMatrix", II.getTextureMatrix()), AI.setTexture("bumpSampler", II), AI.setFloat2("vTangentSpaceParams", eI.invertNormalMapX ? -1 : 1, eI.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === eI.getClassName()) null !== eI.metallicRoughnessTexture && (AI.setTexture("reflectivitySampler", eI.metallicRoughnessTexture), AI.setMatrix("reflectivityMatrix", eI.metallicRoughnessTexture.getTextureMatrix())), null !== eI.metallic && AI.setFloat("metallic", eI.metallic), null !== eI.roughness && AI.setFloat("glossiness", 1 - eI.roughness), null !== eI.baseTexture && (AI.setTexture("albedoSampler", eI.baseTexture), AI.setMatrix("albedoMatrix", eI.baseTexture.getTextureMatrix())), null !== eI.baseColor && AI.setColor3("albedoColor", eI.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === eI.getClassName()) null !== eI.specularGlossinessTexture ? (AI.setTexture("reflectivitySampler", eI.specularGlossinessTexture), AI.setMatrix("reflectivityMatrix", eI.specularGlossinessTexture.getTextureMatrix())) : null !== eI.specularColor && AI.setColor3("reflectivityColor", eI.specularColor), null !== eI.glossiness && AI.setFloat("glossiness", eI.glossiness);
            else if ("PBRMaterial" === eI.getClassName()) null !== eI.metallicTexture && (AI.setTexture("reflectivitySampler", eI.metallicTexture), AI.setMatrix("reflectivityMatrix", eI.metallicTexture.getTextureMatrix())), null !== eI.metallic && AI.setFloat("metallic", eI.metallic), null !== eI.roughness && AI.setFloat("glossiness", 1 - eI.roughness), null !== eI.roughness || null !== eI.metallic || null !== eI.metallicTexture ? (null !== eI.albedoTexture && (AI.setTexture("albedoSampler", eI.albedoTexture), AI.setMatrix("albedoMatrix", eI.albedoTexture.getTextureMatrix())), null !== eI.albedoColor && AI.setColor3("albedoColor", eI.albedoColor)) : (null !== eI.reflectivityTexture ? (AI.setTexture("reflectivitySampler", eI.reflectivityTexture), AI.setMatrix("reflectivityMatrix", eI.reflectivityTexture.getTextureMatrix())) : null !== eI.reflectivityColor && AI.setColor3("reflectivityColor", eI.reflectivityColor), null !== eI.microSurface && AI.setFloat("glossiness", eI.microSurface));
            else if ("StandardMaterial" === eI.getClassName()) null !== eI.specularTexture && (AI.setTexture("reflectivitySampler", eI.specularTexture), AI.setMatrix("reflectivityMatrix", eI.specularTexture.getTextureMatrix())), null !== eI.specularColor && AI.setColor3("reflectivityColor", eI.specularColor);
            else if ("OpenPBRMaterial" === eI.getClassName()) {
              const II = eI;
              II._useRoughnessFromMetallicTextureGreen && II.baseMetalnessTexture ? (AI.setTexture("reflectivitySampler", II.baseMetalnessTexture), AI.setMatrix("reflectivityMatrix", II.baseMetalnessTexture.getTextureMatrix())) : II.baseMetalnessTexture ? (AI.setTexture("metallicSampler", II.baseMetalnessTexture), AI.setMatrix("metallicMatrix", II.baseMetalnessTexture.getTextureMatrix())) : II.specularRoughnessTexture && (AI.setTexture("roughnessSampler", II.specularRoughnessTexture), AI.setMatrix("roughnessMatrix", II.specularRoughnessTexture.getTextureMatrix())), AI.setFloat("metallic", II.baseMetalness), AI.setFloat("glossiness", 1 - II.specularRoughness), null !== II.baseColorTexture && (AI.setTexture("albedoSampler", II.baseColorTexture), AI.setMatrix("albedoMatrix", II.baseColorTexture.getTextureMatrix())), null !== II.baseColor && AI.setColor3("albedoColor", II.baseColor)
            }
            if (this._enableIrradiance && WI.environmentTexture) {
              const II = WI.environmentTexture,
                RI = WI.postProcessRenderPipelineManager.supportedPipelines.find((II => "IBLShadowsRenderPipeline" === II.getClassName()));
              if (RI) {
                const II = RI._getAccumulatedTexture();
                II && (AI.setTexture("iblShadowSampler", II), AI.setFloat2("shadowTextureSize", II.getSize().width, II.getSize().height))
              }
              if (AI.setMatrix("reflectionMatrix", II.getReflectionTextureMatrix()), AI.setFloat2("vReflectionInfos", II.level * WI.iblIntensity, 0), AI.setTexture("reflectionSampler", II), II.irradianceTexture && (AI.setTexture("irradianceSampler", II.irradianceTexture), II.irradianceTexture._dominantDirection && AI.setVector3("vReflectionDominantDirection", II.irradianceTexture._dominantDirection)), II.sphericalPolynomial) {
                const RI = II.sphericalPolynomial;
                if (RI.preScaledHarmonics) {
                  const II = RI.preScaledHarmonics;
                  AI.setVector3("vSphericalL00", II.l00), AI.setVector3("vSphericalL1_1", II.l1_1), AI.setVector3("vSphericalL10", II.l10), AI.setVector3("vSphericalL11", II.l11), AI.setVector3("vSphericalL2_2", II.l2_2), AI.setVector3("vSphericalL2_1", II.l2_1), AI.setVector3("vSphericalL20", II.l20), AI.setVector3("vSphericalL21", II.l21), AI.setVector3("vSphericalL22", II.l22)
                } else AI.setFloat3("vSphericalX", RI.x.x, RI.x.y, RI.x.z), AI.setFloat3("vSphericalY", RI.y.x, RI.y.y, RI.y.z), AI.setFloat3("vSphericalZ", RI.z.x, RI.z.y, RI.z.z), AI.setFloat3("vSphericalXX_ZZ", RI.xx.x - RI.zz.x, RI.xx.y - RI.zz.y, RI.xx.z - RI.zz.z), AI.setFloat3("vSphericalYY_ZZ", RI.yy.x - RI.zz.x, RI.yy.y - RI.zz.y, RI.yy.z - RI.zz.z), AI.setFloat3("vSphericalZZ", RI.zz.x, RI.zz.y, RI.zz.z), AI.setFloat3("vSphericalXY", RI.xy.x, RI.xy.y, RI.xy.z), AI.setFloat3("vSphericalYZ", RI.yz.x, RI.yz.y, RI.yz.z), AI.setFloat3("vSphericalZX", RI.zx.x, RI.zx.y, RI.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === eI.getClassName()) {
                const II = eI;
                AI.setFloat("vSubsurfaceWeight", II.subsurfaceWeight), II.subsurfaceWeightTexture && (AI.setTexture("subsurfaceWeightSampler", II.subsurfaceWeightTexture), AI.setMatrix("subsurfaceWeightMatrix", II.subsurfaceWeightTexture.getTextureMatrix())), AI.setFloat("vTransmissionWeight", II.transmissionWeight), II.transmissionWeightTexture && (AI.setTexture("transmissionWeightSampler", II.transmissionWeightTexture), AI.setMatrix("transmissionWeightMatrix", II.transmissionWeightTexture.getTextureMatrix())), AI.setFloat("vTransmissionScatterAnisotropy", II.transmissionScatterAnisotropy), AI.setFloat("vSubsurfaceScatterAnisotropy", II.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, lR.h)(AI, eI, this._scene), RI.useBones && RI.computeBonesUsingShaders && RI.skeleton) {
              const II = RI.skeleton;
              if (II.isUsingTextureForMatrices && AI.getUniformIndex("boneTextureInfo") > -1) {
                const sI = II.getTransformMatrixTexture(RI);
                AI.setTexture("boneSampler", sI), AI.setFloat2("boneTextureInfo", II._textureWidth, II._textureHeight)
              } else AI.setMatrices("mBones", RI.skeleton.getTransformMatrices(RI));
              (this._enableVelocity || this._enableVelocityLinear) && AI.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[RI.uniqueId])
            }
            if ((0, yI.q)(RI, AI), RI.morphTargetManager && RI.morphTargetManager.isUsingTextureForTargets && RI.morphTargetManager._bind(AI), (this._enableVelocity || this._enableVelocityLinear) && (AI.setMatrix("previousWorld", this._previousTransformationMatrices[sI.uniqueId].FA), AI.setMatrix("previousViewProjection", this._previousTransformationMatrices[sI.uniqueId].viewProjection)), this._enableObjectId) {
              let II = RI.uniqueId;
              if (this.objectIdProvider) II = (0, zR.i)(RI, this.objectIdProvider);
              else if (II > 16777215) throw new Error(`Invalid geometry object ID ${II} for mesh "${RI.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              AI.setFloat("objectId", II)
            }
            if (this._enableMeshBlendTag) {
              const II = this.meshBlendTagProvider ? (0, zR.f)(RI, this.meshBlendTagProvider) : RI.meshBlendingTag;
              AI.setInt("meshBlendTag", II)
            }
            MI && RI.hasThinInstances && AI.setMatrix("world", OI), RI._processRendering(sI, II, AI, eI.fillMode, gI, MI, ((II, RI) => {
              II || AI.setMatrix("world", RI)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[sI.uniqueId].FA = OI.clone(), this._previousTransformationMatrices[sI.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), RI.skeleton && this._copyBonesTransformationMatrices(RI.skeleton.getTransformMatrices(RI), this._previousBonesTransformationMatrices[sI.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (RI, sI, WI) => {
          if ((WI || 0 === sI) && RI.HZ)
            for (let QI = 0; QI < RI.HZ.length; ++QI) {
              const sI = RI.HZ[QI],
                WI = sI.tJ(),
                TI = sI.getRenderingMesh();
              if (!WI) continue;
              const eI = TI._getInstancesRenderList(sI._id, !!sI.getReplacementMesh()),
                gI = II.getCaps().instancedArrays && (null !== eI.visibleInstances[sI._id] || TI.hasThinInstances);
              if (!this.isReady(sI, gI)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (RI, sI, WI, QI) => {
          let TI;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.iJ().bindAttachments(this._attachmentsFromPrePass)
          }
          if (QI.length) {
            for (II.setColorWrite(!1), TI = 0; TI < QI.length; TI++) wI(QI.data[TI]);
            II.setColorWrite(!0)
          }
          for (TI = 0; TI < RI.length; TI++) wI(RI.data[TI]);
          for (II.setDepthWrite(!1), TI = 0; TI < sI.length; TI++) wI(sI.data[TI]);
          if (this.renderTransparentMeshes)
            for (TI = 0; TI < WI.length; TI++) wI(WI.data[TI]);
          II.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const II = this._scene.iJ();
        return {
          width: Math.max(1, Math.floor(II.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(II.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(II, RI) {
        for (let sI = 0; sI < II.length; sI++) RI[sI] = II[sI];
        return RI
      }
    }
    BR.ForceGLSL = !1, BR.DEPTH_TEXTURE_TYPE = 0, BR.NORMAL_TEXTURE_TYPE = 1, BR.POSITION_TEXTURE_TYPE = 2, BR.VELOCITY_TEXTURE_TYPE = 3, BR.REFLECTIVITY_TEXTURE_TYPE = 4, BR.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, BR.VELOCITY_LINEAR_TEXTURE_TYPE = 6, BR.IRRADIANCE_TEXTURE_TYPE = 7, BR.OBJECT_ID_TEXTURE_TYPE = 8, BR.MESH_BLEND_TAG_TEXTURE_TYPE = 9, BR._SceneComponentInitialization = II => {
      throw (0, wR.l)("GeometryBufferRendererSceneComponent")
    };
    var tR = sI(40277);
    const fR = {
      effect: null,
      subMesh: null
    };

    function YR(II) {
      if ("number" === typeof II) return 1;
      if (II instanceof VI.j) return 2;
      if (II instanceof VI.n || II instanceof GI.e) return 3;
      if (II instanceof VI.r || II instanceof GI.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class UR {
      populateVectorFromLinkedProperties(II) {
        const RI = YR(II);
        for (const sI in this.linkedProperties) {
          const II = this.linkedProperties[sI],
            WI = II.numComponents;
          if (RI < WI || II.targetUniformComponentOffset > RI - WI) return void(1 == WI ? rI.c.Error(`Float property ${II.name} has an offset that is too large.`) : rI.c.Error(`Vector${WI} property ${II.name} won't fit in Vector${RI} or has an offset that is too large.`));
          "number" === typeof II.value ? UR._tmpArray[II.targetUniformComponentOffset] = II.value : II.value.toArray(UR._tmpArray, II.targetUniformComponentOffset)
        }
        II.eA(UR._tmpArray)
      }
      constructor(II, RI) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = II, this.numComponents = RI
      }
    }
    UR._tmpArray = [0, 0, 0, 0];
    class GR {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = II, this.targetUniformName = sI, this.defaultValue = RI, this.value = RI, this.targetUniformComponentNum = WI, this.targetUniformComponentOffset = QI, this.requiredDefine = TI
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : YR(this.defaultValue)
      }
    }
    class uR {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(II, RI, sI) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = II, this.samplerPrefix = RI, this.textureDefine = sI
      }
    }
    class NR extends((0, qR.d)((0, JR.b)(BI.c))) {}
    class aR extends(function(II) {
      return class extends II {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(NR)) {}
    class oR extends((0, uI.g)(aR)) {
      constructor(II) {
        super(II), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class PR extends((0, XR.d)(aI.e)) {}
    let yR = (() => {
        var II, RI, WI, QI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, nI, ZI, LI, CI, mI, BI, tI, fI, YI, uI, aI, hI, IR, RR, sR, WR, QR, TR, eR, gR, MR, OR, JR, qR, XR, wR, ER, kR, bR, xR, SR, vR, KR, rR, dR, jR, nR, ZR, LR, CR, FR, iR, mR, VR, DR, tR, YR, NR, aR, yR, hR, Is, Rs, ss, Ws, Qs, Ts, es, gs, Ms, Os, ls, As, cs, zs, qs, Xs, ws, Es, ks, bs, xs, Ss, Hs, ps, vs, Ks, rs, ds, ns;
        let Zs, Ls, Cs, Fs, is, ms, Vs, Ds, Bs, ts, fs, Ys, Us, Gs, us, Ns, as, os, Ps, ys, hs, IW, RW, sW, WW, QW, TW, eW, gW, MW, OW, lW, AW, cW, zW, JW, qW, XW, wW, EW, kW, bW, xW, SW, HW, pW, vW, KW, rW, dW, jW, nW, ZW, LW, CW, FW, iW, mW, VW, DW, BW, tW, fW, YW, UW, GW, uW, NW, aW, oW, PW, yW, hW, IQ, RQ, sQ, WQ, QQ, TQ, eQ, gQ, MQ, OQ, lQ, AQ, cQ, zQ, JQ, qQ, XQ, wQ, EQ, kQ, bQ, xQ, SQ, HQ, pQ, vQ, KQ, rQ, dQ, jQ, nQ, ZQ, LQ = PR,
          CQ = [],
          FQ = [],
          iQ = [],
          mQ = [],
          VQ = [],
          DQ = [],
          BQ = [],
          tQ = [],
          fQ = [],
          YQ = [],
          UQ = [],
          GQ = [],
          uQ = [],
          NQ = [],
          aQ = [],
          oQ = [],
          PQ = [],
          yQ = [],
          hQ = [],
          IT = [],
          RT = [],
          sT = [],
          WT = [],
          QT = [],
          TT = [],
          eT = [],
          gT = [],
          MT = [],
          OT = [],
          lT = [],
          AT = [],
          cT = [],
          zT = [],
          JT = [],
          qT = [],
          XT = [],
          wT = [],
          ET = [],
          kT = [],
          bT = [],
          xT = [],
          ST = [],
          HT = [],
          pT = [],
          vT = [],
          KT = [],
          rT = [],
          dT = [],
          jT = [],
          nT = [],
          ZT = [],
          LT = [],
          CT = [],
          FT = [],
          iT = [],
          mT = [],
          VT = [],
          DT = [],
          BT = [],
          tT = [],
          fT = [],
          YT = [],
          UT = [],
          GT = [],
          uT = [],
          NT = [],
          aT = [],
          oT = [],
          PT = [],
          yT = [],
          hT = [],
          Ie = [],
          Re = [],
          se = [],
          We = [],
          Qe = [],
          Te = [],
          ee = [],
          ge = [],
          Me = [],
          Oe = [],
          le = [],
          Ae = [],
          ce = [],
          ze = [],
          Je = [],
          qe = [],
          Xe = [],
          we = [],
          Ee = [],
          ke = [],
          be = [],
          xe = [],
          Se = [],
          He = [],
          pe = [],
          ve = [],
          Ke = [],
          re = [],
          de = [],
          je = [],
          ne = [],
          Ze = [],
          Le = [],
          Ce = [],
          Fe = [],
          ie = [],
          me = [],
          Ve = [],
          De = [],
          Be = [],
          te = [],
          fe = [],
          Ye = [],
          Ue = [],
          Ge = [],
          ue = [],
          Ne = [],
          ae = [],
          oe = [],
          Pe = [],
          ye = [],
          he = [],
          Ig = [],
          Rg = [],
          sg = [],
          Wg = [],
          Qg = [],
          Tg = [],
          eg = [],
          gg = [],
          Mg = [],
          Og = [],
          lg = [],
          Ag = [],
          cg = [],
          zg = [],
          Jg = [],
          qg = [],
          Xg = [],
          wg = [],
          Eg = [],
          kg = [],
          bg = [],
          xg = [],
          Sg = [],
          Hg = [],
          pg = [],
          vg = [],
          Kg = [],
          rg = [],
          dg = [],
          jg = [],
          ng = [],
          Zg = [],
          Lg = [],
          Cg = [],
          Fg = [],
          ig = [],
          mg = [],
          Vg = [],
          Dg = [],
          Bg = [],
          tg = [],
          fg = [],
          Yg = [],
          Ug = [],
          Gg = [],
          ug = [],
          Ng = [],
          ag = [],
          og = [],
          Pg = [],
          yg = [],
          hg = [],
          IM = [],
          RM = [],
          sM = [],
          WM = [],
          QM = [],
          TM = [],
          eM = [],
          gM = [],
          MM = [],
          OM = [],
          lM = [],
          AM = [],
          cM = [],
          zM = [],
          JM = [],
          qM = [],
          XM = [],
          wM = [],
          EM = [],
          kM = [],
          bM = [],
          xM = [],
          SM = [],
          HM = [],
          pM = [],
          vM = [],
          KM = [],
          rM = [],
          dM = [],
          jM = [];
        return II = class extends LQ {
          get baseWeight() {
            return (0, vI.d)(this, RI, "f")
          }
          set baseWeight(II) {
            (0, vI.h)(this, RI, II, "f")
          }
          get baseWeightTexture() {
            return (0, vI.d)(this, WI, "f")
          }
          set baseWeightTexture(II) {
            (0, vI.h)(this, WI, II, "f")
          }
          get baseColor() {
            return (0, vI.d)(this, QI, "f")
          }
          set baseColor(II) {
            (0, vI.h)(this, QI, II, "f")
          }
          get baseColorTexture() {
            return (0, vI.d)(this, eI, "f")
          }
          set baseColorTexture(II) {
            (0, vI.h)(this, eI, II, "f")
          }
          get baseDiffuseRoughness() {
            return (0, vI.d)(this, gI, "f")
          }
          set baseDiffuseRoughness(II) {
            (0, vI.h)(this, gI, II, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, vI.d)(this, MI, "f")
          }
          set baseDiffuseRoughnessTexture(II) {
            (0, vI.h)(this, MI, II, "f")
          }
          get baseMetalness() {
            return (0, vI.d)(this, OI, "f")
          }
          set baseMetalness(II) {
            (0, vI.h)(this, OI, II, "f")
          }
          get baseMetalnessTexture() {
            return (0, vI.d)(this, lI, "f")
          }
          set baseMetalnessTexture(II) {
            (0, vI.h)(this, lI, II, "f")
          }
          get specularWeight() {
            return (0, vI.d)(this, AI, "f")
          }
          set specularWeight(II) {
            (0, vI.h)(this, AI, II, "f")
          }
          get specularWeightTexture() {
            return (0, vI.d)(this, cI, "f")
          }
          set specularWeightTexture(II) {
            (0, vI.h)(this, cI, II, "f")
          }
          get specularColor() {
            return (0, vI.d)(this, zI, "f")
          }
          set specularColor(II) {
            (0, vI.h)(this, zI, II, "f")
          }
          get specularColorTexture() {
            return (0, vI.d)(this, JI, "f")
          }
          set specularColorTexture(II) {
            (0, vI.h)(this, JI, II, "f")
          }
          get specularRoughness() {
            return (0, vI.d)(this, qI, "f")
          }
          set specularRoughness(II) {
            (0, vI.h)(this, qI, II, "f")
          }
          get specularRoughnessTexture() {
            return (0, vI.d)(this, XI, "f")
          }
          set specularRoughnessTexture(II) {
            (0, vI.h)(this, XI, II, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, vI.d)(this, wI, "f")
          }
          set specularRoughnessAnisotropy(II) {
            (0, vI.h)(this, wI, II, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, vI.d)(this, EI, "f")
          }
          set specularRoughnessAnisotropyTexture(II) {
            (0, vI.h)(this, EI, II, "f")
          }
          get specularIor() {
            return (0, vI.d)(this, kI, "f")
          }
          set specularIor(II) {
            (0, vI.h)(this, kI, II, "f")
          }
          get transmissionWeight() {
            return (0, vI.d)(this, bI, "f")
          }
          set transmissionWeight(II) {
            (0, vI.h)(this, bI, II, "f")
          }
          get transmissionWeightTexture() {
            return (0, vI.d)(this, xI, "f")
          }
          set transmissionWeightTexture(II) {
            (0, vI.h)(this, xI, II, "f")
          }
          get transmissionColor() {
            return (0, vI.d)(this, SI, "f")
          }
          set transmissionColor(II) {
            (0, vI.h)(this, SI, II, "f")
          }
          get transmissionColorTexture() {
            return (0, vI.d)(this, HI, "f")
          }
          set transmissionColorTexture(II) {
            (0, vI.h)(this, HI, II, "f")
          }
          get transmissionDepth() {
            return (0, vI.d)(this, pI, "f")
          }
          set transmissionDepth(II) {
            (0, vI.h)(this, pI, II, "f")
          }
          get transmissionDepthTexture() {
            return (0, vI.d)(this, nI, "f")
          }
          set transmissionDepthTexture(II) {
            (0, vI.h)(this, nI, II, "f")
          }
          get transmissionScatter() {
            return (0, vI.d)(this, ZI, "f")
          }
          set transmissionScatter(II) {
            (0, vI.h)(this, ZI, II, "f")
          }
          get transmissionScatterTexture() {
            return (0, vI.d)(this, LI, "f")
          }
          set transmissionScatterTexture(II) {
            (0, vI.h)(this, LI, II, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, vI.d)(this, CI, "f")
          }
          set transmissionScatterAnisotropy(II) {
            (0, vI.h)(this, CI, II, "f")
          }
          get transmissionDispersionScale() {
            return (0, vI.d)(this, mI, "f")
          }
          set transmissionDispersionScale(II) {
            (0, vI.h)(this, mI, II, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, vI.d)(this, BI, "f")
          }
          set transmissionDispersionScaleTexture(II) {
            (0, vI.h)(this, BI, II, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, vI.d)(this, tI, "f")
          }
          set transmissionDispersionAbbeNumber(II) {
            (0, vI.h)(this, tI, II, "f")
          }
          get subsurfaceWeight() {
            return (0, vI.d)(this, fI, "f")
          }
          set subsurfaceWeight(II) {
            (0, vI.h)(this, fI, II, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, vI.d)(this, YI, "f")
          }
          set subsurfaceWeightTexture(II) {
            (0, vI.h)(this, YI, II, "f")
          }
          get subsurfaceColor() {
            return (0, vI.d)(this, uI, "f")
          }
          set subsurfaceColor(II) {
            (0, vI.h)(this, uI, II, "f")
          }
          get subsurfaceColorTexture() {
            return (0, vI.d)(this, aI, "f")
          }
          set subsurfaceColorTexture(II) {
            (0, vI.h)(this, aI, II, "f")
          }
          get subsurfaceRadius() {
            return (0, vI.d)(this, hI, "f")
          }
          set subsurfaceRadius(II) {
            (0, vI.h)(this, hI, II, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, vI.d)(this, IR, "f")
          }
          set subsurfaceRadiusScale(II) {
            (0, vI.h)(this, IR, II, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, vI.d)(this, RR, "f")
          }
          set subsurfaceRadiusScaleTexture(II) {
            (0, vI.h)(this, RR, II, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, vI.d)(this, sR, "f")
          }
          set subsurfaceScatterAnisotropy(II) {
            (0, vI.h)(this, sR, II, "f")
          }
          get coatWeight() {
            return (0, vI.d)(this, WR, "f")
          }
          set coatWeight(II) {
            (0, vI.h)(this, WR, II, "f")
          }
          get coatWeightTexture() {
            return (0, vI.d)(this, QR, "f")
          }
          set coatWeightTexture(II) {
            (0, vI.h)(this, QR, II, "f")
          }
          get coatColor() {
            return (0, vI.d)(this, TR, "f")
          }
          set coatColor(II) {
            (0, vI.h)(this, TR, II, "f")
          }
          get coatColorTexture() {
            return (0, vI.d)(this, eR, "f")
          }
          set coatColorTexture(II) {
            (0, vI.h)(this, eR, II, "f")
          }
          get coatRoughness() {
            return (0, vI.d)(this, gR, "f")
          }
          set coatRoughness(II) {
            (0, vI.h)(this, gR, II, "f")
          }
          get coatRoughnessTexture() {
            return (0, vI.d)(this, MR, "f")
          }
          set coatRoughnessTexture(II) {
            (0, vI.h)(this, MR, II, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, vI.d)(this, OR, "f")
          }
          set coatRoughnessAnisotropy(II) {
            (0, vI.h)(this, OR, II, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, vI.d)(this, JR, "f")
          }
          set coatRoughnessAnisotropyTexture(II) {
            (0, vI.h)(this, JR, II, "f")
          }
          get coatIor() {
            return (0, vI.d)(this, qR, "f")
          }
          set coatIor(II) {
            (0, vI.h)(this, qR, II, "f")
          }
          get coatDarkening() {
            return (0, vI.d)(this, XR, "f")
          }
          set coatDarkening(II) {
            (0, vI.h)(this, XR, II, "f")
          }
          get coatDarkeningTexture() {
            return (0, vI.d)(this, wR, "f")
          }
          set coatDarkeningTexture(II) {
            (0, vI.h)(this, wR, II, "f")
          }
          get fuzzWeight() {
            return (0, vI.d)(this, ER, "f")
          }
          set fuzzWeight(II) {
            (0, vI.h)(this, ER, II, "f")
          }
          get fuzzWeightTexture() {
            return (0, vI.d)(this, kR, "f")
          }
          set fuzzWeightTexture(II) {
            (0, vI.h)(this, kR, II, "f")
          }
          get fuzzColor() {
            return (0, vI.d)(this, bR, "f")
          }
          set fuzzColor(II) {
            (0, vI.h)(this, bR, II, "f")
          }
          get fuzzColorTexture() {
            return (0, vI.d)(this, xR, "f")
          }
          set fuzzColorTexture(II) {
            (0, vI.h)(this, xR, II, "f")
          }
          get fuzzRoughness() {
            return (0, vI.d)(this, SR, "f")
          }
          set fuzzRoughness(II) {
            (0, vI.h)(this, SR, II, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, vI.d)(this, vR, "f")
          }
          set fuzzRoughnessTexture(II) {
            (0, vI.h)(this, vR, II, "f")
          }
          get geometryThinWalled() {
            return (0, vI.d)(this, KR, "f")
          }
          set geometryThinWalled(II) {
            (0, vI.h)(this, KR, II, "f")
          }
          get geometryNormalTexture() {
            return (0, vI.d)(this, rR, "f")
          }
          set geometryNormalTexture(II) {
            (0, vI.h)(this, rR, II, "f")
          }
          get geometryTangent() {
            return (0, vI.d)(this, dR, "f")
          }
          set geometryTangent(II) {
            (0, vI.h)(this, dR, II, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(II) {
            this.geometryTangent = new VI.j(Math.cos(II), Math.sin(II))
          }
          get geometryTangentTexture() {
            return (0, vI.d)(this, jR, "f")
          }
          set geometryTangentTexture(II) {
            (0, vI.h)(this, jR, II, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, vI.d)(this, nR, "f")
          }
          set geometryCoatNormalTexture(II) {
            (0, vI.h)(this, nR, II, "f")
          }
          get geometryCoatTangent() {
            return (0, vI.d)(this, ZR, "f")
          }
          set geometryCoatTangent(II) {
            (0, vI.h)(this, ZR, II, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(II) {
            this.geometryCoatTangent = new VI.j(Math.cos(II), Math.sin(II))
          }
          get geometryCoatTangentTexture() {
            return (0, vI.d)(this, LR, "f")
          }
          set geometryCoatTangentTexture(II) {
            (0, vI.h)(this, LR, II, "f")
          }
          get geometryOpacity() {
            return (0, vI.d)(this, CR, "f")
          }
          set geometryOpacity(II) {
            (0, vI.h)(this, CR, II, "f")
          }
          get geometryOpacityTexture() {
            return (0, vI.d)(this, FR, "f")
          }
          set geometryOpacityTexture(II) {
            (0, vI.h)(this, FR, II, "f")
          }
          get geometryThickness() {
            return (0, vI.d)(this, iR, "f")
          }
          set geometryThickness(II) {
            (0, vI.h)(this, iR, II, "f")
          }
          get geometryThicknessTexture() {
            return (0, vI.d)(this, mR, "f")
          }
          set geometryThicknessTexture(II) {
            (0, vI.h)(this, mR, II, "f")
          }
          get emissionLuminance() {
            return (0, vI.d)(this, VR, "f")
          }
          set emissionLuminance(II) {
            (0, vI.h)(this, VR, II, "f")
          }
          get emissionColor() {
            return (0, vI.d)(this, DR, "f")
          }
          set emissionColor(II) {
            (0, vI.h)(this, DR, II, "f")
          }
          get emissionColorTexture() {
            return (0, vI.d)(this, tR, "f")
          }
          set emissionColorTexture(II) {
            (0, vI.h)(this, tR, II, "f")
          }
          get thinFilmWeight() {
            return (0, vI.d)(this, YR, "f")
          }
          set thinFilmWeight(II) {
            (0, vI.h)(this, YR, II, "f")
          }
          get thinFilmWeightTexture() {
            return (0, vI.d)(this, NR, "f")
          }
          set thinFilmWeightTexture(II) {
            (0, vI.h)(this, NR, II, "f")
          }
          get thinFilmThickness() {
            return (0, vI.d)(this, aR, "f")
          }
          set thinFilmThickness(II) {
            (0, vI.h)(this, aR, II, "f")
          }
          get thinFilmThicknessMin() {
            return (0, vI.d)(this, yR, "f")
          }
          set thinFilmThicknessMin(II) {
            (0, vI.h)(this, yR, II, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, vI.d)(this, hR, "f")
          }
          set thinFilmThicknessTexture(II) {
            (0, vI.h)(this, hR, II, "f")
          }
          get thinFilmIor() {
            return (0, vI.d)(this, Is, "f")
          }
          set thinFilmIor(II) {
            (0, vI.h)(this, Is, II, "f")
          }
          get ambientOcclusionTexture() {
            return (0, vI.d)(this, Rs, "f")
          }
          set ambientOcclusionTexture(II) {
            (0, vI.h)(this, Rs, II, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(II) {
            this._sssQuality !== II && (this._sssQuality = II, this.ZQI(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(II) {
            this._sssIrradianceTexture !== II && (this._sssIrradianceTexture = II, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(II) {
            this._sssDepthTexture !== II && (this._sssDepthTexture = II, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, vI.d)(this, ss, "f")
          }
          set directIntensity(II) {
            (0, vI.h)(this, ss, II, "f")
          }
          get environmentIntensity() {
            return (0, vI.d)(this, Ws, "f")
          }
          set environmentIntensity(II) {
            (0, vI.h)(this, Ws, II, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, vI.d)(this, Qs, "f")
          }
          set useSpecularWeightFromTextureAlpha(II) {
            (0, vI.h)(this, Qs, II, "f")
          }
          get forceAlphaTest() {
            return (0, vI.d)(this, Ts, "f")
          }
          set forceAlphaTest(II) {
            (0, vI.h)(this, Ts, II, "f")
          }
          get alphaCutOff() {
            return (0, vI.d)(this, es, "f")
          }
          set alphaCutOff(II) {
            (0, vI.h)(this, es, II, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, vI.d)(this, gs, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(II) {
            (0, vI.h)(this, gs, II, "f")
          }
          get useAmbientInGrayScale() {
            return (0, vI.d)(this, Ms, "f")
          }
          set useAmbientInGrayScale(II) {
            (0, vI.h)(this, Ms, II, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(GI.e.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === TI.d.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(II) {
            II !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = II ? TI.d.LIGHTFALLOFF_PHYSICAL : TI.d.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === TI.d.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(II) {
            II !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = II ? TI.d.LIGHTFALLOFF_GLTF : TI.d.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, vI.d)(this, Os, "f")
          }
          set useObjectSpaceNormalMap(II) {
            (0, vI.h)(this, Os, II, "f")
          }
          get useParallax() {
            return (0, vI.d)(this, ls, "f")
          }
          set useParallax(II) {
            (0, vI.h)(this, ls, II, "f")
          }
          get useParallaxOcclusion() {
            return (0, vI.d)(this, As, "f")
          }
          set useParallaxOcclusion(II) {
            (0, vI.h)(this, As, II, "f")
          }
          get parallaxScaleBias() {
            return (0, vI.d)(this, cs, "f")
          }
          set parallaxScaleBias(II) {
            (0, vI.h)(this, cs, II, "f")
          }
          get disableLighting() {
            return (0, vI.d)(this, zs, "f")
          }
          set disableLighting(II) {
            (0, vI.h)(this, zs, II, "f")
          }
          get forceIrradianceInFragment() {
            return (0, vI.d)(this, qs, "f")
          }
          set forceIrradianceInFragment(II) {
            (0, vI.h)(this, qs, II, "f")
          }
          get maxSimultaneousLights() {
            return (0, vI.d)(this, Xs, "f")
          }
          set maxSimultaneousLights(II) {
            (0, vI.h)(this, Xs, II, "f")
          }
          get invertNormalMapX() {
            return (0, vI.d)(this, ws, "f")
          }
          set invertNormalMapX(II) {
            (0, vI.h)(this, ws, II, "f")
          }
          get invertNormalMapY() {
            return (0, vI.d)(this, Es, "f")
          }
          set invertNormalMapY(II) {
            (0, vI.h)(this, Es, II, "f")
          }
          get twoSidedLighting() {
            return (0, vI.d)(this, ks, "f")
          }
          set twoSidedLighting(II) {
            (0, vI.h)(this, ks, II, "f")
          }
          get useAlphaFresnel() {
            return (0, vI.d)(this, bs, "f")
          }
          set useAlphaFresnel(II) {
            (0, vI.h)(this, bs, II, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, vI.d)(this, xs, "f")
          }
          set useLinearAlphaFresnel(II) {
            (0, vI.h)(this, xs, II, "f")
          }
          get environmentBRDFTexture() {
            return (0, vI.d)(this, Ss, "f")
          }
          set environmentBRDFTexture(II) {
            (0, vI.h)(this, Ss, II, "f")
          }
          get forceNormalForward() {
            return (0, vI.d)(this, Hs, "f")
          }
          set forceNormalForward(II) {
            (0, vI.h)(this, Hs, II, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, vI.d)(this, ps, "f")
          }
          set enableSpecularAntiAliasing(II) {
            (0, vI.h)(this, ps, II, "f")
          }
          get useHorizonOcclusion() {
            return (0, vI.d)(this, vs, "f")
          }
          set useHorizonOcclusion(II) {
            (0, vI.h)(this, vs, II, "f")
          }
          get useRadianceOcclusion() {
            return (0, vI.d)(this, Ks, "f")
          }
          set useRadianceOcclusion(II) {
            (0, vI.h)(this, Ks, II, "f")
          }
          get unlit() {
            return (0, vI.d)(this, rs, "f")
          }
          set unlit(II) {
            (0, vI.h)(this, rs, II, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, vI.d)(this, ds, "f")
          }
          set applyDecalMapAfterDetailMap(II) {
            (0, vI.h)(this, ds, II, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(II) {
            this._backgroundRefractionTexture = II, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(II) {
            this._refractionHighQualityBlur !== II && (this._refractionHighQualityBlur = II, this.ZQI(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(II) {
            this._realTimeFiltering = II, this.ZQI(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(II) {
            this._realTimeFilteringQuality = II, this.ZQI(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(II) {
            this._fuzzSampleNumber = II, this.ZQI(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, vI.d)(this, ns, "f")
          }
          set debugMode(II) {
            (0, vI.h)(this, ns, II, "f")
          }
          constructor(sI, KI) {
            super(sI, KI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || II.ForceGLSL), RI.set(this, ((0, vI.l)(this, CQ), (0, vI.l)(this, FQ, void 0))), this._baseWeight = ((0, vI.l)(this, iQ), new GR("base_weight", 1, "vBaseWeight", 1)), WI.set(this, (0, vI.l)(this, mQ, void 0)), this._baseWeightTexture = ((0, vI.l)(this, VQ), new uR("base_weight", "baseWeight", "BASE_WEIGHT")), QI.set(this, (0, vI.l)(this, DQ, void 0)), this._baseColor = ((0, vI.l)(this, BQ), new GR("base_color", GI.e.White(), "vBaseColor", 4)), eI.set(this, (0, vI.l)(this, tQ, void 0)), this._baseColorTexture = ((0, vI.l)(this, fQ), new uR("base_color", "baseColor", "BASE_COLOR")), gI.set(this, (0, vI.l)(this, YQ, void 0)), this._baseDiffuseRoughness = ((0, vI.l)(this, UQ), new GR("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), MI.set(this, (0, vI.l)(this, GQ, void 0)), this._baseDiffuseRoughnessTexture = ((0, vI.l)(this, uQ), new uR("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), OI.set(this, (0, vI.l)(this, NQ, void 0)), this._baseMetalness = ((0, vI.l)(this, aQ), new GR("base_metalness", 0, "vReflectanceInfo", 4, 0)), lI.set(this, (0, vI.l)(this, oQ, void 0)), this._baseMetalnessTexture = ((0, vI.l)(this, PQ), new uR("base_metalness", "baseMetalness", "BASE_METALNESS")), AI.set(this, (0, vI.l)(this, yQ, void 0)), this._specularWeight = ((0, vI.l)(this, hQ), new GR("specular_weight", 1, "vReflectanceInfo", 4, 3)), cI.set(this, (0, vI.l)(this, IT, void 0)), this._specularWeightTexture = ((0, vI.l)(this, RT), new uR("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), zI.set(this, (0, vI.l)(this, sT, void 0)), this._specularColor = ((0, vI.l)(this, WT), new GR("specular_color", GI.e.White(), "vSpecularColor", 4)), JI.set(this, (0, vI.l)(this, QT, void 0)), this._specularColorTexture = ((0, vI.l)(this, TT), new uR("specular_color", "specularColor", "SPECULAR_COLOR")), qI.set(this, (0, vI.l)(this, eT, void 0)), this._specularRoughness = ((0, vI.l)(this, gT), new GR("specular_roughness", .3, "vReflectanceInfo", 4, 1)), XI.set(this, (0, vI.l)(this, MT, void 0)), this._specularRoughnessTexture = ((0, vI.l)(this, OT), new uR("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), wI.set(this, (0, vI.l)(this, lT, void 0)), this._specularRoughnessAnisotropy = ((0, vI.l)(this, AT), new GR("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), EI.set(this, (0, vI.l)(this, cT, void 0)), this._specularRoughnessAnisotropyTexture = ((0, vI.l)(this, zT), new uR("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), kI.set(this, (0, vI.l)(this, JT, void 0)), this._specularIor = ((0, vI.l)(this, qT), new GR("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), bI.set(this, (0, vI.l)(this, XT, void 0)), this._transmissionWeight = ((0, vI.l)(this, wT), new GR("transmission_weight", 0, "vTransmissionWeight", 1)), xI.set(this, (0, vI.l)(this, ET, void 0)), this._transmissionWeightTexture = ((0, vI.l)(this, kT), new uR("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), SI.set(this, (0, vI.l)(this, bT, void 0)), this._transmissionColor = ((0, vI.l)(this, xT), new GR("transmission_color", GI.e.White(), "vTransmissionColor", 3, 0)), HI.set(this, (0, vI.l)(this, ST, void 0)), this._transmissionColorTexture = ((0, vI.l)(this, HT), new uR("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), pI.set(this, (0, vI.l)(this, pT, void 0)), this._transmissionDepth = ((0, vI.l)(this, vT), new GR("transmission_depth", 0, "vTransmissionDepth", 1, 0)), nI.set(this, (0, vI.l)(this, KT, void 0)), this._transmissionDepthTexture = ((0, vI.l)(this, rT), new uR("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), ZI.set(this, (0, vI.l)(this, dT, void 0)), this._transmissionScatter = ((0, vI.l)(this, jT), new GR("transmission_scatter", GI.e.Black(), "vTransmissionScatter", 3, 0)), LI.set(this, (0, vI.l)(this, nT, void 0)), this._transmissionScatterTexture = ((0, vI.l)(this, ZT), new uR("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), CI.set(this, (0, vI.l)(this, LT, void 0)), this._transmissionScatterAnisotropy = ((0, vI.l)(this, CT), new GR("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), mI.set(this, (0, vI.l)(this, FT, void 0)), this._transmissionDispersionScale = ((0, vI.l)(this, iT), new GR("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), BI.set(this, (0, vI.l)(this, mT, void 0)), this._transmissionDispersionScaleTexture = ((0, vI.l)(this, VT), new uR("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), tI.set(this, (0, vI.l)(this, DT, void 0)), this._transmissionDispersionAbbeNumber = ((0, vI.l)(this, BT), new GR("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), fI.set(this, (0, vI.l)(this, tT, void 0)), this._subsurfaceWeight = ((0, vI.l)(this, fT), new GR("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), YI.set(this, (0, vI.l)(this, YT, void 0)), this._subsurfaceWeightTexture = ((0, vI.l)(this, UT), new uR("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), uI.set(this, (0, vI.l)(this, GT, void 0)), this._subsurfaceColor = ((0, vI.l)(this, uT), new GR("subsurface_color", new GI.e(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), aI.set(this, (0, vI.l)(this, NT, void 0)), this._subsurfaceColorTexture = ((0, vI.l)(this, aT), new uR("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), hI.set(this, (0, vI.l)(this, oT, void 0)), this._subsurfaceRadius = ((0, vI.l)(this, PT), new GR("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), IR.set(this, (0, vI.l)(this, yT, void 0)), this._subsurfaceRadiusScale = ((0, vI.l)(this, hT), new GR("subsurface_radius_scale", new GI.e(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), RR.set(this, (0, vI.l)(this, Ie, void 0)), this._subsurfaceRadiusScaleTexture = ((0, vI.l)(this, Re), new uR("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), sR.set(this, (0, vI.l)(this, se, void 0)), this._subsurfaceScatterAnisotropy = ((0, vI.l)(this, We), new GR("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), WR.set(this, (0, vI.l)(this, Qe, void 0)), this._coatWeight = ((0, vI.l)(this, Te), new GR("coat_weight", 0, "vCoatWeight", 1, 0)), QR.set(this, (0, vI.l)(this, ee, void 0)), this._coatWeightTexture = ((0, vI.l)(this, ge), new uR("coat_weight", "coatWeight", "COAT_WEIGHT")), TR.set(this, (0, vI.l)(this, Me, void 0)), this._coatColor = ((0, vI.l)(this, Oe), new GR("coat_color", GI.e.White(), "vCoatColor", 3, 0)), eR.set(this, (0, vI.l)(this, le, void 0)), this._coatColorTexture = ((0, vI.l)(this, Ae), new uR("coat_color", "coatColor", "COAT_COLOR")), gR.set(this, (0, vI.l)(this, ce, void 0)), this._coatRoughness = ((0, vI.l)(this, ze), new GR("coat_roughness", 0, "vCoatRoughness", 1, 0)), MR.set(this, (0, vI.l)(this, Je, void 0)), this._coatRoughnessTexture = ((0, vI.l)(this, qe), new uR("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), OR.set(this, (0, vI.l)(this, Xe, void 0)), this._coatRoughnessAnisotropy = ((0, vI.l)(this, we), new GR("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), JR.set(this, (0, vI.l)(this, Ee, void 0)), this._coatRoughnessAnisotropyTexture = ((0, vI.l)(this, ke), new uR("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), qR.set(this, (0, vI.l)(this, be, void 0)), this._coatIor = ((0, vI.l)(this, xe), new GR("coat_ior", 1.5, "vCoatIor", 1, 0)), XR.set(this, (0, vI.l)(this, Se, void 0)), this._coatDarkening = ((0, vI.l)(this, He), new GR("coat_darkening", 1, "vCoatDarkening", 1, 0)), wR.set(this, (0, vI.l)(this, pe, void 0)), this._coatDarkeningTexture = ((0, vI.l)(this, ve), new uR("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, ER.set(this, (0, vI.l)(this, Ke, void 0)), this._fuzzWeight = ((0, vI.l)(this, re), new GR("fuzz_weight", 0, "vFuzzWeight", 1, 0)), kR.set(this, (0, vI.l)(this, de, void 0)), this._fuzzWeightTexture = ((0, vI.l)(this, je), new uR("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), bR.set(this, (0, vI.l)(this, ne, void 0)), this._fuzzColor = ((0, vI.l)(this, Ze), new GR("fuzz_color", GI.e.White(), "vFuzzColor", 3, 0)), xR.set(this, (0, vI.l)(this, Le, void 0)), this._fuzzColorTexture = ((0, vI.l)(this, Ce), new uR("fuzz_color", "fuzzColor", "FUZZ_COLOR")), SR.set(this, (0, vI.l)(this, Fe, void 0)), this._fuzzRoughness = ((0, vI.l)(this, ie), new GR("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), vR.set(this, (0, vI.l)(this, me, void 0)), this._fuzzRoughnessTexture = ((0, vI.l)(this, Ve), new uR("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), KR.set(this, (0, vI.l)(this, De, void 0)), this._geometryThinWalled = ((0, vI.l)(this, Be), new GR("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), rR.set(this, (0, vI.l)(this, te, void 0)), this._geometryNormalTexture = ((0, vI.l)(this, fe), new uR("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), dR.set(this, (0, vI.l)(this, Ye, void 0)), this._geometryTangent = ((0, vI.l)(this, Ue), new GR("geometry_tangent", new VI.j(1, 0), "vSpecularAnisotropy", 3, 0)), jR.set(this, (0, vI.l)(this, Ge, void 0)), this._geometryTangentTexture = ((0, vI.l)(this, ue), new uR("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), nR.set(this, (0, vI.l)(this, Ne, void 0)), this._geometryCoatNormalTexture = ((0, vI.l)(this, ae), new uR("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), ZR.set(this, (0, vI.l)(this, oe, void 0)), this._geometryCoatTangent = ((0, vI.l)(this, Pe), new GR("geometry_coat_tangent", new VI.j(1, 0), "vGeometryCoatTangent", 2, 0)), LR.set(this, (0, vI.l)(this, ye, void 0)), this._geometryCoatTangentTexture = ((0, vI.l)(this, he), new uR("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), CR.set(this, (0, vI.l)(this, Ig, void 0)), this._geometryOpacity = ((0, vI.l)(this, Rg), new GR("geometry_opacity", 1, "vBaseColor", 4, 3)), FR.set(this, (0, vI.l)(this, sg, void 0)), this._geometryOpacityTexture = ((0, vI.l)(this, Wg), new uR("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), iR.set(this, (0, vI.l)(this, Qg, void 0)), this._geometryThickness = ((0, vI.l)(this, Tg), new GR("geometry_thickness", 0, "vGeometryThickness", 1, 0)), mR.set(this, (0, vI.l)(this, eg, void 0)), this._geometryThicknessTexture = ((0, vI.l)(this, gg), new uR("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), VR.set(this, (0, vI.l)(this, Mg, void 0)), this._emissionLuminance = ((0, vI.l)(this, Og), new GR("emission_luminance", 1, "vLightingIntensity", 4, 1)), DR.set(this, (0, vI.l)(this, lg, void 0)), this._emissionColor = ((0, vI.l)(this, Ag), new GR("emission_color", GI.e.Black(), "vEmissionColor", 3)), tR.set(this, (0, vI.l)(this, cg, void 0)), this._emissionColorTexture = ((0, vI.l)(this, zg), new uR("emission_color", "emissionColor", "EMISSION_COLOR")), YR.set(this, (0, vI.l)(this, Jg, void 0)), this._thinFilmWeight = ((0, vI.l)(this, qg), new GR("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), NR.set(this, (0, vI.l)(this, Xg, void 0)), this._thinFilmWeightTexture = ((0, vI.l)(this, wg), new uR("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), aR.set(this, (0, vI.l)(this, Eg, void 0)), this._thinFilmThickness = ((0, vI.l)(this, kg), new GR("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), yR.set(this, (0, vI.l)(this, bg, void 0)), this._thinFilmThicknessMin = ((0, vI.l)(this, xg), new GR("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), hR.set(this, (0, vI.l)(this, Sg, void 0)), this._thinFilmThicknessTexture = ((0, vI.l)(this, Hg), new uR("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), Is.set(this, (0, vI.l)(this, pg, void 0)), this._thinFilmIor = ((0, vI.l)(this, vg), new GR("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Rs.set(this, (0, vI.l)(this, Kg, void 0)), this._ambientOcclusionTexture = ((0, vI.l)(this, rg), new uR("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = II.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, ss.set(this, (0, vI.l)(this, dg, 1)), Ws.set(this, ((0, vI.l)(this, jg), (0, vI.l)(this, ng, 1))), Qs.set(this, ((0, vI.l)(this, Zg), (0, vI.l)(this, Lg, !1))), Ts.set(this, ((0, vI.l)(this, Cg), (0, vI.l)(this, Fg, !1))), es.set(this, ((0, vI.l)(this, ig), (0, vI.l)(this, mg, .4))), gs.set(this, ((0, vI.l)(this, Vg), (0, vI.l)(this, Dg, !1))), Ms.set(this, ((0, vI.l)(this, Bg), (0, vI.l)(this, tg, !1))), Os.set(this, ((0, vI.l)(this, fg), (0, vI.l)(this, Yg, !1))), ls.set(this, ((0, vI.l)(this, Ug), (0, vI.l)(this, Gg, !1))), As.set(this, ((0, vI.l)(this, ug), (0, vI.l)(this, Ng, !1))), cs.set(this, ((0, vI.l)(this, ag), (0, vI.l)(this, og, .05))), zs.set(this, ((0, vI.l)(this, Pg), (0, vI.l)(this, yg, !1))), qs.set(this, ((0, vI.l)(this, hg), (0, vI.l)(this, IM, !1))), Xs.set(this, ((0, vI.l)(this, RM), (0, vI.l)(this, sM, 4))), ws.set(this, ((0, vI.l)(this, WM), (0, vI.l)(this, QM, !1))), Es.set(this, ((0, vI.l)(this, TM), (0, vI.l)(this, eM, !1))), ks.set(this, ((0, vI.l)(this, gM), (0, vI.l)(this, MM, !1))), bs.set(this, ((0, vI.l)(this, OM), (0, vI.l)(this, lM, !1))), xs.set(this, ((0, vI.l)(this, AM), (0, vI.l)(this, cM, !1))), Ss.set(this, ((0, vI.l)(this, zM), (0, vI.l)(this, JM, null))), Hs.set(this, ((0, vI.l)(this, qM), (0, vI.l)(this, XM, !1))), ps.set(this, ((0, vI.l)(this, wM), (0, vI.l)(this, EM, !1))), vs.set(this, ((0, vI.l)(this, kM), (0, vI.l)(this, bM, !0))), Ks.set(this, ((0, vI.l)(this, xM), (0, vI.l)(this, SM, !0))), rs.set(this, ((0, vI.l)(this, HM), (0, vI.l)(this, pM, !1))), ds.set(this, ((0, vI.l)(this, vM), (0, vI.l)(this, KM, !1))), this._lightingInfos = ((0, vI.l)(this, rM), new VI.r(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = TI.d.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new dI.g(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, ns.set(this, (0, vI.l)(this, dM, 0)), this.debugLimit = ((0, vI.l)(this, jM), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = TI.d.MATERIAL_OPAQUE, this.rU() && !this.rU()?.iJ().isWebGPU && this.rU().iJ().cq < 2 && rI.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), II._noiseTextures[this.rU().uniqueId] || (II._noiseTextures[this.rU().uniqueId] = new jI.d(pR.j.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.rU(), !1, !0, 1), this.rU().aU.addOnce((() => {
              II._noiseTextures[this.rU().uniqueId]?.dispose(), delete II._noiseTextures[this.rU().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), oI.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), oI.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = iI(this.rU()), this._environmentFuzzBRDFTexture = FI(this.rU()), this.prePassConfiguration = new UI.c, this._propertyList = {};
            for (const II of Object.getOwnPropertyNames(this)) {
              const RI = this[II];
              RI instanceof GR && (this._propertyList[II] = RI)
            }
            Object.keys(this._propertyList).forEach((II => {
              const RI = this._propertyList[II];
              let sI = this._uniformsList[RI.targetUniformName];
              sI ? sI.numComponents !== RI.targetUniformComponentNum ? rI.c.Error(`Uniform ${RI.targetUniformName} already exists of size ${sI.numComponents}, but trying to set it to ${RI.targetUniformComponentNum}.`) : sI.requiredDefine !== RI.requiredDefine && (sI.requiredDefine = void 0) : (sI = new UR(RI.targetUniformName, RI.targetUniformComponentNum), sI.requiredDefine = RI.requiredDefine, this._uniformsList[RI.targetUniformName] = sI), "" === sI.firstLinkedKey && (sI.firstLinkedKey = RI.name), sI.linkedProperties[RI.name] = RI
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const II of Object.getOwnPropertyNames(this)) {
              const RI = this[II];
              RI instanceof uR && (this._samplersList[II] = RI)
            }
            for (const II in this._samplersList) {
              const RI = this._samplersList[II].textureDefine;
              this._samplerDefines[RI] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[RI + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[RI + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(oI.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(oI.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(II) {
            this._transparencyMode !== II && (this._transparencyMode = II, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== TI.d.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(II) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(II)
          }
          clone(RI) {
            let sI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const QI = HR.c.Clone((() => new II(RI, this.rU())), this, {
              cloneTexturesOnlyOnce: sI
            });
            return QI.id = RI, QI.name = RI, this.stencil.copyTo(QI.stencil), this._clonePlugins(QI, WI), QI
          }
          serialize() {
            const II = super.serialize();
            return II.customType = "BABYLON.OpenPBRMaterial", II
          }
          static Parse(RI, sI, WI) {
            const QI = HR.c.Parse((() => new II(RI.name, sI)), RI, sI, WI);
            return RI.stencil && QI.stencil.parse(RI.stencil, sI, WI), TI.d._ParsePlugins(RI, QI, sI, WI), QI
          }
          forceCompilation(II, RI, sI) {
            const WI = {
              clipPlane: !1,
              useInstances: !1,
              ...sI
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const sI = new oR({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                QI = this._prepareEffect(II, II, sI, void 0, void 0, WI.useInstances, WI.clipPlane);
              this._onEffectCreatedObservable && (fR.effect = QI, fR.subMesh = null, this._onEffectCreatedObservable.notifyObservers(fR)), QI.isReady() ? RI && RI(this) : QI.onCompileObservable.add((() => {
                RI && RI(this)
              }))
            })()
          }
          isReadyForSubMesh(RI, sI, WI) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const QI = sI._drawWrapper;
            if (QI.effect && this.isFrozen && QI._wasPreviouslyReady && QI._wasPreviouslyUsingInstances === WI) return !0;
            sI.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), sI.materialDefines = new oR({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const TI = sI.materialDefines;
            if (this._isReadyForSubMesh(sI)) return !0;
            const eI = this.rU(),
              gI = eI.iJ();
            if (TI._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, eI.texturesEnabled)) {
              for (const II in this._samplersList) {
                const RI = this._samplersList[II];
                if (RI.value && !RI.value.isReadyOrNotBlocking()) return !1
              }
              const RI = this._getRadianceTexture();
              if (RI && oI.e.ReflectionTextureEnabled) {
                if (!RI.isReadyOrNotBlocking()) return !1;
                if (RI.irradianceTexture) {
                  if (!RI.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!RI.sphericalPolynomial && RI.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && oI.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && oI.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && oI.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (II._noiseTextures[eI.uniqueId] && !II._noiseTextures[eI.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = TI, this._eventInfo.subMesh = sI, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (TI._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (TI.AREALIGHTUSED)
              for (let II = 0; II < RI.lightSources.length; II++)
                if (!RI.lightSources[II]._isReady()) return !1;
            if (gI.getCaps().standardDerivatives || RI.isVerticesDataPresent(DI.i.NormalKind) || (RI.createNormals(!0), rI.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + RI.name)), !(0, yI.d)(eI, RI, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const MI = sI.effect,
              OI = TI._areLightsDisposed,
              lI = this._prepareEffect(RI, sI.getRenderingMesh(), TI, this.onCompiled, this.onError, WI, null);
            let AI = !1;
            if (lI)
              if (this._onEffectCreatedObservable && (fR.effect = lI, fR.subMesh = sI, this._onEffectCreatedObservable.notifyObservers(fR)), this.allowShaderHotSwapping && MI && !lI.isReady()) {
                if (TI.markAsUnprocessed(), AI = this.isFrozen, OI) return TI._areLightsDisposed = !0, !1
              } else eI.resetCachedMaterial(), sI.setEffect(lI, TI, this._materialContext);
            return !(!sI.effect || !sI.effect.isReady()) && (TI._renderId = eI.getRenderId(), QI._wasPreviouslyReady = !AI, QI._wasPreviouslyUsingInstances = !!WI, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const II = this._uniformBuffer;
            II.addUniform("vTangentSpaceParams", 2), II.addUniform("vLightingIntensity", 4), II.addUniform("pointSize", 1), II.addUniform("vDebugMode", 2), II.addUniform("renderTargetSize", 2), II.addUniform("cameraInfo", 4), II.addUniform("vTextureRepetitionHexTilingParams", 4), II.addUniform("backgroundRefractionMatrix", 16), II.addUniform("vBackgroundRefractionInfos", 3), (0, yI.kb)(II, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((RI => {
              II.addUniform(RI.name, RI.numComponents)
            })), Object.values(this._samplersList).forEach((RI => {
              II.addUniform(RI.samplerInfoName, 2), II.addUniform(RI.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(II, RI, sI, WI) {
            if (0 === this.geometryThickness) II.updateFloat("vGeometryThickness", 0);
            else {
              WI.getRenderingMesh().getWorldMatrix().decompose(VI.i.VJ[0]);
              const RI = Math.max(Math.abs(VI.i.VJ[0].x), Math.abs(VI.i.VJ[0].y), Math.abs(VI.i.VJ[0].z));
              II.updateFloat("vGeometryThickness", this.geometryThickness * RI)
            }
          }
          bindForSubMesh(RI, sI, WI) {
            const QI = this.rU(),
              TI = WI.materialDefines;
            if (!TI) return;
            const eI = WI.effect;
            if (!eI) return;
            this._activeEffect = eI, sI.getMeshUniformBuffer().bindToEffect(eI, "Mesh"), sI.transferToEffect(RI);
            const gI = QI.iJ();
            this._uniformBuffer.bindToEffect(eI, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, QI, sI, RI, this.isFrozen), zR.c.Bind(gI.currentRenderPassId, this._activeEffect, sI, RI, this);
            const MI = QI.activeCamera;
            MI ? this._uniformBuffer.updateFloat4("cameraInfo", MI.minZ, MI.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const OI = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", OI[0], OI[1], OI[2], OI[3]), this._eventInfo.subMesh = WI, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), TI.OBJECTSPACE_NORMALMAP && (RI.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const lI = this._mustRebind(QI, eI, WI, sI.visibility),
              AI = gI._features.needToAlwaysBindUniformBuffers;
            (0, yI.e)(sI, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, AR.d)(this._activeEffect, this._vertexPullingMetadata);
            const cI = this._uniformBuffer;
            if (lI) {
              this.bindViewProjection(eI);
              const RI = this._getRadianceTexture();
              if (!cI.useUbo || !this.isFrozen || !cI.isSync || WI._drawWrapper._forceRebindOnNextCall) {
                if (QI.texturesEnabled) {
                  for (const II in this._samplersList) {
                    const RI = this._samplersList[II];
                    RI.value && (cI.updateFloat2(RI.samplerInfoName, RI.value.coordinatesIndex, RI.value.level), (0, yI.x)(RI.value, cI, RI.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (QI._mirroredCameraPosition ? cI.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : cI.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, yI.i)(QI, TI, cI, GI.e.White(), RI, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && cI.updateFloat("pointSize", this.pointSize);
                const II = this._uniformsArray;
                for (let RI = 0, sI = II.length; RI < sI; RI++) {
                  const sI = II[RI];
                  (void 0 === sI.requiredDefine || TI[sI.requiredDefine]) && (4 === sI.numComponents ? (sI.populateVectorFromLinkedProperties(VI.i.Vector4[0]), cI.updateVector4(sI.name, VI.i.Vector4[0])) : 3 === sI.numComponents ? (sI.populateVectorFromLinkedProperties(VI.i.VJ[0]), cI.updateVector3(sI.name, VI.i.VJ[0])) : 2 === sI.numComponents ? (sI.populateVectorFromLinkedProperties(VI.i.Vector2[0]), cI.updateFloat2(sI.name, VI.i.Vector2[0].x, VI.i.Vector2[0].y)) : 1 === sI.numComponents && cI.updateFloat(sI.name, sI.linkedProperties[sI.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * QI.environmentIntensity, this._lightingInfos.w = 1, cI.updateVector4("vLightingIntensity", this._lightingInfos), cI.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (QI.texturesEnabled) {
                for (const II in this._samplersList) {
                  const RI = this._samplersList[II];
                  RI.value && cI.setTexture(RI.samplerName, RI.value)
                }
                if ((0, yI.k)(QI, TI, cI, RI, this.realTimeFiltering), TI.ENVIRONMENTBRDF && cI.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), TI.FUZZENVIRONMENTBRDF && cI.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), TI.REFRACTED_BACKGROUND && (cI.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), cI.nsI("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), VI.i.VJ[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), cI.updateVector3("vBackgroundRefractionInfos", VI.i.VJ[1])), (TI.ANISOTROPIC || TI.FUZZ || TI.REFRACTED_BACKGROUND || TI.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && cI.setTexture("blueNoiseSampler", II._noiseTextures[this.rU().uniqueId]), TI.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const II = this.sssIrradianceTexture.getSize().width,
                    RI = this.sssIrradianceTexture.getSize().height;
                  cI.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), cI.setTexture("sceneDepthSampler", this.sssDepthTexture), cI.updateFloat2("renderTargetSize", II, RI)
                }
              }
              this.rU().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(sI) && this.rU().depthPeelingRenderer.bind(eI), this._eventInfo.subMesh = WI, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, lR.h)(this._activeEffect, this, QI), this.bindEyePosition(eI)
            } else AI && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, QI, QI.iJ(), WI), !lI && this.isFrozen && !AI || !QI.lightsEnabled || this._disableLighting || (0, yI.o)(QI, sI, this._activeEffect, TI, this._maxSimultaneousLights), !lI && this.isFrozen || (this.bindView(eI), (0, yI.g)(QI, sI, this._activeEffect, !0), TI.NUM_MORPH_INFLUENCERS && (0, yI.q)(sI, this._activeEffect), TI.BAKED_VERTEX_ANIMATION_TEXTURE && sI.bakedVertexAnimationManager?.bind(eI, TI.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, yI.p)(TI, this._activeEffect, QI)), this._afterBind(sI, this._activeEffect, WI), cI.update()
          }
          getAnimatables() {
            const II = super.getAnimatables();
            for (const RI in this._samplersList) {
              const sI = this._samplersList[RI];
              sI.value && sI.value.animations && sI.value.animations.length > 0 && II.push(sI.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && II.push(this._radianceTexture), II
          }
          getActiveTextures() {
            const II = super.getActiveTextures();
            for (const RI in this._samplersList) {
              const sI = this._samplersList[RI];
              sI.value && II.push(sI.value)
            }
            return this._radianceTexture && II.push(this._radianceTexture), II
          }
          hasTexture(II) {
            if (super.hasTexture(II)) return !0;
            for (const RI in this._samplersList) {
              if (this._samplersList[RI].value === II) return !0
            }
            return this._radianceTexture === II
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(II, RI) {
            if (this._breakShaderLoadedCheck = !0, RI) {
              this._environmentBRDFTexture && this.rU().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.rU().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const II in this._samplersList) {
                const RI = this._samplersList[II];
                RI.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(II, RI)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.rU().environmentTexture
          }
          _prepareEffect(RI, sI, WI) {
            let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(RI, sI, WI, eI, gI), !WI.isDirty) return null;
            WI.markAsProcessed();
            const MI = this.rU().iJ(),
              OI = new PI.d;
            let lI = 0;
            WI.USESPHERICALINVERTEX && OI.addFallback(lI++, "USESPHERICALINVERTEX"), WI.FOG && OI.addFallback(lI, "FOG"), WI.SPECULARAA && OI.addFallback(lI, "SPECULARAA"), WI.POINTSIZE && OI.addFallback(lI, "POINTSIZE"), WI.LOGARITHMICDEPTH && OI.addFallback(lI, "LOGARITHMICDEPTH"), WI.PARALLAX && OI.addFallback(lI, "PARALLAX"), WI.PARALLAX_RHS && OI.addFallback(lI, "PARALLAX_RHS"), WI.PARALLAXOCCLUSION && OI.addFallback(lI++, "PARALLAXOCCLUSION"), WI.ENVIRONMENTBRDF && OI.addFallback(lI++, "ENVIRONMENTBRDF"), WI.TANGENT && OI.addFallback(lI++, "TANGENT"), lI = (0, yI.A)(WI, OI, this._maxSimultaneousLights, lI), WI.SPECULARTERM && OI.addFallback(lI++, "SPECULARTERM"), WI.USESPHERICALFROMREFLECTIONMAP && OI.addFallback(lI++, "USESPHERICALFROMREFLECTIONMAP"), WI.USEIRRADIANCEMAP && OI.addFallback(lI++, "USEIRRADIANCEMAP"), WI.NORMAL && OI.addFallback(lI++, "NORMAL"), WI.VERTEXCOLOR && OI.addFallback(lI++, "VERTEXCOLOR"), WI.MORPHTARGETS && OI.addFallback(lI++, "MORPHTARGETS"), WI.MULTIVIEW && OI.addFallback(0, "MULTIVIEW");
            const AI = [DI.i.PositionKind];
            WI.NORMAL && AI.push(DI.i.NormalKind), WI.TANGENT && AI.push(DI.i.TangentKind);
            for (let II = 1; II <= 6; ++II) WI["UV" + II] && AI.push(`uv${1===II?"":II}`);
            WI.VERTEXCOLOR && AI.push(DI.i.ColorKind), (0, yI.H)(AI, RI, WI, OI), (0, yI.L)(AI, WI), (0, yI.O)(AI, RI, WI), (0, yI.D)(AI, RI, WI);
            let cI = "openpbr";
            const zI = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const II in this._uniformsList) zI.push(II);
            const JI = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            WI.FUZZENVIRONMENTBRDF && JI.push("environmentFuzzBrdfSampler"), WI.REFRACTED_BACKGROUND && JI.push("backgroundRefractionSampler"), (WI.ANISOTROPIC || WI.FUZZ || WI.REFRACTED_BACKGROUND || WI.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && JI.push("blueNoiseSampler"), WI.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (JI.push("sceneIrradianceSampler"), JI.push("sceneDepthSampler"));
            for (const II in this._samplersList) {
              const RI = this._samplersList[II];
              JI.push(RI.samplerName), zI.push(RI.samplerInfoName), zI.push(RI.samplerMatrixName)
            }(0, yI.mb)(zI, JI, !0);
            const qI = ["Material", "Scene", "Mesh"],
              XI = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: WI.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = OI, this._eventInfo.fallbackRank = lI, this._eventInfo.defines = WI, this._eventInfo.uniforms = zI, this._eventInfo.attributes = AI, this._eventInfo.samplers = JI, this._eventInfo.uniformBuffersNames = qI, this._eventInfo.customCode = void 0, this._eventInfo.mesh = RI, this._eventInfo.indexParameters = XI, this._callbackPluginEventGeneric(128, this._eventInfo), zR.c.AddUniformsAndSamplers(zI, JI), UI.c.AddUniforms(zI), UI.c.AddSamplers(JI), (0, lR.d)(zI), this._useVertexPulling) {
              const II = sI?.geometry;
              II && (this._vertexPullingMetadata = (0, AR.e)(II), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((II, RI) => {
                zI.push(`vp_${RI}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            NI.e && (NI.e.PrepareUniforms(zI, WI), NI.e.PrepareSamplers(JI, WI)), (0, yI.ob)({
              uniformsNames: zI,
              uniformBuffersNames: qI,
              samplers: JI,
              defines: WI,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const wI = {};
            this.customShaderNameResolve && (cI = this.customShaderNameResolve(cI, zI, qI, JI, WI, AI, wI));
            const EI = WI.toString(),
              kI = MI.createEffect(cI, {
                attributes: AI,
                uniformsNames: zI,
                uniformBuffersNames: qI,
                samplers: JI,
                defines: EI,
                fallbacks: OI,
                onCompiled: QI,
                onError: TI,
                indexParameters: XI,
                processFinalCode: wI.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: WI.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: II._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, MI);
            return this._eventInfo.customCode = void 0, kI
          }
          _prepareDefines(RI, sI, WI) {
            let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              eI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const gI = sI.hasThinInstances,
              MI = this.rU(),
              OI = MI.iJ();
            (0, yI.$)(MI, RI, WI, !0, this._maxSimultaneousLights, this._disableLighting), WI._needNormals = !0, (0, yI.eb)(MI, WI);
            const lI = this.needAlphaBlendingForMesh(RI) && this.rU().useOrderIndependentTransparency;
            if ((0, yI.ib)(MI, WI, this.canRenderToMRT && !lI), (0, yI.fb)(MI, WI, lI), zR.c.PrepareDefines(OI.currentRenderPassId, RI, WI), WI._areTexturesDirty) {
              WI._needUVs = !1;
              for (let II = 1; II <= 6; ++II) WI["MAINUV" + II] = !1;
              if (MI.texturesEnabled) {
                for (const sI in this._samplersList) {
                  const II = this._samplersList[sI];
                  II.value ? ((0, yI.bb)(II.value, WI, II.textureDefine), WI[II.textureDefine + "_GAMMA"] = II.value.gammaSpace) : WI[II.textureDefine] = !1
                }
                const II = this._getRadianceTexture(),
                  RI = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || OI.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, yI._)(MI, II, WI, this.realTimeFiltering, this.realTimeFilteringQuality, !RI), this._baseMetalnessTexture && (WI.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), WI.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, WI.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, WI.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, WI.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, WI.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, WI.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, WI.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, WI.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, WI.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, WI.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, WI.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && oI.e.DiffuseTextureEnabled ? (WI.PARALLAX = !0, WI.PARALLAX_RHS = MI.useRightHandedSystem, WI.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : WI.PARALLAX = !1, WI.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (WI.PARALLAX = !1, WI.PARALLAX_RHS = !1, WI.PARALLAXOCCLUSION = !1, WI.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && oI.e.ReflectionTextureEnabled ? (WI.ENVIRONMENTBRDF = !0, WI.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (WI.ENVIRONMENTBRDF = !1, WI.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? WI.FUZZENVIRONMENTBRDF = !0 : WI.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  WI.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && oI.e.RefractionTextureEnabled, WI.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, WI.REFRACTED_LIGHTS = !0;
                  const II = this._getRadianceTexture();
                  II ? (WI.REFRACTED_ENVIRONMENT = oI.e.RefractionTextureEnabled, WI.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.rU().useRightHandedSystem ? !II.invertZ : II.invertZ, WI.REFRACTED_ENVIRONMENT_LOCAL_CUBE = II.isCube && II.boundingBoxSize) : WI.REFRACTED_ENVIRONMENT = !1
                } else WI.REFRACTED_BACKGROUND = !1, WI.REFRACTED_LIGHTS = !1, WI.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? WI.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : WI.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === TI.d.LIGHTFALLOFF_STANDARD ? (WI.USEPHYSICALLIGHTFALLOFF = !1, WI.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === TI.d.LIGHTFALLOFF_GLTF ? (WI.USEPHYSICALLIGHTFALLOFF = !1, WI.USEGLTFLIGHTFALLOFF = !0) : (WI.USEPHYSICALLIGHTFALLOFF = !0, WI.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? WI.TWOSIDEDLIGHTING = !0 : WI.TWOSIDEDLIGHTING = !1, WI.MIRRORED = !!MI._mirroredCameraPosition, WI.SPECULARAA = OI.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(WI._areTexturesDirty || WI._areMiscDirty) && (WI.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, WI.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, WI.ALPHABLEND = this.needAlphaBlendingForMesh(RI)), WI._areTexturesDirty && (WI.TEXTURE_REPETITION_MODE = OI.version > 1 || OI.isWebGPU ? this.textureRepetitionMode : 0), WI._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(WI), WI.FORCENORMALFORWARD = this._forceNormalForward, WI.RADIANCEOCCLUSION = this._useRadianceOcclusion, WI.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && II._noiseTextures[MI.uniqueId] && oI.e.ReflectionTextureEnabled ? (WI.ANISOTROPIC = !0, RI.isVerticesDataPresent(DI.i.TangentKind) || (WI._needUVs = !0, WI.MAINUV1 = !0), this._useGltfStyleAnisotropy && (WI.USE_GLTF_STYLE_ANISOTROPY = !0), WI.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, WI.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (WI.ANISOTROPIC = !1, WI.USE_GLTF_STYLE_ANISOTROPY = !1, WI.ANISOTROPIC_BASE = !1, WI.ANISOTROPIC_COAT = !1), WI.THIN_FILM = this.thinFilmWeight > 0, WI.IRIDESCENCE = this.thinFilmWeight > 0, WI.DISPERSION = this.transmissionDispersionScale > 0, WI.SCATTERING = this.hasScattering;
            if (WI.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, WI.TRANSMISSION_SLAB = this.transmissionWeight > 0, WI.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, WI.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !WI.PREPASS && (WI.SUBSURFACE_SLAB || WI.TRANSMISSION_SLAB_VOLUME)) {
              let II = !1;
              if (!this.sssIrradianceTexture && MI.geometryBufferRenderer) {
                const RI = MI.geometryBufferRenderer.getTextureIndex(BR.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = MI.geometryBufferRenderer.getGBuffer().textures[RI], II = !0
              }
              if (!this.sssDepthTexture && MI.geometryBufferRenderer) {
                const RI = MI.geometryBufferRenderer.getTextureIndex(BR.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = MI.geometryBufferRenderer.getGBuffer().textures[RI], II = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (WI.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, II && (WI.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            WI.FUZZ = this.fuzzWeight > 0 && oI.e.ReflectionTextureEnabled, WI.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, WI.FUZZ ? (RI.isVerticesDataPresent(DI.i.TangentKind) || (WI._needUVs = !0, WI.MAINUV1 = !0), this._environmentFuzzBRDFTexture = FI(this.rU()), WI.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, WI.FUZZENVIRONMENTBRDF = !1, WI.FUZZ_IBL_SAMPLES = 0), WI._areMiscDirty && ((0, yI.cb)(RI, MI, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RI), WI, this._applyDecalMapAfterDetailMap, this._useVertexPulling, sI, this._isVertexOutputInvariant), WI.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !RI.isVerticesDataPresent(DI.i.NormalKind), WI.DEBUGMODE = this._debugMode), (0, yI.X)(MI, OI, this, WI, !!QI, eI, gI), this._eventInfo.defines = WI, this._eventInfo.mesh = RI, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, yI.T)(RI, WI, !0, !0, !0, this._transparencyMode !== TI.d.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, RI = new WeakMap, WI = new WeakMap, QI = new WeakMap, eI = new WeakMap, gI = new WeakMap, MI = new WeakMap, OI = new WeakMap, lI = new WeakMap, AI = new WeakMap, cI = new WeakMap, zI = new WeakMap, JI = new WeakMap, qI = new WeakMap, XI = new WeakMap, wI = new WeakMap, EI = new WeakMap, kI = new WeakMap, bI = new WeakMap, xI = new WeakMap, SI = new WeakMap, HI = new WeakMap, pI = new WeakMap, nI = new WeakMap, ZI = new WeakMap, LI = new WeakMap, CI = new WeakMap, mI = new WeakMap, BI = new WeakMap, tI = new WeakMap, fI = new WeakMap, YI = new WeakMap, uI = new WeakMap, aI = new WeakMap, hI = new WeakMap, IR = new WeakMap, RR = new WeakMap, sR = new WeakMap, WR = new WeakMap, QR = new WeakMap, TR = new WeakMap, eR = new WeakMap, gR = new WeakMap, MR = new WeakMap, OR = new WeakMap, JR = new WeakMap, qR = new WeakMap, XR = new WeakMap, wR = new WeakMap, ER = new WeakMap, kR = new WeakMap, bR = new WeakMap, xR = new WeakMap, SR = new WeakMap, vR = new WeakMap, KR = new WeakMap, rR = new WeakMap, dR = new WeakMap, jR = new WeakMap, nR = new WeakMap, ZR = new WeakMap, LR = new WeakMap, CR = new WeakMap, FR = new WeakMap, iR = new WeakMap, mR = new WeakMap, VR = new WeakMap, DR = new WeakMap, tR = new WeakMap, YR = new WeakMap, NR = new WeakMap, aR = new WeakMap, yR = new WeakMap, hR = new WeakMap, Is = new WeakMap, Rs = new WeakMap, ss = new WeakMap, Ws = new WeakMap, Qs = new WeakMap, Ts = new WeakMap, es = new WeakMap, gs = new WeakMap, Ms = new WeakMap, Os = new WeakMap, ls = new WeakMap, As = new WeakMap, cs = new WeakMap, zs = new WeakMap, qs = new WeakMap, Xs = new WeakMap, ws = new WeakMap, Es = new WeakMap, ks = new WeakMap, bs = new WeakMap, xs = new WeakMap, Ss = new WeakMap, Hs = new WeakMap, ps = new WeakMap, vs = new WeakMap, Ks = new WeakMap, rs = new WeakMap, ds = new WeakMap, ns = new WeakMap, (() => {
          const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(LQ[Symbol.metadata] ?? null) : void 0;
          Zs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Cs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], is = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], ms = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Vs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], fs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Ys = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Us = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], us = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Ns = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], as = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], os = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], Ps = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], ys = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], hs = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], IW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], RW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], sW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], WW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], QW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], TW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], eW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], gW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], MW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], OW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], lW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], AW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], cW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], zW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], JW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], qW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], XW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], wW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], EW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], kW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], bW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], xW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], SW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], HW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], pW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], vW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], KW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], rW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], dW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], jW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], nW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], ZW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], LW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], CW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], FW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], iW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], mW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], VW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], DW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], BW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], tW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], fW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], YW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], UW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], GW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], uW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], NW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], aW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], oW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], PW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], yW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], hW = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], IQ = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], RQ = [(0, KI.b)("_markAllSubMeshesAsTexturesDirty")], sQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], WQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], QQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], TQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], eQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], gQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], MQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], OQ = [(0, KI.D)()], lQ = [(0, KI.D)()], AQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], cQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], zQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], JQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], qQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsLightsDirty")], XQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], wQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsLightsDirty")], EQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], kQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], bQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], xQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], SQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], HQ = [(0, KI.c)("_markAllSubMeshesAsTexturesDirty")], pQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], vQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], KQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], rQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], dQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], jQ = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], nQ = [(0, KI.c)("_markAllSubMeshesAsMiscDirty")], ZQ = [(0, KI.D)()], (0, vI.k)(II, null, Zs, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "baseWeight" in II,
              get: II => II.baseWeight,
              set: (II, RI) => {
                II.baseWeight = RI
              }
            },
            metadata: RI
          }, FQ, iQ), (0, vI.k)(II, null, Ls, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "baseWeightTexture" in II,
              get: II => II.baseWeightTexture,
              set: (II, RI) => {
                II.baseWeightTexture = RI
              }
            },
            metadata: RI
          }, mQ, VQ), (0, vI.k)(II, null, Cs, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: II => "baseColor" in II,
              get: II => II.baseColor,
              set: (II, RI) => {
                II.baseColor = RI
              }
            },
            metadata: RI
          }, DQ, BQ), (0, vI.k)(II, null, Fs, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "baseColorTexture" in II,
              get: II => II.baseColorTexture,
              set: (II, RI) => {
                II.baseColorTexture = RI
              }
            },
            metadata: RI
          }, tQ, fQ), (0, vI.k)(II, null, is, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: II => "baseDiffuseRoughness" in II,
              get: II => II.baseDiffuseRoughness,
              set: (II, RI) => {
                II.baseDiffuseRoughness = RI
              }
            },
            metadata: RI
          }, YQ, UQ), (0, vI.k)(II, null, ms, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "baseDiffuseRoughnessTexture" in II,
              get: II => II.baseDiffuseRoughnessTexture,
              set: (II, RI) => {
                II.baseDiffuseRoughnessTexture = RI
              }
            },
            metadata: RI
          }, GQ, uQ), (0, vI.k)(II, null, Vs, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: II => "baseMetalness" in II,
              get: II => II.baseMetalness,
              set: (II, RI) => {
                II.baseMetalness = RI
              }
            },
            metadata: RI
          }, NQ, aQ), (0, vI.k)(II, null, Ds, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "baseMetalnessTexture" in II,
              get: II => II.baseMetalnessTexture,
              set: (II, RI) => {
                II.baseMetalnessTexture = RI
              }
            },
            metadata: RI
          }, oQ, PQ), (0, vI.k)(II, null, Bs, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "specularWeight" in II,
              get: II => II.specularWeight,
              set: (II, RI) => {
                II.specularWeight = RI
              }
            },
            metadata: RI
          }, yQ, hQ), (0, vI.k)(II, null, ts, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "specularWeightTexture" in II,
              get: II => II.specularWeightTexture,
              set: (II, RI) => {
                II.specularWeightTexture = RI
              }
            },
            metadata: RI
          }, IT, RT), (0, vI.k)(II, null, fs, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: II => "specularColor" in II,
              get: II => II.specularColor,
              set: (II, RI) => {
                II.specularColor = RI
              }
            },
            metadata: RI
          }, sT, WT), (0, vI.k)(II, null, Ys, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "specularColorTexture" in II,
              get: II => II.specularColorTexture,
              set: (II, RI) => {
                II.specularColorTexture = RI
              }
            },
            metadata: RI
          }, QT, TT), (0, vI.k)(II, null, Us, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: II => "specularRoughness" in II,
              get: II => II.specularRoughness,
              set: (II, RI) => {
                II.specularRoughness = RI
              }
            },
            metadata: RI
          }, eT, gT), (0, vI.k)(II, null, Gs, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "specularRoughnessTexture" in II,
              get: II => II.specularRoughnessTexture,
              set: (II, RI) => {
                II.specularRoughnessTexture = RI
              }
            },
            metadata: RI
          }, MT, OT), (0, vI.k)(II, null, us, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: II => "specularRoughnessAnisotropy" in II,
              get: II => II.specularRoughnessAnisotropy,
              set: (II, RI) => {
                II.specularRoughnessAnisotropy = RI
              }
            },
            metadata: RI
          }, lT, AT), (0, vI.k)(II, null, Ns, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "specularRoughnessAnisotropyTexture" in II,
              get: II => II.specularRoughnessAnisotropyTexture,
              set: (II, RI) => {
                II.specularRoughnessAnisotropyTexture = RI
              }
            },
            metadata: RI
          }, cT, zT), (0, vI.k)(II, null, as, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: II => "specularIor" in II,
              get: II => II.specularIor,
              set: (II, RI) => {
                II.specularIor = RI
              }
            },
            metadata: RI
          }, JT, qT), (0, vI.k)(II, null, os, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionWeight" in II,
              get: II => II.transmissionWeight,
              set: (II, RI) => {
                II.transmissionWeight = RI
              }
            },
            metadata: RI
          }, XT, wT), (0, vI.k)(II, null, Ps, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionWeightTexture" in II,
              get: II => II.transmissionWeightTexture,
              set: (II, RI) => {
                II.transmissionWeightTexture = RI
              }
            },
            metadata: RI
          }, ET, kT), (0, vI.k)(II, null, ys, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionColor" in II,
              get: II => II.transmissionColor,
              set: (II, RI) => {
                II.transmissionColor = RI
              }
            },
            metadata: RI
          }, bT, xT), (0, vI.k)(II, null, hs, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionColorTexture" in II,
              get: II => II.transmissionColorTexture,
              set: (II, RI) => {
                II.transmissionColorTexture = RI
              }
            },
            metadata: RI
          }, ST, HT), (0, vI.k)(II, null, IW, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionDepth" in II,
              get: II => II.transmissionDepth,
              set: (II, RI) => {
                II.transmissionDepth = RI
              }
            },
            metadata: RI
          }, pT, vT), (0, vI.k)(II, null, RW, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionDepthTexture" in II,
              get: II => II.transmissionDepthTexture,
              set: (II, RI) => {
                II.transmissionDepthTexture = RI
              }
            },
            metadata: RI
          }, KT, rT), (0, vI.k)(II, null, sW, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionScatter" in II,
              get: II => II.transmissionScatter,
              set: (II, RI) => {
                II.transmissionScatter = RI
              }
            },
            metadata: RI
          }, dT, jT), (0, vI.k)(II, null, WW, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionScatterTexture" in II,
              get: II => II.transmissionScatterTexture,
              set: (II, RI) => {
                II.transmissionScatterTexture = RI
              }
            },
            metadata: RI
          }, nT, ZT), (0, vI.k)(II, null, QW, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionScatterAnisotropy" in II,
              get: II => II.transmissionScatterAnisotropy,
              set: (II, RI) => {
                II.transmissionScatterAnisotropy = RI
              }
            },
            metadata: RI
          }, LT, CT), (0, vI.k)(II, null, TW, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionDispersionScale" in II,
              get: II => II.transmissionDispersionScale,
              set: (II, RI) => {
                II.transmissionDispersionScale = RI
              }
            },
            metadata: RI
          }, FT, iT), (0, vI.k)(II, null, eW, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionDispersionScaleTexture" in II,
              get: II => II.transmissionDispersionScaleTexture,
              set: (II, RI) => {
                II.transmissionDispersionScaleTexture = RI
              }
            },
            metadata: RI
          }, mT, VT), (0, vI.k)(II, null, gW, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: II => "transmissionDispersionAbbeNumber" in II,
              get: II => II.transmissionDispersionAbbeNumber,
              set: (II, RI) => {
                II.transmissionDispersionAbbeNumber = RI
              }
            },
            metadata: RI
          }, DT, BT), (0, vI.k)(II, null, MW, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceWeight" in II,
              get: II => II.subsurfaceWeight,
              set: (II, RI) => {
                II.subsurfaceWeight = RI
              }
            },
            metadata: RI
          }, tT, fT), (0, vI.k)(II, null, OW, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceWeightTexture" in II,
              get: II => II.subsurfaceWeightTexture,
              set: (II, RI) => {
                II.subsurfaceWeightTexture = RI
              }
            },
            metadata: RI
          }, YT, UT), (0, vI.k)(II, null, lW, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceColor" in II,
              get: II => II.subsurfaceColor,
              set: (II, RI) => {
                II.subsurfaceColor = RI
              }
            },
            metadata: RI
          }, GT, uT), (0, vI.k)(II, null, AW, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceColorTexture" in II,
              get: II => II.subsurfaceColorTexture,
              set: (II, RI) => {
                II.subsurfaceColorTexture = RI
              }
            },
            metadata: RI
          }, NT, aT), (0, vI.k)(II, null, cW, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceRadius" in II,
              get: II => II.subsurfaceRadius,
              set: (II, RI) => {
                II.subsurfaceRadius = RI
              }
            },
            metadata: RI
          }, oT, PT), (0, vI.k)(II, null, zW, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceRadiusScale" in II,
              get: II => II.subsurfaceRadiusScale,
              set: (II, RI) => {
                II.subsurfaceRadiusScale = RI
              }
            },
            metadata: RI
          }, yT, hT), (0, vI.k)(II, null, JW, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceRadiusScaleTexture" in II,
              get: II => II.subsurfaceRadiusScaleTexture,
              set: (II, RI) => {
                II.subsurfaceRadiusScaleTexture = RI
              }
            },
            metadata: RI
          }, Ie, Re), (0, vI.k)(II, null, qW, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: II => "subsurfaceScatterAnisotropy" in II,
              get: II => II.subsurfaceScatterAnisotropy,
              set: (II, RI) => {
                II.subsurfaceScatterAnisotropy = RI
              }
            },
            metadata: RI
          }, se, We), (0, vI.k)(II, null, XW, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "coatWeight" in II,
              get: II => II.coatWeight,
              set: (II, RI) => {
                II.coatWeight = RI
              }
            },
            metadata: RI
          }, Qe, Te), (0, vI.k)(II, null, wW, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "coatWeightTexture" in II,
              get: II => II.coatWeightTexture,
              set: (II, RI) => {
                II.coatWeightTexture = RI
              }
            },
            metadata: RI
          }, ee, ge), (0, vI.k)(II, null, EW, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: II => "coatColor" in II,
              get: II => II.coatColor,
              set: (II, RI) => {
                II.coatColor = RI
              }
            },
            metadata: RI
          }, Me, Oe), (0, vI.k)(II, null, kW, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "coatColorTexture" in II,
              get: II => II.coatColorTexture,
              set: (II, RI) => {
                II.coatColorTexture = RI
              }
            },
            metadata: RI
          }, le, Ae), (0, vI.k)(II, null, bW, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: II => "coatRoughness" in II,
              get: II => II.coatRoughness,
              set: (II, RI) => {
                II.coatRoughness = RI
              }
            },
            metadata: RI
          }, ce, ze), (0, vI.k)(II, null, xW, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "coatRoughnessTexture" in II,
              get: II => II.coatRoughnessTexture,
              set: (II, RI) => {
                II.coatRoughnessTexture = RI
              }
            },
            metadata: RI
          }, Je, qe), (0, vI.k)(II, null, SW, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: II => "coatRoughnessAnisotropy" in II,
              get: II => II.coatRoughnessAnisotropy,
              set: (II, RI) => {
                II.coatRoughnessAnisotropy = RI
              }
            },
            metadata: RI
          }, Xe, we), (0, vI.k)(II, null, HW, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "coatRoughnessAnisotropyTexture" in II,
              get: II => II.coatRoughnessAnisotropyTexture,
              set: (II, RI) => {
                II.coatRoughnessAnisotropyTexture = RI
              }
            },
            metadata: RI
          }, Ee, ke), (0, vI.k)(II, null, pW, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: II => "coatIor" in II,
              get: II => II.coatIor,
              set: (II, RI) => {
                II.coatIor = RI
              }
            },
            metadata: RI
          }, be, xe), (0, vI.k)(II, null, vW, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: II => "coatDarkening" in II,
              get: II => II.coatDarkening,
              set: (II, RI) => {
                II.coatDarkening = RI
              }
            },
            metadata: RI
          }, Se, He), (0, vI.k)(II, null, KW, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "coatDarkeningTexture" in II,
              get: II => II.coatDarkeningTexture,
              set: (II, RI) => {
                II.coatDarkeningTexture = RI
              }
            },
            metadata: RI
          }, pe, ve), (0, vI.k)(II, null, rW, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "fuzzWeight" in II,
              get: II => II.fuzzWeight,
              set: (II, RI) => {
                II.fuzzWeight = RI
              }
            },
            metadata: RI
          }, Ke, re), (0, vI.k)(II, null, dW, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "fuzzWeightTexture" in II,
              get: II => II.fuzzWeightTexture,
              set: (II, RI) => {
                II.fuzzWeightTexture = RI
              }
            },
            metadata: RI
          }, de, je), (0, vI.k)(II, null, jW, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: II => "fuzzColor" in II,
              get: II => II.fuzzColor,
              set: (II, RI) => {
                II.fuzzColor = RI
              }
            },
            metadata: RI
          }, ne, Ze), (0, vI.k)(II, null, nW, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "fuzzColorTexture" in II,
              get: II => II.fuzzColorTexture,
              set: (II, RI) => {
                II.fuzzColorTexture = RI
              }
            },
            metadata: RI
          }, Le, Ce), (0, vI.k)(II, null, ZW, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: II => "fuzzRoughness" in II,
              get: II => II.fuzzRoughness,
              set: (II, RI) => {
                II.fuzzRoughness = RI
              }
            },
            metadata: RI
          }, Fe, ie), (0, vI.k)(II, null, LW, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "fuzzRoughnessTexture" in II,
              get: II => II.fuzzRoughnessTexture,
              set: (II, RI) => {
                II.fuzzRoughnessTexture = RI
              }
            },
            metadata: RI
          }, me, Ve), (0, vI.k)(II, null, CW, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryThinWalled" in II,
              get: II => II.geometryThinWalled,
              set: (II, RI) => {
                II.geometryThinWalled = RI
              }
            },
            metadata: RI
          }, De, Be), (0, vI.k)(II, null, FW, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryNormalTexture" in II,
              get: II => II.geometryNormalTexture,
              set: (II, RI) => {
                II.geometryNormalTexture = RI
              }
            },
            metadata: RI
          }, te, fe), (0, vI.k)(II, null, iW, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryTangent" in II,
              get: II => II.geometryTangent,
              set: (II, RI) => {
                II.geometryTangent = RI
              }
            },
            metadata: RI
          }, Ye, Ue), (0, vI.k)(II, null, mW, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryTangentTexture" in II,
              get: II => II.geometryTangentTexture,
              set: (II, RI) => {
                II.geometryTangentTexture = RI
              }
            },
            metadata: RI
          }, Ge, ue), (0, vI.k)(II, null, VW, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryCoatNormalTexture" in II,
              get: II => II.geometryCoatNormalTexture,
              set: (II, RI) => {
                II.geometryCoatNormalTexture = RI
              }
            },
            metadata: RI
          }, Ne, ae), (0, vI.k)(II, null, DW, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryCoatTangent" in II,
              get: II => II.geometryCoatTangent,
              set: (II, RI) => {
                II.geometryCoatTangent = RI
              }
            },
            metadata: RI
          }, oe, Pe), (0, vI.k)(II, null, BW, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryCoatTangentTexture" in II,
              get: II => II.geometryCoatTangentTexture,
              set: (II, RI) => {
                II.geometryCoatTangentTexture = RI
              }
            },
            metadata: RI
          }, ye, he), (0, vI.k)(II, null, tW, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryOpacity" in II,
              get: II => II.geometryOpacity,
              set: (II, RI) => {
                II.geometryOpacity = RI
              }
            },
            metadata: RI
          }, Ig, Rg), (0, vI.k)(II, null, fW, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryOpacityTexture" in II,
              get: II => II.geometryOpacityTexture,
              set: (II, RI) => {
                II.geometryOpacityTexture = RI
              }
            },
            metadata: RI
          }, sg, Wg), (0, vI.k)(II, null, YW, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryThickness" in II,
              get: II => II.geometryThickness,
              set: (II, RI) => {
                II.geometryThickness = RI
              }
            },
            metadata: RI
          }, Qg, Tg), (0, vI.k)(II, null, UW, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "geometryThicknessTexture" in II,
              get: II => II.geometryThicknessTexture,
              set: (II, RI) => {
                II.geometryThicknessTexture = RI
              }
            },
            metadata: RI
          }, eg, gg), (0, vI.k)(II, null, GW, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: II => "emissionLuminance" in II,
              get: II => II.emissionLuminance,
              set: (II, RI) => {
                II.emissionLuminance = RI
              }
            },
            metadata: RI
          }, Mg, Og), (0, vI.k)(II, null, uW, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: II => "emissionColor" in II,
              get: II => II.emissionColor,
              set: (II, RI) => {
                II.emissionColor = RI
              }
            },
            metadata: RI
          }, lg, Ag), (0, vI.k)(II, null, NW, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "emissionColorTexture" in II,
              get: II => II.emissionColorTexture,
              set: (II, RI) => {
                II.emissionColorTexture = RI
              }
            },
            metadata: RI
          }, cg, zg), (0, vI.k)(II, null, aW, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: II => "thinFilmWeight" in II,
              get: II => II.thinFilmWeight,
              set: (II, RI) => {
                II.thinFilmWeight = RI
              }
            },
            metadata: RI
          }, Jg, qg), (0, vI.k)(II, null, oW, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "thinFilmWeightTexture" in II,
              get: II => II.thinFilmWeightTexture,
              set: (II, RI) => {
                II.thinFilmWeightTexture = RI
              }
            },
            metadata: RI
          }, Xg, wg), (0, vI.k)(II, null, PW, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: II => "thinFilmThickness" in II,
              get: II => II.thinFilmThickness,
              set: (II, RI) => {
                II.thinFilmThickness = RI
              }
            },
            metadata: RI
          }, Eg, kg), (0, vI.k)(II, null, yW, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: II => "thinFilmThicknessMin" in II,
              get: II => II.thinFilmThicknessMin,
              set: (II, RI) => {
                II.thinFilmThicknessMin = RI
              }
            },
            metadata: RI
          }, bg, xg), (0, vI.k)(II, null, hW, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "thinFilmThicknessTexture" in II,
              get: II => II.thinFilmThicknessTexture,
              set: (II, RI) => {
                II.thinFilmThicknessTexture = RI
              }
            },
            metadata: RI
          }, Sg, Hg), (0, vI.k)(II, null, IQ, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: II => "thinFilmIor" in II,
              get: II => II.thinFilmIor,
              set: (II, RI) => {
                II.thinFilmIor = RI
              }
            },
            metadata: RI
          }, pg, vg), (0, vI.k)(II, null, RQ, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "ambientOcclusionTexture" in II,
              get: II => II.ambientOcclusionTexture,
              set: (II, RI) => {
                II.ambientOcclusionTexture = RI
              }
            },
            metadata: RI
          }, Kg, rg), (0, vI.k)(II, null, sQ, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: II => "directIntensity" in II,
              get: II => II.directIntensity,
              set: (II, RI) => {
                II.directIntensity = RI
              }
            },
            metadata: RI
          }, dg, jg), (0, vI.k)(II, null, WQ, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: II => "environmentIntensity" in II,
              get: II => II.environmentIntensity,
              set: (II, RI) => {
                II.environmentIntensity = RI
              }
            },
            metadata: RI
          }, ng, Zg), (0, vI.k)(II, null, QQ, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: II => "useSpecularWeightFromTextureAlpha" in II,
              get: II => II.useSpecularWeightFromTextureAlpha,
              set: (II, RI) => {
                II.useSpecularWeightFromTextureAlpha = RI
              }
            },
            metadata: RI
          }, Lg, Cg), (0, vI.k)(II, null, TQ, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: II => "forceAlphaTest" in II,
              get: II => II.forceAlphaTest,
              set: (II, RI) => {
                II.forceAlphaTest = RI
              }
            },
            metadata: RI
          }, Fg, ig), (0, vI.k)(II, null, eQ, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaCutOff" in II,
              get: II => II.alphaCutOff,
              set: (II, RI) => {
                II.alphaCutOff = RI
              }
            },
            metadata: RI
          }, mg, Vg), (0, vI.k)(II, null, gQ, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: II => "useAmbientOcclusionFromMetallicTextureRed" in II,
              get: II => II.useAmbientOcclusionFromMetallicTextureRed,
              set: (II, RI) => {
                II.useAmbientOcclusionFromMetallicTextureRed = RI
              }
            },
            metadata: RI
          }, Dg, Bg), (0, vI.k)(II, null, MQ, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: II => "useAmbientInGrayScale" in II,
              get: II => II.useAmbientInGrayScale,
              set: (II, RI) => {
                II.useAmbientInGrayScale = RI
              }
            },
            metadata: RI
          }, tg, fg), (0, vI.k)(II, null, OQ, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: II => "usePhysicalLightFalloff" in II,
              get: II => II.usePhysicalLightFalloff
            },
            metadata: RI
          }, null, CQ), (0, vI.k)(II, null, lQ, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: II => "useGLTFLightFalloff" in II,
              get: II => II.useGLTFLightFalloff
            },
            metadata: RI
          }, null, CQ), (0, vI.k)(II, null, AQ, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: II => "useObjectSpaceNormalMap" in II,
              get: II => II.useObjectSpaceNormalMap,
              set: (II, RI) => {
                II.useObjectSpaceNormalMap = RI
              }
            },
            metadata: RI
          }, Yg, Ug), (0, vI.k)(II, null, cQ, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: II => "useParallax" in II,
              get: II => II.useParallax,
              set: (II, RI) => {
                II.useParallax = RI
              }
            },
            metadata: RI
          }, Gg, ug), (0, vI.k)(II, null, zQ, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: II => "useParallaxOcclusion" in II,
              get: II => II.useParallaxOcclusion,
              set: (II, RI) => {
                II.useParallaxOcclusion = RI
              }
            },
            metadata: RI
          }, Ng, ag), (0, vI.k)(II, null, JQ, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: II => "parallaxScaleBias" in II,
              get: II => II.parallaxScaleBias,
              set: (II, RI) => {
                II.parallaxScaleBias = RI
              }
            },
            metadata: RI
          }, og, Pg), (0, vI.k)(II, null, qQ, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: II => "disableLighting" in II,
              get: II => II.disableLighting,
              set: (II, RI) => {
                II.disableLighting = RI
              }
            },
            metadata: RI
          }, yg, hg), (0, vI.k)(II, null, XQ, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: II => "forceIrradianceInFragment" in II,
              get: II => II.forceIrradianceInFragment,
              set: (II, RI) => {
                II.forceIrradianceInFragment = RI
              }
            },
            metadata: RI
          }, IM, RM), (0, vI.k)(II, null, wQ, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: II => "maxSimultaneousLights" in II,
              get: II => II.maxSimultaneousLights,
              set: (II, RI) => {
                II.maxSimultaneousLights = RI
              }
            },
            metadata: RI
          }, sM, WM), (0, vI.k)(II, null, EQ, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: II => "invertNormalMapX" in II,
              get: II => II.invertNormalMapX,
              set: (II, RI) => {
                II.invertNormalMapX = RI
              }
            },
            metadata: RI
          }, QM, TM), (0, vI.k)(II, null, kQ, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: II => "invertNormalMapY" in II,
              get: II => II.invertNormalMapY,
              set: (II, RI) => {
                II.invertNormalMapY = RI
              }
            },
            metadata: RI
          }, eM, gM), (0, vI.k)(II, null, bQ, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: II => "twoSidedLighting" in II,
              get: II => II.twoSidedLighting,
              set: (II, RI) => {
                II.twoSidedLighting = RI
              }
            },
            metadata: RI
          }, MM, OM), (0, vI.k)(II, null, xQ, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: II => "useAlphaFresnel" in II,
              get: II => II.useAlphaFresnel,
              set: (II, RI) => {
                II.useAlphaFresnel = RI
              }
            },
            metadata: RI
          }, lM, AM), (0, vI.k)(II, null, SQ, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: II => "useLinearAlphaFresnel" in II,
              get: II => II.useLinearAlphaFresnel,
              set: (II, RI) => {
                II.useLinearAlphaFresnel = RI
              }
            },
            metadata: RI
          }, cM, zM), (0, vI.k)(II, null, HQ, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: II => "environmentBRDFTexture" in II,
              get: II => II.environmentBRDFTexture,
              set: (II, RI) => {
                II.environmentBRDFTexture = RI
              }
            },
            metadata: RI
          }, JM, qM), (0, vI.k)(II, null, pQ, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: II => "forceNormalForward" in II,
              get: II => II.forceNormalForward,
              set: (II, RI) => {
                II.forceNormalForward = RI
              }
            },
            metadata: RI
          }, XM, wM), (0, vI.k)(II, null, vQ, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: II => "enableSpecularAntiAliasing" in II,
              get: II => II.enableSpecularAntiAliasing,
              set: (II, RI) => {
                II.enableSpecularAntiAliasing = RI
              }
            },
            metadata: RI
          }, EM, kM), (0, vI.k)(II, null, KQ, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: II => "useHorizonOcclusion" in II,
              get: II => II.useHorizonOcclusion,
              set: (II, RI) => {
                II.useHorizonOcclusion = RI
              }
            },
            metadata: RI
          }, bM, xM), (0, vI.k)(II, null, rQ, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: II => "useRadianceOcclusion" in II,
              get: II => II.useRadianceOcclusion,
              set: (II, RI) => {
                II.useRadianceOcclusion = RI
              }
            },
            metadata: RI
          }, SM, HM), (0, vI.k)(II, null, dQ, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: II => "unlit" in II,
              get: II => II.unlit,
              set: (II, RI) => {
                II.unlit = RI
              }
            },
            metadata: RI
          }, pM, vM), (0, vI.k)(II, null, jQ, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: II => "applyDecalMapAfterDetailMap" in II,
              get: II => II.applyDecalMapAfterDetailMap,
              set: (II, RI) => {
                II.applyDecalMapAfterDetailMap = RI
              }
            },
            metadata: RI
          }, KM, rM), (0, vI.k)(II, null, nQ, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: II => "debugMode" in II,
              get: II => II.debugMode,
              set: (II, RI) => {
                II.debugMode = RI
              }
            },
            metadata: RI
          }, dM, jM), (0, vI.k)(II, null, ZQ, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: II => "transparencyMode" in II,
              get: II => II.transparencyMode
            },
            metadata: RI
          }, null, CQ), RI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RI
          })
        })(), II.SSS_QUALITY_LOW = 0, II.SSS_QUALITY_MEDIUM = 1, II.SSS_QUALITY_HIGH = 2, II._noiseTextures = {}, II.ForceGLSL = !1, II._ShaderLoader = new cR.b((() => [Promise.all([sI.e(670), sI.e(734)]).then((() => sI(67589))), Promise.all([sI.e(675), sI.e(671), sI.e(733), sI.e(738)]).then((() => sI(67600)))]), (() => [Promise.all([sI.e(689), sI.e(691), sI.e(737)]).then((() => sI(67644))), Promise.all([sI.e(689), sI.e(692), sI.e(736), sI.e(739)]).then((() => sI(67662)))])), II
      })(),
      hR = !1;
    hR || (hR = !0, (0, NI.h)(), (0, tR.e)("BABYLON.OpenPBRMaterial", yR));
    var Is = sI(40266);
    class Rs {
      constructor(II) {
        this.name = CR.e.NAME_PROCEDURALTEXTURE, this.Uq = II
      }
      register() {
        this.Uq._beforeClearStage.registerStep(CR.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.Uq.proceduralTexturesEnabled) {
          pR.j.StartPerformanceCounter("Procedural textures", this.Uq.proceduralTextures.length > 0);
          for (let II = 0; II < this.Uq.proceduralTextures.length; II++) {
            const RI = this.Uq.proceduralTextures[II];
            RI._shouldRender() && RI.render()
          }
          pR.j.EndPerformanceCounter("Procedural textures", this.Uq.proceduralTextures.length > 0)
        }
      }
    }
    var ss = sI(43965);
    let Ws = (() => {
      var II;
      let RI, WI, QI, eI, gI, MI = jI.d,
        OI = [],
        lI = [],
        AI = [],
        cI = [],
        zI = [],
        JI = [],
        XI = [],
        wI = [],
        EI = [];
      return II = class extends MI {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(II, RI, sI, WI) {
          let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, WI, !TI), this.isEnabled = ((0, vI.l)(this, OI), (0, vI.l)(this, lI, !0)), this.autoClear = ((0, vI.l)(this, AI), (0, vI.l)(this, cI, !0)), this.onGenerated = (0, vI.l)(this, zI), this.onGeneratedObservable = new Is.d, this.onBeforeGenerationObservable = new Is.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, vI.l)(this, JI, void 0), this._drawWrapper = (0, vI.l)(this, XI), this._textures = {}, this._size = (0, vI.l)(this, wI, void 0), this._textureType = (0, vI.l)(this, EI), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === QI || QI instanceof jI.d ? (this._options = {}, this._fallbackTexture = QI) : (this._options = QI, this._fallbackTexture = QI.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let MI = (WI = this.rU() || qI.e.LastCreatedScene)._getComponent(CR.e.NAME_PROCEDURALTEXTURE);
          MI || (MI = new Rs(WI), WI.fTI(MI)), this._options.skipSceneRegistration || WI.proceduralTextures.push(this), this._fullEngine = WI.iJ(), this.name = II, this.isRenderTarget = !0, this._size = RI, this._textureType = gI, this._generateMipMaps = TI, this._drawWrapper = new ss.e(this._fullEngine), this.setFragment(sI);
          const kI = this._createRtWrapper(eI, RI, TI, gI);
          this._texture = kI.texture;
          const bI = [];
          bI.push(1, 1), bI.push(-1, 1), bI.push(-1, -1), bI.push(1, -1), this._vertexBuffers[DI.i.PositionKind] = new DI.i(this._fullEngine, bI, DI.i.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(II, RI, sI, WI) {
          return II ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(RI, {
            generateMipMaps: sI,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: WI,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(RI, {
            generateMipMaps: sI,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: WI,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(II) {
          this._drawWrapper.effect = II
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((II => {
            this._contentData = this.readPixels(0, 0, II), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const II = this._fullEngine,
            RI = [];
          RI.push(0), RI.push(1), RI.push(2), RI.push(0), RI.push(2), RI.push(3), this._indexBuffer = II.createIndexBuffer(RI)
        }
        _rebuild() {
          const II = this._vertexBuffers[DI.i.PositionKind];
          II && II._rebuild(), this._createIndexBuffer(), this.refreshRate === vR.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = vR.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(II) {
          if (this.isReady()) return void II(this);
          const RI = this.getEffect();
          RI && RI.executeWhenCompiled((() => {
            II(this)
          }))
        }
        isReady() {
          const II = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const RI = this._getDefines();
          if (this._drawWrapper.effect && RI === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const WI = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== RI && (this._cachedDefines = RI, this._drawWrapper.effect = II.createEffect(WI, [DI.i.PositionKind], this._uniforms, this._samplers, RI, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([sI.e(742).then((() => sI(67735))), this._options.extraInitializationsAsync()]) : await Promise.all([sI.e(743).then((() => sI(67740))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await sI.e(742).then((() => sI(67735))) : await sI.e(743).then((() => sI(67740)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(II) {
          this._fragment = II
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(II) {
          this._refreshRate = II, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(II, RI) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const sI = this._texture.isCube;
          this._rtWrapper.dispose();
          const WI = this._createRtWrapper(sI, II, RI, this._textureType);
          this._texture = WI.texture, this._size = II, this._generateMipMaps = RI
        }
        _checkUniform(II) {
          -1 === this._uniforms.indexOf(II) && this._uniforms.push(II)
        }
        setTexture(II, RI) {
          return -1 === this._samplers.indexOf(II) && this._samplers.push(II), this._textures[II] = RI, this
        }
        setFloat(II, RI) {
          return this._checkUniform(II), this._floats[II] = RI, this
        }
        setInt(II, RI) {
          return this._checkUniform(II), this._ints[II] = RI, this
        }
        setFloats(II, RI) {
          return this._checkUniform(II), this._floatsArrays[II] = RI, this
        }
        setColor3(II, RI) {
          return this._checkUniform(II), this._colors3[II] = RI, this
        }
        setColor4(II, RI) {
          return this._checkUniform(II), this._colors4[II] = RI, this
        }
        setVector2(II, RI) {
          return this._checkUniform(II), this._vectors2[II] = RI, this
        }
        setVector3(II, RI) {
          return this._checkUniform(II), this._vectors3[II] = RI, this
        }
        setVector4(II, RI) {
          return this._checkUniform(II), this._vectors4[II] = RI, this
        }
        setMatrix(II, RI) {
          return this._checkUniform(II), this._matrices[II] = RI, this
        }
        render(II) {
          const RI = this.rU();
          if (!RI) return;
          const sI = this._fullEngine;
          if (sI.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), sI.setState(!1), !this.nodeMaterialSource) {
            for (const II in this._textures) this._drawWrapper.effect.setTexture(II, this._textures[II]);
            for (const II in this._ints) this._drawWrapper.effect.setInt(II, this._ints[II]);
            for (const II in this._floats) this._drawWrapper.effect.setFloat(II, this._floats[II]);
            for (const II in this._floatsArrays) this._drawWrapper.effect.setArray(II, this._floatsArrays[II]);
            for (const II in this._colors3) this._drawWrapper.effect.setColor3(II, this._colors3[II]);
            for (const II in this._colors4) {
              const RI = this._colors4[II];
              this._drawWrapper.effect.setFloat4(II, RI.r, RI.g, RI.b, RI.a)
            }
            for (const II in this._vectors2) this._drawWrapper.effect.setVector2(II, this._vectors2[II]);
            for (const II in this._vectors3) this._drawWrapper.effect.setVector3(II, this._vectors3[II]);
            for (const II in this._vectors4) this._drawWrapper.effect.setVector4(II, this._vectors4[II]);
            for (const II in this._matrices) this._drawWrapper.effect.setMatrix(II, this._matrices[II])
          }
          if (!this._texture || !this._rtWrapper) return;
          sI._enableGPUDebugMarkers && sI._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const WI = sI.currentViewport;
          if (this.isCube)
            for (let QI = 0; QI < 6; QI++) sI.bindFramebuffer(this._rtWrapper, QI, void 0, void 0, !0), sI.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", QI), this.autoClear && sI.clear(RI.clearColor, !0, !1, !1), sI.drawElementsType(TI.d.TriangleFillMode, 0, 6), sI.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let II = 1;
            this._rtWrapper.is3D ? II = this._rtWrapper.depth : this._rtWrapper.is2DArray && (II = this._rtWrapper.layers);
            for (let WI = 0; WI < II; WI++) {
              if (sI.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, WI), sI.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== II ? WI / (II - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", WI);
                for (const II in this._textures) this._drawWrapper.effect.setTexture(II, this._textures[II])
              }
              this.autoClear && sI.clear(RI.clearColor, !0, !1, !1), sI.drawElementsType(TI.d.TriangleFillMode, 0, 6), sI.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          WI && sI.setViewport(WI), this.isCube && sI.generateMipMapsForCubemap(this._texture, !0), sI._enableGPUDebugMarkers && sI._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const RI = this.getSize(),
            sI = new II(this.name, RI.width, this._fragment, this.rU(), this._fallbackTexture, this._generateMipMaps);
          return sI.hasAlpha = this.hasAlpha, sI.level = this.level, sI.coordinatesMode = this.coordinatesMode, sI
        }
        dispose() {
          const II = this.rU();
          if (!II) return;
          const RI = II.proceduralTextures.indexOf(this);
          RI >= 0 && II.proceduralTextures.splice(RI, 1);
          const sI = this._vertexBuffers[DI.i.PositionKind];
          sI && (sI.dispose(), this._vertexBuffers[DI.i.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const sI = "function" === typeof Symbol && Symbol.metadata ? Object.create(MI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, KI.D)()], WI = [(0, KI.D)()], QI = [(0, KI.D)()], eI = [(0, KI.D)()], gI = [(0, KI.D)()], (0, vI.k)(II, null, gI, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: II => "refreshRate" in II,
            get: II => II.refreshRate
          },
          metadata: sI
        }, null, OI), (0, vI.k)(null, null, RI, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "isEnabled" in II,
            get: II => II.isEnabled,
            set: (II, RI) => {
              II.isEnabled = RI
            }
          },
          metadata: sI
        }, lI, AI), (0, vI.k)(null, null, WI, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: II => "autoClear" in II,
            get: II => II.autoClear,
            set: (II, RI) => {
              II.autoClear = RI
            }
          },
          metadata: sI
        }, cI, zI), (0, vI.k)(null, null, QI, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: II => "_generateMipMaps" in II,
            get: II => II._generateMipMaps,
            set: (II, RI) => {
              II._generateMipMaps = RI
            }
          },
          metadata: sI
        }, JI, XI), (0, vI.k)(null, null, eI, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: II => "_size" in II,
            get: II => II._size,
            set: (II, RI) => {
              II._size = RI
            }
          },
          metadata: sI
        }, wI, EI), sI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sI
        })
      })(), II
    })();

    function Qs(II) {
      return "texture" in II
    }

    function Ts(II) {
      return "value" in II
    }
    async function es(II, RI, WI) {
      const QI = [RI.red, RI.green, RI.blue, RI.alpha],
        TI = [],
        eI = [];
      for (let sI = 0; sI < 4; sI++) {
        const II = QI[sI];
        if (II)
          if (Qs(II)) {
            if (II.sourceChannel < 0 || II.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let RI = TI.indexOf(II.texture); - 1 === RI && (RI = TI.length, TI.push(II.texture)), eI[sI] = RI
          } else {
            if (!Ts(II)) throw new Error("Invalid channel input configuration");
            if (II.value < 0 || II.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            eI[sI] = -1
          }
        else eI[sI] = -1
      }
      let gI = RI.outputSize;
      if (!gI && TI.length > 0) {
        let II = 0;
        for (const RI of TI) {
          const sI = RI.getSize(),
            WI = Math.max(sI.width, sI.height);
          WI > II && (II = WI, gI = sI.width === sI.height ? II : sI)
        }
      }
      gI = gI || 512;
      const MI = [],
        OI = new Set;
      for (let sI = 0; sI < 4; sI++) {
        const II = QI[sI],
          RI = ["RED", "GREEN", "BLUE", "ALPHA"][sI];
        if (II && Qs(II)) {
          MI.push(`${RI}_FROM_TEXTURE`);
          const II = eI[sI];
          OI.add(II)
        }
      }
      OI.forEach((II => {
        MI.push(`USE_TEXTURE${II}`)
      }));
      const lI = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: WI.iJ().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            WI.iJ().isWebGPU ? await Promise.all([sI.e(740).then((() => sI(67724)))]) : await Promise.all([sI.e(741).then((() => sI(67732)))])
          },
          skipSceneRegistration: !0
        },
        AI = new Ws(II, gI, "textureMerger", WI, lI);
      AI.refreshRate = -1, AI.defines = MI.length > 0 ? "#define " + MI.join("\n#define ") + "\n" : "";
      for (let sI = 0; sI < TI.length; sI++) cI = TI[sI], (zI = AI).uOffset = cI.uOffset, zI.vOffset = cI.vOffset, zI.uScale = cI.uScale, zI.vScale = cI.vScale, zI.uAng = cI.uAng, zI.vAng = cI.vAng, zI.wAng = cI.wAng, zI.uRotationCenter = cI.uRotationCenter, zI.vRotationCenter = cI.vRotationCenter, AI.setTexture(`inputTexture${sI}`, TI[sI]);
      var cI, zI;
      for (let sI = 0; sI < 4; sI++) {
        const II = QI[sI],
          RI = ["red", "green", "blue", "alpha"][sI];
        if (II && Qs(II)) {
          const WI = eI[sI];
          AI.setInt(`${RI}TextureIndex`, WI), AI.setInt(`${RI}SourceChannel`, II.sourceChannel)
        } else {
          let WI;
          WI = II && Ts(II) ? II.value : 3 === sI ? 1 : 0, AI.setFloat(`${RI}ConstantValue`, WI)
        }
      }
      return await new Promise(((II, RI) => {
        AI.executeWhenReady((() => {
          try {
            AI.render(), II(AI)
          } catch (sI) {
            RI(sI instanceof Error ? sI : new Error(String(sI)))
          }
        }))
      }))
    }

    function gs(II, RI) {
      return {
        texture: II,
        sourceChannel: RI
      }
    }

    function Ms(II) {
      return {
        value: II
      }
    }

    function Os(II, RI, sI, WI) {
      return {
        red: II,
        green: RI,
        blue: sI,
        alpha: WI
      }
    }
    var ls = sI(43457),
      As = sI(43552),
      cs = sI(40255),
      zs = sI(43607),
      qs = sI(43544);
    class Xs {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class ws extends ls.e {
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
        return !!this._options?.enableMultiview || this.cq > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Xs;
        super(null), void 0 === II.deterministicLockstep && (II.deterministicLockstep = !1), void 0 !== II.timeStep && (this._timeStep = II.timeStep), void 0 === II.lockstepMaxSteps && (II.lockstepMaxSteps = 4), this._options = II, cs.d.SetMatrixPrecision(!!II.useHighPrecisionMatrix), this._caps = {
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
        }, II.enableMultiview && (this._caps.multiview = {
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
        }, II.renderingCanvas && (this._renderingCanvas = II.renderingCanvas), rI.c.Log(`Babylon.js v${ls.e.Version} - Null engine`);
        const RI = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (RI.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (RI.Blob = function() {})
      }
      createVertexBuffer(II) {
        const RI = new As.b;
        return RI.references = 1, RI
      }
      createIndexBuffer(II) {
        const RI = new As.b;
        return RI.references = 1, RI
      }
      clear(II, RI, sI) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(II, RI, sI) {
        this._cachedViewport = II
      }
      createUniformBuffer(II) {
        const RI = new As.b;
        return RI.references = 1, RI.capacity = II instanceof Array ? II.length * Float32Array.BYTES_PER_ELEMENT : II.byteLength, RI
      }
      createDynamicUniformBuffer(II) {
        return this.createUniformBuffer(II)
      }
      updateUniformBuffer(II, RI, sI, WI) {}
      bindUniformBufferBase(II, RI, sI) {}
      bindUniformBlock(II, RI, sI) {}
      createShaderProgram(II, RI, sI, WI, QI) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(II, RI) {
        return []
      }
      getAttributes(II, RI) {
        return []
      }
      bindSamplers(II) {
        this._currentEffect = null
      }
      enableEffect(II) {
        II = null !== II && (0, qs.d)(II) ? II.effect : II, this._currentEffect = II, II && (II.onBind && II.onBind(II), II._onBindObservable && II._onBindObservable.notifyObservers(II))
      }
      setStateCullFaceType(II, RI) {}
      setState(II) {}
      setIntArray(II, RI) {
        return !0
      }
      setIntArray2(II, RI) {
        return !0
      }
      setIntArray3(II, RI) {
        return !0
      }
      setIntArray4(II, RI) {
        return !0
      }
      setFloatArray(II, RI) {
        return !0
      }
      setFloatArray2(II, RI) {
        return !0
      }
      setFloatArray3(II, RI) {
        return !0
      }
      setFloatArray4(II, RI) {
        return !0
      }
      setArray(II, RI) {
        return !0
      }
      setArray2(II, RI) {
        return !0
      }
      setArray3(II, RI) {
        return !0
      }
      setArray4(II, RI) {
        return !0
      }
      setMatrices(II, RI) {
        return !0
      }
      setMatrix3x3(II, RI) {
        return !0
      }
      setMatrix2x2(II, RI) {
        return !0
      }
      setFloat(II, RI) {
        return !0
      }
      setFloat2(II, RI, sI) {
        return !0
      }
      setFloat3(II, RI, sI, WI) {
        return !0
      }
      setBool(II, RI) {
        return !0
      }
      setFloat4(II, RI, sI, WI, QI) {
        return !0
      }
      setAlphaMode(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[sI] !== II && (this.alphaState.setAlphaBlend(0 !== II, 0), RI || this.setDepthWrite(0 === II), this._alphaMode[sI] = II)
      }
      bindBuffers(II, RI, sI) {}
      wipeCaches(II) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, II && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(II, RI, sI, WI) {}
      drawElementsType(II, RI, sI, WI) {}
      drawArraysType(II, RI, sI, WI) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(II) {}
      createTexture(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          eI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          gI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const MI = new KR.c(this, 1),
          OI = String(II);
        return MI.url = OI, MI.generateMipMaps = !RI, MI.samplingMode = QI, MI.invertY = sI, MI.baseWidth = this._options.textureSize, MI.baseHeight = this._options.textureSize, MI.width = this._options.textureSize, MI.height = this._options.textureSize, gI && (MI.format = gI), eI && (MI._buffer = eI), MI.isReady = !0, TI && setTimeout((() => {
          TI(MI)
        })), this._internalTexturesCache.push(MI), MI
      }
      _createHardwareRenderTargetWrapper(II, RI, sI) {
        const WI = new zs.b(II, RI, sI, this);
        return this._renderTargetWrapperCache.push(WI), WI
      }
      createRenderTargetTexture(II, RI) {
        const sI = this._createHardwareRenderTargetWrapper(!1, !1, II),
          WI = {};
        void 0 !== RI && "object" === typeof RI ? (WI.generateMipMaps = RI.generateMipMaps, WI.generateDepthBuffer = void 0 === RI.generateDepthBuffer || RI.generateDepthBuffer, WI.generateStencilBuffer = WI.generateDepthBuffer && RI.generateStencilBuffer, WI.type = void 0 === RI.type ? 0 : RI.type, WI.samplingMode = void 0 === RI.samplingMode ? 3 : RI.samplingMode) : (WI.generateMipMaps = RI, WI.generateDepthBuffer = !0, WI.generateStencilBuffer = !1, WI.type = 0, WI.samplingMode = 3);
        const QI = new KR.c(this, 5);
        sI.setTexture(QI);
        const TI = II.width || II,
          eI = II.height || II;
        return sI._generateDepthBuffer = WI.generateDepthBuffer, sI._generateStencilBuffer = !!WI.generateStencilBuffer, QI.baseWidth = TI, QI.baseHeight = eI, QI.width = TI, QI.height = eI, QI.isReady = !0, QI.samples = 1, QI.generateMipMaps = !!WI.generateMipMaps, QI.samplingMode = WI.samplingMode, QI.type = WI.type, this._internalTexturesCache.push(QI), sI
      }
      createMultiviewRenderTargetTexture(II, RI) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const sI = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: II,
            height: RI
          }),
          WI = new KR.c(this, 5, !0);
        return WI.baseWidth = II, WI.baseHeight = RI, WI.width = II, WI.height = RI, WI.isMultiview = !0, WI.isReady = !0, WI.format = 5, WI.samples = 1, sI.setTextures(WI), sI
      }
      bindMultiviewFramebuffer(II) {
        this.bindFramebuffer(II, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(II, RI) {
        const sI = this._createHardwareRenderTargetWrapper(!1, !0, II),
          WI = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...RI
          };
        WI.generateStencilBuffer = WI.generateDepthBuffer && WI.generateStencilBuffer, (1 !== WI.type || this._caps.textureFloatLinearFiltering) && (2 !== WI.type || this._caps.textureHalfFloatLinearFiltering) || (WI.samplingMode = 1), sI._generateDepthBuffer = WI.generateDepthBuffer, sI._generateStencilBuffer = !!WI.generateStencilBuffer;
        const QI = new KR.c(this, 5);
        return QI.baseWidth = II, QI.baseHeight = II, QI.width = II, QI.height = II, QI.isReady = !0, QI.isCube = !0, QI.samples = 1, QI.generateMipMaps = !!WI.generateMipMaps, QI.samplingMode = WI.samplingMode, QI.type = WI.type, this._internalTexturesCache.push(QI), sI
      }
      updateTextureSamplingMode(II, RI) {
        RI.samplingMode = II
      }
      createRawTexture(II, RI, sI, WI, QI, TI, eI) {
        let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          OI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const lI = new KR.c(this, 3);
        return lI.baseWidth = RI, lI.baseHeight = sI, lI.width = RI, lI.height = sI, lI.format = WI, lI.generateMipMaps = QI, lI.samplingMode = eI, lI.invertY = TI, lI._compression = gI, lI.type = MI, lI._useSRGBBuffer = OI, this._doNotHandleContextLost || (lI._bufferView = II), lI
      }
      updateRawTexture(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        II && (II._bufferView = RI, II.format = sI, II.invertY = WI, II._compression = QI, II.type = TI, II._useSRGBBuffer = eI)
      }
      bindFramebuffer(II, RI, sI, WI, QI) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = II, this._currentFramebuffer = null, this._cachedViewport && !QI && this.setViewport(this._cachedViewport, sI, WI)
      }
      unBindFramebuffer(II) {
        let RI = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, RI && RI(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(II) {
        const RI = new As.b;
        return RI.references = 1, RI.capacity = 1, RI
      }
      updateDynamicTexture(II, RI, sI) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(II) {}
      updateDynamicIndexBuffer(II, RI) {}
      updateDynamicVertexBuffer(II, RI, sI, WI) {}
      _bindTextureDirectly(II, RI) {
        return this._boundTexturesCache[this._activeChannel] !== RI && (this._boundTexturesCache[this._activeChannel] = RI, !0)
      }
      _bindTexture(II, RI) {
        II < 0 || this._bindTextureDirectly(0, RI)
      }
      _deleteBuffer(II) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(II) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(II, RI, sI, WI, QI) {}
      _uploadDataToTextureDirectly(II, RI) {}
      _uploadArrayBufferViewToTexture(II, RI) {}
      _uploadImageToTexture(II, RI) {}
    }
    sI(43665), sI(43698), sI(43657);
    async function Es(II) {
      const RI = II.getInternalTexture();
      if (!RI || 1 !== RI.source) return null;
      if (RI.invertY) {
        const RI = II.rU()?.iJ();
        if (!(RI instanceof ws)) return null
      }
      const sI = RI._buffer;
      let WI, TI = II.mimeType;
      try {
        sI ? ArrayBuffer.isView(sI) ? WI = sI.buffer.slice(sI.byteOffset, sI.byteOffset + sI.byteLength) : sI instanceof ArrayBuffer ? WI = sI : sI instanceof Blob ? (WI = await sI.arrayBuffer(), TI = sI.type || TI) : "string" === typeof sI ? (WI = await QI.Tools.LoadFileAsync(sI), TI = (0, MI.b)(sI) || TI) : "undefined" !== typeof HTMLImageElement && sI instanceof HTMLImageElement && (WI = await QI.Tools.LoadFileAsync(sI.src), TI = (0, MI.b)(sI.src) || TI) : (WI = await QI.Tools.LoadFileAsync(RI.url), TI = (0, MI.b)(RI.url) || TI)
      } catch {
        return null
      }
      if (WI && !TI && RI.url) {
        const II = RI.url.match(/^data:([^;,]+)/);
        TI = II ? II[1] : (0, MI.b)(RI.url)
      }
      return WI && TI ? {
        data: WI,
        mimeType: TI
      } : null
    }
    const ks = 1e-6,
      bs = new XI.Color3(.04, .04, .04),
      xs = 1024,
      Ss = XI.Color3.White(),
      Hs = XI.Color3.BlackReadOnly;

    function ps(II) {
      switch (II) {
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

    function vs(II, RI, sI) {
      if (RI < bs.r) return 0;
      const WI = bs.r,
        QI = II * sI / (1 - bs.r) + RI - 2 * bs.r,
        TI = QI * QI - 4 * WI * (bs.r - RI);
      return kI.Clamp((-QI + Math.sqrt(TI)) / (2 * WI), 0, 1)
    }

    function Ks(II) {
      const RI = II.diffuseColor.toLinearSpace(II.rU().iJ().useExactSrgbConversions).scale(.5),
        sI = II.alpha,
        WI = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new VI.j(0, 1),
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new VI.j(0, .1),
            WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new VI.j(0, .1),
            QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new VI.j(1300, .1);
          return function(II, RI, sI, WI, QI) {
            return (1 - II) * (1 - II) * (1 - II) * RI + 3 * (1 - II) * (1 - II) * II * sI + 3 * (1 - II) * II * II * WI + II * II * II * QI
          }(Math.pow(II / QI.x, .333333), RI.y, sI.y, WI.y, QI.y)
        }(kI.Clamp(II.specularPower, 0, xs));
      return {
        baseColorFactor: [RI.r, RI.g, RI.b, sI],
        metallicFactor: 0,
        roughnessFactor: WI
      }
    }

    function rs(II, RI) {
      RI.needAlphaBlending() ? II.alphaMode = "BLEND" : RI.needAlphaTesting() && (II.alphaMode = "MASK", II.alphaCutoff = RI.alphaCutOff)
    }

    function ds(II, RI, sI) {
      const WI = new Uint8Array(II * RI * 4);
      for (let QI = 0; QI < WI.length; QI += 4) WI[QI] = WI[QI + 1] = WI[QI + 2] = WI[QI + 3] = 255;
      return SI.b.CreateRGBATexture(WI, II, RI, sI)
    }

    function ns(II) {
      if (II instanceof Uint8Array) {
        const RI = II.length,
          sI = new Float32Array(II.length);
        for (let WI = 0; WI < RI; ++WI) sI[WI] = II[WI] / 255;
        return sI
      }
      if (II instanceof Float32Array) return II;
      throw new Error("Unsupported pixel format!")
    }
    class Zs {
      constructor(II) {
        this._exporter = II, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(II) {
        return II ? this._textureMap.get(II.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(II, RI) {
        const sI = Ks(II),
          WI = {
            name: II.name
          };
        if (null == II.backFaceCulling || II.backFaceCulling || (II.twoSidedLighting || QI.Tools.Warn(II.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), WI.doubleSided = !0), RI) {
          const RI = [],
            QI = II.diffuseTexture;
          QI && RI.push(this.exportTextureAsync(QI).then((II => {
            II && (sI.baseColorTexture = II)
          })));
          const TI = II.bumpTexture;
          TI && RI.push(this.exportTextureAsync(TI).then((II => {
            II && (WI.normalTexture = II, 1 !== TI.level && (WI.normalTexture.scale = TI.level))
          })));
          const eI = II.emissiveTexture;
          eI && (WI.emissiveFactor = [1, 1, 1], RI.push(this.exportTextureAsync(eI).then((II => {
            II && (WI.emissiveTexture = II)
          }))));
          const gI = II.ambientTexture;
          gI && RI.push(this.exportTextureAsync(gI).then((II => {
            if (II) {
              const RI = {
                index: II.index
              };
              WI.occlusionTexture = RI
            }
          }))), RI.length > 0 && (this._exporter._materialNeedsUVsSet.add(II), await Promise.all(RI))
        }(II.alpha < 1 || II.opacityTexture) && (II.alphaMode === HI.b.ALPHA_COMBINE ? WI.alphaMode = "BLEND" : QI.Tools.Warn(II.name + ": glTF 2.0 does not support alpha mode: " + II.alphaMode.toString())), II.emissiveColor && !II.emissiveColor.equalsWithEpsilon(Hs, ks) && (WI.emissiveFactor = II.emissiveColor.AeI()), WI.pbrMetallicRoughness = sI, rs(WI, II), await this._finishMaterialAsync(WI, II);
        const TI = this._exporter._materials;
        return TI.push(WI), TI.length - 1
      }
      async _finishMaterialAsync(II, RI) {
        const sI = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", II, RI),
          WI = [];
        for (const QI of sI) WI.push(this.exportTextureAsync(QI));
        await Promise.all(WI), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", II, RI)
      }
      _resizeTexturesToSameDimensions(II, RI, sI) {
        const WI = II ? II.getSize() : {
            width: 0,
            height: 0
          },
          QI = RI ? RI.getSize() : {
            width: 0,
            height: 0
          };
        let TI, eI;
        return WI.width < QI.width ? (TI = II && II instanceof xI.c ? bI.g.CreateResizedCopy(II, QI.width, QI.height, !0) : ds(QI.width, QI.height, sI), eI = RI) : WI.width > QI.width ? (eI = RI && RI instanceof xI.c ? bI.g.CreateResizedCopy(RI, WI.width, WI.height, !0) : ds(WI.width, WI.height, sI), TI = II) : (TI = II, eI = RI), {
          texture1: TI,
          texture2: eI
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(II, RI, sI) {
        const WI = new Array;
        if (!II && !RI) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const QI = II ? II.rU() : RI ? RI.rU() : null;
        if (QI) {
          const TI = this._resizeTexturesToSameDimensions(II, RI, QI),
            eI = TI.texture1?.getSize();
          let gI, MI;
          const OI = eI.width,
            lI = eI.height,
            AI = await TI.texture1.readPixels(),
            cI = await TI.texture2.readPixels();
          if (!AI) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (gI = ns(AI), !cI) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          MI = ns(cI);
          const zI = MI.byteLength,
            JI = new Uint8Array(zI),
            qI = new Uint8Array(zI),
            wI = 4,
            EI = new XI.Color3(0, 0, 0);
          let kI = 0,
            bI = 0;
          for (let II = 0; II < lI; ++II)
            for (let RI = 0; RI < OI; ++RI) {
              const WI = (OI * II + RI) * wI,
                eI = {
                  diffuseColor: new XI.Color3(gI[WI], gI[WI + 1], gI[WI + 2]).toLinearSpace(QI.iJ().useExactSrgbConversions).multiply(sI.diffuseColor),
                  specularColor: new XI.Color3(MI[WI], MI[WI + 1], MI[WI + 2]).toLinearSpace(QI.iJ().useExactSrgbConversions).multiply(sI.specularColor),
                  glossiness: MI[WI + 3] * sI.glossiness
                },
                lI = this._convertSpecularGlossinessToMetallicRoughness(eI);
              EI.r = Math.max(EI.r, lI.baseColor.r), EI.g = Math.max(EI.g, lI.baseColor.g), EI.b = Math.max(EI.b, lI.baseColor.b), kI = Math.max(kI, lI.metallic), bI = Math.max(bI, lI.roughness), qI[WI] = 255 * lI.baseColor.r, qI[WI + 1] = 255 * lI.baseColor.g, qI[WI + 2] = 255 * lI.baseColor.b, qI[WI + 3] = TI.texture1.hasAlpha ? 255 * gI[WI + 3] : 255, JI[WI] = 0, JI[WI + 1] = 255 * lI.roughness, JI[WI + 2] = 255 * lI.metallic, JI[WI + 3] = 255
            }
          const xI = {
            baseColor: EI,
            metallic: kI,
            roughness: bI
          };
          let SI = !1,
            HI = !1;
          for (let II = 0; II < lI; ++II)
            for (let RI = 0; RI < OI; ++RI) {
              const sI = (OI * II + RI) * wI;
              qI[sI] /= xI.baseColor.r > ks ? xI.baseColor.r : 1, qI[sI + 1] /= xI.baseColor.g > ks ? xI.baseColor.g : 1, qI[sI + 2] /= xI.baseColor.b > ks ? xI.baseColor.b : 1;
              const WI = XI.Color3.FromInts(qI[sI], qI[sI + 1], qI[sI + 2]).toGammaSpace(QI.iJ().useExactSrgbConversions);
              qI[sI] = 255 * WI.r, qI[sI + 1] = 255 * WI.g, qI[sI + 2] = 255 * WI.b, WI.equalsWithEpsilon(Ss, ks) || (HI = !0), JI[sI + 1] /= xI.roughness > ks ? xI.roughness : 1, JI[sI + 2] /= xI.metallic > ks ? xI.metallic : 1;
              XI.Color3.FromInts(255, JI[sI + 1], JI[sI + 2]).equalsWithEpsilon(Ss, ks) || (SI = !0)
            }
          return SI && WI.push((0, pI.EncodeImageAsync)(JI, OI, lI).then((II => {
            xI.metallicRoughnessTextureData = II
          }))), HI && WI.push((0, pI.EncodeImageAsync)(qI, OI, lI).then((II => {
            xI.baseColorTextureData = II
          }))), await Promise.all(WI).then((() => xI))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(II) {
        const RI = this._getPerceivedBrightness(II.diffuseColor),
          sI = this._getPerceivedBrightness(II.specularColor),
          WI = 1 - this._getMaxComponent(II.specularColor),
          QI = vs(RI, sI, WI),
          TI = II.diffuseColor.scale(WI / (1 - bs.r) / Math.max(1 - QI, ks)),
          eI = II.specularColor.subtract(bs.scale(1 - QI)).scale(1 / Math.max(QI, ks));
        let gI = XI.Color3.Lerp(TI, eI, QI * QI);
        gI = gI.clampToRef(0, 1, gI);
        return {
          baseColor: gI,
          metallic: QI,
          roughness: 1 - II.glossiness
        }
      }
      _getPerceivedBrightness(II) {
        return Math.sqrt(.299 * II.r * II.r + .587 * II.g * II.g + .114 * II.b * II.b)
      }
      _getMaxComponent(II) {
        return Math.max(II.r, Math.max(II.g, II.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(II, RI, sI, WI, QI, TI, eI, gI, MI) {
        const OI = [],
          lI = {
            baseColor: II,
            metallic: RI,
            roughness: sI
          };
        if (MI)
          if (eI instanceof yR) {
            if (eI.geometryOpacityTexture) {
              const II = WI && WI.getInternalTexture() ? WI.getInternalTexture().uniqueId : 0,
                RI = eI.geometryOpacityTexture && eI.geometryOpacityTexture.getInternalTexture() ? eI.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                sI = Number(`${II}${RI}`),
                QI = this._textureMap.get(sI);
              QI ? gI.baseColorTexture = QI : OI.push(es("baseColorOpacityTexture", Os(WI ? gs(WI, 0) : Ms(1), WI ? gs(WI, 1) : Ms(1), WI ? gs(WI, 2) : Ms(1), gs(eI.geometryOpacityTexture, 0)), eI.rU()).then((async II => {
                const RI = await this.exportTextureAsync(II, sI);
                RI && (gI.baseColorTexture = RI)
              })))
            } else WI && OI.push(this.exportTextureAsync(WI).then((II => {
              II && (gI.baseColorTexture = II)
            })));
            if (eI._useMetallicFromMetallicTextureBlue && QI) OI.push(this.exportTextureAsync(QI).then((II => {
              II && (gI.metallicRoughnessTexture = II)
            })));
            else if (TI || QI) {
              const II = QI && QI.getInternalTexture() ? QI.getInternalTexture().uniqueId : 0,
                RI = TI && TI.getInternalTexture() ? TI.getInternalTexture().uniqueId : 0,
                sI = Number(`${II}${RI}`),
                WI = this._textureMap.get(sI);
              WI ? gI.metallicRoughnessTexture = WI : OI.push(es("MetalRoughTexture", Os(eI.ambientOcclusionTexture ? gs(eI.ambientOcclusionTexture, 0) : Ms(1), TI ? gs(TI, 0) : Ms(1), QI ? gs(QI, 0) : Ms(1)), eI.rU()).then((async II => {
                const RI = await this.exportTextureAsync(II, sI);
                RI && (gI.metallicRoughnessTexture = RI)
              })))
            }
          } else WI && OI.push(this.exportTextureAsync(WI).then((II => {
            II && (gI.baseColorTexture = II)
          }))), QI && OI.push(this.exportTextureAsync(QI).then((II => {
            II && (gI.metallicRoughnessTexture = II)
          })));
        return OI.length > 0 && (this._exporter._materialNeedsUVsSet.add(eI), await Promise.all(OI)), lI
      }
      _getTextureSampler(II) {
        const RI = {};
        if (!II || !(II instanceof xI.c)) return RI;
        const sI = this._getGLTFTextureWrapMode(II.wrapU);
        10497 !== sI && (RI.wrapS = sI);
        const WI = this._getGLTFTextureWrapMode(II.wrapV);
        switch (10497 !== WI && (RI.wrapT = WI), II.samplingMode) {
          case xI.c.LINEAR_LINEAR:
            RI.magFilter = 9729, RI.minFilter = 9729;
            break;
          case xI.c.LINEAR_NEAREST:
            RI.magFilter = 9729, RI.minFilter = 9728;
            break;
          case xI.c.NEAREST_LINEAR:
            RI.magFilter = 9728, RI.minFilter = 9729;
            break;
          case xI.c.NEAREST_LINEAR_MIPLINEAR:
            RI.magFilter = 9728, RI.minFilter = 9987;
            break;
          case xI.c.NEAREST_NEAREST:
            RI.magFilter = 9728, RI.minFilter = 9728;
            break;
          case xI.c.NEAREST_LINEAR_MIPNEAREST:
            RI.magFilter = 9728, RI.minFilter = 9985;
            break;
          case xI.c.LINEAR_NEAREST_MIPNEAREST:
            RI.magFilter = 9729, RI.minFilter = 9984;
            break;
          case xI.c.LINEAR_NEAREST_MIPLINEAR:
            RI.magFilter = 9729, RI.minFilter = 9986;
            break;
          case xI.c.NEAREST_NEAREST_MIPLINEAR:
            RI.magFilter = 9728, RI.minFilter = 9986;
            break;
          case xI.c.LINEAR_LINEAR_MIPLINEAR:
            RI.magFilter = 9729, RI.minFilter = 9987;
            break;
          case xI.c.LINEAR_LINEAR_MIPNEAREST:
            RI.magFilter = 9729, RI.minFilter = 9985;
            break;
          case xI.c.NEAREST_NEAREST_MIPNEAREST:
            RI.magFilter = 9728, RI.minFilter = 9984
        }
        return RI
      }
      _getGLTFTextureWrapMode(II) {
        switch (II) {
          case xI.c.WRAP_ADDRESSMODE:
            return 10497;
          case xI.c.CLAMP_ADDRESSMODE:
            return 33071;
          case xI.c.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return QI.Tools.Error(`Unsupported Texture Wrap Mode ${II}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(II, RI, sI) {
        const WI = {
            diffuseColor: II._albedoColor,
            specularColor: II._reflectivityColor,
            glossiness: II._microSurface
          },
          QI = II._albedoTexture,
          TI = II._reflectivityTexture,
          eI = II._useMicroSurfaceFromReflectivityMapAlpha;
        if (TI && !eI) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((QI || TI) && sI) {
          this._exporter._materialNeedsUVsSet.add(II);
          const sI = this._exportTextureSampler(QI || TI),
            eI = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(QI, TI, WI),
            gI = this._exporter._textures;
          if (eI.baseColorTextureData) {
            const II = await this._exportImageAsync(`baseColor${gI.length}`, eI.baseColorTextureData);
            RI.baseColorTexture = this._exportTextureInfo(II, sI, QI?.coordinatesIndex)
          }
          if (eI.metallicRoughnessTextureData) {
            const II = await this._exportImageAsync(`metallicRoughness${gI.length}`, eI.metallicRoughnessTextureData);
            RI.metallicRoughnessTexture = this._exportTextureInfo(II, sI, TI?.coordinatesIndex)
          }
          return eI
        }
        return this._convertSpecularGlossinessToMetallicRoughness(WI)
      }
      async exportPBRMaterialAsync(II, RI) {
        const sI = {},
          WI = {
            name: II.name
          },
          QI = II.isMetallicWorkflow();
        if (QI) {
          const RI = II._albedoColor,
            WI = II.alpha;
          RI && (sI.baseColorFactor = [RI.r, RI.g, RI.b, WI])
        }
        const TI = QI ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(II._albedoColor, II._metallic, II._roughness, II._albedoTexture, II._metallicTexture, II._metallicTexture, II, sI, RI) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(II, sI, RI);
        await this._setMetallicRoughnessPbrMaterialAsync(TI, II, WI, sI, RI), await this._finishMaterialAsync(WI, II);
        const eI = this._exporter._materials;
        return eI.push(WI), eI.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(II, RI, sI, WI, TI) {
        if (rs(sI, RI), II.baseColor.equalsWithEpsilon(Ss, ks) && kI.WithinEpsilon(RI.alpha, 1, ks) || (WI.baseColorFactor = [II.baseColor.r, II.baseColor.g, II.baseColor.b, RI.alpha]), null != II.metallic && 1 !== II.metallic && (WI.metallicFactor = II.metallic), null != II.roughness && 1 !== II.roughness && (WI.roughnessFactor = II.roughness), null == RI.backFaceCulling || RI.backFaceCulling || (RI._twoSidedLighting || QI.Tools.Warn(RI.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), sI.doubleSided = !0), TI) {
          const II = [],
            QI = RI instanceof SR ? RI._bumpTexture : RI.geometryNormalTexture;
          QI && II.push(this.exportTextureAsync(QI).then((II => {
            II && (sI.normalTexture = II, 1 !== QI.level && (sI.normalTexture.scale = QI.level))
          })));
          const TI = RI instanceof SR ? RI._ambientTexture : RI.ambientOcclusionTexture;
          TI && II.push(new Promise((async II => {
            if (RI instanceof yR && WI.metallicRoughnessTexture) {
              const RI = this._exportTextureSampler(TI),
                sI = this._exporter._textures[WI.metallicRoughnessTexture.index].source,
                QI = this._exportTextureInfo(sI, RI, TI.coordinatesIndex);
              return this._textureMap.set(TI.uniqueId, QI), this._exporter._extensionsPostExportTextures("exporter", QI, TI), II(QI)
            }
            return II(await this.exportTextureAsync(TI))
          })).then((async II => {
            if (II) {
              const WI = {
                index: II.index,
                texCoord: II.texCoord,
                extensions: II.extensions
              };
              sI.occlusionTexture = WI, WI.strength = RI instanceof SR ? RI._ambientTextureStrength : RI.ambientOcclusionTexture.level
            }
          })));
          const eI = RI instanceof SR ? RI._emissiveTexture : RI.emissionColorTexture;
          eI && II.push(this.exportTextureAsync(eI).then((II => {
            II && (sI.emissiveTexture = II)
          }))), II.length > 0 && (this._exporter._materialNeedsUVsSet.add(RI), await Promise.all(II))
        }
        const eI = RI instanceof SR ? RI._emissiveColor : RI.emissionColor;
        eI.equalsWithEpsilon(Hs, ks) || (sI.emissiveFactor = eI.AeI()), sI.pbrMetallicRoughness = WI
      }
      async exportOpenPBRMaterialAsync(II, RI) {
        const sI = {},
          WI = {
            name: II.name
          },
          QI = II.baseColor,
          TI = II.geometryOpacity;
        QI && (sI.baseColorFactor = [QI.r, QI.g, QI.b, TI]);
        const eI = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(II.baseColor, II.baseMetalness, II.specularRoughness, II.baseColorTexture, II.baseMetalnessTexture, II.specularRoughnessTexture, II, sI, RI);
        await this._setMetallicRoughnessPbrMaterialAsync(eI, II, WI, sI, RI), await this._finishMaterialAsync(WI, II);
        const gI = this._exporter._materials;
        return gI.push(WI), gI.length - 1
      }
      async exportTextureAsync(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = this._textureMap.get(RI ?? II.uniqueId);
        if (sI) return sI;
        const WI = this._exportTextureSampler(II),
          QI = await this._exportTextureImageAsync(II);
        return sI = this._exportTextureInfo(QI, WI, II.coordinatesIndex), this._textureMap.set(RI ?? II.uniqueId, sI), this._exporter._extensionsPostExportTextures("exporter", sI, II), sI
      }
      async _exportTextureImageAsync(II) {
        const RI = II.mimeType ?? "none",
          sI = this._internalTextureToImage,
          WI = II.getInternalTexture().uniqueId;
        sI[WI] = sI[WI] || {};
        let TI = sI[WI][RI];
        return void 0 === TI && (TI = (async () => {
          const sI = await Es(II);
          if (sI && ps(sI.mimeType) && ("none" === RI || sI.mimeType === RI)) return await this._exportImageAsync(II.name, new Blob([sI.data], {
            type: sI.mimeType
          }));
          let WI = "image/png";
          "none" !== RI && (ps(RI) ? WI = RI : (WI = "image/png", QI.Tools.Warn(`Unsupported media type: ${RI}. Exporting texture as PNG.`)));
          const TI = II.getSize(),
            eI = await (0, bI.e)(II),
            gI = await (0, pI.EncodeImageAsync)(eI, TI.width, TI.height, WI);
          return await this._exportImageAsync(II.name, gI)
        })(), sI[WI][RI] = TI), await TI
      }
      async _exportImageAsync(II, RI) {
        const sI = this._exporter._images;
        let WI;
        if (this._exporter._shouldUseGlb) {
          WI = {
            name: II,
            mimeType: RI.type,
            bufferView: void 0
          };
          const sI = await RI.arrayBuffer(),
            QI = this._exporter._bufferManager.createBufferView(new Uint8Array(sI));
          this._exporter._bufferManager.setBufferView(WI, QI)
        } else {
          const TI = II.replace(/\.\/|\/|\.\\|\\/g, "_"),
            eI = function(II) {
              switch (II) {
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
            }(RI.type);
          let gI = TI + eI;
          sI.some((II => II.uri === gI)) && (gI = `${TI}_${QI.Tools.RandomId()}${eI}`), WI = {
            name: II,
            uri: gI
          }, this._exporter._imageData[gI] = RI
        }
        return sI.push(WI), sI.length - 1
      }
      _exportTextureInfo(II, RI, sI) {
        const WI = this._exporter._textures;
        let QI = WI.findIndex((sI => sI.sampler == RI && sI.source === II)); - 1 === QI && (QI = WI.length, WI.push({
          source: II,
          sampler: RI
        }));
        const TI = {
          index: QI
        };
        return sI && (TI.texCoord = sI), TI
      }
      _exportTextureSampler(II) {
        const RI = this._getTextureSampler(II),
          sI = this._exporter._samplers,
          WI = sI.findIndex((II => II.minFilter === RI.minFilter && II.magFilter === RI.magFilter && II.wrapS === RI.wrapS && II.wrapT === RI.wrapT));
        return -1 !== WI ? WI : (sI.push(RI), sI.length - 1)
      }
    }
    var Ls = sI(43690),
      Cs = sI(43847);
    (0, Cs.b)();
    var Fs = sI(40249);
    const is = WI.Matrix.Compose(new WI.VJ(-1, 1, 1), WI.Quaternion.Identity(), WI.VJ.Zero());

    function ms(II, RI) {
      if (!(II instanceof AI.c)) return !1;
      if (RI) {
        if (!II.getWorldMatrix().equalsWithEpsilon(WI.Matrix.IdentityReadOnly, Fs.c)) return !1
      } else {
        if (!II.getWorldMatrix().multiplyToRef(is, WI.TmpVectors.Matrix[0]).equalsWithEpsilon(WI.Matrix.IdentityReadOnly, Fs.c)) return !1
      }
      return !(II instanceof cI.e && II.geometry)
    }
    const Vs = WI.VJ.ZeroReadOnly,
      Ds = WI.Quaternion.Identity(),
      Bs = WI.VJ.OneReadOnly,
      ts = new WI.VJ(-1, 1, 1);

    function fs(II, RI) {
      const {
        byteOffset: sI,
        byteStride: WI,
        type: QI,
        normalized: TI
      } = II, eI = II.getSize(), gI = RI.reduce(((II, RI) => RI.getTotalVertices() > II ? RI.getTotalVertices() : II), -Number.MAX_VALUE);
      return {
        byteOffset: sI,
        byteStride: WI,
        componentCount: eI,
        type: QI,
        count: gI * eI,
        normalized: TI,
        totalVertices: gI,
        kind: II.getKind()
      }
    }

    function Ys(II) {
      switch (II) {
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

    function Us(II) {
      switch (II) {
        case lI.g.PositionKind:
        case lI.g.NormalKind:
        case lI.g.TangentKind:
        case lI.g.ColorKind:
        case lI.g.MatricesIndicesKind:
        case lI.g.MatricesIndicesExtraKind:
        case lI.g.MatricesWeightsKind:
        case lI.g.MatricesWeightsExtraKind:
        case lI.g.UVKind:
        case lI.g.UV2Kind:
        case lI.g.UV3Kind:
        case lI.g.UV4Kind:
        case lI.g.UV5Kind:
        case lI.g.UV6Kind:
          return !0
      }
      return !1
    }

    function Gs(II) {
      const RI = Math.sqrt(II.x * II.x + II.y * II.y + II.z * II.z);
      RI > 0 && (II.x /= RI, II.y /= RI, II.z /= RI)
    }

    function us(II) {
      return II.x *= -1, II
    }

    function Ns(II) {
      if (II.x * II.x + II.y * II.y > .5) {
        const RI = Math.abs(II.x),
          sI = Math.abs(II.y);
        if (RI > sI) {
          const sI = Math.sign(II.x);
          II.x = RI, II.y *= -sI, II.z *= -sI, II.w *= sI
        } else {
          const RI = Math.sign(II.y);
          II.x *= -RI, II.y = sI, II.z *= RI, II.w *= -RI
        }
      } else {
        const RI = Math.abs(II.z),
          sI = Math.abs(II.w);
        if (RI > sI) {
          const sI = Math.sign(II.z);
          II.x *= -sI, II.y *= sI, II.z = RI, II.w *= -sI
        } else {
          const RI = Math.sign(II.w);
          II.x *= RI, II.y *= -RI, II.z *= -RI, II.w = sI
        }
      }
      return II
    }

    function as(II) {
      II.GsI(-II.z, II.w, II.x, -II.y)
    }

    function os(II, RI) {
      const sI = WI.VJ.FromArrayToRef(RI.translation || [0, 0, 0], 0, WI.TmpVectors.VJ[0]),
        QI = WI.Quaternion.FromArrayToRef(RI.rotation || [0, 0, 0, 1], 0, WI.TmpVectors.Quaternion[0]),
        TI = WI.Matrix.ComposeToRef(Bs, QI, sI, WI.TmpVectors.Matrix[0]),
        eI = WI.VJ.FromArrayToRef(II.translation || [0, 0, 0], 0, WI.TmpVectors.VJ[2]),
        gI = WI.Quaternion.FromArrayToRef(II.rotation || [0, 0, 0, 1], 0, WI.TmpVectors.Quaternion[1]),
        MI = WI.Matrix.ComposeToRef(Bs, gI, eI, WI.TmpVectors.Matrix[1]);
      TI.multiplyToRef(MI, MI), MI.decompose(void 0, QI, sI), sI.equalsWithEpsilon(Vs, Fs.c) ? delete RI.translation : RI.translation = sI.AeI(), QI.equalsWithEpsilon(Ds, Fs.c) ? delete RI.rotation : RI.rotation = QI.AeI(), RI.scale && delete RI.scale
    }

    function Ps(II, RI) {
      if (!(RI instanceof AI.c)) return !1;
      if (!(1 === RI.getChildren().length && 0 === II.getChildren().length && II.parent === RI)) return !1;
      const sI = II.rU(),
        WI = II instanceof Cs.c && !sI.useRightHandedSystem ? ts : Bs;
      return !!RI.KA.equalsWithEpsilon(WI, Fs.c) || (rI.c.Warn(`Cannot collapse node ${II.name} into parent node ${RI.name} with modified scaling.`), !1)
    }

    function ys(II) {
      if (II instanceof Array) {
        const RI = new Float32Array(II);
        return new Uint8Array(RI.buffer, RI.byteOffset, RI.byteLength)
      }
      return ArrayBuffer.isView(II) ? new Uint8Array(II.buffer, II.byteOffset, II.byteLength) : new Uint8Array(II)
    }

    function hs(II, RI) {
      for (const [sI, WI] of Object.entries(II)) {
        const QI = RI[sI];
        (Array.isArray(WI) && Array.isArray(QI) && IW(WI, QI) || WI === QI) && delete II[sI]
      }
      return II
    }

    function IW(II, RI) {
      return II.length === RI.length && II.every(((II, sI) => II === RI[sI]))
    }
    const RW = new Map([
      [Int8Array, (II, RI, sI) => II.setInt8(RI, sI)],
      [Uint8Array, (II, RI, sI) => II.setUint8(RI, sI)],
      [Uint8ClampedArray, (II, RI, sI) => II.setUint8(RI, sI)],
      [Int16Array, (II, RI, sI) => II.setInt16(RI, sI, !0)],
      [Uint16Array, (II, RI, sI) => II.setUint16(RI, sI, !0)],
      [Int32Array, (II, RI, sI) => II.setInt32(RI, sI, !0)],
      [Uint32Array, (II, RI, sI) => II.setUint32(RI, sI, !0)],
      [Float32Array, (II, RI, sI) => II.setFloat32(RI, sI, !0)],
      [Float64Array, (II, RI, sI) => II.setFloat64(RI, sI, !0)]
    ]);
    class sW {
      writeTypedArray(II) {
        this._checkGrowBuffer(II.byteLength);
        const RI = RW.get(II.constructor);
        for (let sI = 0; sI < II.length; sI++) RI(this._dataView, this._byteOffset, II[sI]), this._byteOffset += II.BYTES_PER_ELEMENT
      }
      constructor(II) {
        this._data = new Uint8Array(II), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(II) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, II), this._byteOffset++
      }
      writeInt8(II) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, II), this._byteOffset++
      }
      writeInt16(II) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, II, !0), this._byteOffset += 2
      }
      writeUInt16(II) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, II, !0), this._byteOffset += 2
      }
      writeInt32(II) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, II, !0), this._byteOffset += 4
      }
      writeUInt32(II) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, II, !0), this._byteOffset += 4
      }
      writeFloat32(II) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, II, !0), this._byteOffset += 4
      }
      writeFloat64(II) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, II, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(II) {
        const RI = this.byteOffset + II;
        if (RI > this._data.byteLength) {
          const II = new Uint8Array(2 * RI);
          II.set(this._data), this._data = II, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function WW(II) {
      return II % 4 === 0 ? 4 : II % 2 === 0 ? 2 : 1
    }
    class QW {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(II) {
        let RI = 0;
        this._bufferViewToData.forEach((II => {
          RI += II.byteLength
        }));
        const sI = new sW(RI),
          WI = Array.from(this._bufferViewToData.keys()).sort(((II, RI) => WW(RI.byteLength) - WW(II.byteLength)));
        for (const QI of WI) {
          QI.byteOffset = sI.byteOffset, II.push(QI);
          const RI = II.length - 1,
            WI = this.getPropertiesWithBufferView(QI);
          for (const II of WI) II.bufferView = RI;
          sI.writeTypedArray(this._bufferViewToData.get(QI)), this._bufferViewToData.delete(QI)
        }
        return sI.getOutputData()
      }
      createBufferView(II, RI) {
        const sI = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: II.byteLength,
          byteStride: RI
        };
        return this._bufferViewToData.set(sI, II), sI
      }
      createAccessor(II, RI, sI, WI, QI, TI, eI) {
        this._verifyBufferView(II);
        const gI = {
          bufferView: void 0,
          componentType: sI,
          count: WI,
          type: RI,
          min: TI?.min,
          max: TI?.max,
          normalized: eI,
          byteOffset: QI
        };
        return this.setBufferView(gI, II), this._accessorToBufferView.set(gI, II), gI
      }
      setBufferView(II, RI) {
        this._verifyBufferView(RI);
        this.getPropertiesWithBufferView(RI).push(II)
      }
      removeBufferView(II) {
        const RI = this.getPropertiesWithBufferView(II);
        for (const sI of RI) void 0 !== sI.bufferView && delete sI.bufferView;
        this._bufferViewToData.delete(II), this._bufferViewToProperties.delete(II), this._accessorToBufferView.forEach(((RI, sI) => {
          RI === II && (void 0 !== sI.byteOffset && delete sI.byteOffset, this._accessorToBufferView.delete(sI))
        }))
      }
      getBufferView(II) {
        const RI = this._accessorToBufferView.get(II);
        return this._verifyBufferView(RI), RI
      }
      getPropertiesWithBufferView(II) {
        return this._verifyBufferView(II), this._bufferViewToProperties.set(II, this._bufferViewToProperties.get(II) ?? []), this._bufferViewToProperties.get(II)
      }
      getData(II) {
        return this._verifyBufferView(II), this._bufferViewToData.get(II)
      }
      _verifyBufferView(II) {
        if (void 0 === II || !this._bufferViewToData.has(II)) throw new Error(`BufferView ${II} not found in BufferManager.`)
      }
    }
    var TW = sI(43853);
    (0, TW.e)();
    var eW = sI(44098);
    (0, eW.f)();
    var gW = sI(43904),
      MW = sI(44704);
    (0, MW.h)();
    let OW = (() => {
      var II;
      let RI, sI, WI = [],
        QI = [],
        TI = [],
        eI = [];
      return II = class {
        get influence() {
          return this._influence
        }
        set influence(II) {
          if (this._influence === II) return;
          const RI = this._influence;
          this._influence = II, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === RI || 0 === II)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(II) {
          this._animationPropertiesOverride = II
        }
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = II, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new Is.d, this._onDataLayoutChanged = new Is.d, this.id = (0, vI.l)(this, WI, void 0), this.morphTargetManager = ((0, vI.l)(this, QI), (0, vI.l)(this, TI, null)), this._animationPropertiesOverride = ((0, vI.l)(this, eI), null), this.id = II, this.morphTargetManager = gI, this._scene = sI || qI.e.LastCreatedScene, this.influence = RI, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        DOI(II) {
          const RI = this.hasPositions;
          this._positions = II, RI !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(II) {
          const RI = this.hasNormals;
          this._normals = II, RI !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(II) {
          const RI = this.hasTangents;
          this._tangents = II, RI !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(II) {
          const RI = this.hasUVs;
          this._uvs = II, RI !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(II) {
          const RI = this.hasUV2s;
          this._uv2s = II, RI !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(II) {
          const RI = this.hasColors;
          this._colors = II, RI !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const RI = HR.c.Clone((() => new II(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return RI._positions = this._positions, RI._normals = this._normals, RI._tangents = this._tangents, RI._uvs = this._uvs, RI._uv2s = this._uv2s, RI._colors = this._colors, RI
        }
        serialize() {
          const II = {};
          return II.name = this.name, II.influence = this.influence, null != this.id && (II.id = this.id), II.uniqueId = this.uniqueId, II.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (II.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (II.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (II.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (II.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (II.colors = Array.prototype.slice.call(this.getColors())), HR.c.AppendSerializedAnimations(this, II), II
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(RI, sI) {
          let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const QI = new II(RI.name, RI.influence, sI, WI);
          if (QI.DOI(RI.positions), null != RI.id && (QI.id = RI.id), RI.normals && QI.setNormals(RI.normals), RI.tangents && QI.setTangents(RI.tangents), RI.uvs && QI.setUVs(RI.uvs), RI.uv2s && QI.setUV2s(RI.uv2s), RI.colors && QI.setColors(RI.colors), RI.animations) {
            for (let II = 0; II < RI.animations.length; II++) {
              const sI = RI.animations[II],
                WI = (0, tR.c)("BABYLON.Animation");
              WI && QI.animations.push(WI.Parse(sI))
            }
            RI.autoAnimate && sI && sI.beginAnimation(QI, RI.autoAnimateFrom, RI.autoAnimateTo, RI.autoAnimateLoop, RI.autoAnimateSpeed || 1)
          }
          return QI
        }
        static FromMesh(RI, sI, WI) {
          sI || (sI = RI.name);
          const QI = new II(sI, WI, RI.rU(), RI.morphTargetManager);
          return QI.DOI(RI.getVerticesData(DI.i.PositionKind)), RI.isVerticesDataPresent(DI.i.NormalKind) && QI.setNormals(RI.getVerticesData(DI.i.NormalKind)), RI.isVerticesDataPresent(DI.i.TangentKind) && QI.setTangents(RI.getVerticesData(DI.i.TangentKind)), RI.isVerticesDataPresent(DI.i.UVKind) && QI.setUVs(RI.getVerticesData(DI.i.UVKind)), RI.isVerticesDataPresent(DI.i.UV2Kind) && QI.setUV2s(RI.getVerticesData(DI.i.UV2Kind)), RI.isVerticesDataPresent(DI.i.ColorKind) && QI.setColors(RI.getVerticesData(DI.i.ColorKind)), QI
        }
      }, (() => {
        const gI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, KI.D)()], sI = [(0, KI.D)()], (0, vI.k)(null, null, RI, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: II => "id" in II,
            get: II => II.id,
            set: (II, RI) => {
              II.id = RI
            }
          },
          metadata: gI
        }, WI, QI), (0, vI.k)(null, null, sI, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: II => "morphTargetManager" in II,
            get: II => II.morphTargetManager,
            set: (II, RI) => {
              II.morphTargetManager = RI
            }
          },
          metadata: gI
        }, TI, eI), gI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: gI
        })
      })(), II
    })();
    var lW, AW = sI(44786),
      cW = sI(43897);
    ! function(II) {
      II[II.INTANGENT = 0] = "INTANGENT", II[II.OUTTANGENT = 1] = "OUTTANGENT"
    }(lW || (lW = {}));
    class zW {
      static _IsTransformable(II) {
        return II && (II instanceof AI.c || II instanceof TW.d || II instanceof cW.d)
      }
      static _CreateNodeAnimation(II, RI, sI, WI, TI) {
        if (this._IsTransformable(II)) {
          const eI = [],
            gI = [],
            MI = RI.getKeys(),
            OI = zW._CalculateMinMaxKeyFrames(MI),
            lI = zW._DeduceInterpolation(MI, sI, WI),
            AI = lI.interpolationType,
            cI = lI.shouldBakeAnimation;
          if (cI ? zW._CreateBakedAnimation(II, RI, sI, OI.min, OI.max, RI.framePerSecond, TI, eI, gI, OI, WI) : "LINEAR" === AI || "STEP" === AI ? zW._CreateLinearOrStepAnimation(II, RI, sI, eI, gI, WI) : "CUBICSPLINE" === AI ? zW._CreateCubicSplineAnimation(II, RI, sI, eI, gI, WI) : zW._CreateBakedAnimation(II, RI, sI, OI.min, OI.max, RI.framePerSecond, TI, eI, gI, OI, WI), eI.length && gI.length) {
            return {
              inputs: eI,
              outputs: gI,
              samplerInterpolation: AI,
              inputsMin: cI ? OI.min : QI.Tools.FloatRound(OI.min / RI.framePerSecond),
              inputsMax: cI ? OI.max : QI.Tools.FloatRound(OI.max / RI.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(II) {
        let RI = null,
          sI = "VEC3",
          WI = !1;
        const TI = II.targetProperty.split(".");
        switch (TI[0]) {
          case "KA":
            RI = "scale";
            break;
          case "position":
            RI = "translation";
            break;
          case "rotation":
            sI = "VEC4", RI = "rotation";
            break;
          case "rotationQuaternion":
            sI = "VEC4", WI = !0, RI = "rotation";
            break;
          case "influence":
            sI = "SCALAR", RI = "weights";
            break;
          default:
            QI.Tools.Error(`Unsupported animatable property ${TI[0]}`)
        }
        return RI ? {
          animationChannelTargetPath: RI,
          dataAccessorType: sI,
          useQuaternion: WI
        } : (QI.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        let AI;
        if (zW._IsTransformable(II) && II.animations)
          for (const cI of II.animations) {
            if (lI && !lI(cI)) continue;
            const QI = zW._DeduceAnimationInfo(cI);
            QI && (AI = {
              name: cI.name,
              samplers: [],
              channels: []
            }, zW._AddAnimation(`${cI.name}`, cI.hasRunningRuntimeAnimations ? RI : AI, II, cI, QI.dataAccessorType, QI.animationChannelTargetPath, WI, TI, eI, gI, QI.useQuaternion, MI, OI), AI.samplers.length && AI.channels.length && sI.push(AI))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        let AI;
        if (II instanceof AW.c) {
          const QI = II.morphTargetManager;
          if (QI)
            for (let cI = 0; cI < QI.numTargets; ++cI) {
              const zI = QI.getTarget(cI);
              for (const JI of zI.animations) {
                if (lI && !lI(JI)) continue;
                const zI = new MW.d(`${JI.name}`, "influence", JI.framePerSecond, JI.dataType, JI.iI, JI.enableBlending),
                  qI = [],
                  XI = JI.getKeys();
                for (let II = 0; II < XI.length; ++II) {
                  const RI = XI[II];
                  for (let II = 0; II < QI.numTargets; ++II) II == cI ? qI.push(RI) : qI.push({
                    frame: RI.frame,
                    value: 0
                  })
                }
                zI.setKeys(qI, !0);
                const wI = zW._DeduceAnimationInfo(zI);
                wI && (AI = {
                  name: zI.name,
                  samplers: [],
                  channels: []
                }, zW._AddAnimation(JI.name, JI.hasRunningRuntimeAnimations ? RI : AI, II, zI, wI.dataAccessorType, wI.animationChannelTargetPath, WI, TI, eI, gI, wI.useQuaternion, MI, OI, QI.numTargets), AI.samplers.length && AI.channels.length && sI.push(AI))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        let lI;
        if (II.animationGroups) {
          const AI = II.animationGroups;
          for (const cI of AI) {
            const AI = new Map,
              zI = new Map,
              JI = new Set,
              qI = cI.to - cI.from;
            lI = {
              name: cI.name,
              channels: [],
              samplers: []
            };
            for (let RI = 0; RI < cI.targetedAnimations.length; ++RI) {
              const OI = cI.targetedAnimations[RI],
                qI = OI.target,
                XI = OI.animation;
              if (MI && !MI(XI)) continue;
              const wI = gI.has(qI);
              if (this._IsTransformable(qI) || 1 === qI.length && this._IsTransformable(qI[0])) {
                const II = zW._DeduceAnimationInfo(OI.animation);
                if (II) {
                  const RI = this._IsTransformable(qI) ? qI : this._IsTransformable(qI[0]) ? qI[0] : null;
                  RI && zW._AddAnimation(`${XI.name}`, lI, RI, XI, II.dataAccessorType, II.animationChannelTargetPath, sI, WI, QI, TI, II.useQuaternion, eI, wI)
                }
              } else if (qI instanceof OW || 1 === qI.length && qI[0] instanceof OW) {
                if (zW._DeduceAnimationInfo(OI.animation)) {
                  const RI = qI instanceof OW ? qI : qI[0];
                  if (RI) {
                    const sI = II.morphTargetManagers.find((II => {
                      for (let sI = 0; sI < II.numTargets; ++sI)
                        if (II.getTarget(sI) === RI) return !0;
                      return !1
                    }));
                    if (sI) {
                      const WI = II.meshes.find((II => II.morphTargetManager === sI));
                      WI && (AI.has(WI) || AI.set(WI, new Map), AI.get(WI)?.set(RI, XI), JI.add(WI), zI.set(WI, XI))
                    }
                  }
                }
              }
            }
            JI.forEach((II => {
              const RI = II.morphTargetManager;
              let gI = null;
              const MI = [],
                OI = zI.get(II).getKeys(),
                JI = OI.length;
              for (let sI = 0; sI < JI; ++sI)
                for (let WI = 0; WI < RI.numTargets; ++WI) {
                  const QI = RI.getTarget(WI),
                    TI = AI.get(II);
                  if (TI) {
                    const RI = TI.get(QI);
                    RI ? (gI || (gI = new MW.d(`${cI.name}_${II.name}_MorphWeightAnimation`, "influence", RI.framePerSecond, MW.d.ANIMATIONTYPE_FLOAT, RI.iI, RI.enableBlending)), MI.push(RI.getKeys()[sI])) : MI.push({
                      frame: cI.from + qI / JI * sI,
                      value: QI.influence,
                      inTangent: OI[0].inTangent ? 0 : void 0,
                      outTangent: OI[0].outTangent ? 0 : void 0
                    })
                  }
                }
              gI.setKeys(MI, !0);
              const XI = zW._DeduceAnimationInfo(gI);
              XI && zW._AddAnimation(`${cI.name}_${II.name}_MorphWeightAnimation`, lI, II, gI, XI.dataAccessorType, XI.animationChannelTargetPath, sI, WI, QI, TI, XI.useQuaternion, eI, !1, RI?.numTargets)
            })), lI.channels.length && lI.samplers.length && (OI?.set(cI, RI.length), RI.push(lI))
          }
        }
      }
      static _AddAnimation(II, RI, sI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI) {
        const qI = zW._CreateNodeAnimation(sI, QI, eI, AI, cI);
        let XI, wI, EI, kI, bI, xI;
        if (qI) {
          if (JI) {
            let II, RI = 0;
            const sI = [];
            for (; qI.inputs.length > 0;) II = qI.inputs.shift(), RI % JI == 0 && sI.push(II), RI++;
            qI.inputs = sI
          }
          const II = gI.get(sI),
            QI = new Float32Array(qI.inputs);
          XI = MI.createBufferView(QI), wI = MI.createAccessor(XI, "SCALAR", 5126, qI.inputs.length, void 0, {
            min: [qI.inputsMin],
            max: [qI.inputsMax]
          }), lI.push(wI), EI = lI.length - 1;
          const OI = new WI.Quaternion,
            AI = new WI.VJ,
            cI = new WI.VJ,
            SI = sI instanceof TW.d,
            HI = Ys(TI),
            pI = new Float32Array(qI.outputs.length * HI);
          qI.outputs.forEach((function(II, RI) {
            let sI = II;
            switch (eI) {
              case "translation":
                zI && (WI.VJ.FromArrayToRef(II, 0, cI), us(cI), cI.toArray(sI));
                break;
              case "rotation":
                4 === II.length ? WI.Quaternion.FromArrayToRef(II, 0, OI) : (sI = new Array(4), WI.VJ.FromArrayToRef(II, 0, AI), WI.Quaternion.FromEulerVectorToRef(AI, OI)), zI && (Ns(OI), SI && as(OI)), OI.toArray(sI)
            }
            pI.set(sI, RI * HI)
          })), XI = MI.createBufferView(pI), wI = MI.createAccessor(XI, TI, 5126, qI.outputs.length), lI.push(wI), kI = lI.length - 1, bI = {
            interpolation: qI.samplerInterpolation,
            input: EI,
            output: kI
          }, RI.samplers.push(bI), xI = {
            sampler: RI.samplers.length - 1,
            target: {
              node: II,
              path: eI
            }
          }, RI.channels.push(xI)
        }
      }
      static _CreateBakedAnimation(II, RI, sI, TI, eI, gI, MI, OI, lI, AI, cI) {
        let zI;
        const JI = WI.Quaternion.Identity();
        let qI, XI, wI, EI, kI, bI = null,
          xI = null;
        AI.min = QI.Tools.FloatRound(TI / gI);
        const SI = RI.getKeys();
        for (let WI = 0, HI = SI.length; WI < HI; ++WI) {
          if (XI = SI[WI], WI + 1 < HI)
            if (wI = SI[WI + 1], XI.value.equals && XI.value.equals(wI.value) || XI.value === wI.value) {
              if (0 !== WI) continue;
              kI = XI.frame
            } else kI = wI.frame;
          else {
            if (EI = SI[WI - 1], XI.value.equals && XI.value.equals(EI.value) || XI.value === EI.value) continue;
            kI = eI
          }
          if (kI)
            for (let WI = XI.frame; WI <= kI; WI += MI) {
              if (qI = QI.Tools.FloatRound(WI / gI), qI === bI) continue;
              bI = qI, xI = qI;
              const TI = {
                key: 0,
                repeatCount: 0,
                iI: RI.iI
              };
              zI = RI._interpolate(WI, TI), zW._SetInterpolatedValue(II, zI, qI, RI, sI, JI, OI, lI, cI)
            }
        }
        xI && (AI.max = xI)
      }
      static _ConvertFactorToVector3OrQuaternion(II, RI, sI, TI, eI) {
        const gI = zW._GetBasePositionRotationOrScale(RI, TI, eI),
          MI = sI.targetProperty.split("."),
          OI = MI ? MI[1] : "",
          lI = eI ? WI.Quaternion.FromArray(gI).normalize() : WI.VJ.FromArray(gI);
        switch (OI) {
          case "x":
          case "y":
          case "z":
            lI[OI] = II;
            break;
          case "w":
            lI.w = II;
            break;
          default:
            QI.Tools.Error(`glTFAnimation: Unsupported component name "${OI}"!`)
        }
        return lI
      }
      static _SetInterpolatedValue(II, RI, sI, QI, TI, eI, gI, MI, OI) {
        let lI;
        gI.push(sI), "weights" !== TI ? (QI.dataType === MW.d.ANIMATIONTYPE_FLOAT && (RI = this._ConvertFactorToVector3OrQuaternion(RI, II, QI, TI, OI)), "rotation" === TI ? (OI ? eI = RI : (lI = RI, WI.Quaternion.RotationYawPitchRollToRef(lI.y, lI.x, lI.z, eI)), MI.push(eI.AeI())) : (lI = RI, MI.push(lI.AeI()))) : MI.push([RI])
      }
      static _CreateLinearOrStepAnimation(II, RI, sI, WI, QI, TI) {
        for (const eI of RI.getKeys()) WI.push(eI.frame / RI.framePerSecond), zW._AddKeyframeValue(eI, RI, QI, sI, II, TI)
      }
      static _CreateCubicSplineAnimation(II, RI, sI, WI, QI, TI) {
        RI.getKeys().forEach((function(eI) {
          WI.push(eI.frame / RI.framePerSecond), zW._AddSplineTangent(lW.INTANGENT, QI, sI, "CUBICSPLINE", eI, TI), zW._AddKeyframeValue(eI, RI, QI, sI, II, TI), zW._AddSplineTangent(lW.OUTTANGENT, QI, sI, "CUBICSPLINE", eI, TI)
        }))
      }
      static _GetBasePositionRotationOrScale(II, RI, sI) {
        let QI;
        if ("rotation" === RI)
          if (sI) {
            QI = (II.rotationQuaternion ?? WI.Quaternion.Identity()).AeI()
          } else {
            QI = (II.rotation ?? WI.VJ.Zero()).AeI()
          }
        else if ("translation" === RI) {
          QI = (II.position ?? WI.VJ.Zero()).AeI()
        } else {
          QI = (II.KA ?? WI.VJ.One()).AeI()
        }
        return QI
      }
      static _AddKeyframeValue(II, RI, sI, TI, eI, gI) {
        let MI;
        const OI = RI.dataType;
        if (OI === MW.d.ANIMATIONTYPE_VECTOR3) {
          let RI = II.value.AeI();
          if ("rotation" === TI) {
            const II = WI.VJ.FromArray(RI);
            RI = WI.Quaternion.RotationYawPitchRoll(II.y, II.x, II.z).AeI()
          }
          sI.push(RI)
        } else if (OI === MW.d.ANIMATIONTYPE_FLOAT) {
          if ("weights" === TI) sI.push([II.value]);
          else if (MI = this._ConvertFactorToVector3OrQuaternion(II.value, eI, RI, TI, gI), MI) {
            if ("rotation" === TI) {
              const II = gI ? MI : WI.Quaternion.RotationYawPitchRoll(MI.y, MI.x, MI.z).normalize();
              sI.push(II.AeI())
            }
            sI.push(MI.AeI())
          }
        } else OI === MW.d.ANIMATIONTYPE_QUATERNION ? sI.push(II.value.normalize().AeI()) : QI.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(II, RI, sI) {
        let WI, QI, TI = !1;
        if ("rotation" === RI && !sI) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let eI = 0, gI = II.length; eI < gI; ++eI)
          if (QI = II[eI], QI.inTangent || QI.outTangent)
            if (WI) {
              if ("CUBICSPLINE" !== WI) {
                WI = "LINEAR", TI = !0;
                break
              }
            } else WI = "CUBICSPLINE";
        else if (WI) {
          if ("CUBICSPLINE" === WI || QI.interpolation && 1 === QI.interpolation && "STEP" !== WI) {
            WI = "LINEAR", TI = !0;
            break
          }
        } else WI = QI.interpolation && 1 === QI.interpolation ? "STEP" : "LINEAR";
        return WI || (WI = "LINEAR"), {
          interpolationType: WI,
          shouldBakeAnimation: TI
        }
      }
      static _AddSplineTangent(II, RI, sI, QI, TI, eI) {
        let gI;
        const MI = II === lW.INTANGENT ? TI.inTangent : TI.outTangent;
        if ("CUBICSPLINE" === QI) {
          if ("rotation" === sI)
            if (MI)
              if (eI) gI = MI.AeI();
              else {
                const II = MI;
                gI = WI.Quaternion.RotationYawPitchRoll(II.y, II.x, II.z).AeI()
              }
          else gI = [0, 0, 0, 0];
          else gI = "weights" === sI ? MI ? [MI] : [0] : MI ? MI.AeI() : [0, 0, 0];
          RI.push(gI)
        }
      }
      static _CalculateMinMaxKeyFrames(II) {
        let RI = 1 / 0,
          sI = -1 / 0;
        return II.forEach((function(II) {
          RI = Math.min(RI, II.frame), sI = Math.max(sI, II.frame)
        })), {
          min: RI,
          max: sI
        }
      }
    }

    function JW(II, RI, sI, TI, eI, gI) {
      const MI = {
          attributes: {},
          influence: II.influence,
          name: II.name
        },
        OI = RI.geometry;
      if (!OI) return QI.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), MI;
      const AI = gI ? -1 : 1,
        cI = WI.VJ.Zero();
      let zI, JI;
      if (II.hasPositions) {
        const TI = II.getPositions(),
          gI = OI.getVerticesData(lI.g.PositionKind);
        if (gI) {
          const II = new Float32Array(gI.length),
            RI = [1 / 0, 1 / 0, 1 / 0],
            QI = [-1 / 0, -1 / 0, -1 / 0];
          JI = gI.length / 3, zI = 0;
          for (let sI = zI; sI < JI; ++sI) {
            const eI = WI.VJ.FromArray(gI, 3 * sI);
            WI.VJ.FromArray(TI, 3 * sI).subtractToRef(eI, cI), cI.x *= AI, RI[0] = Math.min(RI[0], cI.x), QI[0] = Math.max(QI[0], cI.x), RI[1] = Math.min(RI[1], cI.y), QI[1] = Math.max(QI[1], cI.y), RI[2] = Math.min(RI[2], cI.z), QI[2] = Math.max(QI[2], cI.z), II[3 * sI] = cI.x, II[3 * sI + 1] = cI.y, II[3 * sI + 2] = cI.z
          }
          const OI = sI.createBufferView(II, 12),
            lI = sI.createAccessor(OI, "VEC3", 5126, TI.length / 3, 0, {
              min: RI,
              max: QI
            });
          eI.push(lI), MI.attributes.POSITION = eI.length - 1
        } else QI.Tools.Warn(`Morph target positions for mesh ${RI.name} were not exported. Mesh does not have position vertex data`)
      }
      if (II.hasNormals) {
        const TI = II.getNormals(),
          gI = OI.getVerticesData(lI.g.NormalKind);
        if (gI) {
          const II = new Float32Array(gI.length);
          JI = gI.length / 3, zI = 0;
          for (let sI = zI; sI < JI; ++sI) {
            const RI = WI.VJ.FromArray(gI, 3 * sI).normalize();
            WI.VJ.FromArray(TI, 3 * sI).normalize().subtractToRef(RI, cI), II[3 * sI] = cI.x * AI, II[3 * sI + 1] = cI.y, II[3 * sI + 2] = cI.z
          }
          const RI = sI.createBufferView(II, 12),
            QI = sI.createAccessor(RI, "VEC3", 5126, TI.length / 3, 0);
          eI.push(QI), MI.attributes.NORMAL = eI.length - 1
        } else QI.Tools.Warn(`Morph target normals for mesh ${RI.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (II.hasTangents) {
        const TI = II.getTangents(),
          gI = OI.getVerticesData(lI.g.TangentKind);
        if (gI) {
          JI = gI.length / 4;
          const II = new Float32Array(3 * JI);
          zI = 0;
          for (let sI = zI; sI < JI; ++sI) {
            const RI = WI.VJ.FromArray(gI, 4 * sI);
            Gs(RI);
            const QI = WI.VJ.FromArray(TI, 3 * sI);
            Gs(QI), QI.subtractToRef(RI, cI), II[3 * sI] = cI.x * AI, II[3 * sI + 1] = cI.y, II[3 * sI + 2] = cI.z
          }
          const RI = sI.createBufferView(II, 12),
            QI = sI.createAccessor(RI, "VEC3", 5126, JI, 0);
          eI.push(QI), MI.attributes.TANGENT = eI.length - 1
        } else QI.Tools.Warn(`Morph target tangents for mesh ${RI.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (II.hasColors) {
        const TI = II.getColors(),
          gI = OI.getVerticesData(lI.g.ColorKind),
          AI = OI.getVertexBuffer(lI.g.ColorKind);
        if (gI && AI) {
          const II = AI.getSize();
          JI = gI.length / II;
          const RI = new Float32Array(JI * II);
          zI = 0;
          for (let sI = zI; sI < JI; ++sI)
            if (3 === II) {
              const QI = WI.VJ.FromArray(gI, sI * II);
              WI.VJ.FromArray(TI, sI * II).subtractToRef(QI, cI), RI[3 * sI] = cI.x, RI[3 * sI + 1] = cI.y, RI[3 * sI + 2] = cI.z
            } else if (4 === II) {
            const QI = new WI.Vector4,
              eI = WI.Vector4.FromArray(gI, sI * II);
            WI.Vector4.FromArray(TI, sI * II).subtractToRef(eI, QI), RI[4 * sI] = QI.x, RI[4 * sI + 1] = QI.y, RI[4 * sI + 2] = QI.z, RI[4 * sI + 3] = QI.w
          } else QI.Tools.Warn(`Unsupported number of components for color attribute: ${II}`);
          const OI = sI.createBufferView(RI, 4 * II),
            lI = sI.createAccessor(OI, 3 === II ? "VEC3" : "VEC4", 5126, JI, 0);
          eI.push(lI), MI.attributes.COLOR_0 = eI.length - 1
        } else QI.Tools.Warn(`Morph target colors for mesh ${RI.name} were not exported. Mesh does not have colors vertex data`)
      }
      return MI
    }
    var qW = sI(56470);
    class XW {}
    XW.DEFAULT_COLOR = GI.e.White(), XW.DEFAULT_WIDTH_ATTENUATED = 1, XW.DEFAULT_WIDTH = .1;
    var wW = sI(44695);
    class EW {
      constructor(II) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = II
      }
      moveTo(II, RI) {
        this._currentPath = new wW.k(II, RI), this._tempPaths.push(this._currentPath)
      }
      lineTo(II, RI) {
        this._currentPath.addLineTo(II, RI)
      }
      quadraticCurveTo(II, RI, sI, WI) {
        this._currentPath.addQuadraticCurveTo(II, RI, sI, WI, this._resolution)
      }
      bezierCurveTo(II, RI, sI, WI, QI, TI) {
        this._currentPath.addBezierCurveTo(II, RI, sI, WI, QI, TI, this._resolution)
      }
      extractHoles() {
        for (const II of this._tempPaths) II.area() > 0 ? this._holes.push(II) : this._paths.push(II);
        if (!this._paths.length && this._holes.length) {
          const II = this._holes;
          this._holes = this._paths, this._paths = II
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

    function kW(II, RI, sI, WI, QI, TI) {
      const eI = TI.glyphs[II] || TI.glyphs["?"];
      if (!eI) return null;
      const gI = new EW(QI);
      if (eI.o) {
        const II = eI.o.split(" ");
        for (let QI = 0, TI = II.length; QI < TI;) {
          switch (II[QI++]) {
            case "m": {
              const TI = parseInt(II[QI++]) * RI + sI,
                eI = parseInt(II[QI++]) * RI + WI;
              gI.moveTo(TI, eI);
              break
            }
            case "l": {
              const TI = parseInt(II[QI++]) * RI + sI,
                eI = parseInt(II[QI++]) * RI + WI;
              gI.lineTo(TI, eI);
              break
            }
            case "q": {
              const TI = parseInt(II[QI++]) * RI + sI,
                eI = parseInt(II[QI++]) * RI + WI,
                MI = parseInt(II[QI++]) * RI + sI,
                OI = parseInt(II[QI++]) * RI + WI;
              gI.quadraticCurveTo(MI, OI, TI, eI);
              break
            }
            case "b": {
              const TI = parseInt(II[QI++]) * RI + sI,
                eI = parseInt(II[QI++]) * RI + WI,
                MI = parseInt(II[QI++]) * RI + sI,
                OI = parseInt(II[QI++]) * RI + WI,
                lI = parseInt(II[QI++]) * RI + sI,
                AI = parseInt(II[QI++]) * RI + WI;
              gI.bezierCurveTo(MI, OI, lI, AI, TI, eI);
              break
            }
          }
        }
      }
      return gI.extractHoles(), {
        offsetX: eI.ha * RI,
        shapePath: gI
      }
    }

    function bW(II, RI, sI, WI) {
      const QI = Array.from(II),
        TI = RI / WI.resolution,
        eI = (WI.boundingBox.yMax - WI.boundingBox.yMin + WI.underlineThickness) * TI,
        gI = [];
      let MI = 0,
        OI = 0;
      for (let lI = 0; lI < QI.length; lI++) {
        const II = QI[lI];
        if ("\n" === II) MI = 0, OI -= eI;
        else {
          const RI = kW(II, TI, MI, OI, sI, WI);
          RI && (MI += RI.offsetX, gI.push(RI.shapePath))
        }
      }
      return gI
    }
    class xW {
      static ConvertPoints(II, RI) {
        if (II.length && Array.isArray(II) && "number" === typeof II[0]) return [II];
        if (II.length && Array.isArray(II[0]) && "number" === typeof II[0][0]) return II;
        if (II.length && !Array.isArray(II[0]) && II[0] instanceof VI.n) {
          const RI = [];
          for (let sI = 0; sI < II.length; sI++) {
            const WI = II[sI];
            RI.push(WI.x, WI.y, WI.z)
          }
          return [RI]
        }
        if (II.length > 0 && Array.isArray(II[0]) && II[0].length > 0 && II[0][0] instanceof VI.n) {
          const RI = [],
            sI = II;
          for (const II of sI) RI.push(II.flatMap((II => [II.x, II.y, II.z])));
          return RI
        }
        if (II instanceof Float32Array) {
          if (RI?.floatArrayStride) {
            const sI = [],
              WI = 3 * RI.floatArrayStride;
            for (let RI = 0; RI < II.length; RI += WI) {
              const QI = new Array(WI);
              for (let sI = 0; sI < WI; sI++) QI[sI] = II[RI + sI];
              sI.push(QI)
            }
            return sI
          }
          return [Array.from(II)]
        }
        if (II.length && II[0] instanceof Float32Array) {
          const RI = [];
          for (const sI of II) RI.push(Array.from(sI));
          return RI
        }
        return []
      }
      static OmitZeroLengthPredicate(II, RI, sI) {
        const WI = [];
        return RI.subtract(II).lengthSquared() > 0 && WI.push([II, RI]), sI.subtract(RI).lengthSquared() > 0 && WI.push([RI, sI]), II.subtract(sI).lengthSquared() > 0 && WI.push([sI, II]), 0 === WI.length ? null : WI
      }
      static OmitDuplicatesPredicate(II, RI, sI, WI) {
        const QI = [];
        return xW._SearchInPoints(II, RI, WI) || QI.push([II, RI]), xW._SearchInPoints(RI, sI, WI) || QI.push([RI, sI]), xW._SearchInPoints(sI, II, WI) || QI.push([sI, II]), 0 === QI.length ? null : QI
      }
      static _SearchInPoints(II, RI, sI) {
        for (const WI of sI)
          for (let sI = 0; sI < WI.length; sI++)
            if (WI[sI]?.equals(II) && (WI[sI + 1]?.equals(RI) || WI[sI - 1]?.equals(RI))) return !0;
        return !1
      }
      static MeshesToLines(II, RI) {
        const sI = [];
        for (let WI = 0; WI < II.length; WI++) {
          const QI = II[WI],
            TI = QI.getVerticesData(DI.i.PositionKind),
            eI = QI.ceI();
          if (TI && eI)
            for (let II = 0, gI = 0; II < eI.length; II++) {
              const MI = 3 * eI[gI++],
                OI = 3 * eI[gI++],
                lI = 3 * eI[gI++],
                AI = new VI.n(TI[MI], TI[MI + 1], TI[MI + 2]),
                cI = new VI.n(TI[OI], TI[OI + 1], TI[OI + 2]),
                zI = new VI.n(TI[lI], TI[lI + 1], TI[lI + 2]);
              if (RI) {
                const gI = RI(AI, cI, zI, sI, II, MI, QI, WI, TI, eI);
                if (gI)
                  for (const II of gI) sI.push(II)
              } else sI.push([AI, cI], [cI, zI], [zI, AI])
            }
        }
        return sI
      }
      static ToVector3Array(II) {
        if (Array.isArray(II[0])) {
          const RI = [],
            sI = II;
          for (const II of sI) {
            const sI = [];
            for (let RI = 0; RI < II.length; RI += 3) sI.push(new VI.n(II[RI], II[RI + 1], II[RI + 2]));
            RI.push(sI)
          }
          return RI
        }
        const RI = II,
          sI = [];
        for (let WI = 0; WI < RI.length; WI += 3) sI.push(new VI.n(RI[WI], RI[WI + 1], RI[WI + 2]));
        return sI
      }
      static ToNumberArray(II) {
        return II.flatMap((II => [II.x, II.y, II.z]))
      }
      static GetPointsCountInfo(II) {
        const RI = new Array(II.length);
        let sI = 0;
        for (let WI = II.length; WI--;) RI[WI] = II[WI].length / 3, sI += RI[WI];
        return {
          total: sI,
          counts: RI
        }
      }
      static GetLineLength(II) {
        if (0 === II.length) return 0;
        let RI;
        RI = "number" === typeof II[0] ? xW.ToVector3Array(II) : II;
        const sI = VI.i.VJ[0];
        let WI = 0;
        for (let QI = 0; QI < RI.length - 1; QI++) {
          const II = RI[QI];
          WI += RI[QI + 1].subtractToRef(II, sI).length()
        }
        return WI
      }
      static GetLineLengthArray(II, RI) {
        const sI = RI ? new Float32Array(RI, 0, II.length / 3) : new Float32Array(II.length / 3);
        let WI = 0;
        for (let QI = 0, TI = II.length / 3 - 1; QI < TI; QI++) {
          let RI = II[3 * QI + 0],
            TI = II[3 * QI + 1],
            eI = II[3 * QI + 2];
          RI -= II[3 * QI + 3], TI -= II[3 * QI + 4], eI -= II[3 * QI + 5];
          WI += Math.sqrt(RI * RI + TI * TI + eI * eI), sI[QI + 1] = WI
        }
        return sI
      }
      static SegmentizeSegmentByCount(II, RI, sI) {
        const WI = [],
          QI = RI.subtract(II),
          TI = VI.i.VJ[0];
        TI.qsI(sI);
        const eI = VI.i.VJ[1];
        QI.divideToRef(TI, eI);
        let gI = II.clone();
        WI.push(gI);
        for (let MI = 0; MI < sI; MI++) gI = gI.clone(), WI.push(gI.addInPlace(eI));
        return WI
      }
      static SegmentizeLineBySegmentLength(II, RI) {
        const sI = II[0] instanceof VI.n ? xW.GetLineSegments(II) : "number" === typeof II[0] ? xW.GetLineSegments(xW.ToVector3Array(II)) : II,
          WI = [];
        for (const QI of sI)
          if (QI.length > RI) {
            const II = xW.SegmentizeSegmentByCount(QI.point1, QI.point2, Math.ceil(QI.length / RI));
            for (const RI of II) WI.push(RI)
          } else WI.push(QI.point1), WI.push(QI.point2);
        return WI
      }
      static SegmentizeLineBySegmentCount(II, RI) {
        const sI = "number" === typeof II[0] ? xW.ToVector3Array(II) : II,
          WI = xW.GetLineLength(sI) / RI;
        return xW.SegmentizeLineBySegmentLength(sI, WI)
      }
      static GetLineSegments(II) {
        const RI = [];
        for (let sI = 0; sI < II.length - 1; sI++) {
          const WI = II[sI],
            QI = II[sI + 1],
            TI = QI.subtract(WI).length();
          RI.push({
            point1: WI,
            point2: QI,
            length: TI
          })
        }
        return RI
      }
      static GetMinMaxSegmentLength(II) {
        const RI = xW.GetLineSegments(II).sort((II => II.length));
        return {
          min: RI[0].length,
          max: RI[RI.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const QI = RI * sI;
        let TI = 0,
          eI = 0;
        const gI = II.length;
        for (let OI = 0; OI < gI; OI++) {
          if (QI <= TI + II[OI].length) {
            eI = OI;
            break
          }
          TI += II[OI].length
        }
        const MI = (QI - TI) / II[eI].length;
        return II[eI].point2.subtractToRef(II[eI].point1, VI.i.VJ[0]), VI.i.VJ[0].scaleToRef(MI, VI.i.VJ[1]), WI || VI.i.VJ[1].addInPlace(II[eI].point1), VI.i.VJ[1].clone()
      }
      static GetCircleLinePoints(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / RI;
        const TI = [];
        for (let eI = 0; eI <= RI; eI++) TI.push(new VI.n(Math.cos(eI * QI) * II, Math.sin(eI * QI) * WI, sI));
        return TI
      }
      static GetBezierLinePoints(II, RI, sI, WI) {
        return wW.g.CreateQuadraticBezier(II, RI, sI, WI).getPoints().flatMap((II => [II.x, II.y, II.z]))
      }
      static GetArrowCap(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [II.clone(), II.add(RI.multiplyByFloats(sI, sI, sI))],
          widths: [WI, QI, TI, eI]
        }
      }
      static GetPointsFromText(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const eI = [],
          gI = bW(II, RI, sI, WI);
        for (const MI of gI) {
          for (const II of MI.paths) {
            const RI = [],
              sI = II.getPoints();
            for (const II of sI) RI.push(II.x, II.y, QI);
            eI.push(RI)
          }
          if (TI)
            for (const II of MI.holes) {
              const RI = [],
                sI = II.getPoints();
              for (const II of sI) RI.push(II.x, II.y, QI);
              eI.push(RI)
            }
        }
        return eI
      }
      static Color3toRGBAUint8(II) {
        const RI = new Uint8Array(4 * II.length);
        for (let sI = 0, WI = 0; sI < II.length; sI++) RI[WI++] = 255 * II[sI].r, RI[WI++] = 255 * II[sI].g, RI[WI++] = 255 * II[sI].b, RI[WI++] = 255;
        return RI
      }
      static CreateColorsTexture(II, RI, sI, WI) {
        const QI = WI.iJ().getCaps().maxTextureSize ?? 1,
          TI = RI.length > QI ? QI : RI.length,
          eI = Math.ceil(RI.length / QI);
        eI > 1 && (RI = [...RI, ...Array(TI * eI - RI.length).fill(RI[0])]);
        const gI = xW.Color3toRGBAUint8(RI),
          MI = new SI.b(gI, TI, eI, ls.e.TEXTUREFORMAT_RGBA, WI, !1, !0, sI);
        return MI.name = II, MI
      }
      static PrepareEmptyColorsTexture(II) {
        if (!XW.EmptyColorsTexture) {
          const RI = new Uint8Array(4);
          XW.EmptyColorsTexture = new SI.b(RI, 1, 1, ls.e.TEXTUREFORMAT_RGBA, II, !1, !1, SI.b.NEAREST_NEAREST), XW.EmptyColorsTexture.name = "grlEmptyColorsTexture", XW.EmptyColorsTexture.aU.addOnce((() => {
            XW.EmptyColorsTexture = null
          }))
        }
        return XW.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        XW.EmptyColorsTexture?.dispose(), XW.EmptyColorsTexture = null
      }
      static BooleanToNumber(II) {
        return II ? 1 : 0
      }
    }
    class SW extends BI.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class HW extends tI.c {
      isCompatible(II) {
        return !0
      }
      constructor(II, RI, sI) {
        sI = sI || {
          color: XW.DEFAULT_COLOR
        };
        const WI = new SW;
        WI.GREASED_LINE_HAS_COLOR = !!sI.color && !sI.useColors, WI.GREASED_LINE_SIZE_ATTENUATION = sI.sizeAttenuation ?? !1, WI.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === sI.colorDistributionType, WI.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (RI ?? II.rU()).useRightHandedSystem, WI.GREASED_LINE_CAMERA_FACING = sI.cameraFacing ?? !0, super(II, HW.GREASED_LINE_MATERIAL_NAME, 200, WI, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = sI?.forceGLSL || HW.ForceGLSL, this._scene = RI ?? II.rU(), this._engine = this._scene.iJ(), this._cameraFacing = sI.cameraFacing ?? !0, this.visibility = sI.visibility ?? 1, this.useDash = sI.useDash ?? !1, this.dashRatio = sI.dashRatio ?? .5, this.dashOffset = sI.dashOffset ?? 0, this.width = sI.width ? sI.width : sI.sizeAttenuation ? XW.DEFAULT_WIDTH_ATTENUATED : XW.DEFAULT_WIDTH, this._sizeAttenuation = sI.sizeAttenuation ?? !1, this.colorMode = sI.colorMode ?? 0, this._color = sI.color ?? null, this.useColors = sI.useColors ?? !1, this._colorsDistributionType = sI.colorDistributionType ?? 0, this.colorsSampling = sI.colorsSampling ?? SI.b.NEAREST_NEAREST, this._colors = sI.colors ?? null, this.dashCount = sI.dashCount ?? 1, this.resolution = sI.resolution ?? new VI.j(this._engine.getRenderWidth(), this._engine.getRenderHeight()), sI.colorsTexture ? this.colorsTexture = sI.colorsTexture : this._colors ? this.colorsTexture = xW.CreateColorsTexture(`${II.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? XW.DEFAULT_COLOR, xW.PrepareEmptyColorsTexture(this._scene)), this._engine.aU.add((() => {
          xW.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(II) {
        II.push("grl_offsets"), II.push("grl_widths"), II.push("grl_colorPointers"), II.push("grl_counters"), this._cameraFacing ? (II.push("grl_previousAndSide"), II.push("grl_nextAndCounters")) : II.push("grl_slopes")
      }
      getSamplers(II) {
        II.push("grl_colors")
      }
      getActiveTextures(II) {
        this.colorsTexture && II.push(this.colorsTexture)
      }
      getUniforms() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const RI = [{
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
        return this._cameraFacing && RI.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === II && RI.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: RI,
          vertex: this._cameraFacing && this._isGLSL(II) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(II) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(II) {
        if (this._cameraFacing) {
          II.nsI("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || II.nsI("viewProjection", this._scene.getTransformMatrix());
          const RI = VI.i.Vector4[0];
          RI.x = this._aspect, RI.y = this._resolution.x, RI.z = this._resolution.y, RI.w = this.width, II.updateVector4("grl_aspect_resolution_lineWidth", RI)
        }
        const RI = VI.i.Vector4[0];
        RI.x = xW.BooleanToNumber(this.useDash), RI.y = this._dashArray, RI.z = this.dashOffset, RI.w = this.dashRatio, II.updateVector4("grl_dashOptions", RI);
        const sI = VI.i.Vector4[1];
        sI.x = this.colorMode, sI.y = this.visibility, sI.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, sI.w = xW.BooleanToNumber(this.useColors), II.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", sI), this._color && II.updateColor3("grl_singleColor", this._color);
        const WI = this.colorsTexture ?? XW.EmptyColorsTexture;
        II.setTexture("grl_colors", WI), II.updateFloat2("grl_textureSize", WI?.getSize().width ?? 1, WI?.getSize().height ?? 1)
      }
      prepareDefines(II, RI, sI) {
        II.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, II.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, II.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, II.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = RI.useRightHandedSystem, II.GREASED_LINE_CAMERA_FACING = this._cameraFacing, II.GREASED_LINE_USE_OFFSETS = !!sI.offsets
      }
      getClassName() {
        return HW.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(RI) ? function(II, RI) {
          if ("vertex" === II) {
            const II = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return RI && (II["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), II
          }
          return "fragment" === II ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(II, this._cameraFacing) : function(II, RI) {
          if ("vertex" === II) {
            const II = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return RI && (II["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), II
          }
          return "fragment" === II ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(II, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(II) {
        this.setColors(II)
      }
      setColors(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = this._colors?.length ?? 0;
        if (this._colors = II, null !== II && 0 !== II.length) {
          if (!RI || sI)
            if (this.colorsTexture && WI === II.length && !sI) {
              const RI = xW.Color3toRGBAUint8(II);
              this.colorsTexture.update(RI)
            } else this.colorsTexture?.dispose(), this.colorsTexture = xW.CreateColorsTexture(`${this._material.name}-colors-texture`, II, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(II) {
        this._dashCount = II, this._dashArray = 1 / II
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(II) {
        this._sizeAttenuation = II, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(II) {
        this.setColor(II)
      }
      setColor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== II || null !== this._color && null === II ? (this._color = II, RI || this.markAllDefinesAsDirty()) : this._color = II
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(II) {
        this._colorsDistributionType = II, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(II) {
        this._aspect = II.x / II.y, this._resolution = II
      }
      serialize() {
        const II = super.serialize(),
          RI = {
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
        return this._colors && (RI.colors = this._colors), this._color && (RI.color = this._color), II.greasedLineMaterialOptions = RI, II
      }
      parse(II, RI, sI) {
        super.parse(II, RI, sI);
        const WI = II.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), WI.color && this.setColor(WI.color, !0), WI.colorDistributionType && (this.colorsDistributionType = WI.colorDistributionType), WI.colors && (this.colors = WI.colors), WI.colorsSampling && (this.colorsSampling = WI.colorsSampling), WI.colorMode && (this.colorMode = WI.colorMode), WI.useColors && (this.useColors = WI.useColors), WI.visibility && (this.visibility = WI.visibility), WI.useDash && (this.useDash = WI.useDash), WI.dashCount && (this.dashCount = WI.dashCount), WI.dashRatio && (this.dashRatio = WI.dashRatio), WI.dashOffset && (this.dashOffset = WI.dashOffset), WI.width && (this.width = WI.width), WI.sizeAttenuation && (this.sizeAttenuation = WI.sizeAttenuation), WI.resolution && (this.resolution = WI.resolution), this.colors ? this.colorsTexture = xW.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, RI) : xW.PrepareEmptyColorsTexture(RI), this.markAllDefinesAsDirty()
      }
      copyTo(II) {
        const RI = II;
        RI.colorsTexture?.dispose(), this._colors && (RI.colorsTexture = xW.CreateColorsTexture(`${RI._material.name}-colors-texture`, this._colors, RI.colorsSampling, this._scene)), RI.setColor(this.color, !0), RI.colorsDistributionType = this.colorsDistributionType, RI.colorsSampling = this.colorsSampling, RI.colorMode = this.colorMode, RI.useColors = this.useColors, RI.visibility = this.visibility, RI.useDash = this.useDash, RI.dashCount = this.dashCount, RI.dashRatio = this.dashRatio, RI.dashOffset = this.dashOffset, RI.width = this.width, RI.sizeAttenuation = this.sizeAttenuation, RI.resolution = this.resolution, RI.markAllDefinesAsDirty()
      }
      _isGLSL(II) {
        return 0 === II || this._forceGLSL
      }
    }
    HW.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", HW.ForceGLSL = !1;
    var pW = sI(44045),
      vW = sI(44057),
      KW = sI(41901),
      rW = sI(44115),
      dW = sI(43465);
    class jW extends rW.o {
      constructor(II, RI, WI) {
        const QI = RI.iJ(),
          TI = QI.isWebGPU && !(WI.forceGLSL || jW.ForceGLSL),
          eI = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        RI.useRightHandedSystem && eI.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const gI = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        WI.cameraFacing ? (eI.push("GREASED_LINE_CAMERA_FACING"), gI.push("grl_previousAndSide", "grl_nextAndCounters")) : (gI.push("grl_slopes"), gI.push("grl_counters"));
        const MI = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (TI || MI.push("world", "viewProjection", "view", "projection"), super(II, RI, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: TI ? ["Scene", "Mesh"] : void 0,
            attributes: gI,
            uniforms: MI,
            samplers: TI ? [] : ["grlColors"],
            defines: eI,
            extraInitializationsAsync: async () => {
              TI ? await Promise.all([sI.e(687).then((() => sI(67748))), sI.e(744).then((() => sI(67757)))]) : await Promise.all([sI.e(680).then((() => sI(67759))), sI.e(745).then((() => sI(67761)))])
            },
            shaderLanguage: TI ? 1 : 0
          }), this._color = GI.e.White(), this._colorsDistributionType = 0, this._colorsTexture = null, WI = WI || {
            color: XW.DEFAULT_COLOR
          }, this.visibility = WI.visibility ?? 1, this.useDash = WI.useDash ?? !1, this.dashRatio = WI.dashRatio ?? .5, this.dashOffset = WI.dashOffset ?? 0, this.dashCount = WI.dashCount ?? 1, this.width = WI.width ? WI.width : WI.sizeAttenuation && WI.cameraFacing ? XW.DEFAULT_WIDTH_ATTENUATED : XW.DEFAULT_WIDTH, this.sizeAttenuation = WI.sizeAttenuation ?? !1, this.color = WI.color ?? GI.e.White(), this.useColors = WI.useColors ?? !1, this.colorsDistributionType = WI.colorDistributionType ?? 0, this.colorsSampling = WI.colorsSampling ?? SI.b.NEAREST_NEAREST, this.colorMode = WI.colorMode ?? 0, this._colors = WI.colors ?? null, this._cameraFacing = WI.cameraFacing ?? !0, this.resolution = WI.resolution ?? new VI.j(QI.getRenderWidth(), QI.getRenderHeight()), WI.colorsTexture ? this.colorsTexture = WI.colorsTexture : this._colors ? this.colorsTexture = xW.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, RI) : (this._color = this._color ?? XW.DEFAULT_COLOR, this.colorsTexture = xW.PrepareEmptyColorsTexture(RI)), TI) {
          const II = new dW.c;
          II.setParameters(), II.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", II)
        }
        QI.aU.add((() => {
          xW.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== XW.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new VI.j(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(II) {
        this.setColors(II)
      }
      setColors(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = this._colors?.length ?? 0;
        if (this._colors = II, null !== II && 0 !== II.length) {
          if (!RI || sI)
            if (this._colorsTexture && WI === II.length && !sI) {
              const RI = xW.Color3toRGBAUint8(II);
              this._colorsTexture.update(RI)
            } else this._colorsTexture && this._colorsTexture !== XW.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = xW.CreateColorsTexture(`${this.name}-colors-texture`, II, this.colorsSampling, this.rU())
        } else {
          this._colorsTexture && this._colorsTexture !== XW.EmptyColorsTexture && this._colorsTexture.dispose();
          const II = this.rU();
          II && (this.colorsTexture = xW.PrepareEmptyColorsTexture(II))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(II) {
        this._colorsTexture = II, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(II) {
        this._width = II, this.setFloat("grlWidth", II)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(II) {
        this._useColors = II, this.setFloat("grlUseColors", xW.BooleanToNumber(II))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(II) {
        this._colorsSampling = II
      }
      get visibility() {
        return this._visibility
      }
      set visibility(II) {
        this._visibility = II, this.setFloat("grlVisibility", II)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(II) {
        this._useDash = II, this.setFloat("grlUseDash", xW.BooleanToNumber(II))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(II) {
        this._dashOffset = II, this.setFloat("grlDashOffset", II)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(II) {
        this._dashRatio = II, this.setFloat("grlDashRatio", II)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(II) {
        this._dashCount = II, this._dashArray = 1 / II, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(II) {
        this._sizeAttenuation = II, this.setFloat("grlSizeAttenuation", xW.BooleanToNumber(II))
      }
      get color() {
        return this._color
      }
      set color(II) {
        this.setColor(II)
      }
      setColor(II) {
        II = II ?? XW.DEFAULT_COLOR, this._color = II, this.setColor3("grlColor", II)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(II) {
        this._colorsDistributionType = II, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(II) {
        this._colorMode = II, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(II) {
        this._resolution = II, this.setVector2("grlResolution", II), this.setFloat("grlAspect", II.x / II.y)
      }
      serialize() {
        const II = super.serialize(),
          RI = {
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
        return this._colors && (RI.colors = this._colors), II.greasedLineMaterialOptions = RI, II
      }
      parse(II, RI, sI) {
        const WI = II.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), WI.color && (this.color = WI.color), WI.colorDistributionType && (this.colorsDistributionType = WI.colorDistributionType), WI.colorsSampling && (this.colorsSampling = WI.colorsSampling), WI.colorMode && (this.colorMode = WI.colorMode), WI.useColors && (this.useColors = WI.useColors), WI.visibility && (this.visibility = WI.visibility), WI.useDash && (this.useDash = WI.useDash), WI.dashCount && (this.dashCount = WI.dashCount), WI.dashRatio && (this.dashRatio = WI.dashRatio), WI.dashOffset && (this.dashOffset = WI.dashOffset), WI.width && (this.width = WI.width), WI.sizeAttenuation && (this.sizeAttenuation = WI.sizeAttenuation), WI.resolution && (this.resolution = WI.resolution), WI.colors ? this.colorsTexture = xW.CreateColorsTexture(`${this.name}-colors-texture`, WI.colors, this.colorsSampling, this.rU()) : this.colorsTexture = xW.PrepareEmptyColorsTexture(RI), this._cameraFacing = WI.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var nW, ZW, LW;
    jW.ForceGLSL = !1,
      function(II) {
        II[II.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", II[II.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(nW || (nW = {})),
      function(II) {
        II[II.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", II[II.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", II[II.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(ZW || (ZW = {})),
      function(II) {
        II[II.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", II[II.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", II[II.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", II[II.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", II[II.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(LW || (LW = {}));
    class CW extends pW.d {
      constructor(II, RI, sI) {
        super(II, RI, null, null, !1, !1), this.name = II, this._options = sI, this._lazy = !1, this._updatable = !1, this._engine = RI.iJ(), this._lazy = sI.lazy ?? !1, this._updatable = sI.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = sI.colorPointers ?? [], this._widths = sI.widths ?? new Array(sI.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(II) {
        let RI = 0;
        for (const WI of this._points) RI += WI.length;
        const sI = RI / 3 * 2 - this._widths.length;
        for (let WI = 0; WI < sI; WI++) this._widths.push(II)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.BJ && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(II, RI) {
        for (const sI of II) this._points.push(sI);
        this._lazy || this.setPoints(this._points, RI)
      }
      dispose(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(II, RI)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(II) {
        this._uvs = II instanceof Float32Array ? II : new Float32Array(II), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(II) {
        this.material instanceof jW && this.material.setDefine("GREASED_LINE_USE_OFFSETS", II?.length > 0), this._offsets = II, this._offsetsBuffer ? this._offsetsBuffer.update(II) : this._createOffsetsBuffer(II)
      }
      get widths() {
        return this._widths
      }
      set widths(II) {
        this._widths = II, this._lazy || this._widthsBuffer && this._widthsBuffer.update(II)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(II) {
        this._colorPointers = II, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(II)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof jW) return this.material;
        const II = this.material?.pluginManager?.getPlugin(HW.GREASED_LINE_MATERIAL_NAME);
        return II || void 0
      }
      get points() {
        const II = [];
        return KW.c.DeepCopy(this._points, II), II
      }
      setPoints(II, RI) {
        this._points = xW.ConvertPoints(II, RI?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), RI?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, RI)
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
      serialize(II) {
        super.serialize(II), II.type = this.getClassName(), II.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = new vW.e;
        return RI.positions = this._vertexPositions, RI.indices = this._indices, RI.uvs = this._uvs, II && (RI.normals = [], vW.e.ComputeNormals(this._vertexPositions, this._indices, RI.normals)), RI.applyToMesh(this, this._options.updatable), RI
      }
      _createOffsetsBuffer(II) {
        const RI = this._scene.iJ(),
          sI = new DI.c(RI, II, this._updatable, 3);
        this.setVerticesBuffer(sI.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = sI
      }
    }
    class FW {
      constructor(II, RI) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = II, this.wasAddedByNoopNode = RI
      }
      getIndicesAccessor(II, RI, sI, WI, QI) {
        return this._indicesAccessorMap.get(II)?.get(RI)?.get(sI)?.get(WI)?.get(QI)
      }
      setIndicesAccessor(II, RI, sI, WI, QI, TI) {
        let eI = this._indicesAccessorMap.get(II);
        eI || (eI = new Map, this._indicesAccessorMap.set(II, eI));
        let gI = eI.get(RI);
        gI || (gI = new Map, eI.set(RI, gI));
        let MI = gI.get(sI);
        MI || (MI = new Map, gI.set(sI, MI));
        let OI = MI.get(WI);
        OI || (OI = new Map, MI.set(WI, OI)), OI.set(QI, TI)
      }
      pushExportedNode(II) {
        this._exportedNodes.has(II) || this._exportedNodes.add(II)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(II) {
        return this._vertexBufferViewMap.get(II)
      }
      setVertexBufferView(II, RI) {
        this._vertexBufferViewMap.set(II, RI)
      }
      setRemappedBufferView(II, RI, sI) {
        this._remappedBufferView.set(II, new Map), this._remappedBufferView.get(II).set(RI, sI)
      }
      getRemappedBufferView(II, RI) {
        return this._remappedBufferView.get(II)?.get(RI)
      }
      getVertexAccessor(II, RI, sI) {
        return this._vertexAccessorMap.get(II)?.get(RI)?.get(sI)
      }
      setVertexAccessor(II, RI, sI, WI) {
        let QI = this._vertexAccessorMap.get(II);
        QI || (QI = new Map, this._vertexAccessorMap.set(II, QI));
        let TI = QI.get(RI);
        TI || (TI = new Map, QI.set(RI, TI)), TI.set(sI, WI)
      }
      hasVertexColorAlpha(II) {
        return this._vertexMapColorAlpha.get(II) || !1
      }
      setHasVertexColorAlpha(II, RI) {
        return this._vertexMapColorAlpha.set(II, RI)
      }
      getMesh(II) {
        return this._meshMap.get(II)
      }
      setMesh(II, RI) {
        this._meshMap.set(II, RI)
      }
      bindMorphDataToMesh(II, RI) {
        const sI = this._meshMorphTargetMap.get(II) || [];
        this._meshMorphTargetMap.set(II, sI), -1 === sI.indexOf(RI) && sI.push(RI)
      }
      getMorphTargetsFromMesh(II) {
        return this._meshMorphTargetMap.get(II)
      }
    }
    class iW {
      _ApplyExtension(II, RI, sI, WI) {
        if (sI >= RI.length) return Promise.resolve(II);
        const QI = WI(RI[sI], II);
        return QI ? QI.then((async II => II ? await this._ApplyExtension(II, RI, sI + 1, WI) : null)) : this._ApplyExtension(II, RI, sI + 1, WI)
      }
      _ApplyExtensions(II, RI) {
        const sI = [];
        for (const WI of iW._ExtensionNames) sI.push(this._extensions[WI]);
        return this._ApplyExtension(II, sI, 0, RI)
      }
      _extensionsPostExportNodeAsync(II, RI, sI, WI, QI) {
        return this._ApplyExtensions(RI, ((RI, TI) => RI.postExportNodeAsync && RI.postExportNodeAsync(II, TI, sI, WI, QI, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(II, RI, sI) {
        return this._ApplyExtensions(RI, ((RI, WI) => RI.postExportMaterialAsync && RI.postExportMaterialAsync(II, WI, sI)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        return await Promise.all(iW._ExtensionNames.map((async QI => {
          const TI = this._extensions[QI];
          if (TI.postExportMaterialAdditionalTexturesAsync) {
            const QI = await TI.postExportMaterialAdditionalTexturesAsync(II, RI, sI);
            WI.push(...QI)
          }
        }))), WI
      }
      _extensionsPostExportTextures(II, RI, sI) {
        for (const WI of iW._ExtensionNames) {
          const QI = this._extensions[WI];
          QI.postExportTexture && QI.postExportTexture(II, RI, sI)
        }
      }
      _extensionsPostExportMeshPrimitive(II) {
        for (const RI of iW._ExtensionNames) {
          const sI = this._extensions[RI];
          sI.postExportMeshPrimitive && sI.postExportMeshPrimitive(II, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const II of iW._ExtensionNames) {
          const RI = this._extensions[II];
          RI.preGenerateBinaryAsync && await RI.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(II) {
        for (const RI of iW._ExtensionNames) {
          const sI = this._extensions[RI];
          sI.enabled && II(sI)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((II => {
          var RI, sI, WI;
          II.wasUsed && ((RI = this._glTF).extensionsUsed || (RI.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(II.name) && this._glTF.extensionsUsed.push(II.name), II.required && ((sI = this._glTF).extensionsRequired || (sI.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(II.name) && this._glTF.extensionsRequired.push(II.name)), (WI = this._glTF).extensions || (WI.extensions = {}), II.onExporting && II.onExporting())
        }))
      }
      _loadExtensions() {
        for (const II of iW._ExtensionNames) {
          const RI = iW._ExtensionFactories[II](this);
          this._extensions[II] = RI
        }
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qI.e.LastCreatedScene,
          RI = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${JI.b.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Zs(this), this._extensions = {}, this._bufferManager = new QW, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !II) throw new Error("No scene available to export");
        this._babylonScene = II, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: II => II?.EY?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...RI
        }, this._loadExtensions()
      }
      dispose() {
        for (const II in this._extensions) {
          this._extensions[II].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        iW.UnregisterExtension(II) && QI.Tools.Warn(`Extension with the name ${II} already exists`), iW._ExtensionFactories[II] = RI;
        const WI = sI ?? 0;
        iW._ExtensionOrders[II] = WI;
        let TI = iW._ExtensionNames.length;
        for (let QI = 0; QI < iW._ExtensionNames.length; QI++) {
          const II = iW._ExtensionNames[QI];
          if (WI < iW._ExtensionOrders[II]) {
            TI = QI;
            break
          }
        }
        iW._ExtensionNames.splice(TI, 0, II)
      }
      static UnregisterExtension(II) {
        if (!iW._ExtensionFactories[II]) return !1;
        delete iW._ExtensionFactories[II], delete iW._ExtensionOrders[II];
        const RI = iW._ExtensionNames.indexOf(II);
        return -1 !== RI && iW._ExtensionNames.splice(RI, 1), !0
      }
      _generateJSON(II, RI, sI) {
        const WI = {
          byteLength: II
        };
        return WI.byteLength && (this._glTF.buffers = [WI]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.Uq = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (WI.uri = RI + ".bin"), sI ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(II) {
        const RI = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const sI = this._generateJSON(RI.byteLength, II, !0),
          WI = new Blob([RI], {
            type: "application/octet-stream"
          }),
          QI = II + ".gltf",
          TI = II + ".bin",
          eI = new OI;
        if (eI.files[QI] = sI, eI.files[TI] = WI, this._imageData)
          for (const gI in this._imageData) eI.files[gI] = this._imageData[gI];
        return eI
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(II) {
        const RI = II % 4;
        return 0 === RI ? RI : 4 - RI
      }
      async generateGLBAsync(II) {
        this._shouldUseGlb = !0;
        const RI = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const sI = this._generateJSON(RI.byteLength),
          WI = II + ".glb";
        let QI, TI = sI.length;
        if ("undefined" !== typeof TextEncoder) {
          QI = (new TextEncoder).encode(sI), TI = QI.length
        }
        const eI = this._getPadding(TI),
          gI = this._getPadding(RI.byteLength),
          MI = 28 + TI + eI + RI.byteLength + gI,
          lI = new sW(MI);
        if (lI.writeUInt32(1179937895), lI.writeUInt32(2), lI.writeUInt32(MI), lI.writeUInt32(TI + eI), lI.writeUInt32(1313821514), QI) lI.writeTypedArray(QI);
        else {
          const II = "_".charCodeAt(0);
          for (let RI = 0; RI < TI; ++RI) {
            const WI = sI.charCodeAt(RI);
            WI != sI.codePointAt(RI) ? lI.writeUInt8(II) : lI.writeUInt8(WI)
          }
        }
        for (let OI = 0; OI < eI; ++OI) lI.writeUInt8(32);
        lI.writeUInt32(RI.byteLength + gI), lI.writeUInt32(5130562), lI.writeTypedArray(RI);
        for (let OI = 0; OI < gI; ++OI) lI.writeUInt8(0);
        const AI = new OI;
        return AI.files[WI] = new Blob([lI.getOutputData()], {
          type: "application/octet-stream"
        }), AI
      }
      _setNodeTransformation(II, RI, sI) {
        if (RI.getPivotPoint().equalsWithEpsilon(Vs, Fs.c) || QI.Tools.Warn("Pivot points are not supported in the glTF serializer"), !RI.position.equalsWithEpsilon(Vs, Fs.c)) {
          const QI = WI.TmpVectors.VJ[0].VV(RI.position);
          sI && us(QI), II.translation = QI.AeI()
        }
        RI.KA.equalsWithEpsilon(Bs, Fs.c) || (II.scale = RI.KA.AeI());
        const TI = RI.rotationQuaternion?.clone() || WI.Quaternion.FromEulerAngles(RI.rotation.x, RI.rotation.y, RI.rotation.z);
        TI.equalsWithEpsilon(Ds, Fs.c) || (sI && Ns(TI), II.rotation = TI.normalize().AeI())
      }
      _setCameraTransformation(II, RI, sI) {
        const QI = WI.TmpVectors.VJ[0],
          TI = WI.TmpVectors.Quaternion[0],
          eI = RI.getWorldMatrix();
        if (RI.parent) {
          const II = RI.parent.getWorldMatrix().invertToRef(WI.TmpVectors.Matrix[0]);
          eI.multiplyToRef(II, WI.TmpVectors.Matrix[1]).decompose(void 0, TI, QI)
        } else eI.decompose(void 0, TI, QI);
        QI.equalsWithEpsilon(Vs, Fs.c) || (sI && us(QI), II.translation = QI.AeI()), sI && Ns(TI), this._babylonScene.useRightHandedSystem || as(TI), TI.equalsWithEpsilon(Ds, Fs.c) || (II.rotation = TI.AeI())
      }
      _listAvailableCameras() {
        for (const II of this._babylonScene.cameras) {
          const RI = {
            type: II.mode === TW.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (II.name && (RI.name = II.name), "perspective" === RI.type) RI.perspective = {
            aspectRatio: II.iJ().getAspectRatio(II),
            yfov: II.fovMode === TW.d.FOVMODE_VERTICAL_FIXED ? II.fov : II.fov * II.iJ().getAspectRatio(II),
            znear: II.minZ,
            zfar: II.maxZ
          };
          else if ("orthographic" === RI.type) {
            const sI = II.orthoLeft && II.orthoRight ? .5 * (II.orthoRight - II.orthoLeft) : .5 * II.iJ().getRenderWidth(),
              WI = II.orthoBottom && II.orthoTop ? .5 * (II.orthoTop - II.orthoBottom) : .5 * II.iJ().getRenderHeight();
            RI.orthographic = {
              xmag: sI,
              ymag: WI,
              znear: II.minZ,
              zfar: II.maxZ
            }
          }
          this._camerasMap.set(II, RI)
        }
      }
      _exportAndAssignCameras() {
        const II = Array.from(this._camerasMap.values());
        for (const RI of II) {
          const II = this._nodesCameraMap.get(RI);
          if (void 0 !== II) {
            this._cameras.push(RI);
            for (const RI of II) RI.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const II of this._babylonScene.skeletons) {
          if (II.bones.length <= 0) continue;
          const RI = {
            joints: []
          };
          this._skinMap.set(II, RI)
        }
      }
      _exportAndAssignSkeletons(II) {
        for (const sI of this._babylonScene.skeletons) {
          if (sI.bones.length <= 0) continue;
          const TI = this._skinMap.get(sI);
          if (void 0 == TI) continue;
          const eI = {};
          let gI = -1;
          for (let II = 0; II < sI.bones.length; ++II) {
            const RI = sI.bones[II],
              WI = RI.getIndex() ?? II; - 1 !== WI && (eI[WI] = RI, WI > gI && (gI = WI))
          }
          const MI = [];
          for (let sI = 0; sI <= gI; ++sI) {
            const gI = eI[sI],
              OI = gI.getTransformNode(),
              lI = OI ? this._nodeMap.get(OI) : void 0;
            if (void 0 === lI) {
              QI.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            TI.joints.push(lI);
            const AI = gI.getAbsoluteInverseBindMatrix().clone();
            II.has(OI) && (RI = AI, is.invertToRef(WI.TmpVectors.Matrix[0]).multiplyToRef(RI, RI).multiplyToRef(is, RI)), MI.push(AI)
          }
          const OI = this._nodesSkinMap.get(TI);
          if (TI.joints.length > 0 && void 0 !== OI) {
            const II = new Float32Array(16 * MI.length);
            MI.forEach(((RI, sI) => {
              II.set(RI.m, 16 * sI)
            }));
            const RI = this._bufferManager.createBufferView(II);
            this._accessors.push(this._bufferManager.createAccessor(RI, "MAT4", 5126, MI.length)), TI.inverseBindMatrices = this._accessors.length - 1, this._skins.push(TI);
            const sI = this._skins.length - 1;
            for (const WI of OI) WI.skin = sI
          }
        }
        var RI
      }
      async _exportSceneAsync() {
        const II = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const RI = this._options.metadataSelector(this._babylonScene.metadata);
          RI && (II.extras = RI)
        }
        const RI = new Array,
          sI = new Array,
          WI = new Array,
          QI = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let TI;
        if (QI && !this._options.includeCoordinateSystemConversionNodes)
          for (const OI of this._babylonScene.animationGroups)
            for (const II of OI.targetedAnimations) {
              const RI = II.target;
              RI instanceof AI.c && !RI.parent && (TI ?? (TI = new Set)).add(RI)
            }
        for (const OI of this._babylonScene.rootNodes) {
          const II = OI.animations,
            eI = !!II && II.length > 0 || TI?.has(OI);
          QI && !this._options.includeCoordinateSystemConversionNodes && ms(OI, this._babylonScene.useRightHandedSystem) && !eI ? WI.push(...OI.getChildren()) : this._babylonScene.useRightHandedSystem ? RI.push(OI) : sI.push(OI)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const eI = new FW(!0, !1);
        II.nodes.push(...await this._exportNodesAsync(sI, eI));
        const gI = new FW(!1, !1);
        II.nodes.push(...await this._exportNodesAsync(RI, gI));
        const MI = new FW(!1, !0);
        II.nodes.push(...await this._exportNodesAsync(WI, MI)), II.nodes.length && this._scenes.push(II), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(eI.getNodesSet()), this._babylonScene.animationGroups.length && zW._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, eI.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(II) {
        return this._nodeMap.get(II)
      }
      _getAnimationIndex(II) {
        return this._animationGroupMap.get(II)
      }
      _getCameraIndex(II) {
        const RI = this._camerasMap.get(II);
        if (!RI) return;
        const sI = this._cameras.indexOf(RI);
        return sI >= 0 ? sI : void 0
      }
      _getMaterialIndex(II) {
        return this._materialMap.get(II)
      }
      _getRootIndex(II, RI) {
        switch (II) {
          case "nodes":
            return this._getNodeIndex(RI);
          case "animations":
            return this._getAnimationIndex(RI);
          case "cameras":
            return this._getCameraIndex(RI);
          case "materials":
            return this._getMaterialIndex(RI);
          case "meshes": {
            const II = this._getNodeIndex(RI);
            return void 0 === II ? void 0 : this._nodes[II]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(RI)?.index;
          case "images": {
            const II = this._materialExporter.getTextureInfo(RI)?.index;
            if (void 0 === II) return;
            const sI = this._textures[II];
            for (const RI of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const II = sI?.extensions?.[RI]?.source;
              if ("number" === typeof II) return II
            }
            return sI?.source
          }
          case "samplers": {
            const II = this._materialExporter.getTextureInfo(RI)?.index;
            return void 0 === II ? void 0 : this._textures[II]?.sampler
          }
          case "skins": {
            const II = this._skinMap.get(RI),
              sI = II ? this._skins.indexOf(II) : -1;
            return sI >= 0 ? sI : void 0
          }
          case "scenes":
            return RI === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(II, RI, sI) {
        const WI = this._nodes[II];
        if (!WI) throw new Error(`Cannot write ${RI}: glTF node ${II} does not exist.`);
        WI.extensions || (WI.extensions = {}), WI.extensions[RI] = sI
      }
      _shouldExportNode(II) {
        let RI = this._shouldExportNodeMap.get(II);
        return void 0 === RI && (RI = this._options.shouldExportNode(II), this._shouldExportNodeMap.set(II, RI)), RI
      }
      async _exportNodesAsync(II, RI) {
        const sI = new Array;
        this._exportBuffers(II, RI);
        for (const WI of II) await this._exportNodeAsync(WI, sI, RI);
        return sI
      }
      _collectBuffers(II, RI, sI, WI, QI) {
        if (this._shouldExportNode(II) && II instanceof cI.e && II.geometry) {
          const TI = II.geometry.getVertexBuffers();
          if (TI)
            for (const WI in TI) {
              if (!Us(WI)) continue;
              const eI = TI[WI];
              QI.setHasVertexColorAlpha(eI, II.hasVertexAlpha);
              const gI = eI._buffer,
                MI = RI.get(gI) || [];
              RI.set(gI, MI), -1 === MI.indexOf(eI) && MI.push(eI);
              const OI = sI.get(eI) || [];
              sI.set(eI, OI), -1 === OI.indexOf(II) && OI.push(II)
            }
          const eI = II.morphTargetManager;
          if (eI)
            for (let RI = 0; RI < eI.numTargets; RI++) {
              const sI = eI.getTarget(RI),
                QI = WI.get(sI) || [];
              WI.set(sI, QI), -1 === QI.indexOf(II) && QI.push(II)
            }
        }
        for (const TI of II.getChildren()) this._collectBuffers(TI, RI, sI, WI, QI)
      }
      _exportBuffers(II, RI) {
        const sI = new Map,
          WI = new Map,
          QI = new Map;
        for (const gI of II) this._collectBuffers(gI, sI, WI, QI, RI);
        const TI = Array.from(sI.keys());
        for (const gI of TI) {
          const II = gI.getData();
          if (!II) throw new Error("Buffer data is not available");
          const QI = sI.get(gI);
          if (!QI) continue;
          const TI = QI[0].byteStride;
          if (QI.some((II => II.byteStride !== TI))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const eI = ys(II).slice();
          for (const RI of QI) {
            const II = WI.get(RI),
              {
                byteOffset: sI,
                byteStride: QI,
                componentCount: TI,
                type: gI,
                count: MI,
                normalized: OI,
                kind: AI
              } = fs(RI, II);
            switch (AI) {
              case lI.g.NormalKind:
              case lI.g.TangentKind:
                (0, Ls.g)(eI, sI, QI, TI, gI, MI, OI, (II => {
                  const RI = Math.sqrt(II[0] * II[0] + II[1] * II[1] + II[2] * II[2]);
                  if (RI > 0) {
                    const sI = 1 / RI;
                    II[0] *= sI, II[1] *= sI, II[2] *= sI
                  }
                }));
                break;
              case lI.g.ColorKind: {
                const RI = II.filter((II => II.material instanceof gW.StandardMaterial || null == II.material)).length;
                if (0 == RI) break;
                if (RI != II.length) {
                  rI.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                gI == lI.g.UNSIGNED_BYTE && rI.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const WI = new XI.Color3,
                  AI = new XI.e,
                  cI = this._babylonScene.iJ().useExactSrgbConversions;
                (0, Ls.g)(eI, sI, QI, TI, gI, MI, OI, (II => {
                  3 === II.length ? (WI.eA(II, 0), WI.toLinearSpaceToRef(WI, cI), WI.toArray(II, 0)) : (AI.eA(II, 0), AI.toLinearSpaceToRef(AI, cI), AI.toArray(II, 0))
                }))
              }
            }
          }
          if (RI.convertToRightHanded) {
            for (const II of QI) {
              const RI = WI.get(II),
                {
                  byteOffset: sI,
                  byteStride: QI,
                  componentCount: TI,
                  type: gI,
                  count: MI,
                  normalized: OI,
                  kind: AI
                } = fs(II, RI);
              switch (AI) {
                case lI.g.PositionKind:
                case lI.g.NormalKind:
                case lI.g.TangentKind:
                  (0, Ls.g)(eI, sI, QI, TI, gI, MI, OI, (II => {
                    II[0] = -II[0]
                  }))
              }
            }
            RI.convertedToRightHandedBuffers.set(gI, eI)
          }
          const MI = this._bufferManager.createBufferView(eI, TI);
          RI.setVertexBufferView(gI, MI);
          const OI = new Map;
          for (const RI of QI) {
            const II = WI.get(RI),
              {
                kind: sI,
                totalVertices: QI
              } = fs(RI, II);
            switch (sI) {
              case lI.g.MatricesIndicesKind:
              case lI.g.MatricesIndicesExtraKind:
                if (RI.type == lI.g.FLOAT) {
                  const II = RI.getFloatData(QI);
                  null !== II && OI.set(RI, II)
                }
            }
          }
          0 !== OI.size && rI.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const AI = Array.from(OI.keys());
          for (const sI of AI) {
            const II = OI.get(sI);
            if (!II) continue;
            const WI = II.some((II => II >= 256)),
              QI = new(WI ? Uint16Array : Uint8Array)(II.length);
            for (let RI = 0; RI < II.length; RI++) QI[RI] = II[RI];
            const TI = this._bufferManager.createBufferView(QI, 4 * (WI ? 2 : 1));
            RI.setRemappedBufferView(gI, sI, TI)
          }
        }
        const eI = Array.from(QI.keys());
        for (const gI of eI) {
          const II = QI.get(gI);
          if (!II) continue;
          const sI = JW(gI, II[0], this._bufferManager, this._bufferViews, this._accessors, RI.convertToRightHanded);
          for (const WI of II) RI.bindMorphDataToMesh(WI, sI)
        }
      }
      async _exportNodeAsync(II, RI, sI) {
        let WI = this._nodeMap.get(II);
        if (void 0 !== WI) return void(RI.includes(WI) || RI.push(WI));
        const QI = await this._createNodeAsync(II, sI);
        if (QI) {
          WI = this._nodes.length, this._nodes.push(QI), this._nodeMap.set(II, WI), sI.pushExportedNode(II), RI.push(WI);
          const TI = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            eI = [];
          this._babylonScene.animationGroups.length || (zW._CreateMorphTargetAnimationFromMorphTargetAnimations(II, TI, eI, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, sI.convertToRightHanded, this._options.shouldExportAnimation), II.animations.length && zW._CreateNodeAnimationFromNodeAnimations(II, TI, eI, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, sI.convertToRightHanded, this._options.shouldExportAnimation)), TI.channels.length && TI.samplers.length && this._animations.push(TI), eI.forEach((II => {
            II.channels.length && II.samplers.length && this._animations.push(II)
          }))
        }
        const TI = QI ? [] : RI;
        for (const eI of II.getChildren()) await this._exportNodeAsync(eI, TI, sI);
        QI && TI.length && (QI.children = TI)
      }
      async _createNodeAsync(II, RI) {
        if (!this._shouldExportNode(II)) return null;
        const sI = {};
        if (II.name && (sI.name = II.name), II.metadata) {
          const RI = this._options.metadataSelector(II.metadata);
          RI && (sI.extras = RI)
        }
        if (II instanceof AI.c && (this._setNodeTransformation(sI, II, RI.convertToRightHanded), II instanceof cI.e)) {
          const WI = II instanceof zI.e ? II.FOI : II;
          if (WI.HZ && WI.HZ.length > 0 && (sI.mesh = await this._exportMeshAsync(WI, RI)), II.skeleton) {
            const RI = this._skinMap.get(II.skeleton);
            void 0 !== RI && (void 0 === this._nodesSkinMap.get(RI) && this._nodesSkinMap.set(RI, []), this._nodesSkinMap.get(RI)?.push(sI))
          }
        }
        if (II instanceof Cs.c) {
          const WI = this._camerasMap.get(II);
          if (WI) {
            void 0 === this._nodesCameraMap.get(WI) && this._nodesCameraMap.set(WI, []), this._setCameraTransformation(sI, II, RI.convertToRightHanded);
            const QI = II.parent;
            if (null !== QI && Ps(II, QI)) {
              const II = this._nodeMap.get(QI);
              if (void 0 !== II) {
                const RI = this._nodes[II];
                return os(sI, RI), this._nodesCameraMap.get(WI)?.push(RI), null
              }
            }
            this._nodesCameraMap.get(WI)?.push(sI)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", sI, II, this._nodeMap, RI.convertToRightHanded) ? sI : (rI.c.Warn(`Not exporting node ${II.name}`), null)
      }
      _exportIndices(II, RI, sI, WI, QI, eI, gI, MI, OI) {
        let lI = null;
        OI.mode = function(II) {
          switch (II) {
            case TI.d.TriangleFillMode:
              return 4;
            case TI.d.TriangleStripDrawMode:
              return 5;
            case TI.d.TriangleFanDrawMode:
              return 6;
            case TI.d.PointListDrawMode:
            case TI.d.PointFillMode:
              return 0;
            case TI.d.LineLoopDrawMode:
              return 2;
            case TI.d.LineListDrawMode:
              return 1;
            case TI.d.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${II}`)
        }(eI);
        const AI = gI !== TI.d.CounterClockWiseSideOrientation && function(II) {
          switch (II) {
            case TI.d.TriangleFillMode:
            case TI.d.TriangleStripDrawMode:
            case TI.d.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(eI);
        if (AI) {
          if (eI === TI.d.TriangleStripDrawMode || eI === TI.d.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const gI = RI ? new Uint32Array(WI) : new Uint16Array(WI);
          if (II)
            for (let RI = 0; RI + 2 < WI; RI += 3) gI[RI] = II[sI + RI] + QI, gI[RI + 1] = II[sI + RI + 2] + QI, gI[RI + 2] = II[sI + RI + 1] + QI;
          else
            for (let II = 0; II + 2 < WI; II += 3) gI[II] = II, gI[II + 1] = II + 2, gI[II + 2] = II + 1;
          lI = gI
        } else if (II && 0 !== QI) {
          const TI = RI ? new Uint32Array(WI) : new Uint16Array(WI);
          for (let RI = 0; RI < WI; RI++) TI[RI] = II[sI + RI] + QI;
          lI = TI
        } else II && (lI = function(II, RI, sI, WI) {
          let QI = II;
          return 0 === RI && sI === II.length || (QI = Array.isArray(II) ? II.slice(RI, RI + sI) : II.subarray(RI, RI + sI)), QI instanceof Int32Array ? new Uint32Array(QI.buffer, QI.byteOffset, QI.length) : Array.isArray(QI) ? WI ? new Uint32Array(QI) : new Uint16Array(QI) : QI
        }(II, sI, WI, RI));
        if (lI) {
          let TI = MI.getIndicesAccessor(II, sI, WI, QI, AI);
          if (void 0 === TI) {
            const eI = this._bufferManager.createBufferView(lI),
              gI = RI ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(eI, "SCALAR", gI, WI, 0)), TI = this._accessors.length - 1, MI.setIndicesAccessor(II, sI, WI, QI, AI, TI)
          }
          OI.indices = TI
        }
      }
      _exportVertexBuffer(II, RI, sI, WI, QI, TI) {
        const eI = II.getKind();
        if (!Us(eI)) return;
        if (eI.startsWith("uv") && !this._options.exportUnusedUVs && (!RI || !this._materialNeedsUVsSet.has(RI))) return;
        let gI = QI.getVertexAccessor(II, sI, WI);
        if (void 0 === gI) {
          const RI = QI.convertedToRightHandedBuffers.get(II._buffer) || II._buffer.getData(),
            TI = eI === lI.g.PositionKind ? function(II, RI, sI, WI) {
              const {
                byteOffset: QI,
                byteStride: TI,
                type: eI,
                normalized: gI
              } = RI, MI = RI.getSize(), OI = new Array(MI).fill(1 / 0), lI = new Array(MI).fill(-1 / 0);
              return (0, Ls.g)(II, QI + sI * TI, TI, MI, eI, WI * MI, gI, (II => {
                for (let RI = 0; RI < MI; RI++) OI[RI] = Math.min(OI[RI], II[RI]), lI[RI] = Math.max(lI[RI], II[RI])
              })), {
                min: OI,
                max: lI
              }
            }(RI, II, sI, WI) : void 0,
            MI = (eI === lI.g.MatricesIndicesKind || eI === lI.g.MatricesIndicesExtraKind) && II.type === lI.g.FLOAT,
            OI = MI ? lI.g.UNSIGNED_BYTE : II.type,
            AI = MI ? void 0 : II.normalized,
            cI = MI ? QI.getRemappedBufferView(II._buffer, II) : QI.getVertexBufferView(II._buffer),
            zI = II.byteOffset + sI * II.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(cI, function(II, RI) {
            if (II == lI.g.ColorKind) return RI ? "VEC4" : "VEC3";
            switch (II) {
              case lI.g.PositionKind:
              case lI.g.NormalKind:
                return "VEC3";
              case lI.g.TangentKind:
              case lI.g.MatricesIndicesKind:
              case lI.g.MatricesIndicesExtraKind:
              case lI.g.MatricesWeightsKind:
              case lI.g.MatricesWeightsExtraKind:
                return "VEC4";
              case lI.g.UVKind:
              case lI.g.UV2Kind:
              case lI.g.UV3Kind:
              case lI.g.UV4Kind:
              case lI.g.UV5Kind:
              case lI.g.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${II}`)
          }(eI, QI.hasVertexColorAlpha(II)), OI, WI, zI, TI, AI)), gI = this._accessors.length - 1, QI.setVertexAccessor(II, sI, WI, gI)
        }
        TI.attributes[function(II) {
          switch (II) {
            case lI.g.PositionKind:
              return "POSITION";
            case lI.g.NormalKind:
              return "NORMAL";
            case lI.g.TangentKind:
              return "TANGENT";
            case lI.g.ColorKind:
              return "COLOR_0";
            case lI.g.UVKind:
              return "TEXCOORD_0";
            case lI.g.UV2Kind:
              return "TEXCOORD_1";
            case lI.g.UV3Kind:
              return "TEXCOORD_2";
            case lI.g.UV4Kind:
              return "TEXCOORD_3";
            case lI.g.UV5Kind:
              return "TEXCOORD_4";
            case lI.g.UV6Kind:
              return "TEXCOORD_5";
            case lI.g.MatricesIndicesKind:
              return "JOINTS_0";
            case lI.g.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case lI.g.MatricesWeightsKind:
              return "WEIGHTS_0";
            case lI.g.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${II}`)
        }(eI)] = gI
      }
      async _exportMaterialAsync(II, RI, sI, WI) {
        let QI = this._materialMap.get(II);
        if (void 0 === QI) {
          const WI = RI && Object.keys(RI).some((II => II.startsWith("uv")));
          if ((II = II instanceof eW.b ? II.tsI[sI.materialIndex] : II) instanceof SR) QI = await this._materialExporter.exportPBRMaterialAsync(II, WI);
          else if (II instanceof gW.StandardMaterial) QI = await this._materialExporter.exportStandardMaterialAsync(II, WI);
          else {
            if (!(II instanceof yR)) return void rI.c.Warn(`Unsupported material '${II.name}' with type ${II.getClassName()}`);
            QI = await this._materialExporter.exportOpenPBRMaterialAsync(II, WI)
          }
          this._materialMap.set(II, QI)
        }
        WI.material = QI
      }
      async _exportMeshAsync(II, RI) {
        let sI = RI.getMesh(II);
        if (void 0 !== sI) return sI;
        const WI = {
          primitives: []
        };
        sI = this._meshes.length, this._meshes.push(WI), RI.setMesh(II, sI);
        const QI = II.isUnIndexed ? null : II.ceI(),
          eI = II.geometry?.getVertexBuffers(),
          gI = RI.getMorphTargetsFromMesh(II),
          MI = II instanceof qW.d,
          OI = II instanceof CW,
          lI = II.HZ;
        if (eI && lI && lI.length > 0)
          for (const AI of lI) {
            const sI = {
                attributes: {}
              },
              lI = AI.tJ() || this._babylonScene.defaultMaterial;
            if (OI) {
              const RI = {
                  name: lI.name
                },
                WI = II,
                QI = XI.Color3.White(),
                TI = WI.material?.alpha ?? 1,
                eI = WI.greasedLineMaterial?.color ?? QI;
              (!eI.equalsWithEpsilon(QI, Fs.c) || TI < 1) && (RI.pbrMetallicRoughness = {
                baseColorFactor: [...eI.AeI(), TI]
              }), this._materials.push(RI), sI.material = this._materials.length - 1
            } else if (MI) {
              const RI = {
                  name: lI.name
                },
                WI = II;
              (!WI.color.equalsWithEpsilon(XI.Color3.White(), Fs.c) || WI.alpha < 1) && (RI.pbrMetallicRoughness = {
                baseColorFactor: [...WI.color.AeI(), WI.alpha]
              }), this._materials.push(RI), sI.material = this._materials.length - 1
            } else await this._exportMaterialAsync(lI, eI, AI, sI);
            const cI = MI || OI ? TI.d.LineListDrawMode : II.overrideRenderingFillMode ?? lI.fillMode;
            let zI = lI._getEffectiveOrientation(II);
            RI.wasAddedByNoopNode && !II.rU().useRightHandedSystem && (zI = zI === TI.d.ClockWiseSideOrientation ? TI.d.CounterClockWiseSideOrientation : TI.d.ClockWiseSideOrientation), this._exportIndices(QI, QI ? (0, Ls.b)(QI, AI.indexCount, AI.indexStart, AI.verticesStart) : AI.verticesCount > 65535, QI ? AI.indexStart : AI.verticesStart, QI ? AI.indexCount : AI.verticesCount, -AI.verticesStart, cI, zI, RI, sI);
            for (const II of Object.values(eI)) this._exportVertexBuffer(II, lI, AI.verticesStart, AI.verticesCount, RI, sI);
            if (gI) {
              sI.targets = [];
              for (const II of gI) sI.targets.push(II.attributes)
            }
            WI.primitives.push(sI), this._extensionsPostExportMeshPrimitive(sI)
          }
        if (gI) {
          WI.weights = [], WI.extras || (WI.extras = {}), WI.extras.targetNames = [];
          for (const II of gI) WI.weights.push(II.influence), WI.extras.targetNames.push(II.name)
        }
        return sI
      }
    }
    iW._ExtensionNames = new Array, iW._ExtensionFactories = {}, iW._ExtensionOrders = {};
    class mW {
      static async GLTFAsync(II, RI, sI) {
        sI && sI.exportWithoutWaitingForScene || await II.whenReadyAsync();
        const WI = new iW(II, sI),
          QI = await WI.generateGLTFAsync(RI.replace(/\.[^/.]+$/, ""));
        return WI.dispose(), QI
      }
      static async GLBAsync(II, RI, sI) {
        sI && sI.exportWithoutWaitingForScene || await II.whenReadyAsync();
        const WI = new iW(II, sI),
          QI = await WI.generateGLBAsync(RI.replace(/\.[^/.]+$/, ""));
        return WI.dispose(), QI
      }
    }
    const VW = "EXT_mesh_gpu_instancing";

    function DW(II, RI) {
      const sI = new Float32Array(3 * RI);
      for (let WI = 0; WI < RI; WI++) sI[3 * WI + 0] = II[4 * WI + 0], sI[3 * WI + 1] = II[4 * WI + 1], sI[3 * WI + 2] = II[4 * WI + 2];
      return sI
    }
    class BW {
      constructor(II) {
        this.name = VW, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(II, RI, sI, WI, QI, TI) {
        return await new Promise((II => {
          if (RI && sI instanceof pW.d && sI.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const II = VI.n.Zero(),
              WI = VI.d.Identity(),
              eI = VI.n.One(),
              gI = sI.thinInstanceGetWorldMatrices(),
              MI = VI.i.VJ[2],
              OI = VI.i.Quaternion[1],
              lI = VI.i.VJ[3];
            let AI = !1,
              cI = !1,
              zI = !1;
            const JI = new Float32Array(3 * sI.SsI),
              qI = new Float32Array(4 * sI.SsI),
              XI = new Float32Array(3 * sI.SsI);
            let wI = 0;
            for (const RI of gI) RI.decompose(lI, OI, MI), QI && (us(MI), Ns(OI)), JI.set(MI.AeI(), 3 * wI), qI.set(OI.normalize().AeI(), 4 * wI), XI.set(lI.AeI(), 3 * wI), AI = AI || !MI.equalsWithEpsilon(II), cI = cI || !OI.equalsWithEpsilon(WI), zI = zI || !lI.equalsWithEpsilon(eI), wI++;
            const EI = {
              attributes: {}
            };
            AI && (EI.attributes.TRANSLATION = this._buildAccessor(JI, "VEC3", sI.SsI, TI)), cI && (EI.attributes.ROTATION = this._buildAccessor(qI, "VEC4", sI.SsI, TI)), zI && (EI.attributes.SCALE = this._buildAccessor(XI, "VEC3", sI.SsI, TI));
            let kI = sI._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (kI) {
              const II = sI.SsI,
                RI = "VEC3";
              sI.hasVertexAlpha && kI.length === 4 * II ? (this._instanceColorWarned || (rI.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), kI = DW(kI, II)) : kI.length === 4 * II && (kI = DW(kI, II)), kI.length === 3 * II && (EI.attributes._COLOR_0 = this._buildAccessor(kI, RI, II, TI))
            }
            RI.extensions = RI.extensions || {}, RI.extensions[VW] = EI
          }
          II(RI)
        }))
      }
      _buildAccessor(II, RI, sI, WI) {
        const QI = WI.createBufferView(II),
          TI = WI.createAccessor(QI, RI, 5126, sI);
        return this._exporter._accessors.push(TI), this._exporter._accessors.length - 1
      }
    }
    let tW = !1;

    function fW() {
      tW || (tW = !0, iW.RegisterExtension(VW, (II => new BW(II))))
    }
    sI(44127);
    fW();
    var YW = sI(56735);

    function UW(II, RI, sI, WI) {
      const QI = II;
      let TI = null,
        eI = null,
        gI = null,
        MI = null;
      const OI = {},
        lI = RI.find((II => "POSITION" === II.dracoName));
      if (!lI) throw new Error("Draco: Missing position attribute for encoding.");
      if (!sI) {
        const II = lI.data.length / lI.size;
        sI = new(II > 65535 ? Uint32Array : Uint16Array)(II);
        for (let RI = 0; RI < II; RI++) sI[RI] = RI
      }
      try {
        TI = new QI.Encoder, eI = new QI.MeshBuilder, gI = new QI.Mesh, eI.AddFacesToMesh(gI, sI.length / 3, sI);
        const II = new Map([
          [Float32Array, (II, RI, sI, WI, QI, TI) => II.AddFloatAttribute(RI, sI, WI, QI, TI)],
          [Uint32Array, (II, RI, sI, WI, QI, TI) => II.AddUInt32Attribute(RI, sI, WI, QI, TI)],
          [Uint16Array, (II, RI, sI, WI, QI, TI) => II.AddUInt16Attribute(RI, sI, WI, QI, TI)],
          [Uint8Array, (II, RI, sI, WI, QI, TI) => II.AddUInt8Attribute(RI, sI, WI, QI, TI)],
          [Int32Array, (II, RI, sI, WI, QI, TI) => II.AddInt32Attribute(RI, sI, WI, QI, TI)],
          [Int16Array, (II, RI, sI, WI, QI, TI) => II.AddInt16Attribute(RI, sI, WI, QI, TI)],
          [Int8Array, (II, RI, sI, WI, QI, TI) => II.AddInt8Attribute(RI, sI, WI, QI, TI)]
        ]);
        for (const sI of RI) {
          sI.data instanceof Uint8ClampedArray && (sI.data = new Uint8Array(sI.data));
          const RI = II.get(sI.data.constructor),
            MI = sI.data.length / sI.size;
          OI[sI.kind] = RI(eI, gI, QI[sI.dracoName], MI, sI.size, sI.data), WI.quantizationBits && WI.quantizationBits[sI.dracoName] && TI.SetAttributeQuantization(QI[sI.dracoName], WI.quantizationBits[sI.dracoName])
        }
        WI.method && TI.SetEncodingMethod(QI[WI.method]), void 0 !== WI.encodeSpeed && void 0 !== WI.decodeSpeed && TI.SetSpeedOptions(WI.encodeSpeed, WI.decodeSpeed), MI = new QI.DracoInt8Array;
        const lI = TI.EncodeMeshToDracoBuffer(gI, MI);
        if (lI <= 0) throw new Error("Draco: Failed to encode.");
        const AI = new Int8Array(lI);
        for (let RI = 0; RI < lI; RI++) AI[RI] = MI.GetValue(RI);
        return {
          data: AI,
          attributeIds: OI
        }
      } finally {
        gI && QI.destroy(gI), eI && QI.destroy(eI), TI && QI.destroy(TI), MI && QI.destroy(MI)
      }
    }

    function GW() {
      let II;
      onmessage = RI => {
        const sI = RI.data;
        switch (sI.id) {
          case "init": {
            sI.url && importScripts(sI.url);
            const RI = sI.wasmBinary ? {
              wasmBinary: sI.wasmBinary
            } : {};
            II = DracoEncoderModule(RI), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!II) throw new Error("Draco: Encoder module is not available.");
            II.then((II => {
              const RI = UW(II, sI.attributes, sI.indices, sI.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: RI
              }, RI ? [RI.data.buffer] : void 0)
            })).catch((II => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: II.message
              })
            }))
        }
      }
    }
    class uW {
      constructor(II) {
        if (II.workerPool) return void(this._workerPoolPromise = Promise.resolve(II.workerPool));
        const RI = II.wasmBinary,
          sI = II.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          WI = sI && "function" === typeof Worker && "function" === typeof URL,
          QI = WI || !II.jsModule,
          TI = II.wasmUrl && II.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: QI ? pR.j.GetBabylonScriptURL(II.wasmUrl, !0) : "",
            wasmBinaryPromise: RI ? Promise.resolve(RI) : pR.j.LoadFileAsync(pR.j.GetBabylonScriptURL(II.wasmBinaryUrl, !0))
          } : {
            url: QI ? pR.j.GetBabylonScriptURL(II.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        WI ? this._workerPoolPromise = TI.wasmBinaryPromise.then((II => {
          const RI = this._getWorkerContent(),
            WI = URL.createObjectURL(new Blob([RI], {
              type: "application/javascript"
            }));
          return new YW.c(sI, (() => async function(II, RI, sI) {
            return await new Promise(((WI, QI) => {
              const TI = RI => {
                  II.removeEventListener("error", TI), II.removeEventListener("message", eI), QI(RI)
                },
                eI = RI => {
                  "initDone" === RI.data.id && (II.removeEventListener("error", TI), II.removeEventListener("message", eI), WI(II))
                };
              if (II.addEventListener("error", TI), II.addEventListener("message", eI), RI) {
                const WI = RI.slice(0);
                II.postMessage({
                  id: "init",
                  url: sI,
                  wasmBinary: WI
                }, [WI])
              } else II.postMessage({
                id: "init",
                url: sI
              })
            }))
          }(new Worker(WI), II, TI.url)))
        })) : this._modulePromise = TI.wasmBinaryPromise.then((async RI => {
          if (!this._isModuleAvailable() && !II.jsModule) {
            if (!TI.url) throw new Error("Draco codec module is not available");
            await pR.j.LoadBabylonScriptAsync(TI.url)
          }
          return await this._createModuleAsync(RI, II.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((II => {
          II.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function NW() {
      const II = II => !!II && "object" === typeof II;
      for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
      return sI.reduce(((RI, sI) => {
        const WI = Object.keys(sI);
        for (const QI of WI) {
          const WI = RI[QI],
            TI = sI[QI];
          Array.isArray(WI) && Array.isArray(TI) ? RI[QI] = WI.concat(TI) : II(WI) && II(TI) ? RI[QI] = NW(WI, TI) : RI[QI] = TI
        }
        return RI
      }), {})
    }

    function aW(II) {
      return II === DI.i.PositionKind ? "POSITION" : II === DI.i.NormalKind ? "NORMAL" : II === DI.i.ColorKind ? "COLOR" : II.startsWith(DI.i.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const oW = {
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
    class PW extends uW {
      static get DefaultAvailable() {
        return !!((II = PW.DefaultConfiguration).wasmUrl && (II.wasmBinary || II.wasmBinaryUrl) && "object" === typeof WebAssembly || II.fallbackUrl);
        var II
      }
      static get Default() {
        return PW._Default ?? (PW._Default = new PW), PW._Default
      }
      static ResetDefault(II) {
        PW._Default && (II || PW._Default.dispose(), PW._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(II, RI) {
        return {
          module: await (RI || DracoEncoderModule)({
            wasmBinary: II
          })
        }
      }
      _getWorkerContent() {
        return `${UW}(${GW})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.DefaultConfiguration)
      }
      async _encodeAsync(II, RI, sI) {
        const WI = sI ? NW(oW, sI) : oW;
        if (this._workerPoolPromise) {
          const sI = await this._workerPoolPromise;
          return await new Promise(((QI, TI) => {
            sI.push(((sI, eI) => {
              const gI = II => {
                  sI.removeEventListener("error", gI), sI.removeEventListener("message", MI), TI(II), eI()
                },
                MI = II => {
                  "encodeMeshSuccess" === II.data.id ? (sI.removeEventListener("error", gI), sI.removeEventListener("message", MI), QI(II.data.encodedMeshData), eI()) : "encodeMeshError" === II.data.id && (sI.removeEventListener("error", gI), sI.removeEventListener("message", MI), TI(new Error(II.data.errorMessage)), eI())
                };
              sI.addEventListener("error", gI), sI.addEventListener("message", MI);
              const OI = [];
              for (const RI of II) OI.push(RI.data.buffer);
              RI && OI.push(RI.buffer), sI.postMessage({
                id: "encodeMesh",
                attributes: II,
                indices: RI,
                options: WI
              }, OI)
            }))
          }))
        }
        if (this._modulePromise) {
          return UW((await this._modulePromise).module, II, RI, WI)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(II, RI) {
        if (0 == II.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        II instanceof pW.d && II.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === RI?.method && (rI.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), RI.method = "MESH_SEQUENTIAL_ENCODING");
        const sI = function(II) {
            let RI = II.ceI(void 0, !0);
            return !RI || RI instanceof Uint32Array || RI instanceof Uint16Array || (RI = ((0, Ls.b)(RI, RI.length) ? Uint32Array : Uint16Array).from(RI)), RI
          }(II),
          WI = function(II, RI) {
            const sI = [];
            for (const WI of II.getVerticesDataKinds()) {
              if (RI?.includes(WI)) {
                if (WI === DI.i.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const QI = II.getVertexBuffer(WI),
                TI = QI.getSize(),
                eI = (0, Ls.p)(QI.getData(), TI, QI.type, QI.byteOffset, QI.byteStride, II.getTotalVertices(), !0);
              sI.push({
                kind: WI,
                dracoName: aW(WI),
                size: TI,
                data: eI
              })
            }
            return sI
          }(II, RI?.excludedAttributes);
        return await this._encodeAsync(WI, sI, RI)
      }
    }
    PW.DefaultConfiguration = {
      wasmUrl: `${pR.j._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${pR.j._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${pR.j._DefaultCdnUrl}/draco_encoder.js`
    }, PW._Default = null;
    const yW = "KHR_draco_mesh_compression";
    class hW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(II) {
        this.name = yW, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === II.options.meshCompressionMethod && PW.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(II, RI, sI) {
        if (!this.enabled) return;
        if (4 !== II.mode && 5 !== II.mode) return void rI.c.Warn("Cannot compress primitive with mode " + II.mode + ".");
        const WI = [],
          QI = [];
        let TI = null;
        if (void 0 !== II.indices) {
          const eI = sI[II.indices],
            gI = RI.getBufferView(eI);
          TI = RI.getData(gI).slice(), WI.push(gI), QI.push(eI)
        }
        const eI = [];
        for (const [lI, AI] of Object.entries(II.attributes)) {
          const II = sI[AI],
            TI = RI.getBufferView(II),
            MI = Ys(II.type),
            OI = (0, Ls.p)(RI.getData(TI), MI, II.componentType, II.byteOffset || 0, TI.byteStride || (0, Ls.m)(II.componentType) * MI, II.count, !0);
          eI.push({
            kind: lI,
            dracoName: (gI = lI, "POSITION" === gI ? "POSITION" : "NORMAL" === gI ? "NORMAL" : gI.startsWith("COLOR") ? "COLOR" : gI.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Ys(II.type),
            data: OI
          }), WI.push(TI), QI.push(II)
        }
        var gI;
        const MI = {
            method: II.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          OI = PW.Default._encodeAsync(eI, TI, MI).then((sI => {
            const TI = {
                bufferView: -1,
                attributes: sI.attributeIds
              },
              eI = RI.createBufferView(sI.data);
            RI.setBufferView(TI, eI);
            for (const II of WI) this._bufferViewsUsed.add(II);
            for (const II of QI) this._accessorsUsed.add(II);
            II.extensions || (II.extensions = {}), II.extensions[yW] = TI
          })).catch((II => {
            rI.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + II.message)
          }));
        this._encodePromises.push(OI), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(II) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((RI => {
          II.getPropertiesWithBufferView(RI).every((II => this._accessorsUsed.has(II))) && II.removeBufferView(RI)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let IQ = !1;

    function RQ() {
      IQ || (IQ = !0, iW.RegisterExtension(yW, (II => new hW(II))))
    }
    RQ();
    var sQ = sI(56468);
    const WQ = "KHR_lights_punctual",
      QQ = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      TQ = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      eQ = VI.n.Backward();
    class gQ {
      constructor(II) {
        this.name = WQ, this.enabled = !0, this.required = !1, this._exporter = II
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[WQ] = this._lights
      }
      async postExportNodeAsync(II, RI, sI, WI, QI) {
        return await new Promise((TI => {
          if (!(sI instanceof cW.d)) return void TI(RI);
          const eI = sI.getTypeID() == cW.d.LIGHTTYPEID_POINTLIGHT ? "point" : sI.getTypeID() == cW.d.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : sI.getTypeID() == cW.d.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!eI || !(sI instanceof sQ.d)) return rI.c.Warn(`${II}: Light ${sI.name} is not supported in ${WQ}`), void TI(RI);
          if (sI.falloffType !== cW.d.FALLOFF_GLTF && rI.c.Warn(`${II}: Light falloff for ${sI.name} does not match the ${WQ} specification!`), !sI.position.BOI(0, 0, 0)) {
            const II = VI.i.VJ[0].VV(sI.position);
            QI && us(II), RI.translation = II.AeI()
          }
          if ("point" !== eI) {
            const II = sI.direction.normalizeToRef(VI.i.VJ[0]);
            QI && us(II);
            const WI = VI.d.FromUnitVectorsToRef(eQ, II, VI.i.Quaternion[0]);
            VI.d.IsIdentity(WI) || (RI.rotation = WI.AeI())
          }
          const gI = {
            type: eI,
            name: sI.name,
            color: sI.diffuse.AeI(),
            intensity: sI.intensity,
            range: sI.range
          };
          if (hs(gI, QQ), "spot" === eI) {
            const II = sI;
            gI.spot = {
              innerConeAngle: II.innerAngle / 2,
              outerConeAngle: II.angle / 2
            }, hs(gI.spot, TQ)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(gI);
          const MI = {
              light: this._lights.lights.length - 1
            },
            OI = sI.parent;
          if (OI && Ps(sI, OI)) {
            const II = WI.get(OI);
            if (II) {
              const sI = this._exporter._nodes[II];
              return os(RI, sI), sI.extensions || (sI.extensions = {}), sI.extensions[WQ] = MI, void TI(null)
            }
          }
          RI.extensions || (RI.extensions = {}), RI.extensions[WQ] = MI, TI(RI)
        }))
      }
    }
    let MQ = !1;

    function OQ() {
      MQ || (MQ = !0, iW.RegisterExtension(WQ, (II => new gQ(II))))
    }
    OQ();
    const lQ = "KHR_interactivity";
    class AQ {
      constructor(II) {
        this._exporter = II, this.name = lQ, this.enabled = !!II.options.khrInteractivity, this.required = II.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var II, RI, sI;
        const WI = this._exporter.options.khrInteractivity;
        if (!WI) return;
        const QI = WI.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: II => this._exporter._getNodeIndex(II),
          getAnimationIndex: II => this._exporter._getAnimationIndex(II),
          getCameraIndex: II => this._exporter._getCameraIndex(II),
          getMaterialIndex: II => this._exporter._getMaterialIndex(II),
          getRootIndex: (II, RI) => this._exporter._getRootIndex(II, RI),
          setNodeExtension: (II, RI, sI) => this._exporter._setNodeExtension(II, RI, sI)
        });
        this._exporter._glTF.extensions[lQ] = QI;
        for (const TI of WI.additionalExtensionsUsed)(II = this._exporter._glTF).extensionsUsed || (II.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(TI) && this._exporter._glTF.extensionsUsed.push(TI);
        for (const TI of WI.additionalExtensionsRequired)(RI = this._exporter._glTF).extensionsUsed || (RI.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(TI) && this._exporter._glTF.extensionsUsed.push(TI), (sI = this._exporter._glTF).extensionsRequired || (sI.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(TI) && this._exporter._glTF.extensionsRequired.push(TI)
      }
    }
    let cQ = !1;

    function zQ() {
      cQ || (cQ = !0, iW.RegisterExtension(lQ, (II => new AQ(II)), 200))
    }
    zQ();
    const JQ = "EXT_lights_area",
      qQ = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      XQ = {
        aspect: 1
      },
      wQ = VI.n.Backward();
    class EQ {
      constructor(II) {
        this.name = JQ, this.enabled = !0, this.required = !1, this._exporter = II
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[JQ] = this._lights
      }
      async postExportNodeAsync(II, RI, sI, WI, QI) {
        return await new Promise((TI => {
          if (!(sI instanceof cW.d)) return void TI(RI);
          const eI = sI.getTypeID() == cW.d.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!eI) return rI.c.Warn(`${II}: Light ${sI.name} is not supported in ${JQ}`), void TI(RI);
          const gI = sI;
          if (gI.falloffType !== cW.d.FALLOFF_GLTF && rI.c.Warn(`${II}: Light falloff for ${sI.name} does not match the ${JQ} specification!`), !gI.position.BOI(0, 0, 0)) {
            const II = VI.i.VJ[0].VV(gI.position);
            QI && us(II), RI.translation = II.AeI()
          }
          const MI = VI.n.Forward();
          QI && us(MI);
          const OI = VI.d.FromUnitVectorsToRef(wQ, MI, VI.i.Quaternion[0]);
          VI.d.IsIdentity(OI) || (RI.rotation = OI.AeI());
          const lI = {
            type: eI,
            name: gI.name,
            color: gI.diffuse.AeI(),
            intensity: gI.intensity,
            size: gI.height,
            rect: {
              aspect: gI.width / gI.height
            }
          };
          hs(lI, qQ), lI.rect && hs(lI.rect, XQ), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(lI);
          const AI = {
              light: this._lights.lights.length - 1
            },
            cI = sI.parent;
          if (cI && Ps(gI, cI)) {
            const II = WI.get(cI);
            if (II) {
              const sI = this._exporter._nodes[II];
              return os(RI, sI), sI.extensions || (sI.extensions = {}), sI.extensions[JQ] = AI, void TI(null)
            }
          }
          RI.extensions || (RI.extensions = {}), RI.extensions[JQ] = AI, TI(RI)
        }))
      }
    }
    let kQ = !1;

    function bQ() {
      kQ || (kQ = !0, iW.RegisterExtension(JQ, (II => new EQ(II))))
    }
    bQ();
    const xQ = "KHR_materials_anisotropy";
    class SQ {
      constructor(II) {
        this.name = xQ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof SR) {
          if (sI.anisotropy.isEnabled && !sI.anisotropy.legacy) return sI.anisotropy.texture && WI.push(sI.anisotropy.texture), WI
        } else if (sI instanceof yR && sI.specularRoughnessAnisotropy > 0) {
          const II = function(II) {
            const RI = II.specularRoughnessAnisotropyTexture,
              sI = II.geometryTangentTexture;
            return `${RI&&RI.getInternalTexture()?RI.getInternalTexture().uniqueId:"NoStrength"}_${sI&&sI.getInternalTexture()?sI.getInternalTexture().uniqueId:"NoTangent"}`
          }(sI);
          if (this._anisoTexturesMap[II]) WI.push(this._anisoTexturesMap[II]);
          else {
            const RI = await async function(II) {
              const RI = II.rU(),
                sI = II.specularRoughnessAnisotropyTexture,
                WI = II.geometryTangentTexture;
              return sI || WI ? await es("AnisotropyTexture", Os(WI ? gs(WI, 0) : Ms(1), WI ? gs(WI, 1) : Ms(0), sI ? gs(sI, 0) : Ms(1)), RI) : null
            }(sI);
            RI && (WI.push(RI), this._anisoTexturesMap[II] = RI)
          }
          return WI
        }
        return []
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          var WI;
          if (sI instanceof SR) {
            if (!sI.anisotropy.isEnabled || sI.anisotropy.legacy) return void II(RI);
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            const WI = this._exporter._materialExporter.getTextureInfo(sI.anisotropy.texture),
              QI = {
                anisotropyStrength: sI.anisotropy.intensity,
                anisotropyRotation: sI.anisotropy.angle,
                anisotropyTexture: WI ?? void 0
              };
            null !== QI.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[xQ] = QI
          } else if (sI instanceof yR && sI.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            let QI = sI.specularRoughnessTexture;
            sI._useRoughnessFromMetallicTextureGreen && (QI = sI.baseMetalnessTexture);
            const TI = this._anisoTexturesMap[sI.id];
            if (!QI && !TI) {
              let WI = sI.specularRoughness,
                QI = sI.specularRoughnessAnisotropy;
              if (!sI._useGltfStyleAnisotropy) {
                const II = function(II, RI) {
                  const sI = II * II,
                    WI = sI * Math.sqrt(2 / (1 + (1 - RI) * (1 - RI))),
                    QI = (1 - RI) * WI;
                  return {
                    newBaseRoughness: Math.sqrt(QI),
                    newAnisotropyStrength: Math.min(Math.sqrt((WI - sI) / Math.max(1 - sI, 1e-4)), 1)
                  }
                }(sI.specularRoughness, sI.specularRoughnessAnisotropy);
                WI = II.newBaseRoughness, QI = II.newAnisotropyStrength
              }
              RI.pbrMetallicRoughness && (RI.pbrMetallicRoughness.roughnessFactor = WI);
              const TI = {
                anisotropyStrength: QI,
                anisotropyRotation: sI.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return RI.extensions[xQ] = TI, II(RI)
            }
            const eI = TI ? this._exporter._materialExporter.getTextureInfo(TI) : null,
              gI = {
                anisotropyStrength: sI.specularRoughnessAnisotropy,
                anisotropyRotation: sI.geometryTangentAngle,
                anisotropyTexture: eI || void 0,
                extensions: {}
              };
            sI._useGltfStyleAnisotropy || (RI.extensions.KHR_materials_openpbr = {}, (WI = this._exporter._glTF).extensionsUsed || (WI.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[xQ] = gI
          }
          II(RI)
        }))
      }
    }
    let HQ = !1;

    function pQ() {
      HQ || (HQ = !0, iW.RegisterExtension(xQ, (II => new SQ(II))))
    }
    pQ();
    const vQ = "KHR_materials_clearcoat";

    function KQ(II, RI) {
      const sI = new jI.d(RI.name, RI.rU());
      return sI._texture = II, sI.coordinatesIndex = RI.coordinatesIndex, RI instanceof jI.d && (sI.uOffset = RI.uOffset, sI.vOffset = RI.vOffset, sI.uScale = RI.uScale, sI.vScale = RI.vScale, sI.wAng = RI.wAng), sI.wrapU = RI.wrapU, sI.wrapV = RI.wrapV, sI
    }
    class rQ {
      constructor(II) {
        this.name = vQ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = II
      }
      dispose() {
        for (const II of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[II].dispose()
        }
        this._mergedTexturesMap = {};
        for (const II of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[II].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof SR) {
          if (sI.clearCoat.isEnabled) return sI.clearCoat.texture && WI.push(sI.clearCoat.texture), !sI.clearCoat.useRoughnessFromMainTexture && sI.clearCoat.textureRoughness && WI.push(sI.clearCoat.textureRoughness), sI.clearCoat.bumpTexture && WI.push(sI.clearCoat.bumpTexture), WI
        } else if (sI instanceof yR && sI.coatWeight > 0) {
          let II = !1;
          if (sI.coatWeightTexture ? sI.coatRoughnessTexture ? sI._useCoatRoughnessFromGreenChannel && sI.coatWeightTexture.getInternalTexture() === sI.coatRoughnessTexture.getInternalTexture() ? (WI.push(sI.coatWeightTexture), WI.push(sI.coatRoughnessTexture)) : II = !0 : WI.push(sI.coatWeightTexture) : sI.coatRoughnessTexture && (sI._useCoatRoughnessFromGreenChannel ? WI.push(sI.coatRoughnessTexture) : II = !0), II) {
            const II = function(II) {
              const RI = II.coatWeightTexture,
                sI = RI && RI.getInternalTexture() ? RI.getInternalTexture().uniqueId : "NoCoat",
                WI = II.coatRoughnessTexture;
              return `${sI}_${WI&&WI.getInternalTexture()?WI.getInternalTexture().uniqueId:"NoRoughness"}`
            }(sI);
            if (!this._cachedInternalTexturesMap[II]) {
              const RI = await async function(II) {
                const RI = II.rU(),
                  sI = II.coatWeightTexture,
                  WI = II.coatRoughnessTexture;
                return sI || WI ? (await es("CoatTexture", Os(sI ? gs(sI, 0) : Ms(1), WI ? gs(WI, II._useCoatRoughnessFromGreenChannel ? 1 : 0) : Ms(1)), RI)).getInternalTexture() : null
              }(sI);
              RI && (this._cachedInternalTexturesMap[II] = RI)
            }
            this._cachedInternalTexturesMap[II] && (sI.coatWeightTexture && (this._mergedTexturesMap[sI.coatWeightTexture.uniqueId] = KQ(this._cachedInternalTexturesMap[II], sI.coatWeightTexture), WI.push(this._mergedTexturesMap[sI.coatWeightTexture.uniqueId])), sI.coatRoughnessTexture && (this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId] = KQ(this._cachedInternalTexturesMap[II], sI.coatRoughnessTexture), WI.push(this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId])))
          }
          return sI.geometryCoatNormalTexture && WI.push(sI.geometryCoatNormalTexture), WI
        }
        return []
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          if (sI instanceof SR) {
            if (!sI.clearCoat.isEnabled) return void II(RI);
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            const WI = this._exporter._materialExporter.getTextureInfo(sI.clearCoat.texture);
            let QI;
            QI = sI.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(sI.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(sI.clearCoat.textureRoughness), sI.clearCoat.isTintEnabled && pR.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${sI.name}`), sI.clearCoat.remapF0OnInterfaceChange && pR.j.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${sI.name}`);
            const TI = this._exporter._materialExporter.getTextureInfo(sI.clearCoat.bumpTexture),
              eI = {
                clearcoatFactor: sI.clearCoat.intensity,
                clearcoatTexture: WI ?? void 0,
                clearcoatRoughnessFactor: sI.clearCoat.roughness,
                clearcoatRoughnessTexture: QI ?? void 0,
                clearcoatNormalTexture: TI ?? void 0
              };
            null === eI.clearcoatTexture && null === eI.clearcoatRoughnessTexture && null === eI.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[vQ] = eI
          } else if (sI instanceof yR) {
            if (0 == sI.coatWeight) return void II(RI);
            let WI, QI, TI, eI;
            this._wasUsed = !0, RI.extensions = RI.extensions || {}, sI.coatWeightTexture && (WI = this._mergedTexturesMap[sI.coatWeightTexture.uniqueId], QI = this._exporter._materialExporter.getTextureInfo(WI)), sI.coatRoughnessTexture && (TI = this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId], eI = this._exporter._materialExporter.getTextureInfo(TI)), sI.coatColorTexture && pR.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${sI.name}`);
            const gI = this._exporter._materialExporter.getTextureInfo(sI.geometryCoatNormalTexture),
              MI = {
                clearcoatFactor: sI.coatWeight,
                clearcoatTexture: QI ?? void 0,
                clearcoatRoughnessFactor: sI.coatRoughness,
                clearcoatRoughnessTexture: eI ?? void 0,
                clearcoatNormalTexture: gI ?? void 0
              };
            null === MI.clearcoatTexture && null === MI.clearcoatRoughnessTexture && null === MI.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[vQ] = MI
          }
          II(RI)
        }))
      }
    }
    let dQ = !1;

    function jQ() {
      dQ || (dQ = !0, iW.RegisterExtension(vQ, (II => new rQ(II))))
    }
    jQ();
    const nQ = "KHR_materials_coat";

    function ZQ(II) {
      const RI = II.coatRoughnessAnisotropyTexture,
        sI = II.geometryCoatTangentTexture;
      return `${RI&&RI.getInternalTexture()?RI.getInternalTexture().uniqueId:"NoStrength"}_${sI&&sI.getInternalTexture()?sI.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function LQ(II, RI) {
      const sI = new jI.d(RI.name, RI.rU());
      return sI._texture = II, sI.coordinatesIndex = RI.coordinatesIndex, RI instanceof jI.d && (sI.uOffset = RI.uOffset, sI.vOffset = RI.vOffset, sI.uScale = RI.uScale, sI.vScale = RI.vScale, sI.wAng = RI.wAng), sI.wrapU = RI.wrapU, sI.wrapV = RI.wrapV, sI
    }
    class CQ {
      constructor(II) {
        this.name = nQ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = II
      }
      dispose() {
        for (const II of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[II].dispose()
        }
        this._mergedTexturesMap = {};
        for (const II of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[II].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof SR) {
          if (sI.clearCoat.isEnabled) return sI.clearCoat.texture && WI.push(sI.clearCoat.texture), !sI.clearCoat.useRoughnessFromMainTexture && sI.clearCoat.textureRoughness && WI.push(sI.clearCoat.textureRoughness), sI.clearCoat.bumpTexture && WI.push(sI.clearCoat.bumpTexture), sI.clearCoat.tintTexture && WI.push(sI.clearCoat.tintTexture), WI
        } else if (sI instanceof yR && sI.coatWeight > 0) {
          let II = !1;
          if (sI.coatWeightTexture ? sI.coatRoughnessTexture ? sI._useCoatRoughnessFromGreenChannel && sI.coatWeightTexture.getInternalTexture() === sI.coatRoughnessTexture.getInternalTexture() ? (WI.push(sI.coatWeightTexture), WI.push(sI.coatRoughnessTexture)) : II = !0 : WI.push(sI.coatWeightTexture) : sI.coatRoughnessTexture && (sI._useCoatRoughnessFromGreenChannel ? WI.push(sI.coatRoughnessTexture) : II = !0), II) {
            const II = function(II) {
              const RI = II.coatWeightTexture,
                sI = RI && RI.getInternalTexture() ? RI.getInternalTexture().uniqueId : "NoCoat",
                WI = II.coatRoughnessTexture;
              return `${sI}_${WI&&WI.getInternalTexture()?WI.getInternalTexture().uniqueId:"NoRoughness"}`
            }(sI);
            if (!this._cachedInternalTexturesMap[II]) {
              const RI = await async function(II) {
                const RI = II.rU(),
                  sI = II.coatWeightTexture,
                  WI = II.coatRoughnessTexture;
                return sI || WI ? (await es("CoatTexture", Os(sI ? gs(sI, 0) : Ms(1), WI ? gs(WI, II._useCoatRoughnessFromGreenChannel ? 1 : 0) : Ms(1)), RI)).getInternalTexture() : null
              }(sI);
              RI && (this._cachedInternalTexturesMap[II] = RI)
            }
            this._cachedInternalTexturesMap[II] && (sI.coatWeightTexture && (this._mergedTexturesMap[sI.coatWeightTexture.uniqueId] = LQ(this._cachedInternalTexturesMap[II], sI.coatWeightTexture), WI.push(this._mergedTexturesMap[sI.coatWeightTexture.uniqueId])), sI.coatRoughnessTexture && (this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId] = LQ(this._cachedInternalTexturesMap[II], sI.coatRoughnessTexture), WI.push(this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId])))
          }
          if (sI.geometryCoatNormalTexture && WI.push(sI.geometryCoatNormalTexture), sI.coatColorTexture && WI.push(sI.coatColorTexture), sI.coatRoughnessAnisotropy > 0) {
            const II = ZQ(sI);
            if (this._mergedTexturesMap[II]) WI.push(this._mergedTexturesMap[II]);
            else {
              const RI = await async function(II) {
                const RI = II.rU(),
                  sI = II.coatRoughnessAnisotropyTexture,
                  WI = II.geometryCoatTangentTexture;
                return sI || WI ? await es("AnisotropyTexture", Os(WI ? gs(WI, 0) : Ms(1), WI ? gs(WI, 1) : Ms(0), sI ? gs(sI, 0) : Ms(1)), RI) : null
              }(sI);
              RI && (WI.push(RI), this._mergedTexturesMap[II] = RI)
            }
            return WI
          }
          return WI
        }
        return []
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          var WI;
          if (sI instanceof SR) {
            if (!sI.clearCoat.isEnabled) return void II(RI);
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            const WI = this._exporter._materialExporter.getTextureInfo(sI.clearCoat.texture);
            let QI, TI;
            QI = sI.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(sI.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(sI.clearCoat.textureRoughness), sI.clearCoat.isTintEnabled && (TI = this._exporter._materialExporter.getTextureInfo(sI.clearCoat.tintTexture));
            const eI = this._exporter._materialExporter.getTextureInfo(sI.clearCoat.bumpTexture),
              gI = sI.clearCoat.indexOfRefraction,
              MI = {
                coatFactor: sI.clearCoat.intensity,
                coatTexture: WI ?? void 0,
                coatRoughnessFactor: sI.clearCoat.roughness,
                coatRoughnessTexture: QI ?? void 0,
                coatNormalTexture: eI ?? void 0,
                coatColorFactor: sI.clearCoat.tintColor.AeI(),
                coatColorTexture: TI ?? void 0,
                coatIor: 1.5 !== gI ? gI : void 0
              };
            null === MI.coatTexture && null === MI.coatRoughnessTexture && null === MI.coatRoughnessTexture && null === MI.coatColorTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[nQ] = MI
          } else if (sI instanceof yR) {
            if (0 == sI.coatWeight) return void II(RI);
            let QI, TI, eI, gI;
            this._wasUsed = !0, RI.extensions = RI.extensions || {}, sI.coatWeightTexture && (QI = this._mergedTexturesMap[sI.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[sI.coatWeightTexture.uniqueId] : sI.coatWeightTexture, TI = this._exporter._materialExporter.getTextureInfo(QI)), sI.coatRoughnessTexture && (eI = this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[sI.coatRoughnessTexture.uniqueId] : sI.coatRoughnessTexture, gI = this._exporter._materialExporter.getTextureInfo(eI));
            const MI = this._exporter._materialExporter.getTextureInfo(sI.geometryCoatNormalTexture),
              OI = this._exporter._materialExporter.getTextureInfo(sI.coatColorTexture),
              lI = sI.coatIor,
              AI = sI.coatDarkening,
              cI = sI.coatRoughnessTexture,
              zI = ZQ(sI),
              JI = this._mergedTexturesMap[zI];
            let qI, XI = 0,
              wI = 0;
            if (sI.coatRoughnessAnisotropy > 0) {
              if (cI || JI) {
                const II = JI ? this._exporter._materialExporter.getTextureInfo(JI) : null;
                XI = sI.coatRoughnessAnisotropy, wI = sI.geometryCoatTangentAngle, qI = II || void 0
              } else {
                let II = sI.coatRoughness,
                  WI = sI.coatRoughnessAnisotropy;
                if (!sI._useGltfStyleAnisotropy) {
                  const RI = function(II, RI) {
                    const sI = II * II,
                      WI = sI * Math.sqrt(2 / (1 + (1 - RI) * (1 - RI))),
                      QI = (1 - RI) * WI;
                    return {
                      newBaseRoughness: Math.sqrt(QI),
                      newAnisotropyStrength: Math.min(Math.sqrt((WI - sI) / Math.max(1 - sI, 1e-4)), 1)
                    }
                  }(sI.coatRoughness, sI.coatRoughnessAnisotropy);
                  II = RI.newBaseRoughness, WI = RI.newAnisotropyStrength
                }
                RI.pbrMetallicRoughness && (RI.pbrMetallicRoughness.roughnessFactor = II), XI = WI, wI = sI.geometryCoatTangentAngle + .5 * Math.PI, qI = void 0
              }
              sI._useGltfStyleAnisotropy || (RI.extensions.KHR_materials_openpbr = {}, (WI = this._exporter._glTF).extensionsUsed || (WI.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const EI = {
              coatFactor: sI.coatWeight,
              coatTexture: TI ?? void 0,
              coatRoughnessFactor: sI.coatRoughness,
              coatRoughnessTexture: gI ?? void 0,
              coatNormalTexture: MI ?? void 0,
              coatColorFactor: sI.coatColor.AeI(),
              coatColorTexture: OI ?? void 0,
              coatIor: 1.5 !== lI ? lI : void 0,
              coatDarkeningFactor: 1 !== AI ? AI : void 0,
              coatAnisotropyRotation: wI,
              coatAnisotropyStrength: XI,
              coatAnisotropyTexture: qI
            };
            null === EI.coatTexture && null === EI.coatRoughnessTexture && null === EI.coatRoughnessTexture && null === EI.coatAnisotropyTexture && null === EI.coatColorTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[nQ] = EI
          }
          II(RI)
        }))
      }
    }
    let FQ = !1;

    function iQ() {
      FQ || (FQ = !0, iW.RegisterExtension(nQ, (II => new CQ(II))))
    }
    iQ();
    let mQ = (() => {
      var II, RI, sI, WI, QI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, rI, dI, jI, nI, ZI, LI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, uI, NI, aI, oI, PI, yI, hI, IR, RR, sR, WR, QR, TR, eR, gR, MR, OR, lR, AR, cR, zR, JR, qR, XR, wR, ER, kR;
      let bR, xR, pR, vR, KR, rR, dR, jR, nR, ZR, LR, CR, FR, iR, mR, VR, DR, BR, tR, fR, YR, UR, GR, uR, NR, aR, oR, PR, yR, hR, Is, Rs, ss, Ws, Qs, Ts, es, gs, Ms, Os, ls, As, cs, zs, qs, Xs, ws, Es, ks, bs, xs, Ss, Hs, ps, vs, Ks, rs, ds, ns, Zs, Ls, Cs, Fs, is, ms, Vs, Ds, Bs, ts = SR,
        fs = [],
        Ys = [],
        Us = [],
        Gs = [],
        us = [],
        Ns = [],
        as = [],
        os = [],
        Ps = [],
        ys = [],
        hs = [],
        IW = [],
        RW = [],
        sW = [],
        WW = [],
        QW = [],
        TW = [],
        eW = [],
        gW = [],
        MW = [],
        OW = [],
        lW = [],
        AW = [],
        cW = [],
        zW = [],
        JW = [],
        qW = [],
        XW = [],
        wW = [],
        EW = [],
        kW = [],
        bW = [],
        xW = [],
        SW = [],
        HW = [],
        pW = [],
        vW = [],
        KW = [],
        rW = [],
        dW = [],
        jW = [],
        nW = [],
        ZW = [],
        LW = [],
        CW = [],
        FW = [],
        iW = [],
        mW = [],
        VW = [],
        DW = [],
        BW = [],
        tW = [],
        fW = [],
        YW = [],
        UW = [],
        GW = [],
        uW = [],
        NW = [],
        aW = [],
        oW = [],
        PW = [],
        yW = [],
        hW = [],
        IQ = [],
        RQ = [],
        sQ = [],
        WQ = [],
        QQ = [],
        TQ = [],
        eQ = [],
        gQ = [],
        MQ = [],
        OQ = [],
        lQ = [],
        AQ = [],
        cQ = [],
        zQ = [],
        JQ = [],
        qQ = [],
        XQ = [],
        wQ = [],
        EQ = [],
        kQ = [],
        bQ = [],
        xQ = [],
        SQ = [],
        HQ = [],
        pQ = [],
        vQ = [],
        KQ = [],
        rQ = [],
        dQ = [],
        jQ = [],
        nQ = [],
        ZQ = [],
        LQ = [],
        CQ = [],
        FQ = [],
        iQ = [],
        mQ = [],
        VQ = [],
        DQ = [],
        BQ = [],
        tQ = [],
        fQ = [],
        YQ = [],
        UQ = [],
        GQ = [],
        uQ = [],
        NQ = [],
        aQ = [],
        oQ = [],
        PQ = [],
        yQ = [],
        hQ = [],
        IT = [],
        RT = [],
        sT = [],
        WT = [],
        QT = [],
        TT = [],
        eT = [],
        gT = [],
        MT = [],
        OT = [],
        lT = [],
        AT = [],
        cT = [],
        zT = [],
        JT = [],
        qT = [],
        XT = [],
        wT = [];
      return II = class extends ts {
        get directIntensity() {
          return (0, vI.d)(this, RI, "f")
        }
        set directIntensity(II) {
          (0, vI.h)(this, RI, II, "f")
        }
        get emissiveIntensity() {
          return (0, vI.d)(this, sI, "f")
        }
        set emissiveIntensity(II) {
          (0, vI.h)(this, sI, II, "f")
        }
        get environmentIntensity() {
          return (0, vI.d)(this, WI, "f")
        }
        set environmentIntensity(II) {
          (0, vI.h)(this, WI, II, "f")
        }
        get specularIntensity() {
          return (0, vI.d)(this, QI, "f")
        }
        set specularIntensity(II) {
          (0, vI.h)(this, QI, II, "f")
        }
        get disableBumpMap() {
          return (0, vI.d)(this, eI, "f")
        }
        set disableBumpMap(II) {
          (0, vI.h)(this, eI, II, "f")
        }
        get albedoTexture() {
          return (0, vI.d)(this, gI, "f")
        }
        set albedoTexture(II) {
          (0, vI.h)(this, gI, II, "f")
        }
        get baseWeightTexture() {
          return (0, vI.d)(this, MI, "f")
        }
        set baseWeightTexture(II) {
          (0, vI.h)(this, MI, II, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, vI.d)(this, OI, "f")
        }
        set baseDiffuseRoughnessTexture(II) {
          (0, vI.h)(this, OI, II, "f")
        }
        get ambientTexture() {
          return (0, vI.d)(this, lI, "f")
        }
        set ambientTexture(II) {
          (0, vI.h)(this, lI, II, "f")
        }
        get ambientTextureStrength() {
          return (0, vI.d)(this, AI, "f")
        }
        set ambientTextureStrength(II) {
          (0, vI.h)(this, AI, II, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, vI.d)(this, cI, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(II) {
          (0, vI.h)(this, cI, II, "f")
        }
        get opacityTexture() {
          return (0, vI.d)(this, zI, "f")
        }
        set opacityTexture(II) {
          (0, vI.h)(this, zI, II, "f")
        }
        get reflectionTexture() {
          return (0, vI.d)(this, JI, "f")
        }
        set reflectionTexture(II) {
          (0, vI.h)(this, JI, II, "f")
        }
        get emissiveTexture() {
          return (0, vI.d)(this, qI, "f")
        }
        set emissiveTexture(II) {
          (0, vI.h)(this, qI, II, "f")
        }
        get reflectivityTexture() {
          return (0, vI.d)(this, XI, "f")
        }
        set reflectivityTexture(II) {
          (0, vI.h)(this, XI, II, "f")
        }
        get metallicTexture() {
          return (0, vI.d)(this, wI, "f")
        }
        set metallicTexture(II) {
          (0, vI.h)(this, wI, II, "f")
        }
        get metallic() {
          return (0, vI.d)(this, EI, "f")
        }
        set metallic(II) {
          (0, vI.h)(this, EI, II, "f")
        }
        get roughness() {
          return (0, vI.d)(this, kI, "f")
        }
        set roughness(II) {
          (0, vI.h)(this, kI, II, "f")
        }
        get metallicF0Factor() {
          return (0, vI.d)(this, bI, "f")
        }
        set metallicF0Factor(II) {
          (0, vI.h)(this, bI, II, "f")
        }
        get metallicReflectanceColor() {
          return (0, vI.d)(this, xI, "f")
        }
        set metallicReflectanceColor(II) {
          (0, vI.h)(this, xI, II, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, vI.d)(this, SI, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(II) {
          (0, vI.h)(this, SI, II, "f")
        }
        get metallicReflectanceTexture() {
          return (0, vI.d)(this, HI, "f")
        }
        set metallicReflectanceTexture(II) {
          (0, vI.h)(this, HI, II, "f")
        }
        get reflectanceTexture() {
          return (0, vI.d)(this, pI, "f")
        }
        set reflectanceTexture(II) {
          (0, vI.h)(this, pI, II, "f")
        }
        get microSurfaceTexture() {
          return (0, vI.d)(this, rI, "f")
        }
        set microSurfaceTexture(II) {
          (0, vI.h)(this, rI, II, "f")
        }
        get bumpTexture() {
          return (0, vI.d)(this, dI, "f")
        }
        set bumpTexture(II) {
          (0, vI.h)(this, dI, II, "f")
        }
        get lightmapTexture() {
          return (0, vI.d)(this, jI, "f")
        }
        set lightmapTexture(II) {
          (0, vI.h)(this, jI, II, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(II) {
          this.subSurface.refractionTexture = II, II ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, vI.d)(this, nI, "f")
        }
        set ambientColor(II) {
          (0, vI.h)(this, nI, II, "f")
        }
        get albedoColor() {
          return (0, vI.d)(this, ZI, "f")
        }
        set albedoColor(II) {
          (0, vI.h)(this, ZI, II, "f")
        }
        get baseWeight() {
          return (0, vI.d)(this, LI, "f")
        }
        set baseWeight(II) {
          (0, vI.h)(this, LI, II, "f")
        }
        get baseDiffuseRoughness() {
          return (0, vI.d)(this, FI, "f")
        }
        set baseDiffuseRoughness(II) {
          (0, vI.h)(this, FI, II, "f")
        }
        get reflectivityColor() {
          return (0, vI.d)(this, iI, "f")
        }
        set reflectivityColor(II) {
          (0, vI.h)(this, iI, II, "f")
        }
        get reflectionColor() {
          return (0, vI.d)(this, mI, "f")
        }
        set reflectionColor(II) {
          (0, vI.h)(this, mI, II, "f")
        }
        get emissiveColor() {
          return (0, vI.d)(this, VI, "f")
        }
        set emissiveColor(II) {
          (0, vI.h)(this, VI, II, "f")
        }
        get microSurface() {
          return (0, vI.d)(this, DI, "f")
        }
        set microSurface(II) {
          (0, vI.h)(this, DI, II, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(II) {
          this.subSurface.indexOfRefraction = II
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(II) {
          this.subSurface.invertRefractionY = II
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(II) {
          this.subSurface.linkRefractionWithTransparency = II, II && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, vI.d)(this, BI, "f")
        }
        set useLightmapAsShadowmap(II) {
          (0, vI.h)(this, BI, II, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, vI.d)(this, tI, "f")
        }
        set useAlphaFromAlbedoTexture(II) {
          (0, vI.h)(this, tI, II, "f")
        }
        get forceAlphaTest() {
          return (0, vI.d)(this, fI, "f")
        }
        set forceAlphaTest(II) {
          (0, vI.h)(this, fI, II, "f")
        }
        get alphaCutOff() {
          return (0, vI.d)(this, YI, "f")
        }
        set alphaCutOff(II) {
          (0, vI.h)(this, YI, II, "f")
        }
        get useSpecularOverAlpha() {
          return (0, vI.d)(this, UI, "f")
        }
        set useSpecularOverAlpha(II) {
          (0, vI.h)(this, UI, II, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, vI.d)(this, uI, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(II) {
          (0, vI.h)(this, uI, II, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, vI.d)(this, NI, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(II) {
          (0, vI.h)(this, NI, II, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, vI.d)(this, aI, "f")
        }
        set useRoughnessFromMetallicTextureGreen(II) {
          (0, vI.h)(this, aI, II, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, vI.d)(this, oI, "f")
        }
        set useMetallnessFromMetallicTextureBlue(II) {
          (0, vI.h)(this, oI, II, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, vI.d)(this, PI, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(II) {
          (0, vI.h)(this, PI, II, "f")
        }
        get useAmbientInGrayScale() {
          return (0, vI.d)(this, yI, "f")
        }
        set useAmbientInGrayScale(II) {
          (0, vI.h)(this, yI, II, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, vI.d)(this, hI, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(II) {
          (0, vI.h)(this, hI, II, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === SR.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(II) {
          II !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = II ? SR.LIGHTFALLOFF_PHYSICAL : SR.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === SR.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(II) {
          II !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = II ? SR.LIGHTFALLOFF_GLTF : SR.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, vI.d)(this, IR, "f")
        }
        set useRadianceOverAlpha(II) {
          (0, vI.h)(this, IR, II, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, vI.d)(this, RR, "f")
        }
        set useObjectSpaceNormalMap(II) {
          (0, vI.h)(this, RR, II, "f")
        }
        get useParallax() {
          return (0, vI.d)(this, sR, "f")
        }
        set useParallax(II) {
          (0, vI.h)(this, sR, II, "f")
        }
        get useParallaxOcclusion() {
          return (0, vI.d)(this, WR, "f")
        }
        set useParallaxOcclusion(II) {
          (0, vI.h)(this, WR, II, "f")
        }
        get parallaxScaleBias() {
          return (0, vI.d)(this, QR, "f")
        }
        set parallaxScaleBias(II) {
          (0, vI.h)(this, QR, II, "f")
        }
        get disableLighting() {
          return (0, vI.d)(this, TR, "f")
        }
        set disableLighting(II) {
          (0, vI.h)(this, TR, II, "f")
        }
        get forceIrradianceInFragment() {
          return (0, vI.d)(this, eR, "f")
        }
        set forceIrradianceInFragment(II) {
          (0, vI.h)(this, eR, II, "f")
        }
        get maxSimultaneousLights() {
          return (0, vI.d)(this, gR, "f")
        }
        set maxSimultaneousLights(II) {
          (0, vI.h)(this, gR, II, "f")
        }
        get invertNormalMapX() {
          return (0, vI.d)(this, MR, "f")
        }
        set invertNormalMapX(II) {
          (0, vI.h)(this, MR, II, "f")
        }
        get invertNormalMapY() {
          return (0, vI.d)(this, OR, "f")
        }
        set invertNormalMapY(II) {
          (0, vI.h)(this, OR, II, "f")
        }
        get twoSidedLighting() {
          return (0, vI.d)(this, lR, "f")
        }
        set twoSidedLighting(II) {
          (0, vI.h)(this, lR, II, "f")
        }
        get useAlphaFresnel() {
          return (0, vI.d)(this, AR, "f")
        }
        set useAlphaFresnel(II) {
          (0, vI.h)(this, AR, II, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, vI.d)(this, cR, "f")
        }
        set useLinearAlphaFresnel(II) {
          (0, vI.h)(this, cR, II, "f")
        }
        get environmentBRDFTexture() {
          return (0, vI.d)(this, zR, "f")
        }
        set environmentBRDFTexture(II) {
          (0, vI.h)(this, zR, II, "f")
        }
        get forceNormalForward() {
          return (0, vI.d)(this, JR, "f")
        }
        set forceNormalForward(II) {
          (0, vI.h)(this, JR, II, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, vI.d)(this, qR, "f")
        }
        set enableSpecularAntiAliasing(II) {
          (0, vI.h)(this, qR, II, "f")
        }
        get useHorizonOcclusion() {
          return (0, vI.d)(this, XR, "f")
        }
        set useHorizonOcclusion(II) {
          (0, vI.h)(this, XR, II, "f")
        }
        get useRadianceOcclusion() {
          return (0, vI.d)(this, wR, "f")
        }
        set useRadianceOcclusion(II) {
          (0, vI.h)(this, wR, II, "f")
        }
        get unlit() {
          return (0, vI.d)(this, ER, "f")
        }
        set unlit(II) {
          (0, vI.h)(this, ER, II, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, vI.d)(this, kR, "f")
        }
        set applyDecalMapAfterDetailMap(II) {
          (0, vI.h)(this, kR, II, "f")
        }
        constructor(TI, KI) {
          super(TI, KI, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), RI.set(this, ((0, vI.l)(this, fs), (0, vI.l)(this, Ys, 1))), sI.set(this, ((0, vI.l)(this, Us), (0, vI.l)(this, Gs, 1))), WI.set(this, ((0, vI.l)(this, us), (0, vI.l)(this, Ns, 1))), QI.set(this, ((0, vI.l)(this, as), (0, vI.l)(this, os, 1))), eI.set(this, ((0, vI.l)(this, Ps), (0, vI.l)(this, ys, !1))), gI.set(this, ((0, vI.l)(this, hs), (0, vI.l)(this, IW, void 0))), MI.set(this, ((0, vI.l)(this, RW), (0, vI.l)(this, sW, void 0))), OI.set(this, ((0, vI.l)(this, WW), (0, vI.l)(this, QW, void 0))), lI.set(this, ((0, vI.l)(this, TW), (0, vI.l)(this, eW, void 0))), AI.set(this, ((0, vI.l)(this, gW), (0, vI.l)(this, MW, 1))), cI.set(this, ((0, vI.l)(this, OW), (0, vI.l)(this, lW, II.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), zI.set(this, ((0, vI.l)(this, AW), (0, vI.l)(this, cW, void 0))), JI.set(this, ((0, vI.l)(this, zW), (0, vI.l)(this, JW, void 0))), qI.set(this, ((0, vI.l)(this, qW), (0, vI.l)(this, XW, void 0))), XI.set(this, ((0, vI.l)(this, wW), (0, vI.l)(this, EW, void 0))), wI.set(this, ((0, vI.l)(this, kW), (0, vI.l)(this, bW, void 0))), EI.set(this, ((0, vI.l)(this, xW), (0, vI.l)(this, SW, void 0))), kI.set(this, ((0, vI.l)(this, HW), (0, vI.l)(this, pW, void 0))), bI.set(this, ((0, vI.l)(this, vW), (0, vI.l)(this, KW, 1))), xI.set(this, ((0, vI.l)(this, rW), (0, vI.l)(this, dW, GI.e.White()))), SI.set(this, ((0, vI.l)(this, jW), (0, vI.l)(this, nW, !1))), HI.set(this, ((0, vI.l)(this, ZW), (0, vI.l)(this, LW, void 0))), pI.set(this, ((0, vI.l)(this, CW), (0, vI.l)(this, FW, void 0))), rI.set(this, ((0, vI.l)(this, iW), (0, vI.l)(this, mW, void 0))), dI.set(this, ((0, vI.l)(this, VW), (0, vI.l)(this, DW, void 0))), jI.set(this, ((0, vI.l)(this, BW), (0, vI.l)(this, tW, void 0))), nI.set(this, ((0, vI.l)(this, fW), (0, vI.l)(this, YW, new GI.e(0, 0, 0)))), ZI.set(this, ((0, vI.l)(this, UW), (0, vI.l)(this, GW, new GI.e(1, 1, 1)))), LI.set(this, ((0, vI.l)(this, uW), (0, vI.l)(this, NW, 1))), FI.set(this, ((0, vI.l)(this, aW), (0, vI.l)(this, oW, void 0))), iI.set(this, ((0, vI.l)(this, PW), (0, vI.l)(this, yW, new GI.e(1, 1, 1)))), mI.set(this, ((0, vI.l)(this, hW), (0, vI.l)(this, IQ, new GI.e(1, 1, 1)))), VI.set(this, ((0, vI.l)(this, RQ), (0, vI.l)(this, sQ, new GI.e(0, 0, 0)))), DI.set(this, ((0, vI.l)(this, WQ), (0, vI.l)(this, QQ, 1))), BI.set(this, ((0, vI.l)(this, TQ), (0, vI.l)(this, eQ, !1))), tI.set(this, ((0, vI.l)(this, gQ), (0, vI.l)(this, MQ, !1))), fI.set(this, ((0, vI.l)(this, OQ), (0, vI.l)(this, lQ, !1))), YI.set(this, ((0, vI.l)(this, AQ), (0, vI.l)(this, cQ, .4))), UI.set(this, ((0, vI.l)(this, zQ), (0, vI.l)(this, JQ, !0))), uI.set(this, ((0, vI.l)(this, qQ), (0, vI.l)(this, XQ, !1))), NI.set(this, ((0, vI.l)(this, wQ), (0, vI.l)(this, EQ, !0))), aI.set(this, ((0, vI.l)(this, kQ), (0, vI.l)(this, bQ, !1))), oI.set(this, ((0, vI.l)(this, xQ), (0, vI.l)(this, SQ, !1))), PI.set(this, ((0, vI.l)(this, HQ), (0, vI.l)(this, pQ, !1))), yI.set(this, ((0, vI.l)(this, vQ), (0, vI.l)(this, KQ, !1))), hI.set(this, ((0, vI.l)(this, rQ), (0, vI.l)(this, dQ, !1))), IR.set(this, ((0, vI.l)(this, jQ), (0, vI.l)(this, nQ, !0))), RR.set(this, ((0, vI.l)(this, ZQ), (0, vI.l)(this, LQ, !1))), sR.set(this, ((0, vI.l)(this, CQ), (0, vI.l)(this, FQ, !1))), WR.set(this, ((0, vI.l)(this, iQ), (0, vI.l)(this, mQ, !1))), QR.set(this, ((0, vI.l)(this, VQ), (0, vI.l)(this, DQ, .05))), TR.set(this, ((0, vI.l)(this, BQ), (0, vI.l)(this, tQ, !1))), eR.set(this, ((0, vI.l)(this, fQ), (0, vI.l)(this, YQ, !1))), gR.set(this, ((0, vI.l)(this, UQ), (0, vI.l)(this, GQ, 4))), MR.set(this, ((0, vI.l)(this, uQ), (0, vI.l)(this, NQ, !1))), OR.set(this, ((0, vI.l)(this, aQ), (0, vI.l)(this, oQ, !1))), lR.set(this, ((0, vI.l)(this, PQ), (0, vI.l)(this, yQ, !1))), AR.set(this, ((0, vI.l)(this, hQ), (0, vI.l)(this, IT, !1))), cR.set(this, ((0, vI.l)(this, RT), (0, vI.l)(this, sT, !1))), zR.set(this, ((0, vI.l)(this, WT), (0, vI.l)(this, QT, null))), JR.set(this, ((0, vI.l)(this, TT), (0, vI.l)(this, eT, !1))), qR.set(this, ((0, vI.l)(this, gT), (0, vI.l)(this, MT, !1))), XR.set(this, ((0, vI.l)(this, OT), (0, vI.l)(this, lT, !0))), wR.set(this, ((0, vI.l)(this, AT), (0, vI.l)(this, cT, !0))), ER.set(this, ((0, vI.l)(this, zT), (0, vI.l)(this, JT, !1))), kR.set(this, ((0, vI.l)(this, qT), (0, vI.l)(this, XT, !1))), (0, vI.l)(this, wT), this._environmentBRDFTexture = CI(this.rU())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(RI) {
          let sI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const QI = HR.c.Clone((() => new II(RI, this.rU())), this, {
            cloneTexturesOnlyOnce: sI
          });
          return QI.id = RI, QI.name = RI, this.stencil.copyTo(QI.stencil), this._clonePlugins(QI, WI), QI
        }
        serialize() {
          const II = super.serialize();
          return II.customType = "BABYLON.PBRMaterial", II
        }
        static Parse(RI, sI, WI) {
          const QI = HR.c.Parse((() => new II(RI.name, sI)), RI, sI, WI);
          return RI.stencil && QI.stencil.parse(RI.stencil, sI, WI), TI.d._ParsePlugins(RI, QI, sI, WI), RI.clearCoat && QI.clearCoat.parse(RI.clearCoat, sI, WI), RI.anisotropy && QI.anisotropy.parse(RI.anisotropy, sI, WI), RI.brdf && QI.brdf.parse(RI.brdf, sI, WI), RI.sheen && QI.sheen.parse(RI.sheen, sI, WI), RI.subSurface && QI.subSurface.parse(RI.subSurface, sI, WI), RI.iridescence && QI.iridescence.parse(RI.iridescence, sI, WI), QI
        }
      }, RI = new WeakMap, sI = new WeakMap, WI = new WeakMap, QI = new WeakMap, eI = new WeakMap, gI = new WeakMap, MI = new WeakMap, OI = new WeakMap, lI = new WeakMap, AI = new WeakMap, cI = new WeakMap, zI = new WeakMap, JI = new WeakMap, qI = new WeakMap, XI = new WeakMap, wI = new WeakMap, EI = new WeakMap, kI = new WeakMap, bI = new WeakMap, xI = new WeakMap, SI = new WeakMap, HI = new WeakMap, pI = new WeakMap, rI = new WeakMap, dI = new WeakMap, jI = new WeakMap, nI = new WeakMap, ZI = new WeakMap, LI = new WeakMap, FI = new WeakMap, iI = new WeakMap, mI = new WeakMap, VI = new WeakMap, DI = new WeakMap, BI = new WeakMap, tI = new WeakMap, fI = new WeakMap, YI = new WeakMap, UI = new WeakMap, uI = new WeakMap, NI = new WeakMap, aI = new WeakMap, oI = new WeakMap, PI = new WeakMap, yI = new WeakMap, hI = new WeakMap, IR = new WeakMap, RR = new WeakMap, sR = new WeakMap, WR = new WeakMap, QR = new WeakMap, TR = new WeakMap, eR = new WeakMap, gR = new WeakMap, MR = new WeakMap, OR = new WeakMap, lR = new WeakMap, AR = new WeakMap, cR = new WeakMap, zR = new WeakMap, JR = new WeakMap, qR = new WeakMap, XR = new WeakMap, wR = new WeakMap, ER = new WeakMap, kR = new WeakMap, (() => {
        const RI = "function" === typeof Symbol && Symbol.metadata ? Object.create(ts[Symbol.metadata] ?? null) : void 0;
        bR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], xR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], pR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], vR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], KR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], rR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], dR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], jR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], nR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ZR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], LR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], CR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], FR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], iR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], mR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], VR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], DR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], BR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], tR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], fR = [(0, KI.h)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], YR = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], UR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], GR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], uR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], NR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], aR = [(0, KI.s)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty", null)], oR = [(0, KI.h)("ambient"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], PR = [(0, KI.h)("albedo"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], yR = [(0, KI.D)("baseWeight"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], hR = [(0, KI.D)("baseDiffuseRoughness"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Is = [(0, KI.h)("reflectivity"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Rs = [(0, KI.h)("reflection"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ss = [(0, KI.h)("emissive"), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Ws = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Qs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Ts = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], es = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], gs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ms = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Os = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ls = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], As = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], zs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Xs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, KI.D)()], Es = [(0, KI.D)()], ks = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], bs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Ss = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsLightsDirty")], vs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsLightsDirty")], rs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ds = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ns = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Cs = [(0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], is = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], ms = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Vs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], Bs = [(0, KI.D)(), (0, KI.c)("_markAllSubMeshesAsMiscDirty")], (0, vI.k)(II, null, bR, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: II => "directIntensity" in II,
            get: II => II.directIntensity,
            set: (II, RI) => {
              II.directIntensity = RI
            }
          },
          metadata: RI
        }, Ys, Us), (0, vI.k)(II, null, xR, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: II => "emissiveIntensity" in II,
            get: II => II.emissiveIntensity,
            set: (II, RI) => {
              II.emissiveIntensity = RI
            }
          },
          metadata: RI
        }, Gs, us), (0, vI.k)(II, null, pR, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: II => "environmentIntensity" in II,
            get: II => II.environmentIntensity,
            set: (II, RI) => {
              II.environmentIntensity = RI
            }
          },
          metadata: RI
        }, Ns, as), (0, vI.k)(II, null, vR, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: II => "specularIntensity" in II,
            get: II => II.specularIntensity,
            set: (II, RI) => {
              II.specularIntensity = RI
            }
          },
          metadata: RI
        }, os, Ps), (0, vI.k)(II, null, KR, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: II => "disableBumpMap" in II,
            get: II => II.disableBumpMap,
            set: (II, RI) => {
              II.disableBumpMap = RI
            }
          },
          metadata: RI
        }, ys, hs), (0, vI.k)(II, null, rR, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "albedoTexture" in II,
            get: II => II.albedoTexture,
            set: (II, RI) => {
              II.albedoTexture = RI
            }
          },
          metadata: RI
        }, IW, RW), (0, vI.k)(II, null, dR, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "baseWeightTexture" in II,
            get: II => II.baseWeightTexture,
            set: (II, RI) => {
              II.baseWeightTexture = RI
            }
          },
          metadata: RI
        }, sW, WW), (0, vI.k)(II, null, jR, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "baseDiffuseRoughnessTexture" in II,
            get: II => II.baseDiffuseRoughnessTexture,
            set: (II, RI) => {
              II.baseDiffuseRoughnessTexture = RI
            }
          },
          metadata: RI
        }, QW, TW), (0, vI.k)(II, null, nR, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "ambientTexture" in II,
            get: II => II.ambientTexture,
            set: (II, RI) => {
              II.ambientTexture = RI
            }
          },
          metadata: RI
        }, eW, gW), (0, vI.k)(II, null, ZR, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: II => "ambientTextureStrength" in II,
            get: II => II.ambientTextureStrength,
            set: (II, RI) => {
              II.ambientTextureStrength = RI
            }
          },
          metadata: RI
        }, MW, OW), (0, vI.k)(II, null, LR, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: II => "ambientTextureImpactOnAnalyticalLights" in II,
            get: II => II.ambientTextureImpactOnAnalyticalLights,
            set: (II, RI) => {
              II.ambientTextureImpactOnAnalyticalLights = RI
            }
          },
          metadata: RI
        }, lW, AW), (0, vI.k)(II, null, CR, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "opacityTexture" in II,
            get: II => II.opacityTexture,
            set: (II, RI) => {
              II.opacityTexture = RI
            }
          },
          metadata: RI
        }, cW, zW), (0, vI.k)(II, null, FR, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "reflectionTexture" in II,
            get: II => II.reflectionTexture,
            set: (II, RI) => {
              II.reflectionTexture = RI
            }
          },
          metadata: RI
        }, JW, qW), (0, vI.k)(II, null, iR, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "emissiveTexture" in II,
            get: II => II.emissiveTexture,
            set: (II, RI) => {
              II.emissiveTexture = RI
            }
          },
          metadata: RI
        }, XW, wW), (0, vI.k)(II, null, mR, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "reflectivityTexture" in II,
            get: II => II.reflectivityTexture,
            set: (II, RI) => {
              II.reflectivityTexture = RI
            }
          },
          metadata: RI
        }, EW, kW), (0, vI.k)(II, null, VR, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "metallicTexture" in II,
            get: II => II.metallicTexture,
            set: (II, RI) => {
              II.metallicTexture = RI
            }
          },
          metadata: RI
        }, bW, xW), (0, vI.k)(II, null, DR, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: II => "metallic" in II,
            get: II => II.metallic,
            set: (II, RI) => {
              II.metallic = RI
            }
          },
          metadata: RI
        }, SW, HW), (0, vI.k)(II, null, BR, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: II => "roughness" in II,
            get: II => II.roughness,
            set: (II, RI) => {
              II.roughness = RI
            }
          },
          metadata: RI
        }, pW, vW), (0, vI.k)(II, null, tR, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: II => "metallicF0Factor" in II,
            get: II => II.metallicF0Factor,
            set: (II, RI) => {
              II.metallicF0Factor = RI
            }
          },
          metadata: RI
        }, KW, rW), (0, vI.k)(II, null, fR, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: II => "metallicReflectanceColor" in II,
            get: II => II.metallicReflectanceColor,
            set: (II, RI) => {
              II.metallicReflectanceColor = RI
            }
          },
          metadata: RI
        }, dW, jW), (0, vI.k)(II, null, YR, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "useOnlyMetallicFromMetallicReflectanceTexture" in II,
            get: II => II.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (II, RI) => {
              II.useOnlyMetallicFromMetallicReflectanceTexture = RI
            }
          },
          metadata: RI
        }, nW, ZW), (0, vI.k)(II, null, UR, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "metallicReflectanceTexture" in II,
            get: II => II.metallicReflectanceTexture,
            set: (II, RI) => {
              II.metallicReflectanceTexture = RI
            }
          },
          metadata: RI
        }, LW, CW), (0, vI.k)(II, null, GR, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "reflectanceTexture" in II,
            get: II => II.reflectanceTexture,
            set: (II, RI) => {
              II.reflectanceTexture = RI
            }
          },
          metadata: RI
        }, FW, iW), (0, vI.k)(II, null, uR, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "microSurfaceTexture" in II,
            get: II => II.microSurfaceTexture,
            set: (II, RI) => {
              II.microSurfaceTexture = RI
            }
          },
          metadata: RI
        }, mW, VW), (0, vI.k)(II, null, NR, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "bumpTexture" in II,
            get: II => II.bumpTexture,
            set: (II, RI) => {
              II.bumpTexture = RI
            }
          },
          metadata: RI
        }, DW, BW), (0, vI.k)(II, null, aR, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "lightmapTexture" in II,
            get: II => II.lightmapTexture,
            set: (II, RI) => {
              II.lightmapTexture = RI
            }
          },
          metadata: RI
        }, tW, fW), (0, vI.k)(II, null, oR, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: II => "ambientColor" in II,
            get: II => II.ambientColor,
            set: (II, RI) => {
              II.ambientColor = RI
            }
          },
          metadata: RI
        }, YW, UW), (0, vI.k)(II, null, PR, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: II => "albedoColor" in II,
            get: II => II.albedoColor,
            set: (II, RI) => {
              II.albedoColor = RI
            }
          },
          metadata: RI
        }, GW, uW), (0, vI.k)(II, null, yR, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: II => "baseWeight" in II,
            get: II => II.baseWeight,
            set: (II, RI) => {
              II.baseWeight = RI
            }
          },
          metadata: RI
        }, NW, aW), (0, vI.k)(II, null, hR, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: II => "baseDiffuseRoughness" in II,
            get: II => II.baseDiffuseRoughness,
            set: (II, RI) => {
              II.baseDiffuseRoughness = RI
            }
          },
          metadata: RI
        }, oW, PW), (0, vI.k)(II, null, Is, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: II => "reflectivityColor" in II,
            get: II => II.reflectivityColor,
            set: (II, RI) => {
              II.reflectivityColor = RI
            }
          },
          metadata: RI
        }, yW, hW), (0, vI.k)(II, null, Rs, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: II => "reflectionColor" in II,
            get: II => II.reflectionColor,
            set: (II, RI) => {
              II.reflectionColor = RI
            }
          },
          metadata: RI
        }, IQ, RQ), (0, vI.k)(II, null, ss, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: II => "emissiveColor" in II,
            get: II => II.emissiveColor,
            set: (II, RI) => {
              II.emissiveColor = RI
            }
          },
          metadata: RI
        }, sQ, WQ), (0, vI.k)(II, null, Ws, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: II => "microSurface" in II,
            get: II => II.microSurface,
            set: (II, RI) => {
              II.microSurface = RI
            }
          },
          metadata: RI
        }, QQ, TQ), (0, vI.k)(II, null, Qs, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: II => "useLightmapAsShadowmap" in II,
            get: II => II.useLightmapAsShadowmap,
            set: (II, RI) => {
              II.useLightmapAsShadowmap = RI
            }
          },
          metadata: RI
        }, eQ, gQ), (0, vI.k)(II, null, Ts, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "useAlphaFromAlbedoTexture" in II,
            get: II => II.useAlphaFromAlbedoTexture,
            set: (II, RI) => {
              II.useAlphaFromAlbedoTexture = RI
            }
          },
          metadata: RI
        }, MQ, OQ), (0, vI.k)(II, null, es, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: II => "forceAlphaTest" in II,
            get: II => II.forceAlphaTest,
            set: (II, RI) => {
              II.forceAlphaTest = RI
            }
          },
          metadata: RI
        }, lQ, AQ), (0, vI.k)(II, null, gs, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: II => "alphaCutOff" in II,
            get: II => II.alphaCutOff,
            set: (II, RI) => {
              II.alphaCutOff = RI
            }
          },
          metadata: RI
        }, cQ, zQ), (0, vI.k)(II, null, Ms, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: II => "useSpecularOverAlpha" in II,
            get: II => II.useSpecularOverAlpha,
            set: (II, RI) => {
              II.useSpecularOverAlpha = RI
            }
          },
          metadata: RI
        }, JQ, qQ), (0, vI.k)(II, null, Os, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: II => "useMicroSurfaceFromReflectivityMapAlpha" in II,
            get: II => II.useMicroSurfaceFromReflectivityMapAlpha,
            set: (II, RI) => {
              II.useMicroSurfaceFromReflectivityMapAlpha = RI
            }
          },
          metadata: RI
        }, XQ, wQ), (0, vI.k)(II, null, ls, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: II => "useRoughnessFromMetallicTextureAlpha" in II,
            get: II => II.useRoughnessFromMetallicTextureAlpha,
            set: (II, RI) => {
              II.useRoughnessFromMetallicTextureAlpha = RI
            }
          },
          metadata: RI
        }, EQ, kQ), (0, vI.k)(II, null, As, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: II => "useRoughnessFromMetallicTextureGreen" in II,
            get: II => II.useRoughnessFromMetallicTextureGreen,
            set: (II, RI) => {
              II.useRoughnessFromMetallicTextureGreen = RI
            }
          },
          metadata: RI
        }, bQ, xQ), (0, vI.k)(II, null, cs, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: II => "useMetallnessFromMetallicTextureBlue" in II,
            get: II => II.useMetallnessFromMetallicTextureBlue,
            set: (II, RI) => {
              II.useMetallnessFromMetallicTextureBlue = RI
            }
          },
          metadata: RI
        }, SQ, HQ), (0, vI.k)(II, null, zs, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: II => "useAmbientOcclusionFromMetallicTextureRed" in II,
            get: II => II.useAmbientOcclusionFromMetallicTextureRed,
            set: (II, RI) => {
              II.useAmbientOcclusionFromMetallicTextureRed = RI
            }
          },
          metadata: RI
        }, pQ, vQ), (0, vI.k)(II, null, qs, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: II => "useAmbientInGrayScale" in II,
            get: II => II.useAmbientInGrayScale,
            set: (II, RI) => {
              II.useAmbientInGrayScale = RI
            }
          },
          metadata: RI
        }, KQ, rQ), (0, vI.k)(II, null, Xs, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: II => "useAutoMicroSurfaceFromReflectivityMap" in II,
            get: II => II.useAutoMicroSurfaceFromReflectivityMap,
            set: (II, RI) => {
              II.useAutoMicroSurfaceFromReflectivityMap = RI
            }
          },
          metadata: RI
        }, dQ, jQ), (0, vI.k)(II, null, ws, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: II => "usePhysicalLightFalloff" in II,
            get: II => II.usePhysicalLightFalloff
          },
          metadata: RI
        }, null, fs), (0, vI.k)(II, null, Es, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: II => "useGLTFLightFalloff" in II,
            get: II => II.useGLTFLightFalloff
          },
          metadata: RI
        }, null, fs), (0, vI.k)(II, null, ks, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: II => "useRadianceOverAlpha" in II,
            get: II => II.useRadianceOverAlpha,
            set: (II, RI) => {
              II.useRadianceOverAlpha = RI
            }
          },
          metadata: RI
        }, nQ, ZQ), (0, vI.k)(II, null, bs, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: II => "useObjectSpaceNormalMap" in II,
            get: II => II.useObjectSpaceNormalMap,
            set: (II, RI) => {
              II.useObjectSpaceNormalMap = RI
            }
          },
          metadata: RI
        }, LQ, CQ), (0, vI.k)(II, null, xs, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: II => "useParallax" in II,
            get: II => II.useParallax,
            set: (II, RI) => {
              II.useParallax = RI
            }
          },
          metadata: RI
        }, FQ, iQ), (0, vI.k)(II, null, Ss, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: II => "useParallaxOcclusion" in II,
            get: II => II.useParallaxOcclusion,
            set: (II, RI) => {
              II.useParallaxOcclusion = RI
            }
          },
          metadata: RI
        }, mQ, VQ), (0, vI.k)(II, null, Hs, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: II => "parallaxScaleBias" in II,
            get: II => II.parallaxScaleBias,
            set: (II, RI) => {
              II.parallaxScaleBias = RI
            }
          },
          metadata: RI
        }, DQ, BQ), (0, vI.k)(II, null, ps, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: II => "disableLighting" in II,
            get: II => II.disableLighting,
            set: (II, RI) => {
              II.disableLighting = RI
            }
          },
          metadata: RI
        }, tQ, fQ), (0, vI.k)(II, null, vs, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: II => "forceIrradianceInFragment" in II,
            get: II => II.forceIrradianceInFragment,
            set: (II, RI) => {
              II.forceIrradianceInFragment = RI
            }
          },
          metadata: RI
        }, YQ, UQ), (0, vI.k)(II, null, Ks, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: II => "maxSimultaneousLights" in II,
            get: II => II.maxSimultaneousLights,
            set: (II, RI) => {
              II.maxSimultaneousLights = RI
            }
          },
          metadata: RI
        }, GQ, uQ), (0, vI.k)(II, null, rs, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: II => "invertNormalMapX" in II,
            get: II => II.invertNormalMapX,
            set: (II, RI) => {
              II.invertNormalMapX = RI
            }
          },
          metadata: RI
        }, NQ, aQ), (0, vI.k)(II, null, ds, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: II => "invertNormalMapY" in II,
            get: II => II.invertNormalMapY,
            set: (II, RI) => {
              II.invertNormalMapY = RI
            }
          },
          metadata: RI
        }, oQ, PQ), (0, vI.k)(II, null, ns, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: II => "twoSidedLighting" in II,
            get: II => II.twoSidedLighting,
            set: (II, RI) => {
              II.twoSidedLighting = RI
            }
          },
          metadata: RI
        }, yQ, hQ), (0, vI.k)(II, null, Zs, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: II => "useAlphaFresnel" in II,
            get: II => II.useAlphaFresnel,
            set: (II, RI) => {
              II.useAlphaFresnel = RI
            }
          },
          metadata: RI
        }, IT, RT), (0, vI.k)(II, null, Ls, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: II => "useLinearAlphaFresnel" in II,
            get: II => II.useLinearAlphaFresnel,
            set: (II, RI) => {
              II.useLinearAlphaFresnel = RI
            }
          },
          metadata: RI
        }, sT, WT), (0, vI.k)(II, null, Cs, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: II => "environmentBRDFTexture" in II,
            get: II => II.environmentBRDFTexture,
            set: (II, RI) => {
              II.environmentBRDFTexture = RI
            }
          },
          metadata: RI
        }, QT, TT), (0, vI.k)(II, null, Fs, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: II => "forceNormalForward" in II,
            get: II => II.forceNormalForward,
            set: (II, RI) => {
              II.forceNormalForward = RI
            }
          },
          metadata: RI
        }, eT, gT), (0, vI.k)(II, null, is, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: II => "enableSpecularAntiAliasing" in II,
            get: II => II.enableSpecularAntiAliasing,
            set: (II, RI) => {
              II.enableSpecularAntiAliasing = RI
            }
          },
          metadata: RI
        }, MT, OT), (0, vI.k)(II, null, ms, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: II => "useHorizonOcclusion" in II,
            get: II => II.useHorizonOcclusion,
            set: (II, RI) => {
              II.useHorizonOcclusion = RI
            }
          },
          metadata: RI
        }, lT, AT), (0, vI.k)(II, null, Vs, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: II => "useRadianceOcclusion" in II,
            get: II => II.useRadianceOcclusion,
            set: (II, RI) => {
              II.useRadianceOcclusion = RI
            }
          },
          metadata: RI
        }, cT, zT), (0, vI.k)(II, null, Ds, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: II => "unlit" in II,
            get: II => II.unlit,
            set: (II, RI) => {
              II.unlit = RI
            }
          },
          metadata: RI
        }, JT, qT), (0, vI.k)(II, null, Bs, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: II => "applyDecalMapAfterDetailMap" in II,
            get: II => II.applyDecalMapAfterDetailMap,
            set: (II, RI) => {
              II.applyDecalMapAfterDetailMap = RI
            }
          },
          metadata: RI
        }, XT, wT), RI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RI
        })
      })(), II.PBRMATERIAL_OPAQUE = SR.PBRMATERIAL_OPAQUE, II.PBRMATERIAL_ALPHATEST = SR.PBRMATERIAL_ALPHATEST, II.PBRMATERIAL_ALPHABLEND = SR.PBRMATERIAL_ALPHABLEND, II.PBRMATERIAL_ALPHATESTANDBLEND = SR.PBRMATERIAL_ALPHATESTANDBLEND, II.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = SR.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, II
    })();
    const VQ = "KHR_materials_diffuse_transmission";

    function DQ(II, RI) {
      const sI = RI.subSurface;
      let WI = null;
      return sI.translucencyIntensityTexture ? WI = sI.translucencyIntensityTexture : sI.thicknessTexture && sI.useMaskFromThicknessTexture && (WI = sI.thicknessTexture), WI && !sI.useGltfStyleTextures ? (rI.c.Warn(`${II}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${RI.name}`, 1), null) : WI
    }
    class BQ {
      constructor(II) {
        this.name = VQ, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof mQ && this._isExtensionEnabled(sI)) {
          const RI = DQ(II, sI);
          return RI && WI.push(RI), sI.subSurface.translucencyColorTexture && WI.push(sI.subSurface.translucencyColorTexture), WI
        }
        return WI
      }
      _isExtensionEnabled(II) {
        if (II.unlit) return !1;
        const RI = II.subSurface;
        return !!RI.isTranslucencyEnabled && (!II.unlit && !RI.useAlbedoToTintTranslucency && RI.useGltfStyleTextures && 1 === RI.volumeIndexOfRefraction && 0 === RI.minimumThickness && 0 === RI.maximumThickness)
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((WI => {
          if (sI instanceof mQ && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0;
            const WI = sI.subSurface,
              QI = DQ(II, sI),
              TI = 0 == WI.translucencyIntensity ? void 0 : WI.translucencyIntensity,
              eI = this._exporter._materialExporter.getTextureInfo(QI) ?? void 0,
              gI = !WI.translucencyColor || WI.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : WI.translucencyColor.AeI(),
              MI = this._exporter._materialExporter.getTextureInfo(WI.translucencyColorTexture) ?? void 0,
              OI = {
                diffuseTransmissionFactor: TI,
                diffuseTransmissionTexture: eI,
                diffuseTransmissionColorFactor: gI,
                diffuseTransmissionColorTexture: MI
              };
            (eI || MI) && this._exporter._materialNeedsUVsSet.add(sI), RI.extensions = RI.extensions || {}, RI.extensions[VQ] = OI
          }
          WI(RI)
        }))
      }
    }
    let tQ = !1;

    function fQ() {
      tQ || (tQ = !0, iW.RegisterExtension(VQ, (II => new BQ(II))))
    }
    fQ();
    const YQ = "KHR_materials_dispersion";
    class UQ {
      constructor() {
        this.name = YQ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(II) {
        if (II.unlit) return !1;
        const RI = II.subSurface;
        return !(!RI.isRefractionEnabled && !RI.isDispersionEnabled)
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          if (sI instanceof mQ && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0;
            const II = {
              dispersion: sI.subSurface.dispersion
            };
            RI.extensions = RI.extensions || {}, RI.extensions[YQ] = II
          }
          II(RI)
        }))
      }
    }
    let GQ = !1;

    function uQ() {
      GQ || (GQ = !0, iW.RegisterExtension(YQ, (() => new UQ)))
    }
    uQ();
    const NQ = "KHR_materials_emissive_strength";
    class aQ {
      constructor() {
        this.name = NQ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(II, RI, sI) {
        return await new Promise((II => {
          if (!(sI instanceof mQ)) return II(RI);
          const WI = sI.emissiveColor.scale(sI.emissiveIntensity),
            QI = Math.max(...WI.AeI());
          if (QI > 1) {
            RI.emissiveFactor = WI.scale(1 / QI).AeI(), this._wasUsed = !0;
            const II = {
              emissiveStrength: QI
            };
            RI.extensions || (RI.extensions = {}), RI.extensions[NQ] = II
          } else RI.emissiveFactor = WI.AeI();
          return II(RI)
        }))
      }
    }
    let oQ = !1;

    function PQ() {
      oQ || (oQ = !0, iW.RegisterExtension(NQ, (() => new aQ)))
    }
    PQ();
    const yQ = "KHR_materials_ior";
    class hQ {
      constructor() {
        this.name = yQ, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(II) {
        return !II.unlit && (II instanceof yR ? 1.5 != II.specularIor : II instanceof mQ && (void 0 != II.indexOfRefraction && 1.5 != II.indexOfRefraction))
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          if (sI instanceof mQ && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0;
            const II = {
              ior: sI.indexOfRefraction
            };
            RI.extensions = RI.extensions || {}, RI.extensions[yQ] = II
          } else if (sI instanceof yR && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0;
            const II = {
              ior: sI.specularIor
            };
            RI.extensions = RI.extensions || {}, RI.extensions[yQ] = II
          }
          II(RI)
        }))
      }
    }
    let IT = !1;

    function RT() {
      IT || (IT = !0, iW.RegisterExtension(yQ, (() => new hQ)))
    }
    RT();
    const sT = "KHR_materials_iridescence";
    class WT {
      constructor(II) {
        this.name = sT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof SR) {
          if (sI.iridescence.isEnabled) return sI.iridescence.texture && WI.push(sI.iridescence.texture), sI.iridescence.thicknessTexture && sI.iridescence.thicknessTexture !== sI.iridescence.texture && WI.push(sI.iridescence.thicknessTexture), WI
        } else if (sI instanceof yR && sI.thinFilmWeight > 0) return sI.thinFilmWeightTexture && WI.push(sI.thinFilmWeightTexture), sI.thinFilmThicknessTexture && sI.thinFilmThicknessTexture !== sI.thinFilmWeightTexture && WI.push(sI.thinFilmThicknessTexture), WI;
        return []
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          if (sI instanceof SR) {
            if (!sI.iridescence.isEnabled) return void II(RI);
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            const WI = this._exporter._materialExporter.getTextureInfo(sI.iridescence.texture),
              QI = this._exporter._materialExporter.getTextureInfo(sI.iridescence.thicknessTexture),
              TI = {
                iridescenceFactor: sI.iridescence.intensity,
                iridescenceIor: sI.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: sI.iridescence.minimumThickness,
                iridescenceThicknessMaximum: sI.iridescence.maximumThickness,
                iridescenceTexture: WI ?? void 0,
                iridescenceThicknessTexture: QI ?? void 0
              };
            null === TI.iridescenceTexture && null === TI.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[sT] = TI
          } else if (sI instanceof yR) {
            if (sI.thinFilmWeight <= 0) return void II(RI);
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            const WI = this._exporter._materialExporter.getTextureInfo(sI.thinFilmWeightTexture),
              QI = this._exporter._materialExporter.getTextureInfo(sI.thinFilmThicknessTexture),
              TI = {
                iridescenceFactor: sI.thinFilmWeight,
                iridescenceIor: sI.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * sI.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * sI.thinFilmThickness,
                iridescenceTexture: WI ?? void 0,
                iridescenceThicknessTexture: QI ?? void 0
              };
            null === TI.iridescenceTexture && null === TI.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[sT] = TI
          }
          II(RI)
        }))
      }
    }
    let QT = !1;

    function TT() {
      QT || (QT = !0, iW.RegisterExtension(sT, (II => new WT(II))))
    }
    TT();
    const eT = "KHR_materials_sheen";
    class gT {
      constructor(II) {
        this.name = eT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        return sI instanceof mQ && sI.sheen.isEnabled && sI.sheen.texture ? [sI.sheen.texture] : []
      }
      async postExportMaterialAsync(II, RI, sI) {
        return await new Promise((II => {
          if (sI instanceof mQ) {
            if (!sI.sheen.isEnabled) return void II(RI);
            this._wasUsed = !0, null == RI.extensions && (RI.extensions = {});
            const WI = {
              sheenColorFactor: sI.sheen.color.AeI(),
              sheenRoughnessFactor: sI.sheen.roughness ?? 0
            };
            null === WI.sheenColorTexture && null === WI.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(sI), sI.sheen.texture && (WI.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(sI.sheen.texture) ?? void 0), sI.sheen.textureRoughness && !sI.sheen.useRoughnessFromMainTexture ? WI.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(sI.sheen.textureRoughness) ?? void 0 : sI.sheen.texture && sI.sheen.useRoughnessFromMainTexture && (WI.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(sI.sheen.texture) ?? void 0), RI.extensions[eT] = WI
          }
          II(RI)
        }))
      }
    }
    let MT = !1;

    function OT() {
      MT || (MT = !0, iW.RegisterExtension(eT, (II => new gT(II))))
    }
    OT();
    const lT = "KHR_materials_fuzz";

    function AT(II, RI) {
      const sI = new jI.d(RI.name, RI.rU());
      return sI._texture = II, sI.coordinatesIndex = RI.coordinatesIndex, RI instanceof jI.d && (sI.uOffset = RI.uOffset, sI.vOffset = RI.vOffset, sI.uScale = RI.uScale, sI.vScale = RI.vScale, sI.wAng = RI.wAng), sI.wrapU = RI.wrapU, sI.wrapV = RI.wrapV, sI
    }
    class cT {
      constructor(II) {
        this.name = lT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = II
      }
      dispose() {
        for (const II of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[II].dispose()
        }
        this._mergedTexturesMap = {};
        for (const II of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[II].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        if (sI instanceof yR) {
          const II = [];
          if (sI.fuzzWeight > 0) {
            sI.fuzzWeightTexture && II.push(sI.fuzzWeightTexture);
            let RI = !1;
            if (sI.fuzzRoughnessTexture && (sI._useFuzzRoughnessFromTextureAlpha ? II.push(sI.fuzzRoughnessTexture) : RI = !0), sI.fuzzColorTexture && !RI && II.push(sI.fuzzColorTexture), RI) {
              const RI = function(II) {
                const RI = II.fuzzColorTexture,
                  sI = RI && RI.getInternalTexture() ? RI.getInternalTexture().uniqueId : "NoFuzzColor",
                  WI = II.fuzzRoughnessTexture;
                return `FuzzColor_${sI}_FuzzRoughness_${WI&&WI.getInternalTexture()?WI.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(sI);
              if (!this._cachedInternalTexturesMap[RI]) {
                const II = await async function(II) {
                  const RI = II.rU(),
                    sI = II.fuzzColorTexture,
                    WI = II.fuzzRoughnessTexture;
                  return sI || WI ? (await es("FuzzTexture", Os(sI ? gs(sI, 0) : Ms(1), sI ? gs(sI, 1) : Ms(1), sI ? gs(sI, 2) : Ms(1), WI ? gs(WI, II._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : Ms(1)), RI)).getInternalTexture() : null
                }(sI);
                II && (this._cachedInternalTexturesMap[RI] = II)
              }
              this._cachedInternalTexturesMap[RI] && (sI.fuzzColorTexture && (this._mergedTexturesMap[sI.fuzzColorTexture.uniqueId] = AT(this._cachedInternalTexturesMap[RI], sI.fuzzColorTexture), II.push(this._mergedTexturesMap[sI.fuzzColorTexture.uniqueId])), sI.fuzzRoughnessTexture && (this._mergedTexturesMap[sI.fuzzRoughnessTexture.uniqueId] = AT(this._cachedInternalTexturesMap[RI], sI.fuzzRoughnessTexture), II.push(this._mergedTexturesMap[sI.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return II
        }
        return []
      }
      async postExportMaterialAsync(II, RI, sI) {
        return await new Promise((II => {
          if (sI instanceof yR) {
            if (0 == sI.fuzzWeight) return void II(RI);
            this._wasUsed = !0, null == RI.extensions && (RI.extensions = {});
            const WI = {
              fuzzFactor: sI.fuzzWeight,
              fuzzColorFactor: sI.fuzzColor.AeI(),
              fuzzRoughnessFactor: sI.fuzzRoughness
            };
            let QI, TI;
            sI.fuzzWeightTexture && (WI.fuzzTexture = this._exporter._materialExporter.getTextureInfo(sI.fuzzWeightTexture) ?? void 0), sI.fuzzColorTexture && (QI = this._mergedTexturesMap[sI.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[sI.fuzzColorTexture.uniqueId] : sI.fuzzColorTexture, WI.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(QI) ?? void 0), sI.fuzzRoughnessTexture && (TI = this._mergedTexturesMap[sI.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[sI.fuzzRoughnessTexture.uniqueId] : sI.fuzzRoughnessTexture, WI.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(TI) ?? void 0), null === WI.fuzzColorTexture && null === WI.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[lT] = WI
          }
          II(RI)
        }))
      }
    }
    let zT = !1;

    function JT() {
      zT || (zT = !0, iW.RegisterExtension(lT, (II => new cT(II))))
    }
    JT();
    const qT = "KHR_materials_specular";
    class XT {
      constructor(II) {
        this.name = qT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        return sI instanceof mQ && this._isExtensionEnabled(sI) ? (sI.metallicReflectanceTexture && WI.push(sI.metallicReflectanceTexture), sI.reflectanceTexture && WI.push(sI.reflectanceTexture), WI) : WI
      }
      _isExtensionEnabled(II) {
        return !II.unlit && (void 0 != II.metallicF0Factor && 1 != II.metallicF0Factor || void 0 != II.metallicReflectanceColor && !II.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(II))
      }
      _hasTexturesExtension(II) {
        return null != II.metallicReflectanceTexture || null != II.reflectanceTexture
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          var WI;
          if (sI instanceof mQ && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0, RI.extensions = RI.extensions || {};
            const II = this._exporter._materialExporter.getTextureInfo(sI.metallicReflectanceTexture) ?? void 0,
              WI = this._exporter._materialExporter.getTextureInfo(sI.reflectanceTexture) ?? void 0,
              QI = {
                specularFactor: 1 == sI.metallicF0Factor ? void 0 : sI.metallicF0Factor,
                specularTexture: II,
                specularColorFactor: sI.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : sI.metallicReflectanceColor.AeI(),
                specularColorTexture: WI
              };
            this._hasTexturesExtension(sI) && this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[qT] = QI
          } else if (sI instanceof yR) {
            RI.extensions = RI.extensions || {};
            const QI = this._exporter._materialExporter.getTextureInfo(sI.specularWeightTexture) ?? void 0,
              TI = this._exporter._materialExporter.getTextureInfo(sI.specularColorTexture) ?? void 0,
              eI = 1 == sI.specularWeight ? void 0 : sI.specularWeight,
              gI = sI.specularColor.equalsFloats(1, 1, 1) ? void 0 : sI.specularColor.AeI();
            if (!TI && !QI && void 0 === eI && void 0 === gI) return II(RI);
            this._wasUsed = !0;
            const MI = {
                specularEdgeColorEnabled: !0
              },
              OI = {
                specularFactor: eI,
                specularTexture: QI,
                specularColorFactor: gI,
                specularColorTexture: TI,
                extensions: {}
              };
            OI.extensions.EXT_materials_specular_edge_color = MI, (WI = this._exporter._glTF).extensionsUsed || (WI.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (QI || TI) && this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[qT] = OI
          }
          II(RI)
        }))
      }
    }
    let wT = !1;

    function ET() {
      wT || (wT = !0, iW.RegisterExtension(qT, (II => new XT(II))))
    }
    ET();
    const kT = "KHR_materials_transmission";
    class bT {
      constructor(II) {
        this.name = kT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof mQ) {
          if (this._isExtensionEnabled(sI)) return sI.subSurface.refractionIntensityTexture && sI.subSurface.useGltfStyleTextures && WI.push(sI.subSurface.refractionIntensityTexture), WI
        } else sI instanceof yR && (sI.transmissionWeight > 0 && sI.transmissionWeightTexture && (WI.push(sI.transmissionWeightTexture), sI.transmissionColorTexture && WI.push(sI.transmissionColorTexture)), sI.subsurfaceWeight > 0 && sI.subsurfaceWeightTexture && WI.push(sI.subsurfaceWeightTexture));
        return WI
      }
      _isExtensionEnabled(II) {
        if (II instanceof yR && !II.unlit) return II.transmissionWeight > 0 || II.subsurfaceWeight > 0;
        if (II instanceof mQ && !II.unlit) {
          const RI = II.subSurface;
          return RI.isRefractionEnabled && void 0 != RI.refractionIntensity && 0 != RI.refractionIntensity || null != RI.refractionIntensityTexture && RI.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(II, RI, sI) {
        if (!this._isExtensionEnabled(sI)) return RI;
        if (sI instanceof mQ) {
          this._wasUsed = !0;
          const WI = sI.subSurface,
            QI = {
              transmissionFactor: 0 === WI.refractionIntensity ? void 0 : WI.refractionIntensity
            };
          if (WI.refractionIntensityTexture)
            if (WI.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(sI);
              const II = this._exporter._materialExporter.getTextureInfo(WI.refractionIntensityTexture);
              II && (QI.transmissionTexture = II)
            } else rI.c.Warn(`${II}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          RI.extensions || (RI.extensions = {}), RI.extensions[kT] = QI
        } else if (sI instanceof yR) {
          this._wasUsed = !0;
          const II = {
            transmissionFactor: (1 - sI.transmissionWeight) * sI.subsurfaceWeight + sI.transmissionWeight
          };
          if (sI.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(sI);
            const RI = this._exporter._materialExporter.getTextureInfo(sI.transmissionWeightTexture);
            RI && (II.transmissionTexture = RI)
          } else if (sI.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(sI);
            const RI = this._exporter._materialExporter.getTextureInfo(sI.subsurfaceWeightTexture);
            RI && (II.transmissionTexture = RI)
          }
          if (0 == sI.transmissionDepth && (!sI.transmissionColor.equals(GI.e.White()) || sI.transmissionColorTexture) && RI.pbrMetallicRoughness && (RI.pbrMetallicRoughness.baseColorFactor || (RI.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), RI.pbrMetallicRoughness.baseColorFactor[0] *= sI.transmissionColor.r, RI.pbrMetallicRoughness.baseColorFactor[1] *= sI.transmissionColor.g, RI.pbrMetallicRoughness.baseColorFactor[2] *= sI.transmissionColor.b, sI.transmissionColorTexture && !RI.pbrMetallicRoughness.baseColorTexture)) {
            const II = this._exporter._materialExporter.getTextureInfo(sI.transmissionColorTexture);
            II && (RI.pbrMetallicRoughness.baseColorTexture = II, this._exporter._materialNeedsUVsSet.add(sI))
          }
          RI.extensions || (RI.extensions = {}), RI.extensions[kT] = II
        }
        return RI
      }
    }
    let xT = !1;

    function ST() {
      xT || (xT = !0, iW.RegisterExtension(kT, (II => new bT(II))))
    }
    ST();
    var HT = sI(43906);
    const pT = "KHR_materials_unlit";
    class vT {
      constructor() {
        this.name = pT, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          let WI = !1;
          sI instanceof mQ ? WI = sI.unlit : sI instanceof HT.h && (WI = sI.disableLighting), WI && (this._wasUsed = !0, null == RI.extensions && (RI.extensions = {}), RI.extensions[pT] = {}), II(RI)
        }))
      }
    }
    let KT = !1;

    function rT() {
      KT || (KT = !0, iW.RegisterExtension(pT, (() => new vT)))
    }
    rT();
    const dT = "KHR_materials_volume";
    class jT {
      constructor(II) {
        this.name = dT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof mQ) {
          if (this._isExtensionEnabled(sI)) return sI.subSurface.thicknessTexture && WI.push(sI.subSurface.thicknessTexture), WI
        } else sI instanceof yR && (sI.transmissionWeight > 0 || sI.subsurfaceWeight > 0) && sI.geometryThicknessTexture && WI.push(sI.geometryThicknessTexture);
        return WI
      }
      _isExtensionEnabled(II) {
        if (II.unlit) return !1;
        const RI = II.subSurface;
        return !(!RI.isRefractionEnabled && !RI.isTranslucencyEnabled) && (void 0 != RI.maximumThickness && 0 != RI.maximumThickness || void 0 != RI.tintColorAtDistance && RI.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != RI.tintColor && RI.tintColor != GI.e.White() || this._hasTexturesExtension(II))
      }
      _hasTexturesExtension(II) {
        return null != II.subSurface.thicknessTexture
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          if (sI instanceof mQ && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0;
            const II = sI.subSurface,
              WI = {
                thicknessFactor: 0 == II.maximumThickness ? void 0 : II.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(II.thicknessTexture) ?? void 0,
                attenuationDistance: II.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : II.tintColorAtDistance,
                attenuationColor: II.tintColor.equalsFloats(1, 1, 1) ? void 0 : II.tintColor.AeI()
              };
            this._hasTexturesExtension(sI) && this._exporter._materialNeedsUVsSet.add(sI), RI.extensions = RI.extensions || {}, RI.extensions[dT] = WI
          } else if (sI instanceof yR) {
            const II = sI.transmissionWeight > 0 && !sI.geometryThinWalled,
              WI = sI.subsurfaceWeight > 0 && !sI.geometryThinWalled;
            if (II || WI) {
              this._wasUsed = !0;
              const QI = sI.geometryThickness,
                TI = this._exporter._materialExporter.getTextureInfo(sI.geometryThicknessTexture) ?? void 0;
              let eI;
              TI && this._exporter._materialNeedsUVsSet.add(sI);
              const gI = GI.e.White().AeI();
              if (II && sI.transmissionDepth > 0) {
                const II = 1 / sI.transmissionDepth;
                let RI = new VI.n(-Math.log(sI.transmissionColor.r) * II, -Math.log(sI.transmissionColor.g) * II, -Math.log(sI.transmissionColor.b) * II);
                const WI = new VI.n(sI.transmissionScatter.r * II, sI.transmissionScatter.g * II, sI.transmissionScatter.b * II),
                  QI = RI.subtract(WI),
                  TI = Math.min(QI.x, QI.y, QI.z);
                TI < 0 && (QI.x = QI.x - TI, QI.y = QI.y - TI, QI.z = QI.z - TI), RI = QI.add(WI);
                eI = 1 / Math.max(RI.x, RI.y, RI.z), gI[0] = Math.exp(-RI.x * eI), gI[1] = Math.exp(-RI.y * eI), gI[2] = Math.exp(-RI.z * eI)
              } else eI = Number.MAX_VALUE, gI[0] = 1, gI[1] = 1, gI[2] = 1;
              let MI = 1;
              const OI = GI.e.White().AeI();
              if (WI) {
                const II = sI.subsurfaceRadius,
                  RI = sI.subsurfaceRadiusScale,
                  WI = new VI.n(RI.r, RI.g, RI.b).multiplyByFloats(II, II, II),
                  QI = new VI.n(1 / Math.max(WI.x, 1e-6), 1 / Math.max(WI.y, 1e-6), 1 / Math.max(WI.z, 1e-6));
                MI = 1 / Math.max(QI.x, QI.y, QI.z), OI[0] = Math.exp(-QI.x * MI), OI[1] = Math.exp(-QI.y * MI), OI[2] = Math.exp(-QI.z * MI)
              }
              const lI = (1 - sI.transmissionWeight) * sI.subsurfaceWeight,
                AI = lI + sI.transmissionWeight,
                cI = 1 / Math.max(AI, 1e-6),
                zI = sI.transmissionWeight * cI,
                JI = lI * cI,
                qI = gI.map(((II, RI) => II * zI + OI[RI] * JI)),
                XI = {
                  thicknessFactor: QI,
                  thicknessTexture: TI,
                  attenuationDistance: eI * zI + MI * JI,
                  attenuationColor: qI
                };
              RI.extensions = RI.extensions || {}, RI.extensions[dT] = XI
            }
          }
          II(RI)
        }))
      }
    }
    let nT = !1;

    function ZT() {
      nT || (nT = !0, iW.RegisterExtension(dT, (II => new jT(II))))
    }
    ZT();
    const LT = "KHR_materials_volume_scatter";
    class CT {
      constructor(II) {
        this.name = LT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        return sI instanceof yR && (sI.transmissionWeight > 0 && sI.transmissionScatterTexture && WI.push(sI.transmissionScatterTexture), sI.subsurfaceWeight > 0 && sI.subsurfaceColorTexture && WI.push(sI.subsurfaceColorTexture)), WI
      }
      _isExtensionEnabled(II) {
        if (II.unlit) return !1;
        const RI = II.transmissionWeight > 0 && !II.geometryThinWalled && II.transmissionDepth > 0 && !II.transmissionScatter.equals(GI.e.Black()),
          sI = II.subsurfaceWeight > 0 && !II.geometryThinWalled;
        return !(!RI && !sI)
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          if (sI instanceof yR && this._isExtensionEnabled(sI)) {
            this._wasUsed = !0;
            let II = VI.n.Zero(),
              WI = 0;
            if (sI.transmissionWeight > 0) {
              II = function(II) {
                const RI = new VI.n(Math.sqrt(1 - II.x), Math.sqrt(1 - II.y), Math.sqrt(1 - II.z)),
                  sI = new VI.n(1, 1, 1),
                  WI = sI.subtract(RI),
                  QI = sI.subtract(new VI.n(.139, .139, .139).multiplyInPlace(RI)),
                  TI = sI.add(new VI.n(1.17, 1.17, 1.17).multiplyInPlace(RI));
                return WI.multiplyInPlace(QI).divideInPlace(TI)
              }(new VI.n(sI.transmissionScatter.r, sI.transmissionScatter.g, sI.transmissionScatter.b)), WI = sI.transmissionScatterAnisotropy
            }
            const QI = VI.n.Zero();
            let TI = 0;
            sI.subsurfaceWeight > 0 && (QI.set(sI.subsurfaceColor.r, sI.subsurfaceColor.g, sI.subsurfaceColor.b), TI = sI.subsurfaceScatterAnisotropy);
            const eI = (1 - sI.transmissionWeight) * sI.subsurfaceWeight,
              gI = eI + sI.transmissionWeight,
              MI = 1 / Math.max(gI, 1e-6),
              OI = sI.transmissionWeight * MI,
              lI = eI * MI,
              AI = {
                multiscatterColorFactor: II.multiplyByFloats(OI, OI, OI).addInPlace(QI.multiplyByFloats(lI, lI, lI)).AeI(),
                scatterAnisotropy: WI * OI + TI * lI
              };
            if (sI.subsurfaceWeight > 0 && sI.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(sI);
              const II = this._exporter._materialExporter.getTextureInfo(sI.subsurfaceColorTexture);
              II && (AI.multiscatterColorTexture = II)
            } else if (sI.transmissionWeight > 0 && sI.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(sI);
              const II = this._exporter._materialExporter.getTextureInfo(sI.transmissionScatterTexture);
              II && (AI.multiscatterColorTexture = II)
            }
            RI.extensions = RI.extensions || {}, RI.extensions[LT] = AI
          }
          II(RI)
        }))
      }
    }
    let FT = !1;

    function iT() {
      FT || (FT = !0, iW.RegisterExtension(LT, (II => new CT(II)), 101))
    }
    iT();
    const mT = "KHR_materials_diffuse_roughness";
    class VT {
      constructor(II) {
        this.name = mT, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(II, RI, sI) {
        const WI = [];
        if (sI instanceof SR) {
          if (sI._baseDiffuseRoughness) return sI._baseDiffuseRoughnessTexture && WI.push(sI._baseDiffuseRoughnessTexture), WI
        } else if (sI instanceof yR && sI.baseDiffuseRoughness) return sI.baseDiffuseRoughnessTexture && WI.push(sI.baseDiffuseRoughnessTexture), WI;
        return []
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          let WI = null,
            QI = null;
          if (sI instanceof SR ? (WI = sI._baseDiffuseRoughness, QI = sI._baseDiffuseRoughnessTexture) : sI instanceof yR && (WI = sI.baseDiffuseRoughness, QI = sI.baseDiffuseRoughnessTexture), !WI) return void II(RI);
          this._wasUsed = !0, RI.extensions = RI.extensions || {};
          const TI = {
            diffuseRoughnessFactor: WI,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(QI) ?? void 0
          };
          null !== TI.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(sI), RI.extensions[mT] = TI, II(RI)
        }))
      }
    }
    let DT = !1;

    function BT() {
      DT || (DT = !0, iW.RegisterExtension(mT, (II => new VT(II))))
    }
    BT();
    const tT = "KHR_materials_openpbr";
    class fT {
      constructor() {
        this.name = tT, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(II, RI, sI) {
        return new Promise((II => {
          sI instanceof yR && (this._wasUsed = !0, RI.extensions = RI.extensions || {}, RI.extensions[tT] = {}), II(RI)
        }))
      }
    }
    let YT = !1;

    function UT() {
      YT || (YT = !0, iW.RegisterExtension(tT, (() => new fT)))
    }
    UT();
    const GT = "KHR_texture_transform";
    class uT {
      constructor() {
        this.name = GT, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(II, RI, sI) {
        if (sI.rU() || pR.j.Warn(`${II}: "scene" is not defined for Babylon texture ${sI.name}!`), (0 !== sI.uAng || 0 !== sI.vAng) && (pR.j.Warn(`${II}: Texture ${sI.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== sI.uRotationCenter || 0 !== sI.vRotationCenter)) return;
        const WI = {};
        let QI = !1;
        if (0 === sI.uOffset && 0 === sI.vOffset || (WI.offset = [sI.uOffset, sI.vOffset], QI = !0), 1 === sI.uScale && 1 === sI.vScale || (WI.scale = [sI.uScale, sI.vScale], QI = !0), 0 !== sI.wAng) {
          if (0 !== sI.uRotationCenter || 0 !== sI.vRotationCenter) {
            if (sI.homogeneousRotationInUVTransform && sI.uScale !== sI.vScale) return void pR.j.Warn(`${II}: Texture ${sI.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${GT}.`);
            pR.j.Warn(`${II}: Texture ${sI.name} with non-origin rotation center will be exported using an adjusted offset with ${GT}.`), WI.offset = function(II) {
              const {
                uOffset: RI,
                vOffset: sI,
                uRotationCenter: WI,
                vRotationCenter: QI,
                uScale: TI,
                vScale: eI,
                wAng: gI
              } = II, MI = Math.cos(gI), OI = Math.sin(gI), lI = WI * TI, AI = QI * eI;
              return [RI + (lI * (1 - MI) + AI * OI), sI + (AI * (1 - MI) - lI * OI)]
            }(sI)
          }
          WI.rotation = -sI.wAng, QI = !0
        }
        0 !== sI.coordinatesIndex && (WI.texCoord = sI.coordinatesIndex, QI = !0), QI && (this._wasUsed = !0, RI.extensions || (RI.extensions = {}), RI.extensions[GT] = WI)
      }
    }
    let NT = !1;

    function aT() {
      NT || (NT = !0, iW.RegisterExtension(GT, (() => new uT)))
    }
    aT();
    var oT = sI(43673);
    const PT = "KHR_texture_basisu";
    class yT {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(II) {
        this.name = PT, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      postExportTexture(II, RI) {
        const sI = this._exporter._textures[RI.index],
          WI = sI.source;
        if (void 0 === WI) return;
        const QI = this._exporter._images[WI];
        "image/ktx2" === (QI.mimeType || (0, oT.h)(QI.uri)) && (sI.source = void 0, sI.extensions || (sI.extensions = {}), sI.extensions[PT] = {
          source: WI
        }, this._wasUsed = !0)
      }
    }
    let hT = !1;

    function Ie() {
      hT || (hT = !0, iW.RegisterExtension(PT, (II => new yT(II))))
    }
    Ie();
    const Re = "EXT_texture_webp";
    class se {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(II) {
        this.name = Re, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      postExportTexture(II, RI) {
        const sI = this._exporter._textures[RI.index],
          WI = sI.source;
        if (void 0 === WI) return;
        const QI = this._exporter._images[WI];
        "image/webp" === (QI.mimeType || (0, oT.h)(QI.uri)) && (sI.source = void 0, sI.extensions || (sI.extensions = {}), sI.extensions[Re] = {
          source: WI
        }, this._wasUsed = !0)
      }
    }
    let We = !1;

    function Qe() {
      We || (We = !0, iW.RegisterExtension(Re, (II => new se(II))))
    }
    Qe();
    const Te = "EXT_texture_avif";
    class ee {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(II) {
        this.name = Te, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = II
      }
      dispose() {}
      postExportTexture(II, RI) {
        const sI = this._exporter._textures[RI.index],
          WI = sI.source;
        if (void 0 === WI) return;
        const QI = this._exporter._images[WI];
        "image/avif" === (QI.mimeType || (0, oT.h)(QI.uri)) && (sI.source = void 0, sI.extensions || (sI.extensions = {}), sI.extensions[Te] = {
          source: WI
        }, this._wasUsed = !0)
      }
    }
    let ge = !1;

    function Me() {
      ge || (ge = !0, iW.RegisterExtension(Te, (II => new ee(II))))
    }
    Me();
    class Oe {
      static CreateSTL(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          TI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const OI = function(II, RI, sI) {
            const QI = [3 * II[sI], 3 * II[sI + 1], 3 * II[sI + 2]],
              TI = [new WI.VJ(RI[QI[0]], RI[QI[0] + 2], RI[QI[0] + 1]), new WI.VJ(RI[QI[1]], RI[QI[1] + 2], RI[QI[1] + 1]), new WI.VJ(RI[QI[2]], RI[QI[2] + 2], RI[QI[2] + 1])],
              eI = TI[0].subtract(TI[1]),
              gI = TI[2].subtract(TI[1]);
            return {
              v: TI,
              n: WI.VJ.Cross(gI, eI).normalize()
            }
          },
          AI = function(II, RI, sI, WI) {
            return RI = cI(II, RI, sI.x, WI), RI = cI(II, RI, sI.y, WI), cI(II, RI, sI.z, WI)
          },
          cI = function(II, RI, sI, WI) {
            return II.setFloat32(RI, sI, WI), RI + 4
          },
          JI = function(II) {
            if (gI) {
              let RI = II;
              II instanceof zI.e && (RI = II.FOI);
              const sI = RI.getVerticesData(lI.g.PositionKind, !0, !0);
              if (!sI) return [];
              const QI = WI.VJ.Zero();
              let TI;
              for (TI = 0; TI < sI.length; TI += 3) WI.VJ.TransformCoordinatesFromFloatsToRef(sI[TI], sI[TI + 1], sI[TI + 2], II.computeWorldMatrix(!0), QI).toArray(sI, TI);
              return sI
            }
            return II.getVerticesData(lI.g.PositionKind) || []
          };
        gI && (eI = !0);
        let qI = "",
          XI = 0,
          wI = 0;
        if (QI) {
          for (let sI = 0; sI < II.length; sI++) {
            const RI = II[sI].ceI();
            XI += RI ? RI.length / 3 : 0
          }
          const RI = new ArrayBuffer(84 + 50 * XI);
          qI = new DataView(RI), wI += 80, qI.setUint32(wI, XI, TI), wI += 4
        } else MI || (qI = "solid stlmesh\r\n");
        for (let WI = 0; WI < II.length; WI++) {
          const RI = II[WI];
          !QI && MI && (qI += "solid " + RI.name + "\r\n"), !eI && RI instanceof AW.c && RI.bakeCurrentTransformIntoVertices();
          const sI = JI(RI),
            gI = RI.ceI() || [];
          for (let II = 0; II < gI.length; II += 3) {
            const RI = OI(gI, sI, II);
            QI ? (wI = AI(qI, wI, RI.n, TI), wI = AI(qI, wI, RI.v[0], TI), wI = AI(qI, wI, RI.v[1], TI), wI = AI(qI, wI, RI.v[2], TI), wI += 2) : (qI += "\tfacet normal " + RI.n.x + " " + RI.n.y + " " + RI.n.z + "\r\n", qI += "\t\touter loop\r\n", qI += "\t\t\tvertex " + RI.v[0].x + " " + RI.v[0].y + " " + RI.v[0].z + "\r\n", qI += "\t\t\tvertex " + RI.v[1].x + " " + RI.v[1].y + " " + RI.v[1].z + "\r\n", qI += "\t\t\tvertex " + RI.v[2].x + " " + RI.v[2].y + " " + RI.v[2].z + "\r\n", qI += "\t\tendloop\r\n", qI += "\tendfacet\r\n")
          }!QI && MI && (qI += "endsolid " + name + "\r\n")
        }
        if (QI || MI || (qI += "endsolid stlmesh"), RI) {
          const II = document.createElement("a"),
            RI = new Blob([qI], {
              type: "application/octet-stream"
            });
          II.href = window.URL.createObjectURL(RI), II.download = sI + ".stl", II.click()
        }
        return qI
      }
    }

    function le(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const QI = [];
      for (let TI = 0; TI < II.length / sI; TI++) {
        const eI = II[TI * sI] * (WI ? -1 : 1),
          gI = II[TI * sI + 1],
          MI = II[TI * sI + 2];
        QI.push(`(${eI.toPrecision(RI.precision)}, ${gI.toPrecision(RI.precision)}, ${MI.toPrecision(RI.precision)})`)
      }
      return QI.join(", ")
    }

    function Ae(II, RI) {
      const sI = [];
      for (let WI = 0; WI < II.length / 2; WI++) {
        const QI = II[2 * WI],
          TI = II[2 * WI + 1];
        sI.push(`(${QI.toPrecision(RI.precision)}, ${(1-TI).toPrecision(RI.precision)})`)
      }
      return sI.join(", ")
    }

    function ce(II, RI, sI, WI) {
      const QI = II.getVerticesData(lI.g.PositionKind),
        TI = II.getVerticesData(lI.g.NormalKind);
      if (QI && TI) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${sI}"\n\t\tint[] faceVertexCounts = [${function(II){const RI=II.ceI()?.length?II.getTotalIndices():II.getTotalVertices();return Array(RI/3).fill(3).join(", ")}(II)}]\n\t\tint[] faceVertexIndices = [${function(II){const RI=II.ceI(),sI=RI?.length??II.getTotalVertices(),WI=[];if(null!==RI)for(let QI=0;QI<sI;QI++)WI.push(RI[QI]);else for(let QI=0;QI<sI;QI++)WI.push(QI);return WI.join(", ")}(II)}]\n\t\tnormal3f[] normals = [${le(TI,RI,void 0,WI)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${le(QI,RI,void 0,WI)}]\n        ${function(II,RI){let sI="";for(let QI=0;QI<4;QI++){const WI=QI>0?QI:"",TI=II.getVerticesData(lI.g.UVKind+(WI?WI+1:""));TI&&(sI+=`\n\t\ttexCoord2f[] primvars:st${WI} = [${Ae(TI,RI)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const WI=II.getVerticesData(lI.g.ColorKind);return WI&&(sI+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        le(WI, RI, WI.length / II.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),sI}(II,RI)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function ze(II, RI, sI, WI) {
      return `\n        def "Geometry"\n        {\n        ${ce(II,RI,sI,WI)}\n        }\n        `
    }

    function Je(II) {
      let RI = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return RI += II, fflate.strToU8(RI)
    }

    function qe(II) {
      const RI = II.m;
      return `( ${Xe(RI,0)}, ${Xe(RI,4)}, ${Xe(RI,8)}, ${Xe(RI,12)} )`
    }

    function Xe(II, RI) {
      return `(${II[RI+0]}, ${II[RI+1]}, ${II[RI+2]}, ${II[RI+3]})`
    }

    function we(II, RI) {
      const sI = "Object_" + II.uniqueId,
        WI = qe(RI);
      return `def Xform "${sI}" (\n\tprepend references = @./geometries/Geometry_${II.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${WI}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${II.material.uniqueId}>\n}\n\n`
    }

    function Ee(II) {
      switch (II) {
        case HI.b.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case HI.b.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case HI.b.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function ke(II) {
      return `(${II.x}, ${II.y})`
    }

    function be(II) {
      return `(${II.r}, ${II.g}, ${II.b})`
    }

    function xe(II) {
      return "image/jpeg" === II || "image/png" === II
    }

    function Se(II, RI, sI, QI, TI, eI) {
      const gI = II.getInternalTexture().uniqueId + "_" + II.invertY,
        OI = II.mimeType || (0, MI.b)(II.getInternalTexture()?.url ?? ""),
        lI = xe(OI) ? OI : "image/png",
        AI = "image/jpeg" === lI ? "jpg" : "png";
      TI[gI] = {
        texture: II,
        mimeType: lI,
        ext: AI
      };
      const cI = II.coordinatesIndex > 0 ? "st" + II.coordinatesIndex : "st",
        zI = new WI.Vector2(II.uScale, II.vScale),
        JI = new WI.Vector2(II.uOffset, II.vOffset),
        qI = II.wAng,
        XI = Math.sin(qI),
        wI = Math.cos(qI);
      return JI.y = 1 - JI.y - zI.y, JI.x += XI * zI.x, JI.y += (1 - wI) * zI.y, `\n    def Shader "PrimvarReader_${sI}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${cI}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${sI}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${RI.uniqueId}/PrimvarReader_${sI}.outputs:result>\n        float inputs:rotation = ${(qI*(180/Math.PI)).toFixed(eI.precision)}\n        float2 inputs:scale = ${ke(zI)}\n        float2 inputs:translation = ${ke(JI)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${II.uniqueId}_${sI}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${gI}.${AI}@\n        float2 inputs:st.connect = </Root/Materials/Material_${RI.uniqueId}/Transform2d_${sI}.outputs:result>\n        ${QI?"float4 inputs:scale = "+function(II){return`(${II.r}, ${II.g}, ${II.b}, 1.0)`}(QI):""}\n        token inputs:sourceColorSpace = "${II.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${Ee(II.wrapU)}"\n        token inputs:wrapT = "${Ee(II.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${RI.needAlphaBlending()||RI.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function He(II, RI, sI) {
      const WI = "\t\t\t",
        QI = [],
        TI = [],
        {
          diffuseMap: eI,
          diffuse: gI,
          alphaCutOff: MI,
          emissiveMap: OI,
          emissive: lI,
          normalMap: AI,
          roughnessMap: cI,
          roughnessChannel: zI,
          roughness: JI,
          metalnessMap: qI,
          metalnessChannel: wI,
          metalness: EI,
          aoMap: kI,
          aoMapChannel: bI,
          aoMapIntensity: xI,
          alphaMap: SI,
          ior: HI,
          clearCoatEnabled: pI,
          clearCoat: vI,
          clearCoatMap: KI,
          clearCoatRoughness: rI,
          clearCoatRoughnessMap: dI
        } = function(II) {
          const RI = {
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
          return II instanceof gW.StandardMaterial ? {
            ...RI,
            diffuseMap: II.diffuseTexture,
            diffuse: II.diffuseColor,
            alphaCutOff: II.alphaCutOff,
            emissiveMap: II.emissiveTexture,
            emissive: II.emissiveColor,
            roughness: 1,
            alphaMap: II.opacityTexture
          } : II instanceof SR ? {
            ...RI,
            diffuseMap: II._albedoTexture,
            diffuse: II._albedoColor,
            alphaCutOff: II._alphaCutOff,
            emissiveMap: II._emissiveTexture,
            emissive: II._emissiveColor,
            normalMap: II._bumpTexture,
            roughnessMap: II._metallicTexture,
            roughnessChannel: II._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: II._roughness ?? 1,
            metalnessMap: II._metallicTexture,
            metalnessChannel: II._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: II._metallic ?? 0,
            aoMap: II._ambientTexture,
            aoMapChannel: II._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: II._ambientTextureStrength,
            alphaMap: II._opacityTexture,
            ior: II.subSurface.indexOfRefraction,
            clearCoatEnabled: II.clearCoat.isEnabled,
            clearCoat: II.clearCoat.intensity,
            clearCoatMap: II.clearCoat.texture,
            clearCoatRoughness: II.clearCoat.roughness,
            clearCoatRoughnessMap: II.clearCoat.useRoughnessFromMainTexture ? II.clearCoat.texture : II.clearCoat.textureRoughness
          } : RI
        }(II);
      return null !== eI ? (QI.push(`${WI}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${eI.uniqueId}_diffuse.outputs:rgb>`), II.needAlphaBlending() ? QI.push(`${WI}float inputs:opacity.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${eI.uniqueId}_diffuse.outputs:a>`) : II.needAlphaTesting() && (QI.push(`${WI}float inputs:opacity.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${eI.uniqueId}_diffuse.outputs:a>`), QI.push(`${WI}float inputs:opacityThreshold = ${MI}`)), TI.push(Se(eI, II, "diffuse", gI, RI, sI))) : QI.push(`${WI}color3f inputs:diffuseColor = ${be(gI||XI.Color3.White())}`), null !== OI ? (QI.push(`${WI}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${OI.uniqueId}_emissive.outputs:rgb>`), TI.push(Se(OI, II, "emissive", lI, RI, sI))) : lI && lI.toLuminance() > 0 && QI.push(`${WI}color3f inputs:emissiveColor = ${be(lI)}`), null !== AI && (QI.push(`${WI}normal3f inputs:normal.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${AI.uniqueId}_normal.outputs:rgb>`), TI.push(Se(AI, II, "normal", null, RI, sI))), null !== kI && (QI.push(`${WI}float inputs:occlusion.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${kI.uniqueId}_occlusion.outputs:${bI}>`), TI.push(Se(kI, II, "occlusion", new XI.Color3(xI, xI, xI), RI, sI))), null !== cI ? (QI.push(`${WI}float inputs:roughness.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${cI.uniqueId}_roughness.outputs:${zI}>`), TI.push(Se(cI, II, "roughness", new XI.Color3(JI, JI, JI), RI, sI))) : QI.push(`${WI}float inputs:roughness = ${JI}`), null !== qI ? (QI.push(`${WI}float inputs:metallic.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${qI.uniqueId}_metallic.outputs:${wI}>`), TI.push(Se(qI, II, "metallic", new XI.Color3(EI, EI, EI), RI, sI))) : QI.push(`${WI}float inputs:metallic = ${EI}`), null !== SI ? (QI.push(`${WI}float inputs:opacity.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${SI.uniqueId}_opacity.outputs:r>`), QI.push(`${WI}float inputs:opacityThreshold = 0.0001`), TI.push(Se(SI, II, "opacity", null, RI, sI))) : QI.push(`${WI}float inputs:opacity = ${II.alpha}`), pI && (null !== KI ? (QI.push(`${WI}float inputs:clearcoat.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${KI.uniqueId}_clearcoat.outputs:r>`), TI.push(Se(KI, II, "clearcoat", new XI.Color3(vI, vI, vI), RI, sI))) : QI.push(`${WI}float inputs:clearcoat = ${vI}`), null !== dI ? (QI.push(`${WI}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${II.uniqueId}/Texture_${dI.uniqueId}_clearcoatRoughness.outputs:g>`), TI.push(Se(dI, II, "clearcoatRoughness", new XI.Color3(rI, rI, rI), RI, sI))) : QI.push(`${WI}float inputs:clearcoatRoughness = ${rI}`)), QI.push(`${WI}float inputs:ior = ${HI}`), `\n\tdef Material "Material_${II.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${QI.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${II.uniqueId}/PreviewSurface.outputs:surface>\n\n${TI.join("\n")}\n\n\t}\n`
    }

    function pe(II) {
      II.computeWorldMatrix(!0);
      const RI = II.getWorldMatrix().clone(),
        sI = II.rU().useRightHandedSystem;
      let WI = II.material?._getEffectiveOrientation(II) ?? II.sideOrientation,
        eI = !sI,
        gI = II.parent;
      for (; gI;) {
        if (ms(gI, sI) && null === gI.parent) {
          sI || (RI.multiplyToRef(gI.getWorldMatrix().invert(), RI), WI = WI === TI.d.ClockWiseSideOrientation ? TI.d.CounterClockWiseSideOrientation : TI.d.ClockWiseSideOrientation), eI = !1;
          break
        }
        gI = gI.parent
      }
      return RI.determinant() < 0 && QI.Tools.Warn(`Mesh ${II.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: RI,
        windingOrder: WI === TI.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: eI
      }
    }
    async function ve(II, RI, sI) {
      const TI = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...RI
      };
      "undefined" === typeof fflate && await QI.Tools.LoadScriptAsync(TI.fflateUrl);
      const eI = {};
      eI[TI.modelFileName] = null;
      let gI = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      gI += function(II) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===II.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${II.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${II.planeAnchoringAlignment}"`:""}\n            `
      }(TI);
      const MI = {};
      for (const WI of II.meshes) {
        if (0 === WI.getTotalVertices()) continue;
        const II = WI,
          RI = II.geometry,
          OI = II.material;
        if (!OI || !RI || sI && !sI(II)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(OI.getClassName())) {
          const sI = "geometries/Geometry_" + RI.uniqueId + ".usda",
            {
              matrix: WI,
              windingOrder: QI,
              convertToRightHanded: lI
            } = pe(II);
          if (!(sI in eI)) {
            const II = ze(RI, TI, QI, lI);
            eI[sI] = Je(II)
          }
          OI.uniqueId in MI || (MI[OI.uniqueId] = OI), gI += we(II, WI)
        } else QI.Tools.Warn("USDZExportAsync does not support this material type: " + OI.getClassName())
      }
      II.activeCamera && TI.exportCamera && (gI += function(II, RI) {
        const sI = "Camera_" + II.uniqueId,
          QI = qe(WI.Matrix.RotationY(Math.PI).multiply(II.getWorldMatrix()));
        if (II.mode === HI.b.ORTHOGRAPHIC_CAMERA) return `def Camera "${sI}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${QI}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${II.minZ.toPrecision(RI.precision)}, ${II.maxZ.toPrecision(RI.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(II.orthoLeft||1)+Math.abs(II.orthoRight||1))).toPrecision(RI.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(II.orthoTop||1)+Math.abs(II.orthoBottom||1))).toPrecision(RI.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const WI = II.iJ().getAspectRatio(II),
            TI = RI.cameraSensorWidth || 35;
          return `def Camera "${sI}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${QI}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${II.minZ.toPrecision(RI.precision)}, ${II.maxZ.toPrecision(RI.precision)})\n\t\t\tfloat focalLength = ${(TI/(2*Math.tan(.5*II.fov))).toPrecision(RI.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(TI*WI).toPrecision(RI.precision)}\n\t\t\tfloat verticalAperture = ${(TI/WI).toPrecision(RI.precision)}            \n\t\t}\n\t\n\t`
        }
      }(II.activeCamera, TI)), gI += "\n            }\n        }";
      const OI = {};
      gI += function(II, RI, sI) {
        const WI = [];
        for (const QI in II) {
          const TI = II[QI];
          WI.push(He(TI, RI, sI))
        }
        return `\n    def "Materials"\n{\n${WI.join("")}\n}\n\n`
      }(MI, OI, TI), gI += "\n    }", eI[TI.modelFileName] = fflate.strToU8(gI);
      for (const WI in OI) {
        const {
          texture: II,
          ext: RI,
          mimeType: sI
        } = OI[WI], QI = await Es(II);
        if (QI && xe(QI.mimeType) && QI.mimeType === sI) eI[`textures/Texture_${WI}.${RI}`] = new Uint8Array(QI.data);
        else {
          const QI = II.getSize(),
            TI = await (0, bI.e)(II),
            gI = await pI.DumpTools.DumpDataAsync(QI.width, QI.height, TI, sI, void 0, !1, !0);
          eI[`textures/Texture_${WI}.${RI}`] = new Uint8Array(gI).slice()
        }
      }
      let lI = 0;
      for (const WI in eI) {
        const II = eI[WI];
        if (!II) continue;
        lI += 34 + WI.length;
        const RI = 63 & lI;
        if (4 !== RI) {
          const sI = new Uint8Array(64 - RI);
          eI[WI] = [II, {
            extra: {
              12345: sI
            }
          }]
        }
        lI = II.length
      }
      return fflate.zipSync(eI, {
        level: 0
      })
    }
    var Ke = sI(44709);
    class re {
      static Export(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (!II || 0 === II.bones.length) throw new Error("Invalid or empty skeleton provided");
        let WI = RI;
        RI && 0 !== RI.length || (WI = II.animations.map((II => II.name)));
        let QI = null;
        for (const OI of WI) {
          const RI = II.getAnimationRange(OI);
          RI && (QI = QI ? new Ke.e("animation-range", Math.min(QI.from, RI.from), Math.max(QI.to, RI.to)) : RI)
        }
        if (!QI && (II.animations.length > 0 && (QI = II.getAnimationRange(II.animations[0].name)), !QI)) throw new Error("No animation range found in skeleton");
        const TI = sI || 1 / (II.animations[0]?.framePerSecond || 30),
          eI = this._BuildBoneHierarchy(II, WI);
        let gI = 0;
        for (const OI of eI) OI.positionKeys.length > 0 && (gI = Math.max(gI, OI.positionKeys.length)), OI.rotationKeys.length > 0 && (gI = Math.max(gI, OI.rotationKeys.length));
        0 === gI && (gI = Math.floor((QI.to - QI.from) / TI) + 1);
        let MI = "";
        return MI += "HIERARCHY\n", MI += this._ExportHierarchy(eI, 0), MI += "MOTION\n", MI += `Frames: ${gI}\n`, MI += `Frame Time: ${TI.toFixed(6)}\n`, MI += this._ExportMotionData(eI, gI, 0, WI), MI
      }
      static _BuildBoneHierarchy(II, RI) {
        const sI = new Map,
          WI = [];
        for (const QI of II.bones) {
          const II = {
            bone: QI,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          sI.set(QI, II)
        }
        for (const QI of II.bones) {
          const II = sI.get(QI);
          if (QI.animations.length > 0)
            for (const sI of QI.animations) RI.includes(sI.name) && ("position" === sI.targetProperty ? (II.hasPositionChannels = !0, II.positionKeys.push(...sI.getKeys())) : "rotationQuaternion" === sI.targetProperty && (II.hasRotationChannels = !0, II.rotationKeys.push(...sI.getKeys())));
          if (QI.getParent()) {
            const RI = sI.get(QI.getParent());
            RI && RI.children.push(II)
          } else WI.push(II)
        }
        return WI
      }
      static _ExportHierarchy(II, RI) {
        let sI = "";
        const WI = "    ".repeat(RI);
        for (const QI of II) {
          const II = QI.bone;
          if (this._IsEndSite(QI)) {
            sI += `${WI}End Site\n`, sI += `${WI}{\n`;
            const RI = this._GetBoneOffset(II);
            sI += `${WI}    OFFSET ${RI.x.toFixed(6)} ${RI.y.toFixed(6)} ${RI.z.toFixed(6)}\n`, sI += `${WI}}\n`
          } else {
            sI += `${0===RI?"ROOT":`${WI}JOINT`} ${II.name}\n`, sI += `${WI}{\n`;
            const TI = this._GetBoneOffset(II);
            sI += `${WI}    OFFSET ${TI.x.toFixed(6)} ${TI.y.toFixed(6)} ${TI.z.toFixed(6)}\n`;
            const eI = [];
            QI.hasPositionChannels && eI.push("Xposition", "Yposition", "Zposition"), QI.hasRotationChannels && eI.push("Zrotation", "Xrotation", "Yrotation"), eI.length > 0 && (sI += `${WI}    CHANNELS ${eI.length} ${eI.join(" ")}\n`), QI.children.length > 0 && (sI += this._ExportHierarchy(QI.children, RI + 1)), sI += `${WI}}\n`
          }
        }
        return sI
      }
      static _IsEndSite(II) {
        return 0 === II.children.length
      }
      static _GetBoneOffset(II) {
        try {
          if (!II.getParent()) return II.getRestMatrix().getTranslation();
          return II.getLocalMatrix().getTranslation()
        } catch (RI) {
          return WI.VJ.Zero()
        }
      }
      static _ExportMotionData(II, RI, sI, WI) {
        let QI = "";
        for (let TI = 0; TI < RI; TI++) {
          const RI = [];
          this._CollectFrameValues(II, TI + sI, RI, WI), QI += RI.map((II => II.toFixed(6))).join(" ") + "\n"
        }
        return QI
      }
      static _CollectFrameValues(II, RI, sI, WI) {
        for (const QI of II)
          if (!this._IsEndSite(QI)) {
            if (QI.hasPositionChannels) {
              const II = this._GetPositionAtFrameIndex(QI.positionKeys, RI);
              sI.push(II.x, II.y, II.z)
            }
            if (QI.hasRotationChannels) {
              const II = this._GetRotationAtFrameIndex(QI.rotationKeys, RI),
                WI = this._QuaternionToEuler(II);
              sI.push(WI.z, WI.x, WI.y)
            }
            QI.children.length > 0 && this._CollectFrameValues(QI.children, RI, sI, WI)
          }
      }
      static _GetPositionAtFrameIndex(II, RI) {
        if (0 === II.length) return WI.VJ.Zero();
        return II[Math.max(0, Math.min(RI, II.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(II, RI) {
        if (0 === II.length) return WI.Quaternion.Identity();
        return II[Math.max(0, Math.min(RI, II.length - 1))].value.clone()
      }
      static _QuaternionToEuler(II) {
        const RI = new WI.Matrix;
        II.toRotationMatrix(RI);
        const sI = RI.m;
        let TI, eI, gI;
        const MI = Math.sqrt(sI[0] * sI[0] + sI[1] * sI[1]);
        return MI > Fs.c ? (TI = Math.atan2(sI[6], sI[10]), eI = Math.atan2(-sI[2], MI), gI = Math.atan2(sI[1], sI[0])) : (TI = Math.atan2(-sI[9], sI[5]), eI = Math.atan2(-sI[2], MI), gI = 0), new WI.VJ(QI.Tools.ToDegrees(TI), QI.Tools.ToDegrees(eI), QI.Tools.ToDegrees(gI))
      }
    }

    function de(II) {
      return "string" === typeof II?.name
    }
    const je = Symbol("__xml:meta$__"),
      ne = Symbol("__xml:name$__");

    function Ze(II, RI) {
      Object.prototype.hasOwnProperty.call(II.metadata, je) || (II.metadata[je] = []), II.metadata[je].push(RI)
    }

    function Le(II) {
      return (RI, sI) => {
        RI[ne] = II
      }
    }

    function Ce() {
      return (II, RI) => Ze(RI, {
        kind: "none",
        prop: String(RI.name),
        ignore: !0
      })
    }

    function Fe(II) {
      return (RI, sI) => Ze(sI, {
        kind: "attr",
        prop: String(sI.name),
        ...II
      })
    }

    function ie(II) {
      return (RI, sI) => Ze(sI, {
        kind: "elem",
        prop: String(sI.name),
        ...II
      })
    }

    function me(II) {
      const RI = "function" === typeof II ? II : II?.constructor,
        sI = RI?.[Symbol.metadata];
      if (!sI) return [];
      const WI = [];
      let QI = sI;
      for (; QI;) Object.prototype.hasOwnProperty.call(QI, je) && WI.push(...QI[je]), QI = Object.getPrototypeOf(QI);
      return WI
    }

    function Ve(II) {
      const RI = II?.constructor?.[ne];
      return RI || void 0
    }

    function De(II) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(II)
    }

    function Be(II) {
      if (de(II)) return II;
      const RI = (II ?? "").trim();
      if (!RI) return {
        name: ""
      };
      const sI = RI.indexOf(":");
      if (-1 === sI) return {
        name: RI
      };
      if (-1 !== RI.indexOf(":", sI + 1)) return {
        name: RI
      };
      const WI = RI.slice(0, sI),
        QI = RI.slice(sI + 1);
      return De(WI) && De(QI) ? {
        ns: WI,
        name: QI
      } : {
        name: RI
      }
    }

    function te(II, RI) {
      return RI ? `${RI}:${II}` : II
    }
    const fe = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      Ye = Object.freeze({
        number: fe
      });

    function Ue(II) {
      const RI = II?.eps ?? fe.eps;
      return {
        eps: RI,
        maxDecimalsCap: II?.maxDecimalsCap ?? fe.maxDecimalsCap,
        trimTrailingZeros: II?.trimTrailingZeros ?? fe.trimTrailingZeros,
        fixedDecimals: II?.fixedDecimals,
        allowScientific: II?.allowScientific ?? fe.allowScientific,
        snapNearZero: II?.snapNearZero ?? fe.snapNearZero,
        zeroThreshold: II?.zeroThreshold ?? RI,
        perAttributeEps: II?.perAttributeEps
      }
    }

    function Ge(II) {
      return {
        number: Ue(II?.number)
      }
    }
    class ue {
      constructor(II) {
        if (this.o = II, this._o = II.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(II) {
        if (!Number.isFinite(II)) throw new Error(`Cannot format non-finite number: ${II}`);
        const RI = this._o,
          sI = this._clampInt(RI.maxDecimalsCap ?? 15, 0, 20),
          WI = RI.trimTrailingZeros ?? !0,
          QI = RI.snapNearZero ?? !0,
          TI = RI.zeroThreshold ?? RI.eps,
          eI = 1 / RI.eps;
        let gI, MI = Math.round(II * eI) / eI;
        if (Object.is(MI, -0) && (MI = 0), QI && Math.abs(MI) <= TI && (MI = 0), gI = void 0 !== RI.fixedDecimals ? this._clampInt(RI.fixedDecimals, 0, sI) : this._clampInt(Math.ceil(-Math.log10(RI.eps)), 0, sI), RI.allowScientific, 0 === gI) return String(Math.trunc(MI));
        let OI = MI.toFixed(gI);
        if (WI && void 0 === RI.fixedDecimals && (OI = OI.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(OI)) throw new Error(`Scientific notation not allowed in XML output: ${OI}`);
        return OI
      }
      _clampInt(II, RI, sI) {
        return Number.isFinite(II) ? (II = Math.trunc(II), Math.max(RI, Math.min(sI, II))) : RI
      }
    }

    function Ne(II) {
      return II instanceof Date
    }

    function ae(II) {
      return "string" === typeof II
    }

    function oe(II) {
      return "string" === typeof II || "number" === typeof II || "boolean" === typeof II || "bigint" === typeof II || Ne(II)
    }

    function Pe(II) {
      return "number" === typeof II || "boolean" === typeof II || "bigint" === typeof II || Ne(II)
    }
    class ye {
      constructor(II, RI) {
        this._ns = new Map, this._prefixCount = 0, this._builder = II, this._format = Ge(RI), this._nFmt = new ue(this._format)
      }
      withNamespace() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        for (const WI of RI) this._assignNamespace(WI);
        return this
      }
      serialize(II, RI) {
        if (!(RI = RI ?? Ve(II))) throw new Error("can not find name for given object");
        const sI = Be(RI);
        sI.ns && this._assignNamespace(sI.ns, "xmlns"), this._gatherNamespaces(II, new WeakSet);
        const WI = this._builder.ele(null, sI.name);
        for (const [QI, TI] of Array.from(this._ns.entries())) WI.att("xmlns", TI, QI);
        this._writeObjectContent(WI, II, (new WeakSet).add(II)), this._builder.end()
      }
      _writeObject(II, RI, sI) {
        if (sI.has(RI)) return;
        if (sI.add(RI), Array.isArray(RI)) {
          for (const WI of RI) Pe(WI) || (ae(WI) ? this._builder.text(WI) : this._writeObject(II, WI, sI));
          return
        }
        const WI = Ve(RI);
        if (!WI) return;
        const QI = Be(WI),
          TI = this._getPrefix(QI),
          eI = te(QI.name, TI);
        II.ele(null, eI), this._writeObjectContent(II, RI, sI), this._builder.end()
      }
      _getPrefix(II) {
        if (II.ns) {
          const RI = this._ns.get(II.ns.toLowerCase());
          if ("xmlns" !== RI) return RI
        }
      }
      _writeObjectContent(II, RI, sI) {
        const WI = me(RI) ?? [],
          QI = new Map;
        for (const eI of WI) {
          const II = QI.get(eI.prop) ?? [];
          II.push(eI), QI.set(eI.prop, II)
        }
        const TI = Object.keys(RI).sort(((II, RI) => {
          const sI = (QI.get(II) ?? []).some((II => "attr" === II.kind));
          return sI === (QI.get(RI) ?? []).some((II => "attr" === II.kind)) ? 0 : sI ? -1 : 1
        }));
        for (const eI of TI) {
          const WI = RI[eI];
          if (null === WI || void 0 === WI) continue;
          const TI = QI.get(eI);
          if (TI) {
            if (TI.some((II => !0 === II.ignore || "none" === II.kind))) continue;
            for (const RI of TI) {
              const sI = RI.name ?? RI.prop.toLowerCase();
              if (sI) switch (RI.kind) {
                case "attr": {
                  let QI = null;
                  if ("number" === typeof WI && this._nFmt && (QI = this._nFmt.toString(WI)), RI.formatter) {
                    QI = new RI.formatter(this._format).toString(WI)
                  }
                  if (QI = QI ?? WI.toString(), QI) {
                    const RI = Be(sI),
                      WI = this._getPrefix(RI),
                      TI = te(RI.name, WI);
                    II.att(null, TI, QI)
                  }
                  break
                }
              }
            }
          } else Pe(WI) || (ae(WI) ? this._builder.text(WI) : this._writeObject(II, WI, sI))
        }
      }
      _gatherNamespaces(II, RI) {
        if (RI.has(II)) return;
        if (RI.add(II), Array.isArray(II)) {
          for (const sI of II) oe(sI) || this._gatherNamespaces(sI, RI);
          return
        }
        const sI = Ve(II);
        sI && this._assignNamespace(sI);
        const WI = me(II) ?? [],
          QI = new Map;
        for (const eI of WI) {
          const II = QI.get(eI.prop) ?? [];
          II.push(eI), QI.set(eI.prop, II)
        }
        const TI = [];
        for (const eI of Object.keys(II)) {
          const RI = II[eI];
          if (null === RI || void 0 === RI) continue;
          const sI = QI.get(eI);
          if (sI) {
            if (sI.some((II => !0 === II.ignore || "none" === II.kind))) continue;
            for (const II of sI) II.name && this._assignNamespace(II.name)
          }
          TI.push(RI)
        }
        for (const eI of TI) oe(eI) || this._gatherNamespaces(eI, RI)
      }
      _assignNamespace(II, RI) {
        const sI = Be(II);
        if (sI?.ns) {
          const II = sI.ns.toLowerCase();
          this._ns.get(II) || this._ns.set(II, RI ?? this._buildNsPrefix(II))
        } else if ("xmlns" === RI) {
          const II = sI.name.toLowerCase();
          this._ns.get(II) || this._ns.set(II, RI ?? this._buildNsPrefix(II))
        }
      }
      _buildNsPrefix(II) {
        let RI, sI = !1;
        do {
          RI = "ns" + this._prefixCount++;
          for (const II of Array.from(this._ns.values()))
            if (II === RI) {
              sI = !0;
              break
            }
        } while (sI);
        return RI
      }
    }
    class he {}
    var Ig;
    he.OpenTag = "<", he.CloseTag = ">", he.Slash = "/", he.Question = "?", he.Quote = '"', he.Equal = "=", he.Space = " ", he.Semicolon = ":", he.Dec = "<?xml", he.Xml = "xml", he.Xmlns = "xmlns", he.Xsi = "xsi", he.VersionKeyword = "version", he.EncodingKeyword = "encoding", he.StandaloneKeyword = "standalone",
      function(II) {
        II[II.Declaration = 0] = "Declaration", II[II.Tag = 1] = "Tag", II[II.Attribute = 2] = "Attribute", II[II.Text = 3] = "Text"
      }(Ig || (Ig = {}));
    class Rg {
      constructor(II) {
        this._ctxStack = [], this._d = 0, this._w = II
      }
      dec(II, RI, sI) {
        return this._w.write(he.Dec), this._writeAttStr(he.VersionKeyword, II), RI && this._writeAttStr(he.EncodingKeyword, RI), void 0 !== sI && this._writeAttStr(he.StandaloneKeyword, sI ? "yes" : "no"), this._w.write(he.Question, he.CloseTag), this
      }
      att(II, RI, sI) {
        const WI = this._peekContext();
        if (!WI) throw new Error("att() without open element");
        if (WI.closed) throw new Error(`att() after start tag closed for <${WI.name}>`);
        if (this._isXmlnsDecl(II, RI)) {
          if (RI === he.Xmlns) WI.defaultNs = sI, this._registerNamespace(WI, "", sI), this._writeAttStr(he.Xmlns, sI);
          else if (II) this._registerNamespace(WI, RI, sI), this._writeAttStr(`${II}:${RI}`, sI);
          else {
            const II = RI.slice(6);
            this._registerNamespace(WI, II, sI), this._writeAttStr(RI, sI)
          }
          return WI.lastToken = Ig.Attribute, this
        }
        let QI = RI;
        if (II) {
          QI = `${this._ensurePrefixDeclared(WI,II)}:${RI}`
        }
        return WI.lastToken = Ig.Attribute, this._writeAttStr(QI, sI), this
      }
      ele(II, RI) {
        const sI = this._peekContext();
        sI && this._closeOpenTagIfNeeded(sI);
        let WI = RI;
        if (II) {
          WI = `${this._lookupPrefix(II)??II}:${RI}`
        }
        return this._pushContext(WI, ++this._d), this._w.write(he.OpenTag, WI), this
      }
      text(II) {
        const RI = this._peekContext();
        if (!RI) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(RI), RI.lastToken = Ig.Text, this._w.write(this._escText(II)), this
      }
      end() {
        const II = this._popContext();
        return II && (this._d--, II.closed ? this._w.write(he.OpenTag, he.Slash, II.name, he.CloseTag) : this._w.write(he.Slash, he.CloseTag)), this
      }
      _pushContext(II, RI) {
        const sI = new Rg.Context(II, RI);
        return this._ctxStack.push(sI), sI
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
      _writeAttStr(II, RI) {
        this._w.write(he.Space, II, he.Equal, he.Quote, this._escAttr(RI), he.Quote)
      }
      _lookupPrefix(II) {
        let RI = this._ctxStack.length - 1;
        if (RI >= 0)
          do {
            const sI = this._ctxStack[RI--],
              WI = sI.ns2prefix?.get(II);
            if (WI) return WI
          } while (RI >= 0)
      }
      _escText(II) {
        return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(II) {
        return this._escText(II).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(II, RI) {
        if (II) return II === he.Xmlns;
        const sI = RI.length,
          WI = he.Xmlns.length;
        return sI >= WI && (RI.startsWith(he.Xmlns) && (RI.length == WI || RI[WI] == he.Semicolon))
      }
      _registerNamespace(II, RI, sI) {
        if (RI === he.Xml || RI === he.Xmlns) throw new Error(`reserved prefix '${RI}'`);
        const WI = II.prefix2ns.get(RI);
        if (WI && WI !== sI) throw new Error(`prefix '${RI}' already bound to a different namespace`);
        II.ns2prefix.get(sI) || II.ns2prefix.set(sI, RI), II.prefix2ns.set(RI, sI)
      }
      _allocPrefix(II) {
        let RI = 1;
        for (;;) {
          const sI = "ns" + RI++;
          if (!II.prefix2ns.has(sI)) return sI
        }
      }
      _ensurePrefixDeclared(II, RI) {
        const sI = this._lookupPrefix(RI);
        if (sI) return sI;
        if (II.closed) throw new Error(`can not declare namespace after start tag closed for <${II.name}>`);
        const WI = this._allocPrefix(II);
        return this._writeAttStr(`${he.Xmlns}:${WI}`, RI), this._registerNamespace(II, WI, RI), WI
      }
      _closeOpenTagIfNeeded(II) {
        II.closed || (this._w.write(he.CloseTag), II.closed = !0)
      }
    }
    Rg.Context = class {
      constructor(II, RI) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = II, this.depth = RI
      }
    };
    class sg {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        if (0 === RI.length) return this;
        const WI = RI.join("");
        return this._chunks.push(WI), this.count += WI.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Wg {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = II, this._opts = RI, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        if (0 === RI.length) return this;
        const WI = RI.join("");
        if (0 === WI.length) return this;
        this._pending += WI, this._pendingChars += WI.length;
        const QI = this._opts.flushChars ?? 65536;
        return this._pendingChars >= QI && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const II = this._encoder.encode(this._pending);
        return this._sink.push(II), this.count += II.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const Qg = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Tg = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var eg, gg;
    ! function(II) {
      II.micron = "micron", II.millimeter = "millimeter", II.centimeter = "centimeter", II.inch = "inch", II.foot = "foot", II.meter = "meter"
    }(eg || (eg = {})),
    function(II) {
      II.model = "model", II.solidsupport = "solidsupport", II.support = "support", II.surface = "surface", II.other = "other"
    }(gg || (gg = {}));
    const Mg = "http://schemas.openxmlformats.org/package/2006/content-types",
      Og = "http://schemas.openxmlformats.org/package/2006/relationships";
    var lg;
    ! function(II) {
      II.Relationships = "application/vnd.openxmlformats-package.relationships+xml", II.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", II.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", II.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", II.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", II.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", II.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", II.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", II.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", II.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", II.Png = "image/png", II.Jpeg = "image/jpeg", II.Tiff = "image/tiff", II.Xml = "application/xml"
    }(lg || (lg = {}));
    const Ag = "_rels/",
      cg = "3D/",
      zg = "3dmodel.model",
      Jg = ".rels",
      qg = "[Content_Types].xml";
    class Xg {
      static IsKnown(II) {
        return Xg.Known.has(II)
      }
      static IsThreeDimModel(II) {
        return II === Xg.ThreeDimModel
      }
    }
    Xg.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", Xg.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", Xg.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", Xg.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", Xg.Known = new Set([Xg.ThreeDimModel, Xg.Thumbnail, Xg.PrintTicket, Xg.MustPreserve]);
    let wg = (() => {
        let II, RI, sI = [Le({
            ns: Mg,
            name: "Types"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.items = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfContentTypes"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      Eg = (() => {
        let II, RI, sI, WI, QI = [Le({
            ns: Mg,
            name: "Default"
          })],
          TI = [],
          eI = [],
          gI = [],
          MI = [],
          OI = [];
        RI = class {
          constructor(II, RI) {
            this.ext = (0, vI.l)(this, eI, void 0), this.ct = ((0, vI.l)(this, gI), (0, vI.l)(this, MI, void 0)), (0, vI.l)(this, OI), this.ext = II, this.ct = RI
          }
        };
        return (0, vI.n)(RI, "ThreeMfContentType"), (() => {
          const lI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: {
              ns: Mg,
              name: "Extension"
            }
          })], WI = [Fe({
            name: {
              ns: Mg,
              name: "ContentType"
            }
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: II => "ext" in II,
              get: II => II.ext,
              set: (II, RI) => {
                II.ext = RI
              }
            },
            metadata: lI
          }, eI, gI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: II => "ct" in II,
              get: II => II.ct,
              set: (II, RI) => {
                II.ct = RI
              }
            },
            metadata: lI
          }, MI, OI), (0, vI.k)(null, II = {
            value: RI
          }, QI, {
            kind: "class",
            name: RI.name,
            metadata: lI
          }, null, TI), RI = II.value, lI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lI
          }), (0, vI.l)(RI, TI)
        })(), RI
      })(),
      kg = (() => {
        let II, RI, sI = [Le({
            ns: Og,
            name: "Relationships"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.items = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfRelationships"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      bg = (() => {
        let II, RI, sI, WI, QI, TI = [Le({
            ns: Og,
            name: "Relationship"
          })],
          eI = [],
          gI = [],
          MI = [],
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        RI = class {
          constructor(II, RI, sI) {
            this.id = (0, vI.l)(this, gI, void 0), this.type = ((0, vI.l)(this, MI), (0, vI.l)(this, OI, void 0)), this.target = ((0, vI.l)(this, lI), (0, vI.l)(this, AI, void 0)), (0, vI.l)(this, cI), this.id = II, this.type = RI, this.target = sI
          }
        };
        return (0, vI.n)(RI, "ThreeMfRelationship"), (() => {
          const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "Id"
          })], WI = [Fe({
            name: "Type"
          })], QI = [Fe({
            name: "Target"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: II => "id" in II,
              get: II => II.id,
              set: (II, RI) => {
                II.id = RI
              }
            },
            metadata: zI
          }, gI, MI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: II => "type" in II,
              get: II => II.type,
              set: (II, RI) => {
                II.type = RI
              }
            },
            metadata: zI
          }, OI, lI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: II => "target" in II,
              get: II => II.target,
              set: (II, RI) => {
                II.target = RI
              }
            },
            metadata: zI
          }, AI, cI), (0, vI.k)(null, II = {
            value: RI
          }, TI, {
            kind: "class",
            name: RI.name,
            metadata: zI
          }, null, eI), RI = II.value, zI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zI
          }), (0, vI.l)(RI, eI)
        })(), RI
      })();
    class xg {
      constructor(II, RI, sI) {
        this.contentTypes = II, this.relationships = RI, this.model = sI
      }
    }
    class Sg {
      static Zero() {
        return new Sg([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(II) {
        this.values = II
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class Hg {
      constructor(II) {
        this.o = II, this._f = new ue(II)
      }
      toString(II) {
        return II.values.map((II => this._f.toString(II))).join(" ")
      }
    }
    let pg = (() => {
        let II, RI, sI, WI, QI, TI = [Le({
            ns: Qg,
            name: "model"
          })],
          eI = [],
          gI = [],
          MI = [],
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        RI = class {
          constructor() {
            this.unit = (0, vI.l)(this, gI, eg.millimeter), this.requiredextensions = ((0, vI.l)(this, MI), (0, vI.l)(this, OI, void 0)), this.recommendedextensions = ((0, vI.l)(this, lI), (0, vI.l)(this, AI, void 0)), this.metadata = (0, vI.l)(this, cI)
          }
        };
        return (0, vI.n)(RI, "ThreeMfModel"), (() => {
          const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "unit"
          })], WI = [Fe({
            name: "requiredextensions"
          })], QI = [Fe({
            name: "recommendedextensions"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: II => "unit" in II,
              get: II => II.unit,
              set: (II, RI) => {
                II.unit = RI
              }
            },
            metadata: zI
          }, gI, MI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: II => "requiredextensions" in II,
              get: II => II.requiredextensions,
              set: (II, RI) => {
                II.requiredextensions = RI
              }
            },
            metadata: zI
          }, OI, lI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: II => "recommendedextensions" in II,
              get: II => II.recommendedextensions,
              set: (II, RI) => {
                II.recommendedextensions = RI
              }
            },
            metadata: zI
          }, AI, cI), (0, vI.k)(null, II = {
            value: RI
          }, TI, {
            kind: "class",
            name: RI.name,
            metadata: zI
          }, null, eI), RI = II.value, zI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zI
          })
        })(), RI.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, vI.l)(RI, eI), RI
      })(),
      vg = (() => {
        let II, RI, sI, WI, QI, TI = [Le({
            ns: Qg,
            name: "meta"
          })],
          eI = [],
          gI = [],
          MI = [],
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        RI = class {
          constructor(II, RI, sI, WI) {
            this.name = (0, vI.l)(this, gI, void 0), this.preserve = ((0, vI.l)(this, MI), (0, vI.l)(this, OI, void 0)), this.type = ((0, vI.l)(this, lI), (0, vI.l)(this, AI, void 0)), this.value = (0, vI.l)(this, cI), this.name = II, this.value = RI, this.preserve = sI, this.type = WI
          }
        };
        return (0, vI.n)(RI, "ThreeMfMeta"), (() => {
          const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "name"
          })], WI = [Fe({
            name: "preserve"
          })], QI = [Fe({
            name: "type"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name,
              set: (II, RI) => {
                II.name = RI
              }
            },
            metadata: zI
          }, gI, MI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: II => "preserve" in II,
              get: II => II.preserve,
              set: (II, RI) => {
                II.preserve = RI
              }
            },
            metadata: zI
          }, OI, lI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: II => "type" in II,
              get: II => II.type,
              set: (II, RI) => {
                II.type = RI
              }
            },
            metadata: zI
          }, AI, cI), (0, vI.k)(null, II = {
            value: RI
          }, TI, {
            kind: "class",
            name: RI.name,
            metadata: zI
          }, null, eI), RI = II.value, zI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zI
          }), (0, vI.l)(RI, eI)
        })(), RI
      })(),
      Kg = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "metadatagroup"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfMetadataGroup"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      rg = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "resources"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.object = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfResources"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      dg = (() => {
        let II, RI, sI, WI, QI, TI, eI, gI, MI, OI = [Le({
            ns: Qg,
            name: "object"
          })],
          lI = [],
          AI = [],
          cI = [],
          zI = [],
          JI = [],
          qI = [],
          XI = [],
          wI = [],
          EI = [],
          kI = [],
          bI = [],
          xI = [],
          SI = [],
          HI = [],
          pI = [];
        RI = class {
          constructor(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gg.model;
            this.id = (0, vI.l)(this, AI, void 0), this.type = ((0, vI.l)(this, cI), (0, vI.l)(this, zI, void 0)), this.thumbnail = ((0, vI.l)(this, JI), (0, vI.l)(this, qI, void 0)), this.partnumber = ((0, vI.l)(this, XI), (0, vI.l)(this, wI, void 0)), this.name = ((0, vI.l)(this, EI), (0, vI.l)(this, kI, void 0)), this.pid = ((0, vI.l)(this, bI), (0, vI.l)(this, xI, void 0)), this.pindex = ((0, vI.l)(this, SI), (0, vI.l)(this, HI, void 0)), this.metadatagroup = (0, vI.l)(this, pI), this.id = II, this.type = RI
          }
        };
        return (0, vI.n)(RI, "ThreeMfObject"), (() => {
          const KI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "id"
          })], WI = [Fe({
            name: "type"
          })], QI = [Fe({
            name: "thumbnail"
          })], TI = [Fe({
            name: "partnumber"
          })], eI = [Fe({
            name: "name"
          })], gI = [Fe({
            name: "pid"
          })], MI = [Fe({
            name: "pindex"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: II => "id" in II,
              get: II => II.id,
              set: (II, RI) => {
                II.id = RI
              }
            },
            metadata: KI
          }, AI, cI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: II => "type" in II,
              get: II => II.type,
              set: (II, RI) => {
                II.type = RI
              }
            },
            metadata: KI
          }, zI, JI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: II => "thumbnail" in II,
              get: II => II.thumbnail,
              set: (II, RI) => {
                II.thumbnail = RI
              }
            },
            metadata: KI
          }, qI, XI), (0, vI.k)(null, null, TI, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: II => "partnumber" in II,
              get: II => II.partnumber,
              set: (II, RI) => {
                II.partnumber = RI
              }
            },
            metadata: KI
          }, wI, EI), (0, vI.k)(null, null, eI, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name,
              set: (II, RI) => {
                II.name = RI
              }
            },
            metadata: KI
          }, kI, bI), (0, vI.k)(null, null, gI, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: II => "pid" in II,
              get: II => II.pid,
              set: (II, RI) => {
                II.pid = RI
              }
            },
            metadata: KI
          }, xI, SI), (0, vI.k)(null, null, MI, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: II => "pindex" in II,
              get: II => II.pindex,
              set: (II, RI) => {
                II.pindex = RI
              }
            },
            metadata: KI
          }, HI, pI), (0, vI.k)(null, II = {
            value: RI
          }, OI, {
            kind: "class",
            name: RI.name,
            metadata: KI
          }, null, lI), RI = II.value, KI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KI
          }), (0, vI.l)(RI, lI)
        })(), RI
      })(),
      jg = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "mesh"
          })],
          WI = [];
        RI = class {
          constructor(II, RI) {
            this.vertices = II ?? new ng, this.triangles = RI ?? new Lg
          }
        };
        return (0, vI.n)(RI, "ThreeMfMesh"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      ng = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "vertices"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfVertices"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      Zg = (() => {
        let II, RI, sI, WI, QI, TI = [Le({
            ns: Qg,
            name: "vertex"
          })],
          eI = [],
          gI = [],
          MI = [],
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        RI = class {
          constructor() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, vI.l)(this, gI, void 0), this.y = ((0, vI.l)(this, MI), (0, vI.l)(this, OI, void 0)), this.z = ((0, vI.l)(this, lI), (0, vI.l)(this, AI, void 0)), (0, vI.l)(this, cI), this.x = II, this.y = RI, this.z = sI
          }
        };
        return (0, vI.n)(RI, "ThreeMfVertex"), (() => {
          const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "x"
          })], WI = [Fe({
            name: "y"
          })], QI = [Fe({
            name: "z"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: II => "x" in II,
              get: II => II.x,
              set: (II, RI) => {
                II.x = RI
              }
            },
            metadata: zI
          }, gI, MI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: II => "y" in II,
              get: II => II.y,
              set: (II, RI) => {
                II.y = RI
              }
            },
            metadata: zI
          }, OI, lI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: II => "z" in II,
              get: II => II.z,
              set: (II, RI) => {
                II.z = RI
              }
            },
            metadata: zI
          }, AI, cI), (0, vI.k)(null, II = {
            value: RI
          }, TI, {
            kind: "class",
            name: RI.name,
            metadata: zI
          }, null, eI), RI = II.value, zI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zI
          }), (0, vI.l)(RI, eI)
        })(), RI
      })(),
      Lg = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "triangles"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfTriangles"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      Cg = (() => {
        let II, RI, sI, WI, QI, TI, eI, gI, MI, OI = [Le({
            ns: Qg,
            name: "triangle"
          })],
          lI = [],
          AI = [],
          cI = [],
          zI = [],
          JI = [],
          qI = [],
          XI = [],
          wI = [],
          EI = [],
          kI = [],
          bI = [],
          xI = [],
          SI = [],
          HI = [],
          pI = [];
        RI = class {
          constructor(II, RI, sI) {
            this.v1 = (0, vI.l)(this, AI, void 0), this.v2 = ((0, vI.l)(this, cI), (0, vI.l)(this, zI, void 0)), this.v3 = ((0, vI.l)(this, JI), (0, vI.l)(this, qI, void 0)), this.p1 = ((0, vI.l)(this, XI), (0, vI.l)(this, wI, void 0)), this.p2 = ((0, vI.l)(this, EI), (0, vI.l)(this, kI, void 0)), this.p3 = ((0, vI.l)(this, bI), (0, vI.l)(this, xI, void 0)), this.pid = ((0, vI.l)(this, SI), (0, vI.l)(this, HI, void 0)), (0, vI.l)(this, pI), this.v1 = II, this.v2 = RI, this.v3 = sI
          }
        };
        return (0, vI.n)(RI, "ThreeMfTriangle"), (() => {
          const KI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "v1"
          })], WI = [Fe({
            name: "v2"
          })], QI = [Fe({
            name: "v3"
          })], TI = [Fe({
            name: "p1"
          })], eI = [Fe({
            name: "p2"
          })], gI = [Fe({
            name: "p3"
          })], MI = [Fe({
            name: "pid"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: II => "v1" in II,
              get: II => II.v1,
              set: (II, RI) => {
                II.v1 = RI
              }
            },
            metadata: KI
          }, AI, cI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: II => "v2" in II,
              get: II => II.v2,
              set: (II, RI) => {
                II.v2 = RI
              }
            },
            metadata: KI
          }, zI, JI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: II => "v3" in II,
              get: II => II.v3,
              set: (II, RI) => {
                II.v3 = RI
              }
            },
            metadata: KI
          }, qI, XI), (0, vI.k)(null, null, TI, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: II => "p1" in II,
              get: II => II.p1,
              set: (II, RI) => {
                II.p1 = RI
              }
            },
            metadata: KI
          }, wI, EI), (0, vI.k)(null, null, eI, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: II => "p2" in II,
              get: II => II.p2,
              set: (II, RI) => {
                II.p2 = RI
              }
            },
            metadata: KI
          }, kI, bI), (0, vI.k)(null, null, gI, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: II => "p3" in II,
              get: II => II.p3,
              set: (II, RI) => {
                II.p3 = RI
              }
            },
            metadata: KI
          }, xI, SI), (0, vI.k)(null, null, MI, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: II => "pid" in II,
              get: II => II.pid,
              set: (II, RI) => {
                II.pid = RI
              }
            },
            metadata: KI
          }, HI, pI), (0, vI.k)(null, II = {
            value: RI
          }, OI, {
            kind: "class",
            name: RI.name,
            metadata: KI
          }, null, lI), RI = II.value, KI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KI
          }), (0, vI.l)(RI, lI)
        })(), RI
      })(),
      Fg = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "components"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.component = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfComponents"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      ig = (() => {
        let II, RI, sI, WI, QI = [Le({
            ns: Qg,
            name: "component"
          })],
          TI = [],
          eI = [],
          gI = [],
          MI = [],
          OI = [];
        RI = class {
          constructor(II, RI) {
            this.objectid = (0, vI.l)(this, eI, void 0), this.transform = ((0, vI.l)(this, gI), (0, vI.l)(this, MI, void 0)), (0, vI.l)(this, OI), this.objectid = II, this.transform = RI
          }
        };
        return (0, vI.n)(RI, "ThreeMfComponent"), (() => {
          const lI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "objectid"
          })], WI = [Fe({
            name: "transform",
            formatter: Hg
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: II => "objectid" in II,
              get: II => II.objectid,
              set: (II, RI) => {
                II.objectid = RI
              }
            },
            metadata: lI
          }, eI, gI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: II => "transform" in II,
              get: II => II.transform,
              set: (II, RI) => {
                II.transform = RI
              }
            },
            metadata: lI
          }, MI, OI), (0, vI.k)(null, II = {
            value: RI
          }, QI, {
            kind: "class",
            name: RI.name,
            metadata: lI
          }, null, TI), RI = II.value, lI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lI
          }), (0, vI.l)(RI, TI)
        })(), RI
      })(),
      mg = (() => {
        let II, RI, sI, WI = [Le({
            ns: Qg,
            name: "basematerials"
          })],
          QI = [],
          TI = [],
          eI = [];
        RI = class {
          constructor(II) {
            this.id = (0, vI.l)(this, TI, void 0), this.base = ((0, vI.l)(this, eI), []), this.id = II
          }
        };
        return (0, vI.n)(RI, "ThreeMfBaseMaterials"), (() => {
          const gI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "id"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: II => "id" in II,
              get: II => II.id,
              set: (II, RI) => {
                II.id = RI
              }
            },
            metadata: gI
          }, TI, eI), (0, vI.k)(null, II = {
            value: RI
          }, WI, {
            kind: "class",
            name: RI.name,
            metadata: gI
          }, null, QI), RI = II.value, gI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gI
          }), (0, vI.l)(RI, QI)
        })(), RI
      })(),
      Vg = (() => {
        let II, RI, sI, WI, QI = [Le({
            ns: Qg,
            name: "base"
          })],
          TI = [],
          eI = [],
          gI = [],
          MI = [],
          OI = [];
        RI = class {
          constructor(II, RI) {
            this.name = (0, vI.l)(this, eI, void 0), this.displaycolor = ((0, vI.l)(this, gI), (0, vI.l)(this, MI, void 0)), (0, vI.l)(this, OI), this.name = II, this.displaycolor = RI
          }
        };
        return (0, vI.n)(RI, "ThreeMfBase"), (() => {
          const lI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "name"
          })], WI = [Fe({
            name: "displaycolor"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name,
              set: (II, RI) => {
                II.name = RI
              }
            },
            metadata: lI
          }, eI, gI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: II => "displaycolor" in II,
              get: II => II.displaycolor,
              set: (II, RI) => {
                II.displaycolor = RI
              }
            },
            metadata: lI
          }, MI, OI), (0, vI.k)(null, II = {
            value: RI
          }, QI, {
            kind: "class",
            name: RI.name,
            metadata: lI
          }, null, TI), RI = II.value, lI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lI
          }), (0, vI.l)(RI, TI)
        })(), RI
      })(),
      Dg = (() => {
        let II, RI, sI = [Le({
            ns: Qg,
            name: "build"
          })],
          WI = [];
        RI = class {
          constructor() {
            this.item = []
          }
        };
        return (0, vI.n)(RI, "ThreeMfBuild"), (() => {
          const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, vI.k)(null, II = {
            value: RI
          }, sI, {
            kind: "class",
            name: RI.name,
            metadata: QI
          }, null, WI), RI = II.value, QI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QI
          }), (0, vI.l)(RI, WI)
        })(), RI
      })(),
      Bg = (() => {
        let II, RI, sI, WI, QI, TI = [Le({
            ns: Qg,
            name: "item"
          })],
          eI = [],
          gI = [],
          MI = [],
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        RI = class {
          constructor(II, RI, sI) {
            this.objectid = (0, vI.l)(this, gI, void 0), this.transform = ((0, vI.l)(this, MI), (0, vI.l)(this, OI, void 0)), this.partnumber = ((0, vI.l)(this, lI), (0, vI.l)(this, AI, void 0)), this.metadatagroup = (0, vI.l)(this, cI), this.objectid = II, this.transform = RI, this.partnumber = sI
          }
        };
        return (0, vI.n)(RI, "ThreeMfItem"), (() => {
          const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          sI = [Fe({
            name: "objectid"
          })], WI = [Fe({
            name: "transform",
            formatter: Hg
          })], QI = [Fe({
            name: "partnumber"
          })], (0, vI.k)(null, null, sI, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: II => "objectid" in II,
              get: II => II.objectid,
              set: (II, RI) => {
                II.objectid = RI
              }
            },
            metadata: zI
          }, gI, MI), (0, vI.k)(null, null, WI, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: II => "transform" in II,
              get: II => II.transform,
              set: (II, RI) => {
                II.transform = RI
              }
            },
            metadata: zI
          }, OI, lI), (0, vI.k)(null, null, QI, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: II => "partnumber" in II,
              get: II => II.partnumber,
              set: (II, RI) => {
                II.partnumber = RI
              }
            },
            metadata: zI
          }, AI, cI), (0, vI.k)(null, II = {
            value: RI
          }, TI, {
            kind: "class",
            name: RI.name,
            metadata: zI
          }, null, eI), RI = II.value, zI && Object.defineProperty(RI, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zI
          }), (0, vI.l)(RI, eI)
        })(), RI
      })();
    class tg {
      constructor(II, RI) {
        this._object = new dg(II, RI)
      }
      withName(II) {
        return this._object.name = II, this
      }
      withThumbnail(II) {
        return this._object.thumbnail = II, this
      }
      withProperty(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = II, this._object.id = RI, this
      }
      build() {
        return this._object
      }
      reset(II, RI) {
        this._object = new dg(II, RI)
      }
    }
    class fg extends tg {
      constructor(II) {
        super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gg.model), this._object.content = new Fg
      }
      withComponent(II, RI) {
        return this._object.content.component.push(new ig(II, RI)), this
      }
    }
    class Yg extends tg {
      constructor(II) {
        super(II, gg.model)
      }
      withPostProcessHandlers(II, RI) {
        return this._vh = II, this._th = RI, this
      }
      withData(II) {
        return this._object.content = this._buildMesh(II), this
      }
      withMaterial(II, RI) {
        return this._object.pid = II, this._object.pindex = RI, this
      }
      _buildMesh(II) {
        const RI = this._buildVertices(II.positions),
          sI = this._buildTriangle(II.indices);
        return new jg(RI, sI)
      }
      _buildVertices(II) {
        const RI = new ng;
        if (II)
          for (let sI = 0; sI < II.length;) {
            const WI = II[sI++],
              QI = II[sI++],
              TI = II[sI++];
            let eI = new Zg(WI, QI, TI);
            this._vh && (eI = this._vh(eI)), RI.vertex.push(eI)
          }
        return RI
      }
      _buildTriangle(II) {
        const RI = new Lg;
        if (II)
          for (let sI = 0; sI < II.length;) {
            const WI = II[sI++],
              QI = II[sI++],
              TI = II[sI++];
            let eI = new Cg(WI, QI, TI);
            this._th && (eI = this._th(eI)), RI.triangle.push(eI)
          }
        return RI
      }
    }
    class Ug {
      constructor(II) {
        this._m = new mg(II)
      }
      withColor(II, RI) {
        this._m.base = this._m.base ?? [];
        let sI = this._m.base.find((RI => RI.name.toLowerCase() === II.toLowerCase()));
        return sI ? (sI.displaycolor = this._rgbaToHex(RI), this) : (sI = new Vg(II, this._rgbaToHex(RI)), this._m.base.push(sI), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(II) {
        const RI = II => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(II, 1 / 2.2)))),
          sI = RI(II.r).toString(16).padStart(2, "0").toUpperCase(),
          WI = RI(II.g).toString(16).padStart(2, "0").toUpperCase(),
          QI = RI(II.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof II.a) {
          return `#${sI}${WI}${QI}${Math.round(Math.min(255,Math.max(0,255*II.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${sI}${WI}${QI}`
      }
    }
    class Gg {
      constructor() {
        this._model = new pg, this._objects = new Map
      }
      withMetaData(II, RI, sI, WI) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new vg(II, RI, sI, WI)), this
      }
      withMaterial(II) {
        return II instanceof Ug && (II = II.build()), II && (this._model.resources = this._model.resources ?? new rg, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(II)), this
      }
      withMesh(II) {
        return II instanceof Yg && (II = II.build()), this._model.resources = this._model.resources ?? new rg, this._model.resources.object.push(II), this
      }
      withComponents(II) {
        return II instanceof fg && (II = II.build()), this._model.resources = this._model.resources ?? new rg, this._model.resources.object.push(II), this
      }
      withBuild(II, RI, sI) {
        return this._model.build = this._model.build ?? new Dg, this._model.build.item?.push(new Bg(II, RI, sI)), this
      }
      withUnit(II) {
        return this._model.unit = II, this
      }
      reset() {
        return this._model = new pg, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    Gg.KnownMetaSet = new Set(pg.KnownMeta.map((II => II.toLowerCase())));
    class ug {
      withContentType(II) {
        this._cts || (this._cts = new wg);
        const RI = this._cts.items;
        return RI.some((RI => RI.ext === II.ext && RI.ct === II.ct)) || RI.push(II), this
      }
      withRelationship(II) {
        this._rs || (this._rs = new kg);
        const RI = this._rs.items;
        return RI.some((RI => RI.id === II.id)) || RI.push(II), this.withContentType(new Eg("rels", lg.Relationships)), this
      }
      withModel(II) {
        return II instanceof Gg && (II = II.build()), this._m = II, this.withContentType(new Eg("model", lg.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const II = `${cg}${zg}`;
        if (!this._rs) {
          const RI = `/${II}`;
          this.withRelationship(new bg("rel0", Xg.ThreeDimModel, RI))
        }
        return new xg(this._cts, this._rs, this._m)
      }
    }
    class Ng {
      constructor(II) {
        this._o = II
      }
      get options() {
        return this._o
      }
      async serializeAsync(II) {
        const RI = await this.ensureZipLibReadyAsync();
        if (!RI) return;
        const sI = RI.Zip,
          WI = RI.ZipDeflate;
        if (!sI || !WI) throw new Error("fflate Zip / ZipDeflate not available");
        const QI = function(II, RI, sI) {
          const QI = new WI(RI, {
            level: 6
          });
          II.add(QI);
          const TI = function(II) {
              return {
                push: (RI, sI) => II.push(RI, sI)
              }
            }(QI),
            eI = new Wg(TI),
            gI = new Rg(eI).dec("1.0", "UTF-8");
          new ye(gI).serialize(sI), eI.finish()
        };
        for (var TI = arguments.length, eI = new Array(TI > 1 ? TI - 1 : 0), gI = 1; gI < TI; gI++) eI[gI - 1] = arguments[gI];
        const MI = this.toDocument(...eI);
        if (!MI) return;
        const OI = new sI(II);
        QI(OI, qg, MI.contentTypes), QI(OI, `${Ag}${Jg}`, MI.relationships), QI(OI, `${cg}${zg}`, MI.model), OI.end()
      }
      toDocument() {
        const II = (new Gg).withUnit(this._o?.unit ?? eg.millimeter);
        if (this.options.metadata)
          for (const QI in this.options.metadata) II.withMetaData(QI, this.options.metadata[QI]);
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return (new ug).withModel(this.toModel(II, ...sI)).build()
      }
    }
    class ag {
      static async SerializeToMemoryAsync(II) {
        const RI = new Array;
        let sI = 0;
        for (var WI = arguments.length, QI = new Array(WI > 1 ? WI - 1 : 0), TI = 1; TI < WI; TI++) QI[TI - 1] = arguments[TI];
        if (await II.serializeAsync((function(II, WI, QI) {
            RI.push(WI), sI += WI.length
          }), ...QI), !sI) return;
        const eI = new Uint8Array(sI);
        let gI = 0;
        for (const MI of RI) eI.set(MI, gI), gI += MI.length;
        return eI
      }
    }
    class og {}
    og.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Pg {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = II, this._to = RI, this._step = sI, this._i = II
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const II = this._i;
        return this._i += this._step, II
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class yg extends Ng {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...yg.DefaultOptions,
          ...II
        })
      }
      toModel(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        sI = sI.filter((II => II instanceof AW.c || II instanceof zI.e));
        const QI = new Pg,
          TI = II,
          eI = new Map,
          gI = this.options.exportInstances ? [] : null;
        for (let MI = 0; MI < sI.length; MI++) {
          const II = sI[MI];
          if (II instanceof zI.e) {
            gI?.push(II);
            continue
          }
          const RI = II.name || `mesh${MI}`,
            WI = II.getWorldMatrix(),
            OI = this._handleBabylonTo3mfMatrixTransformToRef(WI, Sg.Zero()),
            lI = II.HZ;
          if (void 0 === lI) continue;
          const AI = 1 == lI.length;
          for (let sI = 0; sI < lI.length; sI++) {
            const WI = lI[sI],
              gI = this._extractSubMesh(II, WI);
            if (gI) {
              const II = AI ? `${RI}` : `${RI}_${sI}`,
                MI = new Yg(QI.next()).withData(gI).withName(II).build();
              TI.withMesh(MI), TI.withBuild(MI.id, OI), eI.set(WI, MI)
            }
          }
        }
        if (gI && gI.length) {
          const II = this._groupBy(gI, (II => II.FOI));
          for (const [RI, sI] of Array.from(II.entries()))
            if (sI && sI.length)
              for (let II = 0; II < sI.length; II++) {
                const WI = sI[II].getWorldMatrix(),
                  QI = RI.HZ;
                for (let II = 0; II < QI.length; II++) {
                  const RI = QI[II],
                    sI = eI.get(RI);
                  sI && TI.withBuild(sI.id, this._handleBabylonTo3mfMatrixTransformToRef(WI, Sg.Zero()))
                }
              }
        }
        return TI.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const II = globalThis;
          return II.fflate || await QI.Tools.LoadScriptAsync(og.FFLATEUrl), II.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(II, RI) {
        const sI = II.ceI();
        if (!sI) return;
        const WI = II.getVerticesData(yg._PositionKind);
        if (!WI) return;
        if (0 == RI.indexStart && RI.indexCount == sI.length) return {
          positions: WI,
          indices: sI
        };
        const QI = RI.indexStart,
          TI = new Map,
          eI = [],
          gI = new Uint32Array(RI.indexCount);
        for (let MI = 0; MI < RI.indexCount; MI++) {
          const II = sI[QI + MI];
          let RI = TI.get(II);
          if (void 0 === RI) {
            RI = TI.size, TI.set(II, RI);
            const sI = 3 * II;
            eI.push(WI[sI], WI[sI + 1], WI[sI + 2])
          }
          gI[MI] = RI
        }
        return {
          positions: new Float32Array(eI),
          indices: gI
        }
      }
      _groupBy(II, RI) {
        const sI = new Map;
        for (const WI of II) {
          const II = RI(WI),
            QI = sI.get(II);
          QI ? QI.push(WI) : sI.set(II, [WI])
        }
        return sI
      }
      _handleBabylonTo3mfMatrixTransformToRef(II, RI) {
        const sI = II.multiplyToRef(yg._R_BJS_TO_3MF, VI.c.Zero()).m;
        return RI.values = [sI[0], sI[1], sI[2], sI[4], sI[5], sI[6], sI[8], sI[9], sI[10], sI[12], sI[13], sI[14]], RI
      }
    }
    yg.DefaultOptions = {
      unit: eg.meter,
      exportInstances: !1
    }, yg._PositionKind = "position", yg._R_BJS_TO_3MF = VI.c.RotationX(Math.PI / 2).multiply(VI.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);