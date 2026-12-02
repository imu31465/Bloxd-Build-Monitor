export const id = 277;
export const ids = [277, 282];
export const modules = {
  55587: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(55521),
      pV = PV(43328);
    let fV = !1;

    function IV() {
      fV || (fV = !0, pV.b.prototype._sphericalPolynomialTargetSize = 0, pV.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(pV.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tV.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((VV => {
              this._texture._sphericalPolynomial = VV, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(VV) {
          this._texture && (this._texture._sphericalPolynomial = VV)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  40082: (VV, XV, PV) => {
    PV.d(XV, {
      Color3: () => tV.d,
      c: () => tV.e
    });
    var tV = PV(40089);
    (0, tV.h)()
  },
  40643: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(40651);
    class pV {
      static GetPlanes(VV) {
        const XV = [];
        for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
        return pV.GetPlanesToRef(VV, XV), XV
      }
      static GetNearPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
      }
      static GetFarPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
      }
      static GetLeftPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[0], XV.normal.y = PV[7] + PV[4], XV.normal.z = PV[11] + PV[8], XV.d = PV[15] + PV[12], XV.normalize()
      }
      static GetRightPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[0], XV.normal.y = PV[7] - PV[4], XV.normal.z = PV[11] - PV[8], XV.d = PV[15] - PV[12], XV.normalize()
      }
      static GetTopPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[1], XV.normal.y = PV[7] - PV[5], XV.normal.z = PV[11] - PV[9], XV.d = PV[15] - PV[13], XV.normalize()
      }
      static GetBottomPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[1], XV.normal.y = PV[7] + PV[5], XV.normal.z = PV[11] + PV[9], XV.d = PV[15] + PV[13], XV.normalize()
      }
      static GetPlanesToRef(VV, XV) {
        pV.GetNearPlaneToRef(VV, XV[0]), pV.GetFarPlaneToRef(VV, XV[1]), pV.GetLeftPlaneToRef(VV, XV[2]), pV.GetRightPlaneToRef(VV, XV[3]), pV.GetTopPlaneToRef(VV, XV[4]), pV.GetBottomPlaneToRef(VV, XV[5])
      }
      static IsPointInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; PV++)
          if (XV[PV].dotCoordinate(VV) < 0) return !1;
        return !0
      }
    }
  },
  40651: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(39969);
    class pV {
      constructor(VV, XV, PV, pV) {
        this.normal = new tV.o(VV, XV, PV), this.d = pV
      }
      lfV() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let VV = this.normal.getHashCode();
        return VV = 397 * VV ^ this.d, VV
      }
      normalize() {
        const VV = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let XV = 0;
        return 0 !== VV && (XV = 1 / VV), this.normal.x *= XV, this.normal.y *= XV, this.normal.z *= XV, this.d *= XV, this
      }
      transform(VV) {
        const XV = pV._TmpMatrix;
        VV.invertToRef(XV);
        const PV = XV.m,
          tV = this.normal.x,
          fV = this.normal.y,
          IV = this.normal.z,
          SV = this.d,
          gV = tV * PV[0] + fV * PV[1] + IV * PV[2] + SV * PV[3],
          jV = tV * PV[4] + fV * PV[5] + IV * PV[6] + SV * PV[7],
          ZV = tV * PV[8] + fV * PV[9] + IV * PV[10] + SV * PV[11],
          cV = tV * PV[12] + fV * PV[13] + IV * PV[14] + SV * PV[15];
        return new pV(gV, jV, ZV, cV)
      }
      dotCoordinate(VV) {
        return this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z + this.d
      }
      copyFromPoints(VV, XV, PV) {
        const tV = XV.x - VV.x,
          pV = XV.y - VV.y,
          fV = XV.z - VV.z,
          IV = PV.x - VV.x,
          SV = PV.y - VV.y,
          gV = PV.z - VV.z,
          jV = pV * gV - fV * SV,
          ZV = fV * IV - tV * gV,
          cV = tV * SV - pV * IV,
          bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
        let kV;
        return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
      }
      isFrontFacingTo(VV, XV) {
        return tV.o.Dot(this.normal, VV) <= XV
      }
      signedDistanceTo(VV) {
        return tV.o.Dot(VV, this.normal) + this.d
      }
      static FromArray(VV) {
        return new pV(VV[0], VV[1], VV[2], VV[3])
      }
      static FromPoints(VV, XV, PV) {
        const tV = new pV(0, 0, 0, 0);
        return tV.copyFromPoints(VV, XV, PV), tV
      }
      static FromPositionAndNormal(VV, XV) {
        const PV = new pV(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(VV, XV, PV)
      }
      static FromPositionAndNormalToRef(VV, XV, PV) {
        return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
      }
      static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
        const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
        return tV.o.Dot(PV, XV) + pV
      }
    }
    pV._TmpMatrix = tV.b.Identity()
  },
  39964: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Matrix: () => tV.b,
      Quaternion: () => tV.f,
      RegisterMathVector: () => tV.i,
      TmpVectors: () => tV.l,
      Vector2: () => tV.n,
      hL: () => tV.o,
      Vector4: () => tV.r
    });
    var tV = PV(39969);
    (0, tV.i)()
  },
  40991: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      constructor(VV, XV, PV, tV) {
        this.x = VV, this.y = XV, this.width = PV, this.height = tV
      }
      toGlobal(VV, XV) {
        return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
      }
      toGlobalToRef(VV, XV, PV) {
        return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
      }
      clone() {
        return new tV(this.x, this.y, this.width, this.height)
      }
    }
  },
  55521: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(43320),
      IV = PV(39975),
      SV = PV(40089);
    class gV {
      constructor(VV, XV, PV, tV) {
        this.name = VV, this.worldAxisForNormal = XV, this.worldAxisForFileX = PV, this.worldAxisForFileY = tV
      }
    }
    class jV {
      static _NearestPow2Floor(VV) {
        return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(VV) {
        if (!VV.isCube) return null;
        VV.xJ()?.QL().flushFramebuffer();
        const XV = VV.getSize().width,
          PV = VV._sphericalPolynomialTargetSize,
          tV = PV > 0 ? this._NearestPow2Floor(PV) : 0,
          pV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
          fV = tV > 0 && tV < XV && pV,
          IV = fV ? Math.max(0, Math.round(Math.log2(XV / tV))) : 0,
          SV = fV ? Math.max(1, Math.floor(XV / Math.pow(2, IV))) : XV,
          gV = VV.readPixels(0, IV, void 0, !1),
          jV = VV.readPixels(1, IV, void 0, !1);
        let ZV, cV;
        VV.isRenderTarget ? (ZV = VV.readPixels(3, IV, void 0, !1), cV = VV.readPixels(2, IV, void 0, !1)) : (ZV = VV.readPixels(2, IV, void 0, !1), cV = VV.readPixels(3, IV, void 0, !1));
        const bV = VV.readPixels(4, IV, void 0, !1),
          kV = VV.readPixels(5, IV, void 0, !1),
          LV = VV.gammaSpace,
          TV = tV > 0 && tV < XV && !fV;
        return new Promise((VV => {
          Promise.all([jV, gV, ZV, cV, bV, kV]).then((PV => {
            let [pV, fV, IV, gV, jV, ZV] = PV, cV = SV;
            if (TV) {
              const VV = 4;
              pV = this._DownsampleFace(pV, XV, tV, VV), fV = this._DownsampleFace(fV, XV, tV, VV), IV = this._DownsampleFace(IV, XV, tV, VV), gV = this._DownsampleFace(gV, XV, tV, VV), jV = this._DownsampleFace(jV, XV, tV, VV), ZV = this._DownsampleFace(ZV, XV, tV, VV), cV = tV
            }
            const bV = {
              size: cV,
              right: fV,
              left: pV,
              up: IV,
              down: gV,
              front: jV,
              back: ZV,
              format: 5,
              type: pV instanceof Float32Array ? 1 : 0,
              gammaSpace: LV
            };
            VV(this.ConvertCubeMapToSphericalPolynomial(bV))
          }))
        }))
      }
      static _AreaElement(VV, XV) {
        return Math.atan2(VV * XV, Math.sqrt(VV * VV + XV * XV + 1))
      }
      static _DownsampleFace(VV, XV, PV, tV) {
        const pV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
          fV = PV * PV * tV,
          IV = new Float32Array(fV),
          SV = XV / PV,
          gV = 1 / (SV * SV);
        for (let ZV = 0; ZV < PV; ZV++) {
          const VV = Math.floor(ZV * SV),
            fV = Math.floor((ZV + 1) * SV);
          for (let jV = 0; jV < PV; jV++) {
            const cV = Math.floor(jV * SV),
              bV = Math.floor((jV + 1) * SV),
              kV = (ZV * PV + jV) * tV;
            for (let PV = 0; PV < tV; PV++) {
              let SV = 0;
              for (let IV = VV; IV < fV; IV++)
                for (let VV = cV; VV < bV; VV++) SV += pV[(IV * XV + VV) * tV + PV];
              IV[kV + PV] = SV * gV
            }
          }
        }
        if (VV instanceof Float32Array) return IV;
        const jV = new(0, VV.constructor)(fV);
        for (let ZV = 0; ZV < fV; ZV++) jV[ZV] = IV[ZV] + .5 | 0;
        return jV
      }
      static ConvertCubeMapToSphericalPolynomial(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = XV > 0 ? this._NearestPow2Floor(XV) : 0;
        if (PV > 0 && VV.size > PV) {
          const XV = 5 === VV.format ? 4 : 3,
            tV = ["right", "left", "up", "down", "front", "back"],
            pV = {};
          for (const fV of tV) pV[fV] = this._DownsampleFace(VV[fV], VV.size, PV, XV);
          VV = {
            ...VV,
            ...pV,
            size: PV
          }
        }
        const tV = new fV.c;
        let gV = 0;
        const jV = 2 / VV.size,
          ZV = jV,
          cV = .5 * jV,
          bV = cV - 1;
        for (let fV = 0; fV < 6; fV++) {
          const XV = this._FileFaces[fV],
            PV = VV[XV.name];
          let kV = bV;
          const LV = 5 === VV.format ? 4 : 3;
          for (let fV = 0; fV < VV.size; fV++) {
            let TV = bV;
            for (let ZV = 0; ZV < VV.size; ZV++) {
              const bV = XV.worldAxisForFileX.scale(TV).add(XV.worldAxisForFileY.scale(kV)).add(XV.worldAxisForNormal);
              bV.normalize();
              const wV = this._AreaElement(TV - cV, kV - cV) - this._AreaElement(TV - cV, kV + cV) - this._AreaElement(TV + cV, kV - cV) + this._AreaElement(TV + cV, kV + cV);
              let nV = PV[fV * VV.size * LV + ZV * LV + 0],
                eV = PV[fV * VV.size * LV + ZV * LV + 1],
                sV = PV[fV * VV.size * LV + ZV * LV + 2];
              isNaN(nV) && (nV = 0), isNaN(eV) && (eV = 0), isNaN(sV) && (sV = 0), 0 === VV.type && (nV /= 255, eV /= 255, sV /= 255), VV.gammaSpace && (nV = Math.pow((0, pV.Clamp)(nV), IV.l), eV = Math.pow((0, pV.Clamp)(eV), IV.l), sV = Math.pow((0, pV.Clamp)(sV), IV.l));
              const YV = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const VV = Math.max(nV, eV, sV);
                if (VV > YV) {
                  const XV = YV / VV;
                  nV *= XV, eV *= XV, sV *= XV
                }
              } else nV = (0, pV.Clamp)(nV, 0, YV), eV = (0, pV.Clamp)(eV, 0, YV), sV = (0, pV.Clamp)(sV, 0, YV);
              const UV = new SV.d(nV, eV, sV);
              tV.addLight(bV, UV, wV), gV += wV, TV += jV
            }
            kV += ZV
          }
        }
        const kV = 6 * (4 * Math.PI) / 6 / gV;
        return tV.scaleInPlace(kV), tV.convertIncidentRadianceToIrradiance(), tV.convertIrradianceToLambertianRadiance(), fV.f.FromHarmonics(tV)
      }
    }
    jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, -1)), new gV("front", new tV.o(0, 0, 1), new tV.o(1, 0, 0), new tV.o(0, -1, 0)), new gV("back", new tV.o(0, 0, -1), new tV.o(-1, 0, 0), new tV.o(0, -1, 0))], jV.MAX_HDRI_VALUE = 4096, jV.PRESERVE_CLAMPED_COLORS = !1
  },
  55422: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.h,
      f: () => tV.o
    });
    var tV = PV(43377);
    (0, tV.s)()
  },
  40790: (VV, XV, PV) => {
    function tV() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
        const XV = 16 * Math.random() | 0;
        return ("x" === VV ? XV : 3 & XV | 8).toString(16)
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  55558: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(55549),
      pV = PV(55567);
    class fV {
      static ExpandRGBDTexture(VV) {
        const XV = VV._texture;
        if (!XV || !VV.isRGBD) return;
        const pV = XV.QL(),
          fV = pV.getCaps(),
          IV = XV.isReady;
        let SV = !1;
        fV.textureHalfFloatRender && fV.textureHalfFloatLinearFiltering ? (SV = !0, XV.type = 2) : fV.textureFloatRender && fV.textureFloatLinearFiltering && (SV = !0, XV.type = 1), SV && (XV.isReady = !1, XV._isRGBD = !1, XV.invertY = !1);
        const gV = async () => {
          const fV = pV.isWebGPU,
            IV = fV ? 1 : 0;
          XV.isReady = !1, fV ? await PV.e(678).then((() => PV(65996))) : await PV.e(660).then((() => PV(66e3)));
          const SV = new tV.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, pV, !1, void 0, XV.type, void 0, null, !1, void 0, IV);
          SV.externalTextureSamplerBinding = !0;
          const gV = pV.createRenderTargetTexture(XV.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: XV.samplingMode,
            type: XV.type,
            format: 5
          });
          SV.onEffectCreatedObservable.addOnce((PV => {
            PV.executeWhenCompiled((() => {
              SV.onApply = VV => {
                VV._bindTexture("textureSampler", XV), VV.setFloat2("scale", 1, 1)
              }, VV.xJ()?.postProcessManager.directRender([SV], gV, !0), pV.restoreDefaultFramebuffer(), pV._releaseTexture(XV), SV && SV.dispose(), gV._swapAndDie(XV), XV.isReady = !0
            }))
          }))
        };
        SV && (IV ? gV() : VV.onLoadObservable.addOnce(gV))
      }
      static async EncodeTextureToRGBD(VV, XV) {
        let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return XV.QL().isWebGPU ? await PV.e(679).then((() => PV(66012))) : await PV.e(661).then((() => PV(66008))), await (0, pV.d)("rgbdEncode", VV, XV, tV, 1, 5)
      }
    }
  },
  65846: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AsyncLoop: () => tV.d,
      RegisterTools: () => tV.h,
      Tools: () => tV.i,
      className: () => tV.l
    });
    var tV = PV(43439);
    (0, tV.h)()
  },
  55605: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    class tV {
      constructor(VV) {
        this._pendingActions = new Array, this._workerInfos = VV.map((VV => ({
          workerPromise: Promise.resolve(VV),
          idle: !0
        })))
      }
      dispose() {
        for (const VV of this._workerInfos) VV.workerPromise.then((VV => {
          VV.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(VV) {
        this._executeOnIdleWorker(VV) || this._pendingActions.push(VV)
      }
      _executeOnIdleWorker(VV) {
        for (const XV of this._workerInfos)
          if (XV.idle) return this._execute(XV, VV), !0;
        return !1
      }
      _execute(VV, XV) {
        VV.idle = !1, VV.workerPromise.then((PV => {
          XV(PV, (() => {
            const XV = this._pendingActions.shift();
            XV ? this._execute(VV, XV) : VV.idle = !0
          }))
        }))
      }
    }
    class pV extends tV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.DefaultOptions;
        super([]), this._maxWorkers = VV, this._createWorkerAsync = XV, this._options = PV
      }
      push(VV) {
        if (!this._executeOnIdleWorker(VV))
          if (this._workerInfos.length < this._maxWorkers) {
            const XV = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(XV), this._execute(XV, VV)
          } else this._pendingActions.push(VV)
      }
      _execute(VV, XV) {
        VV.timeoutId && (clearTimeout(VV.timeoutId), delete VV.timeoutId), super._execute(VV, ((PV, tV) => {
          XV(PV, (() => {
            tV(), VV.idle && (VV.timeoutId = setTimeout((() => {
              VV.workerPromise.then((VV => {
                VV.terminate()
              }));
              const XV = this._workerInfos.indexOf(VV); - 1 !== XV && this._workerInfos.splice(XV, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    pV.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  65881: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AbstractThreeMfSerializer: () => yS,
      BVHExporter: () => WI,
      ContentTypeFileName: () => nS,
      DefaultXmlSerializerFormatOptions: () => NI,
      DefaultXmlSerializerNumberOptions: () => JI,
      EXT_lights_area: () => np,
      EXT_mesh_gpu_instancing: () => Qt,
      EXT_texture_avif: () => gI,
      EXT_texture_webp: () => pI,
      GLTF2Export: () => vt,
      GLTFData: () => jV,
      GetXmlFieldMeta: () => QI,
      GetXmlName: () => oI,
      IsQualifiedName: () => dI,
      KHR_draco_mesh_compression: () => Ht,
      KHR_interactivity: () => Zp,
      KHR_lights_punctual: () => Ip,
      KHR_materials_anisotropy: () => Up,
      KHR_materials_clearcoat: () => Fp,
      KHR_materials_coat: () => ip,
      KHR_materials_diffuse_roughness: () => of,
      KHR_materials_diffuse_transmission: () => op,
      KHR_materials_dispersion: () => Jp,
      KHR_materials_emissive_strength: () => Ap,
      KHR_materials_fuzz: () => kf,
      KHR_materials_ior: () => mp,
      KHR_materials_iridescence: () => tf,
      KHR_materials_openpbr: () => Jf,
      KHR_materials_sheen: () => Sf,
      KHR_materials_specular: () => nf,
      KHR_materials_transmission: () => Uf,
      KHR_materials_unlit: () => Ff,
      KHR_materials_volume: () => df,
      KHR_materials_volume_scatter: () => vf,
      KHR_texture_basisu: () => VI,
      KHR_texture_transform: () => Af,
      Known3mfRelationshipTypes: () => eS,
      KnownI3mfContentType: () => bS,
      Matrix3d: () => ES,
      MatrixFormatter: () => OS,
      ModelFileName: () => TS,
      NumberFormatter: () => AI,
      OBJExport: () => IV,
      Object3dDirName: () => LS,
      OpenXmlContentTypesNamespace: () => ZS,
      OpenXmlRelationshipsNamespace: () => cS,
      RegisterEXT_lights_area: () => sp,
      RegisterEXT_mesh_gpu_instancing: () => ht,
      RegisterEXT_texture_avif: () => ZI,
      RegisterEXT_texture_webp: () => II,
      RegisterKHR_draco_mesh_compression: () => Vp,
      RegisterKHR_interactivity: () => bp,
      RegisterKHR_lights_punctual: () => gp,
      RegisterKHR_materials_anisotropy: () => lp,
      RegisterKHR_materials_clearcoat: () => rp,
      RegisterKHR_materials_coat: () => vp,
      RegisterKHR_materials_diffuse_roughness: () => qf,
      RegisterKHR_materials_diffuse_transmission: () => qp,
      RegisterKHR_materials_dispersion: () => Rp,
      RegisterKHR_materials_emissive_strength: () => xp,
      RegisterKHR_materials_fuzz: () => Tf,
      RegisterKHR_materials_ior: () => Xf,
      RegisterKHR_materials_iridescence: () => ff,
      RegisterKHR_materials_openpbr: () => Rf,
      RegisterKHR_materials_sheen: () => jf,
      RegisterKHR_materials_specular: () => sf,
      RegisterKHR_materials_transmission: () => lf,
      RegisterKHR_materials_unlit: () => rf,
      RegisterKHR_materials_volume: () => zf,
      RegisterKHR_materials_volume_scatter: () => Bf,
      RegisterKHR_texture_basisu: () => PI,
      RegisterKHR_texture_transform: () => xf,
      RelationshipDirName: () => kS,
      RelationshipFileName: () => wS,
      ResolveFormatOptions: () => MI,
      ResolveNumberOptions: () => RI,
      STLExport: () => cI,
      ST_ObjectType: () => jS,
      ST_Unit: () => gS,
      StringXmlWriter: () => pS,
      ThreeDimModelNamespace: () => IS,
      ThreeMf: () => xS,
      ThreeMfBase: () => oS,
      ThreeMfBaseMaterials: () => QS,
      ThreeMfBuild: () => hS,
      ThreeMfComponent: () => BS,
      ThreeMfComponents: () => DS,
      ThreeMfComponentsBuilder: () => JS,
      ThreeMfContentType: () => YS,
      ThreeMfContentTypes: () => sS,
      ThreeMfDocument: () => lS,
      ThreeMfDocumentBuilder: () => AS,
      ThreeMfItem: () => qS,
      ThreeMfMaterialBuilder: () => RS,
      ThreeMfMesh: () => aS,
      ThreeMfMeshBuilder: () => NS,
      ThreeMfMeta: () => KS,
      ThreeMfMetadataGroup: () => rS,
      ThreeMfModel: () => FS,
      ThreeMfModelBuilder: () => MS,
      ThreeMfObject: () => dS,
      ThreeMfObjectBuilder: () => GS,
      ThreeMfRelationship: () => CS,
      ThreeMfRelationships: () => US,
      ThreeMfResources: () => WS,
      ThreeMfSerializer: () => Vg,
      ThreeMfSerializerGlobalConfiguration: () => HS,
      ThreeMfTriangle: () => vS,
      ThreeMfTriangles: () => uS,
      ThreeMfVertex: () => zS,
      ThreeMfVertices: () => iS,
      ToQualifiedString: () => GI,
      TokenType: () => PS,
      TriangleSetsNamespace: () => SS,
      USDZExportAsync: () => KI,
      Utf8XmlWriterToBytes: () => fS,
      XmlAttr: () => DI,
      XmlBuilder: () => tS,
      XmlElem: () => BI,
      XmlIgnore: () => vI,
      XmlName: () => uI,
      XmlNameToParts: () => qI,
      XmlSerializer: () => VS,
      _ConvertToGLTFPBRMetallicRoughness: () => OP,
      _SolveMetallic: () => EP,
      __IGLTFExporterExtension: () => SV
    });
    var tV = PV(39964),
      pV = PV(65846),
      fV = PV(43615);
    class IV {
      static OBJ(VV, XV, PV, IV) {
        const SV = [];
        let gV = 1,
          jV = 1;
        XV && (PV || (PV = "mat"), SV.push("mtllib " + PV + ".mtl"));
        for (let ZV = 0; ZV < VV.length; ZV++) {
          const PV = VV[ZV],
            cV = PV.name || `mesh${ZV}}`;
          SV.push(`o ${cV}`);
          let bV = null;
          if (IV) {
            const VV = PV.computeWorldMatrix(!0);
            bV = new tV.Matrix, VV.invertToRef(bV), PV.bakeTransformIntoVertices(VV)
          }
          if (XV) {
            const VV = PV.material;
            VV && SV.push("usemtl " + VV.id)
          }
          const kV = PV.geometry;
          if (!kV) {
            pV.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const LV = kV.getVerticesData("position"),
            TV = kV.getVerticesData("normal"),
            wV = kV.getVerticesData("uv"),
            nV = kV.EfV();
          let eV = 0,
            sV = 0;
          if (!LV || !nV) {
            pV.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const YV = VV[0].xJ().useRightHandedSystem ? 1 : -1;
          for (let VV = 0; VV < LV.length; VV += 3) SV.push("v " + LV[VV] * YV + " " + LV[VV + 1] + " " + LV[VV + 2]), eV++;
          if (null != TV)
            for (let VV = 0; VV < TV.length; VV += 3) SV.push("vn " + TV[VV] * YV + " " + TV[VV + 1] + " " + TV[VV + 2]);
          if (null != wV)
            for (let VV = 0; VV < wV.length; VV += 2) SV.push("vt " + wV[VV] + " " + wV[VV + 1]), sV++;
          const UV = ["", "", ""],
            CV = (PV.material || PV.xJ().defaultMaterial)._getEffectiveOrientation(PV),
            [lV, EV] = CV === fV.e.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let VV = 0; VV < nV.length; VV += 3) {
            const XV = [String(nV[VV] + gV), String(nV[VV + lV] + gV), String(nV[VV + EV] + gV)],
              PV = [String(nV[VV] + jV), String(nV[VV + lV] + jV), String(nV[VV + EV] + jV)],
              tV = XV,
              pV = null != wV ? PV : UV,
              fV = null != TV ? XV : UV;
            SV.push("f " + tV[0] + "/" + pV[0] + "/" + fV[0] + " " + tV[1] + "/" + pV[1] + "/" + fV[1] + " " + tV[2] + "/" + pV[2] + "/" + fV[2])
          }
          IV && bV && PV.bakeTransformIntoVertices(bV), gV += eV, jV += sV
        }
        return SV.join("\n")
      }
      static MTL(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const PV = [],
          tV = VV.material;
        PV.push("newmtl " + XV), PV.push("  Ns " + tV.specularPower.toFixed(4)), PV.push("  Ni 1.5000"), PV.push("  d " + tV.alpha.toFixed(4)), PV.push("  Tr 0.0000"), PV.push("  Tf 1.0000 1.0000 1.0000"), PV.push("  illum 2"), PV.push("  Ka " + tV.ambientColor.r.toFixed(4) + " " + tV.ambientColor.g.toFixed(4) + " " + tV.ambientColor.b.toFixed(4)), PV.push("  Kd " + tV.diffuseColor.r.toFixed(4) + " " + tV.diffuseColor.g.toFixed(4) + " " + tV.diffuseColor.b.toFixed(4)), PV.push("  Ks " + tV.specularColor.r.toFixed(4) + " " + tV.specularColor.g.toFixed(4) + " " + tV.specularColor.b.toFixed(4)), PV.push("  Ke " + tV.emissiveColor.r.toFixed(4) + " " + tV.emissiveColor.g.toFixed(4) + " " + tV.emissiveColor.b.toFixed(4));
        tV.ambientTexture && PV.push("  map_Ka " + tV.ambientTexture.name), tV.diffuseTexture && PV.push("  map_Kd " + tV.diffuseTexture.name), tV.specularTexture && PV.push("  map_Ks " + tV.specularTexture.name), tV.bumpTexture && PV.push("  map_bump -imfchan z " + tV.bumpTexture.name), tV.opacityTexture && PV.push("  map_d " + tV.opacityTexture.name);
        return PV.join("\n")
      }
    }
    var SV = 0,
      gV = PV(55422);
    class jV {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const VV in this.files) {
          const XV = this.files[VV],
            PV = new Blob([XV], {
              type: (0, gV.c)(VV)
            });
          pV.Tools.Download(PV, VV)
        }
      }
    }
    var ZV = PV(44255),
      cV = PV(44214),
      bV = PV(55414),
      kV = PV(44225),
      LV = PV(43156),
      TV = PV(39991),
      wV = PV(40082),
      nV = PV(40003);
    const eV = nV.HighestCommonFactor,
      sV = {
        ...nV,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: eV
      };
    var YV = PV(55567),
      UV = PV(44241),
      CV = PV(55369),
      lV = PV(55377),
      EV = PV(55584);
    (0, EV.RegisterDumpTools)();
    var OV = PV(43335),
      FV = PV(43343),
      KV = PV(41666),
      rV = PV(43448),
      WV = PV(43789),
      dV = PV(55558);
    let aV = 0;
    const iV = (VV, XV, PV, tV) => {
        if (!VV[PV]) {
          const pV = VV.useDelayedTextureLoading;
          VV.useDelayedTextureLoading = !1;
          const fV = VV._blockEntityCollection;
          VV._blockEntityCollection = !1;
          const IV = WV.g.CreateFromBase64String(XV, tV + aV++, VV, !0, !1, WV.g.BILINEAR_SAMPLINGMODE);
          VV._blockEntityCollection = fV;
          const SV = VV.QL().getLoadedTexturesCache(),
            gV = SV.indexOf(IV.getInternalTexture()); - 1 !== gV && SV.splice(gV, 1), IV.isRGBD = !0, IV.wrapU = WV.g.CLAMP_ADDRESSMODE, IV.wrapV = WV.g.CLAMP_ADDRESSMODE, VV[PV] = IV, VV.useDelayedTextureLoading = pV, dV.e.ExpandRGBDTexture(IV);
          const jV = VV.QL().BL.add((() => {
            IV.isRGBD = !0;
            const XV = VV.onBeforeRenderObservable.add((() => {
              IV.isReady() && (VV.onBeforeRenderObservable.remove(XV), dV.e.ExpandRGBDTexture(IV))
            }))
          }));
          VV.HJ.add((() => {
            VV.QL().BL.remove(jV)
          }))
        }
        return VV[PV]
      },
      zV = VV => iV(VV, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      uV = VV => iV(VV, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      vV = VV => iV(VV, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var DV = PV(43431),
      BV = PV(39969),
      QV = PV(43483),
      oV = PV(43612),
      hV = PV(43675);
    class qV extends oV.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let GV = (() => {
      var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV;
      let ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV = hV.c,
        YV = [],
        UV = [],
        CV = [],
        lV = [],
        EV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [];
      return VV = class extends sV {
        get useEnergyConservation() {
          return (0, OV.c)(this, XV, "f")
        }
        set useEnergyConservation(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, OV.c)(this, PV, "f")
        }
        set useSmithVisibilityHeightCorrelated(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get useSphericalHarmonics() {
          return (0, OV.c)(this, tV, "f")
        }
        set useSphericalHarmonics(VV) {
          (0, OV.g)(this, tV, VV, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, OV.c)(this, pV, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(VV) {
          (0, OV.g)(this, pV, VV, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, OV.c)(this, fV, "f")
        }
        set mixIblRadianceWithIrradiance(VV) {
          (0, OV.g)(this, fV, VV, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, OV.c)(this, IV, "f")
        }
        set useLegacySpecularEnergyConservation(VV) {
          (0, OV.g)(this, IV, VV, "f")
        }
        get baseDiffuseModel() {
          return (0, OV.c)(this, SV, "f")
        }
        set baseDiffuseModel(VV) {
          (0, OV.g)(this, SV, VV, "f")
        }
        get dielectricSpecularModel() {
          return (0, OV.c)(this, gV, "f")
        }
        set dielectricSpecularModel(VV) {
          (0, OV.g)(this, gV, VV, "f")
        }
        get conductorSpecularModel() {
          return (0, OV.c)(this, jV, "f")
        }
        set conductorSpecularModel(VV) {
          (0, OV.g)(this, jV, VV, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ZV) {
          let cV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ZV, "PBRBRDF", 90, new qV, cV), this._useEnergyConservation = VV.DEFAULT_USE_ENERGY_CONSERVATION, XV.set(this, (0, OV.k)(this, YV, VV.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, OV.k)(this, UV), VV.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), PV.set(this, (0, OV.k)(this, CV, VV.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, OV.k)(this, lV), VV.DEFAULT_USE_SPHERICAL_HARMONICS), tV.set(this, (0, OV.k)(this, EV, VV.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, OV.k)(this, KV), VV.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), pV.set(this, (0, OV.k)(this, rV, VV.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, OV.k)(this, WV), VV.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), fV.set(this, (0, OV.k)(this, dV, VV.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, OV.k)(this, aV), VV.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), IV.set(this, (0, OV.k)(this, iV, VV.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, OV.k)(this, zV), VV.DEFAULT_DIFFUSE_MODEL), SV.set(this, (0, OV.k)(this, uV, VV.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, OV.k)(this, vV), VV.DEFAULT_DIELECTRIC_SPECULAR_MODEL), gV.set(this, (0, OV.k)(this, DV, VV.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, OV.k)(this, BV), VV.DEFAULT_CONDUCTOR_SPECULAR_MODEL), jV.set(this, (0, OV.k)(this, QV, VV.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, OV.k)(this, oV), this._internalMarkAllSubMeshesAsMiscDirty = ZV._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(VV) {
          VV.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, VV.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, VV.SPHERICAL_HARMONICS = this._useSphericalHarmonics, VV.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, VV.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, VV.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, VV.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, VV.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, VV.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, pV = new WeakMap, fV = new WeakMap, IV = new WeakMap, SV = new WeakMap, gV = new WeakMap, jV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(sV[Symbol.metadata] ?? null) : void 0;
        ZV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], cV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], bV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], kV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], LV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], TV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], wV = [(0, FV.K)("baseDiffuseModel"), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], nV = [(0, FV.K)("dielectricSpecularModel"), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], eV = [(0, FV.K)("conductorSpecularModel"), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], (0, OV.j)(VV, null, ZV, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: VV => "useEnergyConservation" in VV,
            get: VV => VV.useEnergyConservation,
            set: (VV, XV) => {
              VV.useEnergyConservation = XV
            }
          },
          metadata: XV
        }, YV, UV), (0, OV.j)(VV, null, cV, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: VV => "useSmithVisibilityHeightCorrelated" in VV,
            get: VV => VV.useSmithVisibilityHeightCorrelated,
            set: (VV, XV) => {
              VV.useSmithVisibilityHeightCorrelated = XV
            }
          },
          metadata: XV
        }, CV, lV), (0, OV.j)(VV, null, bV, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: VV => "useSphericalHarmonics" in VV,
            get: VV => VV.useSphericalHarmonics,
            set: (VV, XV) => {
              VV.useSphericalHarmonics = XV
            }
          },
          metadata: XV
        }, EV, KV), (0, OV.j)(VV, null, kV, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: VV => "useSpecularGlossinessInputEnergyConservation" in VV,
            get: VV => VV.useSpecularGlossinessInputEnergyConservation,
            set: (VV, XV) => {
              VV.useSpecularGlossinessInputEnergyConservation = XV
            }
          },
          metadata: XV
        }, rV, WV), (0, OV.j)(VV, null, LV, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: VV => "mixIblRadianceWithIrradiance" in VV,
            get: VV => VV.mixIblRadianceWithIrradiance,
            set: (VV, XV) => {
              VV.mixIblRadianceWithIrradiance = XV
            }
          },
          metadata: XV
        }, dV, aV), (0, OV.j)(VV, null, TV, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: VV => "useLegacySpecularEnergyConservation" in VV,
            get: VV => VV.useLegacySpecularEnergyConservation,
            set: (VV, XV) => {
              VV.useLegacySpecularEnergyConservation = XV
            }
          },
          metadata: XV
        }, iV, zV), (0, OV.j)(VV, null, wV, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: VV => "baseDiffuseModel" in VV,
            get: VV => VV.baseDiffuseModel,
            set: (VV, XV) => {
              VV.baseDiffuseModel = XV
            }
          },
          metadata: XV
        }, uV, vV), (0, OV.j)(VV, null, nV, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: VV => "dielectricSpecularModel" in VV,
            get: VV => VV.dielectricSpecularModel,
            set: (VV, XV) => {
              VV.dielectricSpecularModel = XV
            }
          },
          metadata: XV
        }, DV, BV), (0, OV.j)(VV, null, eV, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: VV => "conductorSpecularModel" in VV,
            get: VV => VV.conductorSpecularModel,
            set: (VV, XV) => {
              VV.conductorSpecularModel = XV
            }
          },
          metadata: XV
        }, QV, oV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV.DEFAULT_USE_ENERGY_CONSERVATION = !0, VV.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, VV.DEFAULT_USE_SPHERICAL_HARMONICS = !0, VV.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, VV.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, VV.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, VV.DEFAULT_DIFFUSE_MODEL = 0, VV.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, VV.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, VV
    })();
    var JV = PV(43600),
      NV = PV(40089),
      RV = PV(43605),
      MV = PV(43455),
      AV = PV(43665),
      yV = PV(43661),
      xV = PV(43669),
      HV = PV(43650);
    class mV extends oV.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let VX = (() => {
      var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV;
      let ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV = hV.c,
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [],
        qV = [],
        GV = [],
        JV = [],
        RV = [],
        MV = [],
        AV = [],
        xV = [],
        VX = [],
        XX = [],
        PX = [],
        tX = [],
        pX = [],
        fX = [],
        IX = [],
        SX = [];
      return VV = class extends EV {
        get isEnabled() {
          return (0, OV.c)(this, XV, "f")
        }
        set isEnabled(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        get indexOfRefraction() {
          return (0, OV.c)(this, PV, "f")
        }
        set indexOfRefraction(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get texture() {
          return (0, OV.c)(this, tV, "f")
        }
        set texture(VV) {
          (0, OV.g)(this, tV, VV, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, OV.c)(this, pV, "f")
        }
        set useRoughnessFromMainTexture(VV) {
          (0, OV.g)(this, pV, VV, "f")
        }
        get textureRoughness() {
          return (0, OV.c)(this, fV, "f")
        }
        set textureRoughness(VV) {
          (0, OV.g)(this, fV, VV, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, OV.c)(this, IV, "f")
        }
        set remapF0OnInterfaceChange(VV) {
          (0, OV.g)(this, IV, VV, "f")
        }
        get bumpTexture() {
          return (0, OV.c)(this, SV, "f")
        }
        set bumpTexture(VV) {
          (0, OV.g)(this, SV, VV, "f")
        }
        get isTintEnabled() {
          return (0, OV.c)(this, gV, "f")
        }
        set isTintEnabled(VV) {
          (0, OV.g)(this, gV, VV, "f")
        }
        get tintTexture() {
          return (0, OV.c)(this, jV, "f")
        }
        set tintTexture(VV) {
          (0, OV.g)(this, jV, VV, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ZV) {
          let cV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ZV, "PBRClearCoat", 100, new mV, cV), this._isEnabled = !1, XV.set(this, (0, OV.k)(this, KV, !1)), this.intensity = ((0, OV.k)(this, rV), (0, OV.k)(this, WV, 1)), this.roughness = ((0, OV.k)(this, dV), (0, OV.k)(this, aV, 0)), this._indexOfRefraction = ((0, OV.k)(this, iV), VV._DefaultIndexOfRefraction), PV.set(this, (0, OV.k)(this, zV, VV._DefaultIndexOfRefraction)), this._texture = ((0, OV.k)(this, uV), null), tV.set(this, (0, OV.k)(this, vV, null)), this._useRoughnessFromMainTexture = ((0, OV.k)(this, DV), !0), pV.set(this, (0, OV.k)(this, BV, !0)), this._textureRoughness = ((0, OV.k)(this, QV), null), fV.set(this, (0, OV.k)(this, oV, null)), this._remapF0OnInterfaceChange = ((0, OV.k)(this, qV), !0), IV.set(this, (0, OV.k)(this, GV, !0)), this._bumpTexture = ((0, OV.k)(this, JV), null), SV.set(this, (0, OV.k)(this, RV, null)), this._isTintEnabled = ((0, OV.k)(this, MV), !1), gV.set(this, (0, OV.k)(this, AV, !1)), this.tintColor = ((0, OV.k)(this, xV), (0, OV.k)(this, VX, NV.d.White())), this.tintColorAtDistance = ((0, OV.k)(this, XX), (0, OV.k)(this, PX, 1)), this.tintThickness = ((0, OV.k)(this, tX), (0, OV.k)(this, pX, 1)), this._tintTexture = ((0, OV.k)(this, fX), null), jV.set(this, (0, OV.k)(this, IX, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, OV.k)(this, SX), this._internalMarkAllSubMeshesAsTexturesDirty = ZV._dirtyCallbacks[1]
        }
        isReadyForSubMesh(VV, XV, PV) {
          if (!this._isEnabled) return !0;
          const tV = this._material._disableBumpMap;
          if (VV._areTexturesDirty && XV.texturesEnabled) {
            if (this._texture && yV.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && yV.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (PV.getCaps().standardDerivatives && this._bumpTexture && yV.b.ClearCoatBumpTextureEnabled && !tV && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && yV.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(XV, PV) {
          this._isEnabled ? (XV.CLEARCOAT = !0, XV.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, XV.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, XV._areTexturesDirty && PV.texturesEnabled && (this._texture && yV.b.ClearCoatTextureEnabled ? (0, HV.Z)(this._texture, XV, "CLEARCOAT_TEXTURE") : XV.CLEARCOAT_TEXTURE = !1, this._textureRoughness && yV.b.ClearCoatTextureEnabled ? (0, HV.Z)(this._textureRoughness, XV, "CLEARCOAT_TEXTURE_ROUGHNESS") : XV.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && yV.b.ClearCoatBumpTextureEnabled ? (0, HV.Z)(this._bumpTexture, XV, "CLEARCOAT_BUMP") : XV.CLEARCOAT_BUMP = !1, XV.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === VV._DefaultIndexOfRefraction, this._isTintEnabled ? (XV.CLEARCOAT_TINT = !0, this._tintTexture && yV.b.ClearCoatTintTextureEnabled ? ((0, HV.Z)(this._tintTexture, XV, "CLEARCOAT_TINT_TEXTURE"), XV.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : XV.CLEARCOAT_TINT_TEXTURE = !1) : (XV.CLEARCOAT_TINT = !1, XV.CLEARCOAT_TINT_TEXTURE = !1))) : (XV.CLEARCOAT = !1, XV.CLEARCOAT_TEXTURE = !1, XV.CLEARCOAT_TEXTURE_ROUGHNESS = !1, XV.CLEARCOAT_BUMP = !1, XV.CLEARCOAT_TINT = !1, XV.CLEARCOAT_TINT_TEXTURE = !1, XV.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, XV.CLEARCOAT_DEFAULTIOR = !1, XV.CLEARCOAT_TEXTUREDIRECTUV = 0, XV.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, XV.CLEARCOAT_BUMPDIRECTUV = 0, XV.CLEARCOAT_REMAP_F0 = !1, XV.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, XV.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(VV, XV, PV, tV) {
          if (!this._isEnabled) return;
          const pV = tV.materialDefines,
            fV = this._material.isFrozen,
            IV = this._material._disableBumpMap,
            SV = this._material._invertNormalMapX,
            gV = this._material._invertNormalMapY;
          if (!VV.useUbo || !fV || !VV.isSync) {
            (this._texture || this._textureRoughness) && yV.b.ClearCoatTextureEnabled && (VV.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, HV.x)(this._texture, VV, "clearCoat"), this._textureRoughness && !pV.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, HV.x)(this._textureRoughness, VV, "clearCoatRoughness")), this._bumpTexture && PV.getCaps().standardDerivatives && yV.b.ClearCoatTextureEnabled && !IV && (VV.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, HV.x)(this._bumpTexture, VV, "clearCoatBump"), XV._mirroredCameraPosition ? VV.updateFloat2("vClearCoatTangentSpaceParams", SV ? 1 : -1, gV ? 1 : -1) : VV.updateFloat2("vClearCoatTangentSpaceParams", SV ? -1 : 1, gV ? -1 : 1)), this._tintTexture && yV.b.ClearCoatTintTextureEnabled && (VV.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, HV.x)(this._tintTexture, VV, "clearCoatTint")), VV.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const tV = 1 - this._indexOfRefraction,
              fV = 1 + this._indexOfRefraction,
              jV = Math.pow(-tV / fV, 2),
              ZV = 1 / this._indexOfRefraction;
            VV.updateFloat4("vClearCoatRefractionParams", jV, ZV, tV, fV), this._isTintEnabled && (VV.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), VV.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          XV.texturesEnabled && (this._texture && yV.b.ClearCoatTextureEnabled && VV.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !pV.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && yV.b.ClearCoatTextureEnabled && VV.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && PV.getCaps().standardDerivatives && yV.b.ClearCoatBumpTextureEnabled && !IV && VV.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && yV.b.ClearCoatTintTextureEnabled && VV.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(VV) {
          return this._texture === VV || (this._textureRoughness === VV || (this._bumpTexture === VV || this._tintTexture === VV))
        }
        getActiveTextures(VV) {
          this._texture && VV.push(this._texture), this._textureRoughness && VV.push(this._textureRoughness), this._bumpTexture && VV.push(this._bumpTexture), this._tintTexture && VV.push(this._tintTexture)
        }
        getAnimatables(VV) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && VV.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && VV.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && VV.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && VV.push(this._tintTexture)
        }
        dispose(VV) {
          VV && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(VV, XV, PV) {
          return VV.CLEARCOAT_BUMP && XV.addFallback(PV++, "CLEARCOAT_BUMP"), VV.CLEARCOAT_TINT && XV.addFallback(PV++, "CLEARCOAT_TINT"), VV.CLEARCOAT && XV.addFallback(PV++, "CLEARCOAT"), PV
        }
        getSamplers(VV) {
          VV.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, pV = new WeakMap, fV = new WeakMap, IV = new WeakMap, SV = new WeakMap, gV = new WeakMap, jV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(EV[Symbol.metadata] ?? null) : void 0;
        ZV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], cV = [(0, FV.K)()], bV = [(0, FV.K)()], kV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], LV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], TV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], wV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], nV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], eV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], sV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], YV = [(0, FV.n)()], UV = [(0, FV.K)()], CV = [(0, FV.K)()], lV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], (0, OV.j)(VV, null, ZV, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isEnabled" in VV,
            get: VV => VV.isEnabled,
            set: (VV, XV) => {
              VV.isEnabled = XV
            }
          },
          metadata: XV
        }, KV, rV), (0, OV.j)(VV, null, kV, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: VV => "indexOfRefraction" in VV,
            get: VV => VV.indexOfRefraction,
            set: (VV, XV) => {
              VV.indexOfRefraction = XV
            }
          },
          metadata: XV
        }, zV, uV), (0, OV.j)(VV, null, LV, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: VV => "texture" in VV,
            get: VV => VV.texture,
            set: (VV, XV) => {
              VV.texture = XV
            }
          },
          metadata: XV
        }, vV, DV), (0, OV.j)(VV, null, TV, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "useRoughnessFromMainTexture" in VV,
            get: VV => VV.useRoughnessFromMainTexture,
            set: (VV, XV) => {
              VV.useRoughnessFromMainTexture = XV
            }
          },
          metadata: XV
        }, BV, QV), (0, OV.j)(VV, null, wV, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: VV => "textureRoughness" in VV,
            get: VV => VV.textureRoughness,
            set: (VV, XV) => {
              VV.textureRoughness = XV
            }
          },
          metadata: XV
        }, oV, qV), (0, OV.j)(VV, null, nV, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: VV => "remapF0OnInterfaceChange" in VV,
            get: VV => VV.remapF0OnInterfaceChange,
            set: (VV, XV) => {
              VV.remapF0OnInterfaceChange = XV
            }
          },
          metadata: XV
        }, GV, JV), (0, OV.j)(VV, null, eV, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "bumpTexture" in VV,
            get: VV => VV.bumpTexture,
            set: (VV, XV) => {
              VV.bumpTexture = XV
            }
          },
          metadata: XV
        }, RV, MV), (0, OV.j)(VV, null, sV, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isTintEnabled" in VV,
            get: VV => VV.isTintEnabled,
            set: (VV, XV) => {
              VV.isTintEnabled = XV
            }
          },
          metadata: XV
        }, AV, xV), (0, OV.j)(VV, null, lV, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "tintTexture" in VV,
            get: VV => VV.tintTexture,
            set: (VV, XV) => {
              VV.tintTexture = XV
            }
          },
          metadata: XV
        }, IX, SX), (0, OV.j)(null, null, cV, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "intensity" in VV,
            get: VV => VV.intensity,
            set: (VV, XV) => {
              VV.intensity = XV
            }
          },
          metadata: XV
        }, WV, dV), (0, OV.j)(null, null, bV, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: VV => "roughness" in VV,
            get: VV => VV.roughness,
            set: (VV, XV) => {
              VV.roughness = XV
            }
          },
          metadata: XV
        }, aV, iV), (0, OV.j)(null, null, YV, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "tintColor" in VV,
            get: VV => VV.tintColor,
            set: (VV, XV) => {
              VV.tintColor = XV
            }
          },
          metadata: XV
        }, VX, XX), (0, OV.j)(null, null, UV, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: VV => "tintColorAtDistance" in VV,
            get: VV => VV.tintColorAtDistance,
            set: (VV, XV) => {
              VV.tintColorAtDistance = XV
            }
          },
          metadata: XV
        }, PX, tX), (0, OV.j)(null, null, CV, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: VV => "tintThickness" in VV,
            get: VV => VV.tintThickness,
            set: (VV, XV) => {
              VV.tintThickness = XV
            }
          },
          metadata: XV
        }, pX, fX), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV._DefaultIndexOfRefraction = 1.5, VV
    })();
    class XX extends oV.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let PX = (() => {
      var VV, XV, PV, tV;
      let pV, fV, IV, SV, gV, jV, ZV, cV = hV.c,
        bV = [],
        kV = [],
        LV = [],
        TV = [],
        wV = [],
        nV = [],
        eV = [],
        sV = [],
        YV = [],
        UV = [],
        CV = [],
        lV = [],
        EV = [],
        KV = [];
      return VV = class extends cV {
        get isEnabled() {
          return (0, OV.c)(this, XV, "f")
        }
        set isEnabled(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        get texture() {
          return (0, OV.c)(this, PV, "f")
        }
        set texture(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get thicknessTexture() {
          return (0, OV.c)(this, tV, "f")
        }
        set thicknessTexture(VV) {
          (0, OV.g)(this, tV, VV, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(pV) {
          let fV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(pV, "PBRIridescence", 110, new XX, fV), this._isEnabled = !1, XV.set(this, (0, OV.k)(this, bV, !1)), this.intensity = ((0, OV.k)(this, kV), (0, OV.k)(this, LV, 1)), this.minimumThickness = ((0, OV.k)(this, TV), (0, OV.k)(this, wV, VV._DefaultMinimumThickness)), this.maximumThickness = ((0, OV.k)(this, nV), (0, OV.k)(this, eV, VV._DefaultMaximumThickness)), this.indexOfRefraction = ((0, OV.k)(this, sV), (0, OV.k)(this, YV, VV._DefaultIndexOfRefraction)), this._texture = ((0, OV.k)(this, UV), null), PV.set(this, (0, OV.k)(this, CV, null)), this._thicknessTexture = ((0, OV.k)(this, lV), null), tV.set(this, (0, OV.k)(this, EV, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, OV.k)(this, KV), this._internalMarkAllSubMeshesAsTexturesDirty = pV._dirtyCallbacks[1]
        }
        isReadyForSubMesh(VV, XV) {
          if (!this._isEnabled) return !0;
          if (VV._areTexturesDirty && XV.texturesEnabled) {
            if (this._texture && yV.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && yV.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(VV, XV) {
          this._isEnabled ? (VV.IRIDESCENCE = !0, VV._areTexturesDirty && XV.texturesEnabled && (this._texture && yV.b.IridescenceTextureEnabled ? (0, HV.Z)(this._texture, VV, "IRIDESCENCE_TEXTURE") : VV.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && yV.b.IridescenceTextureEnabled ? (0, HV.Z)(this._thicknessTexture, VV, "IRIDESCENCE_THICKNESS_TEXTURE") : VV.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (VV.IRIDESCENCE = !1, VV.IRIDESCENCE_TEXTURE = !1, VV.IRIDESCENCE_THICKNESS_TEXTURE = !1, VV.IRIDESCENCE_TEXTUREDIRECTUV = 0, VV.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(VV, XV) {
          if (!this._isEnabled) return;
          const PV = this._material.isFrozen;
          VV.useUbo && PV && VV.isSync || ((this._texture || this._thicknessTexture) && yV.b.IridescenceTextureEnabled && (VV.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, HV.x)(this._texture, VV, "iridescence"), this._thicknessTexture && (0, HV.x)(this._thicknessTexture, VV, "iridescenceThickness")), VV.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), XV.texturesEnabled && (this._texture && yV.b.IridescenceTextureEnabled && VV.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && yV.b.IridescenceTextureEnabled && VV.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(VV) {
          return this._texture === VV || this._thicknessTexture === VV
        }
        getActiveTextures(VV) {
          this._texture && VV.push(this._texture), this._thicknessTexture && VV.push(this._thicknessTexture)
        }
        getAnimatables(VV) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && VV.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && VV.push(this._thicknessTexture)
        }
        dispose(VV) {
          VV && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(VV, XV, PV) {
          return VV.IRIDESCENCE && XV.addFallback(PV++, "IRIDESCENCE"), PV
        }
        getSamplers(VV) {
          VV.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(cV[Symbol.metadata] ?? null) : void 0;
        pV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], fV = [(0, FV.K)()], IV = [(0, FV.K)()], SV = [(0, FV.K)()], gV = [(0, FV.K)()], jV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], ZV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], (0, OV.j)(VV, null, pV, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isEnabled" in VV,
            get: VV => VV.isEnabled,
            set: (VV, XV) => {
              VV.isEnabled = XV
            }
          },
          metadata: XV
        }, bV, kV), (0, OV.j)(VV, null, jV, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: VV => "texture" in VV,
            get: VV => VV.texture,
            set: (VV, XV) => {
              VV.texture = XV
            }
          },
          metadata: XV
        }, CV, lV), (0, OV.j)(VV, null, ZV, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "thicknessTexture" in VV,
            get: VV => VV.thicknessTexture,
            set: (VV, XV) => {
              VV.thicknessTexture = XV
            }
          },
          metadata: XV
        }, EV, KV), (0, OV.j)(null, null, fV, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "intensity" in VV,
            get: VV => VV.intensity,
            set: (VV, XV) => {
              VV.intensity = XV
            }
          },
          metadata: XV
        }, LV, TV), (0, OV.j)(null, null, IV, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: VV => "minimumThickness" in VV,
            get: VV => VV.minimumThickness,
            set: (VV, XV) => {
              VV.minimumThickness = XV
            }
          },
          metadata: XV
        }, wV, nV), (0, OV.j)(null, null, SV, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: VV => "maximumThickness" in VV,
            get: VV => VV.maximumThickness,
            set: (VV, XV) => {
              VV.maximumThickness = XV
            }
          },
          metadata: XV
        }, eV, sV), (0, OV.j)(null, null, gV, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: VV => "indexOfRefraction" in VV,
            get: VV => VV.indexOfRefraction,
            set: (VV, XV) => {
              VV.indexOfRefraction = XV
            }
          },
          metadata: XV
        }, YV, UV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV._DefaultMinimumThickness = 100, VV._DefaultMaximumThickness = 400, VV._DefaultIndexOfRefraction = 1.3, VV
    })();
    class tX extends oV.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let pX = (() => {
      var VV, XV, PV, tV;
      let pV, fV, IV, SV, gV, jV = hV.c,
        ZV = [],
        cV = [],
        bV = [],
        kV = [],
        LV = [],
        TV = [],
        wV = [],
        nV = [],
        eV = [],
        sV = [];
      return VV = class extends jV {
        get isEnabled() {
          return (0, OV.c)(this, XV, "f")
        }
        set isEnabled(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        set angle(VV) {
          this.direction.x = Math.cos(VV), this.direction.y = Math.sin(VV)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, OV.c)(this, PV, "f")
        }
        set texture(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get legacy() {
          return (0, OV.c)(this, tV, "f")
        }
        set legacy(VV) {
          (0, OV.g)(this, tV, VV, "f")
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
        constructor(VV) {
          let pV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(VV, "PBRAnisotropic", 110, new tX, pV), this._isEnabled = !1, XV.set(this, (0, OV.k)(this, ZV, !1)), this.intensity = ((0, OV.k)(this, cV), (0, OV.k)(this, bV, 1)), this.direction = ((0, OV.k)(this, kV), (0, OV.k)(this, LV, new BV.n(1, 0))), this._texture = ((0, OV.k)(this, TV), null), PV.set(this, (0, OV.k)(this, wV, null)), this._legacy = ((0, OV.k)(this, nV), !1), tV.set(this, (0, OV.k)(this, eV, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, OV.k)(this, sV), this._internalMarkAllSubMeshesAsTexturesDirty = VV._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = VV._dirtyCallbacks[16]
        }
        isReadyForSubMesh(VV, XV) {
          return !this._isEnabled || !(VV._areTexturesDirty && XV.texturesEnabled && this._texture && yV.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(VV, XV, PV) {
          this._isEnabled ? (VV.ANISOTROPIC = this._isEnabled, this._isEnabled && !PV.isVerticesDataPresent(QV.k.TangentKind) && (VV._needUVs = !0, VV.MAINUV1 = !0), VV._areTexturesDirty && XV.texturesEnabled && (this._texture && yV.b.AnisotropicTextureEnabled ? (0, HV.Z)(this._texture, VV, "ANISOTROPIC_TEXTURE") : VV.ANISOTROPIC_TEXTURE = !1), VV._areMiscDirty && (VV.ANISOTROPIC_LEGACY = this._legacy)) : (VV.ANISOTROPIC = !1, VV.ANISOTROPIC_TEXTURE = !1, VV.ANISOTROPIC_TEXTUREDIRECTUV = 0, VV.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(VV, XV) {
          if (!this._isEnabled) return;
          const PV = this._material.isFrozen;
          VV.useUbo && PV && VV.isSync || (this._texture && yV.b.AnisotropicTextureEnabled && (VV.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, HV.x)(this._texture, VV, "anisotropy")), VV.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), XV.texturesEnabled && this._texture && yV.b.AnisotropicTextureEnabled && VV.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(VV) {
          return this._texture === VV
        }
        getActiveTextures(VV) {
          this._texture && VV.push(this._texture)
        }
        getAnimatables(VV) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && VV.push(this._texture)
        }
        dispose(VV) {
          VV && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(VV, XV, PV) {
          return VV.ANISOTROPIC && XV.addFallback(PV++, "ANISOTROPIC"), PV
        }
        getSamplers(VV) {
          VV.push("anisotropySampler")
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
        parse(VV, XV, PV) {
          super.parse(VV, XV, PV), void 0 === VV.legacy && (this.legacy = !0)
        }
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(jV[Symbol.metadata] ?? null) : void 0;
        pV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], fV = [(0, FV.K)()], IV = [(0, FV.D)()], SV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], gV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], (0, OV.j)(VV, null, pV, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isEnabled" in VV,
            get: VV => VV.isEnabled,
            set: (VV, XV) => {
              VV.isEnabled = XV
            }
          },
          metadata: XV
        }, ZV, cV), (0, OV.j)(VV, null, SV, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: VV => "texture" in VV,
            get: VV => VV.texture,
            set: (VV, XV) => {
              VV.texture = XV
            }
          },
          metadata: XV
        }, wV, nV), (0, OV.j)(VV, null, gV, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: VV => "legacy" in VV,
            get: VV => VV.legacy,
            set: (VV, XV) => {
              VV.legacy = XV
            }
          },
          metadata: XV
        }, eV, sV), (0, OV.j)(null, null, fV, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "intensity" in VV,
            get: VV => VV.intensity,
            set: (VV, XV) => {
              VV.intensity = XV
            }
          },
          metadata: XV
        }, bV, kV), (0, OV.j)(null, null, IV, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: VV => "direction" in VV,
            get: VV => VV.direction,
            set: (VV, XV) => {
              VV.direction = XV
            }
          },
          metadata: XV
        }, LV, TV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV
    })();
    class fX extends oV.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let IX = (() => {
      var VV, XV, PV, tV, pV, fV, IV, SV;
      let gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV = hV.c,
        eV = [],
        sV = [],
        YV = [],
        UV = [],
        CV = [],
        lV = [],
        EV = [],
        KV = [],
        rV = [],
        WV = [],
        dV = [],
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [];
      return VV = class extends nV {
        get isEnabled() {
          return (0, OV.c)(this, XV, "f")
        }
        set isEnabled(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, OV.c)(this, PV, "f")
        }
        set linkSheenWithAlbedo(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get texture() {
          return (0, OV.c)(this, tV, "f")
        }
        set texture(VV) {
          (0, OV.g)(this, tV, VV, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, OV.c)(this, pV, "f")
        }
        set useRoughnessFromMainTexture(VV) {
          (0, OV.g)(this, pV, VV, "f")
        }
        get roughness() {
          return (0, OV.c)(this, fV, "f")
        }
        set roughness(VV) {
          (0, OV.g)(this, fV, VV, "f")
        }
        get textureRoughness() {
          return (0, OV.c)(this, IV, "f")
        }
        set textureRoughness(VV) {
          (0, OV.g)(this, IV, VV, "f")
        }
        get albedoScaling() {
          return (0, OV.c)(this, SV, "f")
        }
        set albedoScaling(VV) {
          (0, OV.g)(this, SV, VV, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(VV) {
          let gV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(VV, "Sheen", 120, new fX, gV), this._isEnabled = !1, XV.set(this, (0, OV.k)(this, eV, !1)), this._linkSheenWithAlbedo = ((0, OV.k)(this, sV), !1), PV.set(this, (0, OV.k)(this, YV, !1)), this.intensity = ((0, OV.k)(this, UV), (0, OV.k)(this, CV, 1)), this.color = ((0, OV.k)(this, lV), (0, OV.k)(this, EV, NV.d.White())), this._texture = ((0, OV.k)(this, KV), null), tV.set(this, (0, OV.k)(this, rV, null)), this._useRoughnessFromMainTexture = ((0, OV.k)(this, WV), !0), pV.set(this, (0, OV.k)(this, dV, !0)), this._roughness = ((0, OV.k)(this, aV), null), fV.set(this, (0, OV.k)(this, iV, null)), this._textureRoughness = ((0, OV.k)(this, zV), null), IV.set(this, (0, OV.k)(this, uV, null)), this._albedoScaling = ((0, OV.k)(this, vV), !1), SV.set(this, (0, OV.k)(this, DV, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, OV.k)(this, BV), this._internalMarkAllSubMeshesAsTexturesDirty = VV._dirtyCallbacks[1]
        }
        isReadyForSubMesh(VV, XV) {
          if (!this._isEnabled) return !0;
          if (VV._areTexturesDirty && XV.texturesEnabled) {
            if (this._texture && yV.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && yV.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(VV, XV) {
          this._isEnabled ? (VV.SHEEN = !0, VV.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, VV.SHEEN_ROUGHNESS = null !== this._roughness, VV.SHEEN_ALBEDOSCALING = this._albedoScaling, VV.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, VV._areTexturesDirty && XV.texturesEnabled && (this._texture && yV.b.SheenTextureEnabled ? ((0, HV.Z)(this._texture, VV, "SHEEN_TEXTURE"), VV.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : VV.SHEEN_TEXTURE = !1, this._textureRoughness && yV.b.SheenTextureEnabled ? (0, HV.Z)(this._textureRoughness, VV, "SHEEN_TEXTURE_ROUGHNESS") : VV.SHEEN_TEXTURE_ROUGHNESS = !1)) : (VV.SHEEN = !1, VV.SHEEN_TEXTURE = !1, VV.SHEEN_TEXTURE_ROUGHNESS = !1, VV.SHEEN_LINKWITHALBEDO = !1, VV.SHEEN_ROUGHNESS = !1, VV.SHEEN_ALBEDOSCALING = !1, VV.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, VV.SHEEN_GAMMATEXTURE = !1, VV.SHEEN_TEXTUREDIRECTUV = 0, VV.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(VV, XV, PV, tV) {
          if (!this._isEnabled) return;
          const pV = tV.materialDefines,
            fV = this._material.isFrozen;
          VV.useUbo && fV && VV.isSync || ((this._texture || this._textureRoughness) && yV.b.SheenTextureEnabled && (VV.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, HV.x)(this._texture, VV, "sheen"), this._textureRoughness && !pV.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, HV.x)(this._textureRoughness, VV, "sheenRoughness")), VV.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && VV.updateFloat("vSheenRoughness", this._roughness)), XV.texturesEnabled && (this._texture && yV.b.SheenTextureEnabled && VV.setTexture("sheenSampler", this._texture), this._textureRoughness && !pV.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && yV.b.SheenTextureEnabled && VV.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(VV) {
          return this._texture === VV || this._textureRoughness === VV
        }
        getActiveTextures(VV) {
          this._texture && VV.push(this._texture), this._textureRoughness && VV.push(this._textureRoughness)
        }
        getAnimatables(VV) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && VV.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && VV.push(this._textureRoughness)
        }
        dispose(VV) {
          VV && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(VV, XV, PV) {
          return VV.SHEEN && XV.addFallback(PV++, "SHEEN"), PV
        }
        getSamplers(VV) {
          VV.push("sheenSampler", "sheenRoughnessSampler")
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
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, pV = new WeakMap, fV = new WeakMap, IV = new WeakMap, SV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(nV[Symbol.metadata] ?? null) : void 0;
        gV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], jV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], ZV = [(0, FV.K)()], cV = [(0, FV.n)()], bV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], kV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], LV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], TV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], wV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], (0, OV.j)(VV, null, gV, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isEnabled" in VV,
            get: VV => VV.isEnabled,
            set: (VV, XV) => {
              VV.isEnabled = XV
            }
          },
          metadata: XV
        }, eV, sV), (0, OV.j)(VV, null, jV, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: VV => "linkSheenWithAlbedo" in VV,
            get: VV => VV.linkSheenWithAlbedo,
            set: (VV, XV) => {
              VV.linkSheenWithAlbedo = XV
            }
          },
          metadata: XV
        }, YV, UV), (0, OV.j)(VV, null, bV, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: VV => "texture" in VV,
            get: VV => VV.texture,
            set: (VV, XV) => {
              VV.texture = XV
            }
          },
          metadata: XV
        }, rV, WV), (0, OV.j)(VV, null, kV, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "useRoughnessFromMainTexture" in VV,
            get: VV => VV.useRoughnessFromMainTexture,
            set: (VV, XV) => {
              VV.useRoughnessFromMainTexture = XV
            }
          },
          metadata: XV
        }, dV, aV), (0, OV.j)(VV, null, LV, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: VV => "roughness" in VV,
            get: VV => VV.roughness,
            set: (VV, XV) => {
              VV.roughness = XV
            }
          },
          metadata: XV
        }, iV, zV), (0, OV.j)(VV, null, TV, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: VV => "textureRoughness" in VV,
            get: VV => VV.textureRoughness,
            set: (VV, XV) => {
              VV.textureRoughness = XV
            }
          },
          metadata: XV
        }, uV, vV), (0, OV.j)(VV, null, wV, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: VV => "albedoScaling" in VV,
            get: VV => VV.albedoScaling,
            set: (VV, XV) => {
              VV.albedoScaling = XV
            }
          },
          metadata: XV
        }, DV, BV), (0, OV.j)(null, null, ZV, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "intensity" in VV,
            get: VV => VV.intensity,
            set: (VV, XV) => {
              VV.intensity = XV
            }
          },
          metadata: XV
        }, CV, lV), (0, OV.j)(null, null, cV, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: VV => "color" in VV,
            get: VV => VV.color,
            set: (VV, XV) => {
              VV.color = XV
            }
          },
          metadata: XV
        }, EV, KV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV
    })();
    class SX extends oV.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let gX = (() => {
      var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV;
      let nV, eV, sV, YV, UV, CV, lV, EV, KV, rV, WV, dV, aV, iV, zV, uV, vV, DV, QV, oV, qV, GV, JV, RV, MV, AV, xV, mV, VX, XX, PX = hV.c,
        tX = [],
        pX = [],
        fX = [],
        IX = [],
        gX = [],
        jX = [],
        ZX = [],
        cX = [],
        bX = [],
        kX = [],
        LX = [],
        TX = [],
        wX = [],
        nX = [],
        eX = [],
        sX = [],
        YX = [],
        UX = [],
        CX = [],
        lX = [],
        EX = [],
        OX = [],
        FX = [],
        KX = [],
        rX = [],
        WX = [],
        dX = [],
        aX = [],
        iX = [],
        zX = [],
        uX = [],
        vX = [],
        DX = [],
        BX = [],
        QX = [],
        oX = [],
        hX = [],
        qX = [],
        GX = [],
        JX = [],
        NX = [],
        RX = [],
        MX = [],
        AX = [],
        yX = [],
        xX = [],
        HX = [],
        mX = [],
        VP = [],
        XP = [],
        PP = [],
        tP = [],
        pP = [],
        fP = [],
        IP = [],
        SP = [],
        gP = [],
        jP = [],
        ZP = [],
        cP = [];
      return VV = class extends PX {
        get isRefractionEnabled() {
          return (0, OV.c)(this, XV, "f")
        }
        set isRefractionEnabled(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        get isTranslucencyEnabled() {
          return (0, OV.c)(this, PV, "f")
        }
        set isTranslucencyEnabled(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get isDispersionEnabled() {
          return (0, OV.c)(this, tV, "f")
        }
        set isDispersionEnabled(VV) {
          (0, OV.g)(this, tV, VV, "f")
        }
        get isScatteringEnabled() {
          return (0, OV.c)(this, pV, "f")
        }
        set isScatteringEnabled(VV) {
          (0, OV.g)(this, pV, VV, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(VV) {
          this._scene.enableSubSurfaceForPrePass() && VV && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(VV))
        }
        get useAlbedoToTintRefraction() {
          return (0, OV.c)(this, fV, "f")
        }
        set useAlbedoToTintRefraction(VV) {
          (0, OV.g)(this, fV, VV, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, OV.c)(this, IV, "f")
        }
        set useAlbedoToTintTranslucency(VV) {
          (0, OV.g)(this, IV, VV, "f")
        }
        get thicknessTexture() {
          return (0, OV.c)(this, SV, "f")
        }
        set thicknessTexture(VV) {
          (0, OV.g)(this, SV, VV, "f")
        }
        get refractionTexture() {
          return (0, OV.c)(this, gV, "f")
        }
        set refractionTexture(VV) {
          (0, OV.g)(this, gV, VV, "f")
        }
        get indexOfRefraction() {
          return (0, OV.c)(this, jV, "f")
        }
        set indexOfRefraction(VV) {
          (0, OV.g)(this, jV, VV, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(VV) {
          const XV = VV >= 1 ? VV : -1;
          this._volumeIndexOfRefraction !== XV && (this._volumeIndexOfRefraction = XV, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, OV.c)(this, ZV, "f")
        }
        set invertRefractionY(VV) {
          (0, OV.g)(this, ZV, VV, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, OV.c)(this, cV, "f")
        }
        set linkRefractionWithTransparency(VV) {
          (0, OV.g)(this, cV, VV, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, OV.c)(this, bV, "f")
        }
        set useMaskFromThicknessTexture(VV) {
          (0, OV.g)(this, bV, VV, "f")
        }
        get refractionIntensityTexture() {
          return (0, OV.c)(this, kV, "f")
        }
        set refractionIntensityTexture(VV) {
          (0, OV.g)(this, kV, VV, "f")
        }
        get translucencyIntensityTexture() {
          return (0, OV.c)(this, LV, "f")
        }
        set translucencyIntensityTexture(VV) {
          (0, OV.g)(this, LV, VV, "f")
        }
        get translucencyColorTexture() {
          return (0, OV.c)(this, TV, "f")
        }
        set translucencyColorTexture(VV) {
          (0, OV.g)(this, TV, VV, "f")
        }
        get useGltfStyleTextures() {
          return (0, OV.c)(this, wV, "f")
        }
        set useGltfStyleTextures(VV) {
          (0, OV.g)(this, wV, VV, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(VV) {
          this.legacyTranslucency = VV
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
        constructor(nV) {
          let eV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(nV, "PBRSubSurface", 130, new SX, eV), this._isRefractionEnabled = !1, XV.set(this, (0, OV.k)(this, tX, !1)), this._isTranslucencyEnabled = ((0, OV.k)(this, pX), !1), PV.set(this, (0, OV.k)(this, fX, !1)), this._isDispersionEnabled = ((0, OV.k)(this, IX), !1), tV.set(this, (0, OV.k)(this, gX, !1)), this._isScatteringEnabled = ((0, OV.k)(this, jX), !1), pV.set(this, (0, OV.k)(this, ZX, !1)), this._scatteringDiffusionProfileIndex = ((0, OV.k)(this, cX), (0, OV.k)(this, bX, 0)), this.refractionIntensity = ((0, OV.k)(this, kX), (0, OV.k)(this, LX, 1)), this.translucencyIntensity = ((0, OV.k)(this, TX), (0, OV.k)(this, wX, 1)), this._useAlbedoToTintRefraction = ((0, OV.k)(this, nX), !1), fV.set(this, (0, OV.k)(this, eX, !1)), this._useAlbedoToTintTranslucency = ((0, OV.k)(this, sX), !1), IV.set(this, (0, OV.k)(this, YX, !1)), this._thicknessTexture = ((0, OV.k)(this, UX), null), SV.set(this, (0, OV.k)(this, CX, null)), this._refractionTexture = ((0, OV.k)(this, lX), null), gV.set(this, (0, OV.k)(this, EX, null)), this._indexOfRefraction = ((0, OV.k)(this, OX), 1.5), jV.set(this, (0, OV.k)(this, FX, 1.5)), this._volumeIndexOfRefraction = ((0, OV.k)(this, KX), (0, OV.k)(this, rX, -1)), this._invertRefractionY = ((0, OV.k)(this, WX), !1), ZV.set(this, (0, OV.k)(this, dX, !1)), this._linkRefractionWithTransparency = ((0, OV.k)(this, aX), !1), cV.set(this, (0, OV.k)(this, iX, !1)), this.minimumThickness = ((0, OV.k)(this, zX), (0, OV.k)(this, uX, 0)), this.maximumThickness = ((0, OV.k)(this, vX), (0, OV.k)(this, DX, 1)), this.useThicknessAsDepth = ((0, OV.k)(this, BX), (0, OV.k)(this, QX, !1)), this.tintColor = ((0, OV.k)(this, oX), (0, OV.k)(this, hX, NV.d.White())), this.tintColorAtDistance = ((0, OV.k)(this, qX), (0, OV.k)(this, GX, 1)), this.dispersion = ((0, OV.k)(this, JX), (0, OV.k)(this, NX, 0)), this.diffusionDistance = ((0, OV.k)(this, RX), (0, OV.k)(this, MX, NV.d.White())), this._useMaskFromThicknessTexture = ((0, OV.k)(this, AX), !1), bV.set(this, (0, OV.k)(this, yX, !1)), this._refractionIntensityTexture = ((0, OV.k)(this, xX), null), kV.set(this, (0, OV.k)(this, HX, null)), this._translucencyIntensityTexture = ((0, OV.k)(this, mX), null), LV.set(this, (0, OV.k)(this, VP, null)), this.translucencyColor = ((0, OV.k)(this, XP), (0, OV.k)(this, PP, null)), this._translucencyColorTexture = ((0, OV.k)(this, tP), null), TV.set(this, (0, OV.k)(this, pP, null)), this._useGltfStyleTextures = ((0, OV.k)(this, fP), !0), wV.set(this, (0, OV.k)(this, IP, !0)), this.applyAlbedoAfterSubSurface = ((0, OV.k)(this, SP), (0, OV.k)(this, gP, VV.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, OV.k)(this, jP), (0, OV.k)(this, ZP, VV.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, OV.k)(this, cP), this._scene = nV.xJ(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = nV._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = nV._dirtyCallbacks[32]
        }
        isReadyForSubMesh(VV, XV) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (VV._areTexturesDirty && XV.texturesEnabled) {
            if (this._thicknessTexture && yV.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && yV.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && yV.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && yV.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const VV = this._getRefractionTexture(XV);
            if (VV && yV.b.RefractionTextureEnabled && !VV.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(VV, XV) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return VV.SUBSURFACE = !1, VV.SS_DISPERSION = !1, VV.SS_TRANSLUCENCY = !1, VV.SS_SCATTERING = !1, VV.SS_REFRACTION = !1, VV.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, VV.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, VV.SS_THICKNESSANDMASK_TEXTURE = !1, VV.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, VV.SS_HAS_THICKNESS = !1, VV.SS_REFRACTIONINTENSITY_TEXTURE = !1, VV.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, VV.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, VV.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, VV.SS_REFRACTIONMAP_3D = !1, VV.SS_REFRACTIONMAP_OPPOSITEZ = !1, VV.SS_LODINREFRACTIONALPHA = !1, VV.SS_GAMMAREFRACTION = !1, VV.SS_RGBDREFRACTION = !1, VV.SS_LINEARSPECULARREFRACTION = !1, VV.SS_LINKREFRACTIONTOTRANSPARENCY = !1, VV.SS_ALBEDOFORREFRACTIONTINT = !1, VV.SS_ALBEDOFORTRANSLUCENCYTINT = !1, VV.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, VV.SS_USE_THICKNESS_AS_DEPTH = !1, VV.SS_USE_GLTF_TEXTURES = !1, VV.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, VV.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, VV.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(VV.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (VV._areTexturesDirty) {
            if (VV.SUBSURFACE = !0, VV.SS_DISPERSION = this._isDispersionEnabled, VV.SS_TRANSLUCENCY = this._isTranslucencyEnabled, VV.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, VV.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, VV.SS_SCATTERING = this._isScatteringEnabled, VV.SS_THICKNESSANDMASK_TEXTURE = !1, VV.SS_REFRACTIONINTENSITY_TEXTURE = !1, VV.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, VV.SS_HAS_THICKNESS = !1, VV.SS_USE_GLTF_TEXTURES = !1, VV.SS_REFRACTION = !1, VV.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, VV.SS_REFRACTIONMAP_3D = !1, VV.SS_GAMMAREFRACTION = !1, VV.SS_RGBDREFRACTION = !1, VV.SS_LINEARSPECULARREFRACTION = !1, VV.SS_REFRACTIONMAP_OPPOSITEZ = !1, VV.SS_LODINREFRACTIONALPHA = !1, VV.SS_LINKREFRACTIONTOTRANSPARENCY = !1, VV.SS_ALBEDOFORREFRACTIONTINT = !1, VV.SS_ALBEDOFORTRANSLUCENCYTINT = !1, VV.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, VV.SS_USE_THICKNESS_AS_DEPTH = !1, VV.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, VV.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, VV._areTexturesDirty && XV.texturesEnabled && (this._thicknessTexture && yV.b.ThicknessTextureEnabled && (0, HV.Z)(this._thicknessTexture, VV, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && yV.b.RefractionIntensityTextureEnabled && (0, HV.Z)(this._refractionIntensityTexture, VV, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && yV.b.TranslucencyIntensityTextureEnabled && (0, HV.Z)(this._translucencyIntensityTexture, VV, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && yV.b.TranslucencyColorTextureEnabled && ((0, HV.Z)(this._translucencyColorTexture, VV, "SS_TRANSLUCENCYCOLOR_TEXTURE"), VV.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), VV.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, VV.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, VV.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, VV.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && XV.texturesEnabled) {
              const PV = this._getRefractionTexture(XV);
              PV && yV.b.RefractionTextureEnabled && (VV.SS_REFRACTION = !0, VV.SS_REFRACTIONMAP_3D = PV.isCube, VV.SS_GAMMAREFRACTION = PV.gammaSpace, VV.SS_RGBDREFRACTION = PV.isRGBD, VV.SS_LINEARSPECULARREFRACTION = PV.linearSpecularLOD, VV.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && PV.isCube ? !PV.invertZ : PV.invertZ, VV.SS_LODINREFRACTIONALPHA = PV.lodLevelInAlpha, VV.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, VV.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, VV.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = PV.isCube && PV.boundingBoxSize, VV.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (VV.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(VV, XV, PV, tV) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) VV.updateFloat2("vThicknessParam", 0, 0);
            else {
              tV.getRenderingMesh().getWorldMatrix().decompose(BV.l.hL[0]);
              const XV = Math.max(Math.abs(BV.l.hL[0].x), Math.abs(BV.l.hL[0].y), Math.abs(BV.l.hL[0].z));
              VV.updateFloat2("vThicknessParam", this.minimumThickness * XV, (this.maximumThickness - this.minimumThickness) * XV)
            }
        }
        bindForSubMesh(VV, XV, PV, tV) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const pV = tV.materialDefines,
            fV = this._material.isFrozen,
            IV = this._material.realTimeFiltering,
            SV = pV.LODBASEDMICROSFURACE,
            gV = this._getRefractionTexture(XV);
          if (!VV.useUbo || !fV || !VV.isSync) {
            if (this._thicknessTexture && yV.b.ThicknessTextureEnabled && (VV.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, HV.x)(this._thicknessTexture, VV, "thickness")), this._refractionIntensityTexture && yV.b.RefractionIntensityTextureEnabled && pV.SS_REFRACTIONINTENSITY_TEXTURE && (VV.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, HV.x)(this._refractionIntensityTexture, VV, "refractionIntensity")), this._translucencyColorTexture && yV.b.TranslucencyColorTextureEnabled && pV.SS_TRANSLUCENCYCOLOR_TEXTURE && (VV.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, HV.x)(this._translucencyColorTexture, VV, "translucencyColor")), this._translucencyIntensityTexture && yV.b.TranslucencyIntensityTextureEnabled && pV.SS_TRANSLUCENCYINTENSITY_TEXTURE && (VV.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, HV.x)(this._translucencyIntensityTexture, VV, "translucencyIntensity")), gV && yV.b.RefractionTextureEnabled) {
              VV.JXV("refractionMatrix", gV.getRefractionTextureMatrix());
              let XV = 1;
              gV.isCube || gV.depth && (XV = gV.depth);
              const PV = gV.getSize().width,
                tV = this.volumeIndexOfRefraction;
              if (VV.updateFloat4("vRefractionInfos", gV.level, 1 / tV, XV, this._invertRefractionY ? -1 : 1), VV.updateFloat4("vRefractionMicrosurfaceInfos", PV, gV.lodGenerationScale, gV.lodGenerationOffset, 1 / this.indexOfRefraction), IV && VV.updateFloat2("vRefractionFilteringInfo", PV, Math.log2(PV)), gV.boundingBoxSize) {
                const XV = gV;
                VV.updateVector3("vRefractionPosition", XV.boundingBoxPosition), VV.updateVector3("vRefractionSize", XV.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && VV.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), VV.updateColor3("vDiffusionDistance", this.diffusionDistance), VV.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), VV.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), VV.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), VV.updateFloat("dispersion", this.dispersion)
          }
          XV.texturesEnabled && (this._thicknessTexture && yV.b.ThicknessTextureEnabled && VV.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && yV.b.RefractionIntensityTextureEnabled && pV.SS_REFRACTIONINTENSITY_TEXTURE && VV.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && yV.b.TranslucencyIntensityTextureEnabled && pV.SS_TRANSLUCENCYINTENSITY_TEXTURE && VV.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && yV.b.TranslucencyColorTextureEnabled && pV.SS_TRANSLUCENCYCOLOR_TEXTURE && VV.setTexture("translucencyColorSampler", this._translucencyColorTexture), gV && yV.b.RefractionTextureEnabled && (SV ? VV.setTexture("refractionSampler", gV) : (VV.setTexture("refractionSampler", gV._lodTextureMid || gV), VV.setTexture("refractionSamplerLow", gV._lodTextureLow || gV), VV.setTexture("refractionSamplerHigh", gV._lodTextureHigh || gV))))
        }
        _getRefractionTexture(VV) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? VV.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(VV) {
          yV.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && VV.push(this._refractionTexture)
        }
        hasTexture(VV) {
          return this._thicknessTexture === VV || (this._refractionTexture === VV || (this._refractionIntensityTexture === VV || (this._translucencyIntensityTexture === VV || this._translucencyColorTexture === VV)))
        }
        hasRenderTargetTextures() {
          return !!(yV.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(VV) {
          this._thicknessTexture && VV.push(this._thicknessTexture), this._refractionTexture && VV.push(this._refractionTexture), this._refractionIntensityTexture && VV.push(this._refractionIntensityTexture), this._translucencyColorTexture && VV.push(this._translucencyColorTexture), this._translucencyIntensityTexture && VV.push(this._translucencyIntensityTexture)
        }
        getAnimatables(VV) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && VV.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && VV.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && VV.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && VV.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && VV.push(this._translucencyIntensityTexture)
        }
        dispose(VV) {
          VV && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(VV, XV, PV) {
          return VV.SS_SCATTERING && XV.addFallback(PV++, "SS_SCATTERING"), VV.SS_TRANSLUCENCY && XV.addFallback(PV++, "SS_TRANSLUCENCY"), PV
        }
        getSamplers(VV) {
          VV.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, pV = new WeakMap, fV = new WeakMap, IV = new WeakMap, SV = new WeakMap, gV = new WeakMap, jV = new WeakMap, ZV = new WeakMap, cV = new WeakMap, bV = new WeakMap, kV = new WeakMap, LV = new WeakMap, TV = new WeakMap, wV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(PX[Symbol.metadata] ?? null) : void 0;
        nV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], eV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], sV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], YV = [(0, FV.K)(), (0, FV.g)("_markScenePrePassDirty")], UV = [(0, FV.K)()], CV = [(0, FV.K)()], lV = [(0, FV.K)()], EV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], KV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], rV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], WV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], dV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], aV = [(0, FV.K)()], iV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], zV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], uV = [(0, FV.K)()], vV = [(0, FV.K)()], DV = [(0, FV.K)()], QV = [(0, FV.n)()], oV = [(0, FV.K)()], qV = [(0, FV.K)()], GV = [(0, FV.n)()], JV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], RV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], MV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], AV = [(0, FV.n)()], xV = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], mV = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], VX = [(0, FV.K)()], XX = [(0, FV.K)()], (0, OV.j)(VV, null, nV, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isRefractionEnabled" in VV,
            get: VV => VV.isRefractionEnabled,
            set: (VV, XV) => {
              VV.isRefractionEnabled = XV
            }
          },
          metadata: XV
        }, tX, pX), (0, OV.j)(VV, null, eV, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isTranslucencyEnabled" in VV,
            get: VV => VV.isTranslucencyEnabled,
            set: (VV, XV) => {
              VV.isTranslucencyEnabled = XV
            }
          },
          metadata: XV
        }, fX, IX), (0, OV.j)(VV, null, sV, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isDispersionEnabled" in VV,
            get: VV => VV.isDispersionEnabled,
            set: (VV, XV) => {
              VV.isDispersionEnabled = XV
            }
          },
          metadata: XV
        }, gX, jX), (0, OV.j)(VV, null, YV, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isScatteringEnabled" in VV,
            get: VV => VV.isScatteringEnabled,
            set: (VV, XV) => {
              VV.isScatteringEnabled = XV
            }
          },
          metadata: XV
        }, ZX, cX), (0, OV.j)(VV, null, EV, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAlbedoToTintRefraction" in VV,
            get: VV => VV.useAlbedoToTintRefraction,
            set: (VV, XV) => {
              VV.useAlbedoToTintRefraction = XV
            }
          },
          metadata: XV
        }, eX, sX), (0, OV.j)(VV, null, KV, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAlbedoToTintTranslucency" in VV,
            get: VV => VV.useAlbedoToTintTranslucency,
            set: (VV, XV) => {
              VV.useAlbedoToTintTranslucency = XV
            }
          },
          metadata: XV
        }, YX, UX), (0, OV.j)(VV, null, rV, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "thicknessTexture" in VV,
            get: VV => VV.thicknessTexture,
            set: (VV, XV) => {
              VV.thicknessTexture = XV
            }
          },
          metadata: XV
        }, CX, lX), (0, OV.j)(VV, null, WV, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "refractionTexture" in VV,
            get: VV => VV.refractionTexture,
            set: (VV, XV) => {
              VV.refractionTexture = XV
            }
          },
          metadata: XV
        }, EX, OX), (0, OV.j)(VV, null, dV, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: VV => "indexOfRefraction" in VV,
            get: VV => VV.indexOfRefraction,
            set: (VV, XV) => {
              VV.indexOfRefraction = XV
            }
          },
          metadata: XV
        }, FX, KX), (0, OV.j)(VV, null, iV, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: VV => "invertRefractionY" in VV,
            get: VV => VV.invertRefractionY,
            set: (VV, XV) => {
              VV.invertRefractionY = XV
            }
          },
          metadata: XV
        }, dX, aX), (0, OV.j)(VV, null, zV, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: VV => "linkRefractionWithTransparency" in VV,
            get: VV => VV.linkRefractionWithTransparency,
            set: (VV, XV) => {
              VV.linkRefractionWithTransparency = XV
            }
          },
          metadata: XV
        }, iX, zX), (0, OV.j)(VV, null, JV, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "useMaskFromThicknessTexture" in VV,
            get: VV => VV.useMaskFromThicknessTexture,
            set: (VV, XV) => {
              VV.useMaskFromThicknessTexture = XV
            }
          },
          metadata: XV
        }, yX, xX), (0, OV.j)(VV, null, RV, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "refractionIntensityTexture" in VV,
            get: VV => VV.refractionIntensityTexture,
            set: (VV, XV) => {
              VV.refractionIntensityTexture = XV
            }
          },
          metadata: XV
        }, HX, mX), (0, OV.j)(VV, null, MV, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "translucencyIntensityTexture" in VV,
            get: VV => VV.translucencyIntensityTexture,
            set: (VV, XV) => {
              VV.translucencyIntensityTexture = XV
            }
          },
          metadata: XV
        }, VP, XP), (0, OV.j)(VV, null, xV, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "translucencyColorTexture" in VV,
            get: VV => VV.translucencyColorTexture,
            set: (VV, XV) => {
              VV.translucencyColorTexture = XV
            }
          },
          metadata: XV
        }, pP, fP), (0, OV.j)(VV, null, mV, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: VV => "useGltfStyleTextures" in VV,
            get: VV => VV.useGltfStyleTextures,
            set: (VV, XV) => {
              VV.useGltfStyleTextures = XV
            }
          },
          metadata: XV
        }, IP, SP), (0, OV.j)(null, null, UV, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: VV => "_scatteringDiffusionProfileIndex" in VV,
            get: VV => VV._scatteringDiffusionProfileIndex,
            set: (VV, XV) => {
              VV._scatteringDiffusionProfileIndex = XV
            }
          },
          metadata: XV
        }, bX, kX), (0, OV.j)(null, null, CV, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "refractionIntensity" in VV,
            get: VV => VV.refractionIntensity,
            set: (VV, XV) => {
              VV.refractionIntensity = XV
            }
          },
          metadata: XV
        }, LX, TX), (0, OV.j)(null, null, lV, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "translucencyIntensity" in VV,
            get: VV => VV.translucencyIntensity,
            set: (VV, XV) => {
              VV.translucencyIntensity = XV
            }
          },
          metadata: XV
        }, wX, nX), (0, OV.j)(null, null, aV, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: VV => "_volumeIndexOfRefraction" in VV,
            get: VV => VV._volumeIndexOfRefraction,
            set: (VV, XV) => {
              VV._volumeIndexOfRefraction = XV
            }
          },
          metadata: XV
        }, rX, WX), (0, OV.j)(null, null, uV, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: VV => "minimumThickness" in VV,
            get: VV => VV.minimumThickness,
            set: (VV, XV) => {
              VV.minimumThickness = XV
            }
          },
          metadata: XV
        }, uX, vX), (0, OV.j)(null, null, vV, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: VV => "maximumThickness" in VV,
            get: VV => VV.maximumThickness,
            set: (VV, XV) => {
              VV.maximumThickness = XV
            }
          },
          metadata: XV
        }, DX, BX), (0, OV.j)(null, null, DV, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: VV => "useThicknessAsDepth" in VV,
            get: VV => VV.useThicknessAsDepth,
            set: (VV, XV) => {
              VV.useThicknessAsDepth = XV
            }
          },
          metadata: XV
        }, QX, oX), (0, OV.j)(null, null, QV, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "tintColor" in VV,
            get: VV => VV.tintColor,
            set: (VV, XV) => {
              VV.tintColor = XV
            }
          },
          metadata: XV
        }, hX, qX), (0, OV.j)(null, null, oV, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: VV => "tintColorAtDistance" in VV,
            get: VV => VV.tintColorAtDistance,
            set: (VV, XV) => {
              VV.tintColorAtDistance = XV
            }
          },
          metadata: XV
        }, GX, JX), (0, OV.j)(null, null, qV, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: VV => "dispersion" in VV,
            get: VV => VV.dispersion,
            set: (VV, XV) => {
              VV.dispersion = XV
            }
          },
          metadata: XV
        }, NX, RX), (0, OV.j)(null, null, GV, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: VV => "diffusionDistance" in VV,
            get: VV => VV.diffusionDistance,
            set: (VV, XV) => {
              VV.diffusionDistance = XV
            }
          },
          metadata: XV
        }, MX, AX), (0, OV.j)(null, null, AV, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "translucencyColor" in VV,
            get: VV => VV.translucencyColor,
            set: (VV, XV) => {
              VV.translucencyColor = XV
            }
          },
          metadata: XV
        }, PP, tP), (0, OV.j)(null, null, VX, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: VV => "applyAlbedoAfterSubSurface" in VV,
            get: VV => VV.applyAlbedoAfterSubSurface,
            set: (VV, XV) => {
              VV.applyAlbedoAfterSubSurface = XV
            }
          },
          metadata: XV
        }, gP, jP), (0, OV.j)(null, null, XX, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: VV => "legacyTranslucency" in VV,
            get: VV => VV.legacyTranslucency,
            set: (VV, XV) => {
              VV.legacyTranslucency = XV
            }
          },
          metadata: XV
        }, ZP, cP), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, VV.DEFAULT_LEGACY_TRANSLUCENCY = !1, VV
    })();
    var jX = PV(43672),
      ZX = PV(43659),
      cX = PV(43678),
      bX = PV(43686),
      kX = PV(43689),
      LX = PV(43696),
      TX = PV(43702),
      wX = PV(43709),
      nX = PV(43221);
    const eX = {
      effect: null,
      subMesh: null
    };
    class sX extends((0, TX.b)((0, LX.d)(oV.d))) {}
    class YX extends((0, RV.e)(sX)) {
      constructor(VV) {
        super(VV), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class UX extends((0, wX.d)(AV.b)) {}
    let CX = (() => {
      var VV, XV;
      let tV, pV = UX,
        IV = [],
        SV = [];
      return VV = class extends pV {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(VV) {
          this._realTimeFiltering = VV, this.NtV(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(VV) {
          this._realTimeFilteringQuality = VV, this.NtV(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, OV.c)(this, XV, "f")
        }
        set debugMode(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        constructor(PV, tV) {
          super(PV, tV, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || VV.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new BV.r(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = VV.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = NV.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new NV.d(0, 0, 0), this._albedoColor = new NV.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new NV.d(1, 1, 1), this._reflectionColor = new NV.d(1, 1, 1), this._emissiveColor = new NV.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = VV.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new rV.f(16), this._globalAmbientColor = new NV.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, XV.set(this, (0, OV.k)(this, IV, 0)), this.debugLimit = ((0, OV.k)(this, SV), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new GV(this), this.clearCoat = new VX(this), this.iridescence = new PX(this), this.anisotropy = new pX(this), this.sheen = new IX(this), this.subSurface = new gX(this), this.detailMap = new jX.c(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), yV.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = zV(this.xJ()), this.prePassConfiguration = new JV.e
        }
        get hasRenderTargetTextures() {
          return !!(yV.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === VV.PBRMATERIAL_OPAQUE || this._transparencyMode === VV.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === VV.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== VV.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(VV, XV, PV) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const tV = XV._drawWrapper;
          if (tV.effect && this.isFrozen && tV._wasPreviouslyReady && tV._wasPreviouslyUsingInstances === PV) return !0;
          XV.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), XV.materialDefines = new YX(this._eventInfo.defineNames));
          const pV = XV.materialDefines;
          if (this._isReadyForSubMesh(XV)) return !0;
          const fV = this.xJ(),
            IV = fV.QL();
          if (pV._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, fV.texturesEnabled)) {
            if (this._albedoTexture && yV.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && yV.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && yV.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && yV.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && yV.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const VV = this._getReflectionTexture();
            if (VV && yV.b.ReflectionTextureEnabled) {
              if (!VV.isReadyOrNotBlocking()) return !1;
              if (VV.irradianceTexture) {
                if (!VV.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!VV.sphericalPolynomial && VV.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && yV.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && yV.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (yV.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (IV.getCaps().standardDerivatives && this._bumpTexture && yV.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && yV.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = pV, this._eventInfo.subMesh = XV, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (pV._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (pV.AREALIGHTUSED || pV.CLUSTLIGHT_BATCH)
            for (let cV = 0; cV < VV.lightSources.length; cV++)
              if (!VV.lightSources[cV]._isReady()) return !1;
          if (IV.getCaps().standardDerivatives || VV.isVerticesDataPresent(QV.k.NormalKind) || (VV.createNormals(!0), KV.d.Warn("PBRMaterial: Normals have been created for the mesh: " + VV.name)), !(0, HV.b)(fV, VV, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const SV = XV.effect,
            gV = pV._areLightsDisposed,
            jV = this._prepareEffect(VV, XV.getRenderingMesh(), pV, this.onCompiled, this.onError, PV, null);
          let ZV = !1;
          if (jV)
            if (this._onEffectCreatedObservable && (eX.effect = jV, eX.subMesh = XV, this._onEffectCreatedObservable.notifyObservers(eX)), this.allowShaderHotSwapping && SV && !jV.isReady()) {
              if (pV.markAsUnprocessed(), ZV = this.isFrozen, gV) return pV._areLightsDisposed = !0, !1
            } else fV.resetCachedMaterial(), XV.setEffect(jV, pV, this._materialContext);
          return !(!XV.effect || !XV.effect.isReady()) && (pV._renderId = fV.getRenderId(), tV._wasPreviouslyReady = !ZV, tV._wasPreviouslyUsingInstances = !!PV, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(XV, PV, tV) {
          let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(XV, PV, tV, IV, SV), !tV.isDirty) return null;
          tV.markAsProcessed();
          const gV = this.xJ().QL(),
            jV = new xV.c;
          let ZV = 0;
          tV.USESPHERICALINVERTEX && jV.addFallback(ZV++, "USESPHERICALINVERTEX"), tV.FOG && jV.addFallback(ZV, "FOG"), tV.SPECULARAA && jV.addFallback(ZV, "SPECULARAA"), tV.POINTSIZE && jV.addFallback(ZV, "POINTSIZE"), tV.LOGARITHMICDEPTH && jV.addFallback(ZV, "LOGARITHMICDEPTH"), tV.PARALLAX && jV.addFallback(ZV, "PARALLAX"), tV.PARALLAX_RHS && jV.addFallback(ZV, "PARALLAX_RHS"), tV.PARALLAXOCCLUSION && jV.addFallback(ZV++, "PARALLAXOCCLUSION"), tV.ENVIRONMENTBRDF && jV.addFallback(ZV++, "ENVIRONMENTBRDF"), tV.TANGENT && jV.addFallback(ZV++, "TANGENT"), tV.BUMP && jV.addFallback(ZV++, "BUMP"), ZV = (0, HV.z)(tV, jV, this._maxSimultaneousLights, ZV), tV.SPECULARTERM && jV.addFallback(ZV++, "SPECULARTERM"), tV.USESPHERICALFROMREFLECTIONMAP && jV.addFallback(ZV++, "USESPHERICALFROMREFLECTIONMAP"), tV.USEIRRADIANCEMAP && jV.addFallback(ZV++, "USEIRRADIANCEMAP"), tV.LIGHTMAP && jV.addFallback(ZV++, "LIGHTMAP"), tV.NORMAL && jV.addFallback(ZV++, "NORMAL"), tV.AMBIENT && jV.addFallback(ZV++, "AMBIENT"), tV.EMISSIVE && jV.addFallback(ZV++, "EMISSIVE"), tV.VERTEXCOLOR && jV.addFallback(ZV++, "VERTEXCOLOR"), tV.MORPHTARGETS && jV.addFallback(ZV++, "MORPHTARGETS"), tV.MULTIVIEW && jV.addFallback(0, "MULTIVIEW");
          const cV = [QV.k.PositionKind];
          tV.NORMAL && cV.push(QV.k.NormalKind), tV.TANGENT && cV.push(QV.k.TangentKind);
          for (let VV = 1; VV <= 6; ++VV) tV["UV" + VV] && cV.push(`uv${1===VV?"":VV}`);
          tV.VERTEXCOLOR && cV.push(QV.k.ColorKind), (0, HV.E)(cV, XV, tV, jV), (0, HV.G)(cV, tV), (0, HV.H)(cV, XV, tV), (0, HV.B)(cV, XV, tV);
          let bV = "pbr";
          const kV = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            LV = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, HV.lb)(kV, LV, !0);
          const TV = ["Material", "Scene", "Mesh"],
            wV = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: tV.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = jV, this._eventInfo.fallbackRank = ZV, this._eventInfo.defines = tV, this._eventInfo.uniforms = kV, this._eventInfo.attributes = cV, this._eventInfo.samplers = LV, this._eventInfo.uniformBuffersNames = TV, this._eventInfo.customCode = void 0, this._eventInfo.mesh = XV, this._eventInfo.indexParameters = wV, this._callbackPluginEventGeneric(128, this._eventInfo), kX.b.AddUniformsAndSamplers(kV, LV), JV.e.AddUniforms(kV), JV.e.AddSamplers(LV), (0, ZX.e)(kV), this._useVertexPulling) {
            const VV = PV?.geometry;
            VV && (this._vertexPullingMetadata = (0, cX.e)(VV), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((VV, XV) => {
              kV.push(`vp_${XV}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          MV.d && (MV.d.PrepareUniforms(kV, tV), MV.d.PrepareSamplers(LV, tV)), (0, HV.mb)({
            uniformsNames: kV,
            uniformBuffersNames: TV,
            samplers: LV,
            defines: tV,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const nV = {};
          this.customShaderNameResolve && (bV = this.customShaderNameResolve(bV, kV, TV, LV, tV, cV, nV));
          const eV = tV.toString(),
            sV = gV.createEffect(bV, {
              attributes: cV,
              uniformsNames: kV,
              uniformBuffersNames: TV,
              samplers: LV,
              defines: eV,
              fallbacks: jV,
              onCompiled: pV,
              onError: fV,
              indexParameters: wV,
              processFinalCode: nV.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: tV.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: VV._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, gV);
          return this._eventInfo.customCode = void 0, sV
        }
        _prepareDefines(XV, PV, tV) {
          let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const IV = PV.hasThinInstances,
            SV = this.xJ(),
            gV = SV.QL();
          (0, HV.V)(SV, XV, tV, !0, this._maxSimultaneousLights, this._disableLighting), tV._needNormals = !0, (0, HV.db)(SV, tV);
          const jV = this.needAlphaBlendingForMesh(XV) && this.xJ().useOrderIndependentTransparency;
          if ((0, HV.hb)(SV, tV, this.canRenderToMRT && !jV), (0, HV.fb)(SV, tV, jV), kX.b.PrepareDefines(gV.currentRenderPassId, XV, tV), tV.METALLICWORKFLOW = this.isMetallicWorkflow(), tV._areTexturesDirty) {
            tV._needUVs = !1;
            for (let VV = 1; VV <= 6; ++VV) tV["MAINUV" + VV] = !1;
            if (SV.texturesEnabled) {
              tV.ALBEDODIRECTUV = 0, tV.BASE_WEIGHTDIRECTUV = 0, tV.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, tV.AMBIENTDIRECTUV = 0, tV.OPACITYDIRECTUV = 0, tV.EMISSIVEDIRECTUV = 0, tV.REFLECTIVITYDIRECTUV = 0, tV.MICROSURFACEMAPDIRECTUV = 0, tV.METALLIC_REFLECTANCEDIRECTUV = 0, tV.REFLECTANCEDIRECTUV = 0, tV.BUMPDIRECTUV = 0, tV.LIGHTMAPDIRECTUV = 0, gV.getCaps().textureLOD && (tV.LODBASEDMICROSFURACE = !0), this._albedoTexture && yV.b.DiffuseTextureEnabled ? ((0, HV.Z)(this._albedoTexture, tV, "ALBEDO"), tV.GAMMAALBEDO = this._albedoTexture.gammaSpace) : tV.ALBEDO = !1, this._baseWeightTexture && yV.b.BaseWeightTextureEnabled ? (0, HV.Z)(this._baseWeightTexture, tV, "BASE_WEIGHT") : tV.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && yV.b.BaseDiffuseRoughnessTextureEnabled ? (0, HV.Z)(this._baseDiffuseRoughnessTexture, tV, "BASE_DIFFUSE_ROUGHNESS") : tV.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && yV.b.AmbientTextureEnabled ? ((0, HV.Z)(this._ambientTexture, tV, "AMBIENT"), tV.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : tV.AMBIENT = !1, this._opacityTexture && yV.b.OpacityTextureEnabled ? ((0, HV.Z)(this._opacityTexture, tV, "OPACITY"), tV.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : tV.OPACITY = !1;
              const VV = this._getReflectionTexture(),
                XV = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || gV.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, HV.U)(SV, VV, tV, this.realTimeFiltering, this.realTimeFilteringQuality, !XV), this._lightmapTexture && yV.b.LightmapTextureEnabled ? ((0, HV.Z)(this._lightmapTexture, tV, "LIGHTMAP"), tV.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, tV.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, tV.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : tV.LIGHTMAP = !1, this._emissiveTexture && yV.b.EmissiveTextureEnabled ? ((0, HV.Z)(this._emissiveTexture, tV, "EMISSIVE"), tV.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : tV.EMISSIVE = !1, yV.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, HV.Z)(this._metallicTexture, tV, "REFLECTIVITY"), tV.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, tV.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, tV.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, tV.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, tV.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, HV.Z)(this._reflectivityTexture, tV, "REFLECTIVITY"), tV.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, tV.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, tV.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : tV.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (tV.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, HV.Z)(this._metallicReflectanceTexture, tV, "METALLIC_REFLECTANCE"), tV.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : tV.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, HV.Z)(this._reflectanceTexture, tV, "REFLECTANCE"), tV.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : tV.REFLECTANCE = !1) : (tV.METALLIC_REFLECTANCE = !1, tV.REFLECTANCE = !1), this._microSurfaceTexture ? (0, HV.Z)(this._microSurfaceTexture, tV, "MICROSURFACEMAP") : tV.MICROSURFACEMAP = !1) : (tV.REFLECTIVITY = !1, tV.MICROSURFACEMAP = !1), gV.getCaps().standardDerivatives && this._bumpTexture && yV.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, HV.Z)(this._bumpTexture, tV, "BUMP"), this._useParallax && this._albedoTexture && yV.b.DiffuseTextureEnabled ? (tV.PARALLAX = !0, tV.PARALLAX_RHS = SV.useRightHandedSystem, tV.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : tV.PARALLAX = !1, tV.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (tV.BUMP = !1, tV.PARALLAX = !1, tV.PARALLAX_RHS = !1, tV.PARALLAXOCCLUSION = !1, tV.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && yV.b.ReflectionTextureEnabled ? (tV.ENVIRONMENTBRDF = !0, tV.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (tV.ENVIRONMENTBRDF = !1, tV.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? tV.ALPHAFROMALBEDO = !0 : tV.ALPHAFROMALBEDO = !1
            }
            tV.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === VV.LIGHTFALLOFF_STANDARD ? (tV.USEPHYSICALLIGHTFALLOFF = !1, tV.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === VV.LIGHTFALLOFF_GLTF ? (tV.USEPHYSICALLIGHTFALLOFF = !1, tV.USEGLTFLIGHTFALLOFF = !0) : (tV.USEPHYSICALLIGHTFALLOFF = !0, tV.USEGLTFLIGHTFALLOFF = !1), tV.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? tV.TWOSIDEDLIGHTING = !0 : tV.TWOSIDEDLIGHTING = !1, tV.MIRRORED = !!SV._mirroredCameraPosition, tV.SPECULARAA = gV.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(tV._areTexturesDirty || tV._areMiscDirty) && (tV.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tV.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tV.ALPHABLEND = this.needAlphaBlendingForMesh(XV), tV.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, tV.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), tV._areTexturesDirty && (tV.TEXTURE_REPETITION_MODE = gV.version > 1 || gV.isWebGPU ? this.textureRepetitionMode : 0), tV._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(tV), tV.FORCENORMALFORWARD = this._forceNormalForward, tV.RADIANCEOCCLUSION = this._useRadianceOcclusion, tV.HORIZONOCCLUSION = this._useHorizonOcclusion, tV._areMiscDirty && ((0, HV.$)(XV, SV, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(XV), tV, this._applyDecalMapAfterDetailMap, this._useVertexPulling, PV, this._isVertexOutputInvariant), tV.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !XV.isVerticesDataPresent(QV.k.NormalKind), tV.DEBUGMODE = this._debugMode), (0, HV.S)(SV, gV, this, tV, !!pV, fV, IV), this._eventInfo.defines = tV, this._eventInfo.mesh = XV, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, HV.P)(XV, tV, !0, !0, !0, this._transparencyMode !== VV.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(VV, XV, PV) {
          const tV = {
            clipPlane: !1,
            useInstances: !1,
            ...PV
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const PV = new YX(this._eventInfo.defineNames),
              pV = this._prepareEffect(VV, VV, PV, void 0, void 0, tV.useInstances, tV.clipPlane);
            this._onEffectCreatedObservable && (eX.effect = pV, eX.subMesh = null, this._onEffectCreatedObservable.notifyObservers(eX)), pV.isReady() ? XV && XV(this) : pV.onCompileObservable.add((() => {
              XV && XV(this)
            }))
          })()
        }
        buildUniformLayout() {
          const VV = this._uniformBuffer;
          VV.addUniform("vAlbedoInfos", 2), VV.addUniform("vBaseWeightInfos", 2), VV.addUniform("vBaseDiffuseRoughnessInfos", 2), VV.addUniform("vAmbientInfos", 4), VV.addUniform("vOpacityInfos", 2), VV.addUniform("vEmissiveInfos", 2), VV.addUniform("vLightmapInfos", 2), VV.addUniform("vReflectivityInfos", 3), VV.addUniform("vMicroSurfaceSamplerInfos", 2), VV.addUniform("vBumpInfos", 3), VV.addUniform("albedoMatrix", 16), VV.addUniform("baseWeightMatrix", 16), VV.addUniform("baseDiffuseRoughnessMatrix", 16), VV.addUniform("ambientMatrix", 16), VV.addUniform("opacityMatrix", 16), VV.addUniform("emissiveMatrix", 16), VV.addUniform("lightmapMatrix", 16), VV.addUniform("reflectivityMatrix", 16), VV.addUniform("microSurfaceSamplerMatrix", 16), VV.addUniform("bumpMatrix", 16), VV.addUniform("vTangentSpaceParams", 2), VV.addUniform("vAlbedoColor", 4), VV.addUniform("baseWeight", 1), VV.addUniform("baseDiffuseRoughness", 1), VV.addUniform("vLightingIntensity", 4), VV.addUniform("pointSize", 1), VV.addUniform("vReflectivityColor", 4), VV.addUniform("vEmissiveColor", 3), VV.addUniform("vAmbientColor", 3), VV.addUniform("vDebugMode", 2), VV.addUniform("vMetallicReflectanceFactors", 4), VV.addUniform("vMetallicReflectanceInfos", 2), VV.addUniform("metallicReflectanceMatrix", 16), VV.addUniform("vReflectanceInfos", 2), VV.addUniform("reflectanceMatrix", 16), VV.addUniform("cameraInfo", 4), VV.addUniform("vTextureRepetitionHexTilingParams", 4), (0, HV.jb)(VV, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(VV, XV, PV) {
          const tV = this.xJ(),
            pV = PV.materialDefines;
          if (!pV) return;
          const fV = PV.effect;
          if (!fV) return;
          this._activeEffect = fV, XV.getMeshUniformBuffer().bindToEffect(fV, "Mesh"), XV.transferToEffect(VV);
          const IV = tV.QL();
          this._uniformBuffer.bindToEffect(fV, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, tV, XV, VV, this.isFrozen), kX.b.Bind(IV.currentRenderPassId, this._activeEffect, XV, VV, this);
          const SV = tV.activeCamera;
          SV ? this._uniformBuffer.updateFloat4("cameraInfo", SV.minZ, SV.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const gV = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", gV[0], gV[1], gV[2], gV[3]), this._eventInfo.subMesh = PV, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), pV.OBJECTSPACE_NORMALMAP && (VV.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const jV = this._mustRebind(tV, fV, PV, XV.visibility),
            ZV = IV._features.needToAlwaysBindUniformBuffers;
          (0, HV.e)(XV, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, cX.c)(this._activeEffect, this._vertexPullingMetadata);
          let cV = null;
          const bV = this._uniformBuffer;
          if (jV) {
            if (this.bindViewProjection(fV), cV = this._getReflectionTexture(), !bV.useUbo || !this.isFrozen || !bV.isSync || PV._drawWrapper._forceRebindOnNextCall) {
              if (tV.texturesEnabled && (this._albedoTexture && yV.b.DiffuseTextureEnabled && (bV.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, HV.x)(this._albedoTexture, bV, "albedo")), this._baseWeightTexture && yV.b.BaseWeightTextureEnabled && (bV.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, HV.x)(this._baseWeightTexture, bV, "baseWeight")), this._baseDiffuseRoughnessTexture && yV.b.BaseDiffuseRoughnessTextureEnabled && (bV.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, HV.x)(this._baseDiffuseRoughnessTexture, bV, "baseDiffuseRoughness")), this._ambientTexture && yV.b.AmbientTextureEnabled && (bV.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, HV.x)(this._ambientTexture, bV, "ambient")), this._opacityTexture && yV.b.OpacityTextureEnabled && (bV.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, HV.x)(this._opacityTexture, bV, "opacity")), this._emissiveTexture && yV.b.EmissiveTextureEnabled && (bV.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, HV.x)(this._emissiveTexture, bV, "emissive")), this._lightmapTexture && yV.b.LightmapTextureEnabled && (bV.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, HV.x)(this._lightmapTexture, bV, "lightmap")), yV.b.SpecularTextureEnabled && (this._metallicTexture ? (bV.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, HV.x)(this._metallicTexture, bV, "reflectivity")) : this._reflectivityTexture && (bV.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, HV.x)(this._reflectivityTexture, bV, "reflectivity")), this._metallicReflectanceTexture && (bV.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, HV.x)(this._metallicReflectanceTexture, bV, "metallicReflectance")), this._reflectanceTexture && pV.REFLECTANCE && (bV.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, HV.x)(this._reflectanceTexture, bV, "reflectance")), this._microSurfaceTexture && (bV.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, HV.x)(this._microSurfaceTexture, bV, "microSurfaceSampler"))), this._bumpTexture && IV.getCaps().standardDerivatives && yV.b.BumpTextureEnabled && !this._disableBumpMap && (bV.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, HV.x)(this._bumpTexture, bV, "bump"), tV._mirroredCameraPosition ? bV.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : bV.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, HV.j)(tV, pV, bV, this._reflectionColor, cV, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && bV.updateFloat("pointSize", this.pointSize), pV.METALLICWORKFLOW) {
                NV.l.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, NV.l.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const VV = this.subSurface?._indexOfRefraction ?? 1.5,
                  XV = 1;
                NV.l.Color4[0].b = VV;
                const PV = Math.pow((VV - XV) / (VV + XV), 2);
                NV.l.Color4[0].a = PV, bV.updateDirectColor4("vReflectivityColor", NV.l.Color4[0]), bV.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else bV.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              bV.updateColor3("vEmissiveColor", yV.b.EmissiveTextureEnabled ? this._emissiveColor : NV.d.BlackReadOnly), !pV.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? bV.updateColor4("vAlbedoColor", this._albedoColor, 1) : bV.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), bV.updateFloat("baseWeight", this._baseWeight), bV.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * tV.environmentIntensity, this._lightingInfos.w = this._specularIntensity, bV.updateVector4("vLightingIntensity", this._lightingInfos), tV.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), bV.updateColor3("vAmbientColor", this._globalAmbientColor), bV.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            tV.texturesEnabled && (this._albedoTexture && yV.b.DiffuseTextureEnabled && bV.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && yV.b.BaseWeightTextureEnabled && bV.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && yV.b.BaseDiffuseRoughnessTextureEnabled && bV.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && yV.b.AmbientTextureEnabled && bV.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && yV.b.OpacityTextureEnabled && bV.setTexture("opacitySampler", this._opacityTexture), (0, HV.m)(tV, pV, bV, cV, this.realTimeFiltering), pV.ENVIRONMENTBRDF && bV.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && yV.b.EmissiveTextureEnabled && bV.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && yV.b.LightmapTextureEnabled && bV.setTexture("lightmapSampler", this._lightmapTexture), yV.b.SpecularTextureEnabled && (this._metallicTexture ? bV.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && bV.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && bV.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && pV.REFLECTANCE && bV.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && bV.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && IV.getCaps().standardDerivatives && yV.b.BumpTextureEnabled && !this._disableBumpMap && bV.setTexture("bumpSampler", this._bumpTexture)), this.xJ().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(XV) && this.xJ().depthPeelingRenderer.bind(fV), this._eventInfo.subMesh = PV, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ZX.i)(this._activeEffect, this, tV), this.bindEyePosition(fV)
          } else ZV && (this._needToBindSceneUbo = !0);
          !jV && this.isFrozen && !ZV || !tV.lightsEnabled || this._disableLighting || (0, HV.n)(tV, XV, this._activeEffect, pV, this._maxSimultaneousLights), !jV && this.isFrozen || ((tV.fogEnabled && XV.applyFog && tV.fogMode !== DV.f.FOGMODE_NONE || cV || this.subSurface.refractionTexture || XV.receiveShadows || pV.PREPASS || pV.CLUSTLIGHT_BATCH) && this.bindView(fV), (0, HV.h)(tV, XV, this._activeEffect, !0), pV.NUM_MORPH_INFLUENCERS && (0, HV.r)(XV, this._activeEffect), pV.BAKED_VERTEX_ANIMATION_TEXTURE && XV.bakedVertexAnimationManager?.bind(fV, pV.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, HV.o)(pV, this._activeEffect, tV)), this._afterBind(XV, this._activeEffect, PV), bV.update()
        }
        getAnimatables() {
          const VV = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && VV.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && VV.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && VV.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && VV.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && VV.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && VV.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && VV.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? VV.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && VV.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && VV.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && VV.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && VV.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && VV.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && VV.push(this._microSurfaceTexture), VV
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.xJ().environmentTexture
        }
        getActiveTextures() {
          const VV = super.getActiveTextures();
          return this._albedoTexture && VV.push(this._albedoTexture), this._baseWeightTexture && VV.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && VV.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && VV.push(this._ambientTexture), this._opacityTexture && VV.push(this._opacityTexture), this._reflectionTexture && VV.push(this._reflectionTexture), this._emissiveTexture && VV.push(this._emissiveTexture), this._reflectivityTexture && VV.push(this._reflectivityTexture), this._metallicTexture && VV.push(this._metallicTexture), this._metallicReflectanceTexture && VV.push(this._metallicReflectanceTexture), this._reflectanceTexture && VV.push(this._reflectanceTexture), this._microSurfaceTexture && VV.push(this._microSurfaceTexture), this._bumpTexture && VV.push(this._bumpTexture), this._lightmapTexture && VV.push(this._lightmapTexture), VV
        }
        hasTexture(VV) {
          return !!super.hasTexture(VV) || (this._albedoTexture === VV || (this._baseWeightTexture === VV || (this._baseDiffuseRoughnessTexture === VV || (this._ambientTexture === VV || (this._opacityTexture === VV || (this._reflectionTexture === VV || (this._emissiveTexture === VV || (this._reflectivityTexture === VV || (this._metallicTexture === VV || (this._metallicReflectanceTexture === VV || (this._reflectanceTexture === VV || (this._microSurfaceTexture === VV || (this._bumpTexture === VV || this._lightmapTexture === VV)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const VV = this.xJ().enableSubSurfaceForPrePass();
          return VV && (VV.enabled = !0), !0
        }
        dispose(VV, XV) {
          this._breakShaderLoadedCheck = !0, XV && (this._environmentBRDFTexture && this.xJ().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(VV, XV)
        }
      }, XV = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(pV[Symbol.metadata] ?? null) : void 0;
        tV = [(0, FV.g)("_markAllSubMeshesAsMiscDirty")], (0, OV.j)(VV, null, tV, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: VV => "debugMode" in VV,
            get: VV => VV.debugMode,
            set: (VV, XV) => {
              VV.debugMode = XV
            }
          },
          metadata: XV
        }, IV, SV), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV.PBRMATERIAL_OPAQUE = fV.e.MATERIAL_OPAQUE, VV.PBRMATERIAL_ALPHATEST = fV.e.MATERIAL_ALPHATEST, VV.PBRMATERIAL_ALPHABLEND = fV.e.MATERIAL_ALPHABLEND, VV.PBRMATERIAL_ALPHATESTANDBLEND = fV.e.MATERIAL_ALPHATESTANDBLEND, VV.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, VV.LIGHTFALLOFF_PHYSICAL = 0, VV.LIGHTFALLOFF_GLTF = 1, VV.LIGHTFALLOFF_STANDARD = 2, VV.ForceGLSL = !1, VV._ShaderLoader = new bX.b((() => [Promise.all([PV.e(653), PV.e(664)]).then((() => PV(66106))), Promise.all([PV.e(658), PV.e(654), PV.e(715), PV.e(667), PV.e(714)]).then((() => PV(66136)))]), (() => [Promise.all([PV.e(672), PV.e(674), PV.e(681)]).then((() => PV(66215))), Promise.all([PV.e(672), PV.e(675), PV.e(718), PV.e(685), PV.e(717)]).then((() => PV(66233)))])), VV
    })();
    Object.getOwnPropertyDescriptor(CX.prototype, "decalMap") || Object.defineProperty(CX.prototype, "decalMap", (0, nX.g)("PBRBaseMaterial", "decalMap")), (0, PV(55587).b)();
    var lX = PV(43358);
    var EX = PV(43439),
      OX = PV(55569),
      FX = PV(43171),
      KX = PV(43178),
      rX = PV(43282);
    let WX = !1;
    const dX = new NV.e,
      aX = new NV.e;
    class iX extends OX.e {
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
      set wrapU(VV) {
        if (this._textures)
          for (let XV = 0; XV < this._textures.length; XV++) this._textures[XV].wrapU = VV
      }
      set wrapV(VV) {
        if (this._textures)
          for (let XV = 0; XV < this._textures.length; XV++) this._textures[XV].wrapV = VV
      }
      constructor(VV, XV, PV, tV, pV, fV) {
        const IV = !(!pV || !pV.generateMipMaps) && pV.generateMipMaps,
          SV = !(!pV || !pV.generateDepthTexture) && pV.generateDepthTexture,
          gV = pV && pV.depthTextureFormat ? pV.depthTextureFormat : 15,
          jV = !pV || void 0 === pV.doNotChangeAspectRatio || pV.doNotChangeAspectRatio,
          ZV = !(!pV || !pV.drawOnlyOnFirstAttachmentByDefault) && pV.drawOnlyOnFirstAttachmentByDefault;
        if (super(VV, XV, tV, IV, jV, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), WX || (WX = !0, KX.ThinEngine.prototype.restoreSingleAttachment = function() {
            const VV = this._gl;
            this.bindAttachments([VV.BACK])
          }, KX.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const VV = this._gl;
            this.bindAttachments([VV.COLOR_ATTACHMENT0])
          }, KX.ThinEngine.prototype.buildTextureLayout = function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const PV = this._gl,
              tV = [];
            if (XV) tV.push(PV.BACK);
            else
              for (let pV = 0; pV < VV.length; pV++) VV[pV] ? tV.push(PV["COLOR_ATTACHMENT" + pV]) : tV.push(PV.NONE);
            return tV
          }, KX.ThinEngine.prototype.bindAttachments = function(VV) {
            const XV = this._gl,
              PV = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, PV)
              for (let tV = 0; tV < VV.length; tV++) VV[tV] !== XV.NONE && PV[tV] && (0, rX.j)(PV[tV].format) && (this._integerMRTAttachmentsMask |= 1 << tV);
            XV.drawBuffers(VV)
          }, KX.ThinEngine.prototype.clearAttachments = function(VV, XV, PV, tV) {
            let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const IV = this._currentRenderTarget?.textures;
            let SV = !1;
            if (PV && VV && IV)
              for (let gV = 0; gV < XV.length; gV++) {
                const VV = IV[gV];
                if (XV[gV] !== this._gl.NONE && VV && (0, rX.j)(VV.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  SV = !0;
                  break
                }
              }
            if (!SV || !VV || !IV) return this.bindAttachments(XV), void this.clear(VV, PV, tV, pV, fV);
            this.bindAttachments(XV), this._applyColorWriteState();
            for (let gV = 0; gV < XV.length; gV++) {
              const PV = IV[gV];
              if (XV[gV] !== this._gl.NONE && PV) {
                let XV = VV;
                if ((0, rX.j)(PV.format)) {
                  const tV = (0, rX.m)(PV.type);
                  XV = tV ? dX : aX;
                  const pV = tV ? 255 : 1;
                  XV.r = Math.round(VV.r * pV), XV.g = Math.round(VV.g * pV), XV.b = Math.round(VV.b * pV), XV.a = Math.round(VV.a * pV)
                }
                this._clearColorAttachment(gV, XV, PV.format, PV.type)
              }
            }
            if (tV || pV) {
              const VV = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, tV, pV, fV)
              } finally {
                this._integerMRTAttachmentsMask = VV
              }
            }
          }, KX.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              PV = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, VV.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(VV), XV || this.generateMipMapsMultiFramebuffer(VV), PV && (VV._MSAAFramebuffer && this._bindUnboundFramebuffer(VV._framebuffer), PV()), this._bindUnboundFramebuffer(null)
          }, KX.ThinEngine.prototype.createMultipleRenderTarget = function(VV, XV) {
            let PV, tV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              pV = !1,
              fV = !0,
              IV = !1,
              SV = !1,
              gV = 1,
              jV = 1,
              ZV = [],
              cV = [],
              bV = [],
              kV = [],
              LV = [],
              TV = [],
              wV = [],
              nV = [],
              eV = [],
              sV = !1;
            const YV = this._createHardwareRenderTargetWrapper(!0, !1, VV);
            void 0 !== XV && (pV = void 0 !== XV.generateMipMaps && XV.generateMipMaps, fV = void 0 === XV.generateDepthBuffer || XV.generateDepthBuffer, IV = void 0 !== XV.generateStencilBuffer && XV.generateStencilBuffer, SV = void 0 !== XV.generateDepthTexture && XV.generateDepthTexture, gV = XV.xgV ?? 1, jV = XV.samples ?? jV, ZV = XV.types || ZV, cV = XV.samplingModes || cV, bV = XV.useSRGBBuffers || bV, kV = XV.formats || kV, LV = XV.targetTypes || LV, TV = XV.faceIndex || TV, wV = XV.layerIndex || wV, nV = XV.layerCounts || nV, eV = XV.labels || eV, sV = XV.dontCreateTextures ?? !1, this.LT > 1 && (13 === XV.depthTextureFormat || 17 === XV.depthTextureFormat || 16 === XV.depthTextureFormat || 14 === XV.depthTextureFormat || 18 === XV.depthTextureFormat) && (PV = XV.depthTextureFormat)), void 0 === PV && (PV = IV ? 13 : 14);
            const UV = this._gl,
              CV = this._currentFramebuffer,
              lV = UV.createFramebuffer();
            this._bindUnboundFramebuffer(lV);
            const EV = VV.width ?? VV,
              OV = VV.height ?? VV,
              FV = [],
              rV = [],
              WV = this.LT > 1 && (13 === PV || 17 === PV || 18 === PV);
            YV.label = XV?.label ?? "MultiRenderTargetWrapper", YV._framebuffer = lV, YV._generateDepthBuffer = SV || fV, YV._generateStencilBuffer = SV ? WV : IV, YV._depthStencilBuffer = this._setupFramebufferDepthAttachments(YV._generateStencilBuffer, YV._generateDepthBuffer, EV, OV, 1, PV), YV._attachments = rV;
            for (let dV = 0; dV < gV; dV++) {
              let VV = cV[dV] || 3,
                XV = ZV[dV] || 0,
                PV = bV[dV] || !1;
              const tV = kV[dV] || 5,
                fV = LV[dV] || 3553,
                IV = nV[dV] ?? 1;
              (1 !== XV || this._caps.textureFloatLinearFiltering) && (2 !== XV || this._caps.textureHalfFloatLinearFiltering) || (VV = 1);
              const SV = this._getSamplingParameters(VV, pV);
              1 !== XV || this._caps.textureFloat || (XV = 0, KV.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), PV = PV && this._caps.supportSRGBBuffers && (this.LT > 1 || this.isWebGPU);
              const gV = this.LT > 1,
                jV = UV[gV ? "COLOR_ATTACHMENT" + dV : "COLOR_ATTACHMENT" + dV + "_WEBGL"];
              if (rV.push(jV), -1 === fV || sV) continue;
              const TV = new FX.e(this, 6);
              FV[dV] = TV, UV.activeTexture(UV["TEXTURE" + dV]), UV.bindTexture(fV, TV._hardwareTexture.underlyingResource), UV.texParameteri(fV, UV.TEXTURE_MAG_FILTER, SV.mag), UV.texParameteri(fV, UV.TEXTURE_MIN_FILTER, SV.min), UV.texParameteri(fV, UV.TEXTURE_WRAP_S, UV.CLAMP_TO_EDGE), UV.texParameteri(fV, UV.TEXTURE_WRAP_T, UV.CLAMP_TO_EDGE);
              const wV = this._getRGBABufferInternalSizedFormat(XV, tV, PV),
                CV = this._getInternalFormat(tV),
                lV = this._getWebGLTextureType(XV);
              if (!gV || 35866 !== fV && 32879 !== fV)
                if (34067 === fV) {
                  for (let VV = 0; VV < 6; VV++) UV.texImage2D(UV.TEXTURE_CUBE_MAP_POSITIVE_X + VV, 0, wV, EV, OV, 0, CV, lV, null);
                  TV.isCube = !0
                } else UV.texImage2D(UV.TEXTURE_2D, 0, wV, EV, OV, 0, CV, lV, null);
              else 35866 === fV ? TV.is2DArray = !0 : TV.is3D = !0, TV.baseDepth = TV.depth = IV, UV.texImage3D(fV, 0, wV, EV, OV, IV, 0, CV, lV, null);
              pV && UV.generateMipmap(fV), this._bindTextureDirectly(fV, null), TV.baseWidth = EV, TV.baseHeight = OV, TV.width = EV, TV.height = OV, TV.isReady = !0, TV.samples = 1, TV.generateMipMaps = pV, TV.samplingMode = VV, TV.type = XV, TV._useSRGBBuffer = PV, TV.format = tV, TV.label = eV[dV] ?? YV.label + "-Texture" + dV, this._internalTexturesCache.push(TV)
            }
            if (SV && this._caps.depthTextureExtension && !sV) {
              const VV = new FX.e(this, 14);
              let XV = 5,
                tV = UV.DEPTH_COMPONENT16,
                fV = UV.DEPTH_COMPONENT,
                IV = UV.UNSIGNED_SHORT,
                SV = UV.DEPTH_ATTACHMENT;
              this.LT < 2 ? tV = UV.DEPTH_COMPONENT : 14 === PV ? (XV = 1, IV = UV.FLOAT, tV = UV.DEPTH_COMPONENT32F) : 18 === PV ? (XV = 0, IV = UV.FLOAT_32_UNSIGNED_INT_24_8_REV, tV = UV.DEPTH32F_STENCIL8, fV = UV.DEPTH_STENCIL, SV = UV.DEPTH_STENCIL_ATTACHMENT) : 16 === PV ? (XV = 0, IV = UV.UNSIGNED_INT, tV = UV.DEPTH_COMPONENT24, SV = UV.DEPTH_ATTACHMENT) : 13 !== PV && 17 !== PV || (XV = 12, IV = UV.UNSIGNED_INT_24_8, tV = UV.DEPTH24_STENCIL8, fV = UV.DEPTH_STENCIL, SV = UV.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(UV.TEXTURE_2D, VV, !0), UV.texParameteri(UV.TEXTURE_2D, UV.TEXTURE_MAG_FILTER, UV.NEAREST), UV.texParameteri(UV.TEXTURE_2D, UV.TEXTURE_MIN_FILTER, UV.NEAREST), UV.texParameteri(UV.TEXTURE_2D, UV.TEXTURE_WRAP_S, UV.CLAMP_TO_EDGE), UV.texParameteri(UV.TEXTURE_2D, UV.TEXTURE_WRAP_T, UV.CLAMP_TO_EDGE), UV.texImage2D(UV.TEXTURE_2D, 0, tV, EV, OV, 0, fV, IV, null), UV.framebufferTexture2D(UV.FRAMEBUFFER, SV, UV.TEXTURE_2D, VV._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(UV.TEXTURE_2D, null), YV._depthStencilTexture = VV, YV._depthStencilTextureWithStencil = WV, VV.baseWidth = EV, VV.baseHeight = OV, VV.width = EV, VV.height = OV, VV.isReady = !0, VV.samples = 1, VV.generateMipMaps = pV, VV.samplingMode = 1, VV.format = PV, VV.type = XV, VV.label = YV.label + "-DepthStencil", FV[gV] = VV, this._internalTexturesCache.push(VV)
            }
            if (YV.setTextures(FV), tV && UV.drawBuffers(rV), this._bindUnboundFramebuffer(CV), YV.setLayerAndFaceIndices(wV, TV), this.resetTextureCache(), sV) {
              if (jV > 1) {
                const VV = UV.createFramebuffer();
                if (!VV) throw new Error("Unable to create multi sampled framebuffer");
                YV._samples = jV, YV._MSAAFramebuffer = VV, gV > 0 && tV && (this._bindUnboundFramebuffer(VV), UV.drawBuffers(rV), this._bindUnboundFramebuffer(CV))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(YV, jV, tV);
            return YV
          }, KX.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(VV, XV) {
            let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.LT < 2 || !VV) return 1;
            if (VV.samples === XV) return XV;
            const tV = this._gl;
            XV = Math.min(XV, this.getCaps().maxMSAASamples), VV._depthStencilBuffer && (tV.deleteRenderbuffer(VV._depthStencilBuffer), VV._depthStencilBuffer = null), VV._MSAAFramebuffer && (tV.deleteFramebuffer(VV._MSAAFramebuffer), VV._MSAAFramebuffer = null);
            const pV = VV._attachments.length;
            for (let IV = 0; IV < pV; IV++) {
              const XV = VV.textures[IV]._hardwareTexture;
              XV?.releaseMSAARenderBuffers()
            }
            if (XV > 1 && "function" === typeof tV.renderbufferStorageMultisample) {
              const fV = tV.createFramebuffer();
              if (!fV) throw new Error("Unable to create multi sampled framebuffer");
              VV._MSAAFramebuffer = fV, this._bindUnboundFramebuffer(fV);
              const IV = [];
              for (let PV = 0; PV < pV; PV++) {
                const pV = VV.textures[PV],
                  fV = pV._hardwareTexture,
                  SV = tV[this.LT > 1 ? "COLOR_ATTACHMENT" + PV : "COLOR_ATTACHMENT" + PV + "_WEBGL"],
                  gV = this._createRenderBuffer(pV.width, pV.height, XV, -1, this._getRGBABufferInternalSizedFormat(pV.type, pV.format, pV._useSRGBBuffer), SV);
                if (!gV) throw new Error("Unable to create multi sampled framebuffer");
                fV.addMSAARenderBuffer(gV), pV.samples = XV, IV.push(SV)
              }
              PV && tV.drawBuffers(IV)
            } else this._bindUnboundFramebuffer(VV._framebuffer);
            const fV = VV._depthStencilTexture ? VV._depthStencilTexture.format : void 0;
            return VV._depthStencilBuffer = this._setupFramebufferDepthAttachments(VV._generateStencilBuffer, VV._generateDepthBuffer, VV.width, VV.height, XV, fV), this._bindUnboundFramebuffer(null), VV._samples = XV, XV
          }, KX.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(VV) {
            const XV = VV,
              PV = this._gl;
            if (XV.isMulti)
              for (let tV = 0; tV < XV._attachments.length; tV++) {
                const VV = XV.textures[tV];
                !VV?.generateMipMaps || VV?.isCube || VV?.is3D || (this._bindTextureDirectly(PV.TEXTURE_2D, VV, !0), PV.generateMipmap(PV.TEXTURE_2D), this._bindTextureDirectly(PV.TEXTURE_2D, null))
              }
          }, KX.ThinEngine.prototype.resolveMultiFramebuffer = function(VV) {
            const XV = VV,
              PV = this._gl;
            if (!XV._MSAAFramebuffer || !XV.isMulti) return;
            let tV = XV.resolveMSAAColors ? PV.COLOR_BUFFER_BIT : 0;
            tV |= XV._generateDepthBuffer && XV.resolveMSAADepth ? PV.DEPTH_BUFFER_BIT : 0, tV |= XV._generateStencilBuffer && XV.resolveMSAAStencil ? PV.STENCIL_BUFFER_BIT : 0;
            const pV = XV._attachments,
              fV = pV.length;
            PV.bindFramebuffer(PV.READ_FRAMEBUFFER, XV._MSAAFramebuffer), PV.bindFramebuffer(PV.DRAW_FRAMEBUFFER, XV._framebuffer);
            for (let IV = 0; IV < fV; IV++) {
              const VV = XV.textures[IV];
              for (let XV = 0; XV < fV; XV++) pV[XV] = PV.NONE;
              pV[IV] = PV[this.LT > 1 ? "COLOR_ATTACHMENT" + IV : "COLOR_ATTACHMENT" + IV + "_WEBGL"], PV.readBuffer(pV[IV]), PV.drawBuffers(pV), PV.blitFramebuffer(0, 0, VV.width, VV.height, 0, 0, VV.width, VV.height, tV, PV.NEAREST)
            }
            for (let IV = 0; IV < fV; IV++) pV[IV] = PV[this.LT > 1 ? "COLOR_ATTACHMENT" + IV : "COLOR_ATTACHMENT" + IV + "_WEBGL"];
            PV.drawBuffers(pV), PV.bindFramebuffer(this._gl.FRAMEBUFFER, XV._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = fV;
        const cV = [],
          bV = [],
          kV = [],
          LV = [],
          TV = [],
          wV = [],
          nV = [],
          eV = [];
        this._initTypes(PV, cV, bV, kV, LV, TV, wV, nV, eV, pV);
        const sV = !pV || void 0 === pV.generateDepthBuffer || pV.generateDepthBuffer,
          YV = !(!pV || void 0 === pV.generateStencilBuffer) && pV.generateStencilBuffer,
          UV = pV && pV.samples ? pV.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: bV,
          generateMipMaps: IV,
          generateDepthBuffer: sV,
          generateStencilBuffer: YV,
          generateDepthTexture: SV,
          depthTextureFormat: gV,
          types: cV,
          xgV: PV,
          useSRGBBuffers: kV,
          samples: UV,
          formats: LV,
          targetTypes: TV,
          faceIndex: wV,
          layerIndex: nV,
          layerCounts: eV,
          labels: fV,
          label: VV
        }, this._count = PV, this._drawOnlyOnFirstAttachmentByDefault = ZV, PV > 0 && (this._createInternalTextures(), this._createTextures(fV))
      }
      _initTypes(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        for (let ZV = 0; ZV < VV; ZV++) jV && jV.types && void 0 !== jV.types[ZV] ? XV.push(jV.types[ZV]) : XV.push(jV && jV.defaultType ? jV.defaultType : 0), jV && jV.samplingModes && void 0 !== jV.samplingModes[ZV] ? PV.push(jV.samplingModes[ZV]) : PV.push(WV.g.BILINEAR_SAMPLINGMODE), jV && jV.useSRGBBuffers && void 0 !== jV.useSRGBBuffers[ZV] ? tV.push(jV.useSRGBBuffers[ZV]) : tV.push(!1), jV && jV.formats && void 0 !== jV.formats[ZV] ? pV.push(jV.formats[ZV]) : pV.push(5), jV && jV.targetTypes && void 0 !== jV.targetTypes[ZV] ? fV.push(jV.targetTypes[ZV]) : fV.push(3553), jV && jV.faceIndex && void 0 !== jV.faceIndex[ZV] ? IV.push(jV.faceIndex[ZV]) : IV.push(0), jV && jV.layerIndex && void 0 !== jV.layerIndex[ZV] ? SV.push(jV.layerIndex[ZV]) : SV.push(0), jV && jV.layerCounts && void 0 !== jV.layerCounts[ZV] ? gV.push(jV.layerCounts[ZV]) : gV.push(1)
      }
      _createInternaTextureIndexMapping() {
        const VV = {},
          XV = [];
        if (!this._renderTarget) return XV;
        const PV = this._renderTarget.textures;
        for (let tV = 0; tV < PV.length; tV++) {
          const pV = PV[tV];
          if (!pV) continue;
          const fV = VV[pV.uniqueId];
          void 0 !== fV ? XV[tV] = fV : VV[pV.uniqueId] = tV
        }
        return XV
      }
      _rebuild() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || VV) return;
        const tV = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), XV && (this._releaseTextures(), this._createTextures(PV));
        const pV = this._renderTarget.textures;
        for (let fV = 0; fV < pV.length; fV++) {
          const VV = this._textures[fV];
          void 0 !== tV[fV] && this._renderTarget.setTexture(pV[tV[fV]], fV), VV._texture = pV[fV], VV._texture && (VV._noMipmap = !VV._texture.useMipMaps, VV._useSRGBBuffer = VV._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let VV = 0; VV < this._textures.length; VV++) this._textures[VV]._texture = null, this._textures[VV].dispose()
      }
      _createTextures(VV) {
        const XV = this._renderTarget.textures;
        this._textures = [];
        for (let PV = 0; PV < XV.length; PV++) {
          const tV = new WV.g(null, this.xJ());
          VV?.[PV] && (tV.name = VV[PV]), tV._texture = XV[PV], tV._texture && (tV._noMipmap = !tV._texture.useMipMaps, tV._useSRGBBuffer = tV._texture._useSRGBBuffer), this._textures.push(tV)
        }
      }
      setInternalTexture(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === XV && (this._texture = VV), this.renderTarget.setTexture(VV, XV, PV), this.textures[XV] || (this.textures[XV] = new WV.g(null, this.xJ()), this.textures[XV].name = this._textureNames?.[XV] ?? this.textures[XV].name), this.textures[XV]._texture = VV, this.textures[XV]._noMipmap = !VV.useMipMaps, this.textures[XV]._useSRGBBuffer = VV._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[XV] = VV.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[XV] = VV.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[XV] = VV._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[XV])) {
          let PV;
          PV = VV.is2DArray ? 35866 : VV.isCube ? 34067 : VV.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[XV] = PV
        }
      }
      setLayerAndFaceIndex(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[VV] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[VV] = XV), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[VV] = PV), this.renderTarget.setLayerAndFaceIndex(VV, XV, PV))
      }
      setLayerAndFaceIndices(VV, XV) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = VV, this._multiRenderTargetOptions.faceIndex = XV, this.renderTarget.setLayerAndFaceIndices(VV, XV))
      }
      get samples() {
        return this._samples
      }
      set samples(VV) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(VV) : this._samples = VV
      }
      resize(VV) {
        this._processSizeParameter(VV), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(VV, XV, PV) {
        this._multiRenderTargetOptions.xgV = VV, this._count = VV;
        const tV = [],
          pV = [],
          fV = [],
          IV = [],
          SV = [],
          gV = [],
          jV = [],
          ZV = [];
        this._textureNames = PV, this._initTypes(VV, tV, pV, fV, IV, SV, gV, jV, ZV, XV), this._multiRenderTargetOptions.types = tV, this._multiRenderTargetOptions.samplingModes = pV, this._multiRenderTargetOptions.useSRGBBuffers = fV, this._multiRenderTargetOptions.formats = IV, this._multiRenderTargetOptions.targetTypes = SV, this._multiRenderTargetOptions.faceIndex = gV, this._multiRenderTargetOptions.layerIndex = jV, this._multiRenderTargetOptions.layerCounts = ZV, this._multiRenderTargetOptions.labels = PV, this._rebuild(!1, !0, PV)
      }
      _unbindFrameBuffer(VV, XV) {
        this._renderTarget && VV.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(XV)
        }))
      }
      dispose() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), VV ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const VV = this._renderTarget?.textures;
        if (VV) {
          for (let XV = VV.length - 1; XV >= 0; XV--) this._textures[XV]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var zX = PV(43501);
    class uX {
      constructor(VV) {
        this.name = zX.b.NAME_GEOMETRYBUFFERRENDERER, this.RT = VV
      }
      register() {
        this.RT._gatherRenderTargetsStage.registerStep(zX.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(VV) {
        this.RT._geometryBufferRenderer && VV.push(this.RT._geometryBufferRenderer.getGBuffer())
      }
    }
    let vX = !1;
    var DX;
    ! function(VV) {
      VV[VV.Small = 0] = "Small", VV[VV.Medium = 1] = "Medium", VV[VV.Large = 2] = "Large", VV[VV.ExtraLarge = 3] = "ExtraLarge"
    }(DX || (DX = {}));
    const BX = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      QX = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class oX {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(VV) {
        if (VV && this._enableMeshBlendTag && !this._scene.QL().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = VV
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(VV) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = VV, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(VV, XV) {
        VV === oX.POSITION_TEXTURE_TYPE ? (this._positionIndex = XV, this._enablePosition = !0) : VV === oX.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = XV, this._enableVelocity = !0) : VV === oX.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = XV, this._enableVelocityLinear = !0) : VV === oX.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = XV, this._enableReflectivity = !0) : VV === oX.DEPTH_TEXTURE_TYPE ? (this._depthIndex = XV, this._enableDepth = !0) : VV === oX.NORMAL_TEXTURE_TYPE ? (this._normalIndex = XV, this._enableNormal = !0) : VV === oX.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = XV, this._enableScreenspaceDepth = !0) : VV === oX.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = XV, this._enableIrradiance = !0) : VV === oX.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = XV, this._enableObjectId = !0) : VV === oX.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = XV, this._enableMeshBlendTag = !0)
      }
      _setAttachments(VV) {
        this._attachmentsFromPrePass = VV
      }
      _linkInternalTexture(VV) {
        this._multiRenderTarget.setInternalTexture(VV, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(VV) {
        this._multiRenderTarget.renderList = VV
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(VV) {
        switch (VV) {
          case oX.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case oX.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case oX.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case oX.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case oX.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case oX.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case oX.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case oX.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case oX.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case oX.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(VV) {
        this._enableDepth = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(VV) {
        this._enableNormal = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(VV) {
        this._enablePosition = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(VV) {
        this._enableVelocity = VV, VV || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = VV
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(VV) {
        this._enableVelocityLinear = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(VV) {
        this._enableReflectivity = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(VV) {
        this._enableScreenspaceDepth = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(VV) {
        this._enableIrradiance = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(VV) {
        if (VV && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (VV && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (VV && !this._enableObjectId && !this._linkedWithPrePass) {
          const VV = this._scene.QL(),
            XV = Math.min(VV.getCaps().maxDrawBuffers ?? 1, 8),
            PV = this._assignRenderTargetIndices()[0] + 1;
          if (VV.getCaps().drawBuffersExtension && PV > XV) throw new Error(`GeometryBufferRenderer: ${PV} color attachments were requested, but this engine supports at most ${XV}`)
        }
        this._enableObjectId = VV, VV || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(VV) {
        if (this._enableMeshBlendTag !== VV) {
          if (VV) {
            const VV = this._scene.QL();
            if (! function(VV) {
                return "NATIVE" !== VV.shaderPlatformName && (VV.isWebGPU || 2 === VV.LT)
              }(VV)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !VV.isWebGPU && !VV.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const XV = Math.min(VV.getCaps().maxDrawBuffers ?? 1, 8),
                PV = this._assignRenderTargetIndices()[0] + 1;
              if (VV.getCaps().drawBuffersExtension && PV > XV) throw new Error(`GeometryBufferRenderer: ${PV} color attachments were requested, but this engine supports at most ${XV}`)
            }
          }
          this._enableMeshBlendTag = VV, VV || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get RT() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        var pV;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new NV.e(0, 0, 0, 0), this._clearDepthColor = new NV.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = VV, this._ratioOrDimensions = XV, this._useUbo = VV.QL().supportsUniformBuffers, this._depthFormat = PV, this._textureTypesAndFormats = tV || {}, this._initShaderSourceAsync(), pV = oX, vX || (vX = !0, Object.defineProperty(DV.f.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(VV) {
            VV && VV.isSupported && (this._geometryBufferRenderer = VV)
          },
          enumerable: !0,
          configurable: !0
        }), DV.f.prototype.enableGeometryBufferRenderer = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            PV = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new pV(this, VV, XV, PV), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, DV.f.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, pV._SceneComponentInitialization = VV => {
          let XV = VV._getComponent(zX.b.NAME_GEOMETRYBUFFERRENDERER);
          XV || (XV = new uX(VV), VV.PfV(XV))
        }), oX._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.QL().isWebGPU && !oX.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([PV.e(673).then((() => PV(66394))), Promise.all([PV.e(672), PV.e(684)]).then((() => PV(66399)))])) : await Promise.all([PV.e(656).then((() => PV(66404))), PV.e(655).then((() => PV(66412)))]), this._shadersLoaded = !0
      }
      isReady(VV, XV) {
        if (!this._shadersLoaded) return !1;
        const PV = VV.NL();
        if (PV && PV.disableDepthWrite) return !1;
        if (function(VV) {
            return VV._isGaussianSplatting || "GaussianSplattingMesh" === (XV = VV.getClassName()) || "GaussianSplattingStream" === XV;
            var XV
          }(VV.getMesh())) return !1;
        const tV = [],
          pV = [QV.k.PositionKind],
          fV = VV.getMesh();
        fV.isVerticesDataPresent(QV.k.NormalKind) && (tV.push("#define HAS_NORMAL_ATTRIBUTE"), pV.push(QV.k.NormalKind));
        let IV = !1,
          SV = !1;
        if (PV) {
          let VV = !1;
          if (PV.needAlphaTestingForMesh(fV) && PV.getAlphaTestTexture() && (tV.push("#define ALPHATEST"), tV.push(`#define ALPHATEST_UV${PV.getAlphaTestTexture().coordinatesIndex+1}`), VV = !0), (PV.bumpTexture || PV.normalTexture || PV.geometryNormalTexture) && yV.b.BumpTextureEnabled) {
            const XV = PV.bumpTexture || PV.normalTexture || PV.geometryNormalTexture;
            tV.push("#define BUMP"), tV.push(`#define BUMP_UV${XV.coordinatesIndex+1}`), VV = !0
          }
          if (this._enableReflectivity) {
            let XV = !1;
            if ("PBRMetallicRoughnessMaterial" === PV.getClassName()) PV.metallicRoughnessTexture && (tV.push("#define ORMTEXTURE"), tV.push(`#define REFLECTIVITY_UV${PV.metallicRoughnessTexture.coordinatesIndex+1}`), tV.push("#define METALLICWORKFLOW"), VV = !0, XV = !0), null != PV.metallic && (tV.push("#define METALLIC"), tV.push("#define METALLICWORKFLOW"), XV = !0), null != PV.roughness && (tV.push("#define ROUGHNESS"), tV.push("#define METALLICWORKFLOW"), XV = !0), XV && (PV.baseTexture && (tV.push("#define ALBEDOTEXTURE"), tV.push(`#define ALBEDO_UV${PV.baseTexture.coordinatesIndex+1}`), PV.baseTexture.gammaSpace && tV.push("#define GAMMAALBEDO"), VV = !0), PV.baseColor && tV.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === PV.getClassName()) PV.specularGlossinessTexture ? (tV.push("#define SPECULARGLOSSINESSTEXTURE"), tV.push(`#define REFLECTIVITY_UV${PV.specularGlossinessTexture.coordinatesIndex+1}`), VV = !0, PV.specularGlossinessTexture.gammaSpace && tV.push("#define GAMMAREFLECTIVITYTEXTURE")) : PV.specularColor && tV.push("#define REFLECTIVITYCOLOR"), null != PV.glossiness && tV.push("#define GLOSSINESS");
            else if ("PBRMaterial" === PV.getClassName()) PV.metallicTexture && (tV.push("#define ORMTEXTURE"), tV.push(`#define REFLECTIVITY_UV${PV.metallicTexture.coordinatesIndex+1}`), tV.push("#define METALLICWORKFLOW"), VV = !0, XV = !0), null != PV.metallic && (tV.push("#define METALLIC"), tV.push("#define METALLICWORKFLOW"), XV = !0), null != PV.roughness && (tV.push("#define ROUGHNESS"), tV.push("#define METALLICWORKFLOW"), XV = !0), XV ? (PV.albedoTexture && (tV.push("#define ALBEDOTEXTURE"), tV.push(`#define ALBEDO_UV${PV.albedoTexture.coordinatesIndex+1}`), PV.albedoTexture.gammaSpace && tV.push("#define GAMMAALBEDO"), VV = !0), PV.albedoColor && tV.push("#define ALBEDOCOLOR")) : (PV.reflectivityTexture ? (tV.push("#define SPECULARGLOSSINESSTEXTURE"), tV.push(`#define REFLECTIVITY_UV${PV.reflectivityTexture.coordinatesIndex+1}`), PV.reflectivityTexture.gammaSpace && tV.push("#define GAMMAREFLECTIVITYTEXTURE"), VV = !0) : PV.reflectivityColor && tV.push("#define REFLECTIVITYCOLOR"), null != PV.microSurface && tV.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === PV.getClassName()) PV.specularTexture && (tV.push("#define REFLECTIVITYTEXTURE"), tV.push(`#define REFLECTIVITY_UV${PV.specularTexture.coordinatesIndex+1}`), PV.specularTexture.gammaSpace && tV.push("#define GAMMAREFLECTIVITYTEXTURE"), VV = !0), PV.specularColor && tV.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === PV.getClassName()) {
              const XV = PV;
              tV.push("#define METALLIC"), tV.push("#define ROUGHNESS"), XV._useRoughnessFromMetallicTextureGreen && XV.baseMetalnessTexture ? (tV.push("#define ORMTEXTURE"), tV.push(`#define REFLECTIVITY_UV${XV.baseMetalnessTexture.coordinatesIndex+1}`), VV = !0) : XV.baseMetalnessTexture ? (tV.push("#define METALLIC_TEXTURE"), tV.push(`#define METALLIC_UV${XV.baseMetalnessTexture.coordinatesIndex+1}`), VV = !0) : XV.specularRoughnessTexture && (tV.push("#define ROUGHNESS_TEXTURE"), tV.push(`#define ROUGHNESS_UV${XV.specularRoughnessTexture.coordinatesIndex+1}`), VV = !0), XV.baseColorTexture && (tV.push("#define ALBEDOTEXTURE"), tV.push(`#define ALBEDO_UV${XV.baseColorTexture.coordinatesIndex+1}`), XV.baseColorTexture.gammaSpace && tV.push("#define GAMMAALBEDO"), VV = !0), XV.baseColor && tV.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (tV.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === PV.getClassName())) {
            const XV = PV;
            XV.subsurfaceWeight > 0 && XV.subsurfaceWeightTexture && (tV.push("#define SUBSURFACE_WEIGHT"), tV.push(`#define SUBSURFACEWEIGHT_UV${XV.subsurfaceWeightTexture.coordinatesIndex+1}`), VV = !0), XV.transmissionWeight > 0 && XV.transmissionWeightTexture && (tV.push("#define TRANSMISSION_WEIGHT"), tV.push(`#define TRANSMISSIONWEIGHT_UV${XV.transmissionWeightTexture.coordinatesIndex+1}`), VV = !0)
          }
          VV && (tV.push("#define NEED_UV"), fV.isVerticesDataPresent(QV.k.UVKind) && (pV.push(QV.k.UVKind), tV.push("#define UV1"), IV = !0), fV.isVerticesDataPresent(QV.k.UV2Kind) && (pV.push(QV.k.UV2Kind), tV.push("#define UV2"), SV = !0))
        }
        if (this._enableDepth && (tV.push("#define DEPTH"), tV.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (tV.push("#define NORMAL"), tV.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (tV.push("#define POSITION"), tV.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (tV.push("#define VELOCITY"), tV.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(fV) && tV.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (tV.push("#define VELOCITY_LINEAR"), tV.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(fV) && tV.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (tV.push("#define REFLECTIVITY"), tV.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (tV.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), tV.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          tV.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), tV.push("#define IRRADIANCE");
          const VV = this._scene;
          if (VV.environmentTexture) {
            const XV = {};
            let pV = !1,
              fV = 0;
            "OpenPBRMaterial" !== PV.getClassName() && "StandardMaterial" !== PV.getClassName() && "PBRMetallicRoughnessMaterial" !== PV.getClassName() && "PBRSpecularGlossinessMaterial" !== PV.getClassName() && "PBRMaterial" !== PV.getClassName() || (pV = !!PV.realtimeFiltering, fV = PV.realtimeFilteringQuality || 0), (0, HV.U)(VV, VV.environmentTexture, XV, pV, fV, !0);
            for (const VV in XV) XV[VV] && tV.push("#define " + VV);
            XV.USEIRRADIANCEMAP || tV.push("#define SPHERICAL_HARMONICS");
            const IV = VV.postProcessRenderPipelineManager.supportedPipelines.find((VV => "IBLShadowsRenderPipeline" === VV.getClassName()));
            if (IV) {
              const VV = IV;
              VV._getAccumulatedTexture() && (tV.push("#define IBL_SHADOW_TEXTURE"), VV.coloredShadows && tV.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (tV.push("#define OBJECT_ID"), tV.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (tV.push("#define MESH_BLEND_TAG"), tV.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && tV.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && tV.push("#define ENCODE_NORMAL"), fV.useBones && fV.computeBonesUsingShaders && fV.skeleton ? (pV.push(QV.k.MatricesIndicesKind), pV.push(QV.k.MatricesWeightsKind), fV.numBoneInfluencers > 4 && (pV.push(QV.k.MatricesIndicesExtraKind), pV.push(QV.k.MatricesWeightsExtraKind)), tV.push("#define NUM_BONE_INFLUENCERS " + fV.numBoneInfluencers), tV.push("#define BONETEXTURE " + fV.skeleton.isUsingTextureForMatrices), tV.push("#define BonesPerMesh " + (fV.skeleton.bones.length + 1))) : (tV.push("#define NUM_BONE_INFLUENCERS 0"), tV.push("#define BONETEXTURE false"), tV.push("#define BonesPerMesh 0"));
        const gV = fV.morphTargetManager ? (0, HV.L)(fV.morphTargetManager, tV, pV, fV, !0, !0, !1, IV, SV, !1) : 0;
        XV && (tV.push("#define INSTANCES"), (0, HV.pb)(pV, this._enableVelocity || this._enableVelocityLinear), VV.getRenderingMesh().hasThinInstances && tV.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? tV.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : tV.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, ZX.l)(PV, this._scene, tV);
        const jV = this._scene.QL(),
          ZV = VV._getDrawWrapper(void 0, !0),
          cV = ZV.defines,
          bV = tV.join("\n");
        return cV !== bV && ZV.setEffect(jV.createEffect("geometry", {
          attributes: pV,
          uniformsNames: QX,
          samplers: BX,
          defines: bV,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: gV
          },
          shaderLanguage: this.shaderLanguage
        }, jV), bV), ZV.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(VV) {
        if (this._enableObjectId && 1 !== VV) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== VV) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = VV
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.QL().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.RT.QL()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.RT.QL().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const VV = [],
          XV = [];
        let PV = 0;
        return this._enableDepth && (this._depthIndex = PV, PV++, VV.push("gBuffer_Depth"), XV.push(this._textureTypesAndFormats[oX.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = PV, PV++, VV.push("gBuffer_Normal"), XV.push(this._textureTypesAndFormats[oX.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = PV, PV++, VV.push("gBuffer_Position"), XV.push(this._textureTypesAndFormats[oX.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = PV, PV++, VV.push("gBuffer_Velocity"), XV.push(this._textureTypesAndFormats[oX.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = PV, PV++, VV.push("gBuffer_VelocityLinear"), XV.push(this._textureTypesAndFormats[oX.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = PV, PV++, VV.push("gBuffer_Reflectivity"), XV.push(this._textureTypesAndFormats[oX.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = PV, PV++, VV.push("gBuffer_ScreenspaceDepth"), XV.push(this._textureTypesAndFormats[oX.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = PV, PV++, VV.push("gBuffer_Irradiance"), XV.push(this._textureTypesAndFormats[oX.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = PV, PV++, VV.push("gBuffer_ObjectId"), XV.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = PV, PV++, VV.push("gBuffer_MeshBlendTag"), XV.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [PV, VV, XV]
      }
      _createRenderTargets() {
        const VV = this._scene.QL(),
          [XV, PV, tV] = this._assignRenderTargetIndices(),
          pV = Math.min(VV.getCaps().maxDrawBuffers ?? 1, 8);
        if (VV.getCaps().drawBuffersExtension && XV > pV) throw new Error(`GeometryBufferRenderer: ${XV} color attachments were requested, but this engine supports at most ${pV}`);
        let IV = 0;
        VV._caps.textureFloat && VV._caps.textureFloatLinearFiltering ? IV = 1 : VV._caps.textureHalfFloat && VV._caps.textureHalfFloatLinearFiltering && (IV = 2);
        const SV = this._getRenderTargetDimensions(),
          gV = [],
          jV = [],
          ZV = [];
        for (const fV of tV) fV ? (gV.push(fV.textureType), jV.push(fV.textureFormat), ZV.push(fV.samplingMode ?? 2)) : (gV.push(IV), jV.push(5), ZV.push(2));
        if (this._normalsAreUnsigned = 11 === gV[oX.NORMAL_TEXTURE_TYPE] || 13 === gV[oX.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new iX("gBuffer", SV, XV, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: gV,
            formats: jV,
            samplingModes: ZV,
            depthTextureFormat: this._depthFormat
          }, PV.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = WV.g.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = WV.g.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const cV = [!0],
          bV = [!1],
          kV = [!0];
        for (let fV = 1; fV < XV; ++fV) cV.push(!0), kV.push(!1), bV.push(!0);
        const LV = VV.buildTextureLayout(cV),
          TV = VV.buildTextureLayout(bV),
          wV = VV.buildTextureLayout(kV);
        this._multiRenderTarget.onClearObservable.add((VV => {
          const XV = this.useSpecificClearForDepthTexture ? TV : LV;
          VV.clearAttachments(this._clearColor, XV, !0, !0, !0), this.useSpecificClearForDepthTexture && VV.clearAttachments(this._clearDepthColor, wV, !0, !1, !1), VV.bindAttachments(LV)
        })), this._resizeObserver = VV.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const nV = VV => {
          const XV = VV.getRenderingMesh(),
            PV = VV.getEffectiveMesh(),
            tV = this._scene,
            pV = tV.QL(),
            IV = VV.NL();
          if (!IV) return;
          if (PV._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[PV.uniqueId] && (this._previousTransformationMatrices[PV.uniqueId] = {
              uc: BV.b.Identity(),
              viewProjection: tV.getTransformMatrix()
            }, XV.skeleton)) {
            const VV = XV.skeleton.getTransformMatrices(XV);
            this._previousBonesTransformationMatrices[XV.uniqueId] = this._copyBonesTransformationMatrices(VV, new Float32Array(VV.length))
          }
          const SV = XV._getInstancesRenderList(VV._id, !!VV.getReplacementMesh());
          if (SV.mustReturn) return;
          const gV = pV.getCaps().instancedArrays && (null !== SV.visibleInstances[VV._id] || XV.hasThinInstances),
            jV = PV.getWorldMatrix();
          if (this.isReady(VV, gV)) {
            const ZV = VV._getDrawWrapper();
            if (!ZV) return;
            const cV = ZV.effect;
            let bV;
            pV.enableEffect(ZV), gV || XV._bind(VV, cV, IV.fillMode), this._useUbo ? ((0, HV.v)(cV, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (cV.setMatrix("viewProjection", tV.getTransformMatrix()), cV.setMatrix("view", tV.getViewMatrix()), this._scene.bindEyePosition(cV, "vEyePosition"));
            if (XV._instanceDataStorage.isFrozen || !IV.backFaceCulling && null === IV.sideOrientation) bV = XV._effectiveSideOrientation;
            else {
              const VV = PV._getWorldMatrixDeterminant();
              bV = IV._getEffectiveOrientation(XV), VV < 0 && (bV = bV === fV.e.ClockWiseSideOrientation ? fV.e.CounterClockWiseSideOrientation : fV.e.ClockWiseSideOrientation)
            }
            if (IV._preBind(ZV, bV), IV.needAlphaTestingForMesh(PV)) {
              const VV = IV.getAlphaTestTexture();
              VV && (cV.setTexture("diffuseSampler", VV), cV.setMatrix("diffuseMatrix", VV.getTextureMatrix()), cV.setFloat("alphaCutOff", IV.alphaCutOff ?? .4))
            }
            if ((IV.bumpTexture || IV.normalTexture || IV.geometryNormalTexture) && tV.QL().getCaps().standardDerivatives && yV.b.BumpTextureEnabled) {
              const VV = IV.bumpTexture || IV.normalTexture || IV.geometryNormalTexture;
              cV.setFloat3("vBumpInfos", VV.coordinatesIndex, 1 / VV.level, IV.parallaxScaleBias), cV.setMatrix("bumpMatrix", VV.getTextureMatrix()), cV.setTexture("bumpSampler", VV), cV.setFloat2("vTangentSpaceParams", IV.invertNormalMapX ? -1 : 1, IV.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === IV.getClassName()) null !== IV.metallicRoughnessTexture && (cV.setTexture("reflectivitySampler", IV.metallicRoughnessTexture), cV.setMatrix("reflectivityMatrix", IV.metallicRoughnessTexture.getTextureMatrix())), null !== IV.metallic && cV.setFloat("metallic", IV.metallic), null !== IV.roughness && cV.setFloat("glossiness", 1 - IV.roughness), null !== IV.baseTexture && (cV.setTexture("albedoSampler", IV.baseTexture), cV.setMatrix("albedoMatrix", IV.baseTexture.getTextureMatrix())), null !== IV.baseColor && cV.setColor3("albedoColor", IV.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === IV.getClassName()) null !== IV.specularGlossinessTexture ? (cV.setTexture("reflectivitySampler", IV.specularGlossinessTexture), cV.setMatrix("reflectivityMatrix", IV.specularGlossinessTexture.getTextureMatrix())) : null !== IV.specularColor && cV.setColor3("reflectivityColor", IV.specularColor), null !== IV.glossiness && cV.setFloat("glossiness", IV.glossiness);
            else if ("PBRMaterial" === IV.getClassName()) null !== IV.metallicTexture && (cV.setTexture("reflectivitySampler", IV.metallicTexture), cV.setMatrix("reflectivityMatrix", IV.metallicTexture.getTextureMatrix())), null !== IV.metallic && cV.setFloat("metallic", IV.metallic), null !== IV.roughness && cV.setFloat("glossiness", 1 - IV.roughness), null !== IV.roughness || null !== IV.metallic || null !== IV.metallicTexture ? (null !== IV.albedoTexture && (cV.setTexture("albedoSampler", IV.albedoTexture), cV.setMatrix("albedoMatrix", IV.albedoTexture.getTextureMatrix())), null !== IV.albedoColor && cV.setColor3("albedoColor", IV.albedoColor)) : (null !== IV.reflectivityTexture ? (cV.setTexture("reflectivitySampler", IV.reflectivityTexture), cV.setMatrix("reflectivityMatrix", IV.reflectivityTexture.getTextureMatrix())) : null !== IV.reflectivityColor && cV.setColor3("reflectivityColor", IV.reflectivityColor), null !== IV.microSurface && cV.setFloat("glossiness", IV.microSurface));
            else if ("StandardMaterial" === IV.getClassName()) null !== IV.specularTexture && (cV.setTexture("reflectivitySampler", IV.specularTexture), cV.setMatrix("reflectivityMatrix", IV.specularTexture.getTextureMatrix())), null !== IV.specularColor && cV.setColor3("reflectivityColor", IV.specularColor);
            else if ("OpenPBRMaterial" === IV.getClassName()) {
              const VV = IV;
              VV._useRoughnessFromMetallicTextureGreen && VV.baseMetalnessTexture ? (cV.setTexture("reflectivitySampler", VV.baseMetalnessTexture), cV.setMatrix("reflectivityMatrix", VV.baseMetalnessTexture.getTextureMatrix())) : VV.baseMetalnessTexture ? (cV.setTexture("metallicSampler", VV.baseMetalnessTexture), cV.setMatrix("metallicMatrix", VV.baseMetalnessTexture.getTextureMatrix())) : VV.specularRoughnessTexture && (cV.setTexture("roughnessSampler", VV.specularRoughnessTexture), cV.setMatrix("roughnessMatrix", VV.specularRoughnessTexture.getTextureMatrix())), cV.setFloat("metallic", VV.baseMetalness), cV.setFloat("glossiness", 1 - VV.specularRoughness), null !== VV.baseColorTexture && (cV.setTexture("albedoSampler", VV.baseColorTexture), cV.setMatrix("albedoMatrix", VV.baseColorTexture.getTextureMatrix())), null !== VV.baseColor && cV.setColor3("albedoColor", VV.baseColor)
            }
            if (this._enableIrradiance && tV.environmentTexture) {
              const VV = tV.environmentTexture,
                XV = tV.postProcessRenderPipelineManager.supportedPipelines.find((VV => "IBLShadowsRenderPipeline" === VV.getClassName()));
              if (XV) {
                const VV = XV._getAccumulatedTexture();
                VV && (cV.setTexture("iblShadowSampler", VV), cV.setFloat2("shadowTextureSize", VV.getSize().width, VV.getSize().height))
              }
              if (cV.setMatrix("reflectionMatrix", VV.getReflectionTextureMatrix()), cV.setFloat2("vReflectionInfos", VV.level * tV.iblIntensity, 0), cV.setTexture("reflectionSampler", VV), VV.irradianceTexture && (cV.setTexture("irradianceSampler", VV.irradianceTexture), VV.irradianceTexture._dominantDirection && cV.setVector3("vReflectionDominantDirection", VV.irradianceTexture._dominantDirection)), VV.sphericalPolynomial) {
                const XV = VV.sphericalPolynomial;
                if (XV.preScaledHarmonics) {
                  const VV = XV.preScaledHarmonics;
                  cV.setVector3("vSphericalL00", VV.l00), cV.setVector3("vSphericalL1_1", VV.l1_1), cV.setVector3("vSphericalL10", VV.l10), cV.setVector3("vSphericalL11", VV.l11), cV.setVector3("vSphericalL2_2", VV.l2_2), cV.setVector3("vSphericalL2_1", VV.l2_1), cV.setVector3("vSphericalL20", VV.l20), cV.setVector3("vSphericalL21", VV.l21), cV.setVector3("vSphericalL22", VV.l22)
                } else cV.setFloat3("vSphericalX", XV.x.x, XV.x.y, XV.x.z), cV.setFloat3("vSphericalY", XV.y.x, XV.y.y, XV.y.z), cV.setFloat3("vSphericalZ", XV.z.x, XV.z.y, XV.z.z), cV.setFloat3("vSphericalXX_ZZ", XV.xx.x - XV.zz.x, XV.xx.y - XV.zz.y, XV.xx.z - XV.zz.z), cV.setFloat3("vSphericalYY_ZZ", XV.yy.x - XV.zz.x, XV.yy.y - XV.zz.y, XV.yy.z - XV.zz.z), cV.setFloat3("vSphericalZZ", XV.zz.x, XV.zz.y, XV.zz.z), cV.setFloat3("vSphericalXY", XV.xy.x, XV.xy.y, XV.xy.z), cV.setFloat3("vSphericalYZ", XV.yz.x, XV.yz.y, XV.yz.z), cV.setFloat3("vSphericalZX", XV.zx.x, XV.zx.y, XV.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === IV.getClassName()) {
                const VV = IV;
                cV.setFloat("vSubsurfaceWeight", VV.subsurfaceWeight), VV.subsurfaceWeightTexture && (cV.setTexture("subsurfaceWeightSampler", VV.subsurfaceWeightTexture), cV.setMatrix("subsurfaceWeightMatrix", VV.subsurfaceWeightTexture.getTextureMatrix())), cV.setFloat("vTransmissionWeight", VV.transmissionWeight), VV.transmissionWeightTexture && (cV.setTexture("transmissionWeightSampler", VV.transmissionWeightTexture), cV.setMatrix("transmissionWeightMatrix", VV.transmissionWeightTexture.getTextureMatrix())), cV.setFloat("vTransmissionScatterAnisotropy", VV.transmissionScatterAnisotropy), cV.setFloat("vSubsurfaceScatterAnisotropy", VV.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, ZX.i)(cV, IV, this._scene), XV.useBones && XV.computeBonesUsingShaders && XV.skeleton) {
              const VV = XV.skeleton;
              if (VV.isUsingTextureForMatrices && cV.getUniformIndex("boneTextureInfo") > -1) {
                const PV = VV.getTransformMatrixTexture(XV);
                cV.setTexture("boneSampler", PV), cV.setFloat2("boneTextureInfo", VV._textureWidth, VV._textureHeight)
              } else cV.setMatrices("mBones", XV.skeleton.getTransformMatrices(XV));
              (this._enableVelocity || this._enableVelocityLinear) && cV.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[XV.uniqueId])
            }
            if ((0, HV.r)(XV, cV), XV.morphTargetManager && XV.morphTargetManager.isUsingTextureForTargets && XV.morphTargetManager._bind(cV), (this._enableVelocity || this._enableVelocityLinear) && (cV.setMatrix("previousWorld", this._previousTransformationMatrices[PV.uniqueId].uc), cV.setMatrix("previousViewProjection", this._previousTransformationMatrices[PV.uniqueId].viewProjection)), this._enableObjectId) {
              let VV = XV.uniqueId;
              if (this.objectIdProvider) VV = (0, kX.e)(XV, this.objectIdProvider);
              else if (VV > 16777215) throw new Error(`Invalid geometry object ID ${VV} for mesh "${XV.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              cV.setFloat("objectId", VV)
            }
            if (this._enableMeshBlendTag) {
              const VV = this.meshBlendTagProvider ? (0, kX.c)(XV, this.meshBlendTagProvider) : XV.meshBlendingTag;
              cV.setInt("meshBlendTag", VV)
            }
            gV && XV.hasThinInstances && cV.setMatrix("world", jV), XV._processRendering(PV, VV, cV, IV.fillMode, SV, gV, ((VV, XV) => {
              VV || cV.setMatrix("world", XV)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[PV.uniqueId].uc = jV.clone(), this._previousTransformationMatrices[PV.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), XV.skeleton && this._copyBonesTransformationMatrices(XV.skeleton.getTransformMatrices(XV), this._previousBonesTransformationMatrices[PV.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (XV, PV, tV) => {
          if ((tV || 0 === PV) && XV.YF)
            for (let pV = 0; pV < XV.YF.length; ++pV) {
              const PV = XV.YF[pV],
                tV = PV.NL(),
                fV = PV.getRenderingMesh();
              if (!tV) continue;
              const IV = fV._getInstancesRenderList(PV._id, !!PV.getReplacementMesh()),
                SV = VV.getCaps().instancedArrays && (null !== IV.visibleInstances[PV._id] || fV.hasThinInstances);
              if (!this.isReady(PV, SV)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (XV, PV, tV, pV) => {
          let fV;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.QL().bindAttachments(this._attachmentsFromPrePass)
          }
          if (pV.length) {
            for (VV.setColorWrite(!1), fV = 0; fV < pV.length; fV++) nV(pV.data[fV]);
            VV.setColorWrite(!0)
          }
          for (fV = 0; fV < XV.length; fV++) nV(XV.data[fV]);
          for (VV.setDepthWrite(!1), fV = 0; fV < PV.length; fV++) nV(PV.data[fV]);
          if (this.renderTransparentMeshes)
            for (fV = 0; fV < tV.length; fV++) nV(tV.data[fV]);
          VV.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const VV = this._scene.QL();
        return {
          width: Math.max(1, Math.floor(VV.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(VV.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(VV, XV) {
        for (let PV = 0; PV < VV.length; PV++) XV[PV] = VV[PV];
        return XV
      }
    }
    oX.ForceGLSL = !1, oX.DEPTH_TEXTURE_TYPE = 0, oX.NORMAL_TEXTURE_TYPE = 1, oX.POSITION_TEXTURE_TYPE = 2, oX.VELOCITY_TEXTURE_TYPE = 3, oX.REFLECTIVITY_TEXTURE_TYPE = 4, oX.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, oX.VELOCITY_LINEAR_TEXTURE_TYPE = 6, oX.IRRADIANCE_TEXTURE_TYPE = 7, oX.OBJECT_ID_TEXTURE_TYPE = 8, oX.MESH_BLEND_TAG_TEXTURE_TYPE = 9, oX._SceneComponentInitialization = VV => {
      throw (0, nX.l)("GeometryBufferRendererSceneComponent")
    };
    var hX = PV(40011);
    const qX = {
      effect: null,
      subMesh: null
    };

    function GX(VV) {
      if ("number" === typeof VV) return 1;
      if (VV instanceof BV.n) return 2;
      if (VV instanceof BV.o || VV instanceof NV.d) return 3;
      if (VV instanceof BV.r || VV instanceof NV.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class JX {
      populateVectorFromLinkedProperties(VV) {
        const XV = GX(VV);
        for (const PV in this.linkedProperties) {
          const VV = this.linkedProperties[PV],
            tV = VV.numComponents;
          if (XV < tV || VV.targetUniformComponentOffset > XV - tV) return void(1 == tV ? KV.d.Error(`Float property ${VV.name} has an offset that is too large.`) : KV.d.Error(`Vector${tV} property ${VV.name} won't fit in Vector${XV} or has an offset that is too large.`));
          "number" === typeof VV.value ? JX._tmpArray[VV.targetUniformComponentOffset] = VV.value : VV.value.toArray(JX._tmpArray, VV.targetUniformComponentOffset)
        }
        VV.Xc(JX._tmpArray)
      }
      constructor(VV, XV) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = VV, this.numComponents = XV
      }
    }
    JX._tmpArray = [0, 0, 0, 0];
    class NX {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          fV = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = VV, this.targetUniformName = PV, this.defaultValue = XV, this.value = XV, this.targetUniformComponentNum = tV, this.targetUniformComponentOffset = pV, this.requiredDefine = fV
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : GX(this.defaultValue)
      }
    }
    class RX {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(VV, XV, PV) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = VV, this.samplerPrefix = XV, this.textureDefine = PV
      }
    }
    class MX extends((0, TX.b)((0, LX.d)(oV.d))) {}
    class AX extends(function(VV) {
      return class extends VV {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(MX)) {}
    class yX extends((0, RV.e)(AX)) {
      constructor(VV) {
        super(VV), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class xX extends((0, wX.d)(AV.b)) {}
    let HX = (() => {
        var VV, XV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, dV, aV, iV, zV, DV, oV, hV, qV, GV, RV, AV, mV, VX, XX, PX, tX, pX, fX, IX, SX, gX, jX, LX, TX, wX, nX, eX, sX, YX, UX, CX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, hX, GX, MX, AX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP, lP, EP, OP, FP, KP, rP;
        let WP, dP, aP, iP, zP, uP, vP, DP, BP, QP, oP, hP, qP, GP, JP, NP, RP, MP, AP, yP, xP, HP, mP, Vt, Xt, Pt, tt, pt, ft, It, St, gt, jt, Zt, ct, bt, kt, Lt, Tt, wt, nt, et, st, Yt, Ut, Ct, lt, Et, Ot, Ft, Kt, rt, Wt, dt, it, zt, ut, vt, Dt, Bt, Qt, ot, ht, qt, Gt, Jt, Nt, Rt, Mt, At, yt, xt, Ht, mt, Vp, Xp, Pp, tp, pp, fp, Ip, Sp, gp, jp, Zp, cp, bp, kp, Lp, Tp, wp, np, ep, sp, Yp, Up, Cp, lp, Ep, Op, Fp, Kp, rp, Wp, dp, ap = xX,
          ip = [],
          zp = [],
          vp = [],
          Dp = [],
          Bp = [],
          Qp = [],
          op = [],
          hp = [],
          qp = [],
          Gp = [],
          Jp = [],
          Np = [],
          Rp = [],
          Mp = [],
          Ap = [],
          yp = [],
          xp = [],
          Hp = [],
          mp = [],
          Vf = [],
          Xf = [],
          Pf = [],
          tf = [],
          pf = [],
          ff = [],
          If = [],
          Sf = [],
          gf = [],
          jf = [],
          Zf = [],
          bf = [],
          kf = [],
          Lf = [],
          Tf = [],
          wf = [],
          nf = [],
          ef = [],
          sf = [],
          Yf = [],
          Uf = [],
          Cf = [],
          lf = [],
          Ef = [],
          Of = [],
          Ff = [],
          Kf = [],
          rf = [],
          Wf = [],
          df = [],
          af = [],
          zf = [],
          uf = [],
          vf = [],
          Df = [],
          Bf = [],
          Qf = [],
          of = [],
          hf = [],
          qf = [],
          Gf = [],
          Jf = [],
          Nf = [],
          Rf = [],
          Mf = [],
          Af = [],
          yf = [],
          xf = [],
          Hf = [],
          mf = [],
          VI = [],
          XI = [],
          PI = [],
          tI = [],
          pI = [],
          fI = [],
          II = [],
          SI = [],
          gI = [],
          jI = [],
          ZI = [],
          cI = [],
          bI = [],
          kI = [],
          LI = [],
          TI = [],
          wI = [],
          nI = [],
          eI = [],
          sI = [],
          YI = [],
          UI = [],
          CI = [],
          lI = [],
          EI = [],
          OI = [],
          FI = [],
          KI = [],
          rI = [],
          WI = [],
          dI = [],
          aI = [],
          iI = [],
          zI = [],
          uI = [],
          vI = [],
          DI = [],
          BI = [],
          QI = [],
          oI = [],
          hI = [],
          qI = [],
          GI = [],
          JI = [],
          NI = [],
          RI = [],
          MI = [],
          AI = [],
          yI = [],
          xI = [],
          HI = [],
          mI = [],
          VS = [],
          XS = [],
          PS = [],
          tS = [],
          pS = [],
          fS = [],
          IS = [],
          SS = [],
          gS = [],
          jS = [],
          ZS = [],
          cS = [],
          bS = [],
          kS = [],
          LS = [],
          TS = [],
          wS = [],
          nS = [],
          eS = [],
          sS = [],
          YS = [],
          US = [],
          CS = [],
          lS = [],
          ES = [],
          OS = [],
          FS = [],
          KS = [],
          rS = [],
          WS = [],
          dS = [],
          aS = [],
          iS = [],
          zS = [],
          uS = [],
          vS = [],
          DS = [],
          BS = [],
          QS = [],
          oS = [],
          hS = [],
          qS = [],
          GS = [],
          JS = [],
          NS = [],
          RS = [],
          MS = [],
          AS = [],
          yS = [],
          xS = [],
          HS = [],
          mS = [],
          Vg = [],
          Xg = [],
          Pg = [],
          tg = [],
          pg = [],
          fg = [],
          Ig = [],
          Sg = [],
          gg = [],
          jg = [],
          Zg = [],
          cg = [],
          bg = [],
          kg = [],
          Lg = [],
          Tg = [],
          wg = [],
          ng = [],
          eg = [],
          sg = [],
          Yg = [],
          Ug = [],
          Cg = [],
          lg = [],
          Eg = [],
          Og = [],
          Fg = [],
          Kg = [],
          rg = [],
          Wg = [],
          dg = [],
          ag = [];
        return VV = class extends ap {
          get baseWeight() {
            return (0, OV.c)(this, XV, "f")
          }
          set baseWeight(VV) {
            (0, OV.g)(this, XV, VV, "f")
          }
          get baseWeightTexture() {
            return (0, OV.c)(this, tV, "f")
          }
          set baseWeightTexture(VV) {
            (0, OV.g)(this, tV, VV, "f")
          }
          get baseColor() {
            return (0, OV.c)(this, pV, "f")
          }
          set baseColor(VV) {
            (0, OV.g)(this, pV, VV, "f")
          }
          get baseColorTexture() {
            return (0, OV.c)(this, IV, "f")
          }
          set baseColorTexture(VV) {
            (0, OV.g)(this, IV, VV, "f")
          }
          get baseDiffuseRoughness() {
            return (0, OV.c)(this, SV, "f")
          }
          set baseDiffuseRoughness(VV) {
            (0, OV.g)(this, SV, VV, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, OV.c)(this, gV, "f")
          }
          set baseDiffuseRoughnessTexture(VV) {
            (0, OV.g)(this, gV, VV, "f")
          }
          get baseMetalness() {
            return (0, OV.c)(this, jV, "f")
          }
          set baseMetalness(VV) {
            (0, OV.g)(this, jV, VV, "f")
          }
          get baseMetalnessTexture() {
            return (0, OV.c)(this, ZV, "f")
          }
          set baseMetalnessTexture(VV) {
            (0, OV.g)(this, ZV, VV, "f")
          }
          get specularWeight() {
            return (0, OV.c)(this, cV, "f")
          }
          set specularWeight(VV) {
            (0, OV.g)(this, cV, VV, "f")
          }
          get specularWeightTexture() {
            return (0, OV.c)(this, bV, "f")
          }
          set specularWeightTexture(VV) {
            (0, OV.g)(this, bV, VV, "f")
          }
          get specularColor() {
            return (0, OV.c)(this, kV, "f")
          }
          set specularColor(VV) {
            (0, OV.g)(this, kV, VV, "f")
          }
          get specularColorTexture() {
            return (0, OV.c)(this, LV, "f")
          }
          set specularColorTexture(VV) {
            (0, OV.g)(this, LV, VV, "f")
          }
          get specularRoughness() {
            return (0, OV.c)(this, TV, "f")
          }
          set specularRoughness(VV) {
            (0, OV.g)(this, TV, VV, "f")
          }
          get specularRoughnessTexture() {
            return (0, OV.c)(this, wV, "f")
          }
          set specularRoughnessTexture(VV) {
            (0, OV.g)(this, wV, VV, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, OV.c)(this, nV, "f")
          }
          set specularRoughnessAnisotropy(VV) {
            (0, OV.g)(this, nV, VV, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, OV.c)(this, eV, "f")
          }
          set specularRoughnessAnisotropyTexture(VV) {
            (0, OV.g)(this, eV, VV, "f")
          }
          get specularIor() {
            return (0, OV.c)(this, sV, "f")
          }
          set specularIor(VV) {
            (0, OV.g)(this, sV, VV, "f")
          }
          get transmissionWeight() {
            return (0, OV.c)(this, YV, "f")
          }
          set transmissionWeight(VV) {
            (0, OV.g)(this, YV, VV, "f")
          }
          get transmissionWeightTexture() {
            return (0, OV.c)(this, UV, "f")
          }
          set transmissionWeightTexture(VV) {
            (0, OV.g)(this, UV, VV, "f")
          }
          get transmissionColor() {
            return (0, OV.c)(this, CV, "f")
          }
          set transmissionColor(VV) {
            (0, OV.g)(this, CV, VV, "f")
          }
          get transmissionColorTexture() {
            return (0, OV.c)(this, lV, "f")
          }
          set transmissionColorTexture(VV) {
            (0, OV.g)(this, lV, VV, "f")
          }
          get transmissionDepth() {
            return (0, OV.c)(this, EV, "f")
          }
          set transmissionDepth(VV) {
            (0, OV.g)(this, EV, VV, "f")
          }
          get transmissionDepthTexture() {
            return (0, OV.c)(this, dV, "f")
          }
          set transmissionDepthTexture(VV) {
            (0, OV.g)(this, dV, VV, "f")
          }
          get transmissionScatter() {
            return (0, OV.c)(this, aV, "f")
          }
          set transmissionScatter(VV) {
            (0, OV.g)(this, aV, VV, "f")
          }
          get transmissionScatterTexture() {
            return (0, OV.c)(this, iV, "f")
          }
          set transmissionScatterTexture(VV) {
            (0, OV.g)(this, iV, VV, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, OV.c)(this, zV, "f")
          }
          set transmissionScatterAnisotropy(VV) {
            (0, OV.g)(this, zV, VV, "f")
          }
          get transmissionDispersionScale() {
            return (0, OV.c)(this, DV, "f")
          }
          set transmissionDispersionScale(VV) {
            (0, OV.g)(this, DV, VV, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, OV.c)(this, oV, "f")
          }
          set transmissionDispersionScaleTexture(VV) {
            (0, OV.g)(this, oV, VV, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, OV.c)(this, hV, "f")
          }
          set transmissionDispersionAbbeNumber(VV) {
            (0, OV.g)(this, hV, VV, "f")
          }
          get subsurfaceWeight() {
            return (0, OV.c)(this, qV, "f")
          }
          set subsurfaceWeight(VV) {
            (0, OV.g)(this, qV, VV, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, OV.c)(this, GV, "f")
          }
          set subsurfaceWeightTexture(VV) {
            (0, OV.g)(this, GV, VV, "f")
          }
          get subsurfaceColor() {
            return (0, OV.c)(this, RV, "f")
          }
          set subsurfaceColor(VV) {
            (0, OV.g)(this, RV, VV, "f")
          }
          get subsurfaceColorTexture() {
            return (0, OV.c)(this, AV, "f")
          }
          set subsurfaceColorTexture(VV) {
            (0, OV.g)(this, AV, VV, "f")
          }
          get subsurfaceRadius() {
            return (0, OV.c)(this, mV, "f")
          }
          set subsurfaceRadius(VV) {
            (0, OV.g)(this, mV, VV, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, OV.c)(this, VX, "f")
          }
          set subsurfaceRadiusScale(VV) {
            (0, OV.g)(this, VX, VV, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, OV.c)(this, XX, "f")
          }
          set subsurfaceRadiusScaleTexture(VV) {
            (0, OV.g)(this, XX, VV, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, OV.c)(this, PX, "f")
          }
          set subsurfaceScatterAnisotropy(VV) {
            (0, OV.g)(this, PX, VV, "f")
          }
          get coatWeight() {
            return (0, OV.c)(this, tX, "f")
          }
          set coatWeight(VV) {
            (0, OV.g)(this, tX, VV, "f")
          }
          get coatWeightTexture() {
            return (0, OV.c)(this, pX, "f")
          }
          set coatWeightTexture(VV) {
            (0, OV.g)(this, pX, VV, "f")
          }
          get coatColor() {
            return (0, OV.c)(this, fX, "f")
          }
          set coatColor(VV) {
            (0, OV.g)(this, fX, VV, "f")
          }
          get coatColorTexture() {
            return (0, OV.c)(this, IX, "f")
          }
          set coatColorTexture(VV) {
            (0, OV.g)(this, IX, VV, "f")
          }
          get coatRoughness() {
            return (0, OV.c)(this, SX, "f")
          }
          set coatRoughness(VV) {
            (0, OV.g)(this, SX, VV, "f")
          }
          get coatRoughnessTexture() {
            return (0, OV.c)(this, gX, "f")
          }
          set coatRoughnessTexture(VV) {
            (0, OV.g)(this, gX, VV, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, OV.c)(this, jX, "f")
          }
          set coatRoughnessAnisotropy(VV) {
            (0, OV.g)(this, jX, VV, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, OV.c)(this, LX, "f")
          }
          set coatRoughnessAnisotropyTexture(VV) {
            (0, OV.g)(this, LX, VV, "f")
          }
          get coatIor() {
            return (0, OV.c)(this, TX, "f")
          }
          set coatIor(VV) {
            (0, OV.g)(this, TX, VV, "f")
          }
          get coatDarkening() {
            return (0, OV.c)(this, wX, "f")
          }
          set coatDarkening(VV) {
            (0, OV.g)(this, wX, VV, "f")
          }
          get coatDarkeningTexture() {
            return (0, OV.c)(this, nX, "f")
          }
          set coatDarkeningTexture(VV) {
            (0, OV.g)(this, nX, VV, "f")
          }
          get fuzzWeight() {
            return (0, OV.c)(this, eX, "f")
          }
          set fuzzWeight(VV) {
            (0, OV.g)(this, eX, VV, "f")
          }
          get fuzzWeightTexture() {
            return (0, OV.c)(this, sX, "f")
          }
          set fuzzWeightTexture(VV) {
            (0, OV.g)(this, sX, VV, "f")
          }
          get fuzzColor() {
            return (0, OV.c)(this, YX, "f")
          }
          set fuzzColor(VV) {
            (0, OV.g)(this, YX, VV, "f")
          }
          get fuzzColorTexture() {
            return (0, OV.c)(this, UX, "f")
          }
          set fuzzColorTexture(VV) {
            (0, OV.g)(this, UX, VV, "f")
          }
          get fuzzRoughness() {
            return (0, OV.c)(this, CX, "f")
          }
          set fuzzRoughness(VV) {
            (0, OV.g)(this, CX, VV, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, OV.c)(this, OX, "f")
          }
          set fuzzRoughnessTexture(VV) {
            (0, OV.g)(this, OX, VV, "f")
          }
          get geometryThinWalled() {
            return (0, OV.c)(this, FX, "f")
          }
          set geometryThinWalled(VV) {
            (0, OV.g)(this, FX, VV, "f")
          }
          get geometryNormalTexture() {
            return (0, OV.c)(this, KX, "f")
          }
          set geometryNormalTexture(VV) {
            (0, OV.g)(this, KX, VV, "f")
          }
          get geometryTangent() {
            return (0, OV.c)(this, rX, "f")
          }
          set geometryTangent(VV) {
            (0, OV.g)(this, rX, VV, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(VV) {
            this.geometryTangent = new BV.n(Math.cos(VV), Math.sin(VV))
          }
          get geometryTangentTexture() {
            return (0, OV.c)(this, WX, "f")
          }
          set geometryTangentTexture(VV) {
            (0, OV.g)(this, WX, VV, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, OV.c)(this, dX, "f")
          }
          set geometryCoatNormalTexture(VV) {
            (0, OV.g)(this, dX, VV, "f")
          }
          get geometryCoatTangent() {
            return (0, OV.c)(this, aX, "f")
          }
          set geometryCoatTangent(VV) {
            (0, OV.g)(this, aX, VV, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(VV) {
            this.geometryCoatTangent = new BV.n(Math.cos(VV), Math.sin(VV))
          }
          get geometryCoatTangentTexture() {
            return (0, OV.c)(this, iX, "f")
          }
          set geometryCoatTangentTexture(VV) {
            (0, OV.g)(this, iX, VV, "f")
          }
          get geometryOpacity() {
            return (0, OV.c)(this, zX, "f")
          }
          set geometryOpacity(VV) {
            (0, OV.g)(this, zX, VV, "f")
          }
          get geometryOpacityTexture() {
            return (0, OV.c)(this, uX, "f")
          }
          set geometryOpacityTexture(VV) {
            (0, OV.g)(this, uX, VV, "f")
          }
          get geometryThickness() {
            return (0, OV.c)(this, vX, "f")
          }
          set geometryThickness(VV) {
            (0, OV.g)(this, vX, VV, "f")
          }
          get geometryThicknessTexture() {
            return (0, OV.c)(this, DX, "f")
          }
          set geometryThicknessTexture(VV) {
            (0, OV.g)(this, DX, VV, "f")
          }
          get emissionLuminance() {
            return (0, OV.c)(this, BX, "f")
          }
          set emissionLuminance(VV) {
            (0, OV.g)(this, BX, VV, "f")
          }
          get emissionColor() {
            return (0, OV.c)(this, QX, "f")
          }
          set emissionColor(VV) {
            (0, OV.g)(this, QX, VV, "f")
          }
          get emissionColorTexture() {
            return (0, OV.c)(this, hX, "f")
          }
          set emissionColorTexture(VV) {
            (0, OV.g)(this, hX, VV, "f")
          }
          get thinFilmWeight() {
            return (0, OV.c)(this, GX, "f")
          }
          set thinFilmWeight(VV) {
            (0, OV.g)(this, GX, VV, "f")
          }
          get thinFilmWeightTexture() {
            return (0, OV.c)(this, MX, "f")
          }
          set thinFilmWeightTexture(VV) {
            (0, OV.g)(this, MX, VV, "f")
          }
          get thinFilmThickness() {
            return (0, OV.c)(this, AX, "f")
          }
          set thinFilmThickness(VV) {
            (0, OV.g)(this, AX, VV, "f")
          }
          get thinFilmThicknessMin() {
            return (0, OV.c)(this, HX, "f")
          }
          set thinFilmThicknessMin(VV) {
            (0, OV.g)(this, HX, VV, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, OV.c)(this, mX, "f")
          }
          set thinFilmThicknessTexture(VV) {
            (0, OV.g)(this, mX, VV, "f")
          }
          get thinFilmIor() {
            return (0, OV.c)(this, VP, "f")
          }
          set thinFilmIor(VV) {
            (0, OV.g)(this, VP, VV, "f")
          }
          get ambientOcclusionTexture() {
            return (0, OV.c)(this, XP, "f")
          }
          set ambientOcclusionTexture(VV) {
            (0, OV.g)(this, XP, VV, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(VV) {
            this._sssQuality !== VV && (this._sssQuality = VV, this.NtV(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(VV) {
            this._sssIrradianceTexture !== VV && (this._sssIrradianceTexture = VV, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(VV) {
            this._sssDepthTexture !== VV && (this._sssDepthTexture = VV, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, OV.c)(this, PP, "f")
          }
          set directIntensity(VV) {
            (0, OV.g)(this, PP, VV, "f")
          }
          get environmentIntensity() {
            return (0, OV.c)(this, tP, "f")
          }
          set environmentIntensity(VV) {
            (0, OV.g)(this, tP, VV, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, OV.c)(this, pP, "f")
          }
          set useSpecularWeightFromTextureAlpha(VV) {
            (0, OV.g)(this, pP, VV, "f")
          }
          get forceAlphaTest() {
            return (0, OV.c)(this, fP, "f")
          }
          set forceAlphaTest(VV) {
            (0, OV.g)(this, fP, VV, "f")
          }
          get alphaCutOff() {
            return (0, OV.c)(this, IP, "f")
          }
          set alphaCutOff(VV) {
            (0, OV.g)(this, IP, VV, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, OV.c)(this, SP, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(VV) {
            (0, OV.g)(this, SP, VV, "f")
          }
          get useAmbientInGrayScale() {
            return (0, OV.c)(this, gP, "f")
          }
          set useAmbientInGrayScale(VV) {
            (0, OV.g)(this, gP, VV, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(NV.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === fV.e.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(VV) {
            VV !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = VV ? fV.e.LIGHTFALLOFF_PHYSICAL : fV.e.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === fV.e.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(VV) {
            VV !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = VV ? fV.e.LIGHTFALLOFF_GLTF : fV.e.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, OV.c)(this, jP, "f")
          }
          set useObjectSpaceNormalMap(VV) {
            (0, OV.g)(this, jP, VV, "f")
          }
          get useParallax() {
            return (0, OV.c)(this, ZP, "f")
          }
          set useParallax(VV) {
            (0, OV.g)(this, ZP, VV, "f")
          }
          get useParallaxOcclusion() {
            return (0, OV.c)(this, cP, "f")
          }
          set useParallaxOcclusion(VV) {
            (0, OV.g)(this, cP, VV, "f")
          }
          get parallaxScaleBias() {
            return (0, OV.c)(this, bP, "f")
          }
          set parallaxScaleBias(VV) {
            (0, OV.g)(this, bP, VV, "f")
          }
          get disableLighting() {
            return (0, OV.c)(this, kP, "f")
          }
          set disableLighting(VV) {
            (0, OV.g)(this, kP, VV, "f")
          }
          get forceIrradianceInFragment() {
            return (0, OV.c)(this, LP, "f")
          }
          set forceIrradianceInFragment(VV) {
            (0, OV.g)(this, LP, VV, "f")
          }
          get maxSimultaneousLights() {
            return (0, OV.c)(this, TP, "f")
          }
          set maxSimultaneousLights(VV) {
            (0, OV.g)(this, TP, VV, "f")
          }
          get invertNormalMapX() {
            return (0, OV.c)(this, wP, "f")
          }
          set invertNormalMapX(VV) {
            (0, OV.g)(this, wP, VV, "f")
          }
          get invertNormalMapY() {
            return (0, OV.c)(this, nP, "f")
          }
          set invertNormalMapY(VV) {
            (0, OV.g)(this, nP, VV, "f")
          }
          get twoSidedLighting() {
            return (0, OV.c)(this, eP, "f")
          }
          set twoSidedLighting(VV) {
            (0, OV.g)(this, eP, VV, "f")
          }
          get useAlphaFresnel() {
            return (0, OV.c)(this, sP, "f")
          }
          set useAlphaFresnel(VV) {
            (0, OV.g)(this, sP, VV, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, OV.c)(this, YP, "f")
          }
          set useLinearAlphaFresnel(VV) {
            (0, OV.g)(this, YP, VV, "f")
          }
          get environmentBRDFTexture() {
            return (0, OV.c)(this, UP, "f")
          }
          set environmentBRDFTexture(VV) {
            (0, OV.g)(this, UP, VV, "f")
          }
          get forceNormalForward() {
            return (0, OV.c)(this, CP, "f")
          }
          set forceNormalForward(VV) {
            (0, OV.g)(this, CP, VV, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, OV.c)(this, lP, "f")
          }
          set enableSpecularAntiAliasing(VV) {
            (0, OV.g)(this, lP, VV, "f")
          }
          get useHorizonOcclusion() {
            return (0, OV.c)(this, EP, "f")
          }
          set useHorizonOcclusion(VV) {
            (0, OV.g)(this, EP, VV, "f")
          }
          get useRadianceOcclusion() {
            return (0, OV.c)(this, OP, "f")
          }
          set useRadianceOcclusion(VV) {
            (0, OV.g)(this, OP, VV, "f")
          }
          get unlit() {
            return (0, OV.c)(this, FP, "f")
          }
          set unlit(VV) {
            (0, OV.g)(this, FP, VV, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, OV.c)(this, KP, "f")
          }
          set applyDecalMapAfterDetailMap(VV) {
            (0, OV.g)(this, KP, VV, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(VV) {
            this._backgroundRefractionTexture = VV, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(VV) {
            this._refractionHighQualityBlur !== VV && (this._refractionHighQualityBlur = VV, this.NtV(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(VV) {
            this._realTimeFiltering = VV, this.NtV(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(VV) {
            this._realTimeFilteringQuality = VV, this.NtV(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(VV) {
            this._fuzzSampleNumber = VV, this.NtV(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, OV.c)(this, rP, "f")
          }
          set debugMode(VV) {
            (0, OV.g)(this, rP, VV, "f")
          }
          constructor(PV, FV) {
            super(PV, FV, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || VV.ForceGLSL), XV.set(this, ((0, OV.k)(this, ip), (0, OV.k)(this, zp, void 0))), this._baseWeight = ((0, OV.k)(this, vp), new NX("base_weight", 1, "vBaseWeight", 1)), tV.set(this, (0, OV.k)(this, Dp, void 0)), this._baseWeightTexture = ((0, OV.k)(this, Bp), new RX("base_weight", "baseWeight", "BASE_WEIGHT")), pV.set(this, (0, OV.k)(this, Qp, void 0)), this._baseColor = ((0, OV.k)(this, op), new NX("base_color", NV.d.White(), "vBaseColor", 4)), IV.set(this, (0, OV.k)(this, hp, void 0)), this._baseColorTexture = ((0, OV.k)(this, qp), new RX("base_color", "baseColor", "BASE_COLOR")), SV.set(this, (0, OV.k)(this, Gp, void 0)), this._baseDiffuseRoughness = ((0, OV.k)(this, Jp), new NX("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), gV.set(this, (0, OV.k)(this, Np, void 0)), this._baseDiffuseRoughnessTexture = ((0, OV.k)(this, Rp), new RX("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), jV.set(this, (0, OV.k)(this, Mp, void 0)), this._baseMetalness = ((0, OV.k)(this, Ap), new NX("base_metalness", 0, "vReflectanceInfo", 4, 0)), ZV.set(this, (0, OV.k)(this, yp, void 0)), this._baseMetalnessTexture = ((0, OV.k)(this, xp), new RX("base_metalness", "baseMetalness", "BASE_METALNESS")), cV.set(this, (0, OV.k)(this, Hp, void 0)), this._specularWeight = ((0, OV.k)(this, mp), new NX("specular_weight", 1, "vReflectanceInfo", 4, 3)), bV.set(this, (0, OV.k)(this, Vf, void 0)), this._specularWeightTexture = ((0, OV.k)(this, Xf), new RX("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), kV.set(this, (0, OV.k)(this, Pf, void 0)), this._specularColor = ((0, OV.k)(this, tf), new NX("specular_color", NV.d.White(), "vSpecularColor", 4)), LV.set(this, (0, OV.k)(this, pf, void 0)), this._specularColorTexture = ((0, OV.k)(this, ff), new RX("specular_color", "specularColor", "SPECULAR_COLOR")), TV.set(this, (0, OV.k)(this, If, void 0)), this._specularRoughness = ((0, OV.k)(this, Sf), new NX("specular_roughness", .3, "vReflectanceInfo", 4, 1)), wV.set(this, (0, OV.k)(this, gf, void 0)), this._specularRoughnessTexture = ((0, OV.k)(this, jf), new RX("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), nV.set(this, (0, OV.k)(this, Zf, void 0)), this._specularRoughnessAnisotropy = ((0, OV.k)(this, bf), new NX("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), eV.set(this, (0, OV.k)(this, kf, void 0)), this._specularRoughnessAnisotropyTexture = ((0, OV.k)(this, Lf), new RX("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), sV.set(this, (0, OV.k)(this, Tf, void 0)), this._specularIor = ((0, OV.k)(this, wf), new NX("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), YV.set(this, (0, OV.k)(this, nf, void 0)), this._transmissionWeight = ((0, OV.k)(this, ef), new NX("transmission_weight", 0, "vTransmissionWeight", 1)), UV.set(this, (0, OV.k)(this, sf, void 0)), this._transmissionWeightTexture = ((0, OV.k)(this, Yf), new RX("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), CV.set(this, (0, OV.k)(this, Uf, void 0)), this._transmissionColor = ((0, OV.k)(this, Cf), new NX("transmission_color", NV.d.White(), "vTransmissionColor", 3, 0)), lV.set(this, (0, OV.k)(this, lf, void 0)), this._transmissionColorTexture = ((0, OV.k)(this, Ef), new RX("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), EV.set(this, (0, OV.k)(this, Of, void 0)), this._transmissionDepth = ((0, OV.k)(this, Ff), new NX("transmission_depth", 0, "vTransmissionDepth", 1, 0)), dV.set(this, (0, OV.k)(this, Kf, void 0)), this._transmissionDepthTexture = ((0, OV.k)(this, rf), new RX("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), aV.set(this, (0, OV.k)(this, Wf, void 0)), this._transmissionScatter = ((0, OV.k)(this, df), new NX("transmission_scatter", NV.d.Black(), "vTransmissionScatter", 3, 0)), iV.set(this, (0, OV.k)(this, af, void 0)), this._transmissionScatterTexture = ((0, OV.k)(this, zf), new RX("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), zV.set(this, (0, OV.k)(this, uf, void 0)), this._transmissionScatterAnisotropy = ((0, OV.k)(this, vf), new NX("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), DV.set(this, (0, OV.k)(this, Df, void 0)), this._transmissionDispersionScale = ((0, OV.k)(this, Bf), new NX("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), oV.set(this, (0, OV.k)(this, Qf, void 0)), this._transmissionDispersionScaleTexture = ((0, OV.k)(this, of), new RX("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), hV.set(this, (0, OV.k)(this, hf, void 0)), this._transmissionDispersionAbbeNumber = ((0, OV.k)(this, qf), new NX("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), qV.set(this, (0, OV.k)(this, Gf, void 0)), this._subsurfaceWeight = ((0, OV.k)(this, Jf), new NX("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), GV.set(this, (0, OV.k)(this, Nf, void 0)), this._subsurfaceWeightTexture = ((0, OV.k)(this, Rf), new RX("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), RV.set(this, (0, OV.k)(this, Mf, void 0)), this._subsurfaceColor = ((0, OV.k)(this, Af), new NX("subsurface_color", new NV.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), AV.set(this, (0, OV.k)(this, yf, void 0)), this._subsurfaceColorTexture = ((0, OV.k)(this, xf), new RX("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), mV.set(this, (0, OV.k)(this, Hf, void 0)), this._subsurfaceRadius = ((0, OV.k)(this, mf), new NX("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), VX.set(this, (0, OV.k)(this, VI, void 0)), this._subsurfaceRadiusScale = ((0, OV.k)(this, XI), new NX("subsurface_radius_scale", new NV.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), XX.set(this, (0, OV.k)(this, PI, void 0)), this._subsurfaceRadiusScaleTexture = ((0, OV.k)(this, tI), new RX("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), PX.set(this, (0, OV.k)(this, pI, void 0)), this._subsurfaceScatterAnisotropy = ((0, OV.k)(this, fI), new NX("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), tX.set(this, (0, OV.k)(this, II, void 0)), this._coatWeight = ((0, OV.k)(this, SI), new NX("coat_weight", 0, "vCoatWeight", 1, 0)), pX.set(this, (0, OV.k)(this, gI, void 0)), this._coatWeightTexture = ((0, OV.k)(this, jI), new RX("coat_weight", "coatWeight", "COAT_WEIGHT")), fX.set(this, (0, OV.k)(this, ZI, void 0)), this._coatColor = ((0, OV.k)(this, cI), new NX("coat_color", NV.d.White(), "vCoatColor", 3, 0)), IX.set(this, (0, OV.k)(this, bI, void 0)), this._coatColorTexture = ((0, OV.k)(this, kI), new RX("coat_color", "coatColor", "COAT_COLOR")), SX.set(this, (0, OV.k)(this, LI, void 0)), this._coatRoughness = ((0, OV.k)(this, TI), new NX("coat_roughness", 0, "vCoatRoughness", 1, 0)), gX.set(this, (0, OV.k)(this, wI, void 0)), this._coatRoughnessTexture = ((0, OV.k)(this, nI), new RX("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), jX.set(this, (0, OV.k)(this, eI, void 0)), this._coatRoughnessAnisotropy = ((0, OV.k)(this, sI), new NX("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), LX.set(this, (0, OV.k)(this, YI, void 0)), this._coatRoughnessAnisotropyTexture = ((0, OV.k)(this, UI), new RX("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), TX.set(this, (0, OV.k)(this, CI, void 0)), this._coatIor = ((0, OV.k)(this, lI), new NX("coat_ior", 1.5, "vCoatIor", 1, 0)), wX.set(this, (0, OV.k)(this, EI, void 0)), this._coatDarkening = ((0, OV.k)(this, OI), new NX("coat_darkening", 1, "vCoatDarkening", 1, 0)), nX.set(this, (0, OV.k)(this, FI, void 0)), this._coatDarkeningTexture = ((0, OV.k)(this, KI), new RX("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, eX.set(this, (0, OV.k)(this, rI, void 0)), this._fuzzWeight = ((0, OV.k)(this, WI), new NX("fuzz_weight", 0, "vFuzzWeight", 1, 0)), sX.set(this, (0, OV.k)(this, dI, void 0)), this._fuzzWeightTexture = ((0, OV.k)(this, aI), new RX("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), YX.set(this, (0, OV.k)(this, iI, void 0)), this._fuzzColor = ((0, OV.k)(this, zI), new NX("fuzz_color", NV.d.White(), "vFuzzColor", 3, 0)), UX.set(this, (0, OV.k)(this, uI, void 0)), this._fuzzColorTexture = ((0, OV.k)(this, vI), new RX("fuzz_color", "fuzzColor", "FUZZ_COLOR")), CX.set(this, (0, OV.k)(this, DI, void 0)), this._fuzzRoughness = ((0, OV.k)(this, BI), new NX("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), OX.set(this, (0, OV.k)(this, QI, void 0)), this._fuzzRoughnessTexture = ((0, OV.k)(this, oI), new RX("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), FX.set(this, (0, OV.k)(this, hI, void 0)), this._geometryThinWalled = ((0, OV.k)(this, qI), new NX("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), KX.set(this, (0, OV.k)(this, GI, void 0)), this._geometryNormalTexture = ((0, OV.k)(this, JI), new RX("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), rX.set(this, (0, OV.k)(this, NI, void 0)), this._geometryTangent = ((0, OV.k)(this, RI), new NX("geometry_tangent", new BV.n(1, 0), "vSpecularAnisotropy", 3, 0)), WX.set(this, (0, OV.k)(this, MI, void 0)), this._geometryTangentTexture = ((0, OV.k)(this, AI), new RX("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), dX.set(this, (0, OV.k)(this, yI, void 0)), this._geometryCoatNormalTexture = ((0, OV.k)(this, xI), new RX("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), aX.set(this, (0, OV.k)(this, HI, void 0)), this._geometryCoatTangent = ((0, OV.k)(this, mI), new NX("geometry_coat_tangent", new BV.n(1, 0), "vGeometryCoatTangent", 2, 0)), iX.set(this, (0, OV.k)(this, VS, void 0)), this._geometryCoatTangentTexture = ((0, OV.k)(this, XS), new RX("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), zX.set(this, (0, OV.k)(this, PS, void 0)), this._geometryOpacity = ((0, OV.k)(this, tS), new NX("geometry_opacity", 1, "vBaseColor", 4, 3)), uX.set(this, (0, OV.k)(this, pS, void 0)), this._geometryOpacityTexture = ((0, OV.k)(this, fS), new RX("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), vX.set(this, (0, OV.k)(this, IS, void 0)), this._geometryThickness = ((0, OV.k)(this, SS), new NX("geometry_thickness", 0, "vGeometryThickness", 1, 0)), DX.set(this, (0, OV.k)(this, gS, void 0)), this._geometryThicknessTexture = ((0, OV.k)(this, jS), new RX("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), BX.set(this, (0, OV.k)(this, ZS, void 0)), this._emissionLuminance = ((0, OV.k)(this, cS), new NX("emission_luminance", 1, "vLightingIntensity", 4, 1)), QX.set(this, (0, OV.k)(this, bS, void 0)), this._emissionColor = ((0, OV.k)(this, kS), new NX("emission_color", NV.d.Black(), "vEmissionColor", 3)), hX.set(this, (0, OV.k)(this, LS, void 0)), this._emissionColorTexture = ((0, OV.k)(this, TS), new RX("emission_color", "emissionColor", "EMISSION_COLOR")), GX.set(this, (0, OV.k)(this, wS, void 0)), this._thinFilmWeight = ((0, OV.k)(this, nS), new NX("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), MX.set(this, (0, OV.k)(this, eS, void 0)), this._thinFilmWeightTexture = ((0, OV.k)(this, sS), new RX("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), AX.set(this, (0, OV.k)(this, YS, void 0)), this._thinFilmThickness = ((0, OV.k)(this, US), new NX("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), HX.set(this, (0, OV.k)(this, CS, void 0)), this._thinFilmThicknessMin = ((0, OV.k)(this, lS), new NX("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), mX.set(this, (0, OV.k)(this, ES, void 0)), this._thinFilmThicknessTexture = ((0, OV.k)(this, OS), new RX("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), VP.set(this, (0, OV.k)(this, FS, void 0)), this._thinFilmIor = ((0, OV.k)(this, KS), new NX("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), XP.set(this, (0, OV.k)(this, rS, void 0)), this._ambientOcclusionTexture = ((0, OV.k)(this, WS), new RX("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = VV.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, PP.set(this, (0, OV.k)(this, dS, 1)), tP.set(this, ((0, OV.k)(this, aS), (0, OV.k)(this, iS, 1))), pP.set(this, ((0, OV.k)(this, zS), (0, OV.k)(this, uS, !1))), fP.set(this, ((0, OV.k)(this, vS), (0, OV.k)(this, DS, !1))), IP.set(this, ((0, OV.k)(this, BS), (0, OV.k)(this, QS, .4))), SP.set(this, ((0, OV.k)(this, oS), (0, OV.k)(this, hS, !1))), gP.set(this, ((0, OV.k)(this, qS), (0, OV.k)(this, GS, !1))), jP.set(this, ((0, OV.k)(this, JS), (0, OV.k)(this, NS, !1))), ZP.set(this, ((0, OV.k)(this, RS), (0, OV.k)(this, MS, !1))), cP.set(this, ((0, OV.k)(this, AS), (0, OV.k)(this, yS, !1))), bP.set(this, ((0, OV.k)(this, xS), (0, OV.k)(this, HS, .05))), kP.set(this, ((0, OV.k)(this, mS), (0, OV.k)(this, Vg, !1))), LP.set(this, ((0, OV.k)(this, Xg), (0, OV.k)(this, Pg, !1))), TP.set(this, ((0, OV.k)(this, tg), (0, OV.k)(this, pg, 4))), wP.set(this, ((0, OV.k)(this, fg), (0, OV.k)(this, Ig, !1))), nP.set(this, ((0, OV.k)(this, Sg), (0, OV.k)(this, gg, !1))), eP.set(this, ((0, OV.k)(this, jg), (0, OV.k)(this, Zg, !1))), sP.set(this, ((0, OV.k)(this, cg), (0, OV.k)(this, bg, !1))), YP.set(this, ((0, OV.k)(this, kg), (0, OV.k)(this, Lg, !1))), UP.set(this, ((0, OV.k)(this, Tg), (0, OV.k)(this, wg, null))), CP.set(this, ((0, OV.k)(this, ng), (0, OV.k)(this, eg, !1))), lP.set(this, ((0, OV.k)(this, sg), (0, OV.k)(this, Yg, !1))), EP.set(this, ((0, OV.k)(this, Ug), (0, OV.k)(this, Cg, !0))), OP.set(this, ((0, OV.k)(this, lg), (0, OV.k)(this, Eg, !0))), FP.set(this, ((0, OV.k)(this, Og), (0, OV.k)(this, Fg, !1))), KP.set(this, ((0, OV.k)(this, Kg), (0, OV.k)(this, rg, !1))), this._lightingInfos = ((0, OV.k)(this, Wg), new BV.r(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = fV.e.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new rV.f(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, rP.set(this, (0, OV.k)(this, dg, 0)), this.debugLimit = ((0, OV.k)(this, ag), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = fV.e.MATERIAL_OPAQUE, this.xJ() && !this.xJ()?.QL().isWebGPU && this.xJ().QL().LT < 2 && KV.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), VV._noiseTextures[this.xJ().uniqueId] || (VV._noiseTextures[this.xJ().uniqueId] = new WV.g(EX.i.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.xJ(), !1, !0, 1), this.xJ().HJ.addOnce((() => {
              VV._noiseTextures[this.xJ().uniqueId]?.dispose(), delete VV._noiseTextures[this.xJ().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), yV.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), yV.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = vV(this.xJ()), this._environmentFuzzBRDFTexture = uV(this.xJ()), this.prePassConfiguration = new JV.e, this._propertyList = {};
            for (const VV of Object.getOwnPropertyNames(this)) {
              const XV = this[VV];
              XV instanceof NX && (this._propertyList[VV] = XV)
            }
            Object.keys(this._propertyList).forEach((VV => {
              const XV = this._propertyList[VV];
              let PV = this._uniformsList[XV.targetUniformName];
              PV ? PV.numComponents !== XV.targetUniformComponentNum ? KV.d.Error(`Uniform ${XV.targetUniformName} already exists of size ${PV.numComponents}, but trying to set it to ${XV.targetUniformComponentNum}.`) : PV.requiredDefine !== XV.requiredDefine && (PV.requiredDefine = void 0) : (PV = new JX(XV.targetUniformName, XV.targetUniformComponentNum), PV.requiredDefine = XV.requiredDefine, this._uniformsList[XV.targetUniformName] = PV), "" === PV.firstLinkedKey && (PV.firstLinkedKey = XV.name), PV.linkedProperties[XV.name] = XV
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const VV of Object.getOwnPropertyNames(this)) {
              const XV = this[VV];
              XV instanceof RX && (this._samplersList[VV] = XV)
            }
            for (const VV in this._samplersList) {
              const XV = this._samplersList[VV].textureDefine;
              this._samplerDefines[XV] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[XV + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[XV + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(yV.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(yV.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(VV) {
            this._transparencyMode !== VV && (this._transparencyMode = VV, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== fV.e.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(VV) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(VV)
          }
          clone(XV) {
            let PV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const pV = lX.b.Clone((() => new VV(XV, this.xJ())), this, {
              cloneTexturesOnlyOnce: PV
            });
            return pV.id = XV, pV.name = XV, this.stencil.copyTo(pV.stencil), this._clonePlugins(pV, tV), pV
          }
          serialize() {
            const VV = super.serialize();
            return VV.customType = "BABYLON.OpenPBRMaterial", VV
          }
          static Parse(XV, PV, tV) {
            const pV = lX.b.Parse((() => new VV(XV.name, PV)), XV, PV, tV);
            return XV.stencil && pV.stencil.parse(XV.stencil, PV, tV), fV.e._ParsePlugins(XV, pV, PV, tV), pV
          }
          forceCompilation(VV, XV, PV) {
            const tV = {
              clipPlane: !1,
              useInstances: !1,
              ...PV
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const PV = new yX({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                pV = this._prepareEffect(VV, VV, PV, void 0, void 0, tV.useInstances, tV.clipPlane);
              this._onEffectCreatedObservable && (qX.effect = pV, qX.subMesh = null, this._onEffectCreatedObservable.notifyObservers(qX)), pV.isReady() ? XV && XV(this) : pV.onCompileObservable.add((() => {
                XV && XV(this)
              }))
            })()
          }
          isReadyForSubMesh(XV, PV, tV) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const pV = PV._drawWrapper;
            if (pV.effect && this.isFrozen && pV._wasPreviouslyReady && pV._wasPreviouslyUsingInstances === tV) return !0;
            PV.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), PV.materialDefines = new yX({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const fV = PV.materialDefines;
            if (this._isReadyForSubMesh(PV)) return !0;
            const IV = this.xJ(),
              SV = IV.QL();
            if (fV._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, IV.texturesEnabled)) {
              for (const VV in this._samplersList) {
                const XV = this._samplersList[VV];
                if (XV.value && !XV.value.isReadyOrNotBlocking()) return !1
              }
              const XV = this._getRadianceTexture();
              if (XV && yV.b.ReflectionTextureEnabled) {
                if (!XV.isReadyOrNotBlocking()) return !1;
                if (XV.irradianceTexture) {
                  if (!XV.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!XV.sphericalPolynomial && XV.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && yV.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && yV.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && yV.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (VV._noiseTextures[IV.uniqueId] && !VV._noiseTextures[IV.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = fV, this._eventInfo.subMesh = PV, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (fV._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (fV.AREALIGHTUSED)
              for (let VV = 0; VV < XV.lightSources.length; VV++)
                if (!XV.lightSources[VV]._isReady()) return !1;
            if (SV.getCaps().standardDerivatives || XV.isVerticesDataPresent(QV.k.NormalKind) || (XV.createNormals(!0), KV.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + XV.name)), !(0, HV.b)(IV, XV, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const gV = PV.effect,
              jV = fV._areLightsDisposed,
              ZV = this._prepareEffect(XV, PV.getRenderingMesh(), fV, this.onCompiled, this.onError, tV, null);
            let cV = !1;
            if (ZV)
              if (this._onEffectCreatedObservable && (qX.effect = ZV, qX.subMesh = PV, this._onEffectCreatedObservable.notifyObservers(qX)), this.allowShaderHotSwapping && gV && !ZV.isReady()) {
                if (fV.markAsUnprocessed(), cV = this.isFrozen, jV) return fV._areLightsDisposed = !0, !1
              } else IV.resetCachedMaterial(), PV.setEffect(ZV, fV, this._materialContext);
            return !(!PV.effect || !PV.effect.isReady()) && (fV._renderId = IV.getRenderId(), pV._wasPreviouslyReady = !cV, pV._wasPreviouslyUsingInstances = !!tV, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const VV = this._uniformBuffer;
            VV.addUniform("vTangentSpaceParams", 2), VV.addUniform("vLightingIntensity", 4), VV.addUniform("pointSize", 1), VV.addUniform("vDebugMode", 2), VV.addUniform("renderTargetSize", 2), VV.addUniform("cameraInfo", 4), VV.addUniform("vTextureRepetitionHexTilingParams", 4), VV.addUniform("backgroundRefractionMatrix", 16), VV.addUniform("vBackgroundRefractionInfos", 3), (0, HV.jb)(VV, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((XV => {
              VV.addUniform(XV.name, XV.numComponents)
            })), Object.values(this._samplersList).forEach((XV => {
              VV.addUniform(XV.samplerInfoName, 2), VV.addUniform(XV.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(VV, XV, PV, tV) {
            if (0 === this.geometryThickness) VV.updateFloat("vGeometryThickness", 0);
            else {
              tV.getRenderingMesh().getWorldMatrix().decompose(BV.l.hL[0]);
              const XV = Math.max(Math.abs(BV.l.hL[0].x), Math.abs(BV.l.hL[0].y), Math.abs(BV.l.hL[0].z));
              VV.updateFloat("vGeometryThickness", this.geometryThickness * XV)
            }
          }
          bindForSubMesh(XV, PV, tV) {
            const pV = this.xJ(),
              fV = tV.materialDefines;
            if (!fV) return;
            const IV = tV.effect;
            if (!IV) return;
            this._activeEffect = IV, PV.getMeshUniformBuffer().bindToEffect(IV, "Mesh"), PV.transferToEffect(XV);
            const SV = pV.QL();
            this._uniformBuffer.bindToEffect(IV, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, pV, PV, XV, this.isFrozen), kX.b.Bind(SV.currentRenderPassId, this._activeEffect, PV, XV, this);
            const gV = pV.activeCamera;
            gV ? this._uniformBuffer.updateFloat4("cameraInfo", gV.minZ, gV.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const jV = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", jV[0], jV[1], jV[2], jV[3]), this._eventInfo.subMesh = tV, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), fV.OBJECTSPACE_NORMALMAP && (XV.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const ZV = this._mustRebind(pV, IV, tV, PV.visibility),
              cV = SV._features.needToAlwaysBindUniformBuffers;
            (0, HV.e)(PV, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, cX.c)(this._activeEffect, this._vertexPullingMetadata);
            const bV = this._uniformBuffer;
            if (ZV) {
              this.bindViewProjection(IV);
              const XV = this._getRadianceTexture();
              if (!bV.useUbo || !this.isFrozen || !bV.isSync || tV._drawWrapper._forceRebindOnNextCall) {
                if (pV.texturesEnabled) {
                  for (const VV in this._samplersList) {
                    const XV = this._samplersList[VV];
                    XV.value && (bV.updateFloat2(XV.samplerInfoName, XV.value.coordinatesIndex, XV.value.level), (0, HV.x)(XV.value, bV, XV.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (pV._mirroredCameraPosition ? bV.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : bV.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, HV.j)(pV, fV, bV, NV.d.White(), XV, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && bV.updateFloat("pointSize", this.pointSize);
                const VV = this._uniformsArray;
                for (let XV = 0, PV = VV.length; XV < PV; XV++) {
                  const PV = VV[XV];
                  (void 0 === PV.requiredDefine || fV[PV.requiredDefine]) && (4 === PV.numComponents ? (PV.populateVectorFromLinkedProperties(BV.l.Vector4[0]), bV.updateVector4(PV.name, BV.l.Vector4[0])) : 3 === PV.numComponents ? (PV.populateVectorFromLinkedProperties(BV.l.hL[0]), bV.updateVector3(PV.name, BV.l.hL[0])) : 2 === PV.numComponents ? (PV.populateVectorFromLinkedProperties(BV.l.Vector2[0]), bV.updateFloat2(PV.name, BV.l.Vector2[0].x, BV.l.Vector2[0].y)) : 1 === PV.numComponents && bV.updateFloat(PV.name, PV.linkedProperties[PV.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * pV.environmentIntensity, this._lightingInfos.w = 1, bV.updateVector4("vLightingIntensity", this._lightingInfos), bV.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (pV.texturesEnabled) {
                for (const VV in this._samplersList) {
                  const XV = this._samplersList[VV];
                  XV.value && bV.setTexture(XV.samplerName, XV.value)
                }
                if ((0, HV.m)(pV, fV, bV, XV, this.realTimeFiltering), fV.ENVIRONMENTBRDF && bV.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), fV.FUZZENVIRONMENTBRDF && bV.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), fV.REFRACTED_BACKGROUND && (bV.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), bV.JXV("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), BV.l.hL[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), bV.updateVector3("vBackgroundRefractionInfos", BV.l.hL[1])), (fV.ANISOTROPIC || fV.FUZZ || fV.REFRACTED_BACKGROUND || fV.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && bV.setTexture("blueNoiseSampler", VV._noiseTextures[this.xJ().uniqueId]), fV.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const VV = this.sssIrradianceTexture.getSize().width,
                    XV = this.sssIrradianceTexture.getSize().height;
                  bV.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), bV.setTexture("sceneDepthSampler", this.sssDepthTexture), bV.updateFloat2("renderTargetSize", VV, XV)
                }
              }
              this.xJ().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(PV) && this.xJ().depthPeelingRenderer.bind(IV), this._eventInfo.subMesh = tV, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, ZX.i)(this._activeEffect, this, pV), this.bindEyePosition(IV)
            } else cV && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, pV, pV.QL(), tV), !ZV && this.isFrozen && !cV || !pV.lightsEnabled || this._disableLighting || (0, HV.n)(pV, PV, this._activeEffect, fV, this._maxSimultaneousLights), !ZV && this.isFrozen || (this.bindView(IV), (0, HV.h)(pV, PV, this._activeEffect, !0), fV.NUM_MORPH_INFLUENCERS && (0, HV.r)(PV, this._activeEffect), fV.BAKED_VERTEX_ANIMATION_TEXTURE && PV.bakedVertexAnimationManager?.bind(IV, fV.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, HV.o)(fV, this._activeEffect, pV)), this._afterBind(PV, this._activeEffect, tV), bV.update()
          }
          getAnimatables() {
            const VV = super.getAnimatables();
            for (const XV in this._samplersList) {
              const PV = this._samplersList[XV];
              PV.value && PV.value.animations && PV.value.animations.length > 0 && VV.push(PV.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && VV.push(this._radianceTexture), VV
          }
          getActiveTextures() {
            const VV = super.getActiveTextures();
            for (const XV in this._samplersList) {
              const PV = this._samplersList[XV];
              PV.value && VV.push(PV.value)
            }
            return this._radianceTexture && VV.push(this._radianceTexture), VV
          }
          hasTexture(VV) {
            if (super.hasTexture(VV)) return !0;
            for (const XV in this._samplersList) {
              if (this._samplersList[XV].value === VV) return !0
            }
            return this._radianceTexture === VV
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(VV, XV) {
            if (this._breakShaderLoadedCheck = !0, XV) {
              this._environmentBRDFTexture && this.xJ().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.xJ().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const VV in this._samplersList) {
                const XV = this._samplersList[VV];
                XV.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(VV, XV)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.xJ().environmentTexture
          }
          _prepareEffect(XV, PV, tV) {
            let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(XV, PV, tV, IV, SV), !tV.isDirty) return null;
            tV.markAsProcessed();
            const gV = this.xJ().QL(),
              jV = new xV.c;
            let ZV = 0;
            tV.USESPHERICALINVERTEX && jV.addFallback(ZV++, "USESPHERICALINVERTEX"), tV.FOG && jV.addFallback(ZV, "FOG"), tV.SPECULARAA && jV.addFallback(ZV, "SPECULARAA"), tV.POINTSIZE && jV.addFallback(ZV, "POINTSIZE"), tV.LOGARITHMICDEPTH && jV.addFallback(ZV, "LOGARITHMICDEPTH"), tV.PARALLAX && jV.addFallback(ZV, "PARALLAX"), tV.PARALLAX_RHS && jV.addFallback(ZV, "PARALLAX_RHS"), tV.PARALLAXOCCLUSION && jV.addFallback(ZV++, "PARALLAXOCCLUSION"), tV.ENVIRONMENTBRDF && jV.addFallback(ZV++, "ENVIRONMENTBRDF"), tV.TANGENT && jV.addFallback(ZV++, "TANGENT"), ZV = (0, HV.z)(tV, jV, this._maxSimultaneousLights, ZV), tV.SPECULARTERM && jV.addFallback(ZV++, "SPECULARTERM"), tV.USESPHERICALFROMREFLECTIONMAP && jV.addFallback(ZV++, "USESPHERICALFROMREFLECTIONMAP"), tV.USEIRRADIANCEMAP && jV.addFallback(ZV++, "USEIRRADIANCEMAP"), tV.NORMAL && jV.addFallback(ZV++, "NORMAL"), tV.VERTEXCOLOR && jV.addFallback(ZV++, "VERTEXCOLOR"), tV.MORPHTARGETS && jV.addFallback(ZV++, "MORPHTARGETS"), tV.MULTIVIEW && jV.addFallback(0, "MULTIVIEW");
            const cV = [QV.k.PositionKind];
            tV.NORMAL && cV.push(QV.k.NormalKind), tV.TANGENT && cV.push(QV.k.TangentKind);
            for (let VV = 1; VV <= 6; ++VV) tV["UV" + VV] && cV.push(`uv${1===VV?"":VV}`);
            tV.VERTEXCOLOR && cV.push(QV.k.ColorKind), (0, HV.E)(cV, XV, tV, jV), (0, HV.G)(cV, tV), (0, HV.H)(cV, XV, tV), (0, HV.B)(cV, XV, tV);
            let bV = "openpbr";
            const kV = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const VV in this._uniformsList) kV.push(VV);
            const LV = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            tV.FUZZENVIRONMENTBRDF && LV.push("environmentFuzzBrdfSampler"), tV.REFRACTED_BACKGROUND && LV.push("backgroundRefractionSampler"), (tV.ANISOTROPIC || tV.FUZZ || tV.REFRACTED_BACKGROUND || tV.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && LV.push("blueNoiseSampler"), tV.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (LV.push("sceneIrradianceSampler"), LV.push("sceneDepthSampler"));
            for (const VV in this._samplersList) {
              const XV = this._samplersList[VV];
              LV.push(XV.samplerName), kV.push(XV.samplerInfoName), kV.push(XV.samplerMatrixName)
            }(0, HV.lb)(kV, LV, !0);
            const TV = ["Material", "Scene", "Mesh"],
              wV = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: tV.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = jV, this._eventInfo.fallbackRank = ZV, this._eventInfo.defines = tV, this._eventInfo.uniforms = kV, this._eventInfo.attributes = cV, this._eventInfo.samplers = LV, this._eventInfo.uniformBuffersNames = TV, this._eventInfo.customCode = void 0, this._eventInfo.mesh = XV, this._eventInfo.indexParameters = wV, this._callbackPluginEventGeneric(128, this._eventInfo), kX.b.AddUniformsAndSamplers(kV, LV), JV.e.AddUniforms(kV), JV.e.AddSamplers(LV), (0, ZX.e)(kV), this._useVertexPulling) {
              const VV = PV?.geometry;
              VV && (this._vertexPullingMetadata = (0, cX.e)(VV), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((VV, XV) => {
                kV.push(`vp_${XV}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            MV.d && (MV.d.PrepareUniforms(kV, tV), MV.d.PrepareSamplers(LV, tV)), (0, HV.mb)({
              uniformsNames: kV,
              uniformBuffersNames: TV,
              samplers: LV,
              defines: tV,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const nV = {};
            this.customShaderNameResolve && (bV = this.customShaderNameResolve(bV, kV, TV, LV, tV, cV, nV));
            const eV = tV.toString(),
              sV = gV.createEffect(bV, {
                attributes: cV,
                uniformsNames: kV,
                uniformBuffersNames: TV,
                samplers: LV,
                defines: eV,
                fallbacks: jV,
                onCompiled: pV,
                onError: fV,
                indexParameters: wV,
                processFinalCode: nV.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: tV.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: VV._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, gV);
            return this._eventInfo.customCode = void 0, sV
          }
          _prepareDefines(XV, PV, tV) {
            let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              IV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const SV = PV.hasThinInstances,
              gV = this.xJ(),
              jV = gV.QL();
            (0, HV.V)(gV, XV, tV, !0, this._maxSimultaneousLights, this._disableLighting), tV._needNormals = !0, (0, HV.db)(gV, tV);
            const ZV = this.needAlphaBlendingForMesh(XV) && this.xJ().useOrderIndependentTransparency;
            if ((0, HV.hb)(gV, tV, this.canRenderToMRT && !ZV), (0, HV.fb)(gV, tV, ZV), kX.b.PrepareDefines(jV.currentRenderPassId, XV, tV), tV._areTexturesDirty) {
              tV._needUVs = !1;
              for (let VV = 1; VV <= 6; ++VV) tV["MAINUV" + VV] = !1;
              if (gV.texturesEnabled) {
                for (const PV in this._samplersList) {
                  const VV = this._samplersList[PV];
                  VV.value ? ((0, HV.Z)(VV.value, tV, VV.textureDefine), tV[VV.textureDefine + "_GAMMA"] = VV.value.gammaSpace) : tV[VV.textureDefine] = !1
                }
                const VV = this._getRadianceTexture(),
                  XV = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || jV.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, HV.U)(gV, VV, tV, this.realTimeFiltering, this.realTimeFilteringQuality, !XV), this._baseMetalnessTexture && (tV.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), tV.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, tV.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, tV.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, tV.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, tV.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, tV.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, tV.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, tV.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, tV.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, tV.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, tV.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && yV.b.DiffuseTextureEnabled ? (tV.PARALLAX = !0, tV.PARALLAX_RHS = gV.useRightHandedSystem, tV.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : tV.PARALLAX = !1, tV.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (tV.PARALLAX = !1, tV.PARALLAX_RHS = !1, tV.PARALLAXOCCLUSION = !1, tV.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && yV.b.ReflectionTextureEnabled ? (tV.ENVIRONMENTBRDF = !0, tV.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (tV.ENVIRONMENTBRDF = !1, tV.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? tV.FUZZENVIRONMENTBRDF = !0 : tV.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  tV.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && yV.b.RefractionTextureEnabled, tV.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, tV.REFRACTED_LIGHTS = !0;
                  const VV = this._getRadianceTexture();
                  VV ? (tV.REFRACTED_ENVIRONMENT = yV.b.RefractionTextureEnabled, tV.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.xJ().useRightHandedSystem ? !VV.invertZ : VV.invertZ, tV.REFRACTED_ENVIRONMENT_LOCAL_CUBE = VV.isCube && VV.boundingBoxSize) : tV.REFRACTED_ENVIRONMENT = !1
                } else tV.REFRACTED_BACKGROUND = !1, tV.REFRACTED_LIGHTS = !1, tV.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? tV.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : tV.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === fV.e.LIGHTFALLOFF_STANDARD ? (tV.USEPHYSICALLIGHTFALLOFF = !1, tV.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === fV.e.LIGHTFALLOFF_GLTF ? (tV.USEPHYSICALLIGHTFALLOFF = !1, tV.USEGLTFLIGHTFALLOFF = !0) : (tV.USEPHYSICALLIGHTFALLOFF = !0, tV.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? tV.TWOSIDEDLIGHTING = !0 : tV.TWOSIDEDLIGHTING = !1, tV.MIRRORED = !!gV._mirroredCameraPosition, tV.SPECULARAA = jV.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(tV._areTexturesDirty || tV._areMiscDirty) && (tV.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tV.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tV.ALPHABLEND = this.needAlphaBlendingForMesh(XV)), tV._areTexturesDirty && (tV.TEXTURE_REPETITION_MODE = jV.version > 1 || jV.isWebGPU ? this.textureRepetitionMode : 0), tV._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(tV), tV.FORCENORMALFORWARD = this._forceNormalForward, tV.RADIANCEOCCLUSION = this._useRadianceOcclusion, tV.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && VV._noiseTextures[gV.uniqueId] && yV.b.ReflectionTextureEnabled ? (tV.ANISOTROPIC = !0, XV.isVerticesDataPresent(QV.k.TangentKind) || (tV._needUVs = !0, tV.MAINUV1 = !0), this._useGltfStyleAnisotropy && (tV.USE_GLTF_STYLE_ANISOTROPY = !0), tV.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, tV.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (tV.ANISOTROPIC = !1, tV.USE_GLTF_STYLE_ANISOTROPY = !1, tV.ANISOTROPIC_BASE = !1, tV.ANISOTROPIC_COAT = !1), tV.THIN_FILM = this.thinFilmWeight > 0, tV.IRIDESCENCE = this.thinFilmWeight > 0, tV.DISPERSION = this.transmissionDispersionScale > 0, tV.SCATTERING = this.hasScattering;
            if (tV.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, tV.TRANSMISSION_SLAB = this.transmissionWeight > 0, tV.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, tV.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !tV.PREPASS && (tV.SUBSURFACE_SLAB || tV.TRANSMISSION_SLAB_VOLUME)) {
              let VV = !1;
              if (!this.sssIrradianceTexture && gV.geometryBufferRenderer) {
                const XV = gV.geometryBufferRenderer.getTextureIndex(oX.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = gV.geometryBufferRenderer.getGBuffer().textures[XV], VV = !0
              }
              if (!this.sssDepthTexture && gV.geometryBufferRenderer) {
                const XV = gV.geometryBufferRenderer.getTextureIndex(oX.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = gV.geometryBufferRenderer.getGBuffer().textures[XV], VV = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (tV.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, VV && (tV.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            tV.FUZZ = this.fuzzWeight > 0 && yV.b.ReflectionTextureEnabled, tV.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, tV.FUZZ ? (XV.isVerticesDataPresent(QV.k.TangentKind) || (tV._needUVs = !0, tV.MAINUV1 = !0), this._environmentFuzzBRDFTexture = uV(this.xJ()), tV.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, tV.FUZZENVIRONMENTBRDF = !1, tV.FUZZ_IBL_SAMPLES = 0), tV._areMiscDirty && ((0, HV.$)(XV, gV, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(XV), tV, this._applyDecalMapAfterDetailMap, this._useVertexPulling, PV, this._isVertexOutputInvariant), tV.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !XV.isVerticesDataPresent(QV.k.NormalKind), tV.DEBUGMODE = this._debugMode), (0, HV.S)(gV, jV, this, tV, !!pV, IV, SV), this._eventInfo.defines = tV, this._eventInfo.mesh = XV, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, HV.P)(XV, tV, !0, !0, !0, this._transparencyMode !== fV.e.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, XV = new WeakMap, tV = new WeakMap, pV = new WeakMap, IV = new WeakMap, SV = new WeakMap, gV = new WeakMap, jV = new WeakMap, ZV = new WeakMap, cV = new WeakMap, bV = new WeakMap, kV = new WeakMap, LV = new WeakMap, TV = new WeakMap, wV = new WeakMap, nV = new WeakMap, eV = new WeakMap, sV = new WeakMap, YV = new WeakMap, UV = new WeakMap, CV = new WeakMap, lV = new WeakMap, EV = new WeakMap, dV = new WeakMap, aV = new WeakMap, iV = new WeakMap, zV = new WeakMap, DV = new WeakMap, oV = new WeakMap, hV = new WeakMap, qV = new WeakMap, GV = new WeakMap, RV = new WeakMap, AV = new WeakMap, mV = new WeakMap, VX = new WeakMap, XX = new WeakMap, PX = new WeakMap, tX = new WeakMap, pX = new WeakMap, fX = new WeakMap, IX = new WeakMap, SX = new WeakMap, gX = new WeakMap, jX = new WeakMap, LX = new WeakMap, TX = new WeakMap, wX = new WeakMap, nX = new WeakMap, eX = new WeakMap, sX = new WeakMap, YX = new WeakMap, UX = new WeakMap, CX = new WeakMap, OX = new WeakMap, FX = new WeakMap, KX = new WeakMap, rX = new WeakMap, WX = new WeakMap, dX = new WeakMap, aX = new WeakMap, iX = new WeakMap, zX = new WeakMap, uX = new WeakMap, vX = new WeakMap, DX = new WeakMap, BX = new WeakMap, QX = new WeakMap, hX = new WeakMap, GX = new WeakMap, MX = new WeakMap, AX = new WeakMap, HX = new WeakMap, mX = new WeakMap, VP = new WeakMap, XP = new WeakMap, PP = new WeakMap, tP = new WeakMap, pP = new WeakMap, fP = new WeakMap, IP = new WeakMap, SP = new WeakMap, gP = new WeakMap, jP = new WeakMap, ZP = new WeakMap, cP = new WeakMap, bP = new WeakMap, kP = new WeakMap, LP = new WeakMap, TP = new WeakMap, wP = new WeakMap, nP = new WeakMap, eP = new WeakMap, sP = new WeakMap, YP = new WeakMap, UP = new WeakMap, CP = new WeakMap, lP = new WeakMap, EP = new WeakMap, OP = new WeakMap, FP = new WeakMap, KP = new WeakMap, rP = new WeakMap, (() => {
          const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(ap[Symbol.metadata] ?? null) : void 0;
          WP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], dP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], aP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], iP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], zP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], uP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], vP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], DP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], BP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], QP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], oP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], hP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], qP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], GP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], JP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], NP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], RP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], MP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], AP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], yP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], xP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], HP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], mP = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Vt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Xt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], tt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], pt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], ft = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], It = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], St = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], jt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Zt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], bt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], kt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], wt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], et = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], st = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Yt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Ct = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Et = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Ot = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Ft = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], dt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], it = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], ut = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], vt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Dt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Bt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Qt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], ht = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Gt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Nt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], At = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], xt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Ht = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], mt = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, FV.d)("_markAllSubMeshesAsTexturesDirty")], Xp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Pp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], tp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], pp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], fp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ip = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Sp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], gp = [(0, FV.K)()], jp = [(0, FV.K)()], Zp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], cp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], bp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], kp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Lp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsLightsDirty")], Tp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], wp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsLightsDirty")], np = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], ep = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], sp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Yp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Up = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Cp = [(0, FV.g)("_markAllSubMeshesAsTexturesDirty")], lp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Ep = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Op = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Fp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], Kp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], rp = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], Wp = [(0, FV.g)("_markAllSubMeshesAsMiscDirty")], dp = [(0, FV.K)()], (0, OV.j)(VV, null, WP, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseWeight" in VV,
              get: VV => VV.baseWeight,
              set: (VV, XV) => {
                VV.baseWeight = XV
              }
            },
            metadata: XV
          }, zp, vp), (0, OV.j)(VV, null, dP, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseWeightTexture" in VV,
              get: VV => VV.baseWeightTexture,
              set: (VV, XV) => {
                VV.baseWeightTexture = XV
              }
            },
            metadata: XV
          }, Dp, Bp), (0, OV.j)(VV, null, aP, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseColor" in VV,
              get: VV => VV.baseColor,
              set: (VV, XV) => {
                VV.baseColor = XV
              }
            },
            metadata: XV
          }, Qp, op), (0, OV.j)(VV, null, iP, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseColorTexture" in VV,
              get: VV => VV.baseColorTexture,
              set: (VV, XV) => {
                VV.baseColorTexture = XV
              }
            },
            metadata: XV
          }, hp, qp), (0, OV.j)(VV, null, zP, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseDiffuseRoughness" in VV,
              get: VV => VV.baseDiffuseRoughness,
              set: (VV, XV) => {
                VV.baseDiffuseRoughness = XV
              }
            },
            metadata: XV
          }, Gp, Jp), (0, OV.j)(VV, null, uP, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseDiffuseRoughnessTexture" in VV,
              get: VV => VV.baseDiffuseRoughnessTexture,
              set: (VV, XV) => {
                VV.baseDiffuseRoughnessTexture = XV
              }
            },
            metadata: XV
          }, Np, Rp), (0, OV.j)(VV, null, vP, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseMetalness" in VV,
              get: VV => VV.baseMetalness,
              set: (VV, XV) => {
                VV.baseMetalness = XV
              }
            },
            metadata: XV
          }, Mp, Ap), (0, OV.j)(VV, null, DP, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "baseMetalnessTexture" in VV,
              get: VV => VV.baseMetalnessTexture,
              set: (VV, XV) => {
                VV.baseMetalnessTexture = XV
              }
            },
            metadata: XV
          }, yp, xp), (0, OV.j)(VV, null, BP, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularWeight" in VV,
              get: VV => VV.specularWeight,
              set: (VV, XV) => {
                VV.specularWeight = XV
              }
            },
            metadata: XV
          }, Hp, mp), (0, OV.j)(VV, null, QP, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularWeightTexture" in VV,
              get: VV => VV.specularWeightTexture,
              set: (VV, XV) => {
                VV.specularWeightTexture = XV
              }
            },
            metadata: XV
          }, Vf, Xf), (0, OV.j)(VV, null, oP, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularColor" in VV,
              get: VV => VV.specularColor,
              set: (VV, XV) => {
                VV.specularColor = XV
              }
            },
            metadata: XV
          }, Pf, tf), (0, OV.j)(VV, null, hP, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularColorTexture" in VV,
              get: VV => VV.specularColorTexture,
              set: (VV, XV) => {
                VV.specularColorTexture = XV
              }
            },
            metadata: XV
          }, pf, ff), (0, OV.j)(VV, null, qP, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularRoughness" in VV,
              get: VV => VV.specularRoughness,
              set: (VV, XV) => {
                VV.specularRoughness = XV
              }
            },
            metadata: XV
          }, If, Sf), (0, OV.j)(VV, null, GP, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularRoughnessTexture" in VV,
              get: VV => VV.specularRoughnessTexture,
              set: (VV, XV) => {
                VV.specularRoughnessTexture = XV
              }
            },
            metadata: XV
          }, gf, jf), (0, OV.j)(VV, null, JP, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularRoughnessAnisotropy" in VV,
              get: VV => VV.specularRoughnessAnisotropy,
              set: (VV, XV) => {
                VV.specularRoughnessAnisotropy = XV
              }
            },
            metadata: XV
          }, Zf, bf), (0, OV.j)(VV, null, NP, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularRoughnessAnisotropyTexture" in VV,
              get: VV => VV.specularRoughnessAnisotropyTexture,
              set: (VV, XV) => {
                VV.specularRoughnessAnisotropyTexture = XV
              }
            },
            metadata: XV
          }, kf, Lf), (0, OV.j)(VV, null, RP, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: VV => "specularIor" in VV,
              get: VV => VV.specularIor,
              set: (VV, XV) => {
                VV.specularIor = XV
              }
            },
            metadata: XV
          }, Tf, wf), (0, OV.j)(VV, null, MP, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionWeight" in VV,
              get: VV => VV.transmissionWeight,
              set: (VV, XV) => {
                VV.transmissionWeight = XV
              }
            },
            metadata: XV
          }, nf, ef), (0, OV.j)(VV, null, AP, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionWeightTexture" in VV,
              get: VV => VV.transmissionWeightTexture,
              set: (VV, XV) => {
                VV.transmissionWeightTexture = XV
              }
            },
            metadata: XV
          }, sf, Yf), (0, OV.j)(VV, null, yP, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionColor" in VV,
              get: VV => VV.transmissionColor,
              set: (VV, XV) => {
                VV.transmissionColor = XV
              }
            },
            metadata: XV
          }, Uf, Cf), (0, OV.j)(VV, null, xP, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionColorTexture" in VV,
              get: VV => VV.transmissionColorTexture,
              set: (VV, XV) => {
                VV.transmissionColorTexture = XV
              }
            },
            metadata: XV
          }, lf, Ef), (0, OV.j)(VV, null, HP, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionDepth" in VV,
              get: VV => VV.transmissionDepth,
              set: (VV, XV) => {
                VV.transmissionDepth = XV
              }
            },
            metadata: XV
          }, Of, Ff), (0, OV.j)(VV, null, mP, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionDepthTexture" in VV,
              get: VV => VV.transmissionDepthTexture,
              set: (VV, XV) => {
                VV.transmissionDepthTexture = XV
              }
            },
            metadata: XV
          }, Kf, rf), (0, OV.j)(VV, null, Vt, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionScatter" in VV,
              get: VV => VV.transmissionScatter,
              set: (VV, XV) => {
                VV.transmissionScatter = XV
              }
            },
            metadata: XV
          }, Wf, df), (0, OV.j)(VV, null, Xt, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionScatterTexture" in VV,
              get: VV => VV.transmissionScatterTexture,
              set: (VV, XV) => {
                VV.transmissionScatterTexture = XV
              }
            },
            metadata: XV
          }, af, zf), (0, OV.j)(VV, null, Pt, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionScatterAnisotropy" in VV,
              get: VV => VV.transmissionScatterAnisotropy,
              set: (VV, XV) => {
                VV.transmissionScatterAnisotropy = XV
              }
            },
            metadata: XV
          }, uf, vf), (0, OV.j)(VV, null, tt, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionDispersionScale" in VV,
              get: VV => VV.transmissionDispersionScale,
              set: (VV, XV) => {
                VV.transmissionDispersionScale = XV
              }
            },
            metadata: XV
          }, Df, Bf), (0, OV.j)(VV, null, pt, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionDispersionScaleTexture" in VV,
              get: VV => VV.transmissionDispersionScaleTexture,
              set: (VV, XV) => {
                VV.transmissionDispersionScaleTexture = XV
              }
            },
            metadata: XV
          }, Qf, of), (0, OV.j)(VV, null, ft, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: VV => "transmissionDispersionAbbeNumber" in VV,
              get: VV => VV.transmissionDispersionAbbeNumber,
              set: (VV, XV) => {
                VV.transmissionDispersionAbbeNumber = XV
              }
            },
            metadata: XV
          }, hf, qf), (0, OV.j)(VV, null, It, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceWeight" in VV,
              get: VV => VV.subsurfaceWeight,
              set: (VV, XV) => {
                VV.subsurfaceWeight = XV
              }
            },
            metadata: XV
          }, Gf, Jf), (0, OV.j)(VV, null, St, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceWeightTexture" in VV,
              get: VV => VV.subsurfaceWeightTexture,
              set: (VV, XV) => {
                VV.subsurfaceWeightTexture = XV
              }
            },
            metadata: XV
          }, Nf, Rf), (0, OV.j)(VV, null, gt, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceColor" in VV,
              get: VV => VV.subsurfaceColor,
              set: (VV, XV) => {
                VV.subsurfaceColor = XV
              }
            },
            metadata: XV
          }, Mf, Af), (0, OV.j)(VV, null, jt, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceColorTexture" in VV,
              get: VV => VV.subsurfaceColorTexture,
              set: (VV, XV) => {
                VV.subsurfaceColorTexture = XV
              }
            },
            metadata: XV
          }, yf, xf), (0, OV.j)(VV, null, Zt, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceRadius" in VV,
              get: VV => VV.subsurfaceRadius,
              set: (VV, XV) => {
                VV.subsurfaceRadius = XV
              }
            },
            metadata: XV
          }, Hf, mf), (0, OV.j)(VV, null, ct, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceRadiusScale" in VV,
              get: VV => VV.subsurfaceRadiusScale,
              set: (VV, XV) => {
                VV.subsurfaceRadiusScale = XV
              }
            },
            metadata: XV
          }, VI, XI), (0, OV.j)(VV, null, bt, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceRadiusScaleTexture" in VV,
              get: VV => VV.subsurfaceRadiusScaleTexture,
              set: (VV, XV) => {
                VV.subsurfaceRadiusScaleTexture = XV
              }
            },
            metadata: XV
          }, PI, tI), (0, OV.j)(VV, null, kt, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: VV => "subsurfaceScatterAnisotropy" in VV,
              get: VV => VV.subsurfaceScatterAnisotropy,
              set: (VV, XV) => {
                VV.subsurfaceScatterAnisotropy = XV
              }
            },
            metadata: XV
          }, pI, fI), (0, OV.j)(VV, null, Lt, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatWeight" in VV,
              get: VV => VV.coatWeight,
              set: (VV, XV) => {
                VV.coatWeight = XV
              }
            },
            metadata: XV
          }, II, SI), (0, OV.j)(VV, null, Tt, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatWeightTexture" in VV,
              get: VV => VV.coatWeightTexture,
              set: (VV, XV) => {
                VV.coatWeightTexture = XV
              }
            },
            metadata: XV
          }, gI, jI), (0, OV.j)(VV, null, wt, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatColor" in VV,
              get: VV => VV.coatColor,
              set: (VV, XV) => {
                VV.coatColor = XV
              }
            },
            metadata: XV
          }, ZI, cI), (0, OV.j)(VV, null, nt, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatColorTexture" in VV,
              get: VV => VV.coatColorTexture,
              set: (VV, XV) => {
                VV.coatColorTexture = XV
              }
            },
            metadata: XV
          }, bI, kI), (0, OV.j)(VV, null, et, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatRoughness" in VV,
              get: VV => VV.coatRoughness,
              set: (VV, XV) => {
                VV.coatRoughness = XV
              }
            },
            metadata: XV
          }, LI, TI), (0, OV.j)(VV, null, st, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatRoughnessTexture" in VV,
              get: VV => VV.coatRoughnessTexture,
              set: (VV, XV) => {
                VV.coatRoughnessTexture = XV
              }
            },
            metadata: XV
          }, wI, nI), (0, OV.j)(VV, null, Yt, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatRoughnessAnisotropy" in VV,
              get: VV => VV.coatRoughnessAnisotropy,
              set: (VV, XV) => {
                VV.coatRoughnessAnisotropy = XV
              }
            },
            metadata: XV
          }, eI, sI), (0, OV.j)(VV, null, Ut, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatRoughnessAnisotropyTexture" in VV,
              get: VV => VV.coatRoughnessAnisotropyTexture,
              set: (VV, XV) => {
                VV.coatRoughnessAnisotropyTexture = XV
              }
            },
            metadata: XV
          }, YI, UI), (0, OV.j)(VV, null, Ct, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatIor" in VV,
              get: VV => VV.coatIor,
              set: (VV, XV) => {
                VV.coatIor = XV
              }
            },
            metadata: XV
          }, CI, lI), (0, OV.j)(VV, null, lt, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatDarkening" in VV,
              get: VV => VV.coatDarkening,
              set: (VV, XV) => {
                VV.coatDarkening = XV
              }
            },
            metadata: XV
          }, EI, OI), (0, OV.j)(VV, null, Et, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "coatDarkeningTexture" in VV,
              get: VV => VV.coatDarkeningTexture,
              set: (VV, XV) => {
                VV.coatDarkeningTexture = XV
              }
            },
            metadata: XV
          }, FI, KI), (0, OV.j)(VV, null, Ot, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "fuzzWeight" in VV,
              get: VV => VV.fuzzWeight,
              set: (VV, XV) => {
                VV.fuzzWeight = XV
              }
            },
            metadata: XV
          }, rI, WI), (0, OV.j)(VV, null, Ft, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "fuzzWeightTexture" in VV,
              get: VV => VV.fuzzWeightTexture,
              set: (VV, XV) => {
                VV.fuzzWeightTexture = XV
              }
            },
            metadata: XV
          }, dI, aI), (0, OV.j)(VV, null, Kt, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "fuzzColor" in VV,
              get: VV => VV.fuzzColor,
              set: (VV, XV) => {
                VV.fuzzColor = XV
              }
            },
            metadata: XV
          }, iI, zI), (0, OV.j)(VV, null, rt, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "fuzzColorTexture" in VV,
              get: VV => VV.fuzzColorTexture,
              set: (VV, XV) => {
                VV.fuzzColorTexture = XV
              }
            },
            metadata: XV
          }, uI, vI), (0, OV.j)(VV, null, Wt, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: VV => "fuzzRoughness" in VV,
              get: VV => VV.fuzzRoughness,
              set: (VV, XV) => {
                VV.fuzzRoughness = XV
              }
            },
            metadata: XV
          }, DI, BI), (0, OV.j)(VV, null, dt, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "fuzzRoughnessTexture" in VV,
              get: VV => VV.fuzzRoughnessTexture,
              set: (VV, XV) => {
                VV.fuzzRoughnessTexture = XV
              }
            },
            metadata: XV
          }, QI, oI), (0, OV.j)(VV, null, it, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryThinWalled" in VV,
              get: VV => VV.geometryThinWalled,
              set: (VV, XV) => {
                VV.geometryThinWalled = XV
              }
            },
            metadata: XV
          }, hI, qI), (0, OV.j)(VV, null, zt, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryNormalTexture" in VV,
              get: VV => VV.geometryNormalTexture,
              set: (VV, XV) => {
                VV.geometryNormalTexture = XV
              }
            },
            metadata: XV
          }, GI, JI), (0, OV.j)(VV, null, ut, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryTangent" in VV,
              get: VV => VV.geometryTangent,
              set: (VV, XV) => {
                VV.geometryTangent = XV
              }
            },
            metadata: XV
          }, NI, RI), (0, OV.j)(VV, null, vt, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryTangentTexture" in VV,
              get: VV => VV.geometryTangentTexture,
              set: (VV, XV) => {
                VV.geometryTangentTexture = XV
              }
            },
            metadata: XV
          }, MI, AI), (0, OV.j)(VV, null, Dt, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryCoatNormalTexture" in VV,
              get: VV => VV.geometryCoatNormalTexture,
              set: (VV, XV) => {
                VV.geometryCoatNormalTexture = XV
              }
            },
            metadata: XV
          }, yI, xI), (0, OV.j)(VV, null, Bt, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryCoatTangent" in VV,
              get: VV => VV.geometryCoatTangent,
              set: (VV, XV) => {
                VV.geometryCoatTangent = XV
              }
            },
            metadata: XV
          }, HI, mI), (0, OV.j)(VV, null, Qt, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryCoatTangentTexture" in VV,
              get: VV => VV.geometryCoatTangentTexture,
              set: (VV, XV) => {
                VV.geometryCoatTangentTexture = XV
              }
            },
            metadata: XV
          }, VS, XS), (0, OV.j)(VV, null, ot, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryOpacity" in VV,
              get: VV => VV.geometryOpacity,
              set: (VV, XV) => {
                VV.geometryOpacity = XV
              }
            },
            metadata: XV
          }, PS, tS), (0, OV.j)(VV, null, ht, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryOpacityTexture" in VV,
              get: VV => VV.geometryOpacityTexture,
              set: (VV, XV) => {
                VV.geometryOpacityTexture = XV
              }
            },
            metadata: XV
          }, pS, fS), (0, OV.j)(VV, null, qt, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryThickness" in VV,
              get: VV => VV.geometryThickness,
              set: (VV, XV) => {
                VV.geometryThickness = XV
              }
            },
            metadata: XV
          }, IS, SS), (0, OV.j)(VV, null, Gt, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "geometryThicknessTexture" in VV,
              get: VV => VV.geometryThicknessTexture,
              set: (VV, XV) => {
                VV.geometryThicknessTexture = XV
              }
            },
            metadata: XV
          }, gS, jS), (0, OV.j)(VV, null, Jt, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: VV => "emissionLuminance" in VV,
              get: VV => VV.emissionLuminance,
              set: (VV, XV) => {
                VV.emissionLuminance = XV
              }
            },
            metadata: XV
          }, ZS, cS), (0, OV.j)(VV, null, Nt, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "emissionColor" in VV,
              get: VV => VV.emissionColor,
              set: (VV, XV) => {
                VV.emissionColor = XV
              }
            },
            metadata: XV
          }, bS, kS), (0, OV.j)(VV, null, Rt, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "emissionColorTexture" in VV,
              get: VV => VV.emissionColorTexture,
              set: (VV, XV) => {
                VV.emissionColorTexture = XV
              }
            },
            metadata: XV
          }, LS, TS), (0, OV.j)(VV, null, Mt, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: VV => "thinFilmWeight" in VV,
              get: VV => VV.thinFilmWeight,
              set: (VV, XV) => {
                VV.thinFilmWeight = XV
              }
            },
            metadata: XV
          }, wS, nS), (0, OV.j)(VV, null, At, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "thinFilmWeightTexture" in VV,
              get: VV => VV.thinFilmWeightTexture,
              set: (VV, XV) => {
                VV.thinFilmWeightTexture = XV
              }
            },
            metadata: XV
          }, eS, sS), (0, OV.j)(VV, null, yt, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: VV => "thinFilmThickness" in VV,
              get: VV => VV.thinFilmThickness,
              set: (VV, XV) => {
                VV.thinFilmThickness = XV
              }
            },
            metadata: XV
          }, YS, US), (0, OV.j)(VV, null, xt, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: VV => "thinFilmThicknessMin" in VV,
              get: VV => VV.thinFilmThicknessMin,
              set: (VV, XV) => {
                VV.thinFilmThicknessMin = XV
              }
            },
            metadata: XV
          }, CS, lS), (0, OV.j)(VV, null, Ht, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "thinFilmThicknessTexture" in VV,
              get: VV => VV.thinFilmThicknessTexture,
              set: (VV, XV) => {
                VV.thinFilmThicknessTexture = XV
              }
            },
            metadata: XV
          }, ES, OS), (0, OV.j)(VV, null, mt, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: VV => "thinFilmIor" in VV,
              get: VV => VV.thinFilmIor,
              set: (VV, XV) => {
                VV.thinFilmIor = XV
              }
            },
            metadata: XV
          }, FS, KS), (0, OV.j)(VV, null, Vp, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "ambientOcclusionTexture" in VV,
              get: VV => VV.ambientOcclusionTexture,
              set: (VV, XV) => {
                VV.ambientOcclusionTexture = XV
              }
            },
            metadata: XV
          }, rS, WS), (0, OV.j)(VV, null, Xp, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: VV => "directIntensity" in VV,
              get: VV => VV.directIntensity,
              set: (VV, XV) => {
                VV.directIntensity = XV
              }
            },
            metadata: XV
          }, dS, aS), (0, OV.j)(VV, null, Pp, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: VV => "environmentIntensity" in VV,
              get: VV => VV.environmentIntensity,
              set: (VV, XV) => {
                VV.environmentIntensity = XV
              }
            },
            metadata: XV
          }, iS, zS), (0, OV.j)(VV, null, tp, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: VV => "useSpecularWeightFromTextureAlpha" in VV,
              get: VV => VV.useSpecularWeightFromTextureAlpha,
              set: (VV, XV) => {
                VV.useSpecularWeightFromTextureAlpha = XV
              }
            },
            metadata: XV
          }, uS, vS), (0, OV.j)(VV, null, pp, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceAlphaTest" in VV,
              get: VV => VV.forceAlphaTest,
              set: (VV, XV) => {
                VV.forceAlphaTest = XV
              }
            },
            metadata: XV
          }, DS, BS), (0, OV.j)(VV, null, fp, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: VV => "alphaCutOff" in VV,
              get: VV => VV.alphaCutOff,
              set: (VV, XV) => {
                VV.alphaCutOff = XV
              }
            },
            metadata: XV
          }, QS, oS), (0, OV.j)(VV, null, Ip, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: VV => "useAmbientOcclusionFromMetallicTextureRed" in VV,
              get: VV => VV.useAmbientOcclusionFromMetallicTextureRed,
              set: (VV, XV) => {
                VV.useAmbientOcclusionFromMetallicTextureRed = XV
              }
            },
            metadata: XV
          }, hS, qS), (0, OV.j)(VV, null, Sp, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: VV => "useAmbientInGrayScale" in VV,
              get: VV => VV.useAmbientInGrayScale,
              set: (VV, XV) => {
                VV.useAmbientInGrayScale = XV
              }
            },
            metadata: XV
          }, GS, JS), (0, OV.j)(VV, null, gp, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: VV => "usePhysicalLightFalloff" in VV,
              get: VV => VV.usePhysicalLightFalloff
            },
            metadata: XV
          }, null, ip), (0, OV.j)(VV, null, jp, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: VV => "useGLTFLightFalloff" in VV,
              get: VV => VV.useGLTFLightFalloff
            },
            metadata: XV
          }, null, ip), (0, OV.j)(VV, null, Zp, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: VV => "useObjectSpaceNormalMap" in VV,
              get: VV => VV.useObjectSpaceNormalMap,
              set: (VV, XV) => {
                VV.useObjectSpaceNormalMap = XV
              }
            },
            metadata: XV
          }, NS, RS), (0, OV.j)(VV, null, cp, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: VV => "useParallax" in VV,
              get: VV => VV.useParallax,
              set: (VV, XV) => {
                VV.useParallax = XV
              }
            },
            metadata: XV
          }, MS, AS), (0, OV.j)(VV, null, bp, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: VV => "useParallaxOcclusion" in VV,
              get: VV => VV.useParallaxOcclusion,
              set: (VV, XV) => {
                VV.useParallaxOcclusion = XV
              }
            },
            metadata: XV
          }, yS, xS), (0, OV.j)(VV, null, kp, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: VV => "parallaxScaleBias" in VV,
              get: VV => VV.parallaxScaleBias,
              set: (VV, XV) => {
                VV.parallaxScaleBias = XV
              }
            },
            metadata: XV
          }, HS, mS), (0, OV.j)(VV, null, Lp, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: VV => "disableLighting" in VV,
              get: VV => VV.disableLighting,
              set: (VV, XV) => {
                VV.disableLighting = XV
              }
            },
            metadata: XV
          }, Vg, Xg), (0, OV.j)(VV, null, Tp, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceIrradianceInFragment" in VV,
              get: VV => VV.forceIrradianceInFragment,
              set: (VV, XV) => {
                VV.forceIrradianceInFragment = XV
              }
            },
            metadata: XV
          }, Pg, tg), (0, OV.j)(VV, null, wp, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: VV => "maxSimultaneousLights" in VV,
              get: VV => VV.maxSimultaneousLights,
              set: (VV, XV) => {
                VV.maxSimultaneousLights = XV
              }
            },
            metadata: XV
          }, pg, fg), (0, OV.j)(VV, null, np, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: VV => "invertNormalMapX" in VV,
              get: VV => VV.invertNormalMapX,
              set: (VV, XV) => {
                VV.invertNormalMapX = XV
              }
            },
            metadata: XV
          }, Ig, Sg), (0, OV.j)(VV, null, ep, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: VV => "invertNormalMapY" in VV,
              get: VV => VV.invertNormalMapY,
              set: (VV, XV) => {
                VV.invertNormalMapY = XV
              }
            },
            metadata: XV
          }, gg, jg), (0, OV.j)(VV, null, sp, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: VV => "twoSidedLighting" in VV,
              get: VV => VV.twoSidedLighting,
              set: (VV, XV) => {
                VV.twoSidedLighting = XV
              }
            },
            metadata: XV
          }, Zg, cg), (0, OV.j)(VV, null, Yp, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: VV => "useAlphaFresnel" in VV,
              get: VV => VV.useAlphaFresnel,
              set: (VV, XV) => {
                VV.useAlphaFresnel = XV
              }
            },
            metadata: XV
          }, bg, kg), (0, OV.j)(VV, null, Up, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: VV => "useLinearAlphaFresnel" in VV,
              get: VV => VV.useLinearAlphaFresnel,
              set: (VV, XV) => {
                VV.useLinearAlphaFresnel = XV
              }
            },
            metadata: XV
          }, Lg, Tg), (0, OV.j)(VV, null, Cp, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: VV => "environmentBRDFTexture" in VV,
              get: VV => VV.environmentBRDFTexture,
              set: (VV, XV) => {
                VV.environmentBRDFTexture = XV
              }
            },
            metadata: XV
          }, wg, ng), (0, OV.j)(VV, null, lp, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: VV => "forceNormalForward" in VV,
              get: VV => VV.forceNormalForward,
              set: (VV, XV) => {
                VV.forceNormalForward = XV
              }
            },
            metadata: XV
          }, eg, sg), (0, OV.j)(VV, null, Ep, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: VV => "enableSpecularAntiAliasing" in VV,
              get: VV => VV.enableSpecularAntiAliasing,
              set: (VV, XV) => {
                VV.enableSpecularAntiAliasing = XV
              }
            },
            metadata: XV
          }, Yg, Ug), (0, OV.j)(VV, null, Op, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: VV => "useHorizonOcclusion" in VV,
              get: VV => VV.useHorizonOcclusion,
              set: (VV, XV) => {
                VV.useHorizonOcclusion = XV
              }
            },
            metadata: XV
          }, Cg, lg), (0, OV.j)(VV, null, Fp, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: VV => "useRadianceOcclusion" in VV,
              get: VV => VV.useRadianceOcclusion,
              set: (VV, XV) => {
                VV.useRadianceOcclusion = XV
              }
            },
            metadata: XV
          }, Eg, Og), (0, OV.j)(VV, null, Kp, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: VV => "unlit" in VV,
              get: VV => VV.unlit,
              set: (VV, XV) => {
                VV.unlit = XV
              }
            },
            metadata: XV
          }, Fg, Kg), (0, OV.j)(VV, null, rp, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: VV => "applyDecalMapAfterDetailMap" in VV,
              get: VV => VV.applyDecalMapAfterDetailMap,
              set: (VV, XV) => {
                VV.applyDecalMapAfterDetailMap = XV
              }
            },
            metadata: XV
          }, rg, Wg), (0, OV.j)(VV, null, Wp, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "debugMode" in VV,
              get: VV => VV.debugMode,
              set: (VV, XV) => {
                VV.debugMode = XV
              }
            },
            metadata: XV
          }, dg, ag), (0, OV.j)(VV, null, dp, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: VV => "transparencyMode" in VV,
              get: VV => VV.transparencyMode
            },
            metadata: XV
          }, null, ip), XV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: XV
          })
        })(), VV.SSS_QUALITY_LOW = 0, VV.SSS_QUALITY_MEDIUM = 1, VV.SSS_QUALITY_HIGH = 2, VV._noiseTextures = {}, VV.ForceGLSL = !1, VV._ShaderLoader = new bX.b((() => [Promise.all([PV.e(653), PV.e(716)]).then((() => PV(66303))), Promise.all([PV.e(658), PV.e(654), PV.e(715), PV.e(720)]).then((() => PV(66309)))]), (() => [Promise.all([PV.e(672), PV.e(674), PV.e(719)]).then((() => PV(66344))), Promise.all([PV.e(672), PV.e(675), PV.e(718), PV.e(721)]).then((() => PV(66352)))])), VV
      })(),
      mX = !1;
    mX || (mX = !0, (0, MV.h)(), (0, hX.g)("BABYLON.OpenPBRMaterial", HX));
    var VP = PV(39997);
    class XP {
      constructor(VV) {
        this.name = zX.b.NAME_PROCEDURALTEXTURE, this.RT = VV
      }
      register() {
        this.RT._beforeClearStage.registerStep(zX.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.RT.proceduralTexturesEnabled) {
          EX.i.StartPerformanceCounter("Procedural textures", this.RT.proceduralTextures.length > 0);
          for (let VV = 0; VV < this.RT.proceduralTextures.length; VV++) {
            const XV = this.RT.proceduralTextures[VV];
            XV._shouldRender() && XV.render()
          }
          EX.i.EndPerformanceCounter("Procedural textures", this.RT.proceduralTextures.length > 0)
        }
      }
    }
    var PP = PV(43645);
    let tP = (() => {
      var VV;
      let XV, tV, pV, IV, SV, gV = WV.g,
        jV = [],
        ZV = [],
        cV = [],
        bV = [],
        kV = [],
        LV = [],
        wV = [],
        nV = [],
        eV = [];
      return VV = class extends gV {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(VV, XV, PV, tV) {
          let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, tV, !fV), this.isEnabled = ((0, OV.k)(this, jV), (0, OV.k)(this, ZV, !0)), this.autoClear = ((0, OV.k)(this, cV), (0, OV.k)(this, bV, !0)), this.onGenerated = (0, OV.k)(this, kV), this.onGeneratedObservable = new VP.b, this.onBeforeGenerationObservable = new VP.b, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, OV.k)(this, LV, void 0), this._drawWrapper = (0, OV.k)(this, wV), this._textures = {}, this._size = (0, OV.k)(this, nV, void 0), this._textureType = (0, OV.k)(this, eV), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === pV || pV instanceof WV.g ? (this._options = {}, this._fallbackTexture = pV) : (this._options = pV, this._fallbackTexture = pV.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let gV = (tV = this.xJ() || TV.c.LastCreatedScene)._getComponent(zX.b.NAME_PROCEDURALTEXTURE);
          gV || (gV = new XP(tV), tV.PfV(gV)), this._options.skipSceneRegistration || tV.proceduralTextures.push(this), this._fullEngine = tV.QL(), this.name = VV, this.isRenderTarget = !0, this._size = XV, this._textureType = SV, this._generateMipMaps = fV, this._drawWrapper = new PP.e(this._fullEngine), this.setFragment(PV);
          const sV = this._createRtWrapper(IV, XV, fV, SV);
          this._texture = sV.texture;
          const YV = [];
          YV.push(1, 1), YV.push(-1, 1), YV.push(-1, -1), YV.push(1, -1), this._vertexBuffers[QV.k.PositionKind] = new QV.k(this._fullEngine, YV, QV.k.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(VV, XV, PV, tV) {
          return VV ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(XV, {
            generateMipMaps: PV,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: tV,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(XV, {
            generateMipMaps: PV,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: tV,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(VV) {
          this._drawWrapper.effect = VV
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((VV => {
            this._contentData = this.readPixels(0, 0, VV), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const VV = this._fullEngine,
            XV = [];
          XV.push(0), XV.push(1), XV.push(2), XV.push(0), XV.push(2), XV.push(3), this._indexBuffer = VV.createIndexBuffer(XV)
        }
        _rebuild() {
          const VV = this._vertexBuffers[QV.k.PositionKind];
          VV && VV._rebuild(), this._createIndexBuffer(), this.refreshRate === OX.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = OX.e.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(VV) {
          if (this.isReady()) return void VV(this);
          const XV = this.getEffect();
          XV && XV.executeWhenCompiled((() => {
            VV(this)
          }))
        }
        isReady() {
          const VV = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const XV = this._getDefines();
          if (this._drawWrapper.effect && XV === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const tV = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== XV && (this._cachedDefines = XV, this._drawWrapper.effect = VV.createEffect(tV, [QV.k.PositionKind], this._uniforms, this._samplers, XV, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([PV.e(724).then((() => PV(66431))), this._options.extraInitializationsAsync()]) : await Promise.all([PV.e(725).then((() => PV(66439))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await PV.e(724).then((() => PV(66431))) : await PV.e(725).then((() => PV(66439)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(VV) {
          this._fragment = VV
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(VV) {
          this._refreshRate = VV, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(VV, XV) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const PV = this._texture.isCube;
          this._rtWrapper.dispose();
          const tV = this._createRtWrapper(PV, VV, XV, this._textureType);
          this._texture = tV.texture, this._size = VV, this._generateMipMaps = XV
        }
        _checkUniform(VV) {
          -1 === this._uniforms.indexOf(VV) && this._uniforms.push(VV)
        }
        setTexture(VV, XV) {
          return -1 === this._samplers.indexOf(VV) && this._samplers.push(VV), this._textures[VV] = XV, this
        }
        setFloat(VV, XV) {
          return this._checkUniform(VV), this._floats[VV] = XV, this
        }
        setInt(VV, XV) {
          return this._checkUniform(VV), this._ints[VV] = XV, this
        }
        setFloats(VV, XV) {
          return this._checkUniform(VV), this._floatsArrays[VV] = XV, this
        }
        setColor3(VV, XV) {
          return this._checkUniform(VV), this._colors3[VV] = XV, this
        }
        setColor4(VV, XV) {
          return this._checkUniform(VV), this._colors4[VV] = XV, this
        }
        setVector2(VV, XV) {
          return this._checkUniform(VV), this._vectors2[VV] = XV, this
        }
        setVector3(VV, XV) {
          return this._checkUniform(VV), this._vectors3[VV] = XV, this
        }
        setVector4(VV, XV) {
          return this._checkUniform(VV), this._vectors4[VV] = XV, this
        }
        setMatrix(VV, XV) {
          return this._checkUniform(VV), this._matrices[VV] = XV, this
        }
        render(VV) {
          const XV = this.xJ();
          if (!XV) return;
          const PV = this._fullEngine;
          if (PV.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), PV.setState(!1), !this.nodeMaterialSource) {
            for (const VV in this._textures) this._drawWrapper.effect.setTexture(VV, this._textures[VV]);
            for (const VV in this._ints) this._drawWrapper.effect.setInt(VV, this._ints[VV]);
            for (const VV in this._floats) this._drawWrapper.effect.setFloat(VV, this._floats[VV]);
            for (const VV in this._floatsArrays) this._drawWrapper.effect.setArray(VV, this._floatsArrays[VV]);
            for (const VV in this._colors3) this._drawWrapper.effect.setColor3(VV, this._colors3[VV]);
            for (const VV in this._colors4) {
              const XV = this._colors4[VV];
              this._drawWrapper.effect.setFloat4(VV, XV.r, XV.g, XV.b, XV.a)
            }
            for (const VV in this._vectors2) this._drawWrapper.effect.setVector2(VV, this._vectors2[VV]);
            for (const VV in this._vectors3) this._drawWrapper.effect.setVector3(VV, this._vectors3[VV]);
            for (const VV in this._vectors4) this._drawWrapper.effect.setVector4(VV, this._vectors4[VV]);
            for (const VV in this._matrices) this._drawWrapper.effect.setMatrix(VV, this._matrices[VV])
          }
          if (!this._texture || !this._rtWrapper) return;
          PV._enableGPUDebugMarkers && PV._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const tV = PV.currentViewport;
          if (this.isCube)
            for (let pV = 0; pV < 6; pV++) PV.bindFramebuffer(this._rtWrapper, pV, void 0, void 0, !0), PV.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", pV), this.autoClear && PV.clear(XV.clearColor, !0, !1, !1), PV.drawElementsType(fV.e.TriangleFillMode, 0, 6), PV.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let VV = 1;
            this._rtWrapper.is3D ? VV = this._rtWrapper.depth : this._rtWrapper.is2DArray && (VV = this._rtWrapper.layers);
            for (let tV = 0; tV < VV; tV++) {
              if (PV.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, tV), PV.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== VV ? tV / (VV - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", tV);
                for (const VV in this._textures) this._drawWrapper.effect.setTexture(VV, this._textures[VV])
              }
              this.autoClear && PV.clear(XV.clearColor, !0, !1, !1), PV.drawElementsType(fV.e.TriangleFillMode, 0, 6), PV.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          tV && PV.setViewport(tV), this.isCube && PV.generateMipMapsForCubemap(this._texture, !0), PV._enableGPUDebugMarkers && PV._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const XV = this.getSize(),
            PV = new VV(this.name, XV.width, this._fragment, this.xJ(), this._fallbackTexture, this._generateMipMaps);
          return PV.hasAlpha = this.hasAlpha, PV.level = this.level, PV.coordinatesMode = this.coordinatesMode, PV
        }
        dispose() {
          const VV = this.xJ();
          if (!VV) return;
          const XV = VV.proceduralTextures.indexOf(this);
          XV >= 0 && VV.proceduralTextures.splice(XV, 1);
          const PV = this._vertexBuffers[QV.k.PositionKind];
          PV && (PV.dispose(), this._vertexBuffers[QV.k.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const PV = "function" === typeof Symbol && Symbol.metadata ? Object.create(gV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, FV.K)()], tV = [(0, FV.K)()], pV = [(0, FV.K)()], IV = [(0, FV.K)()], SV = [(0, FV.K)()], (0, OV.j)(VV, null, SV, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: VV => "refreshRate" in VV,
            get: VV => VV.refreshRate
          },
          metadata: PV
        }, null, jV), (0, OV.j)(null, null, XV, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: VV => "isEnabled" in VV,
            get: VV => VV.isEnabled,
            set: (VV, XV) => {
              VV.isEnabled = XV
            }
          },
          metadata: PV
        }, ZV, cV), (0, OV.j)(null, null, tV, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: VV => "autoClear" in VV,
            get: VV => VV.autoClear,
            set: (VV, XV) => {
              VV.autoClear = XV
            }
          },
          metadata: PV
        }, bV, kV), (0, OV.j)(null, null, pV, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: VV => "_generateMipMaps" in VV,
            get: VV => VV._generateMipMaps,
            set: (VV, XV) => {
              VV._generateMipMaps = XV
            }
          },
          metadata: PV
        }, LV, wV), (0, OV.j)(null, null, IV, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: VV => "_size" in VV,
            get: VV => VV._size,
            set: (VV, XV) => {
              VV._size = XV
            }
          },
          metadata: PV
        }, nV, eV), PV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PV
        })
      })(), VV
    })();

    function pP(VV) {
      return "texture" in VV
    }

    function fP(VV) {
      return "value" in VV
    }
    async function IP(VV, XV, tV) {
      const pV = [XV.red, XV.green, XV.blue, XV.alpha],
        fV = [],
        IV = [];
      for (let PV = 0; PV < 4; PV++) {
        const VV = pV[PV];
        if (VV)
          if (pP(VV)) {
            if (VV.sourceChannel < 0 || VV.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let XV = fV.indexOf(VV.texture); - 1 === XV && (XV = fV.length, fV.push(VV.texture)), IV[PV] = XV
          } else {
            if (!fP(VV)) throw new Error("Invalid channel input configuration");
            if (VV.value < 0 || VV.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            IV[PV] = -1
          }
        else IV[PV] = -1
      }
      let SV = XV.outputSize;
      if (!SV && fV.length > 0) {
        let VV = 0;
        for (const XV of fV) {
          const PV = XV.getSize(),
            tV = Math.max(PV.width, PV.height);
          tV > VV && (VV = tV, SV = PV.width === PV.height ? VV : PV)
        }
      }
      SV = SV || 512;
      const gV = [],
        jV = new Set;
      for (let PV = 0; PV < 4; PV++) {
        const VV = pV[PV],
          XV = ["RED", "GREEN", "BLUE", "ALPHA"][PV];
        if (VV && pP(VV)) {
          gV.push(`${XV}_FROM_TEXTURE`);
          const VV = IV[PV];
          jV.add(VV)
        }
      }
      jV.forEach((VV => {
        gV.push(`USE_TEXTURE${VV}`)
      }));
      const ZV = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: tV.QL().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            tV.QL().isWebGPU ? await Promise.all([PV.e(722).then((() => PV(66420)))]) : await Promise.all([PV.e(723).then((() => PV(66422)))])
          },
          skipSceneRegistration: !0
        },
        cV = new tP(VV, SV, "textureMerger", tV, ZV);
      cV.refreshRate = -1, cV.defines = gV.length > 0 ? "#define " + gV.join("\n#define ") + "\n" : "";
      for (let PV = 0; PV < fV.length; PV++) bV = fV[PV], (kV = cV).uOffset = bV.uOffset, kV.vOffset = bV.vOffset, kV.uScale = bV.uScale, kV.vScale = bV.vScale, kV.uAng = bV.uAng, kV.vAng = bV.vAng, kV.wAng = bV.wAng, kV.uRotationCenter = bV.uRotationCenter, kV.vRotationCenter = bV.vRotationCenter, cV.setTexture(`inputTexture${PV}`, fV[PV]);
      var bV, kV;
      for (let PV = 0; PV < 4; PV++) {
        const VV = pV[PV],
          XV = ["red", "green", "blue", "alpha"][PV];
        if (VV && pP(VV)) {
          const tV = IV[PV];
          cV.setInt(`${XV}TextureIndex`, tV), cV.setInt(`${XV}SourceChannel`, VV.sourceChannel)
        } else {
          let tV;
          tV = VV && fP(VV) ? VV.value : 3 === PV ? 1 : 0, cV.setFloat(`${XV}ConstantValue`, tV)
        }
      }
      return await new Promise(((VV, XV) => {
        cV.executeWhenReady((() => {
          try {
            cV.render(), VV(cV)
          } catch (PV) {
            XV(PV instanceof Error ? PV : new Error(String(PV)))
          }
        }))
      }))
    }

    function SP(VV, XV) {
      return {
        texture: VV,
        sourceChannel: XV
      }
    }

    function gP(VV) {
      return {
        value: VV
      }
    }

    function jP(VV, XV, PV, tV) {
      return {
        red: VV,
        green: XV,
        blue: PV,
        alpha: tV
      }
    }
    var ZP = PV(43165),
      cP = PV(43267),
      bP = PV(39985),
      kP = PV(43311),
      LP = PV(43257);
    class TP {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class wP extends ZP.d {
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
        return !!this._options?.enableMultiview || this.LT > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new TP;
        super(null), void 0 === VV.deterministicLockstep && (VV.deterministicLockstep = !1), void 0 !== VV.timeStep && (this._timeStep = VV.timeStep), void 0 === VV.lockstepMaxSteps && (VV.lockstepMaxSteps = 4), this._options = VV, bP.c.SetMatrixPrecision(!!VV.useHighPrecisionMatrix), this._caps = {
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
        }, VV.enableMultiview && (this._caps.multiview = {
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
        }, VV.renderingCanvas && (this._renderingCanvas = VV.renderingCanvas), KV.d.Log(`Babylon.js v${ZP.d.Version} - Null engine`);
        const XV = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (XV.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (XV.Blob = function() {})
      }
      createVertexBuffer(VV) {
        const XV = new cP.b;
        return XV.references = 1, XV
      }
      createIndexBuffer(VV) {
        const XV = new cP.b;
        return XV.references = 1, XV
      }
      clear(VV, XV, PV) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(VV, XV, PV) {
        this._cachedViewport = VV
      }
      createUniformBuffer(VV) {
        const XV = new cP.b;
        return XV.references = 1, XV.yc = VV instanceof Array ? VV.length * Float32Array.BYTES_PER_ELEMENT : VV.byteLength, XV
      }
      createDynamicUniformBuffer(VV) {
        return this.createUniformBuffer(VV)
      }
      updateUniformBuffer(VV, XV, PV, tV) {}
      bindUniformBufferBase(VV, XV, PV) {}
      bindUniformBlock(VV, XV, PV) {}
      createShaderProgram(VV, XV, PV, tV, pV) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(VV, XV) {
        return []
      }
      getAttributes(VV, XV) {
        return []
      }
      bindSamplers(VV) {
        this._currentEffect = null
      }
      enableEffect(VV) {
        VV = null !== VV && (0, LP.e)(VV) ? VV.effect : VV, this._currentEffect = VV, VV && (VV.onBind && VV.onBind(VV), VV._onBindObservable && VV._onBindObservable.notifyObservers(VV))
      }
      setStateCullFaceType(VV, XV) {}
      setState(VV) {}
      setIntArray(VV, XV) {
        return !0
      }
      setIntArray2(VV, XV) {
        return !0
      }
      setIntArray3(VV, XV) {
        return !0
      }
      setIntArray4(VV, XV) {
        return !0
      }
      setFloatArray(VV, XV) {
        return !0
      }
      setFloatArray2(VV, XV) {
        return !0
      }
      setFloatArray3(VV, XV) {
        return !0
      }
      setFloatArray4(VV, XV) {
        return !0
      }
      setArray(VV, XV) {
        return !0
      }
      setArray2(VV, XV) {
        return !0
      }
      setArray3(VV, XV) {
        return !0
      }
      setArray4(VV, XV) {
        return !0
      }
      setMatrices(VV, XV) {
        return !0
      }
      setMatrix3x3(VV, XV) {
        return !0
      }
      setMatrix2x2(VV, XV) {
        return !0
      }
      setFloat(VV, XV) {
        return !0
      }
      setFloat2(VV, XV, PV) {
        return !0
      }
      setFloat3(VV, XV, PV, tV) {
        return !0
      }
      setBool(VV, XV) {
        return !0
      }
      setFloat4(VV, XV, PV, tV, pV) {
        return !0
      }
      setAlphaMode(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[PV] !== VV && (this.alphaState.setAlphaBlend(0 !== VV, 0), XV || this.setDepthWrite(0 === VV), this._alphaMode[PV] = VV)
      }
      bindBuffers(VV, XV, PV) {}
      wipeCaches(VV) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, VV && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(VV, XV, PV, tV) {}
      drawElementsType(VV, XV, PV, tV) {}
      drawArraysType(VV, XV, PV, tV) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(VV) {}
      createTexture(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          IV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          SV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const gV = new FX.e(this, 1),
          jV = String(VV);
        return gV.url = jV, gV.generateMipMaps = !XV, gV.samplingMode = pV, gV.invertY = PV, gV.baseWidth = this._options.textureSize, gV.baseHeight = this._options.textureSize, gV.width = this._options.textureSize, gV.height = this._options.textureSize, SV && (gV.format = SV), IV && (gV._buffer = IV), gV.isReady = !0, fV && setTimeout((() => {
          fV(gV)
        })), this._internalTexturesCache.push(gV), gV
      }
      _createHardwareRenderTargetWrapper(VV, XV, PV) {
        const tV = new kP.e(VV, XV, PV, this);
        return this._renderTargetWrapperCache.push(tV), tV
      }
      createRenderTargetTexture(VV, XV) {
        const PV = this._createHardwareRenderTargetWrapper(!1, !1, VV),
          tV = {};
        void 0 !== XV && "object" === typeof XV ? (tV.generateMipMaps = XV.generateMipMaps, tV.generateDepthBuffer = void 0 === XV.generateDepthBuffer || XV.generateDepthBuffer, tV.generateStencilBuffer = tV.generateDepthBuffer && XV.generateStencilBuffer, tV.type = void 0 === XV.type ? 0 : XV.type, tV.samplingMode = void 0 === XV.samplingMode ? 3 : XV.samplingMode) : (tV.generateMipMaps = XV, tV.generateDepthBuffer = !0, tV.generateStencilBuffer = !1, tV.type = 0, tV.samplingMode = 3);
        const pV = new FX.e(this, 5);
        PV.setTexture(pV);
        const fV = VV.width || VV,
          IV = VV.height || VV;
        return PV._generateDepthBuffer = tV.generateDepthBuffer, PV._generateStencilBuffer = !!tV.generateStencilBuffer, pV.baseWidth = fV, pV.baseHeight = IV, pV.width = fV, pV.height = IV, pV.isReady = !0, pV.samples = 1, pV.generateMipMaps = !!tV.generateMipMaps, pV.samplingMode = tV.samplingMode, pV.type = tV.type, this._internalTexturesCache.push(pV), PV
      }
      createMultiviewRenderTargetTexture(VV, XV) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const PV = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: VV,
            height: XV
          }),
          tV = new FX.e(this, 5, !0);
        return tV.baseWidth = VV, tV.baseHeight = XV, tV.width = VV, tV.height = XV, tV.isMultiview = !0, tV.isReady = !0, tV.format = 5, tV.samples = 1, PV.setTextures(tV), PV
      }
      bindMultiviewFramebuffer(VV) {
        this.bindFramebuffer(VV, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(VV, XV) {
        const PV = this._createHardwareRenderTargetWrapper(!1, !0, VV),
          tV = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...XV
          };
        tV.generateStencilBuffer = tV.generateDepthBuffer && tV.generateStencilBuffer, (1 !== tV.type || this._caps.textureFloatLinearFiltering) && (2 !== tV.type || this._caps.textureHalfFloatLinearFiltering) || (tV.samplingMode = 1), PV._generateDepthBuffer = tV.generateDepthBuffer, PV._generateStencilBuffer = !!tV.generateStencilBuffer;
        const pV = new FX.e(this, 5);
        return pV.baseWidth = VV, pV.baseHeight = VV, pV.width = VV, pV.height = VV, pV.isReady = !0, pV.isCube = !0, pV.samples = 1, pV.generateMipMaps = !!tV.generateMipMaps, pV.samplingMode = tV.samplingMode, pV.type = tV.type, this._internalTexturesCache.push(pV), PV
      }
      updateTextureSamplingMode(VV, XV) {
        XV.samplingMode = VV
      }
      createRawTexture(VV, XV, PV, tV, pV, fV, IV) {
        let SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          jV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const ZV = new FX.e(this, 3);
        return ZV.baseWidth = XV, ZV.baseHeight = PV, ZV.width = XV, ZV.height = PV, ZV.format = tV, ZV.generateMipMaps = pV, ZV.samplingMode = IV, ZV.invertY = fV, ZV._compression = SV, ZV.type = gV, ZV._useSRGBBuffer = jV, this._doNotHandleContextLost || (ZV._bufferView = VV), ZV
      }
      updateRawTexture(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        VV && (VV._bufferView = XV, VV.format = PV, VV.invertY = tV, VV._compression = pV, VV.type = fV, VV._useSRGBBuffer = IV)
      }
      bindFramebuffer(VV, XV, PV, tV, pV) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = VV, this._currentFramebuffer = null, this._cachedViewport && !pV && this.setViewport(this._cachedViewport, PV, tV)
      }
      unBindFramebuffer(VV) {
        let XV = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, XV && XV(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(VV) {
        const XV = new cP.b;
        return XV.references = 1, XV.yc = 1, XV
      }
      updateDynamicTexture(VV, XV, PV) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(VV) {}
      updateDynamicIndexBuffer(VV, XV) {}
      updateDynamicVertexBuffer(VV, XV, PV, tV) {}
      _bindTextureDirectly(VV, XV) {
        return this._boundTexturesCache[this._activeChannel] !== XV && (this._boundTexturesCache[this._activeChannel] = XV, !0)
      }
      _bindTexture(VV, XV) {
        VV < 0 || this._bindTextureDirectly(0, XV)
      }
      _deleteBuffer(VV) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(VV) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(VV, XV, PV, tV, pV) {}
      _uploadDataToTextureDirectly(VV, XV) {}
      _uploadArrayBufferViewToTexture(VV, XV) {}
      _uploadImageToTexture(VV, XV) {}
    }
    PV(43372), PV(43418), PV(43366);
    async function nP(VV) {
      const XV = VV.getInternalTexture();
      if (!XV || 1 !== XV.source) return null;
      if (XV.invertY) {
        const XV = VV.xJ()?.QL();
        if (!(XV instanceof wP)) return null
      }
      const PV = XV._buffer;
      let tV, fV = VV.mimeType;
      try {
        PV ? ArrayBuffer.isView(PV) ? tV = PV.buffer.slice(PV.byteOffset, PV.byteOffset + PV.byteLength) : PV instanceof ArrayBuffer ? tV = PV : PV instanceof Blob ? (tV = await PV.arrayBuffer(), fV = PV.type || fV) : "string" === typeof PV ? (tV = await pV.Tools.LoadFileAsync(PV), fV = (0, gV.c)(PV) || fV) : "undefined" !== typeof HTMLImageElement && PV instanceof HTMLImageElement && (tV = await pV.Tools.LoadFileAsync(PV.src), fV = (0, gV.c)(PV.src) || fV) : (tV = await pV.Tools.LoadFileAsync(XV.url), fV = (0, gV.c)(XV.url) || fV)
      } catch {
        return null
      }
      if (tV && !fV && XV.url) {
        const VV = XV.url.match(/^data:([^;,]+)/);
        fV = VV ? VV[1] : (0, gV.c)(XV.url)
      }
      return tV && fV ? {
        data: tV,
        mimeType: fV
      } : null
    }
    const eP = 1e-6,
      sP = new wV.Color3(.04, .04, .04),
      YP = 1024,
      UP = wV.Color3.White(),
      CP = wV.Color3.BlackReadOnly;

    function lP(VV) {
      switch (VV) {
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

    function EP(VV, XV, PV) {
      if (XV < sP.r) return 0;
      const tV = sP.r,
        pV = VV * PV / (1 - sP.r) + XV - 2 * sP.r,
        fV = pV * pV - 4 * tV * (sP.r - XV);
      return sV.Clamp((-pV + Math.sqrt(fV)) / (2 * tV), 0, 1)
    }

    function OP(VV) {
      const XV = VV.diffuseColor.toLinearSpace(VV.xJ().QL().useExactSrgbConversions).scale(.5),
        PV = VV.alpha,
        tV = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new BV.n(0, 1),
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new BV.n(0, .1),
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new BV.n(0, .1),
            pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new BV.n(1300, .1);
          return function(VV, XV, PV, tV, pV) {
            return (1 - VV) * (1 - VV) * (1 - VV) * XV + 3 * (1 - VV) * (1 - VV) * VV * PV + 3 * (1 - VV) * VV * VV * tV + VV * VV * VV * pV
          }(Math.pow(VV / pV.x, .333333), XV.y, PV.y, tV.y, pV.y)
        }(sV.Clamp(VV.specularPower, 0, YP));
      return {
        baseColorFactor: [XV.r, XV.g, XV.b, PV],
        metallicFactor: 0,
        roughnessFactor: tV
      }
    }

    function FP(VV, XV) {
      XV.needAlphaBlending() ? VV.alphaMode = "BLEND" : XV.needAlphaTesting() && (VV.alphaMode = "MASK", VV.alphaCutoff = XV.alphaCutOff)
    }

    function KP(VV, XV, PV) {
      const tV = new Uint8Array(VV * XV * 4);
      for (let pV = 0; pV < tV.length; pV += 4) tV[pV] = tV[pV + 1] = tV[pV + 2] = tV[pV + 3] = 255;
      return CV.e.CreateRGBATexture(tV, VV, XV, PV)
    }

    function rP(VV) {
      if (VV instanceof Uint8Array) {
        const XV = VV.length,
          PV = new Float32Array(VV.length);
        for (let tV = 0; tV < XV; ++tV) PV[tV] = VV[tV] / 255;
        return PV
      }
      if (VV instanceof Float32Array) return VV;
      throw new Error("Unsupported pixel format!")
    }
    class WP {
      constructor(VV) {
        this._exporter = VV, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(VV) {
        return VV ? this._textureMap.get(VV.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(VV, XV) {
        const PV = OP(VV),
          tV = {
            name: VV.name
          };
        if (null == VV.backFaceCulling || VV.backFaceCulling || (VV.twoSidedLighting || pV.Tools.Warn(VV.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), tV.doubleSided = !0), XV) {
          const XV = [],
            pV = VV.diffuseTexture;
          pV && XV.push(this.exportTextureAsync(pV).then((VV => {
            VV && (PV.baseColorTexture = VV)
          })));
          const fV = VV.bumpTexture;
          fV && XV.push(this.exportTextureAsync(fV).then((VV => {
            VV && (tV.normalTexture = VV, 1 !== fV.level && (tV.normalTexture.scale = fV.level))
          })));
          const IV = VV.emissiveTexture;
          IV && (tV.emissiveFactor = [1, 1, 1], XV.push(this.exportTextureAsync(IV).then((VV => {
            VV && (tV.emissiveTexture = VV)
          }))));
          const SV = VV.ambientTexture;
          SV && XV.push(this.exportTextureAsync(SV).then((VV => {
            if (VV) {
              const XV = {
                index: VV.index
              };
              tV.occlusionTexture = XV
            }
          }))), XV.length > 0 && (this._exporter._materialNeedsUVsSet.add(VV), await Promise.all(XV))
        }(VV.alpha < 1 || VV.opacityTexture) && (VV.alphaMode === lV.c.ALPHA_COMBINE ? tV.alphaMode = "BLEND" : pV.Tools.Warn(VV.name + ": glTF 2.0 does not support alpha mode: " + VV.alphaMode.toString())), VV.emissiveColor && !VV.emissiveColor.equalsWithEpsilon(CP, eP) && (tV.emissiveFactor = VV.emissiveColor.lfV()), tV.pbrMetallicRoughness = PV, FP(tV, VV), await this._finishMaterialAsync(tV, VV);
        const fV = this._exporter._materials;
        return fV.push(tV), fV.length - 1
      }
      async _finishMaterialAsync(VV, XV) {
        const PV = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", VV, XV),
          tV = [];
        for (const pV of PV) tV.push(this.exportTextureAsync(pV));
        await Promise.all(tV), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", VV, XV)
      }
      _resizeTexturesToSameDimensions(VV, XV, PV) {
        const tV = VV ? VV.getSize() : {
            width: 0,
            height: 0
          },
          pV = XV ? XV.getSize() : {
            width: 0,
            height: 0
          };
        let fV, IV;
        return tV.width < pV.width ? (fV = VV && VV instanceof UV.b ? YV.i.CreateResizedCopy(VV, pV.width, pV.height, !0) : KP(pV.width, pV.height, PV), IV = XV) : tV.width > pV.width ? (IV = XV && XV instanceof UV.b ? YV.i.CreateResizedCopy(XV, tV.width, tV.height, !0) : KP(tV.width, tV.height, PV), fV = VV) : (fV = VV, IV = XV), {
          texture1: fV,
          texture2: IV
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(VV, XV, PV) {
        const tV = new Array;
        if (!VV && !XV) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const pV = VV ? VV.xJ() : XV ? XV.xJ() : null;
        if (pV) {
          const fV = this._resizeTexturesToSameDimensions(VV, XV, pV),
            IV = fV.texture1?.getSize();
          let SV, gV;
          const jV = IV.width,
            ZV = IV.height,
            cV = await fV.texture1.readPixels(),
            bV = await fV.texture2.readPixels();
          if (!cV) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (SV = rP(cV), !bV) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          gV = rP(bV);
          const kV = gV.byteLength,
            LV = new Uint8Array(kV),
            TV = new Uint8Array(kV),
            nV = 4,
            eV = new wV.Color3(0, 0, 0);
          let sV = 0,
            YV = 0;
          for (let VV = 0; VV < ZV; ++VV)
            for (let XV = 0; XV < jV; ++XV) {
              const tV = (jV * VV + XV) * nV,
                IV = {
                  diffuseColor: new wV.Color3(SV[tV], SV[tV + 1], SV[tV + 2]).toLinearSpace(pV.QL().useExactSrgbConversions).multiply(PV.diffuseColor),
                  specularColor: new wV.Color3(gV[tV], gV[tV + 1], gV[tV + 2]).toLinearSpace(pV.QL().useExactSrgbConversions).multiply(PV.specularColor),
                  glossiness: gV[tV + 3] * PV.glossiness
                },
                ZV = this._convertSpecularGlossinessToMetallicRoughness(IV);
              eV.r = Math.max(eV.r, ZV.baseColor.r), eV.g = Math.max(eV.g, ZV.baseColor.g), eV.b = Math.max(eV.b, ZV.baseColor.b), sV = Math.max(sV, ZV.metallic), YV = Math.max(YV, ZV.roughness), TV[tV] = 255 * ZV.baseColor.r, TV[tV + 1] = 255 * ZV.baseColor.g, TV[tV + 2] = 255 * ZV.baseColor.b, TV[tV + 3] = fV.texture1.hasAlpha ? 255 * SV[tV + 3] : 255, LV[tV] = 0, LV[tV + 1] = 255 * ZV.roughness, LV[tV + 2] = 255 * ZV.metallic, LV[tV + 3] = 255
            }
          const UV = {
            baseColor: eV,
            metallic: sV,
            roughness: YV
          };
          let CV = !1,
            lV = !1;
          for (let VV = 0; VV < ZV; ++VV)
            for (let XV = 0; XV < jV; ++XV) {
              const PV = (jV * VV + XV) * nV;
              TV[PV] /= UV.baseColor.r > eP ? UV.baseColor.r : 1, TV[PV + 1] /= UV.baseColor.g > eP ? UV.baseColor.g : 1, TV[PV + 2] /= UV.baseColor.b > eP ? UV.baseColor.b : 1;
              const tV = wV.Color3.FromInts(TV[PV], TV[PV + 1], TV[PV + 2]).toGammaSpace(pV.QL().useExactSrgbConversions);
              TV[PV] = 255 * tV.r, TV[PV + 1] = 255 * tV.g, TV[PV + 2] = 255 * tV.b, tV.equalsWithEpsilon(UP, eP) || (lV = !0), LV[PV + 1] /= UV.roughness > eP ? UV.roughness : 1, LV[PV + 2] /= UV.metallic > eP ? UV.metallic : 1;
              wV.Color3.FromInts(255, LV[PV + 1], LV[PV + 2]).equalsWithEpsilon(UP, eP) || (CV = !0)
            }
          return CV && tV.push((0, EV.EncodeImageAsync)(LV, jV, ZV).then((VV => {
            UV.metallicRoughnessTextureData = VV
          }))), lV && tV.push((0, EV.EncodeImageAsync)(TV, jV, ZV).then((VV => {
            UV.baseColorTextureData = VV
          }))), await Promise.all(tV).then((() => UV))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(VV) {
        const XV = this._getPerceivedBrightness(VV.diffuseColor),
          PV = this._getPerceivedBrightness(VV.specularColor),
          tV = 1 - this._getMaxComponent(VV.specularColor),
          pV = EP(XV, PV, tV),
          fV = VV.diffuseColor.scale(tV / (1 - sP.r) / Math.max(1 - pV, eP)),
          IV = VV.specularColor.subtract(sP.scale(1 - pV)).scale(1 / Math.max(pV, eP));
        let SV = wV.Color3.Lerp(fV, IV, pV * pV);
        SV = SV.clampToRef(0, 1, SV);
        return {
          baseColor: SV,
          metallic: pV,
          roughness: 1 - VV.glossiness
        }
      }
      _getPerceivedBrightness(VV) {
        return Math.sqrt(.299 * VV.r * VV.r + .587 * VV.g * VV.g + .114 * VV.b * VV.b)
      }
      _getMaxComponent(VV) {
        return Math.max(VV.r, Math.max(VV.g, VV.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        const jV = [],
          ZV = {
            baseColor: VV,
            metallic: XV,
            roughness: PV
          };
        if (gV)
          if (IV instanceof HX) {
            if (IV.geometryOpacityTexture) {
              const VV = tV && tV.getInternalTexture() ? tV.getInternalTexture().uniqueId : 0,
                XV = IV.geometryOpacityTexture && IV.geometryOpacityTexture.getInternalTexture() ? IV.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                PV = Number(`${VV}${XV}`),
                pV = this._textureMap.get(PV);
              pV ? SV.baseColorTexture = pV : jV.push(IP("baseColorOpacityTexture", jP(tV ? SP(tV, 0) : gP(1), tV ? SP(tV, 1) : gP(1), tV ? SP(tV, 2) : gP(1), SP(IV.geometryOpacityTexture, 0)), IV.xJ()).then((async VV => {
                const XV = await this.exportTextureAsync(VV, PV);
                XV && (SV.baseColorTexture = XV)
              })))
            } else tV && jV.push(this.exportTextureAsync(tV).then((VV => {
              VV && (SV.baseColorTexture = VV)
            })));
            if (IV._useMetallicFromMetallicTextureBlue && pV) jV.push(this.exportTextureAsync(pV).then((VV => {
              VV && (SV.metallicRoughnessTexture = VV)
            })));
            else if (fV || pV) {
              const VV = pV && pV.getInternalTexture() ? pV.getInternalTexture().uniqueId : 0,
                XV = fV && fV.getInternalTexture() ? fV.getInternalTexture().uniqueId : 0,
                PV = Number(`${VV}${XV}`),
                tV = this._textureMap.get(PV);
              tV ? SV.metallicRoughnessTexture = tV : jV.push(IP("MetalRoughTexture", jP(IV.ambientOcclusionTexture ? SP(IV.ambientOcclusionTexture, 0) : gP(1), fV ? SP(fV, 0) : gP(1), pV ? SP(pV, 0) : gP(1)), IV.xJ()).then((async VV => {
                const XV = await this.exportTextureAsync(VV, PV);
                XV && (SV.metallicRoughnessTexture = XV)
              })))
            }
          } else tV && jV.push(this.exportTextureAsync(tV).then((VV => {
            VV && (SV.baseColorTexture = VV)
          }))), pV && jV.push(this.exportTextureAsync(pV).then((VV => {
            VV && (SV.metallicRoughnessTexture = VV)
          })));
        return jV.length > 0 && (this._exporter._materialNeedsUVsSet.add(IV), await Promise.all(jV)), ZV
      }
      _getTextureSampler(VV) {
        const XV = {};
        if (!VV || !(VV instanceof UV.b)) return XV;
        const PV = this._getGLTFTextureWrapMode(VV.wrapU);
        10497 !== PV && (XV.wrapS = PV);
        const tV = this._getGLTFTextureWrapMode(VV.wrapV);
        switch (10497 !== tV && (XV.wrapT = tV), VV.samplingMode) {
          case UV.b.LINEAR_LINEAR:
            XV.magFilter = 9729, XV.minFilter = 9729;
            break;
          case UV.b.LINEAR_NEAREST:
            XV.magFilter = 9729, XV.minFilter = 9728;
            break;
          case UV.b.NEAREST_LINEAR:
            XV.magFilter = 9728, XV.minFilter = 9729;
            break;
          case UV.b.NEAREST_LINEAR_MIPLINEAR:
            XV.magFilter = 9728, XV.minFilter = 9987;
            break;
          case UV.b.NEAREST_NEAREST:
            XV.magFilter = 9728, XV.minFilter = 9728;
            break;
          case UV.b.NEAREST_LINEAR_MIPNEAREST:
            XV.magFilter = 9728, XV.minFilter = 9985;
            break;
          case UV.b.LINEAR_NEAREST_MIPNEAREST:
            XV.magFilter = 9729, XV.minFilter = 9984;
            break;
          case UV.b.LINEAR_NEAREST_MIPLINEAR:
            XV.magFilter = 9729, XV.minFilter = 9986;
            break;
          case UV.b.NEAREST_NEAREST_MIPLINEAR:
            XV.magFilter = 9728, XV.minFilter = 9986;
            break;
          case UV.b.LINEAR_LINEAR_MIPLINEAR:
            XV.magFilter = 9729, XV.minFilter = 9987;
            break;
          case UV.b.LINEAR_LINEAR_MIPNEAREST:
            XV.magFilter = 9729, XV.minFilter = 9985;
            break;
          case UV.b.NEAREST_NEAREST_MIPNEAREST:
            XV.magFilter = 9728, XV.minFilter = 9984
        }
        return XV
      }
      _getGLTFTextureWrapMode(VV) {
        switch (VV) {
          case UV.b.WRAP_ADDRESSMODE:
            return 10497;
          case UV.b.CLAMP_ADDRESSMODE:
            return 33071;
          case UV.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return pV.Tools.Error(`Unsupported Texture Wrap Mode ${VV}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(VV, XV, PV) {
        const tV = {
            diffuseColor: VV._albedoColor,
            specularColor: VV._reflectivityColor,
            glossiness: VV._microSurface
          },
          pV = VV._albedoTexture,
          fV = VV._reflectivityTexture,
          IV = VV._useMicroSurfaceFromReflectivityMapAlpha;
        if (fV && !IV) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((pV || fV) && PV) {
          this._exporter._materialNeedsUVsSet.add(VV);
          const PV = this._exportTextureSampler(pV || fV),
            IV = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(pV, fV, tV),
            SV = this._exporter._textures;
          if (IV.baseColorTextureData) {
            const VV = await this._exportImageAsync(`baseColor${SV.length}`, IV.baseColorTextureData);
            XV.baseColorTexture = this._exportTextureInfo(VV, PV, pV?.coordinatesIndex)
          }
          if (IV.metallicRoughnessTextureData) {
            const VV = await this._exportImageAsync(`metallicRoughness${SV.length}`, IV.metallicRoughnessTextureData);
            XV.metallicRoughnessTexture = this._exportTextureInfo(VV, PV, fV?.coordinatesIndex)
          }
          return IV
        }
        return this._convertSpecularGlossinessToMetallicRoughness(tV)
      }
      async exportPBRMaterialAsync(VV, XV) {
        const PV = {},
          tV = {
            name: VV.name
          },
          pV = VV.isMetallicWorkflow();
        if (pV) {
          const XV = VV._albedoColor,
            tV = VV.alpha;
          XV && (PV.baseColorFactor = [XV.r, XV.g, XV.b, tV])
        }
        const fV = pV ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(VV._albedoColor, VV._metallic, VV._roughness, VV._albedoTexture, VV._metallicTexture, VV._metallicTexture, VV, PV, XV) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(VV, PV, XV);
        await this._setMetallicRoughnessPbrMaterialAsync(fV, VV, tV, PV, XV), await this._finishMaterialAsync(tV, VV);
        const IV = this._exporter._materials;
        return IV.push(tV), IV.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(VV, XV, PV, tV, fV) {
        if (FP(PV, XV), VV.baseColor.equalsWithEpsilon(UP, eP) && sV.WithinEpsilon(XV.alpha, 1, eP) || (tV.baseColorFactor = [VV.baseColor.r, VV.baseColor.g, VV.baseColor.b, XV.alpha]), null != VV.metallic && 1 !== VV.metallic && (tV.metallicFactor = VV.metallic), null != VV.roughness && 1 !== VV.roughness && (tV.roughnessFactor = VV.roughness), null == XV.backFaceCulling || XV.backFaceCulling || (XV._twoSidedLighting || pV.Tools.Warn(XV.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), PV.doubleSided = !0), fV) {
          const VV = [],
            pV = XV instanceof CX ? XV._bumpTexture : XV.geometryNormalTexture;
          pV && VV.push(this.exportTextureAsync(pV).then((VV => {
            VV && (PV.normalTexture = VV, 1 !== pV.level && (PV.normalTexture.scale = pV.level))
          })));
          const fV = XV instanceof CX ? XV._ambientTexture : XV.ambientOcclusionTexture;
          fV && VV.push(new Promise((async VV => {
            if (XV instanceof HX && tV.metallicRoughnessTexture) {
              const XV = this._exportTextureSampler(fV),
                PV = this._exporter._textures[tV.metallicRoughnessTexture.index].source,
                pV = this._exportTextureInfo(PV, XV, fV.coordinatesIndex);
              return this._textureMap.set(fV.uniqueId, pV), this._exporter._extensionsPostExportTextures("exporter", pV, fV), VV(pV)
            }
            return VV(await this.exportTextureAsync(fV))
          })).then((async VV => {
            if (VV) {
              const tV = {
                index: VV.index,
                texCoord: VV.texCoord,
                extensions: VV.extensions
              };
              PV.occlusionTexture = tV, tV.strength = XV instanceof CX ? XV._ambientTextureStrength : XV.ambientOcclusionTexture.level
            }
          })));
          const IV = XV instanceof CX ? XV._emissiveTexture : XV.emissionColorTexture;
          IV && VV.push(this.exportTextureAsync(IV).then((VV => {
            VV && (PV.emissiveTexture = VV)
          }))), VV.length > 0 && (this._exporter._materialNeedsUVsSet.add(XV), await Promise.all(VV))
        }
        const IV = XV instanceof CX ? XV._emissiveColor : XV.emissionColor;
        IV.equalsWithEpsilon(CP, eP) || (PV.emissiveFactor = IV.lfV()), PV.pbrMetallicRoughness = tV
      }
      async exportOpenPBRMaterialAsync(VV, XV) {
        const PV = {},
          tV = {
            name: VV.name
          },
          pV = VV.baseColor,
          fV = VV.geometryOpacity;
        pV && (PV.baseColorFactor = [pV.r, pV.g, pV.b, fV]);
        const IV = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(VV.baseColor, VV.baseMetalness, VV.specularRoughness, VV.baseColorTexture, VV.baseMetalnessTexture, VV.specularRoughnessTexture, VV, PV, XV);
        await this._setMetallicRoughnessPbrMaterialAsync(IV, VV, tV, PV, XV), await this._finishMaterialAsync(tV, VV);
        const SV = this._exporter._materials;
        return SV.push(tV), SV.length - 1
      }
      async exportTextureAsync(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = this._textureMap.get(XV ?? VV.uniqueId);
        if (PV) return PV;
        const tV = this._exportTextureSampler(VV),
          pV = await this._exportTextureImageAsync(VV);
        return PV = this._exportTextureInfo(pV, tV, VV.coordinatesIndex), this._textureMap.set(XV ?? VV.uniqueId, PV), this._exporter._extensionsPostExportTextures("exporter", PV, VV), PV
      }
      async _exportTextureImageAsync(VV) {
        const XV = VV.mimeType ?? "none",
          PV = this._internalTextureToImage,
          tV = VV.getInternalTexture().uniqueId;
        PV[tV] = PV[tV] || {};
        let fV = PV[tV][XV];
        return void 0 === fV && (fV = (async () => {
          const PV = await nP(VV);
          if (PV && lP(PV.mimeType) && ("none" === XV || PV.mimeType === XV)) return await this._exportImageAsync(VV.name, new Blob([PV.data], {
            type: PV.mimeType
          }));
          let tV = "image/png";
          "none" !== XV && (lP(XV) ? tV = XV : (tV = "image/png", pV.Tools.Warn(`Unsupported media type: ${XV}. Exporting texture as PNG.`)));
          const fV = VV.getSize(),
            IV = await (0, YV.f)(VV),
            SV = await (0, EV.EncodeImageAsync)(IV, fV.width, fV.height, tV);
          return await this._exportImageAsync(VV.name, SV)
        })(), PV[tV][XV] = fV), await fV
      }
      async _exportImageAsync(VV, XV) {
        const PV = this._exporter._images;
        let tV;
        if (this._exporter._shouldUseGlb) {
          tV = {
            name: VV,
            mimeType: XV.type,
            bufferView: void 0
          };
          const PV = await XV.arrayBuffer(),
            pV = this._exporter._bufferManager.createBufferView(new Uint8Array(PV));
          this._exporter._bufferManager.setBufferView(tV, pV)
        } else {
          const fV = VV.replace(/\.\/|\/|\.\\|\\/g, "_"),
            IV = function(VV) {
              switch (VV) {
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
            }(XV.type);
          let SV = fV + IV;
          PV.some((VV => VV.uri === SV)) && (SV = `${fV}_${pV.Tools.RandomId()}${IV}`), tV = {
            name: VV,
            uri: SV
          }, this._exporter._imageData[SV] = XV
        }
        return PV.push(tV), PV.length - 1
      }
      _exportTextureInfo(VV, XV, PV) {
        const tV = this._exporter._textures;
        let pV = tV.findIndex((PV => PV.sampler == XV && PV.source === VV)); - 1 === pV && (pV = tV.length, tV.push({
          source: VV,
          sampler: XV
        }));
        const fV = {
          index: pV
        };
        return PV && (fV.texCoord = PV), fV
      }
      _exportTextureSampler(VV) {
        const XV = this._getTextureSampler(VV),
          PV = this._exporter._samplers,
          tV = PV.findIndex((VV => VV.minFilter === XV.minFilter && VV.magFilter === XV.magFilter && VV.wrapS === XV.wrapS && VV.wrapT === XV.wrapT));
        return -1 !== tV ? tV : (PV.push(XV), PV.length - 1)
      }
    }
    var dP = PV(43405),
      aP = PV(43542);
    (0, aP.d)();
    var iP = PV(39975);
    const zP = tV.Matrix.Compose(new tV.hL(-1, 1, 1), tV.Quaternion.Identity(), tV.hL.Zero());

    function uP(VV, XV) {
      if (!(VV instanceof cV.c)) return !1;
      if (XV) {
        if (!VV.getWorldMatrix().equalsWithEpsilon(tV.Matrix.IdentityReadOnly, iP.e)) return !1
      } else {
        if (!VV.getWorldMatrix().multiplyToRef(zP, tV.TmpVectors.Matrix[0]).equalsWithEpsilon(tV.Matrix.IdentityReadOnly, iP.e)) return !1
      }
      return !(VV instanceof bV.c && VV.geometry)
    }
    const vP = tV.hL.ZeroReadOnly,
      DP = tV.Quaternion.Identity(),
      BP = tV.hL.OneReadOnly,
      QP = new tV.hL(-1, 1, 1);

    function oP(VV, XV) {
      const {
        byteOffset: PV,
        byteStride: tV,
        type: pV,
        normalized: fV
      } = VV, IV = VV.getSize(), SV = XV.reduce(((VV, XV) => XV.getTotalVertices() > VV ? XV.getTotalVertices() : VV), -Number.MAX_VALUE);
      return {
        byteOffset: PV,
        byteStride: tV,
        componentCount: IV,
        type: pV,
        count: SV * IV,
        normalized: fV,
        totalVertices: SV,
        kind: VV.getKind()
      }
    }

    function hP(VV) {
      switch (VV) {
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

    function qP(VV) {
      switch (VV) {
        case ZV.e.PositionKind:
        case ZV.e.NormalKind:
        case ZV.e.TangentKind:
        case ZV.e.ColorKind:
        case ZV.e.MatricesIndicesKind:
        case ZV.e.MatricesIndicesExtraKind:
        case ZV.e.MatricesWeightsKind:
        case ZV.e.MatricesWeightsExtraKind:
        case ZV.e.UVKind:
        case ZV.e.UV2Kind:
        case ZV.e.UV3Kind:
        case ZV.e.UV4Kind:
        case ZV.e.UV5Kind:
        case ZV.e.UV6Kind:
          return !0
      }
      return !1
    }

    function GP(VV) {
      const XV = Math.sqrt(VV.x * VV.x + VV.y * VV.y + VV.z * VV.z);
      XV > 0 && (VV.x /= XV, VV.y /= XV, VV.z /= XV)
    }

    function JP(VV) {
      return VV.x *= -1, VV
    }

    function NP(VV) {
      if (VV.x * VV.x + VV.y * VV.y > .5) {
        const XV = Math.abs(VV.x),
          PV = Math.abs(VV.y);
        if (XV > PV) {
          const PV = Math.sign(VV.x);
          VV.x = XV, VV.y *= -PV, VV.z *= -PV, VV.w *= PV
        } else {
          const XV = Math.sign(VV.y);
          VV.x *= -XV, VV.y = PV, VV.z *= XV, VV.w *= -XV
        }
      } else {
        const XV = Math.abs(VV.z),
          PV = Math.abs(VV.w);
        if (XV > PV) {
          const PV = Math.sign(VV.z);
          VV.x *= -PV, VV.y *= PV, VV.z = XV, VV.w *= -PV
        } else {
          const XV = Math.sign(VV.w);
          VV.x *= XV, VV.y *= -XV, VV.z *= -XV, VV.w = PV
        }
      }
      return VV
    }

    function RP(VV) {
      VV.IPV(-VV.z, VV.w, VV.x, -VV.y)
    }

    function MP(VV, XV) {
      const PV = tV.hL.FromArrayToRef(XV.translation || [0, 0, 0], 0, tV.TmpVectors.hL[0]),
        pV = tV.Quaternion.FromArrayToRef(XV.rotation || [0, 0, 0, 1], 0, tV.TmpVectors.Quaternion[0]),
        fV = tV.Matrix.ComposeToRef(BP, pV, PV, tV.TmpVectors.Matrix[0]),
        IV = tV.hL.FromArrayToRef(VV.translation || [0, 0, 0], 0, tV.TmpVectors.hL[2]),
        SV = tV.Quaternion.FromArrayToRef(VV.rotation || [0, 0, 0, 1], 0, tV.TmpVectors.Quaternion[1]),
        gV = tV.Matrix.ComposeToRef(BP, SV, IV, tV.TmpVectors.Matrix[1]);
      fV.multiplyToRef(gV, gV), gV.decompose(void 0, pV, PV), PV.equalsWithEpsilon(vP, iP.e) ? delete XV.translation : XV.translation = PV.lfV(), pV.equalsWithEpsilon(DP, iP.e) ? delete XV.rotation : XV.rotation = pV.lfV(), XV.scale && delete XV.scale
    }

    function AP(VV, XV) {
      if (!(XV instanceof cV.c)) return !1;
      if (!(1 === XV.getChildren().length && 0 === VV.getChildren().length && VV.parent === XV)) return !1;
      const PV = VV.xJ(),
        tV = VV instanceof aP.h && !PV.useRightHandedSystem ? QP : BP;
      return !!XV.Ec.equalsWithEpsilon(tV, iP.e) || (KV.d.Warn(`Cannot collapse node ${VV.name} into parent node ${XV.name} with modified scaling.`), !1)
    }

    function yP(VV) {
      if (VV instanceof Array) {
        const XV = new Float32Array(VV);
        return new Uint8Array(XV.buffer, XV.byteOffset, XV.byteLength)
      }
      return ArrayBuffer.isView(VV) ? new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength) : new Uint8Array(VV)
    }

    function xP(VV, XV) {
      for (const [PV, tV] of Object.entries(VV)) {
        const pV = XV[PV];
        (Array.isArray(tV) && Array.isArray(pV) && HP(tV, pV) || tV === pV) && delete VV[PV]
      }
      return VV
    }

    function HP(VV, XV) {
      return VV.length === XV.length && VV.every(((VV, PV) => VV === XV[PV]))
    }
    const mP = new Map([
      [Int8Array, (VV, XV, PV) => VV.setInt8(XV, PV)],
      [Uint8Array, (VV, XV, PV) => VV.setUint8(XV, PV)],
      [Uint8ClampedArray, (VV, XV, PV) => VV.setUint8(XV, PV)],
      [Int16Array, (VV, XV, PV) => VV.setInt16(XV, PV, !0)],
      [Uint16Array, (VV, XV, PV) => VV.setUint16(XV, PV, !0)],
      [Int32Array, (VV, XV, PV) => VV.setInt32(XV, PV, !0)],
      [Uint32Array, (VV, XV, PV) => VV.setUint32(XV, PV, !0)],
      [Float32Array, (VV, XV, PV) => VV.setFloat32(XV, PV, !0)],
      [Float64Array, (VV, XV, PV) => VV.setFloat64(XV, PV, !0)]
    ]);
    class Vt {
      writeTypedArray(VV) {
        this._checkGrowBuffer(VV.byteLength);
        const XV = mP.get(VV.constructor);
        for (let PV = 0; PV < VV.length; PV++) XV(this._dataView, this._byteOffset, VV[PV]), this._byteOffset += VV.BYTES_PER_ELEMENT
      }
      constructor(VV) {
        this._data = new Uint8Array(VV), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(VV) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, VV), this._byteOffset++
      }
      writeInt8(VV) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, VV), this._byteOffset++
      }
      writeInt16(VV) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, VV, !0), this._byteOffset += 2
      }
      writeUInt16(VV) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, VV, !0), this._byteOffset += 2
      }
      writeInt32(VV) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, VV, !0), this._byteOffset += 4
      }
      writeUInt32(VV) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, VV, !0), this._byteOffset += 4
      }
      writeFloat32(VV) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, VV, !0), this._byteOffset += 4
      }
      writeFloat64(VV) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, VV, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(VV) {
        const XV = this.byteOffset + VV;
        if (XV > this._data.byteLength) {
          const VV = new Uint8Array(2 * XV);
          VV.set(this._data), this._data = VV, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Xt(VV) {
      return VV % 4 === 0 ? 4 : VV % 2 === 0 ? 2 : 1
    }
    class Pt {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(VV) {
        let XV = 0;
        this._bufferViewToData.forEach((VV => {
          XV += VV.byteLength
        }));
        const PV = new Vt(XV),
          tV = Array.from(this._bufferViewToData.keys()).sort(((VV, XV) => Xt(XV.byteLength) - Xt(VV.byteLength)));
        for (const pV of tV) {
          pV.byteOffset = PV.byteOffset, VV.push(pV);
          const XV = VV.length - 1,
            tV = this.getPropertiesWithBufferView(pV);
          for (const VV of tV) VV.bufferView = XV;
          PV.writeTypedArray(this._bufferViewToData.get(pV)), this._bufferViewToData.delete(pV)
        }
        return PV.getOutputData()
      }
      createBufferView(VV, XV) {
        const PV = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: VV.byteLength,
          byteStride: XV
        };
        return this._bufferViewToData.set(PV, VV), PV
      }
      createAccessor(VV, XV, PV, tV, pV, fV, IV) {
        this._verifyBufferView(VV);
        const SV = {
          bufferView: void 0,
          componentType: PV,
          count: tV,
          type: XV,
          min: fV?.min,
          max: fV?.max,
          normalized: IV,
          byteOffset: pV
        };
        return this.setBufferView(SV, VV), this._accessorToBufferView.set(SV, VV), SV
      }
      setBufferView(VV, XV) {
        this._verifyBufferView(XV);
        this.getPropertiesWithBufferView(XV).push(VV)
      }
      removeBufferView(VV) {
        const XV = this.getPropertiesWithBufferView(VV);
        for (const PV of XV) void 0 !== PV.bufferView && delete PV.bufferView;
        this._bufferViewToData.delete(VV), this._bufferViewToProperties.delete(VV), this._accessorToBufferView.forEach(((XV, PV) => {
          XV === VV && (void 0 !== PV.byteOffset && delete PV.byteOffset, this._accessorToBufferView.delete(PV))
        }))
      }
      getBufferView(VV) {
        const XV = this._accessorToBufferView.get(VV);
        return this._verifyBufferView(XV), XV
      }
      getPropertiesWithBufferView(VV) {
        return this._verifyBufferView(VV), this._bufferViewToProperties.set(VV, this._bufferViewToProperties.get(VV) ?? []), this._bufferViewToProperties.get(VV)
      }
      getData(VV) {
        return this._verifyBufferView(VV), this._bufferViewToData.get(VV)
      }
      _verifyBufferView(VV) {
        if (void 0 === VV || !this._bufferViewToData.has(VV)) throw new Error(`BufferView ${VV} not found in BufferManager.`)
      }
    }
    var tt = PV(43544);
    (0, tt.g)();
    var pt = PV(43762);
    (0, pt.g)();
    var ft = PV(43591),
      It = PV(44199);
    (0, It.h)();
    let St = (() => {
      var VV;
      let XV, PV, tV = [],
        pV = [],
        fV = [],
        IV = [];
      return VV = class {
        get influence() {
          return this._influence
        }
        set influence(VV) {
          if (this._influence === VV) return;
          const XV = this._influence;
          this._influence = VV, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === XV || 0 === VV)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(VV) {
          this._animationPropertiesOverride = VV
        }
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = VV, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new VP.b, this._onDataLayoutChanged = new VP.b, this.id = (0, OV.k)(this, tV, void 0), this.morphTargetManager = ((0, OV.k)(this, pV), (0, OV.k)(this, fV, null)), this._animationPropertiesOverride = ((0, OV.k)(this, IV), null), this.id = VV, this.morphTargetManager = SV, this._scene = PV || TV.c.LastCreatedScene, this.influence = XV, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        HgV(VV) {
          const XV = this.hasPositions;
          this._positions = VV, XV !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(VV) {
          const XV = this.hasNormals;
          this._normals = VV, XV !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(VV) {
          const XV = this.hasTangents;
          this._tangents = VV, XV !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(VV) {
          const XV = this.hasUVs;
          this._uvs = VV, XV !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(VV) {
          const XV = this.hasUV2s;
          this._uv2s = VV, XV !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(VV) {
          const XV = this.hasColors;
          this._colors = VV, XV !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const XV = lX.b.Clone((() => new VV(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return XV._positions = this._positions, XV._normals = this._normals, XV._tangents = this._tangents, XV._uvs = this._uvs, XV._uv2s = this._uv2s, XV._colors = this._colors, XV
        }
        serialize() {
          const VV = {};
          return VV.name = this.name, VV.influence = this.influence, null != this.id && (VV.id = this.id), VV.uniqueId = this.uniqueId, VV.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (VV.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (VV.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (VV.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (VV.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (VV.colors = Array.prototype.slice.call(this.getColors())), lX.b.AppendSerializedAnimations(this, VV), VV
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(XV, PV) {
          let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const pV = new VV(XV.name, XV.influence, PV, tV);
          if (pV.HgV(XV.positions), null != XV.id && (pV.id = XV.id), XV.normals && pV.setNormals(XV.normals), XV.tangents && pV.setTangents(XV.tangents), XV.uvs && pV.setUVs(XV.uvs), XV.uv2s && pV.setUV2s(XV.uv2s), XV.colors && pV.setColors(XV.colors), XV.animations) {
            for (let VV = 0; VV < XV.animations.length; VV++) {
              const PV = XV.animations[VV],
                tV = (0, hX.d)("BABYLON.Animation");
              tV && pV.animations.push(tV.Parse(PV))
            }
            XV.autoAnimate && PV && PV.beginAnimation(pV, XV.autoAnimateFrom, XV.autoAnimateTo, XV.autoAnimateLoop, XV.autoAnimateSpeed || 1)
          }
          return pV
        }
        static FromMesh(XV, PV, tV) {
          PV || (PV = XV.name);
          const pV = new VV(PV, tV, XV.xJ(), XV.morphTargetManager);
          return pV.HgV(XV.getVerticesData(QV.k.PositionKind)), XV.isVerticesDataPresent(QV.k.NormalKind) && pV.setNormals(XV.getVerticesData(QV.k.NormalKind)), XV.isVerticesDataPresent(QV.k.TangentKind) && pV.setTangents(XV.getVerticesData(QV.k.TangentKind)), XV.isVerticesDataPresent(QV.k.UVKind) && pV.setUVs(XV.getVerticesData(QV.k.UVKind)), XV.isVerticesDataPresent(QV.k.UV2Kind) && pV.setUV2s(XV.getVerticesData(QV.k.UV2Kind)), XV.isVerticesDataPresent(QV.k.ColorKind) && pV.setColors(XV.getVerticesData(QV.k.ColorKind)), pV
        }
      }, (() => {
        const SV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        XV = [(0, FV.K)()], PV = [(0, FV.K)()], (0, OV.j)(null, null, XV, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: VV => "id" in VV,
            get: VV => VV.id,
            set: (VV, XV) => {
              VV.id = XV
            }
          },
          metadata: SV
        }, tV, pV), (0, OV.j)(null, null, PV, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: VV => "morphTargetManager" in VV,
            get: VV => VV.morphTargetManager,
            set: (VV, XV) => {
              VV.morphTargetManager = XV
            }
          },
          metadata: SV
        }, fV, IV), SV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: SV
        })
      })(), VV
    })();
    var gt, jt = PV(44257),
      Zt = PV(43582);
    ! function(VV) {
      VV[VV.INTANGENT = 0] = "INTANGENT", VV[VV.OUTTANGENT = 1] = "OUTTANGENT"
    }(gt || (gt = {}));
    class ct {
      static _IsTransformable(VV) {
        return VV && (VV instanceof cV.c || VV instanceof tt.e || VV instanceof Zt.e)
      }
      static _CreateNodeAnimation(VV, XV, PV, tV, fV) {
        if (this._IsTransformable(VV)) {
          const IV = [],
            SV = [],
            gV = XV.getKeys(),
            jV = ct._CalculateMinMaxKeyFrames(gV),
            ZV = ct._DeduceInterpolation(gV, PV, tV),
            cV = ZV.interpolationType,
            bV = ZV.shouldBakeAnimation;
          if (bV ? ct._CreateBakedAnimation(VV, XV, PV, jV.min, jV.max, XV.framePerSecond, fV, IV, SV, jV, tV) : "LINEAR" === cV || "STEP" === cV ? ct._CreateLinearOrStepAnimation(VV, XV, PV, IV, SV, tV) : "CUBICSPLINE" === cV ? ct._CreateCubicSplineAnimation(VV, XV, PV, IV, SV, tV) : ct._CreateBakedAnimation(VV, XV, PV, jV.min, jV.max, XV.framePerSecond, fV, IV, SV, jV, tV), IV.length && SV.length) {
            return {
              inputs: IV,
              outputs: SV,
              samplerInterpolation: cV,
              inputsMin: bV ? jV.min : pV.Tools.FloatRound(jV.min / XV.framePerSecond),
              inputsMax: bV ? jV.max : pV.Tools.FloatRound(jV.max / XV.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(VV) {
        let XV = null,
          PV = "VEC3",
          tV = !1;
        const fV = VV.targetProperty.split(".");
        switch (fV[0]) {
          case "Ec":
            XV = "scale";
            break;
          case "position":
            XV = "translation";
            break;
          case "rotation":
            PV = "VEC4", XV = "rotation";
            break;
          case "rotationQuaternion":
            PV = "VEC4", tV = !0, XV = "rotation";
            break;
          case "influence":
            PV = "SCALAR", XV = "weights";
            break;
          default:
            pV.Tools.Error(`Unsupported animatable property ${fV[0]}`)
        }
        return XV ? {
          animationChannelTargetPath: XV,
          dataAccessorType: PV,
          useQuaternion: tV
        } : (pV.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        let cV;
        if (ct._IsTransformable(VV) && VV.animations)
          for (const bV of VV.animations) {
            if (ZV && !ZV(bV)) continue;
            const pV = ct._DeduceAnimationInfo(bV);
            pV && (cV = {
              name: bV.name,
              samplers: [],
              channels: []
            }, ct._AddAnimation(`${bV.name}`, bV.hasRunningRuntimeAnimations ? XV : cV, VV, bV, pV.dataAccessorType, pV.animationChannelTargetPath, tV, fV, IV, SV, pV.useQuaternion, gV, jV), cV.samplers.length && cV.channels.length && PV.push(cV))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        let cV;
        if (VV instanceof jt.d) {
          const pV = VV.morphTargetManager;
          if (pV)
            for (let bV = 0; bV < pV.numTargets; ++bV) {
              const kV = pV.getTarget(bV);
              for (const LV of kV.animations) {
                if (ZV && !ZV(LV)) continue;
                const kV = new It.e(`${LV.name}`, "influence", LV.framePerSecond, LV.dataType, LV.Af, LV.enableBlending),
                  TV = [],
                  wV = LV.getKeys();
                for (let VV = 0; VV < wV.length; ++VV) {
                  const XV = wV[VV];
                  for (let VV = 0; VV < pV.numTargets; ++VV) VV == bV ? TV.push(XV) : TV.push({
                    frame: XV.frame,
                    value: 0
                  })
                }
                kV.setKeys(TV, !0);
                const nV = ct._DeduceAnimationInfo(kV);
                nV && (cV = {
                  name: kV.name,
                  samplers: [],
                  channels: []
                }, ct._AddAnimation(LV.name, LV.hasRunningRuntimeAnimations ? XV : cV, VV, kV, nV.dataAccessorType, nV.animationChannelTargetPath, tV, fV, IV, SV, nV.useQuaternion, gV, jV, pV.numTargets), cV.samplers.length && cV.channels.length && PV.push(cV))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
        let ZV;
        if (VV.animationGroups) {
          const cV = VV.animationGroups;
          for (const bV of cV) {
            const cV = new Map,
              kV = new Map,
              LV = new Set,
              TV = bV.to - bV.from;
            ZV = {
              name: bV.name,
              channels: [],
              samplers: []
            };
            for (let XV = 0; XV < bV.targetedAnimations.length; ++XV) {
              const jV = bV.targetedAnimations[XV],
                TV = jV.target,
                wV = jV.animation;
              if (gV && !gV(wV)) continue;
              const nV = SV.has(TV);
              if (this._IsTransformable(TV) || 1 === TV.length && this._IsTransformable(TV[0])) {
                const VV = ct._DeduceAnimationInfo(jV.animation);
                if (VV) {
                  const XV = this._IsTransformable(TV) ? TV : this._IsTransformable(TV[0]) ? TV[0] : null;
                  XV && ct._AddAnimation(`${wV.name}`, ZV, XV, wV, VV.dataAccessorType, VV.animationChannelTargetPath, PV, tV, pV, fV, VV.useQuaternion, IV, nV)
                }
              } else if (TV instanceof St || 1 === TV.length && TV[0] instanceof St) {
                if (ct._DeduceAnimationInfo(jV.animation)) {
                  const XV = TV instanceof St ? TV : TV[0];
                  if (XV) {
                    const PV = VV.morphTargetManagers.find((VV => {
                      for (let PV = 0; PV < VV.numTargets; ++PV)
                        if (VV.getTarget(PV) === XV) return !0;
                      return !1
                    }));
                    if (PV) {
                      const tV = VV.meshes.find((VV => VV.morphTargetManager === PV));
                      tV && (cV.has(tV) || cV.set(tV, new Map), cV.get(tV)?.set(XV, wV), LV.add(tV), kV.set(tV, wV))
                    }
                  }
                }
              }
            }
            LV.forEach((VV => {
              const XV = VV.morphTargetManager;
              let SV = null;
              const gV = [],
                jV = kV.get(VV).getKeys(),
                LV = jV.length;
              for (let PV = 0; PV < LV; ++PV)
                for (let tV = 0; tV < XV.numTargets; ++tV) {
                  const pV = XV.getTarget(tV),
                    fV = cV.get(VV);
                  if (fV) {
                    const XV = fV.get(pV);
                    XV ? (SV || (SV = new It.e(`${bV.name}_${VV.name}_MorphWeightAnimation`, "influence", XV.framePerSecond, It.e.ANIMATIONTYPE_FLOAT, XV.Af, XV.enableBlending)), gV.push(XV.getKeys()[PV])) : gV.push({
                      frame: bV.from + TV / LV * PV,
                      value: pV.influence,
                      inTangent: jV[0].inTangent ? 0 : void 0,
                      outTangent: jV[0].outTangent ? 0 : void 0
                    })
                  }
                }
              SV.setKeys(gV, !0);
              const wV = ct._DeduceAnimationInfo(SV);
              wV && ct._AddAnimation(`${bV.name}_${VV.name}_MorphWeightAnimation`, ZV, VV, SV, wV.dataAccessorType, wV.animationChannelTargetPath, PV, tV, pV, fV, wV.useQuaternion, IV, !1, XV?.numTargets)
            })), ZV.channels.length && ZV.samplers.length && (jV?.set(bV, XV.length), XV.push(ZV))
          }
        }
      }
      static _AddAnimation(VV, XV, PV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV) {
        const TV = ct._CreateNodeAnimation(PV, pV, IV, cV, bV);
        let wV, nV, eV, sV, YV, UV;
        if (TV) {
          if (LV) {
            let VV, XV = 0;
            const PV = [];
            for (; TV.inputs.length > 0;) VV = TV.inputs.shift(), XV % LV == 0 && PV.push(VV), XV++;
            TV.inputs = PV
          }
          const VV = SV.get(PV),
            pV = new Float32Array(TV.inputs);
          wV = gV.createBufferView(pV), nV = gV.createAccessor(wV, "SCALAR", 5126, TV.inputs.length, void 0, {
            min: [TV.inputsMin],
            max: [TV.inputsMax]
          }), ZV.push(nV), eV = ZV.length - 1;
          const jV = new tV.Quaternion,
            cV = new tV.hL,
            bV = new tV.hL,
            CV = PV instanceof tt.e,
            lV = hP(fV),
            EV = new Float32Array(TV.outputs.length * lV);
          TV.outputs.forEach((function(VV, XV) {
            let PV = VV;
            switch (IV) {
              case "translation":
                kV && (tV.hL.FromArrayToRef(VV, 0, bV), JP(bV), bV.toArray(PV));
                break;
              case "rotation":
                4 === VV.length ? tV.Quaternion.FromArrayToRef(VV, 0, jV) : (PV = new Array(4), tV.hL.FromArrayToRef(VV, 0, cV), tV.Quaternion.FromEulerVectorToRef(cV, jV)), kV && (NP(jV), CV && RP(jV)), jV.toArray(PV)
            }
            EV.set(PV, XV * lV)
          })), wV = gV.createBufferView(EV), nV = gV.createAccessor(wV, fV, 5126, TV.outputs.length), ZV.push(nV), sV = ZV.length - 1, YV = {
            interpolation: TV.samplerInterpolation,
            input: eV,
            output: sV
          }, XV.samplers.push(YV), UV = {
            sampler: XV.samplers.length - 1,
            target: {
              node: VV,
              path: IV
            }
          }, XV.channels.push(UV)
        }
      }
      static _CreateBakedAnimation(VV, XV, PV, fV, IV, SV, gV, jV, ZV, cV, bV) {
        let kV;
        const LV = tV.Quaternion.Identity();
        let TV, wV, nV, eV, sV, YV = null,
          UV = null;
        cV.min = pV.Tools.FloatRound(fV / SV);
        const CV = XV.getKeys();
        for (let tV = 0, lV = CV.length; tV < lV; ++tV) {
          if (wV = CV[tV], tV + 1 < lV)
            if (nV = CV[tV + 1], wV.value.equals && wV.value.equals(nV.value) || wV.value === nV.value) {
              if (0 !== tV) continue;
              sV = wV.frame
            } else sV = nV.frame;
          else {
            if (eV = CV[tV - 1], wV.value.equals && wV.value.equals(eV.value) || wV.value === eV.value) continue;
            sV = IV
          }
          if (sV)
            for (let tV = wV.frame; tV <= sV; tV += gV) {
              if (TV = pV.Tools.FloatRound(tV / SV), TV === YV) continue;
              YV = TV, UV = TV;
              const fV = {
                key: 0,
                repeatCount: 0,
                Af: XV.Af
              };
              kV = XV._interpolate(tV, fV), ct._SetInterpolatedValue(VV, kV, TV, XV, PV, LV, jV, ZV, bV)
            }
        }
        UV && (cV.max = UV)
      }
      static _ConvertFactorToVector3OrQuaternion(VV, XV, PV, fV, IV) {
        const SV = ct._GetBasePositionRotationOrScale(XV, fV, IV),
          gV = PV.targetProperty.split("."),
          jV = gV ? gV[1] : "",
          ZV = IV ? tV.Quaternion.FromArray(SV).normalize() : tV.hL.FromArray(SV);
        switch (jV) {
          case "x":
          case "y":
          case "z":
            ZV[jV] = VV;
            break;
          case "w":
            ZV.w = VV;
            break;
          default:
            pV.Tools.Error(`glTFAnimation: Unsupported component name "${jV}"!`)
        }
        return ZV
      }
      static _SetInterpolatedValue(VV, XV, PV, pV, fV, IV, SV, gV, jV) {
        let ZV;
        SV.push(PV), "weights" !== fV ? (pV.dataType === It.e.ANIMATIONTYPE_FLOAT && (XV = this._ConvertFactorToVector3OrQuaternion(XV, VV, pV, fV, jV)), "rotation" === fV ? (jV ? IV = XV : (ZV = XV, tV.Quaternion.RotationYawPitchRollToRef(ZV.y, ZV.x, ZV.z, IV)), gV.push(IV.lfV())) : (ZV = XV, gV.push(ZV.lfV()))) : gV.push([XV])
      }
      static _CreateLinearOrStepAnimation(VV, XV, PV, tV, pV, fV) {
        for (const IV of XV.getKeys()) tV.push(IV.frame / XV.framePerSecond), ct._AddKeyframeValue(IV, XV, pV, PV, VV, fV)
      }
      static _CreateCubicSplineAnimation(VV, XV, PV, tV, pV, fV) {
        XV.getKeys().forEach((function(IV) {
          tV.push(IV.frame / XV.framePerSecond), ct._AddSplineTangent(gt.INTANGENT, pV, PV, "CUBICSPLINE", IV, fV), ct._AddKeyframeValue(IV, XV, pV, PV, VV, fV), ct._AddSplineTangent(gt.OUTTANGENT, pV, PV, "CUBICSPLINE", IV, fV)
        }))
      }
      static _GetBasePositionRotationOrScale(VV, XV, PV) {
        let pV;
        if ("rotation" === XV)
          if (PV) {
            pV = (VV.rotationQuaternion ?? tV.Quaternion.Identity()).lfV()
          } else {
            pV = (VV.rotation ?? tV.hL.Zero()).lfV()
          }
        else if ("translation" === XV) {
          pV = (VV.position ?? tV.hL.Zero()).lfV()
        } else {
          pV = (VV.Ec ?? tV.hL.One()).lfV()
        }
        return pV
      }
      static _AddKeyframeValue(VV, XV, PV, fV, IV, SV) {
        let gV;
        const jV = XV.dataType;
        if (jV === It.e.ANIMATIONTYPE_VECTOR3) {
          let XV = VV.value.lfV();
          if ("rotation" === fV) {
            const VV = tV.hL.FromArray(XV);
            XV = tV.Quaternion.RotationYawPitchRoll(VV.y, VV.x, VV.z).lfV()
          }
          PV.push(XV)
        } else if (jV === It.e.ANIMATIONTYPE_FLOAT) {
          if ("weights" === fV) PV.push([VV.value]);
          else if (gV = this._ConvertFactorToVector3OrQuaternion(VV.value, IV, XV, fV, SV), gV) {
            if ("rotation" === fV) {
              const VV = SV ? gV : tV.Quaternion.RotationYawPitchRoll(gV.y, gV.x, gV.z).normalize();
              PV.push(VV.lfV())
            }
            PV.push(gV.lfV())
          }
        } else jV === It.e.ANIMATIONTYPE_QUATERNION ? PV.push(VV.value.normalize().lfV()) : pV.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(VV, XV, PV) {
        let tV, pV, fV = !1;
        if ("rotation" === XV && !PV) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let IV = 0, SV = VV.length; IV < SV; ++IV)
          if (pV = VV[IV], pV.inTangent || pV.outTangent)
            if (tV) {
              if ("CUBICSPLINE" !== tV) {
                tV = "LINEAR", fV = !0;
                break
              }
            } else tV = "CUBICSPLINE";
        else if (tV) {
          if ("CUBICSPLINE" === tV || pV.interpolation && 1 === pV.interpolation && "STEP" !== tV) {
            tV = "LINEAR", fV = !0;
            break
          }
        } else tV = pV.interpolation && 1 === pV.interpolation ? "STEP" : "LINEAR";
        return tV || (tV = "LINEAR"), {
          interpolationType: tV,
          shouldBakeAnimation: fV
        }
      }
      static _AddSplineTangent(VV, XV, PV, pV, fV, IV) {
        let SV;
        const gV = VV === gt.INTANGENT ? fV.inTangent : fV.outTangent;
        if ("CUBICSPLINE" === pV) {
          if ("rotation" === PV)
            if (gV)
              if (IV) SV = gV.lfV();
              else {
                const VV = gV;
                SV = tV.Quaternion.RotationYawPitchRoll(VV.y, VV.x, VV.z).lfV()
              }
          else SV = [0, 0, 0, 0];
          else SV = "weights" === PV ? gV ? [gV] : [0] : gV ? gV.lfV() : [0, 0, 0];
          XV.push(SV)
        }
      }
      static _CalculateMinMaxKeyFrames(VV) {
        let XV = 1 / 0,
          PV = -1 / 0;
        return VV.forEach((function(VV) {
          XV = Math.min(XV, VV.frame), PV = Math.max(PV, VV.frame)
        })), {
          min: XV,
          max: PV
        }
      }
    }

    function bt(VV, XV, PV, fV, IV, SV) {
      const gV = {
          attributes: {},
          influence: VV.influence,
          name: VV.name
        },
        jV = XV.geometry;
      if (!jV) return pV.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), gV;
      const cV = SV ? -1 : 1,
        bV = tV.hL.Zero();
      let kV, LV;
      if (VV.hasPositions) {
        const fV = VV.getPositions(),
          SV = jV.getVerticesData(ZV.e.PositionKind);
        if (SV) {
          const VV = new Float32Array(SV.length),
            XV = [1 / 0, 1 / 0, 1 / 0],
            pV = [-1 / 0, -1 / 0, -1 / 0];
          LV = SV.length / 3, kV = 0;
          for (let PV = kV; PV < LV; ++PV) {
            const IV = tV.hL.FromArray(SV, 3 * PV);
            tV.hL.FromArray(fV, 3 * PV).subtractToRef(IV, bV), bV.x *= cV, XV[0] = Math.min(XV[0], bV.x), pV[0] = Math.max(pV[0], bV.x), XV[1] = Math.min(XV[1], bV.y), pV[1] = Math.max(pV[1], bV.y), XV[2] = Math.min(XV[2], bV.z), pV[2] = Math.max(pV[2], bV.z), VV[3 * PV] = bV.x, VV[3 * PV + 1] = bV.y, VV[3 * PV + 2] = bV.z
          }
          const jV = PV.createBufferView(VV, 12),
            ZV = PV.createAccessor(jV, "VEC3", 5126, fV.length / 3, 0, {
              min: XV,
              max: pV
            });
          IV.push(ZV), gV.attributes.POSITION = IV.length - 1
        } else pV.Tools.Warn(`Morph target positions for mesh ${XV.name} were not exported. Mesh does not have position vertex data`)
      }
      if (VV.hasNormals) {
        const fV = VV.getNormals(),
          SV = jV.getVerticesData(ZV.e.NormalKind);
        if (SV) {
          const VV = new Float32Array(SV.length);
          LV = SV.length / 3, kV = 0;
          for (let PV = kV; PV < LV; ++PV) {
            const XV = tV.hL.FromArray(SV, 3 * PV).normalize();
            tV.hL.FromArray(fV, 3 * PV).normalize().subtractToRef(XV, bV), VV[3 * PV] = bV.x * cV, VV[3 * PV + 1] = bV.y, VV[3 * PV + 2] = bV.z
          }
          const XV = PV.createBufferView(VV, 12),
            pV = PV.createAccessor(XV, "VEC3", 5126, fV.length / 3, 0);
          IV.push(pV), gV.attributes.NORMAL = IV.length - 1
        } else pV.Tools.Warn(`Morph target normals for mesh ${XV.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (VV.hasTangents) {
        const fV = VV.getTangents(),
          SV = jV.getVerticesData(ZV.e.TangentKind);
        if (SV) {
          LV = SV.length / 4;
          const VV = new Float32Array(3 * LV);
          kV = 0;
          for (let PV = kV; PV < LV; ++PV) {
            const XV = tV.hL.FromArray(SV, 4 * PV);
            GP(XV);
            const pV = tV.hL.FromArray(fV, 3 * PV);
            GP(pV), pV.subtractToRef(XV, bV), VV[3 * PV] = bV.x * cV, VV[3 * PV + 1] = bV.y, VV[3 * PV + 2] = bV.z
          }
          const XV = PV.createBufferView(VV, 12),
            pV = PV.createAccessor(XV, "VEC3", 5126, LV, 0);
          IV.push(pV), gV.attributes.TANGENT = IV.length - 1
        } else pV.Tools.Warn(`Morph target tangents for mesh ${XV.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (VV.hasColors) {
        const fV = VV.getColors(),
          SV = jV.getVerticesData(ZV.e.ColorKind),
          cV = jV.getVertexBuffer(ZV.e.ColorKind);
        if (SV && cV) {
          const VV = cV.getSize();
          LV = SV.length / VV;
          const XV = new Float32Array(LV * VV);
          kV = 0;
          for (let PV = kV; PV < LV; ++PV)
            if (3 === VV) {
              const pV = tV.hL.FromArray(SV, PV * VV);
              tV.hL.FromArray(fV, PV * VV).subtractToRef(pV, bV), XV[3 * PV] = bV.x, XV[3 * PV + 1] = bV.y, XV[3 * PV + 2] = bV.z
            } else if (4 === VV) {
            const pV = new tV.Vector4,
              IV = tV.Vector4.FromArray(SV, PV * VV);
            tV.Vector4.FromArray(fV, PV * VV).subtractToRef(IV, pV), XV[4 * PV] = pV.x, XV[4 * PV + 1] = pV.y, XV[4 * PV + 2] = pV.z, XV[4 * PV + 3] = pV.w
          } else pV.Tools.Warn(`Unsupported number of components for color attribute: ${VV}`);
          const jV = PV.createBufferView(XV, 4 * VV),
            ZV = PV.createAccessor(jV, 3 === VV ? "VEC3" : "VEC4", 5126, LV, 0);
          IV.push(ZV), gV.attributes.COLOR_0 = IV.length - 1
        } else pV.Tools.Warn(`Morph target colors for mesh ${XV.name} were not exported. Mesh does not have colors vertex data`)
      }
      return gV
    }
    var kt = PV(55365);
    class Lt {}
    Lt.DEFAULT_COLOR = NV.d.White(), Lt.DEFAULT_WIDTH_ATTENUATED = 1, Lt.DEFAULT_WIDTH = .1;
    var Tt = PV(44194);
    class wt {
      constructor(VV) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = VV
      }
      moveTo(VV, XV) {
        this._currentPath = new Tt.m(VV, XV), this._tempPaths.push(this._currentPath)
      }
      lineTo(VV, XV) {
        this._currentPath.addLineTo(VV, XV)
      }
      quadraticCurveTo(VV, XV, PV, tV) {
        this._currentPath.addQuadraticCurveTo(VV, XV, PV, tV, this._resolution)
      }
      bezierCurveTo(VV, XV, PV, tV, pV, fV) {
        this._currentPath.addBezierCurveTo(VV, XV, PV, tV, pV, fV, this._resolution)
      }
      extractHoles() {
        for (const VV of this._tempPaths) VV.area() > 0 ? this._holes.push(VV) : this._paths.push(VV);
        if (!this._paths.length && this._holes.length) {
          const VV = this._holes;
          this._holes = this._paths, this._paths = VV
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

    function nt(VV, XV, PV, tV, pV, fV) {
      const IV = fV.glyphs[VV] || fV.glyphs["?"];
      if (!IV) return null;
      const SV = new wt(pV);
      if (IV.o) {
        const VV = IV.o.split(" ");
        for (let pV = 0, fV = VV.length; pV < fV;) {
          switch (VV[pV++]) {
            case "m": {
              const fV = parseInt(VV[pV++]) * XV + PV,
                IV = parseInt(VV[pV++]) * XV + tV;
              SV.moveTo(fV, IV);
              break
            }
            case "l": {
              const fV = parseInt(VV[pV++]) * XV + PV,
                IV = parseInt(VV[pV++]) * XV + tV;
              SV.lineTo(fV, IV);
              break
            }
            case "q": {
              const fV = parseInt(VV[pV++]) * XV + PV,
                IV = parseInt(VV[pV++]) * XV + tV,
                gV = parseInt(VV[pV++]) * XV + PV,
                jV = parseInt(VV[pV++]) * XV + tV;
              SV.quadraticCurveTo(gV, jV, fV, IV);
              break
            }
            case "b": {
              const fV = parseInt(VV[pV++]) * XV + PV,
                IV = parseInt(VV[pV++]) * XV + tV,
                gV = parseInt(VV[pV++]) * XV + PV,
                jV = parseInt(VV[pV++]) * XV + tV,
                ZV = parseInt(VV[pV++]) * XV + PV,
                cV = parseInt(VV[pV++]) * XV + tV;
              SV.bezierCurveTo(gV, jV, ZV, cV, fV, IV);
              break
            }
          }
        }
      }
      return SV.extractHoles(), {
        offsetX: IV.ha * XV,
        shapePath: SV
      }
    }

    function et(VV, XV, PV, tV) {
      const pV = Array.from(VV),
        fV = XV / tV.resolution,
        IV = (tV.boundingBox.yMax - tV.boundingBox.yMin + tV.underlineThickness) * fV,
        SV = [];
      let gV = 0,
        jV = 0;
      for (let ZV = 0; ZV < pV.length; ZV++) {
        const VV = pV[ZV];
        if ("\n" === VV) gV = 0, jV -= IV;
        else {
          const XV = nt(VV, fV, gV, jV, PV, tV);
          XV && (gV += XV.offsetX, SV.push(XV.shapePath))
        }
      }
      return SV
    }
    class st {
      static ConvertPoints(VV, XV) {
        if (VV.length && Array.isArray(VV) && "number" === typeof VV[0]) return [VV];
        if (VV.length && Array.isArray(VV[0]) && "number" === typeof VV[0][0]) return VV;
        if (VV.length && !Array.isArray(VV[0]) && VV[0] instanceof BV.o) {
          const XV = [];
          for (let PV = 0; PV < VV.length; PV++) {
            const tV = VV[PV];
            XV.push(tV.x, tV.y, tV.z)
          }
          return [XV]
        }
        if (VV.length > 0 && Array.isArray(VV[0]) && VV[0].length > 0 && VV[0][0] instanceof BV.o) {
          const XV = [],
            PV = VV;
          for (const VV of PV) XV.push(VV.flatMap((VV => [VV.x, VV.y, VV.z])));
          return XV
        }
        if (VV instanceof Float32Array) {
          if (XV?.floatArrayStride) {
            const PV = [],
              tV = 3 * XV.floatArrayStride;
            for (let XV = 0; XV < VV.length; XV += tV) {
              const pV = new Array(tV);
              for (let PV = 0; PV < tV; PV++) pV[PV] = VV[XV + PV];
              PV.push(pV)
            }
            return PV
          }
          return [Array.from(VV)]
        }
        if (VV.length && VV[0] instanceof Float32Array) {
          const XV = [];
          for (const PV of VV) XV.push(Array.from(PV));
          return XV
        }
        return []
      }
      static OmitZeroLengthPredicate(VV, XV, PV) {
        const tV = [];
        return XV.subtract(VV).lengthSquared() > 0 && tV.push([VV, XV]), PV.subtract(XV).lengthSquared() > 0 && tV.push([XV, PV]), VV.subtract(PV).lengthSquared() > 0 && tV.push([PV, VV]), 0 === tV.length ? null : tV
      }
      static OmitDuplicatesPredicate(VV, XV, PV, tV) {
        const pV = [];
        return st._SearchInPoints(VV, XV, tV) || pV.push([VV, XV]), st._SearchInPoints(XV, PV, tV) || pV.push([XV, PV]), st._SearchInPoints(PV, VV, tV) || pV.push([PV, VV]), 0 === pV.length ? null : pV
      }
      static _SearchInPoints(VV, XV, PV) {
        for (const tV of PV)
          for (let PV = 0; PV < tV.length; PV++)
            if (tV[PV]?.equals(VV) && (tV[PV + 1]?.equals(XV) || tV[PV - 1]?.equals(XV))) return !0;
        return !1
      }
      static MeshesToLines(VV, XV) {
        const PV = [];
        for (let tV = 0; tV < VV.length; tV++) {
          const pV = VV[tV],
            fV = pV.getVerticesData(QV.k.PositionKind),
            IV = pV.EfV();
          if (fV && IV)
            for (let VV = 0, SV = 0; VV < IV.length; VV++) {
              const gV = 3 * IV[SV++],
                jV = 3 * IV[SV++],
                ZV = 3 * IV[SV++],
                cV = new BV.o(fV[gV], fV[gV + 1], fV[gV + 2]),
                bV = new BV.o(fV[jV], fV[jV + 1], fV[jV + 2]),
                kV = new BV.o(fV[ZV], fV[ZV + 1], fV[ZV + 2]);
              if (XV) {
                const SV = XV(cV, bV, kV, PV, VV, gV, pV, tV, fV, IV);
                if (SV)
                  for (const VV of SV) PV.push(VV)
              } else PV.push([cV, bV], [bV, kV], [kV, cV])
            }
        }
        return PV
      }
      static ToVector3Array(VV) {
        if (Array.isArray(VV[0])) {
          const XV = [],
            PV = VV;
          for (const VV of PV) {
            const PV = [];
            for (let XV = 0; XV < VV.length; XV += 3) PV.push(new BV.o(VV[XV], VV[XV + 1], VV[XV + 2]));
            XV.push(PV)
          }
          return XV
        }
        const XV = VV,
          PV = [];
        for (let tV = 0; tV < XV.length; tV += 3) PV.push(new BV.o(XV[tV], XV[tV + 1], XV[tV + 2]));
        return PV
      }
      static ToNumberArray(VV) {
        return VV.flatMap((VV => [VV.x, VV.y, VV.z]))
      }
      static GetPointsCountInfo(VV) {
        const XV = new Array(VV.length);
        let PV = 0;
        for (let tV = VV.length; tV--;) XV[tV] = VV[tV].length / 3, PV += XV[tV];
        return {
          total: PV,
          counts: XV
        }
      }
      static GetLineLength(VV) {
        if (0 === VV.length) return 0;
        let XV;
        XV = "number" === typeof VV[0] ? st.ToVector3Array(VV) : VV;
        const PV = BV.l.hL[0];
        let tV = 0;
        for (let pV = 0; pV < XV.length - 1; pV++) {
          const VV = XV[pV];
          tV += XV[pV + 1].subtractToRef(VV, PV).length()
        }
        return tV
      }
      static GetLineLengthArray(VV, XV) {
        const PV = XV ? new Float32Array(XV, 0, VV.length / 3) : new Float32Array(VV.length / 3);
        let tV = 0;
        for (let pV = 0, fV = VV.length / 3 - 1; pV < fV; pV++) {
          let XV = VV[3 * pV + 0],
            fV = VV[3 * pV + 1],
            IV = VV[3 * pV + 2];
          XV -= VV[3 * pV + 3], fV -= VV[3 * pV + 4], IV -= VV[3 * pV + 5];
          tV += Math.sqrt(XV * XV + fV * fV + IV * IV), PV[pV + 1] = tV
        }
        return PV
      }
      static SegmentizeSegmentByCount(VV, XV, PV) {
        const tV = [],
          pV = XV.subtract(VV),
          fV = BV.l.hL[0];
        fV.KXV(PV);
        const IV = BV.l.hL[1];
        pV.divideToRef(fV, IV);
        let SV = VV.clone();
        tV.push(SV);
        for (let gV = 0; gV < PV; gV++) SV = SV.clone(), tV.push(SV.addInPlace(IV));
        return tV
      }
      static SegmentizeLineBySegmentLength(VV, XV) {
        const PV = VV[0] instanceof BV.o ? st.GetLineSegments(VV) : "number" === typeof VV[0] ? st.GetLineSegments(st.ToVector3Array(VV)) : VV,
          tV = [];
        for (const pV of PV)
          if (pV.length > XV) {
            const VV = st.SegmentizeSegmentByCount(pV.point1, pV.point2, Math.ceil(pV.length / XV));
            for (const XV of VV) tV.push(XV)
          } else tV.push(pV.point1), tV.push(pV.point2);
        return tV
      }
      static SegmentizeLineBySegmentCount(VV, XV) {
        const PV = "number" === typeof VV[0] ? st.ToVector3Array(VV) : VV,
          tV = st.GetLineLength(PV) / XV;
        return st.SegmentizeLineBySegmentLength(PV, tV)
      }
      static GetLineSegments(VV) {
        const XV = [];
        for (let PV = 0; PV < VV.length - 1; PV++) {
          const tV = VV[PV],
            pV = VV[PV + 1],
            fV = pV.subtract(tV).length();
          XV.push({
            point1: tV,
            point2: pV,
            length: fV
          })
        }
        return XV
      }
      static GetMinMaxSegmentLength(VV) {
        const XV = st.GetLineSegments(VV).sort((VV => VV.length));
        return {
          min: XV[0].length,
          max: XV[XV.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pV = XV * PV;
        let fV = 0,
          IV = 0;
        const SV = VV.length;
        for (let jV = 0; jV < SV; jV++) {
          if (pV <= fV + VV[jV].length) {
            IV = jV;
            break
          }
          fV += VV[jV].length
        }
        const gV = (pV - fV) / VV[IV].length;
        return VV[IV].point2.subtractToRef(VV[IV].point1, BV.l.hL[0]), BV.l.hL[0].scaleToRef(gV, BV.l.hL[1]), tV || BV.l.hL[1].addInPlace(VV[IV].point1), BV.l.hL[1].clone()
      }
      static GetCircleLinePoints(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / XV;
        const fV = [];
        for (let IV = 0; IV <= XV; IV++) fV.push(new BV.o(Math.cos(IV * pV) * VV, Math.sin(IV * pV) * tV, PV));
        return fV
      }
      static GetBezierLinePoints(VV, XV, PV, tV) {
        return Tt.i.CreateQuadraticBezier(VV, XV, PV, tV).getPoints().flatMap((VV => [VV.x, VV.y, VV.z]))
      }
      static GetArrowCap(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [VV.clone(), VV.add(XV.multiplyByFloats(PV, PV, PV))],
          widths: [tV, pV, fV, IV]
        }
      }
      static GetPointsFromText(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const IV = [],
          SV = et(VV, XV, PV, tV);
        for (const gV of SV) {
          for (const VV of gV.paths) {
            const XV = [],
              PV = VV.getPoints();
            for (const VV of PV) XV.push(VV.x, VV.y, pV);
            IV.push(XV)
          }
          if (fV)
            for (const VV of gV.holes) {
              const XV = [],
                PV = VV.getPoints();
              for (const VV of PV) XV.push(VV.x, VV.y, pV);
              IV.push(XV)
            }
        }
        return IV
      }
      static Color3toRGBAUint8(VV) {
        const XV = new Uint8Array(4 * VV.length);
        for (let PV = 0, tV = 0; PV < VV.length; PV++) XV[tV++] = 255 * VV[PV].r, XV[tV++] = 255 * VV[PV].g, XV[tV++] = 255 * VV[PV].b, XV[tV++] = 255;
        return XV
      }
      static CreateColorsTexture(VV, XV, PV, tV) {
        const pV = tV.QL().getCaps().maxTextureSize ?? 1,
          fV = XV.length > pV ? pV : XV.length,
          IV = Math.ceil(XV.length / pV);
        IV > 1 && (XV = [...XV, ...Array(fV * IV - XV.length).fill(XV[0])]);
        const SV = st.Color3toRGBAUint8(XV),
          gV = new CV.e(SV, fV, IV, ZP.d.TEXTUREFORMAT_RGBA, tV, !1, !0, PV);
        return gV.name = VV, gV
      }
      static PrepareEmptyColorsTexture(VV) {
        if (!Lt.EmptyColorsTexture) {
          const XV = new Uint8Array(4);
          Lt.EmptyColorsTexture = new CV.e(XV, 1, 1, ZP.d.TEXTUREFORMAT_RGBA, VV, !1, !1, CV.e.NEAREST_NEAREST), Lt.EmptyColorsTexture.name = "grlEmptyColorsTexture", Lt.EmptyColorsTexture.HJ.addOnce((() => {
            Lt.EmptyColorsTexture = null
          }))
        }
        return Lt.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        Lt.EmptyColorsTexture?.dispose(), Lt.EmptyColorsTexture = null
      }
      static BooleanToNumber(VV) {
        return VV ? 1 : 0
      }
    }
    class Yt extends oV.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class Ut extends hV.c {
      isCompatible(VV) {
        return !0
      }
      constructor(VV, XV, PV) {
        PV = PV || {
          color: Lt.DEFAULT_COLOR
        };
        const tV = new Yt;
        tV.GREASED_LINE_HAS_COLOR = !!PV.color && !PV.useColors, tV.GREASED_LINE_SIZE_ATTENUATION = PV.sizeAttenuation ?? !1, tV.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === PV.colorDistributionType, tV.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (XV ?? VV.xJ()).useRightHandedSystem, tV.GREASED_LINE_CAMERA_FACING = PV.cameraFacing ?? !0, super(VV, Ut.GREASED_LINE_MATERIAL_NAME, 200, tV, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = PV?.forceGLSL || Ut.ForceGLSL, this._scene = XV ?? VV.xJ(), this._engine = this._scene.QL(), this._cameraFacing = PV.cameraFacing ?? !0, this.visibility = PV.visibility ?? 1, this.useDash = PV.useDash ?? !1, this.dashRatio = PV.dashRatio ?? .5, this.dashOffset = PV.dashOffset ?? 0, this.width = PV.width ? PV.width : PV.sizeAttenuation ? Lt.DEFAULT_WIDTH_ATTENUATED : Lt.DEFAULT_WIDTH, this._sizeAttenuation = PV.sizeAttenuation ?? !1, this.colorMode = PV.colorMode ?? 0, this._color = PV.color ?? null, this.useColors = PV.useColors ?? !1, this._colorsDistributionType = PV.colorDistributionType ?? 0, this.colorsSampling = PV.colorsSampling ?? CV.e.NEAREST_NEAREST, this._colors = PV.colors ?? null, this.dashCount = PV.dashCount ?? 1, this.resolution = PV.resolution ?? new BV.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), PV.colorsTexture ? this.colorsTexture = PV.colorsTexture : this._colors ? this.colorsTexture = st.CreateColorsTexture(`${VV.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? Lt.DEFAULT_COLOR, st.PrepareEmptyColorsTexture(this._scene)), this._engine.HJ.add((() => {
          st.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(VV) {
        VV.push("grl_offsets"), VV.push("grl_widths"), VV.push("grl_colorPointers"), VV.push("grl_counters"), this._cameraFacing ? (VV.push("grl_previousAndSide"), VV.push("grl_nextAndCounters")) : VV.push("grl_slopes")
      }
      getSamplers(VV) {
        VV.push("grl_colors")
      }
      getActiveTextures(VV) {
        this.colorsTexture && VV.push(this.colorsTexture)
      }
      getUniforms() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const XV = [{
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
        return this._cameraFacing && XV.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === VV && XV.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: XV,
          vertex: this._cameraFacing && this._isGLSL(VV) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(VV) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(VV) {
        if (this._cameraFacing) {
          VV.JXV("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || VV.JXV("viewProjection", this._scene.getTransformMatrix());
          const XV = BV.l.Vector4[0];
          XV.x = this._aspect, XV.y = this._resolution.x, XV.z = this._resolution.y, XV.w = this.width, VV.updateVector4("grl_aspect_resolution_lineWidth", XV)
        }
        const XV = BV.l.Vector4[0];
        XV.x = st.BooleanToNumber(this.useDash), XV.y = this._dashArray, XV.z = this.dashOffset, XV.w = this.dashRatio, VV.updateVector4("grl_dashOptions", XV);
        const PV = BV.l.Vector4[1];
        PV.x = this.colorMode, PV.y = this.visibility, PV.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, PV.w = st.BooleanToNumber(this.useColors), VV.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", PV), this._color && VV.updateColor3("grl_singleColor", this._color);
        const tV = this.colorsTexture ?? Lt.EmptyColorsTexture;
        VV.setTexture("grl_colors", tV), VV.updateFloat2("grl_textureSize", tV?.getSize().width ?? 1, tV?.getSize().height ?? 1)
      }
      prepareDefines(VV, XV, PV) {
        VV.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, VV.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, VV.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, VV.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = XV.useRightHandedSystem, VV.GREASED_LINE_CAMERA_FACING = this._cameraFacing, VV.GREASED_LINE_USE_OFFSETS = !!PV.offsets
      }
      getClassName() {
        return Ut.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(XV) ? function(VV, XV) {
          if ("vertex" === VV) {
            const VV = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return XV && (VV["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), VV
          }
          return "fragment" === VV ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(VV, this._cameraFacing) : function(VV, XV) {
          if ("vertex" === VV) {
            const VV = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return XV && (VV["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), VV
          }
          return "fragment" === VV ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(VV, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(VV) {
        this.setColors(VV)
      }
      setColors(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = this._colors?.length ?? 0;
        if (this._colors = VV, null !== VV && 0 !== VV.length) {
          if (!XV || PV)
            if (this.colorsTexture && tV === VV.length && !PV) {
              const XV = st.Color3toRGBAUint8(VV);
              this.colorsTexture.update(XV)
            } else this.colorsTexture?.dispose(), this.colorsTexture = st.CreateColorsTexture(`${this._material.name}-colors-texture`, VV, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(VV) {
        this._dashCount = VV, this._dashArray = 1 / VV
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(VV) {
        this._sizeAttenuation = VV, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(VV) {
        this.setColor(VV)
      }
      setColor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== VV || null !== this._color && null === VV ? (this._color = VV, XV || this.markAllDefinesAsDirty()) : this._color = VV
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(VV) {
        this._colorsDistributionType = VV, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(VV) {
        this._aspect = VV.x / VV.y, this._resolution = VV
      }
      serialize() {
        const VV = super.serialize(),
          XV = {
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
        return this._colors && (XV.colors = this._colors), this._color && (XV.color = this._color), VV.greasedLineMaterialOptions = XV, VV
      }
      parse(VV, XV, PV) {
        super.parse(VV, XV, PV);
        const tV = VV.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), tV.color && this.setColor(tV.color, !0), tV.colorDistributionType && (this.colorsDistributionType = tV.colorDistributionType), tV.colors && (this.colors = tV.colors), tV.colorsSampling && (this.colorsSampling = tV.colorsSampling), tV.colorMode && (this.colorMode = tV.colorMode), tV.useColors && (this.useColors = tV.useColors), tV.visibility && (this.visibility = tV.visibility), tV.useDash && (this.useDash = tV.useDash), tV.dashCount && (this.dashCount = tV.dashCount), tV.dashRatio && (this.dashRatio = tV.dashRatio), tV.dashOffset && (this.dashOffset = tV.dashOffset), tV.width && (this.width = tV.width), tV.sizeAttenuation && (this.sizeAttenuation = tV.sizeAttenuation), tV.resolution && (this.resolution = tV.resolution), this.colors ? this.colorsTexture = st.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, XV) : st.PrepareEmptyColorsTexture(XV), this.markAllDefinesAsDirty()
      }
      copyTo(VV) {
        const XV = VV;
        XV.colorsTexture?.dispose(), this._colors && (XV.colorsTexture = st.CreateColorsTexture(`${XV._material.name}-colors-texture`, this._colors, XV.colorsSampling, this._scene)), XV.setColor(this.color, !0), XV.colorsDistributionType = this.colorsDistributionType, XV.colorsSampling = this.colorsSampling, XV.colorMode = this.colorMode, XV.useColors = this.useColors, XV.visibility = this.visibility, XV.useDash = this.useDash, XV.dashCount = this.dashCount, XV.dashRatio = this.dashRatio, XV.dashOffset = this.dashOffset, XV.width = this.width, XV.sizeAttenuation = this.sizeAttenuation, XV.resolution = this.resolution, XV.markAllDefinesAsDirty()
      }
      _isGLSL(VV) {
        return 0 === VV || this._forceGLSL
      }
    }
    Ut.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", Ut.ForceGLSL = !1;
    var Ct = PV(43717),
      lt = PV(43730),
      Et = PV(41663),
      Ot = PV(43787),
      Ft = PV(43176);
    class Kt extends Ot.m {
      constructor(VV, XV, tV) {
        const pV = XV.QL(),
          fV = pV.isWebGPU && !(tV.forceGLSL || Kt.ForceGLSL),
          IV = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        XV.useRightHandedSystem && IV.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const SV = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        tV.cameraFacing ? (IV.push("GREASED_LINE_CAMERA_FACING"), SV.push("grl_previousAndSide", "grl_nextAndCounters")) : (SV.push("grl_slopes"), SV.push("grl_counters"));
        const gV = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (fV || gV.push("world", "viewProjection", "view", "projection"), super(VV, XV, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: fV ? ["Scene", "Mesh"] : void 0,
            attributes: SV,
            uniforms: gV,
            samplers: fV ? [] : ["grlColors"],
            defines: IV,
            extraInitializationsAsync: async () => {
              fV ? await Promise.all([PV.e(670).then((() => PV(66444))), PV.e(726).then((() => PV(66452)))]) : await Promise.all([PV.e(663).then((() => PV(66460))), PV.e(727).then((() => PV(66469)))])
            },
            shaderLanguage: fV ? 1 : 0
          }), this._color = NV.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, tV = tV || {
            color: Lt.DEFAULT_COLOR
          }, this.visibility = tV.visibility ?? 1, this.useDash = tV.useDash ?? !1, this.dashRatio = tV.dashRatio ?? .5, this.dashOffset = tV.dashOffset ?? 0, this.dashCount = tV.dashCount ?? 1, this.width = tV.width ? tV.width : tV.sizeAttenuation && tV.cameraFacing ? Lt.DEFAULT_WIDTH_ATTENUATED : Lt.DEFAULT_WIDTH, this.sizeAttenuation = tV.sizeAttenuation ?? !1, this.color = tV.color ?? NV.d.White(), this.useColors = tV.useColors ?? !1, this.colorsDistributionType = tV.colorDistributionType ?? 0, this.colorsSampling = tV.colorsSampling ?? CV.e.NEAREST_NEAREST, this.colorMode = tV.colorMode ?? 0, this._colors = tV.colors ?? null, this._cameraFacing = tV.cameraFacing ?? !0, this.resolution = tV.resolution ?? new BV.n(pV.getRenderWidth(), pV.getRenderHeight()), tV.colorsTexture ? this.colorsTexture = tV.colorsTexture : this._colors ? this.colorsTexture = st.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, XV) : (this._color = this._color ?? Lt.DEFAULT_COLOR, this.colorsTexture = st.PrepareEmptyColorsTexture(XV)), fV) {
          const VV = new Ft.b;
          VV.setParameters(), VV.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", VV)
        }
        pV.HJ.add((() => {
          st.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new BV.n(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(VV) {
        this.setColors(VV)
      }
      setColors(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = this._colors?.length ?? 0;
        if (this._colors = VV, null !== VV && 0 !== VV.length) {
          if (!XV || PV)
            if (this._colorsTexture && tV === VV.length && !PV) {
              const XV = st.Color3toRGBAUint8(VV);
              this._colorsTexture.update(XV)
            } else this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = st.CreateColorsTexture(`${this.name}-colors-texture`, VV, this.colorsSampling, this.xJ())
        } else {
          this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose();
          const VV = this.xJ();
          VV && (this.colorsTexture = st.PrepareEmptyColorsTexture(VV))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(VV) {
        this._colorsTexture = VV, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(VV) {
        this._width = VV, this.setFloat("grlWidth", VV)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(VV) {
        this._useColors = VV, this.setFloat("grlUseColors", st.BooleanToNumber(VV))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(VV) {
        this._colorsSampling = VV
      }
      get visibility() {
        return this._visibility
      }
      set visibility(VV) {
        this._visibility = VV, this.setFloat("grlVisibility", VV)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(VV) {
        this._useDash = VV, this.setFloat("grlUseDash", st.BooleanToNumber(VV))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(VV) {
        this._dashOffset = VV, this.setFloat("grlDashOffset", VV)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(VV) {
        this._dashRatio = VV, this.setFloat("grlDashRatio", VV)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(VV) {
        this._dashCount = VV, this._dashArray = 1 / VV, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(VV) {
        this._sizeAttenuation = VV, this.setFloat("grlSizeAttenuation", st.BooleanToNumber(VV))
      }
      get color() {
        return this._color
      }
      set color(VV) {
        this.setColor(VV)
      }
      setColor(VV) {
        VV = VV ?? Lt.DEFAULT_COLOR, this._color = VV, this.setColor3("grlColor", VV)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(VV) {
        this._colorsDistributionType = VV, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(VV) {
        this._colorMode = VV, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(VV) {
        this._resolution = VV, this.setVector2("grlResolution", VV), this.setFloat("grlAspect", VV.x / VV.y)
      }
      serialize() {
        const VV = super.serialize(),
          XV = {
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
        return this._colors && (XV.colors = this._colors), VV.greasedLineMaterialOptions = XV, VV
      }
      parse(VV, XV, PV) {
        const tV = VV.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), tV.color && (this.color = tV.color), tV.colorDistributionType && (this.colorsDistributionType = tV.colorDistributionType), tV.colorsSampling && (this.colorsSampling = tV.colorsSampling), tV.colorMode && (this.colorMode = tV.colorMode), tV.useColors && (this.useColors = tV.useColors), tV.visibility && (this.visibility = tV.visibility), tV.useDash && (this.useDash = tV.useDash), tV.dashCount && (this.dashCount = tV.dashCount), tV.dashRatio && (this.dashRatio = tV.dashRatio), tV.dashOffset && (this.dashOffset = tV.dashOffset), tV.width && (this.width = tV.width), tV.sizeAttenuation && (this.sizeAttenuation = tV.sizeAttenuation), tV.resolution && (this.resolution = tV.resolution), tV.colors ? this.colorsTexture = st.CreateColorsTexture(`${this.name}-colors-texture`, tV.colors, this.colorsSampling, this.xJ()) : this.colorsTexture = st.PrepareEmptyColorsTexture(XV), this._cameraFacing = tV.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var rt, Wt, dt;
    Kt.ForceGLSL = !1,
      function(VV) {
        VV[VV.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", VV[VV.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(rt || (rt = {})),
      function(VV) {
        VV[VV.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", VV[VV.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", VV[VV.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Wt || (Wt = {})),
      function(VV) {
        VV[VV.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", VV[VV.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", VV[VV.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", VV[VV.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", VV[VV.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(dt || (dt = {}));
    class it extends Ct.e {
      constructor(VV, XV, PV) {
        super(VV, XV, null, null, !1, !1), this.name = VV, this._options = PV, this._lazy = !1, this._updatable = !1, this._engine = XV.QL(), this._lazy = PV.lazy ?? !1, this._updatable = PV.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = PV.colorPointers ?? [], this._widths = PV.widths ?? new Array(PV.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(VV) {
        let XV = 0;
        for (const tV of this._points) XV += tV.length;
        const PV = XV / 3 * 2 - this._widths.length;
        for (let tV = 0; tV < PV; tV++) this._widths.push(VV)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.JL && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(VV, XV) {
        for (const PV of VV) this._points.push(PV);
        this._lazy || this.setPoints(this._points, XV)
      }
      dispose(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(VV, XV)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(VV) {
        this._uvs = VV instanceof Float32Array ? VV : new Float32Array(VV), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(VV) {
        this.material instanceof Kt && this.material.setDefine("GREASED_LINE_USE_OFFSETS", VV?.length > 0), this._offsets = VV, this._offsetsBuffer ? this._offsetsBuffer.update(VV) : this._createOffsetsBuffer(VV)
      }
      get widths() {
        return this._widths
      }
      set widths(VV) {
        this._widths = VV, this._lazy || this._widthsBuffer && this._widthsBuffer.update(VV)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(VV) {
        this._colorPointers = VV, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(VV)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof Kt) return this.material;
        const VV = this.material?.pluginManager?.getPlugin(Ut.GREASED_LINE_MATERIAL_NAME);
        return VV || void 0
      }
      get points() {
        const VV = [];
        return Et.d.DeepCopy(this._points, VV), VV
      }
      setPoints(VV, XV) {
        this._points = st.ConvertPoints(VV, XV?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), XV?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, XV)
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
      serialize(VV) {
        super.serialize(VV), VV.type = this.getClassName(), VV.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = new lt.c;
        return XV.positions = this._vertexPositions, XV.indices = this._indices, XV.uvs = this._uvs, VV && (XV.normals = [], lt.c.ComputeNormals(this._vertexPositions, this._indices, XV.normals)), XV.applyToMesh(this, this._options.updatable), XV
      }
      _createOffsetsBuffer(VV) {
        const XV = this._scene.QL(),
          PV = new QV.b(XV, VV, this._updatable, 3);
        this.setVerticesBuffer(PV.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = PV
      }
    }
    class zt {
      constructor(VV, XV) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = VV, this.wasAddedByNoopNode = XV
      }
      getIndicesAccessor(VV, XV, PV, tV, pV) {
        return this._indicesAccessorMap.get(VV)?.get(XV)?.get(PV)?.get(tV)?.get(pV)
      }
      setIndicesAccessor(VV, XV, PV, tV, pV, fV) {
        let IV = this._indicesAccessorMap.get(VV);
        IV || (IV = new Map, this._indicesAccessorMap.set(VV, IV));
        let SV = IV.get(XV);
        SV || (SV = new Map, IV.set(XV, SV));
        let gV = SV.get(PV);
        gV || (gV = new Map, SV.set(PV, gV));
        let jV = gV.get(tV);
        jV || (jV = new Map, gV.set(tV, jV)), jV.set(pV, fV)
      }
      pushExportedNode(VV) {
        this._exportedNodes.has(VV) || this._exportedNodes.add(VV)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(VV) {
        return this._vertexBufferViewMap.get(VV)
      }
      setVertexBufferView(VV, XV) {
        this._vertexBufferViewMap.set(VV, XV)
      }
      setRemappedBufferView(VV, XV, PV) {
        this._remappedBufferView.set(VV, new Map), this._remappedBufferView.get(VV).set(XV, PV)
      }
      getRemappedBufferView(VV, XV) {
        return this._remappedBufferView.get(VV)?.get(XV)
      }
      getVertexAccessor(VV, XV, PV) {
        return this._vertexAccessorMap.get(VV)?.get(XV)?.get(PV)
      }
      setVertexAccessor(VV, XV, PV, tV) {
        let pV = this._vertexAccessorMap.get(VV);
        pV || (pV = new Map, this._vertexAccessorMap.set(VV, pV));
        let fV = pV.get(XV);
        fV || (fV = new Map, pV.set(XV, fV)), fV.set(PV, tV)
      }
      hasVertexColorAlpha(VV) {
        return this._vertexMapColorAlpha.get(VV) || !1
      }
      setHasVertexColorAlpha(VV, XV) {
        return this._vertexMapColorAlpha.set(VV, XV)
      }
      getMesh(VV) {
        return this._meshMap.get(VV)
      }
      setMesh(VV, XV) {
        this._meshMap.set(VV, XV)
      }
      bindMorphDataToMesh(VV, XV) {
        const PV = this._meshMorphTargetMap.get(VV) || [];
        this._meshMorphTargetMap.set(VV, PV), -1 === PV.indexOf(XV) && PV.push(XV)
      }
      getMorphTargetsFromMesh(VV) {
        return this._meshMorphTargetMap.get(VV)
      }
    }
    class ut {
      _ApplyExtension(VV, XV, PV, tV) {
        if (PV >= XV.length) return Promise.resolve(VV);
        const pV = tV(XV[PV], VV);
        return pV ? pV.then((async VV => VV ? await this._ApplyExtension(VV, XV, PV + 1, tV) : null)) : this._ApplyExtension(VV, XV, PV + 1, tV)
      }
      _ApplyExtensions(VV, XV) {
        const PV = [];
        for (const tV of ut._ExtensionNames) PV.push(this._extensions[tV]);
        return this._ApplyExtension(VV, PV, 0, XV)
      }
      _extensionsPostExportNodeAsync(VV, XV, PV, tV, pV) {
        return this._ApplyExtensions(XV, ((XV, fV) => XV.postExportNodeAsync && XV.postExportNodeAsync(VV, fV, PV, tV, pV, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(VV, XV, PV) {
        return this._ApplyExtensions(XV, ((XV, tV) => XV.postExportMaterialAsync && XV.postExportMaterialAsync(VV, tV, PV)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        return await Promise.all(ut._ExtensionNames.map((async pV => {
          const fV = this._extensions[pV];
          if (fV.postExportMaterialAdditionalTexturesAsync) {
            const pV = await fV.postExportMaterialAdditionalTexturesAsync(VV, XV, PV);
            tV.push(...pV)
          }
        }))), tV
      }
      _extensionsPostExportTextures(VV, XV, PV) {
        for (const tV of ut._ExtensionNames) {
          const pV = this._extensions[tV];
          pV.postExportTexture && pV.postExportTexture(VV, XV, PV)
        }
      }
      _extensionsPostExportMeshPrimitive(VV) {
        for (const XV of ut._ExtensionNames) {
          const PV = this._extensions[XV];
          PV.postExportMeshPrimitive && PV.postExportMeshPrimitive(VV, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const VV of ut._ExtensionNames) {
          const XV = this._extensions[VV];
          XV.preGenerateBinaryAsync && await XV.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(VV) {
        for (const XV of ut._ExtensionNames) {
          const PV = this._extensions[XV];
          PV.enabled && VV(PV)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((VV => {
          var XV, PV, tV;
          VV.wasUsed && ((XV = this._glTF).extensionsUsed || (XV.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(VV.name) && this._glTF.extensionsUsed.push(VV.name), VV.required && ((PV = this._glTF).extensionsRequired || (PV.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(VV.name) && this._glTF.extensionsRequired.push(VV.name)), (tV = this._glTF).extensions || (tV.extensions = {}), VV.onExporting && VV.onExporting())
        }))
      }
      _loadExtensions() {
        for (const VV of ut._ExtensionNames) {
          const XV = ut._ExtensionFactories[VV](this);
          this._extensions[VV] = XV
        }
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TV.c.LastCreatedScene,
          XV = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${LV.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new WP(this), this._extensions = {}, this._bufferManager = new Pt, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !VV) throw new Error("No scene available to export");
        this._babylonScene = VV, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: VV => VV?.VJ?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...XV
        }, this._loadExtensions()
      }
      dispose() {
        for (const VV in this._extensions) {
          this._extensions[VV].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        ut.UnregisterExtension(VV) && pV.Tools.Warn(`Extension with the name ${VV} already exists`), ut._ExtensionFactories[VV] = XV;
        const tV = PV ?? 0;
        ut._ExtensionOrders[VV] = tV;
        let fV = ut._ExtensionNames.length;
        for (let pV = 0; pV < ut._ExtensionNames.length; pV++) {
          const VV = ut._ExtensionNames[pV];
          if (tV < ut._ExtensionOrders[VV]) {
            fV = pV;
            break
          }
        }
        ut._ExtensionNames.splice(fV, 0, VV)
      }
      static UnregisterExtension(VV) {
        if (!ut._ExtensionFactories[VV]) return !1;
        delete ut._ExtensionFactories[VV], delete ut._ExtensionOrders[VV];
        const XV = ut._ExtensionNames.indexOf(VV);
        return -1 !== XV && ut._ExtensionNames.splice(XV, 1), !0
      }
      _generateJSON(VV, XV, PV) {
        const tV = {
          byteLength: VV
        };
        return tV.byteLength && (this._glTF.buffers = [tV]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.RT = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (tV.uri = XV + ".bin"), PV ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(VV) {
        const XV = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const PV = this._generateJSON(XV.byteLength, VV, !0),
          tV = new Blob([XV], {
            type: "application/octet-stream"
          }),
          pV = VV + ".gltf",
          fV = VV + ".bin",
          IV = new jV;
        if (IV.files[pV] = PV, IV.files[fV] = tV, this._imageData)
          for (const SV in this._imageData) IV.files[SV] = this._imageData[SV];
        return IV
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(VV) {
        const XV = VV % 4;
        return 0 === XV ? XV : 4 - XV
      }
      async generateGLBAsync(VV) {
        this._shouldUseGlb = !0;
        const XV = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const PV = this._generateJSON(XV.byteLength),
          tV = VV + ".glb";
        let pV, fV = PV.length;
        if ("undefined" !== typeof TextEncoder) {
          pV = (new TextEncoder).encode(PV), fV = pV.length
        }
        const IV = this._getPadding(fV),
          SV = this._getPadding(XV.byteLength),
          gV = 28 + fV + IV + XV.byteLength + SV,
          ZV = new Vt(gV);
        if (ZV.writeUInt32(1179937895), ZV.writeUInt32(2), ZV.writeUInt32(gV), ZV.writeUInt32(fV + IV), ZV.writeUInt32(1313821514), pV) ZV.writeTypedArray(pV);
        else {
          const VV = "_".charCodeAt(0);
          for (let XV = 0; XV < fV; ++XV) {
            const tV = PV.charCodeAt(XV);
            tV != PV.codePointAt(XV) ? ZV.writeUInt8(VV) : ZV.writeUInt8(tV)
          }
        }
        for (let jV = 0; jV < IV; ++jV) ZV.writeUInt8(32);
        ZV.writeUInt32(XV.byteLength + SV), ZV.writeUInt32(5130562), ZV.writeTypedArray(XV);
        for (let jV = 0; jV < SV; ++jV) ZV.writeUInt8(0);
        const cV = new jV;
        return cV.files[tV] = new Blob([ZV.getOutputData()], {
          type: "application/octet-stream"
        }), cV
      }
      _setNodeTransformation(VV, XV, PV) {
        if (XV.getPivotPoint().equalsWithEpsilon(vP, iP.e) || pV.Tools.Warn("Pivot points are not supported in the glTF serializer"), !XV.position.equalsWithEpsilon(vP, iP.e)) {
          const pV = tV.TmpVectors.hL[0].oB(XV.position);
          PV && JP(pV), VV.translation = pV.lfV()
        }
        XV.Ec.equalsWithEpsilon(BP, iP.e) || (VV.scale = XV.Ec.lfV());
        const fV = XV.rotationQuaternion?.clone() || tV.Quaternion.FromEulerAngles(XV.rotation.x, XV.rotation.y, XV.rotation.z);
        fV.equalsWithEpsilon(DP, iP.e) || (PV && NP(fV), VV.rotation = fV.normalize().lfV())
      }
      _setCameraTransformation(VV, XV, PV) {
        const pV = tV.TmpVectors.hL[0],
          fV = tV.TmpVectors.Quaternion[0],
          IV = XV.getWorldMatrix();
        if (XV.parent) {
          const VV = XV.parent.getWorldMatrix().invertToRef(tV.TmpVectors.Matrix[0]);
          IV.multiplyToRef(VV, tV.TmpVectors.Matrix[1]).decompose(void 0, fV, pV)
        } else IV.decompose(void 0, fV, pV);
        pV.equalsWithEpsilon(vP, iP.e) || (PV && JP(pV), VV.translation = pV.lfV()), PV && NP(fV), this._babylonScene.useRightHandedSystem || RP(fV), fV.equalsWithEpsilon(DP, iP.e) || (VV.rotation = fV.lfV())
      }
      _listAvailableCameras() {
        for (const VV of this._babylonScene.cameras) {
          const XV = {
            type: VV.mode === tt.e.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (VV.name && (XV.name = VV.name), "perspective" === XV.type) XV.perspective = {
            aspectRatio: VV.QL().getAspectRatio(VV),
            yfov: VV.fovMode === tt.e.FOVMODE_VERTICAL_FIXED ? VV.fov : VV.fov * VV.QL().getAspectRatio(VV),
            znear: VV.minZ,
            zfar: VV.maxZ
          };
          else if ("orthographic" === XV.type) {
            const PV = VV.orthoLeft && VV.orthoRight ? .5 * (VV.orthoRight - VV.orthoLeft) : .5 * VV.QL().getRenderWidth(),
              tV = VV.orthoBottom && VV.orthoTop ? .5 * (VV.orthoTop - VV.orthoBottom) : .5 * VV.QL().getRenderHeight();
            XV.orthographic = {
              xmag: PV,
              ymag: tV,
              znear: VV.minZ,
              zfar: VV.maxZ
            }
          }
          this._camerasMap.set(VV, XV)
        }
      }
      _exportAndAssignCameras() {
        const VV = Array.from(this._camerasMap.values());
        for (const XV of VV) {
          const VV = this._nodesCameraMap.get(XV);
          if (void 0 !== VV) {
            this._cameras.push(XV);
            for (const XV of VV) XV.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const VV of this._babylonScene.skeletons) {
          if (VV.bones.length <= 0) continue;
          const XV = {
            joints: []
          };
          this._skinMap.set(VV, XV)
        }
      }
      _exportAndAssignSkeletons(VV) {
        for (const PV of this._babylonScene.skeletons) {
          if (PV.bones.length <= 0) continue;
          const fV = this._skinMap.get(PV);
          if (void 0 == fV) continue;
          const IV = {};
          let SV = -1;
          for (let VV = 0; VV < PV.bones.length; ++VV) {
            const XV = PV.bones[VV],
              tV = XV.getIndex() ?? VV; - 1 !== tV && (IV[tV] = XV, tV > SV && (SV = tV))
          }
          const gV = [];
          for (let PV = 0; PV <= SV; ++PV) {
            const SV = IV[PV],
              jV = SV.getTransformNode(),
              ZV = jV ? this._nodeMap.get(jV) : void 0;
            if (void 0 === ZV) {
              pV.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            fV.joints.push(ZV);
            const cV = SV.getAbsoluteInverseBindMatrix().clone();
            VV.has(jV) && (XV = cV, zP.invertToRef(tV.TmpVectors.Matrix[0]).multiplyToRef(XV, XV).multiplyToRef(zP, XV)), gV.push(cV)
          }
          const jV = this._nodesSkinMap.get(fV);
          if (fV.joints.length > 0 && void 0 !== jV) {
            const VV = new Float32Array(16 * gV.length);
            gV.forEach(((XV, PV) => {
              VV.set(XV.m, 16 * PV)
            }));
            const XV = this._bufferManager.createBufferView(VV);
            this._accessors.push(this._bufferManager.createAccessor(XV, "MAT4", 5126, gV.length)), fV.inverseBindMatrices = this._accessors.length - 1, this._skins.push(fV);
            const PV = this._skins.length - 1;
            for (const tV of jV) tV.skin = PV
          }
        }
        var XV
      }
      async _exportSceneAsync() {
        const VV = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const XV = this._options.metadataSelector(this._babylonScene.metadata);
          XV && (VV.extras = XV)
        }
        const XV = new Array,
          PV = new Array,
          tV = new Array,
          pV = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let fV;
        if (pV && !this._options.includeCoordinateSystemConversionNodes)
          for (const jV of this._babylonScene.animationGroups)
            for (const VV of jV.targetedAnimations) {
              const XV = VV.target;
              XV instanceof cV.c && !XV.parent && (fV ?? (fV = new Set)).add(XV)
            }
        for (const jV of this._babylonScene.rootNodes) {
          const VV = jV.animations,
            IV = !!VV && VV.length > 0 || fV?.has(jV);
          pV && !this._options.includeCoordinateSystemConversionNodes && uP(jV, this._babylonScene.useRightHandedSystem) && !IV ? tV.push(...jV.getChildren()) : this._babylonScene.useRightHandedSystem ? XV.push(jV) : PV.push(jV)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const IV = new zt(!0, !1);
        VV.nodes.push(...await this._exportNodesAsync(PV, IV));
        const SV = new zt(!1, !1);
        VV.nodes.push(...await this._exportNodesAsync(XV, SV));
        const gV = new zt(!1, !0);
        VV.nodes.push(...await this._exportNodesAsync(tV, gV)), VV.nodes.length && this._scenes.push(VV), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(IV.getNodesSet()), this._babylonScene.animationGroups.length && ct._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, IV.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(VV) {
        return this._nodeMap.get(VV)
      }
      _getAnimationIndex(VV) {
        return this._animationGroupMap.get(VV)
      }
      _getCameraIndex(VV) {
        const XV = this._camerasMap.get(VV);
        if (!XV) return;
        const PV = this._cameras.indexOf(XV);
        return PV >= 0 ? PV : void 0
      }
      _getMaterialIndex(VV) {
        return this._materialMap.get(VV)
      }
      _getRootIndex(VV, XV) {
        switch (VV) {
          case "nodes":
            return this._getNodeIndex(XV);
          case "animations":
            return this._getAnimationIndex(XV);
          case "cameras":
            return this._getCameraIndex(XV);
          case "materials":
            return this._getMaterialIndex(XV);
          case "meshes": {
            const VV = this._getNodeIndex(XV);
            return void 0 === VV ? void 0 : this._nodes[VV]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(XV)?.index;
          case "images": {
            const VV = this._materialExporter.getTextureInfo(XV)?.index;
            if (void 0 === VV) return;
            const PV = this._textures[VV];
            for (const XV of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const VV = PV?.extensions?.[XV]?.source;
              if ("number" === typeof VV) return VV
            }
            return PV?.source
          }
          case "samplers": {
            const VV = this._materialExporter.getTextureInfo(XV)?.index;
            return void 0 === VV ? void 0 : this._textures[VV]?.sampler
          }
          case "skins": {
            const VV = this._skinMap.get(XV),
              PV = VV ? this._skins.indexOf(VV) : -1;
            return PV >= 0 ? PV : void 0
          }
          case "scenes":
            return XV === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(VV, XV, PV) {
        const tV = this._nodes[VV];
        if (!tV) throw new Error(`Cannot write ${XV}: glTF node ${VV} does not exist.`);
        tV.extensions || (tV.extensions = {}), tV.extensions[XV] = PV
      }
      _shouldExportNode(VV) {
        let XV = this._shouldExportNodeMap.get(VV);
        return void 0 === XV && (XV = this._options.shouldExportNode(VV), this._shouldExportNodeMap.set(VV, XV)), XV
      }
      async _exportNodesAsync(VV, XV) {
        const PV = new Array;
        this._exportBuffers(VV, XV);
        for (const tV of VV) await this._exportNodeAsync(tV, PV, XV);
        return PV
      }
      _collectBuffers(VV, XV, PV, tV, pV) {
        if (this._shouldExportNode(VV) && VV instanceof bV.c && VV.geometry) {
          const fV = VV.geometry.getVertexBuffers();
          if (fV)
            for (const tV in fV) {
              if (!qP(tV)) continue;
              const IV = fV[tV];
              pV.setHasVertexColorAlpha(IV, VV.hasVertexAlpha);
              const SV = IV._buffer,
                gV = XV.get(SV) || [];
              XV.set(SV, gV), -1 === gV.indexOf(IV) && gV.push(IV);
              const jV = PV.get(IV) || [];
              PV.set(IV, jV), -1 === jV.indexOf(VV) && jV.push(VV)
            }
          const IV = VV.morphTargetManager;
          if (IV)
            for (let XV = 0; XV < IV.numTargets; XV++) {
              const PV = IV.getTarget(XV),
                pV = tV.get(PV) || [];
              tV.set(PV, pV), -1 === pV.indexOf(VV) && pV.push(VV)
            }
        }
        for (const fV of VV.getChildren()) this._collectBuffers(fV, XV, PV, tV, pV)
      }
      _exportBuffers(VV, XV) {
        const PV = new Map,
          tV = new Map,
          pV = new Map;
        for (const SV of VV) this._collectBuffers(SV, PV, tV, pV, XV);
        const fV = Array.from(PV.keys());
        for (const SV of fV) {
          const VV = SV.getData();
          if (!VV) throw new Error("Buffer data is not available");
          const pV = PV.get(SV);
          if (!pV) continue;
          const fV = pV[0].byteStride;
          if (pV.some((VV => VV.byteStride !== fV))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const IV = yP(VV).slice();
          for (const XV of pV) {
            const VV = tV.get(XV),
              {
                byteOffset: PV,
                byteStride: pV,
                componentCount: fV,
                type: SV,
                count: gV,
                normalized: jV,
                kind: cV
              } = oP(XV, VV);
            switch (cV) {
              case ZV.e.NormalKind:
              case ZV.e.TangentKind:
                (0, dP.g)(IV, PV, pV, fV, SV, gV, jV, (VV => {
                  const XV = Math.sqrt(VV[0] * VV[0] + VV[1] * VV[1] + VV[2] * VV[2]);
                  if (XV > 0) {
                    const PV = 1 / XV;
                    VV[0] *= PV, VV[1] *= PV, VV[2] *= PV
                  }
                }));
                break;
              case ZV.e.ColorKind: {
                const XV = VV.filter((VV => VV.material instanceof ft.StandardMaterial || null == VV.material)).length;
                if (0 == XV) break;
                if (XV != VV.length) {
                  KV.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                SV == ZV.e.UNSIGNED_BYTE && KV.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const tV = new wV.Color3,
                  cV = new wV.c,
                  bV = this._babylonScene.QL().useExactSrgbConversions;
                (0, dP.g)(IV, PV, pV, fV, SV, gV, jV, (VV => {
                  3 === VV.length ? (tV.Xc(VV, 0), tV.toLinearSpaceToRef(tV, bV), tV.toArray(VV, 0)) : (cV.Xc(VV, 0), cV.toLinearSpaceToRef(cV, bV), cV.toArray(VV, 0))
                }))
              }
            }
          }
          if (XV.convertToRightHanded) {
            for (const VV of pV) {
              const XV = tV.get(VV),
                {
                  byteOffset: PV,
                  byteStride: pV,
                  componentCount: fV,
                  type: SV,
                  count: gV,
                  normalized: jV,
                  kind: cV
                } = oP(VV, XV);
              switch (cV) {
                case ZV.e.PositionKind:
                case ZV.e.NormalKind:
                case ZV.e.TangentKind:
                  (0, dP.g)(IV, PV, pV, fV, SV, gV, jV, (VV => {
                    VV[0] = -VV[0]
                  }))
              }
            }
            XV.convertedToRightHandedBuffers.set(SV, IV)
          }
          const gV = this._bufferManager.createBufferView(IV, fV);
          XV.setVertexBufferView(SV, gV);
          const jV = new Map;
          for (const XV of pV) {
            const VV = tV.get(XV),
              {
                kind: PV,
                totalVertices: pV
              } = oP(XV, VV);
            switch (PV) {
              case ZV.e.MatricesIndicesKind:
              case ZV.e.MatricesIndicesExtraKind:
                if (XV.type == ZV.e.FLOAT) {
                  const VV = XV.getFloatData(pV);
                  null !== VV && jV.set(XV, VV)
                }
            }
          }
          0 !== jV.size && KV.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const cV = Array.from(jV.keys());
          for (const PV of cV) {
            const VV = jV.get(PV);
            if (!VV) continue;
            const tV = VV.some((VV => VV >= 256)),
              pV = new(tV ? Uint16Array : Uint8Array)(VV.length);
            for (let XV = 0; XV < VV.length; XV++) pV[XV] = VV[XV];
            const fV = this._bufferManager.createBufferView(pV, 4 * (tV ? 2 : 1));
            XV.setRemappedBufferView(SV, PV, fV)
          }
        }
        const IV = Array.from(pV.keys());
        for (const SV of IV) {
          const VV = pV.get(SV);
          if (!VV) continue;
          const PV = bt(SV, VV[0], this._bufferManager, this._bufferViews, this._accessors, XV.convertToRightHanded);
          for (const tV of VV) XV.bindMorphDataToMesh(tV, PV)
        }
      }
      async _exportNodeAsync(VV, XV, PV) {
        let tV = this._nodeMap.get(VV);
        if (void 0 !== tV) return void(XV.includes(tV) || XV.push(tV));
        const pV = await this._createNodeAsync(VV, PV);
        if (pV) {
          tV = this._nodes.length, this._nodes.push(pV), this._nodeMap.set(VV, tV), PV.pushExportedNode(VV), XV.push(tV);
          const fV = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            IV = [];
          this._babylonScene.animationGroups.length || (ct._CreateMorphTargetAnimationFromMorphTargetAnimations(VV, fV, IV, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, PV.convertToRightHanded, this._options.shouldExportAnimation), VV.animations.length && ct._CreateNodeAnimationFromNodeAnimations(VV, fV, IV, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, PV.convertToRightHanded, this._options.shouldExportAnimation)), fV.channels.length && fV.samplers.length && this._animations.push(fV), IV.forEach((VV => {
            VV.channels.length && VV.samplers.length && this._animations.push(VV)
          }))
        }
        const fV = pV ? [] : XV;
        for (const IV of VV.getChildren()) await this._exportNodeAsync(IV, fV, PV);
        pV && fV.length && (pV.children = fV)
      }
      async _createNodeAsync(VV, XV) {
        if (!this._shouldExportNode(VV)) return null;
        const PV = {};
        if (VV.name && (PV.name = VV.name), VV.metadata) {
          const XV = this._options.metadataSelector(VV.metadata);
          XV && (PV.extras = XV)
        }
        if (VV instanceof cV.c && (this._setNodeTransformation(PV, VV, XV.convertToRightHanded), VV instanceof bV.c)) {
          const tV = VV instanceof kV.c ? VV.RgV : VV;
          if (tV.YF && tV.YF.length > 0 && (PV.mesh = await this._exportMeshAsync(tV, XV)), VV.skeleton) {
            const XV = this._skinMap.get(VV.skeleton);
            void 0 !== XV && (void 0 === this._nodesSkinMap.get(XV) && this._nodesSkinMap.set(XV, []), this._nodesSkinMap.get(XV)?.push(PV))
          }
        }
        if (VV instanceof aP.h) {
          const tV = this._camerasMap.get(VV);
          if (tV) {
            void 0 === this._nodesCameraMap.get(tV) && this._nodesCameraMap.set(tV, []), this._setCameraTransformation(PV, VV, XV.convertToRightHanded);
            const pV = VV.parent;
            if (null !== pV && AP(VV, pV)) {
              const VV = this._nodeMap.get(pV);
              if (void 0 !== VV) {
                const XV = this._nodes[VV];
                return MP(PV, XV), this._nodesCameraMap.get(tV)?.push(XV), null
              }
            }
            this._nodesCameraMap.get(tV)?.push(PV)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", PV, VV, this._nodeMap, XV.convertToRightHanded) ? PV : (KV.d.Warn(`Not exporting node ${VV.name}`), null)
      }
      _exportIndices(VV, XV, PV, tV, pV, IV, SV, gV, jV) {
        let ZV = null;
        jV.mode = function(VV) {
          switch (VV) {
            case fV.e.TriangleFillMode:
              return 4;
            case fV.e.TriangleStripDrawMode:
              return 5;
            case fV.e.TriangleFanDrawMode:
              return 6;
            case fV.e.PointListDrawMode:
            case fV.e.PointFillMode:
              return 0;
            case fV.e.LineLoopDrawMode:
              return 2;
            case fV.e.LineListDrawMode:
              return 1;
            case fV.e.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${VV}`)
        }(IV);
        const cV = SV !== fV.e.CounterClockWiseSideOrientation && function(VV) {
          switch (VV) {
            case fV.e.TriangleFillMode:
            case fV.e.TriangleStripDrawMode:
            case fV.e.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(IV);
        if (cV) {
          if (IV === fV.e.TriangleStripDrawMode || IV === fV.e.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const SV = XV ? new Uint32Array(tV) : new Uint16Array(tV);
          if (VV)
            for (let XV = 0; XV + 2 < tV; XV += 3) SV[XV] = VV[PV + XV] + pV, SV[XV + 1] = VV[PV + XV + 2] + pV, SV[XV + 2] = VV[PV + XV + 1] + pV;
          else
            for (let VV = 0; VV + 2 < tV; VV += 3) SV[VV] = VV, SV[VV + 1] = VV + 2, SV[VV + 2] = VV + 1;
          ZV = SV
        } else if (VV && 0 !== pV) {
          const fV = XV ? new Uint32Array(tV) : new Uint16Array(tV);
          for (let XV = 0; XV < tV; XV++) fV[XV] = VV[PV + XV] + pV;
          ZV = fV
        } else VV && (ZV = function(VV, XV, PV, tV) {
          let pV = VV;
          return 0 === XV && PV === VV.length || (pV = Array.isArray(VV) ? VV.slice(XV, XV + PV) : VV.subarray(XV, XV + PV)), pV instanceof Int32Array ? new Uint32Array(pV.buffer, pV.byteOffset, pV.length) : Array.isArray(pV) ? tV ? new Uint32Array(pV) : new Uint16Array(pV) : pV
        }(VV, PV, tV, XV));
        if (ZV) {
          let fV = gV.getIndicesAccessor(VV, PV, tV, pV, cV);
          if (void 0 === fV) {
            const IV = this._bufferManager.createBufferView(ZV),
              SV = XV ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(IV, "SCALAR", SV, tV, 0)), fV = this._accessors.length - 1, gV.setIndicesAccessor(VV, PV, tV, pV, cV, fV)
          }
          jV.indices = fV
        }
      }
      _exportVertexBuffer(VV, XV, PV, tV, pV, fV) {
        const IV = VV.getKind();
        if (!qP(IV)) return;
        if (IV.startsWith("uv") && !this._options.exportUnusedUVs && (!XV || !this._materialNeedsUVsSet.has(XV))) return;
        let SV = pV.getVertexAccessor(VV, PV, tV);
        if (void 0 === SV) {
          const XV = pV.convertedToRightHandedBuffers.get(VV._buffer) || VV._buffer.getData(),
            fV = IV === ZV.e.PositionKind ? function(VV, XV, PV, tV) {
              const {
                byteOffset: pV,
                byteStride: fV,
                type: IV,
                normalized: SV
              } = XV, gV = XV.getSize(), jV = new Array(gV).fill(1 / 0), ZV = new Array(gV).fill(-1 / 0);
              return (0, dP.g)(VV, pV + PV * fV, fV, gV, IV, tV * gV, SV, (VV => {
                for (let XV = 0; XV < gV; XV++) jV[XV] = Math.min(jV[XV], VV[XV]), ZV[XV] = Math.max(ZV[XV], VV[XV])
              })), {
                min: jV,
                max: ZV
              }
            }(XV, VV, PV, tV) : void 0,
            gV = (IV === ZV.e.MatricesIndicesKind || IV === ZV.e.MatricesIndicesExtraKind) && VV.type === ZV.e.FLOAT,
            jV = gV ? ZV.e.UNSIGNED_BYTE : VV.type,
            cV = gV ? void 0 : VV.normalized,
            bV = gV ? pV.getRemappedBufferView(VV._buffer, VV) : pV.getVertexBufferView(VV._buffer),
            kV = VV.byteOffset + PV * VV.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(bV, function(VV, XV) {
            if (VV == ZV.e.ColorKind) return XV ? "VEC4" : "VEC3";
            switch (VV) {
              case ZV.e.PositionKind:
              case ZV.e.NormalKind:
                return "VEC3";
              case ZV.e.TangentKind:
              case ZV.e.MatricesIndicesKind:
              case ZV.e.MatricesIndicesExtraKind:
              case ZV.e.MatricesWeightsKind:
              case ZV.e.MatricesWeightsExtraKind:
                return "VEC4";
              case ZV.e.UVKind:
              case ZV.e.UV2Kind:
              case ZV.e.UV3Kind:
              case ZV.e.UV4Kind:
              case ZV.e.UV5Kind:
              case ZV.e.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${VV}`)
          }(IV, pV.hasVertexColorAlpha(VV)), jV, tV, kV, fV, cV)), SV = this._accessors.length - 1, pV.setVertexAccessor(VV, PV, tV, SV)
        }
        fV.attributes[function(VV) {
          switch (VV) {
            case ZV.e.PositionKind:
              return "POSITION";
            case ZV.e.NormalKind:
              return "NORMAL";
            case ZV.e.TangentKind:
              return "TANGENT";
            case ZV.e.ColorKind:
              return "COLOR_0";
            case ZV.e.UVKind:
              return "TEXCOORD_0";
            case ZV.e.UV2Kind:
              return "TEXCOORD_1";
            case ZV.e.UV3Kind:
              return "TEXCOORD_2";
            case ZV.e.UV4Kind:
              return "TEXCOORD_3";
            case ZV.e.UV5Kind:
              return "TEXCOORD_4";
            case ZV.e.UV6Kind:
              return "TEXCOORD_5";
            case ZV.e.MatricesIndicesKind:
              return "JOINTS_0";
            case ZV.e.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case ZV.e.MatricesWeightsKind:
              return "WEIGHTS_0";
            case ZV.e.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${VV}`)
        }(IV)] = SV
      }
      async _exportMaterialAsync(VV, XV, PV, tV) {
        let pV = this._materialMap.get(VV);
        if (void 0 === pV) {
          const tV = XV && Object.keys(XV).some((VV => VV.startsWith("uv")));
          if ((VV = VV instanceof pt.d ? VV.PPV[PV.materialIndex] : VV) instanceof CX) pV = await this._materialExporter.exportPBRMaterialAsync(VV, tV);
          else if (VV instanceof ft.StandardMaterial) pV = await this._materialExporter.exportStandardMaterialAsync(VV, tV);
          else {
            if (!(VV instanceof HX)) return void KV.d.Warn(`Unsupported material '${VV.name}' with type ${VV.getClassName()}`);
            pV = await this._materialExporter.exportOpenPBRMaterialAsync(VV, tV)
          }
          this._materialMap.set(VV, pV)
        }
        tV.material = pV
      }
      async _exportMeshAsync(VV, XV) {
        let PV = XV.getMesh(VV);
        if (void 0 !== PV) return PV;
        const tV = {
          primitives: []
        };
        PV = this._meshes.length, this._meshes.push(tV), XV.setMesh(VV, PV);
        const pV = VV.isUnIndexed ? null : VV.EfV(),
          IV = VV.geometry?.getVertexBuffers(),
          SV = XV.getMorphTargetsFromMesh(VV),
          gV = VV instanceof kt.d,
          jV = VV instanceof it,
          ZV = VV.YF;
        if (IV && ZV && ZV.length > 0)
          for (const cV of ZV) {
            const PV = {
                attributes: {}
              },
              ZV = cV.NL() || this._babylonScene.defaultMaterial;
            if (jV) {
              const XV = {
                  name: ZV.name
                },
                tV = VV,
                pV = wV.Color3.White(),
                fV = tV.material?.alpha ?? 1,
                IV = tV.greasedLineMaterial?.color ?? pV;
              (!IV.equalsWithEpsilon(pV, iP.e) || fV < 1) && (XV.pbrMetallicRoughness = {
                baseColorFactor: [...IV.lfV(), fV]
              }), this._materials.push(XV), PV.material = this._materials.length - 1
            } else if (gV) {
              const XV = {
                  name: ZV.name
                },
                tV = VV;
              (!tV.color.equalsWithEpsilon(wV.Color3.White(), iP.e) || tV.alpha < 1) && (XV.pbrMetallicRoughness = {
                baseColorFactor: [...tV.color.lfV(), tV.alpha]
              }), this._materials.push(XV), PV.material = this._materials.length - 1
            } else await this._exportMaterialAsync(ZV, IV, cV, PV);
            const bV = gV || jV ? fV.e.LineListDrawMode : VV.overrideRenderingFillMode ?? ZV.fillMode;
            let kV = ZV._getEffectiveOrientation(VV);
            XV.wasAddedByNoopNode && !VV.xJ().useRightHandedSystem && (kV = kV === fV.e.ClockWiseSideOrientation ? fV.e.CounterClockWiseSideOrientation : fV.e.ClockWiseSideOrientation), this._exportIndices(pV, pV ? (0, dP.e)(pV, cV.indexCount, cV.indexStart, cV.verticesStart) : cV.verticesCount > 65535, pV ? cV.indexStart : cV.verticesStart, pV ? cV.indexCount : cV.verticesCount, -cV.verticesStart, bV, kV, XV, PV);
            for (const VV of Object.values(IV)) this._exportVertexBuffer(VV, ZV, cV.verticesStart, cV.verticesCount, XV, PV);
            if (SV) {
              PV.targets = [];
              for (const VV of SV) PV.targets.push(VV.attributes)
            }
            tV.primitives.push(PV), this._extensionsPostExportMeshPrimitive(PV)
          }
        if (SV) {
          tV.weights = [], tV.extras || (tV.extras = {}), tV.extras.targetNames = [];
          for (const VV of SV) tV.weights.push(VV.influence), tV.extras.targetNames.push(VV.name)
        }
        return PV
      }
    }
    ut._ExtensionNames = new Array, ut._ExtensionFactories = {}, ut._ExtensionOrders = {};
    class vt {
      static async GLTFAsync(VV, XV, PV) {
        PV && PV.exportWithoutWaitingForScene || await VV.whenReadyAsync();
        const tV = new ut(VV, PV),
          pV = await tV.generateGLTFAsync(XV.replace(/\.[^/.]+$/, ""));
        return tV.dispose(), pV
      }
      static async GLBAsync(VV, XV, PV) {
        PV && PV.exportWithoutWaitingForScene || await VV.whenReadyAsync();
        const tV = new ut(VV, PV),
          pV = await tV.generateGLBAsync(XV.replace(/\.[^/.]+$/, ""));
        return tV.dispose(), pV
      }
    }
    const Dt = "EXT_mesh_gpu_instancing";

    function Bt(VV, XV) {
      const PV = new Float32Array(3 * XV);
      for (let tV = 0; tV < XV; tV++) PV[3 * tV + 0] = VV[4 * tV + 0], PV[3 * tV + 1] = VV[4 * tV + 1], PV[3 * tV + 2] = VV[4 * tV + 2];
      return PV
    }
    class Qt {
      constructor(VV) {
        this.name = Dt, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(VV, XV, PV, tV, pV, fV) {
        return await new Promise((VV => {
          if (XV && PV instanceof Ct.e && PV.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const VV = BV.o.Zero(),
              tV = BV.f.Identity(),
              IV = BV.o.One(),
              SV = PV.thinInstanceGetWorldMatrices(),
              gV = BV.l.hL[2],
              jV = BV.l.Quaternion[1],
              ZV = BV.l.hL[3];
            let cV = !1,
              bV = !1,
              kV = !1;
            const LV = new Float32Array(3 * PV.DXV),
              TV = new Float32Array(4 * PV.DXV),
              wV = new Float32Array(3 * PV.DXV);
            let nV = 0;
            for (const XV of SV) XV.decompose(ZV, jV, gV), pV && (JP(gV), NP(jV)), LV.set(gV.lfV(), 3 * nV), TV.set(jV.normalize().lfV(), 4 * nV), wV.set(ZV.lfV(), 3 * nV), cV = cV || !gV.equalsWithEpsilon(VV), bV = bV || !jV.equalsWithEpsilon(tV), kV = kV || !ZV.equalsWithEpsilon(IV), nV++;
            const eV = {
              attributes: {}
            };
            cV && (eV.attributes.TRANSLATION = this._buildAccessor(LV, "VEC3", PV.DXV, fV)), bV && (eV.attributes.ROTATION = this._buildAccessor(TV, "VEC4", PV.DXV, fV)), kV && (eV.attributes.SCALE = this._buildAccessor(wV, "VEC3", PV.DXV, fV));
            let sV = PV._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (sV) {
              const VV = PV.DXV,
                XV = "VEC3";
              PV.hasVertexAlpha && sV.length === 4 * VV ? (this._instanceColorWarned || (KV.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), sV = Bt(sV, VV)) : sV.length === 4 * VV && (sV = Bt(sV, VV)), sV.length === 3 * VV && (eV.attributes._COLOR_0 = this._buildAccessor(sV, XV, VV, fV))
            }
            XV.extensions = XV.extensions || {}, XV.extensions[Dt] = eV
          }
          VV(XV)
        }))
      }
      _buildAccessor(VV, XV, PV, tV) {
        const pV = tV.createBufferView(VV),
          fV = tV.createAccessor(pV, XV, 5126, PV);
        return this._exporter._accessors.push(fV), this._exporter._accessors.length - 1
      }
    }
    let ot = !1;

    function ht() {
      ot || (ot = !0, ut.RegisterExtension(Dt, (VV => new Qt(VV))))
    }
    PV(43797);
    ht();
    var qt = PV(55605);

    function Gt(VV, XV, PV, tV) {
      const pV = VV;
      let fV = null,
        IV = null,
        SV = null,
        gV = null;
      const jV = {},
        ZV = XV.find((VV => "POSITION" === VV.dracoName));
      if (!ZV) throw new Error("Draco: Missing position attribute for encoding.");
      if (!PV) {
        const VV = ZV.data.length / ZV.size;
        PV = new(VV > 65535 ? Uint32Array : Uint16Array)(VV);
        for (let XV = 0; XV < VV; XV++) PV[XV] = XV
      }
      try {
        fV = new pV.Encoder, IV = new pV.MeshBuilder, SV = new pV.Mesh, IV.AddFacesToMesh(SV, PV.length / 3, PV);
        const VV = new Map([
          [Float32Array, (VV, XV, PV, tV, pV, fV) => VV.AddFloatAttribute(XV, PV, tV, pV, fV)],
          [Uint32Array, (VV, XV, PV, tV, pV, fV) => VV.AddUInt32Attribute(XV, PV, tV, pV, fV)],
          [Uint16Array, (VV, XV, PV, tV, pV, fV) => VV.AddUInt16Attribute(XV, PV, tV, pV, fV)],
          [Uint8Array, (VV, XV, PV, tV, pV, fV) => VV.AddUInt8Attribute(XV, PV, tV, pV, fV)],
          [Int32Array, (VV, XV, PV, tV, pV, fV) => VV.AddInt32Attribute(XV, PV, tV, pV, fV)],
          [Int16Array, (VV, XV, PV, tV, pV, fV) => VV.AddInt16Attribute(XV, PV, tV, pV, fV)],
          [Int8Array, (VV, XV, PV, tV, pV, fV) => VV.AddInt8Attribute(XV, PV, tV, pV, fV)]
        ]);
        for (const PV of XV) {
          PV.data instanceof Uint8ClampedArray && (PV.data = new Uint8Array(PV.data));
          const XV = VV.get(PV.data.constructor),
            gV = PV.data.length / PV.size;
          jV[PV.kind] = XV(IV, SV, pV[PV.dracoName], gV, PV.size, PV.data), tV.quantizationBits && tV.quantizationBits[PV.dracoName] && fV.SetAttributeQuantization(pV[PV.dracoName], tV.quantizationBits[PV.dracoName])
        }
        tV.method && fV.SetEncodingMethod(pV[tV.method]), void 0 !== tV.encodeSpeed && void 0 !== tV.decodeSpeed && fV.SetSpeedOptions(tV.encodeSpeed, tV.decodeSpeed), gV = new pV.DracoInt8Array;
        const ZV = fV.EncodeMeshToDracoBuffer(SV, gV);
        if (ZV <= 0) throw new Error("Draco: Failed to encode.");
        const cV = new Int8Array(ZV);
        for (let XV = 0; XV < ZV; XV++) cV[XV] = gV.GetValue(XV);
        return {
          data: cV,
          attributeIds: jV
        }
      } finally {
        SV && pV.destroy(SV), IV && pV.destroy(IV), fV && pV.destroy(fV), gV && pV.destroy(gV)
      }
    }

    function Jt() {
      let VV;
      onmessage = XV => {
        const PV = XV.data;
        switch (PV.id) {
          case "init": {
            PV.url && importScripts(PV.url);
            const XV = PV.wasmBinary ? {
              wasmBinary: PV.wasmBinary
            } : {};
            VV = DracoEncoderModule(XV), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!VV) throw new Error("Draco: Encoder module is not available.");
            VV.then((VV => {
              const XV = Gt(VV, PV.attributes, PV.indices, PV.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: XV
              }, XV ? [XV.data.buffer] : void 0)
            })).catch((VV => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: VV.message
              })
            }))
        }
      }
    }
    class Nt {
      constructor(VV) {
        if (VV.workerPool) return void(this._workerPoolPromise = Promise.resolve(VV.workerPool));
        const XV = VV.wasmBinary,
          PV = VV.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          tV = PV && "function" === typeof Worker && "function" === typeof URL,
          pV = tV || !VV.jsModule,
          fV = VV.wasmUrl && VV.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: pV ? EX.i.GetBabylonScriptURL(VV.wasmUrl, !0) : "",
            wasmBinaryPromise: XV ? Promise.resolve(XV) : EX.i.LoadFileAsync(EX.i.GetBabylonScriptURL(VV.wasmBinaryUrl, !0))
          } : {
            url: pV ? EX.i.GetBabylonScriptURL(VV.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        tV ? this._workerPoolPromise = fV.wasmBinaryPromise.then((VV => {
          const XV = this._getWorkerContent(),
            tV = URL.createObjectURL(new Blob([XV], {
              type: "application/javascript"
            }));
          return new qt.d(PV, (() => async function(VV, XV, PV) {
            return await new Promise(((tV, pV) => {
              const fV = XV => {
                  VV.removeEventListener("error", fV), VV.removeEventListener("message", IV), pV(XV)
                },
                IV = XV => {
                  "initDone" === XV.data.id && (VV.removeEventListener("error", fV), VV.removeEventListener("message", IV), tV(VV))
                };
              if (VV.addEventListener("error", fV), VV.addEventListener("message", IV), XV) {
                const tV = XV.slice(0);
                VV.postMessage({
                  id: "init",
                  url: PV,
                  wasmBinary: tV
                }, [tV])
              } else VV.postMessage({
                id: "init",
                url: PV
              })
            }))
          }(new Worker(tV), VV, fV.url)))
        })) : this._modulePromise = fV.wasmBinaryPromise.then((async XV => {
          if (!this._isModuleAvailable() && !VV.jsModule) {
            if (!fV.url) throw new Error("Draco codec module is not available");
            await EX.i.LoadBabylonScriptAsync(fV.url)
          }
          return await this._createModuleAsync(XV, VV.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((VV => {
          VV.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Rt() {
      const VV = VV => !!VV && "object" === typeof VV;
      for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
      return PV.reduce(((XV, PV) => {
        const tV = Object.keys(PV);
        for (const pV of tV) {
          const tV = XV[pV],
            fV = PV[pV];
          Array.isArray(tV) && Array.isArray(fV) ? XV[pV] = tV.concat(fV) : VV(tV) && VV(fV) ? XV[pV] = Rt(tV, fV) : XV[pV] = fV
        }
        return XV
      }), {})
    }

    function Mt(VV) {
      return VV === QV.k.PositionKind ? "POSITION" : VV === QV.k.NormalKind ? "NORMAL" : VV === QV.k.ColorKind ? "COLOR" : VV.startsWith(QV.k.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const At = {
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
    class yt extends Nt {
      static get DefaultAvailable() {
        return !!((VV = yt.DefaultConfiguration).wasmUrl && (VV.wasmBinary || VV.wasmBinaryUrl) && "object" === typeof WebAssembly || VV.fallbackUrl);
        var VV
      }
      static get Default() {
        return yt._Default ?? (yt._Default = new yt), yt._Default
      }
      static ResetDefault(VV) {
        yt._Default && (VV || yt._Default.dispose(), yt._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(VV, XV) {
        return {
          module: await (XV || DracoEncoderModule)({
            wasmBinary: VV
          })
        }
      }
      _getWorkerContent() {
        return `${Gt}(${Jt})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yt.DefaultConfiguration)
      }
      async _encodeAsync(VV, XV, PV) {
        const tV = PV ? Rt(At, PV) : At;
        if (this._workerPoolPromise) {
          const PV = await this._workerPoolPromise;
          return await new Promise(((pV, fV) => {
            PV.push(((PV, IV) => {
              const SV = VV => {
                  PV.removeEventListener("error", SV), PV.removeEventListener("message", gV), fV(VV), IV()
                },
                gV = VV => {
                  "encodeMeshSuccess" === VV.data.id ? (PV.removeEventListener("error", SV), PV.removeEventListener("message", gV), pV(VV.data.encodedMeshData), IV()) : "encodeMeshError" === VV.data.id && (PV.removeEventListener("error", SV), PV.removeEventListener("message", gV), fV(new Error(VV.data.errorMessage)), IV())
                };
              PV.addEventListener("error", SV), PV.addEventListener("message", gV);
              const jV = [];
              for (const XV of VV) jV.push(XV.data.buffer);
              XV && jV.push(XV.buffer), PV.postMessage({
                id: "encodeMesh",
                attributes: VV,
                indices: XV,
                options: tV
              }, jV)
            }))
          }))
        }
        if (this._modulePromise) {
          return Gt((await this._modulePromise).module, VV, XV, tV)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(VV, XV) {
        if (0 == VV.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        VV instanceof Ct.e && VV.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === XV?.method && (KV.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), XV.method = "MESH_SEQUENTIAL_ENCODING");
        const PV = function(VV) {
            let XV = VV.EfV(void 0, !0);
            return !XV || XV instanceof Uint32Array || XV instanceof Uint16Array || (XV = ((0, dP.e)(XV, XV.length) ? Uint32Array : Uint16Array).from(XV)), XV
          }(VV),
          tV = function(VV, XV) {
            const PV = [];
            for (const tV of VV.getVerticesDataKinds()) {
              if (XV?.includes(tV)) {
                if (tV === QV.k.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const pV = VV.getVertexBuffer(tV),
                fV = pV.getSize(),
                IV = (0, dP.r)(pV.getData(), fV, pV.type, pV.byteOffset, pV.byteStride, VV.getTotalVertices(), !0);
              PV.push({
                kind: tV,
                dracoName: Mt(tV),
                size: fV,
                data: IV
              })
            }
            return PV
          }(VV, XV?.excludedAttributes);
        return await this._encodeAsync(tV, PV, XV)
      }
    }
    yt.DefaultConfiguration = {
      wasmUrl: `${EX.i._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${EX.i._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${EX.i._DefaultCdnUrl}/draco_encoder.js`
    }, yt._Default = null;
    const xt = "KHR_draco_mesh_compression";
    class Ht {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(VV) {
        this.name = xt, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === VV.options.meshCompressionMethod && yt.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(VV, XV, PV) {
        if (!this.enabled) return;
        if (4 !== VV.mode && 5 !== VV.mode) return void KV.d.Warn("Cannot compress primitive with mode " + VV.mode + ".");
        const tV = [],
          pV = [];
        let fV = null;
        if (void 0 !== VV.indices) {
          const IV = PV[VV.indices],
            SV = XV.getBufferView(IV);
          fV = XV.getData(SV).slice(), tV.push(SV), pV.push(IV)
        }
        const IV = [];
        for (const [ZV, cV] of Object.entries(VV.attributes)) {
          const VV = PV[cV],
            fV = XV.getBufferView(VV),
            gV = hP(VV.type),
            jV = (0, dP.r)(XV.getData(fV), gV, VV.componentType, VV.byteOffset || 0, fV.byteStride || (0, dP.q)(VV.componentType) * gV, VV.count, !0);
          IV.push({
            kind: ZV,
            dracoName: (SV = ZV, "POSITION" === SV ? "POSITION" : "NORMAL" === SV ? "NORMAL" : SV.startsWith("COLOR") ? "COLOR" : SV.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: hP(VV.type),
            data: jV
          }), tV.push(fV), pV.push(VV)
        }
        var SV;
        const gV = {
            method: VV.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          jV = yt.Default._encodeAsync(IV, fV, gV).then((PV => {
            const fV = {
                bufferView: -1,
                attributes: PV.attributeIds
              },
              IV = XV.createBufferView(PV.data);
            XV.setBufferView(fV, IV);
            for (const VV of tV) this._bufferViewsUsed.add(VV);
            for (const VV of pV) this._accessorsUsed.add(VV);
            VV.extensions || (VV.extensions = {}), VV.extensions[xt] = fV
          })).catch((VV => {
            KV.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + VV.message)
          }));
        this._encodePromises.push(jV), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(VV) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((XV => {
          VV.getPropertiesWithBufferView(XV).every((VV => this._accessorsUsed.has(VV))) && VV.removeBufferView(XV)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let mt = !1;

    function Vp() {
      mt || (mt = !0, ut.RegisterExtension(xt, (VV => new Ht(VV))))
    }
    Vp();
    var Xp = PV(55363);
    const Pp = "KHR_lights_punctual",
      tp = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      pp = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      fp = BV.o.Backward();
    class Ip {
      constructor(VV) {
        this.name = Pp, this.enabled = !0, this.required = !1, this._exporter = VV
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Pp] = this._lights
      }
      async postExportNodeAsync(VV, XV, PV, tV, pV) {
        return await new Promise((fV => {
          if (!(PV instanceof Zt.e)) return void fV(XV);
          const IV = PV.getTypeID() == Zt.e.LIGHTTYPEID_POINTLIGHT ? "point" : PV.getTypeID() == Zt.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : PV.getTypeID() == Zt.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!IV || !(PV instanceof Xp.d)) return KV.d.Warn(`${VV}: Light ${PV.name} is not supported in ${Pp}`), void fV(XV);
          if (PV.falloffType !== Zt.e.FALLOFF_GLTF && KV.d.Warn(`${VV}: Light falloff for ${PV.name} does not match the ${Pp} specification!`), !PV.position.mgV(0, 0, 0)) {
            const VV = BV.l.hL[0].oB(PV.position);
            pV && JP(VV), XV.translation = VV.lfV()
          }
          if ("point" !== IV) {
            const VV = PV.direction.normalizeToRef(BV.l.hL[0]);
            pV && JP(VV);
            const tV = BV.f.FromUnitVectorsToRef(fp, VV, BV.l.Quaternion[0]);
            BV.f.IsIdentity(tV) || (XV.rotation = tV.lfV())
          }
          const SV = {
            type: IV,
            name: PV.name,
            color: PV.diffuse.lfV(),
            intensity: PV.intensity,
            range: PV.range
          };
          if (xP(SV, tp), "spot" === IV) {
            const VV = PV;
            SV.spot = {
              innerConeAngle: VV.innerAngle / 2,
              outerConeAngle: VV.angle / 2
            }, xP(SV.spot, pp)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(SV);
          const gV = {
              light: this._lights.lights.length - 1
            },
            jV = PV.parent;
          if (jV && AP(PV, jV)) {
            const VV = tV.get(jV);
            if (VV) {
              const PV = this._exporter._nodes[VV];
              return MP(XV, PV), PV.extensions || (PV.extensions = {}), PV.extensions[Pp] = gV, void fV(null)
            }
          }
          XV.extensions || (XV.extensions = {}), XV.extensions[Pp] = gV, fV(XV)
        }))
      }
    }
    let Sp = !1;

    function gp() {
      Sp || (Sp = !0, ut.RegisterExtension(Pp, (VV => new Ip(VV))))
    }
    gp();
    const jp = "KHR_interactivity";
    class Zp {
      constructor(VV) {
        this._exporter = VV, this.name = jp, this.enabled = !!VV.options.khrInteractivity, this.required = VV.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var VV, XV, PV;
        const tV = this._exporter.options.khrInteractivity;
        if (!tV) return;
        const pV = tV.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: VV => this._exporter._getNodeIndex(VV),
          getAnimationIndex: VV => this._exporter._getAnimationIndex(VV),
          getCameraIndex: VV => this._exporter._getCameraIndex(VV),
          getMaterialIndex: VV => this._exporter._getMaterialIndex(VV),
          getRootIndex: (VV, XV) => this._exporter._getRootIndex(VV, XV),
          setNodeExtension: (VV, XV, PV) => this._exporter._setNodeExtension(VV, XV, PV)
        });
        this._exporter._glTF.extensions[jp] = pV;
        for (const fV of tV.additionalExtensionsUsed)(VV = this._exporter._glTF).extensionsUsed || (VV.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(fV) && this._exporter._glTF.extensionsUsed.push(fV);
        for (const fV of tV.additionalExtensionsRequired)(XV = this._exporter._glTF).extensionsUsed || (XV.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(fV) && this._exporter._glTF.extensionsUsed.push(fV), (PV = this._exporter._glTF).extensionsRequired || (PV.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(fV) && this._exporter._glTF.extensionsRequired.push(fV)
      }
    }
    let cp = !1;

    function bp() {
      cp || (cp = !0, ut.RegisterExtension(jp, (VV => new Zp(VV)), 200))
    }
    bp();
    const kp = "EXT_lights_area",
      Lp = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      Tp = {
        aspect: 1
      },
      wp = BV.o.Backward();
    class np {
      constructor(VV) {
        this.name = kp, this.enabled = !0, this.required = !1, this._exporter = VV
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[kp] = this._lights
      }
      async postExportNodeAsync(VV, XV, PV, tV, pV) {
        return await new Promise((fV => {
          if (!(PV instanceof Zt.e)) return void fV(XV);
          const IV = PV.getTypeID() == Zt.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!IV) return KV.d.Warn(`${VV}: Light ${PV.name} is not supported in ${kp}`), void fV(XV);
          const SV = PV;
          if (SV.falloffType !== Zt.e.FALLOFF_GLTF && KV.d.Warn(`${VV}: Light falloff for ${PV.name} does not match the ${kp} specification!`), !SV.position.mgV(0, 0, 0)) {
            const VV = BV.l.hL[0].oB(SV.position);
            pV && JP(VV), XV.translation = VV.lfV()
          }
          const gV = BV.o.Forward();
          pV && JP(gV);
          const jV = BV.f.FromUnitVectorsToRef(wp, gV, BV.l.Quaternion[0]);
          BV.f.IsIdentity(jV) || (XV.rotation = jV.lfV());
          const ZV = {
            type: IV,
            name: SV.name,
            color: SV.diffuse.lfV(),
            intensity: SV.intensity,
            size: SV.height,
            rect: {
              aspect: SV.width / SV.height
            }
          };
          xP(ZV, Lp), ZV.rect && xP(ZV.rect, Tp), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(ZV);
          const cV = {
              light: this._lights.lights.length - 1
            },
            bV = PV.parent;
          if (bV && AP(SV, bV)) {
            const VV = tV.get(bV);
            if (VV) {
              const PV = this._exporter._nodes[VV];
              return MP(XV, PV), PV.extensions || (PV.extensions = {}), PV.extensions[kp] = cV, void fV(null)
            }
          }
          XV.extensions || (XV.extensions = {}), XV.extensions[kp] = cV, fV(XV)
        }))
      }
    }
    let ep = !1;

    function sp() {
      ep || (ep = !0, ut.RegisterExtension(kp, (VV => new np(VV))))
    }
    sp();
    const Yp = "KHR_materials_anisotropy";
    class Up {
      constructor(VV) {
        this.name = Yp, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof CX) {
          if (PV.anisotropy.isEnabled && !PV.anisotropy.legacy) return PV.anisotropy.texture && tV.push(PV.anisotropy.texture), tV
        } else if (PV instanceof HX && PV.specularRoughnessAnisotropy > 0) {
          const VV = function(VV) {
            const XV = VV.specularRoughnessAnisotropyTexture,
              PV = VV.geometryTangentTexture;
            return `${XV&&XV.getInternalTexture()?XV.getInternalTexture().uniqueId:"NoStrength"}_${PV&&PV.getInternalTexture()?PV.getInternalTexture().uniqueId:"NoTangent"}`
          }(PV);
          if (this._anisoTexturesMap[VV]) tV.push(this._anisoTexturesMap[VV]);
          else {
            const XV = await async function(VV) {
              const XV = VV.xJ(),
                PV = VV.specularRoughnessAnisotropyTexture,
                tV = VV.geometryTangentTexture;
              return PV || tV ? await IP("AnisotropyTexture", jP(tV ? SP(tV, 0) : gP(1), tV ? SP(tV, 1) : gP(0), PV ? SP(PV, 0) : gP(1)), XV) : null
            }(PV);
            XV && (tV.push(XV), this._anisoTexturesMap[VV] = XV)
          }
          return tV
        }
        return []
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          var tV;
          if (PV instanceof CX) {
            if (!PV.anisotropy.isEnabled || PV.anisotropy.legacy) return void VV(XV);
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            const tV = this._exporter._materialExporter.getTextureInfo(PV.anisotropy.texture),
              pV = {
                anisotropyStrength: PV.anisotropy.intensity,
                anisotropyRotation: PV.anisotropy.angle,
                anisotropyTexture: tV ?? void 0
              };
            null !== pV.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Yp] = pV
          } else if (PV instanceof HX && PV.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            let pV = PV.specularRoughnessTexture;
            PV._useRoughnessFromMetallicTextureGreen && (pV = PV.baseMetalnessTexture);
            const fV = this._anisoTexturesMap[PV.id];
            if (!pV && !fV) {
              let tV = PV.specularRoughness,
                pV = PV.specularRoughnessAnisotropy;
              if (!PV._useGltfStyleAnisotropy) {
                const VV = function(VV, XV) {
                  const PV = VV * VV,
                    tV = PV * Math.sqrt(2 / (1 + (1 - XV) * (1 - XV))),
                    pV = (1 - XV) * tV;
                  return {
                    newBaseRoughness: Math.sqrt(pV),
                    newAnisotropyStrength: Math.min(Math.sqrt((tV - PV) / Math.max(1 - PV, 1e-4)), 1)
                  }
                }(PV.specularRoughness, PV.specularRoughnessAnisotropy);
                tV = VV.newBaseRoughness, pV = VV.newAnisotropyStrength
              }
              XV.pbrMetallicRoughness && (XV.pbrMetallicRoughness.roughnessFactor = tV);
              const fV = {
                anisotropyStrength: pV,
                anisotropyRotation: PV.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return XV.extensions[Yp] = fV, VV(XV)
            }
            const IV = fV ? this._exporter._materialExporter.getTextureInfo(fV) : null,
              SV = {
                anisotropyStrength: PV.specularRoughnessAnisotropy,
                anisotropyRotation: PV.geometryTangentAngle,
                anisotropyTexture: IV || void 0,
                extensions: {}
              };
            PV._useGltfStyleAnisotropy || (XV.extensions.KHR_materials_openpbr = {}, (tV = this._exporter._glTF).extensionsUsed || (tV.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Yp] = SV
          }
          VV(XV)
        }))
      }
    }
    let Cp = !1;

    function lp() {
      Cp || (Cp = !0, ut.RegisterExtension(Yp, (VV => new Up(VV))))
    }
    lp();
    const Ep = "KHR_materials_clearcoat";

    function Op(VV, XV) {
      const PV = new WV.g(XV.name, XV.xJ());
      return PV._texture = VV, PV.coordinatesIndex = XV.coordinatesIndex, XV instanceof WV.g && (PV.uOffset = XV.uOffset, PV.vOffset = XV.vOffset, PV.uScale = XV.uScale, PV.vScale = XV.vScale, PV.wAng = XV.wAng), PV.wrapU = XV.wrapU, PV.wrapV = XV.wrapV, PV
    }
    class Fp {
      constructor(VV) {
        this.name = Ep, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = VV
      }
      dispose() {
        for (const VV of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[VV].dispose()
        }
        this._mergedTexturesMap = {};
        for (const VV of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[VV].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof CX) {
          if (PV.clearCoat.isEnabled) return PV.clearCoat.texture && tV.push(PV.clearCoat.texture), !PV.clearCoat.useRoughnessFromMainTexture && PV.clearCoat.textureRoughness && tV.push(PV.clearCoat.textureRoughness), PV.clearCoat.bumpTexture && tV.push(PV.clearCoat.bumpTexture), tV
        } else if (PV instanceof HX && PV.coatWeight > 0) {
          let VV = !1;
          if (PV.coatWeightTexture ? PV.coatRoughnessTexture ? PV._useCoatRoughnessFromGreenChannel && PV.coatWeightTexture.getInternalTexture() === PV.coatRoughnessTexture.getInternalTexture() ? (tV.push(PV.coatWeightTexture), tV.push(PV.coatRoughnessTexture)) : VV = !0 : tV.push(PV.coatWeightTexture) : PV.coatRoughnessTexture && (PV._useCoatRoughnessFromGreenChannel ? tV.push(PV.coatRoughnessTexture) : VV = !0), VV) {
            const VV = function(VV) {
              const XV = VV.coatWeightTexture,
                PV = XV && XV.getInternalTexture() ? XV.getInternalTexture().uniqueId : "NoCoat",
                tV = VV.coatRoughnessTexture;
              return `${PV}_${tV&&tV.getInternalTexture()?tV.getInternalTexture().uniqueId:"NoRoughness"}`
            }(PV);
            if (!this._cachedInternalTexturesMap[VV]) {
              const XV = await async function(VV) {
                const XV = VV.xJ(),
                  PV = VV.coatWeightTexture,
                  tV = VV.coatRoughnessTexture;
                return PV || tV ? (await IP("CoatTexture", jP(PV ? SP(PV, 0) : gP(1), tV ? SP(tV, VV._useCoatRoughnessFromGreenChannel ? 1 : 0) : gP(1)), XV)).getInternalTexture() : null
              }(PV);
              XV && (this._cachedInternalTexturesMap[VV] = XV)
            }
            this._cachedInternalTexturesMap[VV] && (PV.coatWeightTexture && (this._mergedTexturesMap[PV.coatWeightTexture.uniqueId] = Op(this._cachedInternalTexturesMap[VV], PV.coatWeightTexture), tV.push(this._mergedTexturesMap[PV.coatWeightTexture.uniqueId])), PV.coatRoughnessTexture && (this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId] = Op(this._cachedInternalTexturesMap[VV], PV.coatRoughnessTexture), tV.push(this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId])))
          }
          return PV.geometryCoatNormalTexture && tV.push(PV.geometryCoatNormalTexture), tV
        }
        return []
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          if (PV instanceof CX) {
            if (!PV.clearCoat.isEnabled) return void VV(XV);
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            const tV = this._exporter._materialExporter.getTextureInfo(PV.clearCoat.texture);
            let pV;
            pV = PV.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(PV.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(PV.clearCoat.textureRoughness), PV.clearCoat.isTintEnabled && EX.i.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${PV.name}`), PV.clearCoat.remapF0OnInterfaceChange && EX.i.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${PV.name}`);
            const fV = this._exporter._materialExporter.getTextureInfo(PV.clearCoat.bumpTexture),
              IV = {
                clearcoatFactor: PV.clearCoat.intensity,
                clearcoatTexture: tV ?? void 0,
                clearcoatRoughnessFactor: PV.clearCoat.roughness,
                clearcoatRoughnessTexture: pV ?? void 0,
                clearcoatNormalTexture: fV ?? void 0
              };
            null === IV.clearcoatTexture && null === IV.clearcoatRoughnessTexture && null === IV.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Ep] = IV
          } else if (PV instanceof HX) {
            if (0 == PV.coatWeight) return void VV(XV);
            let tV, pV, fV, IV;
            this._wasUsed = !0, XV.extensions = XV.extensions || {}, PV.coatWeightTexture && (tV = this._mergedTexturesMap[PV.coatWeightTexture.uniqueId], pV = this._exporter._materialExporter.getTextureInfo(tV)), PV.coatRoughnessTexture && (fV = this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId], IV = this._exporter._materialExporter.getTextureInfo(fV)), PV.coatColorTexture && EX.i.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${PV.name}`);
            const SV = this._exporter._materialExporter.getTextureInfo(PV.geometryCoatNormalTexture),
              gV = {
                clearcoatFactor: PV.coatWeight,
                clearcoatTexture: pV ?? void 0,
                clearcoatRoughnessFactor: PV.coatRoughness,
                clearcoatRoughnessTexture: IV ?? void 0,
                clearcoatNormalTexture: SV ?? void 0
              };
            null === gV.clearcoatTexture && null === gV.clearcoatRoughnessTexture && null === gV.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Ep] = gV
          }
          VV(XV)
        }))
      }
    }
    let Kp = !1;

    function rp() {
      Kp || (Kp = !0, ut.RegisterExtension(Ep, (VV => new Fp(VV))))
    }
    rp();
    const Wp = "KHR_materials_coat";

    function dp(VV) {
      const XV = VV.coatRoughnessAnisotropyTexture,
        PV = VV.geometryCoatTangentTexture;
      return `${XV&&XV.getInternalTexture()?XV.getInternalTexture().uniqueId:"NoStrength"}_${PV&&PV.getInternalTexture()?PV.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function ap(VV, XV) {
      const PV = new WV.g(XV.name, XV.xJ());
      return PV._texture = VV, PV.coordinatesIndex = XV.coordinatesIndex, XV instanceof WV.g && (PV.uOffset = XV.uOffset, PV.vOffset = XV.vOffset, PV.uScale = XV.uScale, PV.vScale = XV.vScale, PV.wAng = XV.wAng), PV.wrapU = XV.wrapU, PV.wrapV = XV.wrapV, PV
    }
    class ip {
      constructor(VV) {
        this.name = Wp, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = VV
      }
      dispose() {
        for (const VV of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[VV].dispose()
        }
        this._mergedTexturesMap = {};
        for (const VV of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[VV].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof CX) {
          if (PV.clearCoat.isEnabled) return PV.clearCoat.texture && tV.push(PV.clearCoat.texture), !PV.clearCoat.useRoughnessFromMainTexture && PV.clearCoat.textureRoughness && tV.push(PV.clearCoat.textureRoughness), PV.clearCoat.bumpTexture && tV.push(PV.clearCoat.bumpTexture), PV.clearCoat.tintTexture && tV.push(PV.clearCoat.tintTexture), tV
        } else if (PV instanceof HX && PV.coatWeight > 0) {
          let VV = !1;
          if (PV.coatWeightTexture ? PV.coatRoughnessTexture ? PV._useCoatRoughnessFromGreenChannel && PV.coatWeightTexture.getInternalTexture() === PV.coatRoughnessTexture.getInternalTexture() ? (tV.push(PV.coatWeightTexture), tV.push(PV.coatRoughnessTexture)) : VV = !0 : tV.push(PV.coatWeightTexture) : PV.coatRoughnessTexture && (PV._useCoatRoughnessFromGreenChannel ? tV.push(PV.coatRoughnessTexture) : VV = !0), VV) {
            const VV = function(VV) {
              const XV = VV.coatWeightTexture,
                PV = XV && XV.getInternalTexture() ? XV.getInternalTexture().uniqueId : "NoCoat",
                tV = VV.coatRoughnessTexture;
              return `${PV}_${tV&&tV.getInternalTexture()?tV.getInternalTexture().uniqueId:"NoRoughness"}`
            }(PV);
            if (!this._cachedInternalTexturesMap[VV]) {
              const XV = await async function(VV) {
                const XV = VV.xJ(),
                  PV = VV.coatWeightTexture,
                  tV = VV.coatRoughnessTexture;
                return PV || tV ? (await IP("CoatTexture", jP(PV ? SP(PV, 0) : gP(1), tV ? SP(tV, VV._useCoatRoughnessFromGreenChannel ? 1 : 0) : gP(1)), XV)).getInternalTexture() : null
              }(PV);
              XV && (this._cachedInternalTexturesMap[VV] = XV)
            }
            this._cachedInternalTexturesMap[VV] && (PV.coatWeightTexture && (this._mergedTexturesMap[PV.coatWeightTexture.uniqueId] = ap(this._cachedInternalTexturesMap[VV], PV.coatWeightTexture), tV.push(this._mergedTexturesMap[PV.coatWeightTexture.uniqueId])), PV.coatRoughnessTexture && (this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId] = ap(this._cachedInternalTexturesMap[VV], PV.coatRoughnessTexture), tV.push(this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId])))
          }
          if (PV.geometryCoatNormalTexture && tV.push(PV.geometryCoatNormalTexture), PV.coatColorTexture && tV.push(PV.coatColorTexture), PV.coatRoughnessAnisotropy > 0) {
            const VV = dp(PV);
            if (this._mergedTexturesMap[VV]) tV.push(this._mergedTexturesMap[VV]);
            else {
              const XV = await async function(VV) {
                const XV = VV.xJ(),
                  PV = VV.coatRoughnessAnisotropyTexture,
                  tV = VV.geometryCoatTangentTexture;
                return PV || tV ? await IP("AnisotropyTexture", jP(tV ? SP(tV, 0) : gP(1), tV ? SP(tV, 1) : gP(0), PV ? SP(PV, 0) : gP(1)), XV) : null
              }(PV);
              XV && (tV.push(XV), this._mergedTexturesMap[VV] = XV)
            }
            return tV
          }
          return tV
        }
        return []
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          var tV;
          if (PV instanceof CX) {
            if (!PV.clearCoat.isEnabled) return void VV(XV);
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            const tV = this._exporter._materialExporter.getTextureInfo(PV.clearCoat.texture);
            let pV, fV;
            pV = PV.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(PV.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(PV.clearCoat.textureRoughness), PV.clearCoat.isTintEnabled && (fV = this._exporter._materialExporter.getTextureInfo(PV.clearCoat.tintTexture));
            const IV = this._exporter._materialExporter.getTextureInfo(PV.clearCoat.bumpTexture),
              SV = PV.clearCoat.indexOfRefraction,
              gV = {
                coatFactor: PV.clearCoat.intensity,
                coatTexture: tV ?? void 0,
                coatRoughnessFactor: PV.clearCoat.roughness,
                coatRoughnessTexture: pV ?? void 0,
                coatNormalTexture: IV ?? void 0,
                coatColorFactor: PV.clearCoat.tintColor.lfV(),
                coatColorTexture: fV ?? void 0,
                coatIor: 1.5 !== SV ? SV : void 0
              };
            null === gV.coatTexture && null === gV.coatRoughnessTexture && null === gV.coatRoughnessTexture && null === gV.coatColorTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Wp] = gV
          } else if (PV instanceof HX) {
            if (0 == PV.coatWeight) return void VV(XV);
            let pV, fV, IV, SV;
            this._wasUsed = !0, XV.extensions = XV.extensions || {}, PV.coatWeightTexture && (pV = this._mergedTexturesMap[PV.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[PV.coatWeightTexture.uniqueId] : PV.coatWeightTexture, fV = this._exporter._materialExporter.getTextureInfo(pV)), PV.coatRoughnessTexture && (IV = this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[PV.coatRoughnessTexture.uniqueId] : PV.coatRoughnessTexture, SV = this._exporter._materialExporter.getTextureInfo(IV));
            const gV = this._exporter._materialExporter.getTextureInfo(PV.geometryCoatNormalTexture),
              jV = this._exporter._materialExporter.getTextureInfo(PV.coatColorTexture),
              ZV = PV.coatIor,
              cV = PV.coatDarkening,
              bV = PV.coatRoughnessTexture,
              kV = dp(PV),
              LV = this._mergedTexturesMap[kV];
            let TV, wV = 0,
              nV = 0;
            if (PV.coatRoughnessAnisotropy > 0) {
              if (bV || LV) {
                const VV = LV ? this._exporter._materialExporter.getTextureInfo(LV) : null;
                wV = PV.coatRoughnessAnisotropy, nV = PV.geometryCoatTangentAngle, TV = VV || void 0
              } else {
                let VV = PV.coatRoughness,
                  tV = PV.coatRoughnessAnisotropy;
                if (!PV._useGltfStyleAnisotropy) {
                  const XV = function(VV, XV) {
                    const PV = VV * VV,
                      tV = PV * Math.sqrt(2 / (1 + (1 - XV) * (1 - XV))),
                      pV = (1 - XV) * tV;
                    return {
                      newBaseRoughness: Math.sqrt(pV),
                      newAnisotropyStrength: Math.min(Math.sqrt((tV - PV) / Math.max(1 - PV, 1e-4)), 1)
                    }
                  }(PV.coatRoughness, PV.coatRoughnessAnisotropy);
                  VV = XV.newBaseRoughness, tV = XV.newAnisotropyStrength
                }
                XV.pbrMetallicRoughness && (XV.pbrMetallicRoughness.roughnessFactor = VV), wV = tV, nV = PV.geometryCoatTangentAngle + .5 * Math.PI, TV = void 0
              }
              PV._useGltfStyleAnisotropy || (XV.extensions.KHR_materials_openpbr = {}, (tV = this._exporter._glTF).extensionsUsed || (tV.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const eV = {
              coatFactor: PV.coatWeight,
              coatTexture: fV ?? void 0,
              coatRoughnessFactor: PV.coatRoughness,
              coatRoughnessTexture: SV ?? void 0,
              coatNormalTexture: gV ?? void 0,
              coatColorFactor: PV.coatColor.lfV(),
              coatColorTexture: jV ?? void 0,
              coatIor: 1.5 !== ZV ? ZV : void 0,
              coatDarkeningFactor: 1 !== cV ? cV : void 0,
              coatAnisotropyRotation: nV,
              coatAnisotropyStrength: wV,
              coatAnisotropyTexture: TV
            };
            null === eV.coatTexture && null === eV.coatRoughnessTexture && null === eV.coatRoughnessTexture && null === eV.coatAnisotropyTexture && null === eV.coatColorTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Wp] = eV
          }
          VV(XV)
        }))
      }
    }
    let zp = !1;

    function vp() {
      zp || (zp = !0, ut.RegisterExtension(Wp, (VV => new ip(VV))))
    }
    vp();
    let Dp = (() => {
      var VV, XV, PV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, KV, rV, WV, dV, aV, iV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, RV, MV, AV, yV, xV, HV, mV, VX, XX, PX, tX, pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX;
      let YX, UX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP, lP, EP, OP, FP, KP, rP, WP, dP, aP, iP, zP, uP, vP, DP, BP, QP = CX,
        oP = [],
        hP = [],
        qP = [],
        GP = [],
        JP = [],
        NP = [],
        RP = [],
        MP = [],
        AP = [],
        yP = [],
        xP = [],
        HP = [],
        mP = [],
        Vt = [],
        Xt = [],
        Pt = [],
        tt = [],
        pt = [],
        ft = [],
        It = [],
        St = [],
        gt = [],
        jt = [],
        Zt = [],
        ct = [],
        bt = [],
        kt = [],
        Lt = [],
        Tt = [],
        wt = [],
        nt = [],
        et = [],
        st = [],
        Yt = [],
        Ut = [],
        Ct = [],
        lt = [],
        Et = [],
        Ot = [],
        Ft = [],
        Kt = [],
        rt = [],
        Wt = [],
        dt = [],
        it = [],
        zt = [],
        ut = [],
        vt = [],
        Dt = [],
        Bt = [],
        Qt = [],
        ot = [],
        ht = [],
        qt = [],
        Gt = [],
        Jt = [],
        Nt = [],
        Rt = [],
        Mt = [],
        At = [],
        yt = [],
        xt = [],
        Ht = [],
        mt = [],
        Vp = [],
        Xp = [],
        Pp = [],
        tp = [],
        pp = [],
        fp = [],
        Ip = [],
        Sp = [],
        gp = [],
        jp = [],
        Zp = [],
        cp = [],
        bp = [],
        kp = [],
        Lp = [],
        Tp = [],
        wp = [],
        np = [],
        ep = [],
        sp = [],
        Yp = [],
        Up = [],
        Cp = [],
        lp = [],
        Ep = [],
        Op = [],
        Fp = [],
        Kp = [],
        rp = [],
        Wp = [],
        dp = [],
        ap = [],
        ip = [],
        zp = [],
        vp = [],
        Dp = [],
        Bp = [],
        Qp = [],
        op = [],
        hp = [],
        qp = [],
        Gp = [],
        Jp = [],
        Np = [],
        Rp = [],
        Mp = [],
        Ap = [],
        yp = [],
        xp = [],
        Hp = [],
        mp = [],
        Vf = [],
        Xf = [],
        Pf = [],
        tf = [],
        pf = [],
        ff = [],
        If = [],
        Sf = [],
        gf = [],
        jf = [],
        Zf = [],
        bf = [],
        kf = [],
        Lf = [],
        Tf = [],
        wf = [],
        nf = [],
        ef = [];
      return VV = class extends QP {
        get directIntensity() {
          return (0, OV.c)(this, XV, "f")
        }
        set directIntensity(VV) {
          (0, OV.g)(this, XV, VV, "f")
        }
        get emissiveIntensity() {
          return (0, OV.c)(this, PV, "f")
        }
        set emissiveIntensity(VV) {
          (0, OV.g)(this, PV, VV, "f")
        }
        get environmentIntensity() {
          return (0, OV.c)(this, tV, "f")
        }
        set environmentIntensity(VV) {
          (0, OV.g)(this, tV, VV, "f")
        }
        get specularIntensity() {
          return (0, OV.c)(this, pV, "f")
        }
        set specularIntensity(VV) {
          (0, OV.g)(this, pV, VV, "f")
        }
        get disableBumpMap() {
          return (0, OV.c)(this, IV, "f")
        }
        set disableBumpMap(VV) {
          (0, OV.g)(this, IV, VV, "f")
        }
        get albedoTexture() {
          return (0, OV.c)(this, SV, "f")
        }
        set albedoTexture(VV) {
          (0, OV.g)(this, SV, VV, "f")
        }
        get baseWeightTexture() {
          return (0, OV.c)(this, gV, "f")
        }
        set baseWeightTexture(VV) {
          (0, OV.g)(this, gV, VV, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, OV.c)(this, jV, "f")
        }
        set baseDiffuseRoughnessTexture(VV) {
          (0, OV.g)(this, jV, VV, "f")
        }
        get ambientTexture() {
          return (0, OV.c)(this, ZV, "f")
        }
        set ambientTexture(VV) {
          (0, OV.g)(this, ZV, VV, "f")
        }
        get ambientTextureStrength() {
          return (0, OV.c)(this, cV, "f")
        }
        set ambientTextureStrength(VV) {
          (0, OV.g)(this, cV, VV, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, OV.c)(this, bV, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(VV) {
          (0, OV.g)(this, bV, VV, "f")
        }
        get opacityTexture() {
          return (0, OV.c)(this, kV, "f")
        }
        set opacityTexture(VV) {
          (0, OV.g)(this, kV, VV, "f")
        }
        get reflectionTexture() {
          return (0, OV.c)(this, LV, "f")
        }
        set reflectionTexture(VV) {
          (0, OV.g)(this, LV, VV, "f")
        }
        get emissiveTexture() {
          return (0, OV.c)(this, TV, "f")
        }
        set emissiveTexture(VV) {
          (0, OV.g)(this, TV, VV, "f")
        }
        get reflectivityTexture() {
          return (0, OV.c)(this, wV, "f")
        }
        set reflectivityTexture(VV) {
          (0, OV.g)(this, wV, VV, "f")
        }
        get metallicTexture() {
          return (0, OV.c)(this, nV, "f")
        }
        set metallicTexture(VV) {
          (0, OV.g)(this, nV, VV, "f")
        }
        get metallic() {
          return (0, OV.c)(this, eV, "f")
        }
        set metallic(VV) {
          (0, OV.g)(this, eV, VV, "f")
        }
        get roughness() {
          return (0, OV.c)(this, sV, "f")
        }
        set roughness(VV) {
          (0, OV.g)(this, sV, VV, "f")
        }
        get metallicF0Factor() {
          return (0, OV.c)(this, YV, "f")
        }
        set metallicF0Factor(VV) {
          (0, OV.g)(this, YV, VV, "f")
        }
        get metallicReflectanceColor() {
          return (0, OV.c)(this, UV, "f")
        }
        set metallicReflectanceColor(VV) {
          (0, OV.g)(this, UV, VV, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, OV.c)(this, CV, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(VV) {
          (0, OV.g)(this, CV, VV, "f")
        }
        get metallicReflectanceTexture() {
          return (0, OV.c)(this, lV, "f")
        }
        set metallicReflectanceTexture(VV) {
          (0, OV.g)(this, lV, VV, "f")
        }
        get reflectanceTexture() {
          return (0, OV.c)(this, EV, "f")
        }
        set reflectanceTexture(VV) {
          (0, OV.g)(this, EV, VV, "f")
        }
        get microSurfaceTexture() {
          return (0, OV.c)(this, KV, "f")
        }
        set microSurfaceTexture(VV) {
          (0, OV.g)(this, KV, VV, "f")
        }
        get bumpTexture() {
          return (0, OV.c)(this, rV, "f")
        }
        set bumpTexture(VV) {
          (0, OV.g)(this, rV, VV, "f")
        }
        get lightmapTexture() {
          return (0, OV.c)(this, WV, "f")
        }
        set lightmapTexture(VV) {
          (0, OV.g)(this, WV, VV, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(VV) {
          this.subSurface.refractionTexture = VV, VV ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, OV.c)(this, dV, "f")
        }
        set ambientColor(VV) {
          (0, OV.g)(this, dV, VV, "f")
        }
        get albedoColor() {
          return (0, OV.c)(this, aV, "f")
        }
        set albedoColor(VV) {
          (0, OV.g)(this, aV, VV, "f")
        }
        get baseWeight() {
          return (0, OV.c)(this, iV, "f")
        }
        set baseWeight(VV) {
          (0, OV.g)(this, iV, VV, "f")
        }
        get baseDiffuseRoughness() {
          return (0, OV.c)(this, uV, "f")
        }
        set baseDiffuseRoughness(VV) {
          (0, OV.g)(this, uV, VV, "f")
        }
        get reflectivityColor() {
          return (0, OV.c)(this, vV, "f")
        }
        set reflectivityColor(VV) {
          (0, OV.g)(this, vV, VV, "f")
        }
        get reflectionColor() {
          return (0, OV.c)(this, DV, "f")
        }
        set reflectionColor(VV) {
          (0, OV.g)(this, DV, VV, "f")
        }
        get emissiveColor() {
          return (0, OV.c)(this, BV, "f")
        }
        set emissiveColor(VV) {
          (0, OV.g)(this, BV, VV, "f")
        }
        get microSurface() {
          return (0, OV.c)(this, QV, "f")
        }
        set microSurface(VV) {
          (0, OV.g)(this, QV, VV, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(VV) {
          this.subSurface.indexOfRefraction = VV
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(VV) {
          this.subSurface.invertRefractionY = VV
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(VV) {
          this.subSurface.linkRefractionWithTransparency = VV, VV && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, OV.c)(this, oV, "f")
        }
        set useLightmapAsShadowmap(VV) {
          (0, OV.g)(this, oV, VV, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, OV.c)(this, hV, "f")
        }
        set useAlphaFromAlbedoTexture(VV) {
          (0, OV.g)(this, hV, VV, "f")
        }
        get forceAlphaTest() {
          return (0, OV.c)(this, qV, "f")
        }
        set forceAlphaTest(VV) {
          (0, OV.g)(this, qV, VV, "f")
        }
        get alphaCutOff() {
          return (0, OV.c)(this, GV, "f")
        }
        set alphaCutOff(VV) {
          (0, OV.g)(this, GV, VV, "f")
        }
        get useSpecularOverAlpha() {
          return (0, OV.c)(this, JV, "f")
        }
        set useSpecularOverAlpha(VV) {
          (0, OV.g)(this, JV, VV, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, OV.c)(this, RV, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(VV) {
          (0, OV.g)(this, RV, VV, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, OV.c)(this, MV, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(VV) {
          (0, OV.g)(this, MV, VV, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, OV.c)(this, AV, "f")
        }
        set useRoughnessFromMetallicTextureGreen(VV) {
          (0, OV.g)(this, AV, VV, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, OV.c)(this, yV, "f")
        }
        set useMetallnessFromMetallicTextureBlue(VV) {
          (0, OV.g)(this, yV, VV, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, OV.c)(this, xV, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(VV) {
          (0, OV.g)(this, xV, VV, "f")
        }
        get useAmbientInGrayScale() {
          return (0, OV.c)(this, HV, "f")
        }
        set useAmbientInGrayScale(VV) {
          (0, OV.g)(this, HV, VV, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, OV.c)(this, mV, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(VV) {
          (0, OV.g)(this, mV, VV, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === CX.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(VV) {
          VV !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = VV ? CX.LIGHTFALLOFF_PHYSICAL : CX.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === CX.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(VV) {
          VV !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = VV ? CX.LIGHTFALLOFF_GLTF : CX.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, OV.c)(this, VX, "f")
        }
        set useRadianceOverAlpha(VV) {
          (0, OV.g)(this, VX, VV, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, OV.c)(this, XX, "f")
        }
        set useObjectSpaceNormalMap(VV) {
          (0, OV.g)(this, XX, VV, "f")
        }
        get useParallax() {
          return (0, OV.c)(this, PX, "f")
        }
        set useParallax(VV) {
          (0, OV.g)(this, PX, VV, "f")
        }
        get useParallaxOcclusion() {
          return (0, OV.c)(this, tX, "f")
        }
        set useParallaxOcclusion(VV) {
          (0, OV.g)(this, tX, VV, "f")
        }
        get parallaxScaleBias() {
          return (0, OV.c)(this, pX, "f")
        }
        set parallaxScaleBias(VV) {
          (0, OV.g)(this, pX, VV, "f")
        }
        get disableLighting() {
          return (0, OV.c)(this, fX, "f")
        }
        set disableLighting(VV) {
          (0, OV.g)(this, fX, VV, "f")
        }
        get forceIrradianceInFragment() {
          return (0, OV.c)(this, IX, "f")
        }
        set forceIrradianceInFragment(VV) {
          (0, OV.g)(this, IX, VV, "f")
        }
        get maxSimultaneousLights() {
          return (0, OV.c)(this, SX, "f")
        }
        set maxSimultaneousLights(VV) {
          (0, OV.g)(this, SX, VV, "f")
        }
        get invertNormalMapX() {
          return (0, OV.c)(this, gX, "f")
        }
        set invertNormalMapX(VV) {
          (0, OV.g)(this, gX, VV, "f")
        }
        get invertNormalMapY() {
          return (0, OV.c)(this, jX, "f")
        }
        set invertNormalMapY(VV) {
          (0, OV.g)(this, jX, VV, "f")
        }
        get twoSidedLighting() {
          return (0, OV.c)(this, ZX, "f")
        }
        set twoSidedLighting(VV) {
          (0, OV.g)(this, ZX, VV, "f")
        }
        get useAlphaFresnel() {
          return (0, OV.c)(this, cX, "f")
        }
        set useAlphaFresnel(VV) {
          (0, OV.g)(this, cX, VV, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, OV.c)(this, bX, "f")
        }
        set useLinearAlphaFresnel(VV) {
          (0, OV.g)(this, bX, VV, "f")
        }
        get environmentBRDFTexture() {
          return (0, OV.c)(this, kX, "f")
        }
        set environmentBRDFTexture(VV) {
          (0, OV.g)(this, kX, VV, "f")
        }
        get forceNormalForward() {
          return (0, OV.c)(this, LX, "f")
        }
        set forceNormalForward(VV) {
          (0, OV.g)(this, LX, VV, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, OV.c)(this, TX, "f")
        }
        set enableSpecularAntiAliasing(VV) {
          (0, OV.g)(this, TX, VV, "f")
        }
        get useHorizonOcclusion() {
          return (0, OV.c)(this, wX, "f")
        }
        set useHorizonOcclusion(VV) {
          (0, OV.g)(this, wX, VV, "f")
        }
        get useRadianceOcclusion() {
          return (0, OV.c)(this, nX, "f")
        }
        set useRadianceOcclusion(VV) {
          (0, OV.g)(this, nX, VV, "f")
        }
        get unlit() {
          return (0, OV.c)(this, eX, "f")
        }
        set unlit(VV) {
          (0, OV.g)(this, eX, VV, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, OV.c)(this, sX, "f")
        }
        set applyDecalMapAfterDetailMap(VV) {
          (0, OV.g)(this, sX, VV, "f")
        }
        constructor(fV, FV) {
          super(fV, FV, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), XV.set(this, ((0, OV.k)(this, oP), (0, OV.k)(this, hP, 1))), PV.set(this, ((0, OV.k)(this, qP), (0, OV.k)(this, GP, 1))), tV.set(this, ((0, OV.k)(this, JP), (0, OV.k)(this, NP, 1))), pV.set(this, ((0, OV.k)(this, RP), (0, OV.k)(this, MP, 1))), IV.set(this, ((0, OV.k)(this, AP), (0, OV.k)(this, yP, !1))), SV.set(this, ((0, OV.k)(this, xP), (0, OV.k)(this, HP, void 0))), gV.set(this, ((0, OV.k)(this, mP), (0, OV.k)(this, Vt, void 0))), jV.set(this, ((0, OV.k)(this, Xt), (0, OV.k)(this, Pt, void 0))), ZV.set(this, ((0, OV.k)(this, tt), (0, OV.k)(this, pt, void 0))), cV.set(this, ((0, OV.k)(this, ft), (0, OV.k)(this, It, 1))), bV.set(this, ((0, OV.k)(this, St), (0, OV.k)(this, gt, VV.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), kV.set(this, ((0, OV.k)(this, jt), (0, OV.k)(this, Zt, void 0))), LV.set(this, ((0, OV.k)(this, ct), (0, OV.k)(this, bt, void 0))), TV.set(this, ((0, OV.k)(this, kt), (0, OV.k)(this, Lt, void 0))), wV.set(this, ((0, OV.k)(this, Tt), (0, OV.k)(this, wt, void 0))), nV.set(this, ((0, OV.k)(this, nt), (0, OV.k)(this, et, void 0))), eV.set(this, ((0, OV.k)(this, st), (0, OV.k)(this, Yt, void 0))), sV.set(this, ((0, OV.k)(this, Ut), (0, OV.k)(this, Ct, void 0))), YV.set(this, ((0, OV.k)(this, lt), (0, OV.k)(this, Et, 1))), UV.set(this, ((0, OV.k)(this, Ot), (0, OV.k)(this, Ft, NV.d.White()))), CV.set(this, ((0, OV.k)(this, Kt), (0, OV.k)(this, rt, !1))), lV.set(this, ((0, OV.k)(this, Wt), (0, OV.k)(this, dt, void 0))), EV.set(this, ((0, OV.k)(this, it), (0, OV.k)(this, zt, void 0))), KV.set(this, ((0, OV.k)(this, ut), (0, OV.k)(this, vt, void 0))), rV.set(this, ((0, OV.k)(this, Dt), (0, OV.k)(this, Bt, void 0))), WV.set(this, ((0, OV.k)(this, Qt), (0, OV.k)(this, ot, void 0))), dV.set(this, ((0, OV.k)(this, ht), (0, OV.k)(this, qt, new NV.d(0, 0, 0)))), aV.set(this, ((0, OV.k)(this, Gt), (0, OV.k)(this, Jt, new NV.d(1, 1, 1)))), iV.set(this, ((0, OV.k)(this, Nt), (0, OV.k)(this, Rt, 1))), uV.set(this, ((0, OV.k)(this, Mt), (0, OV.k)(this, At, void 0))), vV.set(this, ((0, OV.k)(this, yt), (0, OV.k)(this, xt, new NV.d(1, 1, 1)))), DV.set(this, ((0, OV.k)(this, Ht), (0, OV.k)(this, mt, new NV.d(1, 1, 1)))), BV.set(this, ((0, OV.k)(this, Vp), (0, OV.k)(this, Xp, new NV.d(0, 0, 0)))), QV.set(this, ((0, OV.k)(this, Pp), (0, OV.k)(this, tp, 1))), oV.set(this, ((0, OV.k)(this, pp), (0, OV.k)(this, fp, !1))), hV.set(this, ((0, OV.k)(this, Ip), (0, OV.k)(this, Sp, !1))), qV.set(this, ((0, OV.k)(this, gp), (0, OV.k)(this, jp, !1))), GV.set(this, ((0, OV.k)(this, Zp), (0, OV.k)(this, cp, .4))), JV.set(this, ((0, OV.k)(this, bp), (0, OV.k)(this, kp, !0))), RV.set(this, ((0, OV.k)(this, Lp), (0, OV.k)(this, Tp, !1))), MV.set(this, ((0, OV.k)(this, wp), (0, OV.k)(this, np, !0))), AV.set(this, ((0, OV.k)(this, ep), (0, OV.k)(this, sp, !1))), yV.set(this, ((0, OV.k)(this, Yp), (0, OV.k)(this, Up, !1))), xV.set(this, ((0, OV.k)(this, Cp), (0, OV.k)(this, lp, !1))), HV.set(this, ((0, OV.k)(this, Ep), (0, OV.k)(this, Op, !1))), mV.set(this, ((0, OV.k)(this, Fp), (0, OV.k)(this, Kp, !1))), VX.set(this, ((0, OV.k)(this, rp), (0, OV.k)(this, Wp, !0))), XX.set(this, ((0, OV.k)(this, dp), (0, OV.k)(this, ap, !1))), PX.set(this, ((0, OV.k)(this, ip), (0, OV.k)(this, zp, !1))), tX.set(this, ((0, OV.k)(this, vp), (0, OV.k)(this, Dp, !1))), pX.set(this, ((0, OV.k)(this, Bp), (0, OV.k)(this, Qp, .05))), fX.set(this, ((0, OV.k)(this, op), (0, OV.k)(this, hp, !1))), IX.set(this, ((0, OV.k)(this, qp), (0, OV.k)(this, Gp, !1))), SX.set(this, ((0, OV.k)(this, Jp), (0, OV.k)(this, Np, 4))), gX.set(this, ((0, OV.k)(this, Rp), (0, OV.k)(this, Mp, !1))), jX.set(this, ((0, OV.k)(this, Ap), (0, OV.k)(this, yp, !1))), ZX.set(this, ((0, OV.k)(this, xp), (0, OV.k)(this, Hp, !1))), cX.set(this, ((0, OV.k)(this, mp), (0, OV.k)(this, Vf, !1))), bX.set(this, ((0, OV.k)(this, Xf), (0, OV.k)(this, Pf, !1))), kX.set(this, ((0, OV.k)(this, tf), (0, OV.k)(this, pf, null))), LX.set(this, ((0, OV.k)(this, ff), (0, OV.k)(this, If, !1))), TX.set(this, ((0, OV.k)(this, Sf), (0, OV.k)(this, gf, !1))), wX.set(this, ((0, OV.k)(this, jf), (0, OV.k)(this, Zf, !0))), nX.set(this, ((0, OV.k)(this, bf), (0, OV.k)(this, kf, !0))), eX.set(this, ((0, OV.k)(this, Lf), (0, OV.k)(this, Tf, !1))), sX.set(this, ((0, OV.k)(this, wf), (0, OV.k)(this, nf, !1))), (0, OV.k)(this, ef), this._environmentBRDFTexture = zV(this.xJ())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(XV) {
          let PV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const pV = lX.b.Clone((() => new VV(XV, this.xJ())), this, {
            cloneTexturesOnlyOnce: PV
          });
          return pV.id = XV, pV.name = XV, this.stencil.copyTo(pV.stencil), this._clonePlugins(pV, tV), pV
        }
        serialize() {
          const VV = super.serialize();
          return VV.customType = "BABYLON.PBRMaterial", VV
        }
        static Parse(XV, PV, tV) {
          const pV = lX.b.Parse((() => new VV(XV.name, PV)), XV, PV, tV);
          return XV.stencil && pV.stencil.parse(XV.stencil, PV, tV), fV.e._ParsePlugins(XV, pV, PV, tV), XV.clearCoat && pV.clearCoat.parse(XV.clearCoat, PV, tV), XV.anisotropy && pV.anisotropy.parse(XV.anisotropy, PV, tV), XV.brdf && pV.brdf.parse(XV.brdf, PV, tV), XV.sheen && pV.sheen.parse(XV.sheen, PV, tV), XV.subSurface && pV.subSurface.parse(XV.subSurface, PV, tV), XV.iridescence && pV.iridescence.parse(XV.iridescence, PV, tV), pV
        }
      }, XV = new WeakMap, PV = new WeakMap, tV = new WeakMap, pV = new WeakMap, IV = new WeakMap, SV = new WeakMap, gV = new WeakMap, jV = new WeakMap, ZV = new WeakMap, cV = new WeakMap, bV = new WeakMap, kV = new WeakMap, LV = new WeakMap, TV = new WeakMap, wV = new WeakMap, nV = new WeakMap, eV = new WeakMap, sV = new WeakMap, YV = new WeakMap, UV = new WeakMap, CV = new WeakMap, lV = new WeakMap, EV = new WeakMap, KV = new WeakMap, rV = new WeakMap, WV = new WeakMap, dV = new WeakMap, aV = new WeakMap, iV = new WeakMap, uV = new WeakMap, vV = new WeakMap, DV = new WeakMap, BV = new WeakMap, QV = new WeakMap, oV = new WeakMap, hV = new WeakMap, qV = new WeakMap, GV = new WeakMap, JV = new WeakMap, RV = new WeakMap, MV = new WeakMap, AV = new WeakMap, yV = new WeakMap, xV = new WeakMap, HV = new WeakMap, mV = new WeakMap, VX = new WeakMap, XX = new WeakMap, PX = new WeakMap, tX = new WeakMap, pX = new WeakMap, fX = new WeakMap, IX = new WeakMap, SX = new WeakMap, gX = new WeakMap, jX = new WeakMap, ZX = new WeakMap, cX = new WeakMap, bX = new WeakMap, kX = new WeakMap, LX = new WeakMap, TX = new WeakMap, wX = new WeakMap, nX = new WeakMap, eX = new WeakMap, sX = new WeakMap, (() => {
        const XV = "function" === typeof Symbol && Symbol.metadata ? Object.create(QP[Symbol.metadata] ?? null) : void 0;
        YX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], UX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], EX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], OX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], FX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], KX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], rX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], WX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], dX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], aX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], iX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], zX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], uX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], vX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], DX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], BX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], QX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], oX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], hX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], qX = [(0, FV.n)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], GX = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], JX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], NX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], RX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], MX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], AX = [(0, FV.C)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty", null)], yX = [(0, FV.n)("ambient"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], xX = [(0, FV.n)("albedo"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], HX = [(0, FV.K)("baseWeight"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], mX = [(0, FV.K)("baseDiffuseRoughness"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], VP = [(0, FV.n)("reflectivity"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], XP = [(0, FV.n)("reflection"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], PP = [(0, FV.n)("emissive"), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], tP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], fP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], IP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], SP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], gP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], jP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], cP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], bP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], kP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], LP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], TP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], wP = [(0, FV.K)()], nP = [(0, FV.K)()], eP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], YP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], UP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], CP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], lP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsLightsDirty")], EP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], OP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsLightsDirty")], FP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], KP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], rP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], WP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], dP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], aP = [(0, FV.g)("_markAllSubMeshesAsTexturesDirty")], iP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], zP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], uP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], vP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsTexturesDirty")], DP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], BP = [(0, FV.K)(), (0, FV.g)("_markAllSubMeshesAsMiscDirty")], (0, OV.j)(VV, null, YX, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "directIntensity" in VV,
            get: VV => VV.directIntensity,
            set: (VV, XV) => {
              VV.directIntensity = XV
            }
          },
          metadata: XV
        }, hP, qP), (0, OV.j)(VV, null, UX, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "emissiveIntensity" in VV,
            get: VV => VV.emissiveIntensity,
            set: (VV, XV) => {
              VV.emissiveIntensity = XV
            }
          },
          metadata: XV
        }, GP, JP), (0, OV.j)(VV, null, EX, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "environmentIntensity" in VV,
            get: VV => VV.environmentIntensity,
            set: (VV, XV) => {
              VV.environmentIntensity = XV
            }
          },
          metadata: XV
        }, NP, RP), (0, OV.j)(VV, null, OX, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: VV => "specularIntensity" in VV,
            get: VV => VV.specularIntensity,
            set: (VV, XV) => {
              VV.specularIntensity = XV
            }
          },
          metadata: XV
        }, MP, AP), (0, OV.j)(VV, null, FX, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: VV => "disableBumpMap" in VV,
            get: VV => VV.disableBumpMap,
            set: (VV, XV) => {
              VV.disableBumpMap = XV
            }
          },
          metadata: XV
        }, yP, xP), (0, OV.j)(VV, null, KX, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "albedoTexture" in VV,
            get: VV => VV.albedoTexture,
            set: (VV, XV) => {
              VV.albedoTexture = XV
            }
          },
          metadata: XV
        }, HP, mP), (0, OV.j)(VV, null, rX, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "baseWeightTexture" in VV,
            get: VV => VV.baseWeightTexture,
            set: (VV, XV) => {
              VV.baseWeightTexture = XV
            }
          },
          metadata: XV
        }, Vt, Xt), (0, OV.j)(VV, null, WX, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "baseDiffuseRoughnessTexture" in VV,
            get: VV => VV.baseDiffuseRoughnessTexture,
            set: (VV, XV) => {
              VV.baseDiffuseRoughnessTexture = XV
            }
          },
          metadata: XV
        }, Pt, tt), (0, OV.j)(VV, null, dX, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "ambientTexture" in VV,
            get: VV => VV.ambientTexture,
            set: (VV, XV) => {
              VV.ambientTexture = XV
            }
          },
          metadata: XV
        }, pt, ft), (0, OV.j)(VV, null, aX, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: VV => "ambientTextureStrength" in VV,
            get: VV => VV.ambientTextureStrength,
            set: (VV, XV) => {
              VV.ambientTextureStrength = XV
            }
          },
          metadata: XV
        }, It, St), (0, OV.j)(VV, null, iX, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: VV => "ambientTextureImpactOnAnalyticalLights" in VV,
            get: VV => VV.ambientTextureImpactOnAnalyticalLights,
            set: (VV, XV) => {
              VV.ambientTextureImpactOnAnalyticalLights = XV
            }
          },
          metadata: XV
        }, gt, jt), (0, OV.j)(VV, null, zX, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "opacityTexture" in VV,
            get: VV => VV.opacityTexture,
            set: (VV, XV) => {
              VV.opacityTexture = XV
            }
          },
          metadata: XV
        }, Zt, ct), (0, OV.j)(VV, null, uX, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "reflectionTexture" in VV,
            get: VV => VV.reflectionTexture,
            set: (VV, XV) => {
              VV.reflectionTexture = XV
            }
          },
          metadata: XV
        }, bt, kt), (0, OV.j)(VV, null, vX, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "emissiveTexture" in VV,
            get: VV => VV.emissiveTexture,
            set: (VV, XV) => {
              VV.emissiveTexture = XV
            }
          },
          metadata: XV
        }, Lt, Tt), (0, OV.j)(VV, null, DX, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "reflectivityTexture" in VV,
            get: VV => VV.reflectivityTexture,
            set: (VV, XV) => {
              VV.reflectivityTexture = XV
            }
          },
          metadata: XV
        }, wt, nt), (0, OV.j)(VV, null, BX, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "metallicTexture" in VV,
            get: VV => VV.metallicTexture,
            set: (VV, XV) => {
              VV.metallicTexture = XV
            }
          },
          metadata: XV
        }, et, st), (0, OV.j)(VV, null, QX, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: VV => "metallic" in VV,
            get: VV => VV.metallic,
            set: (VV, XV) => {
              VV.metallic = XV
            }
          },
          metadata: XV
        }, Yt, Ut), (0, OV.j)(VV, null, oX, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: VV => "roughness" in VV,
            get: VV => VV.roughness,
            set: (VV, XV) => {
              VV.roughness = XV
            }
          },
          metadata: XV
        }, Ct, lt), (0, OV.j)(VV, null, hX, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: VV => "metallicF0Factor" in VV,
            get: VV => VV.metallicF0Factor,
            set: (VV, XV) => {
              VV.metallicF0Factor = XV
            }
          },
          metadata: XV
        }, Et, Ot), (0, OV.j)(VV, null, qX, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "metallicReflectanceColor" in VV,
            get: VV => VV.metallicReflectanceColor,
            set: (VV, XV) => {
              VV.metallicReflectanceColor = XV
            }
          },
          metadata: XV
        }, Ft, Kt), (0, OV.j)(VV, null, GX, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "useOnlyMetallicFromMetallicReflectanceTexture" in VV,
            get: VV => VV.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (VV, XV) => {
              VV.useOnlyMetallicFromMetallicReflectanceTexture = XV
            }
          },
          metadata: XV
        }, rt, Wt), (0, OV.j)(VV, null, JX, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "metallicReflectanceTexture" in VV,
            get: VV => VV.metallicReflectanceTexture,
            set: (VV, XV) => {
              VV.metallicReflectanceTexture = XV
            }
          },
          metadata: XV
        }, dt, it), (0, OV.j)(VV, null, NX, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "reflectanceTexture" in VV,
            get: VV => VV.reflectanceTexture,
            set: (VV, XV) => {
              VV.reflectanceTexture = XV
            }
          },
          metadata: XV
        }, zt, ut), (0, OV.j)(VV, null, RX, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "microSurfaceTexture" in VV,
            get: VV => VV.microSurfaceTexture,
            set: (VV, XV) => {
              VV.microSurfaceTexture = XV
            }
          },
          metadata: XV
        }, vt, Dt), (0, OV.j)(VV, null, MX, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "bumpTexture" in VV,
            get: VV => VV.bumpTexture,
            set: (VV, XV) => {
              VV.bumpTexture = XV
            }
          },
          metadata: XV
        }, Bt, Qt), (0, OV.j)(VV, null, AX, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "lightmapTexture" in VV,
            get: VV => VV.lightmapTexture,
            set: (VV, XV) => {
              VV.lightmapTexture = XV
            }
          },
          metadata: XV
        }, ot, ht), (0, OV.j)(VV, null, yX, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "ambientColor" in VV,
            get: VV => VV.ambientColor,
            set: (VV, XV) => {
              VV.ambientColor = XV
            }
          },
          metadata: XV
        }, qt, Gt), (0, OV.j)(VV, null, xX, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "albedoColor" in VV,
            get: VV => VV.albedoColor,
            set: (VV, XV) => {
              VV.albedoColor = XV
            }
          },
          metadata: XV
        }, Jt, Nt), (0, OV.j)(VV, null, HX, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: VV => "baseWeight" in VV,
            get: VV => VV.baseWeight,
            set: (VV, XV) => {
              VV.baseWeight = XV
            }
          },
          metadata: XV
        }, Rt, Mt), (0, OV.j)(VV, null, mX, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: VV => "baseDiffuseRoughness" in VV,
            get: VV => VV.baseDiffuseRoughness,
            set: (VV, XV) => {
              VV.baseDiffuseRoughness = XV
            }
          },
          metadata: XV
        }, At, yt), (0, OV.j)(VV, null, VP, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "reflectivityColor" in VV,
            get: VV => VV.reflectivityColor,
            set: (VV, XV) => {
              VV.reflectivityColor = XV
            }
          },
          metadata: XV
        }, xt, Ht), (0, OV.j)(VV, null, XP, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "reflectionColor" in VV,
            get: VV => VV.reflectionColor,
            set: (VV, XV) => {
              VV.reflectionColor = XV
            }
          },
          metadata: XV
        }, mt, Vp), (0, OV.j)(VV, null, PP, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: VV => "emissiveColor" in VV,
            get: VV => VV.emissiveColor,
            set: (VV, XV) => {
              VV.emissiveColor = XV
            }
          },
          metadata: XV
        }, Xp, Pp), (0, OV.j)(VV, null, tP, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: VV => "microSurface" in VV,
            get: VV => VV.microSurface,
            set: (VV, XV) => {
              VV.microSurface = XV
            }
          },
          metadata: XV
        }, tp, pp), (0, OV.j)(VV, null, pP, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: VV => "useLightmapAsShadowmap" in VV,
            get: VV => VV.useLightmapAsShadowmap,
            set: (VV, XV) => {
              VV.useLightmapAsShadowmap = XV
            }
          },
          metadata: XV
        }, fp, Ip), (0, OV.j)(VV, null, fP, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAlphaFromAlbedoTexture" in VV,
            get: VV => VV.useAlphaFromAlbedoTexture,
            set: (VV, XV) => {
              VV.useAlphaFromAlbedoTexture = XV
            }
          },
          metadata: XV
        }, Sp, gp), (0, OV.j)(VV, null, IP, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: VV => "forceAlphaTest" in VV,
            get: VV => VV.forceAlphaTest,
            set: (VV, XV) => {
              VV.forceAlphaTest = XV
            }
          },
          metadata: XV
        }, jp, Zp), (0, OV.j)(VV, null, SP, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: VV => "alphaCutOff" in VV,
            get: VV => VV.alphaCutOff,
            set: (VV, XV) => {
              VV.alphaCutOff = XV
            }
          },
          metadata: XV
        }, cp, bp), (0, OV.j)(VV, null, gP, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "useSpecularOverAlpha" in VV,
            get: VV => VV.useSpecularOverAlpha,
            set: (VV, XV) => {
              VV.useSpecularOverAlpha = XV
            }
          },
          metadata: XV
        }, kp, Lp), (0, OV.j)(VV, null, jP, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "useMicroSurfaceFromReflectivityMapAlpha" in VV,
            get: VV => VV.useMicroSurfaceFromReflectivityMapAlpha,
            set: (VV, XV) => {
              VV.useMicroSurfaceFromReflectivityMapAlpha = XV
            }
          },
          metadata: XV
        }, Tp, wp), (0, OV.j)(VV, null, ZP, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "useRoughnessFromMetallicTextureAlpha" in VV,
            get: VV => VV.useRoughnessFromMetallicTextureAlpha,
            set: (VV, XV) => {
              VV.useRoughnessFromMetallicTextureAlpha = XV
            }
          },
          metadata: XV
        }, np, ep), (0, OV.j)(VV, null, cP, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: VV => "useRoughnessFromMetallicTextureGreen" in VV,
            get: VV => VV.useRoughnessFromMetallicTextureGreen,
            set: (VV, XV) => {
              VV.useRoughnessFromMetallicTextureGreen = XV
            }
          },
          metadata: XV
        }, sp, Yp), (0, OV.j)(VV, null, bP, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: VV => "useMetallnessFromMetallicTextureBlue" in VV,
            get: VV => VV.useMetallnessFromMetallicTextureBlue,
            set: (VV, XV) => {
              VV.useMetallnessFromMetallicTextureBlue = XV
            }
          },
          metadata: XV
        }, Up, Cp), (0, OV.j)(VV, null, kP, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAmbientOcclusionFromMetallicTextureRed" in VV,
            get: VV => VV.useAmbientOcclusionFromMetallicTextureRed,
            set: (VV, XV) => {
              VV.useAmbientOcclusionFromMetallicTextureRed = XV
            }
          },
          metadata: XV
        }, lp, Ep), (0, OV.j)(VV, null, LP, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAmbientInGrayScale" in VV,
            get: VV => VV.useAmbientInGrayScale,
            set: (VV, XV) => {
              VV.useAmbientInGrayScale = XV
            }
          },
          metadata: XV
        }, Op, Fp), (0, OV.j)(VV, null, TP, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAutoMicroSurfaceFromReflectivityMap" in VV,
            get: VV => VV.useAutoMicroSurfaceFromReflectivityMap,
            set: (VV, XV) => {
              VV.useAutoMicroSurfaceFromReflectivityMap = XV
            }
          },
          metadata: XV
        }, Kp, rp), (0, OV.j)(VV, null, wP, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: VV => "usePhysicalLightFalloff" in VV,
            get: VV => VV.usePhysicalLightFalloff
          },
          metadata: XV
        }, null, oP), (0, OV.j)(VV, null, nP, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: VV => "useGLTFLightFalloff" in VV,
            get: VV => VV.useGLTFLightFalloff
          },
          metadata: XV
        }, null, oP), (0, OV.j)(VV, null, eP, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: VV => "useRadianceOverAlpha" in VV,
            get: VV => VV.useRadianceOverAlpha,
            set: (VV, XV) => {
              VV.useRadianceOverAlpha = XV
            }
          },
          metadata: XV
        }, Wp, dp), (0, OV.j)(VV, null, sP, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: VV => "useObjectSpaceNormalMap" in VV,
            get: VV => VV.useObjectSpaceNormalMap,
            set: (VV, XV) => {
              VV.useObjectSpaceNormalMap = XV
            }
          },
          metadata: XV
        }, ap, ip), (0, OV.j)(VV, null, YP, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: VV => "useParallax" in VV,
            get: VV => VV.useParallax,
            set: (VV, XV) => {
              VV.useParallax = XV
            }
          },
          metadata: XV
        }, zp, vp), (0, OV.j)(VV, null, UP, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: VV => "useParallaxOcclusion" in VV,
            get: VV => VV.useParallaxOcclusion,
            set: (VV, XV) => {
              VV.useParallaxOcclusion = XV
            }
          },
          metadata: XV
        }, Dp, Bp), (0, OV.j)(VV, null, CP, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: VV => "parallaxScaleBias" in VV,
            get: VV => VV.parallaxScaleBias,
            set: (VV, XV) => {
              VV.parallaxScaleBias = XV
            }
          },
          metadata: XV
        }, Qp, op), (0, OV.j)(VV, null, lP, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: VV => "disableLighting" in VV,
            get: VV => VV.disableLighting,
            set: (VV, XV) => {
              VV.disableLighting = XV
            }
          },
          metadata: XV
        }, hp, qp), (0, OV.j)(VV, null, EP, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: VV => "forceIrradianceInFragment" in VV,
            get: VV => VV.forceIrradianceInFragment,
            set: (VV, XV) => {
              VV.forceIrradianceInFragment = XV
            }
          },
          metadata: XV
        }, Gp, Jp), (0, OV.j)(VV, null, OP, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: VV => "maxSimultaneousLights" in VV,
            get: VV => VV.maxSimultaneousLights,
            set: (VV, XV) => {
              VV.maxSimultaneousLights = XV
            }
          },
          metadata: XV
        }, Np, Rp), (0, OV.j)(VV, null, FP, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: VV => "invertNormalMapX" in VV,
            get: VV => VV.invertNormalMapX,
            set: (VV, XV) => {
              VV.invertNormalMapX = XV
            }
          },
          metadata: XV
        }, Mp, Ap), (0, OV.j)(VV, null, KP, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: VV => "invertNormalMapY" in VV,
            get: VV => VV.invertNormalMapY,
            set: (VV, XV) => {
              VV.invertNormalMapY = XV
            }
          },
          metadata: XV
        }, yp, xp), (0, OV.j)(VV, null, rP, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: VV => "twoSidedLighting" in VV,
            get: VV => VV.twoSidedLighting,
            set: (VV, XV) => {
              VV.twoSidedLighting = XV
            }
          },
          metadata: XV
        }, Hp, mp), (0, OV.j)(VV, null, WP, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: VV => "useAlphaFresnel" in VV,
            get: VV => VV.useAlphaFresnel,
            set: (VV, XV) => {
              VV.useAlphaFresnel = XV
            }
          },
          metadata: XV
        }, Vf, Xf), (0, OV.j)(VV, null, dP, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: VV => "useLinearAlphaFresnel" in VV,
            get: VV => VV.useLinearAlphaFresnel,
            set: (VV, XV) => {
              VV.useLinearAlphaFresnel = XV
            }
          },
          metadata: XV
        }, Pf, tf), (0, OV.j)(VV, null, aP, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: VV => "environmentBRDFTexture" in VV,
            get: VV => VV.environmentBRDFTexture,
            set: (VV, XV) => {
              VV.environmentBRDFTexture = XV
            }
          },
          metadata: XV
        }, pf, ff), (0, OV.j)(VV, null, iP, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: VV => "forceNormalForward" in VV,
            get: VV => VV.forceNormalForward,
            set: (VV, XV) => {
              VV.forceNormalForward = XV
            }
          },
          metadata: XV
        }, If, Sf), (0, OV.j)(VV, null, zP, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: VV => "enableSpecularAntiAliasing" in VV,
            get: VV => VV.enableSpecularAntiAliasing,
            set: (VV, XV) => {
              VV.enableSpecularAntiAliasing = XV
            }
          },
          metadata: XV
        }, gf, jf), (0, OV.j)(VV, null, uP, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: VV => "useHorizonOcclusion" in VV,
            get: VV => VV.useHorizonOcclusion,
            set: (VV, XV) => {
              VV.useHorizonOcclusion = XV
            }
          },
          metadata: XV
        }, Zf, bf), (0, OV.j)(VV, null, vP, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: VV => "useRadianceOcclusion" in VV,
            get: VV => VV.useRadianceOcclusion,
            set: (VV, XV) => {
              VV.useRadianceOcclusion = XV
            }
          },
          metadata: XV
        }, kf, Lf), (0, OV.j)(VV, null, DP, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: VV => "unlit" in VV,
            get: VV => VV.unlit,
            set: (VV, XV) => {
              VV.unlit = XV
            }
          },
          metadata: XV
        }, Tf, wf), (0, OV.j)(VV, null, BP, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: VV => "applyDecalMapAfterDetailMap" in VV,
            get: VV => VV.applyDecalMapAfterDetailMap,
            set: (VV, XV) => {
              VV.applyDecalMapAfterDetailMap = XV
            }
          },
          metadata: XV
        }, nf, ef), XV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: XV
        })
      })(), VV.PBRMATERIAL_OPAQUE = CX.PBRMATERIAL_OPAQUE, VV.PBRMATERIAL_ALPHATEST = CX.PBRMATERIAL_ALPHATEST, VV.PBRMATERIAL_ALPHABLEND = CX.PBRMATERIAL_ALPHABLEND, VV.PBRMATERIAL_ALPHATESTANDBLEND = CX.PBRMATERIAL_ALPHATESTANDBLEND, VV.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = CX.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, VV
    })();
    const Bp = "KHR_materials_diffuse_transmission";

    function Qp(VV, XV) {
      const PV = XV.subSurface;
      let tV = null;
      return PV.translucencyIntensityTexture ? tV = PV.translucencyIntensityTexture : PV.thicknessTexture && PV.useMaskFromThicknessTexture && (tV = PV.thicknessTexture), tV && !PV.useGltfStyleTextures ? (KV.d.Warn(`${VV}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${XV.name}`, 1), null) : tV
    }
    class op {
      constructor(VV) {
        this.name = Bp, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
          const XV = Qp(VV, PV);
          return XV && tV.push(XV), PV.subSurface.translucencyColorTexture && tV.push(PV.subSurface.translucencyColorTexture), tV
        }
        return tV
      }
      _isExtensionEnabled(VV) {
        if (VV.unlit) return !1;
        const XV = VV.subSurface;
        return !!XV.isTranslucencyEnabled && (!VV.unlit && !XV.useAlbedoToTintTranslucency && XV.useGltfStyleTextures && 1 === XV.volumeIndexOfRefraction && 0 === XV.minimumThickness && 0 === XV.maximumThickness)
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((tV => {
          if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0;
            const tV = PV.subSurface,
              pV = Qp(VV, PV),
              fV = 0 == tV.translucencyIntensity ? void 0 : tV.translucencyIntensity,
              IV = this._exporter._materialExporter.getTextureInfo(pV) ?? void 0,
              SV = !tV.translucencyColor || tV.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : tV.translucencyColor.lfV(),
              gV = this._exporter._materialExporter.getTextureInfo(tV.translucencyColorTexture) ?? void 0,
              jV = {
                diffuseTransmissionFactor: fV,
                diffuseTransmissionTexture: IV,
                diffuseTransmissionColorFactor: SV,
                diffuseTransmissionColorTexture: gV
              };
            (IV || gV) && this._exporter._materialNeedsUVsSet.add(PV), XV.extensions = XV.extensions || {}, XV.extensions[Bp] = jV
          }
          tV(XV)
        }))
      }
    }
    let hp = !1;

    function qp() {
      hp || (hp = !0, ut.RegisterExtension(Bp, (VV => new op(VV))))
    }
    qp();
    const Gp = "KHR_materials_dispersion";
    class Jp {
      constructor() {
        this.name = Gp, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(VV) {
        if (VV.unlit) return !1;
        const XV = VV.subSurface;
        return !(!XV.isRefractionEnabled && !XV.isDispersionEnabled)
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0;
            const VV = {
              dispersion: PV.subSurface.dispersion
            };
            XV.extensions = XV.extensions || {}, XV.extensions[Gp] = VV
          }
          VV(XV)
        }))
      }
    }
    let Np = !1;

    function Rp() {
      Np || (Np = !0, ut.RegisterExtension(Gp, (() => new Jp)))
    }
    Rp();
    const Mp = "KHR_materials_emissive_strength";
    class Ap {
      constructor() {
        this.name = Mp, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(VV, XV, PV) {
        return await new Promise((VV => {
          if (!(PV instanceof Dp)) return VV(XV);
          const tV = PV.emissiveColor.scale(PV.emissiveIntensity),
            pV = Math.max(...tV.lfV());
          if (pV > 1) {
            XV.emissiveFactor = tV.scale(1 / pV).lfV(), this._wasUsed = !0;
            const VV = {
              emissiveStrength: pV
            };
            XV.extensions || (XV.extensions = {}), XV.extensions[Mp] = VV
          } else XV.emissiveFactor = tV.lfV();
          return VV(XV)
        }))
      }
    }
    let yp = !1;

    function xp() {
      yp || (yp = !0, ut.RegisterExtension(Mp, (() => new Ap)))
    }
    xp();
    const Hp = "KHR_materials_ior";
    class mp {
      constructor() {
        this.name = Hp, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(VV) {
        return !VV.unlit && (VV instanceof HX ? 1.5 != VV.specularIor : VV instanceof Dp && (void 0 != VV.indexOfRefraction && 1.5 != VV.indexOfRefraction))
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0;
            const VV = {
              ior: PV.indexOfRefraction
            };
            XV.extensions = XV.extensions || {}, XV.extensions[Hp] = VV
          } else if (PV instanceof HX && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0;
            const VV = {
              ior: PV.specularIor
            };
            XV.extensions = XV.extensions || {}, XV.extensions[Hp] = VV
          }
          VV(XV)
        }))
      }
    }
    let Vf = !1;

    function Xf() {
      Vf || (Vf = !0, ut.RegisterExtension(Hp, (() => new mp)))
    }
    Xf();
    const Pf = "KHR_materials_iridescence";
    class tf {
      constructor(VV) {
        this.name = Pf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof CX) {
          if (PV.iridescence.isEnabled) return PV.iridescence.texture && tV.push(PV.iridescence.texture), PV.iridescence.thicknessTexture && PV.iridescence.thicknessTexture !== PV.iridescence.texture && tV.push(PV.iridescence.thicknessTexture), tV
        } else if (PV instanceof HX && PV.thinFilmWeight > 0) return PV.thinFilmWeightTexture && tV.push(PV.thinFilmWeightTexture), PV.thinFilmThicknessTexture && PV.thinFilmThicknessTexture !== PV.thinFilmWeightTexture && tV.push(PV.thinFilmThicknessTexture), tV;
        return []
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          if (PV instanceof CX) {
            if (!PV.iridescence.isEnabled) return void VV(XV);
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            const tV = this._exporter._materialExporter.getTextureInfo(PV.iridescence.texture),
              pV = this._exporter._materialExporter.getTextureInfo(PV.iridescence.thicknessTexture),
              fV = {
                iridescenceFactor: PV.iridescence.intensity,
                iridescenceIor: PV.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: PV.iridescence.minimumThickness,
                iridescenceThicknessMaximum: PV.iridescence.maximumThickness,
                iridescenceTexture: tV ?? void 0,
                iridescenceThicknessTexture: pV ?? void 0
              };
            null === fV.iridescenceTexture && null === fV.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Pf] = fV
          } else if (PV instanceof HX) {
            if (PV.thinFilmWeight <= 0) return void VV(XV);
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            const tV = this._exporter._materialExporter.getTextureInfo(PV.thinFilmWeightTexture),
              pV = this._exporter._materialExporter.getTextureInfo(PV.thinFilmThicknessTexture),
              fV = {
                iridescenceFactor: PV.thinFilmWeight,
                iridescenceIor: PV.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * PV.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * PV.thinFilmThickness,
                iridescenceTexture: tV ?? void 0,
                iridescenceThicknessTexture: pV ?? void 0
              };
            null === fV.iridescenceTexture && null === fV.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Pf] = fV
          }
          VV(XV)
        }))
      }
    }
    let pf = !1;

    function ff() {
      pf || (pf = !0, ut.RegisterExtension(Pf, (VV => new tf(VV))))
    }
    ff();
    const If = "KHR_materials_sheen";
    class Sf {
      constructor(VV) {
        this.name = If, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        return PV instanceof Dp && PV.sheen.isEnabled && PV.sheen.texture ? [PV.sheen.texture] : []
      }
      async postExportMaterialAsync(VV, XV, PV) {
        return await new Promise((VV => {
          if (PV instanceof Dp) {
            if (!PV.sheen.isEnabled) return void VV(XV);
            this._wasUsed = !0, null == XV.extensions && (XV.extensions = {});
            const tV = {
              sheenColorFactor: PV.sheen.color.lfV(),
              sheenRoughnessFactor: PV.sheen.roughness ?? 0
            };
            null === tV.sheenColorTexture && null === tV.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(PV), PV.sheen.texture && (tV.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(PV.sheen.texture) ?? void 0), PV.sheen.textureRoughness && !PV.sheen.useRoughnessFromMainTexture ? tV.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(PV.sheen.textureRoughness) ?? void 0 : PV.sheen.texture && PV.sheen.useRoughnessFromMainTexture && (tV.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(PV.sheen.texture) ?? void 0), XV.extensions[If] = tV
          }
          VV(XV)
        }))
      }
    }
    let gf = !1;

    function jf() {
      gf || (gf = !0, ut.RegisterExtension(If, (VV => new Sf(VV))))
    }
    jf();
    const Zf = "KHR_materials_fuzz";

    function bf(VV, XV) {
      const PV = new WV.g(XV.name, XV.xJ());
      return PV._texture = VV, PV.coordinatesIndex = XV.coordinatesIndex, XV instanceof WV.g && (PV.uOffset = XV.uOffset, PV.vOffset = XV.vOffset, PV.uScale = XV.uScale, PV.vScale = XV.vScale, PV.wAng = XV.wAng), PV.wrapU = XV.wrapU, PV.wrapV = XV.wrapV, PV
    }
    class kf {
      constructor(VV) {
        this.name = Zf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = VV
      }
      dispose() {
        for (const VV of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[VV].dispose()
        }
        this._mergedTexturesMap = {};
        for (const VV of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[VV].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        if (PV instanceof HX) {
          const VV = [];
          if (PV.fuzzWeight > 0) {
            PV.fuzzWeightTexture && VV.push(PV.fuzzWeightTexture);
            let XV = !1;
            if (PV.fuzzRoughnessTexture && (PV._useFuzzRoughnessFromTextureAlpha ? VV.push(PV.fuzzRoughnessTexture) : XV = !0), PV.fuzzColorTexture && !XV && VV.push(PV.fuzzColorTexture), XV) {
              const XV = function(VV) {
                const XV = VV.fuzzColorTexture,
                  PV = XV && XV.getInternalTexture() ? XV.getInternalTexture().uniqueId : "NoFuzzColor",
                  tV = VV.fuzzRoughnessTexture;
                return `FuzzColor_${PV}_FuzzRoughness_${tV&&tV.getInternalTexture()?tV.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(PV);
              if (!this._cachedInternalTexturesMap[XV]) {
                const VV = await async function(VV) {
                  const XV = VV.xJ(),
                    PV = VV.fuzzColorTexture,
                    tV = VV.fuzzRoughnessTexture;
                  return PV || tV ? (await IP("FuzzTexture", jP(PV ? SP(PV, 0) : gP(1), PV ? SP(PV, 1) : gP(1), PV ? SP(PV, 2) : gP(1), tV ? SP(tV, VV._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : gP(1)), XV)).getInternalTexture() : null
                }(PV);
                VV && (this._cachedInternalTexturesMap[XV] = VV)
              }
              this._cachedInternalTexturesMap[XV] && (PV.fuzzColorTexture && (this._mergedTexturesMap[PV.fuzzColorTexture.uniqueId] = bf(this._cachedInternalTexturesMap[XV], PV.fuzzColorTexture), VV.push(this._mergedTexturesMap[PV.fuzzColorTexture.uniqueId])), PV.fuzzRoughnessTexture && (this._mergedTexturesMap[PV.fuzzRoughnessTexture.uniqueId] = bf(this._cachedInternalTexturesMap[XV], PV.fuzzRoughnessTexture), VV.push(this._mergedTexturesMap[PV.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return VV
        }
        return []
      }
      async postExportMaterialAsync(VV, XV, PV) {
        return await new Promise((VV => {
          if (PV instanceof HX) {
            if (0 == PV.fuzzWeight) return void VV(XV);
            this._wasUsed = !0, null == XV.extensions && (XV.extensions = {});
            const tV = {
              fuzzFactor: PV.fuzzWeight,
              fuzzColorFactor: PV.fuzzColor.lfV(),
              fuzzRoughnessFactor: PV.fuzzRoughness
            };
            let pV, fV;
            PV.fuzzWeightTexture && (tV.fuzzTexture = this._exporter._materialExporter.getTextureInfo(PV.fuzzWeightTexture) ?? void 0), PV.fuzzColorTexture && (pV = this._mergedTexturesMap[PV.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[PV.fuzzColorTexture.uniqueId] : PV.fuzzColorTexture, tV.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(pV) ?? void 0), PV.fuzzRoughnessTexture && (fV = this._mergedTexturesMap[PV.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[PV.fuzzRoughnessTexture.uniqueId] : PV.fuzzRoughnessTexture, tV.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(fV) ?? void 0), null === tV.fuzzColorTexture && null === tV.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Zf] = tV
          }
          VV(XV)
        }))
      }
    }
    let Lf = !1;

    function Tf() {
      Lf || (Lf = !0, ut.RegisterExtension(Zf, (VV => new kf(VV))))
    }
    Tf();
    const wf = "KHR_materials_specular";
    class nf {
      constructor(VV) {
        this.name = wf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        return PV instanceof Dp && this._isExtensionEnabled(PV) ? (PV.metallicReflectanceTexture && tV.push(PV.metallicReflectanceTexture), PV.reflectanceTexture && tV.push(PV.reflectanceTexture), tV) : tV
      }
      _isExtensionEnabled(VV) {
        return !VV.unlit && (void 0 != VV.metallicF0Factor && 1 != VV.metallicF0Factor || void 0 != VV.metallicReflectanceColor && !VV.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(VV))
      }
      _hasTexturesExtension(VV) {
        return null != VV.metallicReflectanceTexture || null != VV.reflectanceTexture
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          var tV;
          if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0, XV.extensions = XV.extensions || {};
            const VV = this._exporter._materialExporter.getTextureInfo(PV.metallicReflectanceTexture) ?? void 0,
              tV = this._exporter._materialExporter.getTextureInfo(PV.reflectanceTexture) ?? void 0,
              pV = {
                specularFactor: 1 == PV.metallicF0Factor ? void 0 : PV.metallicF0Factor,
                specularTexture: VV,
                specularColorFactor: PV.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : PV.metallicReflectanceColor.lfV(),
                specularColorTexture: tV
              };
            this._hasTexturesExtension(PV) && this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[wf] = pV
          } else if (PV instanceof HX) {
            XV.extensions = XV.extensions || {};
            const pV = this._exporter._materialExporter.getTextureInfo(PV.specularWeightTexture) ?? void 0,
              fV = this._exporter._materialExporter.getTextureInfo(PV.specularColorTexture) ?? void 0,
              IV = 1 == PV.specularWeight ? void 0 : PV.specularWeight,
              SV = PV.specularColor.equalsFloats(1, 1, 1) ? void 0 : PV.specularColor.lfV();
            if (!fV && !pV && void 0 === IV && void 0 === SV) return VV(XV);
            this._wasUsed = !0;
            const gV = {
                specularEdgeColorEnabled: !0
              },
              jV = {
                specularFactor: IV,
                specularTexture: pV,
                specularColorFactor: SV,
                specularColorTexture: fV,
                extensions: {}
              };
            jV.extensions.EXT_materials_specular_edge_color = gV, (tV = this._exporter._glTF).extensionsUsed || (tV.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (pV || fV) && this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[wf] = jV
          }
          VV(XV)
        }))
      }
    }
    let ef = !1;

    function sf() {
      ef || (ef = !0, ut.RegisterExtension(wf, (VV => new nf(VV))))
    }
    sf();
    const Yf = "KHR_materials_transmission";
    class Uf {
      constructor(VV) {
        this.name = Yf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof Dp) {
          if (this._isExtensionEnabled(PV)) return PV.subSurface.refractionIntensityTexture && PV.subSurface.useGltfStyleTextures && tV.push(PV.subSurface.refractionIntensityTexture), tV
        } else PV instanceof HX && (PV.transmissionWeight > 0 && PV.transmissionWeightTexture && (tV.push(PV.transmissionWeightTexture), PV.transmissionColorTexture && tV.push(PV.transmissionColorTexture)), PV.subsurfaceWeight > 0 && PV.subsurfaceWeightTexture && tV.push(PV.subsurfaceWeightTexture));
        return tV
      }
      _isExtensionEnabled(VV) {
        if (VV instanceof HX && !VV.unlit) return VV.transmissionWeight > 0 || VV.subsurfaceWeight > 0;
        if (VV instanceof Dp && !VV.unlit) {
          const XV = VV.subSurface;
          return XV.isRefractionEnabled && void 0 != XV.refractionIntensity && 0 != XV.refractionIntensity || null != XV.refractionIntensityTexture && XV.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(VV, XV, PV) {
        if (!this._isExtensionEnabled(PV)) return XV;
        if (PV instanceof Dp) {
          this._wasUsed = !0;
          const tV = PV.subSurface,
            pV = {
              transmissionFactor: 0 === tV.refractionIntensity ? void 0 : tV.refractionIntensity
            };
          if (tV.refractionIntensityTexture)
            if (tV.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(PV);
              const VV = this._exporter._materialExporter.getTextureInfo(tV.refractionIntensityTexture);
              VV && (pV.transmissionTexture = VV)
            } else KV.d.Warn(`${VV}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          XV.extensions || (XV.extensions = {}), XV.extensions[Yf] = pV
        } else if (PV instanceof HX) {
          this._wasUsed = !0;
          const VV = {
            transmissionFactor: (1 - PV.transmissionWeight) * PV.subsurfaceWeight + PV.transmissionWeight
          };
          if (PV.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(PV);
            const XV = this._exporter._materialExporter.getTextureInfo(PV.transmissionWeightTexture);
            XV && (VV.transmissionTexture = XV)
          } else if (PV.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(PV);
            const XV = this._exporter._materialExporter.getTextureInfo(PV.subsurfaceWeightTexture);
            XV && (VV.transmissionTexture = XV)
          }
          if (0 == PV.transmissionDepth && (!PV.transmissionColor.equals(NV.d.White()) || PV.transmissionColorTexture) && XV.pbrMetallicRoughness && (XV.pbrMetallicRoughness.baseColorFactor || (XV.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), XV.pbrMetallicRoughness.baseColorFactor[0] *= PV.transmissionColor.r, XV.pbrMetallicRoughness.baseColorFactor[1] *= PV.transmissionColor.g, XV.pbrMetallicRoughness.baseColorFactor[2] *= PV.transmissionColor.b, PV.transmissionColorTexture && !XV.pbrMetallicRoughness.baseColorTexture)) {
            const VV = this._exporter._materialExporter.getTextureInfo(PV.transmissionColorTexture);
            VV && (XV.pbrMetallicRoughness.baseColorTexture = VV, this._exporter._materialNeedsUVsSet.add(PV))
          }
          XV.extensions || (XV.extensions = {}), XV.extensions[Yf] = VV
        }
        return XV
      }
    }
    let Cf = !1;

    function lf() {
      Cf || (Cf = !0, ut.RegisterExtension(Yf, (VV => new Uf(VV))))
    }
    lf();
    var Ef = PV(43594);
    const Of = "KHR_materials_unlit";
    class Ff {
      constructor() {
        this.name = Of, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          let tV = !1;
          PV instanceof Dp ? tV = PV.unlit : PV instanceof Ef.h && (tV = PV.disableLighting), tV && (this._wasUsed = !0, null == XV.extensions && (XV.extensions = {}), XV.extensions[Of] = {}), VV(XV)
        }))
      }
    }
    let Kf = !1;

    function rf() {
      Kf || (Kf = !0, ut.RegisterExtension(Of, (() => new Ff)))
    }
    rf();
    const Wf = "KHR_materials_volume";
    class df {
      constructor(VV) {
        this.name = Wf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof Dp) {
          if (this._isExtensionEnabled(PV)) return PV.subSurface.thicknessTexture && tV.push(PV.subSurface.thicknessTexture), tV
        } else PV instanceof HX && (PV.transmissionWeight > 0 || PV.subsurfaceWeight > 0) && PV.geometryThicknessTexture && tV.push(PV.geometryThicknessTexture);
        return tV
      }
      _isExtensionEnabled(VV) {
        if (VV.unlit) return !1;
        const XV = VV.subSurface;
        return !(!XV.isRefractionEnabled && !XV.isTranslucencyEnabled) && (void 0 != XV.maximumThickness && 0 != XV.maximumThickness || void 0 != XV.tintColorAtDistance && XV.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != XV.tintColor && XV.tintColor != NV.d.White() || this._hasTexturesExtension(VV))
      }
      _hasTexturesExtension(VV) {
        return null != VV.subSurface.thicknessTexture
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0;
            const VV = PV.subSurface,
              tV = {
                thicknessFactor: 0 == VV.maximumThickness ? void 0 : VV.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(VV.thicknessTexture) ?? void 0,
                attenuationDistance: VV.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : VV.tintColorAtDistance,
                attenuationColor: VV.tintColor.equalsFloats(1, 1, 1) ? void 0 : VV.tintColor.lfV()
              };
            this._hasTexturesExtension(PV) && this._exporter._materialNeedsUVsSet.add(PV), XV.extensions = XV.extensions || {}, XV.extensions[Wf] = tV
          } else if (PV instanceof HX) {
            const VV = PV.transmissionWeight > 0 && !PV.geometryThinWalled,
              tV = PV.subsurfaceWeight > 0 && !PV.geometryThinWalled;
            if (VV || tV) {
              this._wasUsed = !0;
              const pV = PV.geometryThickness,
                fV = this._exporter._materialExporter.getTextureInfo(PV.geometryThicknessTexture) ?? void 0;
              let IV;
              fV && this._exporter._materialNeedsUVsSet.add(PV);
              const SV = NV.d.White().lfV();
              if (VV && PV.transmissionDepth > 0) {
                const VV = 1 / PV.transmissionDepth;
                let XV = new BV.o(-Math.log(PV.transmissionColor.r) * VV, -Math.log(PV.transmissionColor.g) * VV, -Math.log(PV.transmissionColor.b) * VV);
                const tV = new BV.o(PV.transmissionScatter.r * VV, PV.transmissionScatter.g * VV, PV.transmissionScatter.b * VV),
                  pV = XV.subtract(tV),
                  fV = Math.min(pV.x, pV.y, pV.z);
                fV < 0 && (pV.x = pV.x - fV, pV.y = pV.y - fV, pV.z = pV.z - fV), XV = pV.add(tV);
                IV = 1 / Math.max(XV.x, XV.y, XV.z), SV[0] = Math.exp(-XV.x * IV), SV[1] = Math.exp(-XV.y * IV), SV[2] = Math.exp(-XV.z * IV)
              } else IV = Number.MAX_VALUE, SV[0] = 1, SV[1] = 1, SV[2] = 1;
              let gV = 1;
              const jV = NV.d.White().lfV();
              if (tV) {
                const VV = PV.subsurfaceRadius,
                  XV = PV.subsurfaceRadiusScale,
                  tV = new BV.o(XV.r, XV.g, XV.b).multiplyByFloats(VV, VV, VV),
                  pV = new BV.o(1 / Math.max(tV.x, 1e-6), 1 / Math.max(tV.y, 1e-6), 1 / Math.max(tV.z, 1e-6));
                gV = 1 / Math.max(pV.x, pV.y, pV.z), jV[0] = Math.exp(-pV.x * gV), jV[1] = Math.exp(-pV.y * gV), jV[2] = Math.exp(-pV.z * gV)
              }
              const ZV = (1 - PV.transmissionWeight) * PV.subsurfaceWeight,
                cV = ZV + PV.transmissionWeight,
                bV = 1 / Math.max(cV, 1e-6),
                kV = PV.transmissionWeight * bV,
                LV = ZV * bV,
                TV = SV.map(((VV, XV) => VV * kV + jV[XV] * LV)),
                wV = {
                  thicknessFactor: pV,
                  thicknessTexture: fV,
                  attenuationDistance: IV * kV + gV * LV,
                  attenuationColor: TV
                };
              XV.extensions = XV.extensions || {}, XV.extensions[Wf] = wV
            }
          }
          VV(XV)
        }))
      }
    }
    let af = !1;

    function zf() {
      af || (af = !0, ut.RegisterExtension(Wf, (VV => new df(VV))))
    }
    zf();
    const uf = "KHR_materials_volume_scatter";
    class vf {
      constructor(VV) {
        this.name = uf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        return PV instanceof HX && (PV.transmissionWeight > 0 && PV.transmissionScatterTexture && tV.push(PV.transmissionScatterTexture), PV.subsurfaceWeight > 0 && PV.subsurfaceColorTexture && tV.push(PV.subsurfaceColorTexture)), tV
      }
      _isExtensionEnabled(VV) {
        if (VV.unlit) return !1;
        const XV = VV.transmissionWeight > 0 && !VV.geometryThinWalled && VV.transmissionDepth > 0 && !VV.transmissionScatter.equals(NV.d.Black()),
          PV = VV.subsurfaceWeight > 0 && !VV.geometryThinWalled;
        return !(!XV && !PV)
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          if (PV instanceof HX && this._isExtensionEnabled(PV)) {
            this._wasUsed = !0;
            let VV = BV.o.Zero(),
              tV = 0;
            if (PV.transmissionWeight > 0) {
              VV = function(VV) {
                const XV = new BV.o(Math.sqrt(1 - VV.x), Math.sqrt(1 - VV.y), Math.sqrt(1 - VV.z)),
                  PV = new BV.o(1, 1, 1),
                  tV = PV.subtract(XV),
                  pV = PV.subtract(new BV.o(.139, .139, .139).multiplyInPlace(XV)),
                  fV = PV.add(new BV.o(1.17, 1.17, 1.17).multiplyInPlace(XV));
                return tV.multiplyInPlace(pV).divideInPlace(fV)
              }(new BV.o(PV.transmissionScatter.r, PV.transmissionScatter.g, PV.transmissionScatter.b)), tV = PV.transmissionScatterAnisotropy
            }
            const pV = BV.o.Zero();
            let fV = 0;
            PV.subsurfaceWeight > 0 && (pV.set(PV.subsurfaceColor.r, PV.subsurfaceColor.g, PV.subsurfaceColor.b), fV = PV.subsurfaceScatterAnisotropy);
            const IV = (1 - PV.transmissionWeight) * PV.subsurfaceWeight,
              SV = IV + PV.transmissionWeight,
              gV = 1 / Math.max(SV, 1e-6),
              jV = PV.transmissionWeight * gV,
              ZV = IV * gV,
              cV = {
                multiscatterColorFactor: VV.multiplyByFloats(jV, jV, jV).addInPlace(pV.multiplyByFloats(ZV, ZV, ZV)).lfV(),
                scatterAnisotropy: tV * jV + fV * ZV
              };
            if (PV.subsurfaceWeight > 0 && PV.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(PV);
              const VV = this._exporter._materialExporter.getTextureInfo(PV.subsurfaceColorTexture);
              VV && (cV.multiscatterColorTexture = VV)
            } else if (PV.transmissionWeight > 0 && PV.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(PV);
              const VV = this._exporter._materialExporter.getTextureInfo(PV.transmissionScatterTexture);
              VV && (cV.multiscatterColorTexture = VV)
            }
            XV.extensions = XV.extensions || {}, XV.extensions[uf] = cV
          }
          VV(XV)
        }))
      }
    }
    let Df = !1;

    function Bf() {
      Df || (Df = !0, ut.RegisterExtension(uf, (VV => new vf(VV)), 101))
    }
    Bf();
    const Qf = "KHR_materials_diffuse_roughness";
    class of {
      constructor(VV) {
        this.name = Qf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
        const tV = [];
        if (PV instanceof CX) {
          if (PV._baseDiffuseRoughness) return PV._baseDiffuseRoughnessTexture && tV.push(PV._baseDiffuseRoughnessTexture), tV
        } else if (PV instanceof HX && PV.baseDiffuseRoughness) return PV.baseDiffuseRoughnessTexture && tV.push(PV.baseDiffuseRoughnessTexture), tV;
        return []
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          let tV = null,
            pV = null;
          if (PV instanceof CX ? (tV = PV._baseDiffuseRoughness, pV = PV._baseDiffuseRoughnessTexture) : PV instanceof HX && (tV = PV.baseDiffuseRoughness, pV = PV.baseDiffuseRoughnessTexture), !tV) return void VV(XV);
          this._wasUsed = !0, XV.extensions = XV.extensions || {};
          const fV = {
            diffuseRoughnessFactor: tV,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(pV) ?? void 0
          };
          null !== fV.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(PV), XV.extensions[Qf] = fV, VV(XV)
        }))
      }
    }
    let hf = !1;

    function qf() {
      hf || (hf = !0, ut.RegisterExtension(Qf, (VV => new of(VV))))
    }
    qf();
    const Gf = "KHR_materials_openpbr";
    class Jf {
      constructor() {
        this.name = Gf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(VV, XV, PV) {
        return new Promise((VV => {
          PV instanceof HX && (this._wasUsed = !0, XV.extensions = XV.extensions || {}, XV.extensions[Gf] = {}), VV(XV)
        }))
      }
    }
    let Nf = !1;

    function Rf() {
      Nf || (Nf = !0, ut.RegisterExtension(Gf, (() => new Jf)))
    }
    Rf();
    const Mf = "KHR_texture_transform";
    class Af {
      constructor() {
        this.name = Mf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(VV, XV, PV) {
        if (PV.xJ() || EX.i.Warn(`${VV}: "scene" is not defined for Babylon texture ${PV.name}!`), (0 !== PV.uAng || 0 !== PV.vAng) && (EX.i.Warn(`${VV}: Texture ${PV.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== PV.uRotationCenter || 0 !== PV.vRotationCenter)) return;
        const tV = {};
        let pV = !1;
        if (0 === PV.uOffset && 0 === PV.vOffset || (tV.offset = [PV.uOffset, PV.vOffset], pV = !0), 1 === PV.uScale && 1 === PV.vScale || (tV.scale = [PV.uScale, PV.vScale], pV = !0), 0 !== PV.wAng) {
          if (0 !== PV.uRotationCenter || 0 !== PV.vRotationCenter) {
            if (PV.homogeneousRotationInUVTransform && PV.uScale !== PV.vScale) return void EX.i.Warn(`${VV}: Texture ${PV.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Mf}.`);
            EX.i.Warn(`${VV}: Texture ${PV.name} with non-origin rotation center will be exported using an adjusted offset with ${Mf}.`), tV.offset = function(VV) {
              const {
                uOffset: XV,
                vOffset: PV,
                uRotationCenter: tV,
                vRotationCenter: pV,
                uScale: fV,
                vScale: IV,
                wAng: SV
              } = VV, gV = Math.cos(SV), jV = Math.sin(SV), ZV = tV * fV, cV = pV * IV;
              return [XV + (ZV * (1 - gV) + cV * jV), PV + (cV * (1 - gV) - ZV * jV)]
            }(PV)
          }
          tV.rotation = -PV.wAng, pV = !0
        }
        0 !== PV.coordinatesIndex && (tV.texCoord = PV.coordinatesIndex, pV = !0), pV && (this._wasUsed = !0, XV.extensions || (XV.extensions = {}), XV.extensions[Mf] = tV)
      }
    }
    let yf = !1;

    function xf() {
      yf || (yf = !0, ut.RegisterExtension(Mf, (() => new Af)))
    }
    xf();
    var Hf = PV(43377);
    const mf = "KHR_texture_basisu";
    class VI {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(VV) {
        this.name = mf, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      postExportTexture(VV, XV) {
        const PV = this._exporter._textures[XV.index],
          tV = PV.source;
        if (void 0 === tV) return;
        const pV = this._exporter._images[tV];
        "image/ktx2" === (pV.mimeType || (0, Hf.h)(pV.uri)) && (PV.source = void 0, PV.extensions || (PV.extensions = {}), PV.extensions[mf] = {
          source: tV
        }, this._wasUsed = !0)
      }
    }
    let XI = !1;

    function PI() {
      XI || (XI = !0, ut.RegisterExtension(mf, (VV => new VI(VV))))
    }
    PI();
    const tI = "EXT_texture_webp";
    class pI {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(VV) {
        this.name = tI, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      postExportTexture(VV, XV) {
        const PV = this._exporter._textures[XV.index],
          tV = PV.source;
        if (void 0 === tV) return;
        const pV = this._exporter._images[tV];
        "image/webp" === (pV.mimeType || (0, Hf.h)(pV.uri)) && (PV.source = void 0, PV.extensions || (PV.extensions = {}), PV.extensions[tI] = {
          source: tV
        }, this._wasUsed = !0)
      }
    }
    let fI = !1;

    function II() {
      fI || (fI = !0, ut.RegisterExtension(tI, (VV => new pI(VV))))
    }
    II();
    const SI = "EXT_texture_avif";
    class gI {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(VV) {
        this.name = SI, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = VV
      }
      dispose() {}
      postExportTexture(VV, XV) {
        const PV = this._exporter._textures[XV.index],
          tV = PV.source;
        if (void 0 === tV) return;
        const pV = this._exporter._images[tV];
        "image/avif" === (pV.mimeType || (0, Hf.h)(pV.uri)) && (PV.source = void 0, PV.extensions || (PV.extensions = {}), PV.extensions[SI] = {
          source: tV
        }, this._wasUsed = !0)
      }
    }
    let jI = !1;

    function ZI() {
      jI || (jI = !0, ut.RegisterExtension(SI, (VV => new gI(VV))))
    }
    ZI();
    class cI {
      static CreateSTL(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const jV = function(VV, XV, PV) {
            const pV = [3 * VV[PV], 3 * VV[PV + 1], 3 * VV[PV + 2]],
              fV = [new tV.hL(XV[pV[0]], XV[pV[0] + 2], XV[pV[0] + 1]), new tV.hL(XV[pV[1]], XV[pV[1] + 2], XV[pV[1] + 1]), new tV.hL(XV[pV[2]], XV[pV[2] + 2], XV[pV[2] + 1])],
              IV = fV[0].subtract(fV[1]),
              SV = fV[2].subtract(fV[1]);
            return {
              v: fV,
              n: tV.hL.Cross(SV, IV).normalize()
            }
          },
          cV = function(VV, XV, PV, tV) {
            return XV = bV(VV, XV, PV.x, tV), XV = bV(VV, XV, PV.y, tV), bV(VV, XV, PV.z, tV)
          },
          bV = function(VV, XV, PV, tV) {
            return VV.setFloat32(XV, PV, tV), XV + 4
          },
          LV = function(VV) {
            if (SV) {
              let XV = VV;
              VV instanceof kV.c && (XV = VV.RgV);
              const PV = XV.getVerticesData(ZV.e.PositionKind, !0, !0);
              if (!PV) return [];
              const pV = tV.hL.Zero();
              let fV;
              for (fV = 0; fV < PV.length; fV += 3) tV.hL.TransformCoordinatesFromFloatsToRef(PV[fV], PV[fV + 1], PV[fV + 2], VV.computeWorldMatrix(!0), pV).toArray(PV, fV);
              return PV
            }
            return VV.getVerticesData(ZV.e.PositionKind) || []
          };
        SV && (IV = !0);
        let TV = "",
          wV = 0,
          nV = 0;
        if (pV) {
          for (let PV = 0; PV < VV.length; PV++) {
            const XV = VV[PV].EfV();
            wV += XV ? XV.length / 3 : 0
          }
          const XV = new ArrayBuffer(84 + 50 * wV);
          TV = new DataView(XV), nV += 80, TV.setUint32(nV, wV, fV), nV += 4
        } else gV || (TV = "solid stlmesh\r\n");
        for (let tV = 0; tV < VV.length; tV++) {
          const XV = VV[tV];
          !pV && gV && (TV += "solid " + XV.name + "\r\n"), !IV && XV instanceof jt.d && XV.bakeCurrentTransformIntoVertices();
          const PV = LV(XV),
            SV = XV.EfV() || [];
          for (let VV = 0; VV < SV.length; VV += 3) {
            const XV = jV(SV, PV, VV);
            pV ? (nV = cV(TV, nV, XV.n, fV), nV = cV(TV, nV, XV.v[0], fV), nV = cV(TV, nV, XV.v[1], fV), nV = cV(TV, nV, XV.v[2], fV), nV += 2) : (TV += "\tfacet normal " + XV.n.x + " " + XV.n.y + " " + XV.n.z + "\r\n", TV += "\t\touter loop\r\n", TV += "\t\t\tvertex " + XV.v[0].x + " " + XV.v[0].y + " " + XV.v[0].z + "\r\n", TV += "\t\t\tvertex " + XV.v[1].x + " " + XV.v[1].y + " " + XV.v[1].z + "\r\n", TV += "\t\t\tvertex " + XV.v[2].x + " " + XV.v[2].y + " " + XV.v[2].z + "\r\n", TV += "\t\tendloop\r\n", TV += "\tendfacet\r\n")
          }!pV && gV && (TV += "endsolid " + name + "\r\n")
        }
        if (pV || gV || (TV += "endsolid stlmesh"), XV) {
          const VV = document.createElement("a"),
            XV = new Blob([TV], {
              type: "application/octet-stream"
            });
          VV.href = window.URL.createObjectURL(XV), VV.download = PV + ".stl", VV.click()
        }
        return TV
      }
    }

    function bI(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const pV = [];
      for (let fV = 0; fV < VV.length / PV; fV++) {
        const IV = VV[fV * PV] * (tV ? -1 : 1),
          SV = VV[fV * PV + 1],
          gV = VV[fV * PV + 2];
        pV.push(`(${IV.toPrecision(XV.precision)}, ${SV.toPrecision(XV.precision)}, ${gV.toPrecision(XV.precision)})`)
      }
      return pV.join(", ")
    }

    function kI(VV, XV) {
      const PV = [];
      for (let tV = 0; tV < VV.length / 2; tV++) {
        const pV = VV[2 * tV],
          fV = VV[2 * tV + 1];
        PV.push(`(${pV.toPrecision(XV.precision)}, ${(1-fV).toPrecision(XV.precision)})`)
      }
      return PV.join(", ")
    }

    function LI(VV, XV, PV, tV) {
      const pV = VV.getVerticesData(ZV.e.PositionKind),
        fV = VV.getVerticesData(ZV.e.NormalKind);
      if (pV && fV) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${PV}"\n\t\tint[] faceVertexCounts = [${function(VV){const XV=VV.EfV()?.length?VV.getTotalIndices():VV.getTotalVertices();return Array(XV/3).fill(3).join(", ")}(VV)}]\n\t\tint[] faceVertexIndices = [${function(VV){const XV=VV.EfV(),PV=XV?.length??VV.getTotalVertices(),tV=[];if(null!==XV)for(let pV=0;pV<PV;pV++)tV.push(XV[pV]);else for(let pV=0;pV<PV;pV++)tV.push(pV);return tV.join(", ")}(VV)}]\n\t\tnormal3f[] normals = [${bI(fV,XV,void 0,tV)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${bI(pV,XV,void 0,tV)}]\n        ${function(VV,XV){let PV="";for(let pV=0;pV<4;pV++){const tV=pV>0?pV:"",fV=VV.getVerticesData(ZV.e.UVKind+(tV?tV+1:""));fV&&(PV+=`\n\t\ttexCoord2f[] primvars:st${tV} = [${kI(fV,XV)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const tV=VV.getVerticesData(ZV.e.ColorKind);return tV&&(PV+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        bI(tV, XV, tV.length / VV.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),PV}(VV,XV)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function TI(VV, XV, PV, tV) {
      return `\n        def "Geometry"\n        {\n        ${LI(VV,XV,PV,tV)}\n        }\n        `
    }

    function wI(VV) {
      let XV = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return XV += VV, fflate.strToU8(XV)
    }

    function nI(VV) {
      const XV = VV.m;
      return `( ${eI(XV,0)}, ${eI(XV,4)}, ${eI(XV,8)}, ${eI(XV,12)} )`
    }

    function eI(VV, XV) {
      return `(${VV[XV+0]}, ${VV[XV+1]}, ${VV[XV+2]}, ${VV[XV+3]})`
    }

    function sI(VV, XV) {
      const PV = "Object_" + VV.uniqueId,
        tV = nI(XV);
      return `def Xform "${PV}" (\n\tprepend references = @./geometries/Geometry_${VV.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${tV}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${VV.material.uniqueId}>\n}\n\n`
    }

    function YI(VV) {
      switch (VV) {
        case lV.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case lV.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case lV.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function UI(VV) {
      return `(${VV.x}, ${VV.y})`
    }

    function CI(VV) {
      return `(${VV.r}, ${VV.g}, ${VV.b})`
    }

    function lI(VV) {
      return "image/jpeg" === VV || "image/png" === VV
    }

    function EI(VV, XV, PV, pV, fV, IV) {
      const SV = VV.getInternalTexture().uniqueId + "_" + VV.invertY,
        jV = VV.mimeType || (0, gV.c)(VV.getInternalTexture()?.url ?? ""),
        ZV = lI(jV) ? jV : "image/png",
        cV = "image/jpeg" === ZV ? "jpg" : "png";
      fV[SV] = {
        texture: VV,
        mimeType: ZV,
        ext: cV
      };
      const bV = VV.coordinatesIndex > 0 ? "st" + VV.coordinatesIndex : "st",
        kV = new tV.Vector2(VV.uScale, VV.vScale),
        LV = new tV.Vector2(VV.uOffset, VV.vOffset),
        TV = VV.wAng,
        wV = Math.sin(TV),
        nV = Math.cos(TV);
      return LV.y = 1 - LV.y - kV.y, LV.x += wV * kV.x, LV.y += (1 - nV) * kV.y, `\n    def Shader "PrimvarReader_${PV}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${bV}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${PV}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${XV.uniqueId}/PrimvarReader_${PV}.outputs:result>\n        float inputs:rotation = ${(TV*(180/Math.PI)).toFixed(IV.precision)}\n        float2 inputs:scale = ${UI(kV)}\n        float2 inputs:translation = ${UI(LV)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${VV.uniqueId}_${PV}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${SV}.${cV}@\n        float2 inputs:st.connect = </Root/Materials/Material_${XV.uniqueId}/Transform2d_${PV}.outputs:result>\n        ${pV?"float4 inputs:scale = "+function(VV){return`(${VV.r}, ${VV.g}, ${VV.b}, 1.0)`}(pV):""}\n        token inputs:sourceColorSpace = "${VV.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${YI(VV.wrapU)}"\n        token inputs:wrapT = "${YI(VV.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${XV.needAlphaBlending()||XV.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function OI(VV, XV, PV) {
      const tV = "\t\t\t",
        pV = [],
        fV = [],
        {
          diffuseMap: IV,
          diffuse: SV,
          alphaCutOff: gV,
          emissiveMap: jV,
          emissive: ZV,
          normalMap: cV,
          roughnessMap: bV,
          roughnessChannel: kV,
          roughness: LV,
          metalnessMap: TV,
          metalnessChannel: nV,
          metalness: eV,
          aoMap: sV,
          aoMapChannel: YV,
          aoMapIntensity: UV,
          alphaMap: CV,
          ior: lV,
          clearCoatEnabled: EV,
          clearCoat: OV,
          clearCoatMap: FV,
          clearCoatRoughness: KV,
          clearCoatRoughnessMap: rV
        } = function(VV) {
          const XV = {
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
          return VV instanceof ft.StandardMaterial ? {
            ...XV,
            diffuseMap: VV.diffuseTexture,
            diffuse: VV.diffuseColor,
            alphaCutOff: VV.alphaCutOff,
            emissiveMap: VV.emissiveTexture,
            emissive: VV.emissiveColor,
            roughness: 1,
            alphaMap: VV.opacityTexture
          } : VV instanceof CX ? {
            ...XV,
            diffuseMap: VV._albedoTexture,
            diffuse: VV._albedoColor,
            alphaCutOff: VV._alphaCutOff,
            emissiveMap: VV._emissiveTexture,
            emissive: VV._emissiveColor,
            normalMap: VV._bumpTexture,
            roughnessMap: VV._metallicTexture,
            roughnessChannel: VV._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: VV._roughness ?? 1,
            metalnessMap: VV._metallicTexture,
            metalnessChannel: VV._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: VV._metallic ?? 0,
            aoMap: VV._ambientTexture,
            aoMapChannel: VV._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: VV._ambientTextureStrength,
            alphaMap: VV._opacityTexture,
            ior: VV.subSurface.indexOfRefraction,
            clearCoatEnabled: VV.clearCoat.isEnabled,
            clearCoat: VV.clearCoat.intensity,
            clearCoatMap: VV.clearCoat.texture,
            clearCoatRoughness: VV.clearCoat.roughness,
            clearCoatRoughnessMap: VV.clearCoat.useRoughnessFromMainTexture ? VV.clearCoat.texture : VV.clearCoat.textureRoughness
          } : XV
        }(VV);
      return null !== IV ? (pV.push(`${tV}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${IV.uniqueId}_diffuse.outputs:rgb>`), VV.needAlphaBlending() ? pV.push(`${tV}float inputs:opacity.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${IV.uniqueId}_diffuse.outputs:a>`) : VV.needAlphaTesting() && (pV.push(`${tV}float inputs:opacity.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${IV.uniqueId}_diffuse.outputs:a>`), pV.push(`${tV}float inputs:opacityThreshold = ${gV}`)), fV.push(EI(IV, VV, "diffuse", SV, XV, PV))) : pV.push(`${tV}color3f inputs:diffuseColor = ${CI(SV||wV.Color3.White())}`), null !== jV ? (pV.push(`${tV}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${jV.uniqueId}_emissive.outputs:rgb>`), fV.push(EI(jV, VV, "emissive", ZV, XV, PV))) : ZV && ZV.toLuminance() > 0 && pV.push(`${tV}color3f inputs:emissiveColor = ${CI(ZV)}`), null !== cV && (pV.push(`${tV}normal3f inputs:normal.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${cV.uniqueId}_normal.outputs:rgb>`), fV.push(EI(cV, VV, "normal", null, XV, PV))), null !== sV && (pV.push(`${tV}float inputs:occlusion.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${sV.uniqueId}_occlusion.outputs:${YV}>`), fV.push(EI(sV, VV, "occlusion", new wV.Color3(UV, UV, UV), XV, PV))), null !== bV ? (pV.push(`${tV}float inputs:roughness.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${bV.uniqueId}_roughness.outputs:${kV}>`), fV.push(EI(bV, VV, "roughness", new wV.Color3(LV, LV, LV), XV, PV))) : pV.push(`${tV}float inputs:roughness = ${LV}`), null !== TV ? (pV.push(`${tV}float inputs:metallic.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${TV.uniqueId}_metallic.outputs:${nV}>`), fV.push(EI(TV, VV, "metallic", new wV.Color3(eV, eV, eV), XV, PV))) : pV.push(`${tV}float inputs:metallic = ${eV}`), null !== CV ? (pV.push(`${tV}float inputs:opacity.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${CV.uniqueId}_opacity.outputs:r>`), pV.push(`${tV}float inputs:opacityThreshold = 0.0001`), fV.push(EI(CV, VV, "opacity", null, XV, PV))) : pV.push(`${tV}float inputs:opacity = ${VV.alpha}`), EV && (null !== FV ? (pV.push(`${tV}float inputs:clearcoat.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${FV.uniqueId}_clearcoat.outputs:r>`), fV.push(EI(FV, VV, "clearcoat", new wV.Color3(OV, OV, OV), XV, PV))) : pV.push(`${tV}float inputs:clearcoat = ${OV}`), null !== rV ? (pV.push(`${tV}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${VV.uniqueId}/Texture_${rV.uniqueId}_clearcoatRoughness.outputs:g>`), fV.push(EI(rV, VV, "clearcoatRoughness", new wV.Color3(KV, KV, KV), XV, PV))) : pV.push(`${tV}float inputs:clearcoatRoughness = ${KV}`)), pV.push(`${tV}float inputs:ior = ${lV}`), `\n\tdef Material "Material_${VV.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${pV.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${VV.uniqueId}/PreviewSurface.outputs:surface>\n\n${fV.join("\n")}\n\n\t}\n`
    }

    function FI(VV) {
      VV.computeWorldMatrix(!0);
      const XV = VV.getWorldMatrix().clone(),
        PV = VV.xJ().useRightHandedSystem;
      let tV = VV.material?._getEffectiveOrientation(VV) ?? VV.sideOrientation,
        IV = !PV,
        SV = VV.parent;
      for (; SV;) {
        if (uP(SV, PV) && null === SV.parent) {
          PV || (XV.multiplyToRef(SV.getWorldMatrix().invert(), XV), tV = tV === fV.e.ClockWiseSideOrientation ? fV.e.CounterClockWiseSideOrientation : fV.e.ClockWiseSideOrientation), IV = !1;
          break
        }
        SV = SV.parent
      }
      return XV.determinant() < 0 && pV.Tools.Warn(`Mesh ${VV.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: XV,
        windingOrder: tV === fV.e.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: IV
      }
    }
    async function KI(VV, XV, PV) {
      const fV = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...XV
      };
      "undefined" === typeof fflate && await pV.Tools.LoadScriptAsync(fV.fflateUrl);
      const IV = {};
      IV[fV.modelFileName] = null;
      let SV = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      SV += function(VV) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===VV.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${VV.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${VV.planeAnchoringAlignment}"`:""}\n            `
      }(fV);
      const gV = {};
      for (const tV of VV.meshes) {
        if (0 === tV.getTotalVertices()) continue;
        const VV = tV,
          XV = VV.geometry,
          jV = VV.material;
        if (!jV || !XV || PV && !PV(VV)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(jV.getClassName())) {
          const PV = "geometries/Geometry_" + XV.uniqueId + ".usda",
            {
              matrix: tV,
              windingOrder: pV,
              convertToRightHanded: ZV
            } = FI(VV);
          if (!(PV in IV)) {
            const VV = TI(XV, fV, pV, ZV);
            IV[PV] = wI(VV)
          }
          jV.uniqueId in gV || (gV[jV.uniqueId] = jV), SV += sI(VV, tV)
        } else pV.Tools.Warn("USDZExportAsync does not support this material type: " + jV.getClassName())
      }
      VV.activeCamera && fV.exportCamera && (SV += function(VV, XV) {
        const PV = "Camera_" + VV.uniqueId,
          pV = nI(tV.Matrix.RotationY(Math.PI).multiply(VV.getWorldMatrix()));
        if (VV.mode === lV.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${PV}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${pV}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${VV.minZ.toPrecision(XV.precision)}, ${VV.maxZ.toPrecision(XV.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(VV.orthoLeft||1)+Math.abs(VV.orthoRight||1))).toPrecision(XV.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(VV.orthoTop||1)+Math.abs(VV.orthoBottom||1))).toPrecision(XV.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const tV = VV.QL().getAspectRatio(VV),
            fV = XV.cameraSensorWidth || 35;
          return `def Camera "${PV}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${pV}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${VV.minZ.toPrecision(XV.precision)}, ${VV.maxZ.toPrecision(XV.precision)})\n\t\t\tfloat focalLength = ${(fV/(2*Math.tan(.5*VV.fov))).toPrecision(XV.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(fV*tV).toPrecision(XV.precision)}\n\t\t\tfloat verticalAperture = ${(fV/tV).toPrecision(XV.precision)}            \n\t\t}\n\t\n\t`
        }
      }(VV.activeCamera, fV)), SV += "\n            }\n        }";
      const jV = {};
      SV += function(VV, XV, PV) {
        const tV = [];
        for (const pV in VV) {
          const fV = VV[pV];
          tV.push(OI(fV, XV, PV))
        }
        return `\n    def "Materials"\n{\n${tV.join("")}\n}\n\n`
      }(gV, jV, fV), SV += "\n    }", IV[fV.modelFileName] = fflate.strToU8(SV);
      for (const tV in jV) {
        const {
          texture: VV,
          ext: XV,
          mimeType: PV
        } = jV[tV], pV = await nP(VV);
        if (pV && lI(pV.mimeType) && pV.mimeType === PV) IV[`textures/Texture_${tV}.${XV}`] = new Uint8Array(pV.data);
        else {
          const pV = VV.getSize(),
            fV = await (0, YV.f)(VV),
            SV = await EV.DumpTools.DumpDataAsync(pV.width, pV.height, fV, PV, void 0, !1, !0);
          IV[`textures/Texture_${tV}.${XV}`] = new Uint8Array(SV).slice()
        }
      }
      let ZV = 0;
      for (const tV in IV) {
        const VV = IV[tV];
        if (!VV) continue;
        ZV += 34 + tV.length;
        const XV = 63 & ZV;
        if (4 !== XV) {
          const PV = new Uint8Array(64 - XV);
          IV[tV] = [VV, {
            extra: {
              12345: PV
            }
          }]
        }
        ZV = VV.length
      }
      return fflate.zipSync(IV, {
        level: 0
      })
    }
    var rI = PV(44205);
    class WI {
      static Export(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (!VV || 0 === VV.bones.length) throw new Error("Invalid or empty skeleton provided");
        let tV = XV;
        XV && 0 !== XV.length || (tV = VV.animations.map((VV => VV.name)));
        let pV = null;
        for (const jV of tV) {
          const XV = VV.getAnimationRange(jV);
          XV && (pV = pV ? new rI.e("animation-range", Math.min(pV.from, XV.from), Math.max(pV.to, XV.to)) : XV)
        }
        if (!pV && (VV.animations.length > 0 && (pV = VV.getAnimationRange(VV.animations[0].name)), !pV)) throw new Error("No animation range found in skeleton");
        const fV = PV || 1 / (VV.animations[0]?.framePerSecond || 30),
          IV = this._BuildBoneHierarchy(VV, tV);
        let SV = 0;
        for (const jV of IV) jV.positionKeys.length > 0 && (SV = Math.max(SV, jV.positionKeys.length)), jV.rotationKeys.length > 0 && (SV = Math.max(SV, jV.rotationKeys.length));
        0 === SV && (SV = Math.floor((pV.to - pV.from) / fV) + 1);
        let gV = "";
        return gV += "HIERARCHY\n", gV += this._ExportHierarchy(IV, 0), gV += "MOTION\n", gV += `Frames: ${SV}\n`, gV += `Frame Time: ${fV.toFixed(6)}\n`, gV += this._ExportMotionData(IV, SV, 0, tV), gV
      }
      static _BuildBoneHierarchy(VV, XV) {
        const PV = new Map,
          tV = [];
        for (const pV of VV.bones) {
          const VV = {
            bone: pV,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          PV.set(pV, VV)
        }
        for (const pV of VV.bones) {
          const VV = PV.get(pV);
          if (pV.animations.length > 0)
            for (const PV of pV.animations) XV.includes(PV.name) && ("position" === PV.targetProperty ? (VV.hasPositionChannels = !0, VV.positionKeys.push(...PV.getKeys())) : "rotationQuaternion" === PV.targetProperty && (VV.hasRotationChannels = !0, VV.rotationKeys.push(...PV.getKeys())));
          if (pV.getParent()) {
            const XV = PV.get(pV.getParent());
            XV && XV.children.push(VV)
          } else tV.push(VV)
        }
        return tV
      }
      static _ExportHierarchy(VV, XV) {
        let PV = "";
        const tV = "    ".repeat(XV);
        for (const pV of VV) {
          const VV = pV.bone;
          if (this._IsEndSite(pV)) {
            PV += `${tV}End Site\n`, PV += `${tV}{\n`;
            const XV = this._GetBoneOffset(VV);
            PV += `${tV}    OFFSET ${XV.x.toFixed(6)} ${XV.y.toFixed(6)} ${XV.z.toFixed(6)}\n`, PV += `${tV}}\n`
          } else {
            PV += `${0===XV?"ROOT":`${tV}JOINT`} ${VV.name}\n`, PV += `${tV}{\n`;
            const fV = this._GetBoneOffset(VV);
            PV += `${tV}    OFFSET ${fV.x.toFixed(6)} ${fV.y.toFixed(6)} ${fV.z.toFixed(6)}\n`;
            const IV = [];
            pV.hasPositionChannels && IV.push("Xposition", "Yposition", "Zposition"), pV.hasRotationChannels && IV.push("Zrotation", "Xrotation", "Yrotation"), IV.length > 0 && (PV += `${tV}    CHANNELS ${IV.length} ${IV.join(" ")}\n`), pV.children.length > 0 && (PV += this._ExportHierarchy(pV.children, XV + 1)), PV += `${tV}}\n`
          }
        }
        return PV
      }
      static _IsEndSite(VV) {
        return 0 === VV.children.length
      }
      static _GetBoneOffset(VV) {
        try {
          if (!VV.getParent()) return VV.getRestMatrix().getTranslation();
          return VV.getLocalMatrix().getTranslation()
        } catch (XV) {
          return tV.hL.Zero()
        }
      }
      static _ExportMotionData(VV, XV, PV, tV) {
        let pV = "";
        for (let fV = 0; fV < XV; fV++) {
          const XV = [];
          this._CollectFrameValues(VV, fV + PV, XV, tV), pV += XV.map((VV => VV.toFixed(6))).join(" ") + "\n"
        }
        return pV
      }
      static _CollectFrameValues(VV, XV, PV, tV) {
        for (const pV of VV)
          if (!this._IsEndSite(pV)) {
            if (pV.hasPositionChannels) {
              const VV = this._GetPositionAtFrameIndex(pV.positionKeys, XV);
              PV.push(VV.x, VV.y, VV.z)
            }
            if (pV.hasRotationChannels) {
              const VV = this._GetRotationAtFrameIndex(pV.rotationKeys, XV),
                tV = this._QuaternionToEuler(VV);
              PV.push(tV.z, tV.x, tV.y)
            }
            pV.children.length > 0 && this._CollectFrameValues(pV.children, XV, PV, tV)
          }
      }
      static _GetPositionAtFrameIndex(VV, XV) {
        if (0 === VV.length) return tV.hL.Zero();
        return VV[Math.max(0, Math.min(XV, VV.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(VV, XV) {
        if (0 === VV.length) return tV.Quaternion.Identity();
        return VV[Math.max(0, Math.min(XV, VV.length - 1))].value.clone()
      }
      static _QuaternionToEuler(VV) {
        const XV = new tV.Matrix;
        VV.toRotationMatrix(XV);
        const PV = XV.m;
        let fV, IV, SV;
        const gV = Math.sqrt(PV[0] * PV[0] + PV[1] * PV[1]);
        return gV > iP.e ? (fV = Math.atan2(PV[6], PV[10]), IV = Math.atan2(-PV[2], gV), SV = Math.atan2(PV[1], PV[0])) : (fV = Math.atan2(-PV[9], PV[5]), IV = Math.atan2(-PV[2], gV), SV = 0), new tV.hL(pV.Tools.ToDegrees(fV), pV.Tools.ToDegrees(IV), pV.Tools.ToDegrees(SV))
      }
    }

    function dI(VV) {
      return "string" === typeof VV?.name
    }
    const aI = Symbol("__xml:meta$__"),
      iI = Symbol("__xml:name$__");

    function zI(VV, XV) {
      Object.prototype.hasOwnProperty.call(VV.metadata, aI) || (VV.metadata[aI] = []), VV.metadata[aI].push(XV)
    }

    function uI(VV) {
      return (XV, PV) => {
        XV[iI] = VV
      }
    }

    function vI() {
      return (VV, XV) => zI(XV, {
        kind: "none",
        prop: String(XV.name),
        ignore: !0
      })
    }

    function DI(VV) {
      return (XV, PV) => zI(PV, {
        kind: "attr",
        prop: String(PV.name),
        ...VV
      })
    }

    function BI(VV) {
      return (XV, PV) => zI(PV, {
        kind: "elem",
        prop: String(PV.name),
        ...VV
      })
    }

    function QI(VV) {
      const XV = "function" === typeof VV ? VV : VV?.constructor,
        PV = XV?.[Symbol.metadata];
      if (!PV) return [];
      const tV = [];
      let pV = PV;
      for (; pV;) Object.prototype.hasOwnProperty.call(pV, aI) && tV.push(...pV[aI]), pV = Object.getPrototypeOf(pV);
      return tV
    }

    function oI(VV) {
      const XV = VV?.constructor?.[iI];
      return XV || void 0
    }

    function hI(VV) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(VV)
    }

    function qI(VV) {
      if (dI(VV)) return VV;
      const XV = (VV ?? "").trim();
      if (!XV) return {
        name: ""
      };
      const PV = XV.indexOf(":");
      if (-1 === PV) return {
        name: XV
      };
      if (-1 !== XV.indexOf(":", PV + 1)) return {
        name: XV
      };
      const tV = XV.slice(0, PV),
        pV = XV.slice(PV + 1);
      return hI(tV) && hI(pV) ? {
        ns: tV,
        name: pV
      } : {
        name: XV
      }
    }

    function GI(VV, XV) {
      return XV ? `${XV}:${VV}` : VV
    }
    const JI = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      NI = Object.freeze({
        number: JI
      });

    function RI(VV) {
      const XV = VV?.eps ?? JI.eps;
      return {
        eps: XV,
        maxDecimalsCap: VV?.maxDecimalsCap ?? JI.maxDecimalsCap,
        trimTrailingZeros: VV?.trimTrailingZeros ?? JI.trimTrailingZeros,
        fixedDecimals: VV?.fixedDecimals,
        allowScientific: VV?.allowScientific ?? JI.allowScientific,
        snapNearZero: VV?.snapNearZero ?? JI.snapNearZero,
        zeroThreshold: VV?.zeroThreshold ?? XV,
        perAttributeEps: VV?.perAttributeEps
      }
    }

    function MI(VV) {
      return {
        number: RI(VV?.number)
      }
    }
    class AI {
      constructor(VV) {
        if (this.o = VV, this._o = VV.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(VV) {
        if (!Number.isFinite(VV)) throw new Error(`Cannot format non-finite number: ${VV}`);
        const XV = this._o,
          PV = this._clampInt(XV.maxDecimalsCap ?? 15, 0, 20),
          tV = XV.trimTrailingZeros ?? !0,
          pV = XV.snapNearZero ?? !0,
          fV = XV.zeroThreshold ?? XV.eps,
          IV = 1 / XV.eps;
        let SV, gV = Math.round(VV * IV) / IV;
        if (Object.is(gV, -0) && (gV = 0), pV && Math.abs(gV) <= fV && (gV = 0), SV = void 0 !== XV.fixedDecimals ? this._clampInt(XV.fixedDecimals, 0, PV) : this._clampInt(Math.ceil(-Math.log10(XV.eps)), 0, PV), XV.allowScientific, 0 === SV) return String(Math.trunc(gV));
        let jV = gV.toFixed(SV);
        if (tV && void 0 === XV.fixedDecimals && (jV = jV.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(jV)) throw new Error(`Scientific notation not allowed in XML output: ${jV}`);
        return jV
      }
      _clampInt(VV, XV, PV) {
        return Number.isFinite(VV) ? (VV = Math.trunc(VV), Math.max(XV, Math.min(PV, VV))) : XV
      }
    }

    function yI(VV) {
      return VV instanceof Date
    }

    function xI(VV) {
      return "string" === typeof VV
    }

    function HI(VV) {
      return "string" === typeof VV || "number" === typeof VV || "boolean" === typeof VV || "bigint" === typeof VV || yI(VV)
    }

    function mI(VV) {
      return "number" === typeof VV || "boolean" === typeof VV || "bigint" === typeof VV || yI(VV)
    }
    class VS {
      constructor(VV, XV) {
        this._ns = new Map, this._prefixCount = 0, this._builder = VV, this._format = MI(XV), this._nFmt = new AI(this._format)
      }
      withNamespace() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        for (const tV of XV) this._assignNamespace(tV);
        return this
      }
      serialize(VV, XV) {
        if (!(XV = XV ?? oI(VV))) throw new Error("can not find name for given object");
        const PV = qI(XV);
        PV.ns && this._assignNamespace(PV.ns, "xmlns"), this._gatherNamespaces(VV, new WeakSet);
        const tV = this._builder.ele(null, PV.name);
        for (const [pV, fV] of Array.from(this._ns.entries())) tV.att("xmlns", fV, pV);
        this._writeObjectContent(tV, VV, (new WeakSet).add(VV)), this._builder.end()
      }
      _writeObject(VV, XV, PV) {
        if (PV.has(XV)) return;
        if (PV.add(XV), Array.isArray(XV)) {
          for (const tV of XV) mI(tV) || (xI(tV) ? this._builder.text(tV) : this._writeObject(VV, tV, PV));
          return
        }
        const tV = oI(XV);
        if (!tV) return;
        const pV = qI(tV),
          fV = this._getPrefix(pV),
          IV = GI(pV.name, fV);
        VV.ele(null, IV), this._writeObjectContent(VV, XV, PV), this._builder.end()
      }
      _getPrefix(VV) {
        if (VV.ns) {
          const XV = this._ns.get(VV.ns.toLowerCase());
          if ("xmlns" !== XV) return XV
        }
      }
      _writeObjectContent(VV, XV, PV) {
        const tV = QI(XV) ?? [],
          pV = new Map;
        for (const IV of tV) {
          const VV = pV.get(IV.prop) ?? [];
          VV.push(IV), pV.set(IV.prop, VV)
        }
        const fV = Object.keys(XV).sort(((VV, XV) => {
          const PV = (pV.get(VV) ?? []).some((VV => "attr" === VV.kind));
          return PV === (pV.get(XV) ?? []).some((VV => "attr" === VV.kind)) ? 0 : PV ? -1 : 1
        }));
        for (const IV of fV) {
          const tV = XV[IV];
          if (null === tV || void 0 === tV) continue;
          const fV = pV.get(IV);
          if (fV) {
            if (fV.some((VV => !0 === VV.ignore || "none" === VV.kind))) continue;
            for (const XV of fV) {
              const PV = XV.name ?? XV.prop.toLowerCase();
              if (PV) switch (XV.kind) {
                case "attr": {
                  let pV = null;
                  if ("number" === typeof tV && this._nFmt && (pV = this._nFmt.toString(tV)), XV.formatter) {
                    pV = new XV.formatter(this._format).toString(tV)
                  }
                  if (pV = pV ?? tV.toString(), pV) {
                    const XV = qI(PV),
                      tV = this._getPrefix(XV),
                      fV = GI(XV.name, tV);
                    VV.att(null, fV, pV)
                  }
                  break
                }
              }
            }
          } else mI(tV) || (xI(tV) ? this._builder.text(tV) : this._writeObject(VV, tV, PV))
        }
      }
      _gatherNamespaces(VV, XV) {
        if (XV.has(VV)) return;
        if (XV.add(VV), Array.isArray(VV)) {
          for (const PV of VV) HI(PV) || this._gatherNamespaces(PV, XV);
          return
        }
        const PV = oI(VV);
        PV && this._assignNamespace(PV);
        const tV = QI(VV) ?? [],
          pV = new Map;
        for (const IV of tV) {
          const VV = pV.get(IV.prop) ?? [];
          VV.push(IV), pV.set(IV.prop, VV)
        }
        const fV = [];
        for (const IV of Object.keys(VV)) {
          const XV = VV[IV];
          if (null === XV || void 0 === XV) continue;
          const PV = pV.get(IV);
          if (PV) {
            if (PV.some((VV => !0 === VV.ignore || "none" === VV.kind))) continue;
            for (const VV of PV) VV.name && this._assignNamespace(VV.name)
          }
          fV.push(XV)
        }
        for (const IV of fV) HI(IV) || this._gatherNamespaces(IV, XV)
      }
      _assignNamespace(VV, XV) {
        const PV = qI(VV);
        if (PV?.ns) {
          const VV = PV.ns.toLowerCase();
          this._ns.get(VV) || this._ns.set(VV, XV ?? this._buildNsPrefix(VV))
        } else if ("xmlns" === XV) {
          const VV = PV.name.toLowerCase();
          this._ns.get(VV) || this._ns.set(VV, XV ?? this._buildNsPrefix(VV))
        }
      }
      _buildNsPrefix(VV) {
        let XV, PV = !1;
        do {
          XV = "ns" + this._prefixCount++;
          for (const VV of Array.from(this._ns.values()))
            if (VV === XV) {
              PV = !0;
              break
            }
        } while (PV);
        return XV
      }
    }
    class XS {}
    var PS;
    XS.OpenTag = "<", XS.CloseTag = ">", XS.Slash = "/", XS.Question = "?", XS.Quote = '"', XS.Equal = "=", XS.Space = " ", XS.Semicolon = ":", XS.Dec = "<?xml", XS.Xml = "xml", XS.Xmlns = "xmlns", XS.Xsi = "xsi", XS.VersionKeyword = "version", XS.EncodingKeyword = "encoding", XS.StandaloneKeyword = "standalone",
      function(VV) {
        VV[VV.Declaration = 0] = "Declaration", VV[VV.Tag = 1] = "Tag", VV[VV.Attribute = 2] = "Attribute", VV[VV.Text = 3] = "Text"
      }(PS || (PS = {}));
    class tS {
      constructor(VV) {
        this._ctxStack = [], this._d = 0, this._w = VV
      }
      dec(VV, XV, PV) {
        return this._w.write(XS.Dec), this._writeAttStr(XS.VersionKeyword, VV), XV && this._writeAttStr(XS.EncodingKeyword, XV), void 0 !== PV && this._writeAttStr(XS.StandaloneKeyword, PV ? "yes" : "no"), this._w.write(XS.Question, XS.CloseTag), this
      }
      att(VV, XV, PV) {
        const tV = this._peekContext();
        if (!tV) throw new Error("att() without open element");
        if (tV.closed) throw new Error(`att() after start tag closed for <${tV.name}>`);
        if (this._isXmlnsDecl(VV, XV)) {
          if (XV === XS.Xmlns) tV.defaultNs = PV, this._registerNamespace(tV, "", PV), this._writeAttStr(XS.Xmlns, PV);
          else if (VV) this._registerNamespace(tV, XV, PV), this._writeAttStr(`${VV}:${XV}`, PV);
          else {
            const VV = XV.slice(6);
            this._registerNamespace(tV, VV, PV), this._writeAttStr(XV, PV)
          }
          return tV.lastToken = PS.Attribute, this
        }
        let pV = XV;
        if (VV) {
          pV = `${this._ensurePrefixDeclared(tV,VV)}:${XV}`
        }
        return tV.lastToken = PS.Attribute, this._writeAttStr(pV, PV), this
      }
      ele(VV, XV) {
        const PV = this._peekContext();
        PV && this._closeOpenTagIfNeeded(PV);
        let tV = XV;
        if (VV) {
          tV = `${this._lookupPrefix(VV)??VV}:${XV}`
        }
        return this._pushContext(tV, ++this._d), this._w.write(XS.OpenTag, tV), this
      }
      text(VV) {
        const XV = this._peekContext();
        if (!XV) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(XV), XV.lastToken = PS.Text, this._w.write(this._escText(VV)), this
      }
      end() {
        const VV = this._popContext();
        return VV && (this._d--, VV.closed ? this._w.write(XS.OpenTag, XS.Slash, VV.name, XS.CloseTag) : this._w.write(XS.Slash, XS.CloseTag)), this
      }
      _pushContext(VV, XV) {
        const PV = new tS.Context(VV, XV);
        return this._ctxStack.push(PV), PV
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
      _writeAttStr(VV, XV) {
        this._w.write(XS.Space, VV, XS.Equal, XS.Quote, this._escAttr(XV), XS.Quote)
      }
      _lookupPrefix(VV) {
        let XV = this._ctxStack.length - 1;
        if (XV >= 0)
          do {
            const PV = this._ctxStack[XV--],
              tV = PV.ns2prefix?.get(VV);
            if (tV) return tV
          } while (XV >= 0)
      }
      _escText(VV) {
        return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(VV) {
        return this._escText(VV).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(VV, XV) {
        if (VV) return VV === XS.Xmlns;
        const PV = XV.length,
          tV = XS.Xmlns.length;
        return PV >= tV && (XV.startsWith(XS.Xmlns) && (XV.length == tV || XV[tV] == XS.Semicolon))
      }
      _registerNamespace(VV, XV, PV) {
        if (XV === XS.Xml || XV === XS.Xmlns) throw new Error(`reserved prefix '${XV}'`);
        const tV = VV.prefix2ns.get(XV);
        if (tV && tV !== PV) throw new Error(`prefix '${XV}' already bound to a different namespace`);
        VV.ns2prefix.get(PV) || VV.ns2prefix.set(PV, XV), VV.prefix2ns.set(XV, PV)
      }
      _allocPrefix(VV) {
        let XV = 1;
        for (;;) {
          const PV = "ns" + XV++;
          if (!VV.prefix2ns.has(PV)) return PV
        }
      }
      _ensurePrefixDeclared(VV, XV) {
        const PV = this._lookupPrefix(XV);
        if (PV) return PV;
        if (VV.closed) throw new Error(`can not declare namespace after start tag closed for <${VV.name}>`);
        const tV = this._allocPrefix(VV);
        return this._writeAttStr(`${XS.Xmlns}:${tV}`, XV), this._registerNamespace(VV, tV, XV), tV
      }
      _closeOpenTagIfNeeded(VV) {
        VV.closed || (this._w.write(XS.CloseTag), VV.closed = !0)
      }
    }
    tS.Context = class {
      constructor(VV, XV) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = VV, this.depth = XV
      }
    };
    class pS {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        if (0 === XV.length) return this;
        const tV = XV.join("");
        return this._chunks.push(tV), this.count += tV.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class fS {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = VV, this._opts = XV, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        if (0 === XV.length) return this;
        const tV = XV.join("");
        if (0 === tV.length) return this;
        this._pending += tV, this._pendingChars += tV.length;
        const pV = this._opts.flushChars ?? 65536;
        return this._pendingChars >= pV && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const VV = this._encoder.encode(this._pending);
        return this._sink.push(VV), this.count += VV.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const IS = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      SS = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var gS, jS;
    ! function(VV) {
      VV.micron = "micron", VV.millimeter = "millimeter", VV.centimeter = "centimeter", VV.inch = "inch", VV.foot = "foot", VV.meter = "meter"
    }(gS || (gS = {})),
    function(VV) {
      VV.model = "model", VV.solidsupport = "solidsupport", VV.support = "support", VV.surface = "surface", VV.other = "other"
    }(jS || (jS = {}));
    const ZS = "http://schemas.openxmlformats.org/package/2006/content-types",
      cS = "http://schemas.openxmlformats.org/package/2006/relationships";
    var bS;
    ! function(VV) {
      VV.Relationships = "application/vnd.openxmlformats-package.relationships+xml", VV.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", VV.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", VV.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", VV.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", VV.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", VV.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", VV.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", VV.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", VV.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", VV.Png = "image/png", VV.Jpeg = "image/jpeg", VV.Tiff = "image/tiff", VV.Xml = "application/xml"
    }(bS || (bS = {}));
    const kS = "_rels/",
      LS = "3D/",
      TS = "3dmodel.model",
      wS = ".rels",
      nS = "[Content_Types].xml";
    class eS {
      static IsKnown(VV) {
        return eS.Known.has(VV)
      }
      static IsThreeDimModel(VV) {
        return VV === eS.ThreeDimModel
      }
    }
    eS.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", eS.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", eS.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", eS.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", eS.Known = new Set([eS.ThreeDimModel, eS.Thumbnail, eS.PrintTicket, eS.MustPreserve]);
    let sS = (() => {
        let VV, XV, PV = [uI({
            ns: ZS,
            name: "Types"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.items = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfContentTypes"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      YS = (() => {
        let VV, XV, PV, tV, pV = [uI({
            ns: ZS,
            name: "Default"
          })],
          fV = [],
          IV = [],
          SV = [],
          gV = [],
          jV = [];
        XV = class {
          constructor(VV, XV) {
            this.ext = (0, OV.k)(this, IV, void 0), this.ct = ((0, OV.k)(this, SV), (0, OV.k)(this, gV, void 0)), (0, OV.k)(this, jV), this.ext = VV, this.ct = XV
          }
        };
        return (0, OV.m)(XV, "ThreeMfContentType"), (() => {
          const ZV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: {
              ns: ZS,
              name: "Extension"
            }
          })], tV = [DI({
            name: {
              ns: ZS,
              name: "ContentType"
            }
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: VV => "ext" in VV,
              get: VV => VV.ext,
              set: (VV, XV) => {
                VV.ext = XV
              }
            },
            metadata: ZV
          }, IV, SV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: VV => "ct" in VV,
              get: VV => VV.ct,
              set: (VV, XV) => {
                VV.ct = XV
              }
            },
            metadata: ZV
          }, gV, jV), (0, OV.j)(null, VV = {
            value: XV
          }, pV, {
            kind: "class",
            name: XV.name,
            metadata: ZV
          }, null, fV), XV = VV.value, ZV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ZV
          }), (0, OV.k)(XV, fV)
        })(), XV
      })(),
      US = (() => {
        let VV, XV, PV = [uI({
            ns: cS,
            name: "Relationships"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.items = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfRelationships"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      CS = (() => {
        let VV, XV, PV, tV, pV, fV = [uI({
            ns: cS,
            name: "Relationship"
          })],
          IV = [],
          SV = [],
          gV = [],
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        XV = class {
          constructor(VV, XV, PV) {
            this.id = (0, OV.k)(this, SV, void 0), this.type = ((0, OV.k)(this, gV), (0, OV.k)(this, jV, void 0)), this.target = ((0, OV.k)(this, ZV), (0, OV.k)(this, cV, void 0)), (0, OV.k)(this, bV), this.id = VV, this.type = XV, this.target = PV
          }
        };
        return (0, OV.m)(XV, "ThreeMfRelationship"), (() => {
          const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "Id"
          })], tV = [DI({
            name: "Type"
          })], pV = [DI({
            name: "Target"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: VV => "id" in VV,
              get: VV => VV.id,
              set: (VV, XV) => {
                VV.id = XV
              }
            },
            metadata: kV
          }, SV, gV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: VV => "type" in VV,
              get: VV => VV.type,
              set: (VV, XV) => {
                VV.type = XV
              }
            },
            metadata: kV
          }, jV, ZV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: VV => "target" in VV,
              get: VV => VV.target,
              set: (VV, XV) => {
                VV.target = XV
              }
            },
            metadata: kV
          }, cV, bV), (0, OV.j)(null, VV = {
            value: XV
          }, fV, {
            kind: "class",
            name: XV.name,
            metadata: kV
          }, null, IV), XV = VV.value, kV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kV
          }), (0, OV.k)(XV, IV)
        })(), XV
      })();
    class lS {
      constructor(VV, XV, PV) {
        this.contentTypes = VV, this.relationships = XV, this.model = PV
      }
    }
    class ES {
      static Zero() {
        return new ES([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(VV) {
        this.values = VV
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class OS {
      constructor(VV) {
        this.o = VV, this._f = new AI(VV)
      }
      toString(VV) {
        return VV.values.map((VV => this._f.toString(VV))).join(" ")
      }
    }
    let FS = (() => {
        let VV, XV, PV, tV, pV, fV = [uI({
            ns: IS,
            name: "model"
          })],
          IV = [],
          SV = [],
          gV = [],
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        XV = class {
          constructor() {
            this.unit = (0, OV.k)(this, SV, gS.millimeter), this.requiredextensions = ((0, OV.k)(this, gV), (0, OV.k)(this, jV, void 0)), this.recommendedextensions = ((0, OV.k)(this, ZV), (0, OV.k)(this, cV, void 0)), this.metadata = (0, OV.k)(this, bV)
          }
        };
        return (0, OV.m)(XV, "ThreeMfModel"), (() => {
          const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "unit"
          })], tV = [DI({
            name: "requiredextensions"
          })], pV = [DI({
            name: "recommendedextensions"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: VV => "unit" in VV,
              get: VV => VV.unit,
              set: (VV, XV) => {
                VV.unit = XV
              }
            },
            metadata: kV
          }, SV, gV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: VV => "requiredextensions" in VV,
              get: VV => VV.requiredextensions,
              set: (VV, XV) => {
                VV.requiredextensions = XV
              }
            },
            metadata: kV
          }, jV, ZV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: VV => "recommendedextensions" in VV,
              get: VV => VV.recommendedextensions,
              set: (VV, XV) => {
                VV.recommendedextensions = XV
              }
            },
            metadata: kV
          }, cV, bV), (0, OV.j)(null, VV = {
            value: XV
          }, fV, {
            kind: "class",
            name: XV.name,
            metadata: kV
          }, null, IV), XV = VV.value, kV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kV
          })
        })(), XV.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, OV.k)(XV, IV), XV
      })(),
      KS = (() => {
        let VV, XV, PV, tV, pV, fV = [uI({
            ns: IS,
            name: "meta"
          })],
          IV = [],
          SV = [],
          gV = [],
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        XV = class {
          constructor(VV, XV, PV, tV) {
            this.name = (0, OV.k)(this, SV, void 0), this.preserve = ((0, OV.k)(this, gV), (0, OV.k)(this, jV, void 0)), this.type = ((0, OV.k)(this, ZV), (0, OV.k)(this, cV, void 0)), this.value = (0, OV.k)(this, bV), this.name = VV, this.value = XV, this.preserve = PV, this.type = tV
          }
        };
        return (0, OV.m)(XV, "ThreeMfMeta"), (() => {
          const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "name"
          })], tV = [DI({
            name: "preserve"
          })], pV = [DI({
            name: "type"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: VV => "name" in VV,
              get: VV => VV.name,
              set: (VV, XV) => {
                VV.name = XV
              }
            },
            metadata: kV
          }, SV, gV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: VV => "preserve" in VV,
              get: VV => VV.preserve,
              set: (VV, XV) => {
                VV.preserve = XV
              }
            },
            metadata: kV
          }, jV, ZV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: VV => "type" in VV,
              get: VV => VV.type,
              set: (VV, XV) => {
                VV.type = XV
              }
            },
            metadata: kV
          }, cV, bV), (0, OV.j)(null, VV = {
            value: XV
          }, fV, {
            kind: "class",
            name: XV.name,
            metadata: kV
          }, null, IV), XV = VV.value, kV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kV
          }), (0, OV.k)(XV, IV)
        })(), XV
      })(),
      rS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "metadatagroup"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfMetadataGroup"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      WS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "resources"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.object = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfResources"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      dS = (() => {
        let VV, XV, PV, tV, pV, fV, IV, SV, gV, jV = [uI({
            ns: IS,
            name: "object"
          })],
          ZV = [],
          cV = [],
          bV = [],
          kV = [],
          LV = [],
          TV = [],
          wV = [],
          nV = [],
          eV = [],
          sV = [],
          YV = [],
          UV = [],
          CV = [],
          lV = [],
          EV = [];
        XV = class {
          constructor(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jS.model;
            this.id = (0, OV.k)(this, cV, void 0), this.type = ((0, OV.k)(this, bV), (0, OV.k)(this, kV, void 0)), this.thumbnail = ((0, OV.k)(this, LV), (0, OV.k)(this, TV, void 0)), this.partnumber = ((0, OV.k)(this, wV), (0, OV.k)(this, nV, void 0)), this.name = ((0, OV.k)(this, eV), (0, OV.k)(this, sV, void 0)), this.pid = ((0, OV.k)(this, YV), (0, OV.k)(this, UV, void 0)), this.pindex = ((0, OV.k)(this, CV), (0, OV.k)(this, lV, void 0)), this.metadatagroup = (0, OV.k)(this, EV), this.id = VV, this.type = XV
          }
        };
        return (0, OV.m)(XV, "ThreeMfObject"), (() => {
          const FV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "id"
          })], tV = [DI({
            name: "type"
          })], pV = [DI({
            name: "thumbnail"
          })], fV = [DI({
            name: "partnumber"
          })], IV = [DI({
            name: "name"
          })], SV = [DI({
            name: "pid"
          })], gV = [DI({
            name: "pindex"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: VV => "id" in VV,
              get: VV => VV.id,
              set: (VV, XV) => {
                VV.id = XV
              }
            },
            metadata: FV
          }, cV, bV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: VV => "type" in VV,
              get: VV => VV.type,
              set: (VV, XV) => {
                VV.type = XV
              }
            },
            metadata: FV
          }, kV, LV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: VV => "thumbnail" in VV,
              get: VV => VV.thumbnail,
              set: (VV, XV) => {
                VV.thumbnail = XV
              }
            },
            metadata: FV
          }, TV, wV), (0, OV.j)(null, null, fV, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: VV => "partnumber" in VV,
              get: VV => VV.partnumber,
              set: (VV, XV) => {
                VV.partnumber = XV
              }
            },
            metadata: FV
          }, nV, eV), (0, OV.j)(null, null, IV, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: VV => "name" in VV,
              get: VV => VV.name,
              set: (VV, XV) => {
                VV.name = XV
              }
            },
            metadata: FV
          }, sV, YV), (0, OV.j)(null, null, SV, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: VV => "pid" in VV,
              get: VV => VV.pid,
              set: (VV, XV) => {
                VV.pid = XV
              }
            },
            metadata: FV
          }, UV, CV), (0, OV.j)(null, null, gV, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: VV => "pindex" in VV,
              get: VV => VV.pindex,
              set: (VV, XV) => {
                VV.pindex = XV
              }
            },
            metadata: FV
          }, lV, EV), (0, OV.j)(null, VV = {
            value: XV
          }, jV, {
            kind: "class",
            name: XV.name,
            metadata: FV
          }, null, ZV), XV = VV.value, FV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: FV
          }), (0, OV.k)(XV, ZV)
        })(), XV
      })(),
      aS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "mesh"
          })],
          tV = [];
        XV = class {
          constructor(VV, XV) {
            this.vertices = VV ?? new iS, this.triangles = XV ?? new uS
          }
        };
        return (0, OV.m)(XV, "ThreeMfMesh"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      iS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "vertices"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfVertices"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      zS = (() => {
        let VV, XV, PV, tV, pV, fV = [uI({
            ns: IS,
            name: "vertex"
          })],
          IV = [],
          SV = [],
          gV = [],
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        XV = class {
          constructor() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, OV.k)(this, SV, void 0), this.y = ((0, OV.k)(this, gV), (0, OV.k)(this, jV, void 0)), this.z = ((0, OV.k)(this, ZV), (0, OV.k)(this, cV, void 0)), (0, OV.k)(this, bV), this.x = VV, this.y = XV, this.z = PV
          }
        };
        return (0, OV.m)(XV, "ThreeMfVertex"), (() => {
          const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "x"
          })], tV = [DI({
            name: "y"
          })], pV = [DI({
            name: "z"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: VV => "x" in VV,
              get: VV => VV.x,
              set: (VV, XV) => {
                VV.x = XV
              }
            },
            metadata: kV
          }, SV, gV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: VV => "y" in VV,
              get: VV => VV.y,
              set: (VV, XV) => {
                VV.y = XV
              }
            },
            metadata: kV
          }, jV, ZV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: VV => "z" in VV,
              get: VV => VV.z,
              set: (VV, XV) => {
                VV.z = XV
              }
            },
            metadata: kV
          }, cV, bV), (0, OV.j)(null, VV = {
            value: XV
          }, fV, {
            kind: "class",
            name: XV.name,
            metadata: kV
          }, null, IV), XV = VV.value, kV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kV
          }), (0, OV.k)(XV, IV)
        })(), XV
      })(),
      uS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "triangles"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfTriangles"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      vS = (() => {
        let VV, XV, PV, tV, pV, fV, IV, SV, gV, jV = [uI({
            ns: IS,
            name: "triangle"
          })],
          ZV = [],
          cV = [],
          bV = [],
          kV = [],
          LV = [],
          TV = [],
          wV = [],
          nV = [],
          eV = [],
          sV = [],
          YV = [],
          UV = [],
          CV = [],
          lV = [],
          EV = [];
        XV = class {
          constructor(VV, XV, PV) {
            this.v1 = (0, OV.k)(this, cV, void 0), this.v2 = ((0, OV.k)(this, bV), (0, OV.k)(this, kV, void 0)), this.v3 = ((0, OV.k)(this, LV), (0, OV.k)(this, TV, void 0)), this.p1 = ((0, OV.k)(this, wV), (0, OV.k)(this, nV, void 0)), this.p2 = ((0, OV.k)(this, eV), (0, OV.k)(this, sV, void 0)), this.p3 = ((0, OV.k)(this, YV), (0, OV.k)(this, UV, void 0)), this.pid = ((0, OV.k)(this, CV), (0, OV.k)(this, lV, void 0)), (0, OV.k)(this, EV), this.v1 = VV, this.v2 = XV, this.v3 = PV
          }
        };
        return (0, OV.m)(XV, "ThreeMfTriangle"), (() => {
          const FV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "v1"
          })], tV = [DI({
            name: "v2"
          })], pV = [DI({
            name: "v3"
          })], fV = [DI({
            name: "p1"
          })], IV = [DI({
            name: "p2"
          })], SV = [DI({
            name: "p3"
          })], gV = [DI({
            name: "pid"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: VV => "v1" in VV,
              get: VV => VV.v1,
              set: (VV, XV) => {
                VV.v1 = XV
              }
            },
            metadata: FV
          }, cV, bV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: VV => "v2" in VV,
              get: VV => VV.v2,
              set: (VV, XV) => {
                VV.v2 = XV
              }
            },
            metadata: FV
          }, kV, LV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: VV => "v3" in VV,
              get: VV => VV.v3,
              set: (VV, XV) => {
                VV.v3 = XV
              }
            },
            metadata: FV
          }, TV, wV), (0, OV.j)(null, null, fV, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: VV => "p1" in VV,
              get: VV => VV.p1,
              set: (VV, XV) => {
                VV.p1 = XV
              }
            },
            metadata: FV
          }, nV, eV), (0, OV.j)(null, null, IV, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: VV => "p2" in VV,
              get: VV => VV.p2,
              set: (VV, XV) => {
                VV.p2 = XV
              }
            },
            metadata: FV
          }, sV, YV), (0, OV.j)(null, null, SV, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: VV => "p3" in VV,
              get: VV => VV.p3,
              set: (VV, XV) => {
                VV.p3 = XV
              }
            },
            metadata: FV
          }, UV, CV), (0, OV.j)(null, null, gV, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: VV => "pid" in VV,
              get: VV => VV.pid,
              set: (VV, XV) => {
                VV.pid = XV
              }
            },
            metadata: FV
          }, lV, EV), (0, OV.j)(null, VV = {
            value: XV
          }, jV, {
            kind: "class",
            name: XV.name,
            metadata: FV
          }, null, ZV), XV = VV.value, FV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: FV
          }), (0, OV.k)(XV, ZV)
        })(), XV
      })(),
      DS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "components"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.component = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfComponents"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      BS = (() => {
        let VV, XV, PV, tV, pV = [uI({
            ns: IS,
            name: "component"
          })],
          fV = [],
          IV = [],
          SV = [],
          gV = [],
          jV = [];
        XV = class {
          constructor(VV, XV) {
            this.objectid = (0, OV.k)(this, IV, void 0), this.transform = ((0, OV.k)(this, SV), (0, OV.k)(this, gV, void 0)), (0, OV.k)(this, jV), this.objectid = VV, this.transform = XV
          }
        };
        return (0, OV.m)(XV, "ThreeMfComponent"), (() => {
          const ZV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "objectid"
          })], tV = [DI({
            name: "transform",
            formatter: OS
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: VV => "objectid" in VV,
              get: VV => VV.objectid,
              set: (VV, XV) => {
                VV.objectid = XV
              }
            },
            metadata: ZV
          }, IV, SV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: VV => "transform" in VV,
              get: VV => VV.transform,
              set: (VV, XV) => {
                VV.transform = XV
              }
            },
            metadata: ZV
          }, gV, jV), (0, OV.j)(null, VV = {
            value: XV
          }, pV, {
            kind: "class",
            name: XV.name,
            metadata: ZV
          }, null, fV), XV = VV.value, ZV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ZV
          }), (0, OV.k)(XV, fV)
        })(), XV
      })(),
      QS = (() => {
        let VV, XV, PV, tV = [uI({
            ns: IS,
            name: "basematerials"
          })],
          pV = [],
          fV = [],
          IV = [];
        XV = class {
          constructor(VV) {
            this.id = (0, OV.k)(this, fV, void 0), this.base = ((0, OV.k)(this, IV), []), this.id = VV
          }
        };
        return (0, OV.m)(XV, "ThreeMfBaseMaterials"), (() => {
          const SV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "id"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: VV => "id" in VV,
              get: VV => VV.id,
              set: (VV, XV) => {
                VV.id = XV
              }
            },
            metadata: SV
          }, fV, IV), (0, OV.j)(null, VV = {
            value: XV
          }, tV, {
            kind: "class",
            name: XV.name,
            metadata: SV
          }, null, pV), XV = VV.value, SV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: SV
          }), (0, OV.k)(XV, pV)
        })(), XV
      })(),
      oS = (() => {
        let VV, XV, PV, tV, pV = [uI({
            ns: IS,
            name: "base"
          })],
          fV = [],
          IV = [],
          SV = [],
          gV = [],
          jV = [];
        XV = class {
          constructor(VV, XV) {
            this.name = (0, OV.k)(this, IV, void 0), this.displaycolor = ((0, OV.k)(this, SV), (0, OV.k)(this, gV, void 0)), (0, OV.k)(this, jV), this.name = VV, this.displaycolor = XV
          }
        };
        return (0, OV.m)(XV, "ThreeMfBase"), (() => {
          const ZV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "name"
          })], tV = [DI({
            name: "displaycolor"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: VV => "name" in VV,
              get: VV => VV.name,
              set: (VV, XV) => {
                VV.name = XV
              }
            },
            metadata: ZV
          }, IV, SV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: VV => "displaycolor" in VV,
              get: VV => VV.displaycolor,
              set: (VV, XV) => {
                VV.displaycolor = XV
              }
            },
            metadata: ZV
          }, gV, jV), (0, OV.j)(null, VV = {
            value: XV
          }, pV, {
            kind: "class",
            name: XV.name,
            metadata: ZV
          }, null, fV), XV = VV.value, ZV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ZV
          }), (0, OV.k)(XV, fV)
        })(), XV
      })(),
      hS = (() => {
        let VV, XV, PV = [uI({
            ns: IS,
            name: "build"
          })],
          tV = [];
        XV = class {
          constructor() {
            this.item = []
          }
        };
        return (0, OV.m)(XV, "ThreeMfBuild"), (() => {
          const pV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, OV.j)(null, VV = {
            value: XV
          }, PV, {
            kind: "class",
            name: XV.name,
            metadata: pV
          }, null, tV), XV = VV.value, pV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pV
          }), (0, OV.k)(XV, tV)
        })(), XV
      })(),
      qS = (() => {
        let VV, XV, PV, tV, pV, fV = [uI({
            ns: IS,
            name: "item"
          })],
          IV = [],
          SV = [],
          gV = [],
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        XV = class {
          constructor(VV, XV, PV) {
            this.objectid = (0, OV.k)(this, SV, void 0), this.transform = ((0, OV.k)(this, gV), (0, OV.k)(this, jV, void 0)), this.partnumber = ((0, OV.k)(this, ZV), (0, OV.k)(this, cV, void 0)), this.metadatagroup = (0, OV.k)(this, bV), this.objectid = VV, this.transform = XV, this.partnumber = PV
          }
        };
        return (0, OV.m)(XV, "ThreeMfItem"), (() => {
          const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          PV = [DI({
            name: "objectid"
          })], tV = [DI({
            name: "transform",
            formatter: OS
          })], pV = [DI({
            name: "partnumber"
          })], (0, OV.j)(null, null, PV, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: VV => "objectid" in VV,
              get: VV => VV.objectid,
              set: (VV, XV) => {
                VV.objectid = XV
              }
            },
            metadata: kV
          }, SV, gV), (0, OV.j)(null, null, tV, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: VV => "transform" in VV,
              get: VV => VV.transform,
              set: (VV, XV) => {
                VV.transform = XV
              }
            },
            metadata: kV
          }, jV, ZV), (0, OV.j)(null, null, pV, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: VV => "partnumber" in VV,
              get: VV => VV.partnumber,
              set: (VV, XV) => {
                VV.partnumber = XV
              }
            },
            metadata: kV
          }, cV, bV), (0, OV.j)(null, VV = {
            value: XV
          }, fV, {
            kind: "class",
            name: XV.name,
            metadata: kV
          }, null, IV), XV = VV.value, kV && Object.defineProperty(XV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kV
          }), (0, OV.k)(XV, IV)
        })(), XV
      })();
    class GS {
      constructor(VV, XV) {
        this._object = new dS(VV, XV)
      }
      withName(VV) {
        return this._object.name = VV, this
      }
      withThumbnail(VV) {
        return this._object.thumbnail = VV, this
      }
      withProperty(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = VV, this._object.id = XV, this
      }
      build() {
        return this._object
      }
      reset(VV, XV) {
        this._object = new dS(VV, XV)
      }
    }
    class JS extends GS {
      constructor(VV) {
        super(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jS.model), this._object.content = new DS
      }
      withComponent(VV, XV) {
        return this._object.content.component.push(new BS(VV, XV)), this
      }
    }
    class NS extends GS {
      constructor(VV) {
        super(VV, jS.model)
      }
      withPostProcessHandlers(VV, XV) {
        return this._vh = VV, this._th = XV, this
      }
      withData(VV) {
        return this._object.content = this._buildMesh(VV), this
      }
      withMaterial(VV, XV) {
        return this._object.pid = VV, this._object.pindex = XV, this
      }
      _buildMesh(VV) {
        const XV = this._buildVertices(VV.positions),
          PV = this._buildTriangle(VV.indices);
        return new aS(XV, PV)
      }
      _buildVertices(VV) {
        const XV = new iS;
        if (VV)
          for (let PV = 0; PV < VV.length;) {
            const tV = VV[PV++],
              pV = VV[PV++],
              fV = VV[PV++];
            let IV = new zS(tV, pV, fV);
            this._vh && (IV = this._vh(IV)), XV.vertex.push(IV)
          }
        return XV
      }
      _buildTriangle(VV) {
        const XV = new uS;
        if (VV)
          for (let PV = 0; PV < VV.length;) {
            const tV = VV[PV++],
              pV = VV[PV++],
              fV = VV[PV++];
            let IV = new vS(tV, pV, fV);
            this._th && (IV = this._th(IV)), XV.triangle.push(IV)
          }
        return XV
      }
    }
    class RS {
      constructor(VV) {
        this._m = new QS(VV)
      }
      withColor(VV, XV) {
        this._m.base = this._m.base ?? [];
        let PV = this._m.base.find((XV => XV.name.toLowerCase() === VV.toLowerCase()));
        return PV ? (PV.displaycolor = this._rgbaToHex(XV), this) : (PV = new oS(VV, this._rgbaToHex(XV)), this._m.base.push(PV), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(VV) {
        const XV = VV => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(VV, 1 / 2.2)))),
          PV = XV(VV.r).toString(16).padStart(2, "0").toUpperCase(),
          tV = XV(VV.g).toString(16).padStart(2, "0").toUpperCase(),
          pV = XV(VV.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof VV.a) {
          return `#${PV}${tV}${pV}${Math.round(Math.min(255,Math.max(0,255*VV.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${PV}${tV}${pV}`
      }
    }
    class MS {
      constructor() {
        this._model = new FS, this._objects = new Map
      }
      withMetaData(VV, XV, PV, tV) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new KS(VV, XV, PV, tV)), this
      }
      withMaterial(VV) {
        return VV instanceof RS && (VV = VV.build()), VV && (this._model.resources = this._model.resources ?? new WS, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(VV)), this
      }
      withMesh(VV) {
        return VV instanceof NS && (VV = VV.build()), this._model.resources = this._model.resources ?? new WS, this._model.resources.object.push(VV), this
      }
      withComponents(VV) {
        return VV instanceof JS && (VV = VV.build()), this._model.resources = this._model.resources ?? new WS, this._model.resources.object.push(VV), this
      }
      withBuild(VV, XV, PV) {
        return this._model.build = this._model.build ?? new hS, this._model.build.item?.push(new qS(VV, XV, PV)), this
      }
      withUnit(VV) {
        return this._model.unit = VV, this
      }
      reset() {
        return this._model = new FS, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    MS.KnownMetaSet = new Set(FS.KnownMeta.map((VV => VV.toLowerCase())));
    class AS {
      withContentType(VV) {
        this._cts || (this._cts = new sS);
        const XV = this._cts.items;
        return XV.some((XV => XV.ext === VV.ext && XV.ct === VV.ct)) || XV.push(VV), this
      }
      withRelationship(VV) {
        this._rs || (this._rs = new US);
        const XV = this._rs.items;
        return XV.some((XV => XV.id === VV.id)) || XV.push(VV), this.withContentType(new YS("rels", bS.Relationships)), this
      }
      withModel(VV) {
        return VV instanceof MS && (VV = VV.build()), this._m = VV, this.withContentType(new YS("model", bS.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const VV = `${LS}${TS}`;
        if (!this._rs) {
          const XV = `/${VV}`;
          this.withRelationship(new CS("rel0", eS.ThreeDimModel, XV))
        }
        return new lS(this._cts, this._rs, this._m)
      }
    }
    class yS {
      constructor(VV) {
        this._o = VV
      }
      get options() {
        return this._o
      }
      async serializeAsync(VV) {
        const XV = await this.ensureZipLibReadyAsync();
        if (!XV) return;
        const PV = XV.Zip,
          tV = XV.ZipDeflate;
        if (!PV || !tV) throw new Error("fflate Zip / ZipDeflate not available");
        const pV = function(VV, XV, PV) {
          const pV = new tV(XV, {
            level: 6
          });
          VV.add(pV);
          const fV = function(VV) {
              return {
                push: (XV, PV) => VV.push(XV, PV)
              }
            }(pV),
            IV = new fS(fV),
            SV = new tS(IV).dec("1.0", "UTF-8");
          new VS(SV).serialize(PV), IV.finish()
        };
        for (var fV = arguments.length, IV = new Array(fV > 1 ? fV - 1 : 0), SV = 1; SV < fV; SV++) IV[SV - 1] = arguments[SV];
        const gV = this.toDocument(...IV);
        if (!gV) return;
        const jV = new PV(VV);
        pV(jV, nS, gV.contentTypes), pV(jV, `${kS}${wS}`, gV.relationships), pV(jV, `${LS}${TS}`, gV.model), jV.end()
      }
      toDocument() {
        const VV = (new MS).withUnit(this._o?.unit ?? gS.millimeter);
        if (this.options.metadata)
          for (const pV in this.options.metadata) VV.withMetaData(pV, this.options.metadata[pV]);
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return (new AS).withModel(this.toModel(VV, ...PV)).build()
      }
    }
    class xS {
      static async SerializeToMemoryAsync(VV) {
        const XV = new Array;
        let PV = 0;
        for (var tV = arguments.length, pV = new Array(tV > 1 ? tV - 1 : 0), fV = 1; fV < tV; fV++) pV[fV - 1] = arguments[fV];
        if (await VV.serializeAsync((function(VV, tV, pV) {
            XV.push(tV), PV += tV.length
          }), ...pV), !PV) return;
        const IV = new Uint8Array(PV);
        let SV = 0;
        for (const gV of XV) IV.set(gV, SV), SV += gV.length;
        return IV
      }
    }
    class HS {}
    HS.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class mS {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = VV, this._to = XV, this._step = PV, this._i = VV
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const VV = this._i;
        return this._i += this._step, VV
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class Vg extends yS {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...Vg.DefaultOptions,
          ...VV
        })
      }
      toModel(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        PV = PV.filter((VV => VV instanceof jt.d || VV instanceof kV.c));
        const pV = new mS,
          fV = VV,
          IV = new Map,
          SV = this.options.exportInstances ? [] : null;
        for (let gV = 0; gV < PV.length; gV++) {
          const VV = PV[gV];
          if (VV instanceof kV.c) {
            SV?.push(VV);
            continue
          }
          const XV = VV.name || `mesh${gV}`,
            tV = VV.getWorldMatrix(),
            jV = this._handleBabylonTo3mfMatrixTransformToRef(tV, ES.Zero()),
            ZV = VV.YF;
          if (void 0 === ZV) continue;
          const cV = 1 == ZV.length;
          for (let PV = 0; PV < ZV.length; PV++) {
            const tV = ZV[PV],
              SV = this._extractSubMesh(VV, tV);
            if (SV) {
              const VV = cV ? `${XV}` : `${XV}_${PV}`,
                gV = new NS(pV.next()).withData(SV).withName(VV).build();
              fV.withMesh(gV), fV.withBuild(gV.id, jV), IV.set(tV, gV)
            }
          }
        }
        if (SV && SV.length) {
          const VV = this._groupBy(SV, (VV => VV.RgV));
          for (const [XV, PV] of Array.from(VV.entries()))
            if (PV && PV.length)
              for (let VV = 0; VV < PV.length; VV++) {
                const tV = PV[VV].getWorldMatrix(),
                  pV = XV.YF;
                for (let VV = 0; VV < pV.length; VV++) {
                  const XV = pV[VV],
                    PV = IV.get(XV);
                  PV && fV.withBuild(PV.id, this._handleBabylonTo3mfMatrixTransformToRef(tV, ES.Zero()))
                }
              }
        }
        return fV.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const VV = globalThis;
          return VV.fflate || await pV.Tools.LoadScriptAsync(HS.FFLATEUrl), VV.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(VV, XV) {
        const PV = VV.EfV();
        if (!PV) return;
        const tV = VV.getVerticesData(Vg._PositionKind);
        if (!tV) return;
        if (0 == XV.indexStart && XV.indexCount == PV.length) return {
          positions: tV,
          indices: PV
        };
        const pV = XV.indexStart,
          fV = new Map,
          IV = [],
          SV = new Uint32Array(XV.indexCount);
        for (let gV = 0; gV < XV.indexCount; gV++) {
          const VV = PV[pV + gV];
          let XV = fV.get(VV);
          if (void 0 === XV) {
            XV = fV.size, fV.set(VV, XV);
            const PV = 3 * VV;
            IV.push(tV[PV], tV[PV + 1], tV[PV + 2])
          }
          SV[gV] = XV
        }
        return {
          positions: new Float32Array(IV),
          indices: SV
        }
      }
      _groupBy(VV, XV) {
        const PV = new Map;
        for (const tV of VV) {
          const VV = XV(tV),
            pV = PV.get(VV);
          pV ? pV.push(tV) : PV.set(VV, [tV])
        }
        return PV
      }
      _handleBabylonTo3mfMatrixTransformToRef(VV, XV) {
        const PV = VV.multiplyToRef(Vg._R_BJS_TO_3MF, BV.b.Zero()).m;
        return XV.values = [PV[0], PV[1], PV[2], PV[4], PV[5], PV[6], PV[8], PV[9], PV[10], PV[12], PV[13], PV[14]], XV
      }
    }
    Vg.DefaultOptions = {
      unit: gS.meter,
      exportInstances: !1
    }, Vg._PositionKind = "position", Vg._R_BJS_TO_3MF = BV.b.RotationX(Math.PI / 2).multiply(BV.b.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);