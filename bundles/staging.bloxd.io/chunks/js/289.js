export const id = 289;
export const ids = [289, 294];
export const modules = {
  56663: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(56596),
      sF = IF(43454);
    let AF = !1;

    function uF() {
      AF || (AF = !0, sF.e.prototype._sphericalPolynomialTargetSize = 0, sF.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(sF.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = KF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((FF => {
              this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(FF) {
          this._texture && (this._texture._sphericalPolynomial = FF)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  40175: (FF, cF, IF) => {
    IF.d(cF, {
      Color3: () => KF.d,
      c: () => KF.e
    });
    var KF = IF(40184);
    (0, KF.h)()
  },
  40754: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40762);
    class sF {
      static GetPlanes(FF) {
        const cF = [];
        for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
        return sF.GetPlanesToRef(FF, cF), cF
      }
      static GetNearPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
      }
      static GetFarPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
      }
      static GetLeftPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
      }
      static GetRightPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[0], cF.normal.y = IF[7] - IF[4], cF.normal.z = IF[11] - IF[8], cF.d = IF[15] - IF[12], cF.normalize()
      }
      static GetTopPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
      }
      static GetBottomPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
      }
      static GetPlanesToRef(FF, cF) {
        sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
      }
      static IsPointInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; IF++)
          if (cF[IF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40762: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40071);
    class sF {
      constructor(FF, cF, IF, sF) {
        this.normal = new KF.o(FF, cF, IF), this.d = sF
      }
      fuF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let FF = this.normal.getHashCode();
        return FF = 397 * FF ^ this.d, FF
      }
      normalize() {
        const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let cF = 0;
        return 0 !== FF && (cF = 1 / FF), this.normal.x *= cF, this.normal.y *= cF, this.normal.z *= cF, this.d *= cF, this
      }
      transform(FF) {
        const cF = sF._TmpMatrix;
        FF.invertToRef(cF);
        const IF = cF.m,
          KF = this.normal.x,
          AF = this.normal.y,
          uF = this.normal.z,
          iF = this.d,
          bF = KF * IF[0] + AF * IF[1] + uF * IF[2] + iF * IF[3],
          oF = KF * IF[4] + AF * IF[5] + uF * IF[6] + iF * IF[7],
          rF = KF * IF[8] + AF * IF[9] + uF * IF[10] + iF * IF[11],
          GF = KF * IF[12] + AF * IF[13] + uF * IF[14] + iF * IF[15];
        return new sF(bF, oF, rF, GF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, cF, IF) {
        const KF = cF.x - FF.x,
          sF = cF.y - FF.y,
          AF = cF.z - FF.z,
          uF = IF.x - FF.x,
          iF = IF.y - FF.y,
          bF = IF.z - FF.z,
          oF = sF * bF - AF * iF,
          rF = AF * uF - KF * bF,
          GF = KF * iF - sF * uF,
          kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
        let QF;
        return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, cF) {
        return KF.o.Dot(this.normal, FF) <= cF
      }
      signedDistanceTo(FF) {
        return KF.o.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new sF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, cF, IF) {
        const KF = new sF(0, 0, 0, 0);
        return KF.copyFromPoints(FF, cF, IF), KF
      }
      static FromPositionAndNormal(FF, cF) {
        const IF = new sF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, cF, IF)
      }
      static FromPositionAndNormalToRef(FF, cF, IF) {
        return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
        const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
        return KF.o.Dot(IF, cF) + sF
      }
    }
    sF._TmpMatrix = KF.e.Identity()
  },
  40068: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Matrix: () => KF.e,
      Quaternion: () => KF.h,
      RegisterMathVector: () => KF.i,
      TmpVectors: () => KF.l,
      Vector2: () => KF.n,
      vY: () => KF.o,
      Vector4: () => KF.r
    });
    var KF = IF(40071);
    (0, KF.i)()
  },
  41073: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF, IF, KF) {
        this.x = FF, this.y = cF, this.width = IF, this.height = KF
      }
      toGlobal(FF, cF) {
        return new KF(this.x * FF, this.y * cF, this.width * FF, this.height * cF)
      }
      toGlobalToRef(FF, cF, IF) {
        return IF.x = this.x * FF, IF.y = this.y * cF, IF.width = this.width * FF, IF.height = this.height * cF, this
      }
      clone() {
        return new KF(this.x, this.y, this.width, this.height)
      }
    }
  },
  56596: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(43446),
      uF = IF(40076),
      iF = IF(40184);
    class bF {
      constructor(FF, cF, IF, KF) {
        this.name = FF, this.worldAxisForNormal = cF, this.worldAxisForFileX = IF, this.worldAxisForFileY = KF
      }
    }
    class oF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.vN()?.gY().flushFramebuffer();
        const cF = FF.getSize().width,
          IF = FF._sphericalPolynomialTargetSize,
          KF = IF > 0 ? this._NearestPow2Floor(IF) : 0,
          sF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          AF = KF > 0 && KF < cF && sF,
          uF = AF ? Math.max(0, Math.round(Math.log2(cF / KF))) : 0,
          iF = AF ? Math.max(1, Math.floor(cF / Math.pow(2, uF))) : cF,
          bF = FF.readPixels(0, uF, void 0, !1),
          oF = FF.readPixels(1, uF, void 0, !1);
        let rF, GF;
        FF.isRenderTarget ? (rF = FF.readPixels(3, uF, void 0, !1), GF = FF.readPixels(2, uF, void 0, !1)) : (rF = FF.readPixels(2, uF, void 0, !1), GF = FF.readPixels(3, uF, void 0, !1));
        const kF = FF.readPixels(4, uF, void 0, !1),
          QF = FF.readPixels(5, uF, void 0, !1),
          YF = FF.gammaSpace,
          zF = KF > 0 && KF < cF && !AF;
        return new Promise((FF => {
          Promise.all([oF, bF, rF, GF, kF, QF]).then((IF => {
            let [sF, AF, uF, bF, oF, rF] = IF, GF = iF;
            if (zF) {
              const FF = 4;
              sF = this._DownsampleFace(sF, cF, KF, FF), AF = this._DownsampleFace(AF, cF, KF, FF), uF = this._DownsampleFace(uF, cF, KF, FF), bF = this._DownsampleFace(bF, cF, KF, FF), oF = this._DownsampleFace(oF, cF, KF, FF), rF = this._DownsampleFace(rF, cF, KF, FF), GF = KF
            }
            const kF = {
              size: GF,
              right: AF,
              left: sF,
              up: uF,
              down: bF,
              front: oF,
              back: rF,
              format: 5,
              type: sF instanceof Float32Array ? 1 : 0,
              gammaSpace: YF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(kF))
          }))
        }))
      }
      static _AreaElement(FF, cF) {
        return Math.atan2(FF * cF, Math.sqrt(FF * FF + cF * cF + 1))
      }
      static _DownsampleFace(FF, cF, IF, KF) {
        const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          AF = IF * IF * KF,
          uF = new Float32Array(AF),
          iF = cF / IF,
          bF = 1 / (iF * iF);
        for (let rF = 0; rF < IF; rF++) {
          const FF = Math.floor(rF * iF),
            AF = Math.floor((rF + 1) * iF);
          for (let oF = 0; oF < IF; oF++) {
            const GF = Math.floor(oF * iF),
              kF = Math.floor((oF + 1) * iF),
              QF = (rF * IF + oF) * KF;
            for (let IF = 0; IF < KF; IF++) {
              let iF = 0;
              for (let uF = FF; uF < AF; uF++)
                for (let FF = GF; FF < kF; FF++) iF += sF[(uF * cF + FF) * KF + IF];
              uF[QF + IF] = iF * bF
            }
          }
        }
        if (FF instanceof Float32Array) return uF;
        const oF = new(0, FF.constructor)(AF);
        for (let rF = 0; rF < AF; rF++) oF[rF] = uF[rF] + .5 | 0;
        return oF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = cF > 0 ? this._NearestPow2Floor(cF) : 0;
        if (IF > 0 && FF.size > IF) {
          const cF = 5 === FF.format ? 4 : 3,
            KF = ["right", "left", "up", "down", "front", "back"],
            sF = {};
          for (const AF of KF) sF[AF] = this._DownsampleFace(FF[AF], FF.size, IF, cF);
          FF = {
            ...FF,
            ...sF,
            size: IF
          }
        }
        const KF = new AF.c;
        let bF = 0;
        const oF = 2 / FF.size,
          rF = oF,
          GF = .5 * oF,
          kF = GF - 1;
        for (let AF = 0; AF < 6; AF++) {
          const cF = this._FileFaces[AF],
            IF = FF[cF.name];
          let QF = kF;
          const YF = 5 === FF.format ? 4 : 3;
          for (let AF = 0; AF < FF.size; AF++) {
            let zF = kF;
            for (let rF = 0; rF < FF.size; rF++) {
              const kF = cF.worldAxisForFileX.scale(zF).add(cF.worldAxisForFileY.scale(QF)).add(cF.worldAxisForNormal);
              kF.normalize();
              const BF = this._AreaElement(zF - GF, QF - GF) - this._AreaElement(zF - GF, QF + GF) - this._AreaElement(zF + GF, QF - GF) + this._AreaElement(zF + GF, QF + GF);
              let JF = IF[AF * FF.size * YF + rF * YF + 0],
                SF = IF[AF * FF.size * YF + rF * YF + 1],
                VF = IF[AF * FF.size * YF + rF * YF + 2];
              isNaN(JF) && (JF = 0), isNaN(SF) && (SF = 0), isNaN(VF) && (VF = 0), 0 === FF.type && (JF /= 255, SF /= 255, VF /= 255), FF.gammaSpace && (JF = Math.pow((0, sF.Clamp)(JF), uF.j), SF = Math.pow((0, sF.Clamp)(SF), uF.j), VF = Math.pow((0, sF.Clamp)(VF), uF.j));
              const tF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(JF, SF, VF);
                if (FF > tF) {
                  const cF = tF / FF;
                  JF *= cF, SF *= cF, VF *= cF
                }
              } else JF = (0, sF.Clamp)(JF, 0, tF), SF = (0, sF.Clamp)(SF, 0, tF), VF = (0, sF.Clamp)(VF, 0, tF);
              const RF = new iF.d(JF, SF, VF);
              KF.addLight(kF, RF, BF), bF += BF, zF += oF
            }
            QF += rF
          }
        }
        const QF = 6 * (4 * Math.PI) / 6 / bF;
        return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
      }
    }
    oF._FileFaces = [new bF("right", new KF.o(1, 0, 0), new KF.o(0, 0, -1), new KF.o(0, -1, 0)), new bF("left", new KF.o(-1, 0, 0), new KF.o(0, 0, 1), new KF.o(0, -1, 0)), new bF("up", new KF.o(0, 1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, 1)), new bF("down", new KF.o(0, -1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, -1)), new bF("front", new KF.o(0, 0, 1), new KF.o(1, 0, 0), new KF.o(0, -1, 0)), new bF("back", new KF.o(0, 0, -1), new KF.o(-1, 0, 0), new KF.o(0, -1, 0))], oF.MAX_HDRI_VALUE = 4096, oF.PRESERVE_CLAMPED_COLORS = !1
  },
  56463: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.h,
      g: () => KF.o
    });
    var KF = IF(43507);
    (0, KF.w)()
  },
  40896: (FF, cF, IF) => {
    function KF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const cF = 16 * Math.random() | 0;
        return ("x" === FF ? cF : 3 & cF | 8).toString(16)
      }))
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  56635: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(56626),
      sF = IF(56637);
    class AF {
      static ExpandRGBDTexture(FF) {
        const cF = FF._texture;
        if (!cF || !FF.isRGBD) return;
        const sF = cF.gY(),
          AF = sF.getCaps(),
          uF = cF.isReady;
        let iF = !1;
        AF.textureHalfFloatRender && AF.textureHalfFloatLinearFiltering ? (iF = !0, cF.type = 2) : AF.textureFloatRender && AF.textureFloatLinearFiltering && (iF = !0, cF.type = 1), iF && (cF.isReady = !1, cF._isRGBD = !1, cF.invertY = !1);
        const bF = async () => {
          const AF = sF.isWebGPU,
            uF = AF ? 1 : 0;
          cF.isReady = !1, AF ? await IF.e(694).then((() => IF(67180))) : await IF.e(676).then((() => IF(67186)));
          const iF = new KF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sF, !1, void 0, cF.type, void 0, null, !1, void 0, uF);
          iF.externalTextureSamplerBinding = !0;
          const bF = sF.createRenderTargetTexture(cF.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: cF.samplingMode,
            type: cF.type,
            format: 5
          });
          iF.onEffectCreatedObservable.addOnce((IF => {
            IF.executeWhenCompiled((() => {
              iF.onApply = FF => {
                FF._bindTexture("textureSampler", cF), FF.setFloat2("scale", 1, 1)
              }, FF.vN()?.postProcessManager.directRender([iF], bF, !0), sF.restoreDefaultFramebuffer(), sF._releaseTexture(cF), iF && iF.dispose(), bF._swapAndDie(cF), cF.isReady = !0
            }))
          }))
        };
        iF && (uF ? bF() : FF.onLoadObservable.addOnce(bF))
      }
      static async EncodeTextureToRGBD(FF, cF) {
        let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return cF.gY().isWebGPU ? await IF.e(695).then((() => IF(67203))) : await IF.e(677).then((() => IF(67200))), await (0, sF.c)("rgbdEncode", FF, cF, KF, 1, 5)
      }
    }
  },
  67016: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AsyncLoop: () => KF.e,
      RegisterTools: () => KF.i,
      Tools: () => KF.l,
      className: () => KF.n
    });
    var KF = IF(43558);
    (0, KF.i)()
  },
  56678: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    class KF {
      constructor(FF) {
        this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
          workerPromise: Promise.resolve(FF),
          idle: !0
        })))
      }
      dispose() {
        for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
          FF.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(FF) {
        this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
      }
      _executeOnIdleWorker(FF) {
        for (const cF of this._workerInfos)
          if (cF.idle) return this._execute(cF, FF), !0;
        return !1
      }
      _execute(FF, cF) {
        FF.idle = !1, FF.workerPromise.then((IF => {
          cF(IF, (() => {
            const cF = this._pendingActions.shift();
            cF ? this._execute(FF, cF) : FF.idle = !0
          }))
        }))
      }
    }
    class sF extends KF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF.DefaultOptions;
        super([]), this._maxWorkers = FF, this._createWorkerAsync = cF, this._options = IF
      }
      push(FF) {
        if (!this._executeOnIdleWorker(FF))
          if (this._workerInfos.length < this._maxWorkers) {
            const cF = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(cF), this._execute(cF, FF)
          } else this._pendingActions.push(FF)
      }
      _execute(FF, cF) {
        FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((IF, KF) => {
          cF(IF, (() => {
            KF(), FF.idle && (FF.timeoutId = setTimeout((() => {
              FF.workerPromise.then((FF => {
                FF.terminate()
              }));
              const cF = this._workerInfos.indexOf(FF); - 1 !== cF && this._workerInfos.splice(cF, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    sF.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  67046: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AbstractThreeMfSerializer: () => Ei,
      BVHExporter: () => Lu,
      ContentTypeFileName: () => zi,
      DefaultXmlSerializerFormatOptions: () => mu,
      DefaultXmlSerializerNumberOptions: () => hu,
      EXT_lights_area: () => Bs,
      EXT_mesh_gpu_instancing: () => lK,
      EXT_texture_avif: () => uu,
      EXT_texture_webp: () => Iu,
      GLTF2Export: () => dK,
      GLTFData: () => oF,
      GetXmlFieldMeta: () => yu,
      GetXmlName: () => lu,
      IsQualifiedName: () => Cu,
      KHR_draco_mesh_compression: () => gK,
      KHR_interactivity: () => os,
      KHR_lights_punctual: () => As,
      KHR_materials_anisotropy: () => Rs,
      KHR_materials_clearcoat: () => Ds,
      KHR_materials_coat: () => Ps,
      KHR_materials_diffuse_roughness: () => lA,
      KHR_materials_diffuse_transmission: () => Hs,
      KHR_materials_dispersion: () => ms,
      KHR_materials_emissive_strength: () => ws,
      KHR_materials_fuzz: () => kA,
      KHR_materials_ior: () => vs,
      KHR_materials_iridescence: () => KA,
      KHR_materials_openpbr: () => hA,
      KHR_materials_sheen: () => iA,
      KHR_materials_specular: () => BA,
      KHR_materials_transmission: () => tA,
      KHR_materials_unlit: () => eA,
      KHR_materials_volume: () => xA,
      KHR_materials_volume_scatter: () => TA,
      KHR_texture_basisu: () => WA,
      KHR_texture_transform: () => jA,
      Known3mfRelationshipTypes: () => Bi,
      KnownI3mfContentType: () => ri,
      Matrix3d: () => fi,
      MatrixFormatter: () => Mi,
      ModelFileName: () => Qi,
      NumberFormatter: () => ju,
      OBJExport: () => uF,
      Object3dDirName: () => ki,
      OpenXmlContentTypesNamespace: () => bi,
      OpenXmlRelationshipsNamespace: () => oi,
      RegisterEXT_lights_area: () => Vs,
      RegisterEXT_mesh_gpu_instancing: () => OK,
      RegisterEXT_texture_avif: () => bu,
      RegisterEXT_texture_webp: () => su,
      RegisterKHR_draco_mesh_compression: () => vK,
      RegisterKHR_interactivity: () => Gs,
      RegisterKHR_lights_punctual: () => is,
      RegisterKHR_materials_anisotropy: () => fs,
      RegisterKHR_materials_clearcoat: () => Cs,
      RegisterKHR_materials_coat: () => ds,
      RegisterKHR_materials_diffuse_roughness: () => OA,
      RegisterKHR_materials_diffuse_transmission: () => Us,
      RegisterKHR_materials_dispersion: () => Zs,
      RegisterKHR_materials_emissive_strength: () => gs,
      RegisterKHR_materials_fuzz: () => YA,
      RegisterKHR_materials_ior: () => cA,
      RegisterKHR_materials_iridescence: () => AA,
      RegisterKHR_materials_openpbr: () => nA,
      RegisterKHR_materials_sheen: () => oA,
      RegisterKHR_materials_specular: () => SA,
      RegisterKHR_materials_transmission: () => pA,
      RegisterKHR_materials_unlit: () => LA,
      RegisterKHR_materials_volume: () => qA,
      RegisterKHR_materials_volume_scatter: () => XA,
      RegisterKHR_texture_basisu: () => Fu,
      RegisterKHR_texture_transform: () => wA,
      RelationshipDirName: () => Gi,
      RelationshipFileName: () => Yi,
      ResolveFormatOptions: () => Zu,
      ResolveNumberOptions: () => nu,
      STLExport: () => ou,
      ST_ObjectType: () => ii,
      ST_Unit: () => ui,
      StringXmlWriter: () => Ii,
      ThreeDimModelNamespace: () => si,
      ThreeMf: () => gi,
      ThreeMfBase: () => Hi,
      ThreeMfBaseMaterials: () => li,
      ThreeMfBuild: () => Oi,
      ThreeMfComponent: () => yi,
      ThreeMfComponents: () => Xi,
      ThreeMfComponentsBuilder: () => ni,
      ThreeMfContentType: () => Si,
      ThreeMfContentTypes: () => Ji,
      ThreeMfDocument: () => Ri,
      ThreeMfDocumentBuilder: () => wi,
      ThreeMfItem: () => Ui,
      ThreeMfMaterialBuilder: () => ji,
      ThreeMfMesh: () => ai,
      ThreeMfMeshBuilder: () => Zi,
      ThreeMfMeta: () => Di,
      ThreeMfMetadataGroup: () => Li,
      ThreeMfModel: () => ei,
      ThreeMfModelBuilder: () => Ni,
      ThreeMfObject: () => xi,
      ThreeMfObjectBuilder: () => mi,
      ThreeMfRelationship: () => ti,
      ThreeMfRelationships: () => Vi,
      ThreeMfResources: () => Ci,
      ThreeMfSerializer: () => Fb,
      ThreeMfSerializerGlobalConfiguration: () => Wi,
      ThreeMfTriangle: () => di,
      ThreeMfTriangles: () => Ti,
      ThreeMfVertex: () => Pi,
      ThreeMfVertices: () => qi,
      ToQualifiedString: () => Uu,
      TokenType: () => Fi,
      TriangleSetsNamespace: () => Ai,
      USDZExportAsync: () => eu,
      Utf8XmlWriterToBytes: () => Ki,
      XmlAttr: () => du,
      XmlBuilder: () => ci,
      XmlElem: () => Xu,
      XmlIgnore: () => Tu,
      XmlName: () => Pu,
      XmlNameToParts: () => Ou,
      XmlSerializer: () => Wu,
      _ConvertToGLTFPBRMetallicRoughness: () => eI,
      _SolveMetallic: () => MI,
      __IGLTFExporterExtension: () => iF
    });
    var KF = IF(40068),
      sF = IF(67016),
      AF = IF(43757);
    class uF {
      static OBJ(FF, cF, IF, uF) {
        const iF = [];
        let bF = 1,
          oF = 1;
        cF && (IF || (IF = "mat"), iF.push("mtllib " + IF + ".mtl"));
        for (let rF = 0; rF < FF.length; rF++) {
          const IF = FF[rF],
            GF = IF.name || `mesh${rF}}`;
          iF.push(`o ${GF}`);
          let kF = null;
          if (uF) {
            const FF = IF.computeWorldMatrix(!0);
            kF = new KF.Matrix, FF.invertToRef(kF), IF.bakeTransformIntoVertices(FF)
          }
          if (cF) {
            const FF = IF.material;
            FF && iF.push("usemtl " + FF.id)
          }
          const QF = IF.geometry;
          if (!QF) {
            sF.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const YF = QF.getVerticesData("position"),
            zF = QF.getVerticesData("normal"),
            BF = QF.getVerticesData("uv"),
            JF = QF.MuF();
          let SF = 0,
            VF = 0;
          if (!YF || !JF) {
            sF.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const tF = FF[0].vN().useRightHandedSystem ? 1 : -1;
          for (let FF = 0; FF < YF.length; FF += 3) iF.push("v " + YF[FF] * tF + " " + YF[FF + 1] + " " + YF[FF + 2]), SF++;
          if (null != zF)
            for (let FF = 0; FF < zF.length; FF += 3) iF.push("vn " + zF[FF] * tF + " " + zF[FF + 1] + " " + zF[FF + 2]);
          if (null != BF)
            for (let FF = 0; FF < BF.length; FF += 2) iF.push("vt " + BF[FF] + " " + BF[FF + 1]), VF++;
          const RF = ["", "", ""],
            pF = (IF.material || IF.vN().defaultMaterial)._getEffectiveOrientation(IF),
            [fF, MF] = pF === AF.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let FF = 0; FF < JF.length; FF += 3) {
            const cF = [String(JF[FF] + bF), String(JF[FF + fF] + bF), String(JF[FF + MF] + bF)],
              IF = [String(JF[FF] + oF), String(JF[FF + fF] + oF), String(JF[FF + MF] + oF)],
              KF = cF,
              sF = null != BF ? IF : RF,
              AF = null != zF ? cF : RF;
            iF.push("f " + KF[0] + "/" + sF[0] + "/" + AF[0] + " " + KF[1] + "/" + sF[1] + "/" + AF[1] + " " + KF[2] + "/" + sF[2] + "/" + AF[2])
          }
          uF && kF && IF.bakeTransformIntoVertices(kF), bF += SF, oF += VF
        }
        return iF.join("\n")
      }
      static MTL(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const IF = [],
          KF = FF.material;
        IF.push("newmtl " + cF), IF.push("  Ns " + KF.specularPower.toFixed(4)), IF.push("  Ni 1.5000"), IF.push("  d " + KF.alpha.toFixed(4)), IF.push("  Tr 0.0000"), IF.push("  Tf 1.0000 1.0000 1.0000"), IF.push("  illum 2"), IF.push("  Ka " + KF.ambientColor.r.toFixed(4) + " " + KF.ambientColor.g.toFixed(4) + " " + KF.ambientColor.b.toFixed(4)), IF.push("  Kd " + KF.diffuseColor.r.toFixed(4) + " " + KF.diffuseColor.g.toFixed(4) + " " + KF.diffuseColor.b.toFixed(4)), IF.push("  Ks " + KF.specularColor.r.toFixed(4) + " " + KF.specularColor.g.toFixed(4) + " " + KF.specularColor.b.toFixed(4)), IF.push("  Ke " + KF.emissiveColor.r.toFixed(4) + " " + KF.emissiveColor.g.toFixed(4) + " " + KF.emissiveColor.b.toFixed(4));
        KF.ambientTexture && IF.push("  map_Ka " + KF.ambientTexture.name), KF.diffuseTexture && IF.push("  map_Kd " + KF.diffuseTexture.name), KF.specularTexture && IF.push("  map_Ks " + KF.specularTexture.name), KF.bumpTexture && IF.push("  map_bump -imfchan z " + KF.bumpTexture.name), KF.opacityTexture && IF.push("  map_d " + KF.opacityTexture.name);
        return IF.join("\n")
      }
    }
    var iF = 0,
      bF = IF(56463);
    class oF {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const FF in this.files) {
          const cF = this.files[FF],
            IF = new Blob([cF], {
              type: (0, bF.e)(FF)
            });
          sF.Tools.Download(IF, FF)
        }
      }
    }
    var rF = IF(44528),
      GF = IF(44479),
      kF = IF(56454),
      QF = IF(44488),
      YF = IF(43286),
      zF = IF(40093),
      BF = IF(40175),
      JF = IF(40104);
    const SF = JF.HighestCommonFactor,
      VF = {
        ...JF,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: SF
      };
    var tF = IF(56637),
      RF = IF(44508),
      pF = IF(56427),
      fF = IF(56429),
      MF = IF(56655);
    (0, MF.RegisterDumpTools)();
    var eF = IF(43459),
      DF = IF(43467),
      LF = IF(41720),
      CF = IF(43571),
      xF = IF(43929),
      aF = IF(56635);
    let qF = 0;
    const PF = (FF, cF, IF, KF) => {
        if (!FF[IF]) {
          const sF = FF.useDelayedTextureLoading;
          FF.useDelayedTextureLoading = !1;
          const AF = FF._blockEntityCollection;
          FF._blockEntityCollection = !1;
          const uF = xF.e.CreateFromBase64String(cF, KF + qF++, FF, !0, !1, xF.e.BILINEAR_SAMPLINGMODE);
          FF._blockEntityCollection = AF;
          const iF = FF.gY().getLoadedTexturesCache(),
            bF = iF.indexOf(uF.getInternalTexture()); - 1 !== bF && iF.splice(bF, 1), uF.isRGBD = !0, uF.wrapU = xF.e.CLAMP_ADDRESSMODE, uF.wrapV = xF.e.CLAMP_ADDRESSMODE, FF[IF] = uF, FF.useDelayedTextureLoading = sF, aF.b.ExpandRGBDTexture(uF);
          const oF = FF.gY().EY.add((() => {
            uF.isRGBD = !0;
            const cF = FF.onBeforeRenderObservable.add((() => {
              uF.isReady() && (FF.onBeforeRenderObservable.remove(cF), aF.b.ExpandRGBDTexture(uF))
            }))
          }));
          FF.Iw.add((() => {
            FF.gY().EY.remove(oF)
          }))
        }
        return FF[IF]
      },
      TF = FF => PF(FF, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      dF = FF => PF(FF, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      XF = FF => PF(FF, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var yF = IF(43549),
      lF = IF(40071),
      HF = IF(43592),
      OF = IF(43749),
      UF = IF(43824);
    class hF extends OF.b {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let mF = (() => {
      var FF, cF, IF, KF, sF, AF, uF, iF, bF, oF;
      let rF, GF, kF, QF, YF, zF, BF, JF, SF, VF = UF.b,
        tF = [],
        RF = [],
        pF = [],
        fF = [],
        MF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [];
      return FF = class extends VF {
        get useEnergyConservation() {
          return (0, eF.b)(this, cF, "f")
        }
        set useEnergyConservation(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, eF.b)(this, IF, "f")
        }
        set useSmithVisibilityHeightCorrelated(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get useSphericalHarmonics() {
          return (0, eF.b)(this, KF, "f")
        }
        set useSphericalHarmonics(FF) {
          (0, eF.e)(this, KF, FF, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, eF.b)(this, sF, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(FF) {
          (0, eF.e)(this, sF, FF, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, eF.b)(this, AF, "f")
        }
        set mixIblRadianceWithIrradiance(FF) {
          (0, eF.e)(this, AF, FF, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, eF.b)(this, uF, "f")
        }
        set useLegacySpecularEnergyConservation(FF) {
          (0, eF.e)(this, uF, FF, "f")
        }
        get baseDiffuseModel() {
          return (0, eF.b)(this, iF, "f")
        }
        set baseDiffuseModel(FF) {
          (0, eF.e)(this, iF, FF, "f")
        }
        get dielectricSpecularModel() {
          return (0, eF.b)(this, bF, "f")
        }
        set dielectricSpecularModel(FF) {
          (0, eF.e)(this, bF, FF, "f")
        }
        get conductorSpecularModel() {
          return (0, eF.b)(this, oF, "f")
        }
        set conductorSpecularModel(FF) {
          (0, eF.e)(this, oF, FF, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(rF) {
          let GF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(rF, "PBRBRDF", 90, new hF, GF), this._useEnergyConservation = FF.DEFAULT_USE_ENERGY_CONSERVATION, cF.set(this, (0, eF.h)(this, tF, FF.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, eF.h)(this, RF), FF.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), IF.set(this, (0, eF.h)(this, pF, FF.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, eF.h)(this, fF), FF.DEFAULT_USE_SPHERICAL_HARMONICS), KF.set(this, (0, eF.h)(this, MF, FF.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, eF.h)(this, LF), FF.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), sF.set(this, (0, eF.h)(this, CF, FF.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, eF.h)(this, xF), FF.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), AF.set(this, (0, eF.h)(this, aF, FF.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, eF.h)(this, qF), FF.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), uF.set(this, (0, eF.h)(this, PF, FF.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, eF.h)(this, TF), FF.DEFAULT_DIFFUSE_MODEL), iF.set(this, (0, eF.h)(this, dF, FF.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, eF.h)(this, XF), FF.DEFAULT_DIELECTRIC_SPECULAR_MODEL), bF.set(this, (0, eF.h)(this, yF, FF.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, eF.h)(this, lF), FF.DEFAULT_CONDUCTOR_SPECULAR_MODEL), oF.set(this, (0, eF.h)(this, HF, FF.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, eF.h)(this, OF), this._internalMarkAllSubMeshesAsMiscDirty = rF._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(FF) {
          FF.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, FF.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, FF.SPHERICAL_HARMONICS = this._useSphericalHarmonics, FF.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, FF.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, FF.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, FF.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, FF.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, FF.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, sF = new WeakMap, AF = new WeakMap, uF = new WeakMap, iF = new WeakMap, bF = new WeakMap, oF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(VF[Symbol.metadata] ?? null) : void 0;
        rF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], GF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], kF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], QF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], YF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], zF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], BF = [(0, DF.K)("baseDiffuseModel"), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], JF = [(0, DF.K)("dielectricSpecularModel"), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], SF = [(0, DF.K)("conductorSpecularModel"), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], (0, eF.f)(FF, null, rF, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: FF => "useEnergyConservation" in FF,
            get: FF => FF.useEnergyConservation,
            set: (FF, cF) => {
              FF.useEnergyConservation = cF
            }
          },
          metadata: cF
        }, tF, RF), (0, eF.f)(FF, null, GF, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSmithVisibilityHeightCorrelated" in FF,
            get: FF => FF.useSmithVisibilityHeightCorrelated,
            set: (FF, cF) => {
              FF.useSmithVisibilityHeightCorrelated = cF
            }
          },
          metadata: cF
        }, pF, fF), (0, eF.f)(FF, null, kF, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSphericalHarmonics" in FF,
            get: FF => FF.useSphericalHarmonics,
            set: (FF, cF) => {
              FF.useSphericalHarmonics = cF
            }
          },
          metadata: cF
        }, MF, LF), (0, eF.f)(FF, null, QF, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSpecularGlossinessInputEnergyConservation" in FF,
            get: FF => FF.useSpecularGlossinessInputEnergyConservation,
            set: (FF, cF) => {
              FF.useSpecularGlossinessInputEnergyConservation = cF
            }
          },
          metadata: cF
        }, CF, xF), (0, eF.f)(FF, null, YF, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: FF => "mixIblRadianceWithIrradiance" in FF,
            get: FF => FF.mixIblRadianceWithIrradiance,
            set: (FF, cF) => {
              FF.mixIblRadianceWithIrradiance = cF
            }
          },
          metadata: cF
        }, aF, qF), (0, eF.f)(FF, null, zF, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLegacySpecularEnergyConservation" in FF,
            get: FF => FF.useLegacySpecularEnergyConservation,
            set: (FF, cF) => {
              FF.useLegacySpecularEnergyConservation = cF
            }
          },
          metadata: cF
        }, PF, TF), (0, eF.f)(FF, null, BF, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseDiffuseModel" in FF,
            get: FF => FF.baseDiffuseModel,
            set: (FF, cF) => {
              FF.baseDiffuseModel = cF
            }
          },
          metadata: cF
        }, dF, XF), (0, eF.f)(FF, null, JF, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: FF => "dielectricSpecularModel" in FF,
            get: FF => FF.dielectricSpecularModel,
            set: (FF, cF) => {
              FF.dielectricSpecularModel = cF
            }
          },
          metadata: cF
        }, yF, lF), (0, eF.f)(FF, null, SF, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: FF => "conductorSpecularModel" in FF,
            get: FF => FF.conductorSpecularModel,
            set: (FF, cF) => {
              FF.conductorSpecularModel = cF
            }
          },
          metadata: cF
        }, HF, OF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF.DEFAULT_USE_ENERGY_CONSERVATION = !0, FF.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, FF.DEFAULT_USE_SPHERICAL_HARMONICS = !0, FF.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, FF.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, FF.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, FF.DEFAULT_DIFFUSE_MODEL = 0, FF.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, FF.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, FF
    })();
    var nF = IF(43734),
      ZF = IF(40184),
      jF = IF(43740),
      NF = IF(43573),
      wF = IF(43813),
      EF = IF(43809),
      gF = IF(43815),
      WF = IF(43798);
    class vF extends OF.b {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let Fc = (() => {
      var FF, cF, IF, KF, sF, AF, uF, iF, bF, oF;
      let rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF = UF.b,
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [],
        hF = [],
        mF = [],
        nF = [],
        jF = [],
        NF = [],
        wF = [],
        gF = [],
        Fc = [],
        cc = [],
        Ic = [],
        Kc = [],
        sc = [],
        Ac = [],
        uc = [],
        ic = [];
      return FF = class extends MF {
        get isEnabled() {
          return (0, eF.b)(this, cF, "f")
        }
        set isEnabled(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        get indexOfRefraction() {
          return (0, eF.b)(this, IF, "f")
        }
        set indexOfRefraction(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get texture() {
          return (0, eF.b)(this, KF, "f")
        }
        set texture(FF) {
          (0, eF.e)(this, KF, FF, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, eF.b)(this, sF, "f")
        }
        set useRoughnessFromMainTexture(FF) {
          (0, eF.e)(this, sF, FF, "f")
        }
        get textureRoughness() {
          return (0, eF.b)(this, AF, "f")
        }
        set textureRoughness(FF) {
          (0, eF.e)(this, AF, FF, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, eF.b)(this, uF, "f")
        }
        set remapF0OnInterfaceChange(FF) {
          (0, eF.e)(this, uF, FF, "f")
        }
        get bumpTexture() {
          return (0, eF.b)(this, iF, "f")
        }
        set bumpTexture(FF) {
          (0, eF.e)(this, iF, FF, "f")
        }
        get isTintEnabled() {
          return (0, eF.b)(this, bF, "f")
        }
        set isTintEnabled(FF) {
          (0, eF.e)(this, bF, FF, "f")
        }
        get tintTexture() {
          return (0, eF.b)(this, oF, "f")
        }
        set tintTexture(FF) {
          (0, eF.e)(this, oF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(rF) {
          let GF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(rF, "PBRClearCoat", 100, new vF, GF), this._isEnabled = !1, cF.set(this, (0, eF.h)(this, LF, !1)), this.intensity = ((0, eF.h)(this, CF), (0, eF.h)(this, xF, 1)), this.roughness = ((0, eF.h)(this, aF), (0, eF.h)(this, qF, 0)), this._indexOfRefraction = ((0, eF.h)(this, PF), FF._DefaultIndexOfRefraction), IF.set(this, (0, eF.h)(this, TF, FF._DefaultIndexOfRefraction)), this._texture = ((0, eF.h)(this, dF), null), KF.set(this, (0, eF.h)(this, XF, null)), this._useRoughnessFromMainTexture = ((0, eF.h)(this, yF), !0), sF.set(this, (0, eF.h)(this, lF, !0)), this._textureRoughness = ((0, eF.h)(this, HF), null), AF.set(this, (0, eF.h)(this, OF, null)), this._remapF0OnInterfaceChange = ((0, eF.h)(this, hF), !0), uF.set(this, (0, eF.h)(this, mF, !0)), this._bumpTexture = ((0, eF.h)(this, nF), null), iF.set(this, (0, eF.h)(this, jF, null)), this._isTintEnabled = ((0, eF.h)(this, NF), !1), bF.set(this, (0, eF.h)(this, wF, !1)), this.tintColor = ((0, eF.h)(this, gF), (0, eF.h)(this, Fc, ZF.d.White())), this.tintColorAtDistance = ((0, eF.h)(this, cc), (0, eF.h)(this, Ic, 1)), this.tintThickness = ((0, eF.h)(this, Kc), (0, eF.h)(this, sc, 1)), this._tintTexture = ((0, eF.h)(this, Ac), null), oF.set(this, (0, eF.h)(this, uc, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, eF.h)(this, ic), this._internalMarkAllSubMeshesAsTexturesDirty = rF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, cF, IF) {
          if (!this._isEnabled) return !0;
          const KF = this._material._disableBumpMap;
          if (FF._areTexturesDirty && cF.texturesEnabled) {
            if (this._texture && EF.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && EF.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (IF.getCaps().standardDerivatives && this._bumpTexture && EF.e.ClearCoatBumpTextureEnabled && !KF && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && EF.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(cF, IF) {
          this._isEnabled ? (cF.CLEARCOAT = !0, cF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, cF.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, cF._areTexturesDirty && IF.texturesEnabled && (this._texture && EF.e.ClearCoatTextureEnabled ? (0, WF.ib)(this._texture, cF, "CLEARCOAT_TEXTURE") : cF.CLEARCOAT_TEXTURE = !1, this._textureRoughness && EF.e.ClearCoatTextureEnabled ? (0, WF.ib)(this._textureRoughness, cF, "CLEARCOAT_TEXTURE_ROUGHNESS") : cF.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && EF.e.ClearCoatBumpTextureEnabled ? (0, WF.ib)(this._bumpTexture, cF, "CLEARCOAT_BUMP") : cF.CLEARCOAT_BUMP = !1, cF.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === FF._DefaultIndexOfRefraction, this._isTintEnabled ? (cF.CLEARCOAT_TINT = !0, this._tintTexture && EF.e.ClearCoatTintTextureEnabled ? ((0, WF.ib)(this._tintTexture, cF, "CLEARCOAT_TINT_TEXTURE"), cF.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : cF.CLEARCOAT_TINT_TEXTURE = !1) : (cF.CLEARCOAT_TINT = !1, cF.CLEARCOAT_TINT_TEXTURE = !1))) : (cF.CLEARCOAT = !1, cF.CLEARCOAT_TEXTURE = !1, cF.CLEARCOAT_TEXTURE_ROUGHNESS = !1, cF.CLEARCOAT_BUMP = !1, cF.CLEARCOAT_TINT = !1, cF.CLEARCOAT_TINT_TEXTURE = !1, cF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, cF.CLEARCOAT_DEFAULTIOR = !1, cF.CLEARCOAT_TEXTUREDIRECTUV = 0, cF.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, cF.CLEARCOAT_BUMPDIRECTUV = 0, cF.CLEARCOAT_REMAP_F0 = !1, cF.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, cF.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(FF, cF, IF, KF) {
          if (!this._isEnabled) return;
          const sF = KF.materialDefines,
            AF = this._material.isFrozen,
            uF = this._material._disableBumpMap,
            iF = this._material._invertNormalMapX,
            bF = this._material._invertNormalMapY;
          if (!FF.useUbo || !AF || !FF.isSync) {
            (this._texture || this._textureRoughness) && EF.e.ClearCoatTextureEnabled && (FF.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, WF.E)(this._texture, FF, "clearCoat"), this._textureRoughness && !sF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, WF.E)(this._textureRoughness, FF, "clearCoatRoughness")), this._bumpTexture && IF.getCaps().standardDerivatives && EF.e.ClearCoatTextureEnabled && !uF && (FF.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, WF.E)(this._bumpTexture, FF, "clearCoatBump"), cF._mirroredCameraPosition ? FF.updateFloat2("vClearCoatTangentSpaceParams", iF ? 1 : -1, bF ? 1 : -1) : FF.updateFloat2("vClearCoatTangentSpaceParams", iF ? -1 : 1, bF ? -1 : 1)), this._tintTexture && EF.e.ClearCoatTintTextureEnabled && (FF.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, WF.E)(this._tintTexture, FF, "clearCoatTint")), FF.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const KF = 1 - this._indexOfRefraction,
              AF = 1 + this._indexOfRefraction,
              oF = Math.pow(-KF / AF, 2),
              rF = 1 / this._indexOfRefraction;
            FF.updateFloat4("vClearCoatRefractionParams", oF, rF, KF, AF), this._isTintEnabled && (FF.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), FF.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          cF.texturesEnabled && (this._texture && EF.e.ClearCoatTextureEnabled && FF.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !sF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && EF.e.ClearCoatTextureEnabled && FF.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && IF.getCaps().standardDerivatives && EF.e.ClearCoatBumpTextureEnabled && !uF && FF.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && EF.e.ClearCoatTintTextureEnabled && FF.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(FF) {
          return this._texture === FF || (this._textureRoughness === FF || (this._bumpTexture === FF || this._tintTexture === FF))
        }
        getActiveTextures(FF) {
          this._texture && FF.push(this._texture), this._textureRoughness && FF.push(this._textureRoughness), this._bumpTexture && FF.push(this._bumpTexture), this._tintTexture && FF.push(this._tintTexture)
        }
        getAnimatables(FF) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && FF.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && FF.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && FF.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && FF.push(this._tintTexture)
        }
        dispose(FF) {
          FF && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(FF, cF, IF) {
          return FF.CLEARCOAT_BUMP && cF.addFallback(IF++, "CLEARCOAT_BUMP"), FF.CLEARCOAT_TINT && cF.addFallback(IF++, "CLEARCOAT_TINT"), FF.CLEARCOAT && cF.addFallback(IF++, "CLEARCOAT"), IF
        }
        getSamplers(FF) {
          FF.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, sF = new WeakMap, AF = new WeakMap, uF = new WeakMap, iF = new WeakMap, bF = new WeakMap, oF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(MF[Symbol.metadata] ?? null) : void 0;
        rF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], GF = [(0, DF.K)()], kF = [(0, DF.K)()], QF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], YF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], zF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], BF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], JF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], SF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], VF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], tF = [(0, DF.k)()], RF = [(0, DF.K)()], pF = [(0, DF.K)()], fF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], (0, eF.f)(FF, null, rF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, cF) => {
              FF.isEnabled = cF
            }
          },
          metadata: cF
        }, LF, CF), (0, eF.f)(FF, null, QF, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "indexOfRefraction" in FF,
            get: FF => FF.indexOfRefraction,
            set: (FF, cF) => {
              FF.indexOfRefraction = cF
            }
          },
          metadata: cF
        }, TF, dF), (0, eF.f)(FF, null, YF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, cF) => {
              FF.texture = cF
            }
          },
          metadata: cF
        }, XF, yF), (0, eF.f)(FF, null, zF, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMainTexture" in FF,
            get: FF => FF.useRoughnessFromMainTexture,
            set: (FF, cF) => {
              FF.useRoughnessFromMainTexture = cF
            }
          },
          metadata: cF
        }, lF, HF), (0, eF.f)(FF, null, BF, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "textureRoughness" in FF,
            get: FF => FF.textureRoughness,
            set: (FF, cF) => {
              FF.textureRoughness = cF
            }
          },
          metadata: cF
        }, OF, hF), (0, eF.f)(FF, null, JF, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: FF => "remapF0OnInterfaceChange" in FF,
            get: FF => FF.remapF0OnInterfaceChange,
            set: (FF, cF) => {
              FF.remapF0OnInterfaceChange = cF
            }
          },
          metadata: cF
        }, mF, nF), (0, eF.f)(FF, null, SF, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "bumpTexture" in FF,
            get: FF => FF.bumpTexture,
            set: (FF, cF) => {
              FF.bumpTexture = cF
            }
          },
          metadata: cF
        }, jF, NF), (0, eF.f)(FF, null, VF, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isTintEnabled" in FF,
            get: FF => FF.isTintEnabled,
            set: (FF, cF) => {
              FF.isTintEnabled = cF
            }
          },
          metadata: cF
        }, wF, gF), (0, eF.f)(FF, null, fF, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintTexture" in FF,
            get: FF => FF.tintTexture,
            set: (FF, cF) => {
              FF.tintTexture = cF
            }
          },
          metadata: cF
        }, uc, ic), (0, eF.f)(null, null, GF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, cF) => {
              FF.intensity = cF
            }
          },
          metadata: cF
        }, xF, aF), (0, eF.f)(null, null, kF, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughness" in FF,
            get: FF => FF.roughness,
            set: (FF, cF) => {
              FF.roughness = cF
            }
          },
          metadata: cF
        }, qF, PF), (0, eF.f)(null, null, tF, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColor" in FF,
            get: FF => FF.tintColor,
            set: (FF, cF) => {
              FF.tintColor = cF
            }
          },
          metadata: cF
        }, Fc, cc), (0, eF.f)(null, null, RF, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColorAtDistance" in FF,
            get: FF => FF.tintColorAtDistance,
            set: (FF, cF) => {
              FF.tintColorAtDistance = cF
            }
          },
          metadata: cF
        }, Ic, Kc), (0, eF.f)(null, null, pF, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintThickness" in FF,
            get: FF => FF.tintThickness,
            set: (FF, cF) => {
              FF.tintThickness = cF
            }
          },
          metadata: cF
        }, sc, Ac), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF._DefaultIndexOfRefraction = 1.5, FF
    })();
    class cc extends OF.b {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let Ic = (() => {
      var FF, cF, IF, KF;
      let sF, AF, uF, iF, bF, oF, rF, GF = UF.b,
        kF = [],
        QF = [],
        YF = [],
        zF = [],
        BF = [],
        JF = [],
        SF = [],
        VF = [],
        tF = [],
        RF = [],
        pF = [],
        fF = [],
        MF = [],
        LF = [];
      return FF = class extends GF {
        get isEnabled() {
          return (0, eF.b)(this, cF, "f")
        }
        set isEnabled(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        get texture() {
          return (0, eF.b)(this, IF, "f")
        }
        set texture(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get thicknessTexture() {
          return (0, eF.b)(this, KF, "f")
        }
        set thicknessTexture(FF) {
          (0, eF.e)(this, KF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(sF) {
          let AF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(sF, "PBRIridescence", 110, new cc, AF), this._isEnabled = !1, cF.set(this, (0, eF.h)(this, kF, !1)), this.intensity = ((0, eF.h)(this, QF), (0, eF.h)(this, YF, 1)), this.minimumThickness = ((0, eF.h)(this, zF), (0, eF.h)(this, BF, FF._DefaultMinimumThickness)), this.maximumThickness = ((0, eF.h)(this, JF), (0, eF.h)(this, SF, FF._DefaultMaximumThickness)), this.indexOfRefraction = ((0, eF.h)(this, VF), (0, eF.h)(this, tF, FF._DefaultIndexOfRefraction)), this._texture = ((0, eF.h)(this, RF), null), IF.set(this, (0, eF.h)(this, pF, null)), this._thicknessTexture = ((0, eF.h)(this, fF), null), KF.set(this, (0, eF.h)(this, MF, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, eF.h)(this, LF), this._internalMarkAllSubMeshesAsTexturesDirty = sF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, cF) {
          if (!this._isEnabled) return !0;
          if (FF._areTexturesDirty && cF.texturesEnabled) {
            if (this._texture && EF.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && EF.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(FF, cF) {
          this._isEnabled ? (FF.IRIDESCENCE = !0, FF._areTexturesDirty && cF.texturesEnabled && (this._texture && EF.e.IridescenceTextureEnabled ? (0, WF.ib)(this._texture, FF, "IRIDESCENCE_TEXTURE") : FF.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && EF.e.IridescenceTextureEnabled ? (0, WF.ib)(this._thicknessTexture, FF, "IRIDESCENCE_THICKNESS_TEXTURE") : FF.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (FF.IRIDESCENCE = !1, FF.IRIDESCENCE_TEXTURE = !1, FF.IRIDESCENCE_THICKNESS_TEXTURE = !1, FF.IRIDESCENCE_TEXTUREDIRECTUV = 0, FF.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(FF, cF) {
          if (!this._isEnabled) return;
          const IF = this._material.isFrozen;
          FF.useUbo && IF && FF.isSync || ((this._texture || this._thicknessTexture) && EF.e.IridescenceTextureEnabled && (FF.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, WF.E)(this._texture, FF, "iridescence"), this._thicknessTexture && (0, WF.E)(this._thicknessTexture, FF, "iridescenceThickness")), FF.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), cF.texturesEnabled && (this._texture && EF.e.IridescenceTextureEnabled && FF.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && EF.e.IridescenceTextureEnabled && FF.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(FF) {
          return this._texture === FF || this._thicknessTexture === FF
        }
        getActiveTextures(FF) {
          this._texture && FF.push(this._texture), this._thicknessTexture && FF.push(this._thicknessTexture)
        }
        getAnimatables(FF) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && FF.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && FF.push(this._thicknessTexture)
        }
        dispose(FF) {
          FF && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(FF, cF, IF) {
          return FF.IRIDESCENCE && cF.addFallback(IF++, "IRIDESCENCE"), IF
        }
        getSamplers(FF) {
          FF.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(GF[Symbol.metadata] ?? null) : void 0;
        sF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], AF = [(0, DF.K)()], uF = [(0, DF.K)()], iF = [(0, DF.K)()], bF = [(0, DF.K)()], oF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], rF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], (0, eF.f)(FF, null, sF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, cF) => {
              FF.isEnabled = cF
            }
          },
          metadata: cF
        }, kF, QF), (0, eF.f)(FF, null, oF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, cF) => {
              FF.texture = cF
            }
          },
          metadata: cF
        }, pF, fF), (0, eF.f)(FF, null, rF, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "thicknessTexture" in FF,
            get: FF => FF.thicknessTexture,
            set: (FF, cF) => {
              FF.thicknessTexture = cF
            }
          },
          metadata: cF
        }, MF, LF), (0, eF.f)(null, null, AF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, cF) => {
              FF.intensity = cF
            }
          },
          metadata: cF
        }, YF, zF), (0, eF.f)(null, null, uF, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "minimumThickness" in FF,
            get: FF => FF.minimumThickness,
            set: (FF, cF) => {
              FF.minimumThickness = cF
            }
          },
          metadata: cF
        }, BF, JF), (0, eF.f)(null, null, iF, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "maximumThickness" in FF,
            get: FF => FF.maximumThickness,
            set: (FF, cF) => {
              FF.maximumThickness = cF
            }
          },
          metadata: cF
        }, SF, VF), (0, eF.f)(null, null, bF, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "indexOfRefraction" in FF,
            get: FF => FF.indexOfRefraction,
            set: (FF, cF) => {
              FF.indexOfRefraction = cF
            }
          },
          metadata: cF
        }, tF, RF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF._DefaultMinimumThickness = 100, FF._DefaultMaximumThickness = 400, FF._DefaultIndexOfRefraction = 1.3, FF
    })();
    class Kc extends OF.b {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let sc = (() => {
      var FF, cF, IF, KF;
      let sF, AF, uF, iF, bF, oF = UF.b,
        rF = [],
        GF = [],
        kF = [],
        QF = [],
        YF = [],
        zF = [],
        BF = [],
        JF = [],
        SF = [],
        VF = [];
      return FF = class extends oF {
        get isEnabled() {
          return (0, eF.b)(this, cF, "f")
        }
        set isEnabled(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        set angle(FF) {
          this.direction.x = Math.cos(FF), this.direction.y = Math.sin(FF)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, eF.b)(this, IF, "f")
        }
        set texture(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get legacy() {
          return (0, eF.b)(this, KF, "f")
        }
        set legacy(FF) {
          (0, eF.e)(this, KF, FF, "f")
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
        constructor(FF) {
          let sF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(FF, "PBRAnisotropic", 110, new Kc, sF), this._isEnabled = !1, cF.set(this, (0, eF.h)(this, rF, !1)), this.intensity = ((0, eF.h)(this, GF), (0, eF.h)(this, kF, 1)), this.direction = ((0, eF.h)(this, QF), (0, eF.h)(this, YF, new lF.n(1, 0))), this._texture = ((0, eF.h)(this, zF), null), IF.set(this, (0, eF.h)(this, BF, null)), this._legacy = ((0, eF.h)(this, JF), !1), KF.set(this, (0, eF.h)(this, SF, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, eF.h)(this, VF), this._internalMarkAllSubMeshesAsTexturesDirty = FF._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = FF._dirtyCallbacks[16]
        }
        isReadyForSubMesh(FF, cF) {
          return !this._isEnabled || !(FF._areTexturesDirty && cF.texturesEnabled && this._texture && EF.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(FF, cF, IF) {
          this._isEnabled ? (FF.ANISOTROPIC = this._isEnabled, this._isEnabled && !IF.isVerticesDataPresent(HF.o.TangentKind) && (FF._needUVs = !0, FF.MAINUV1 = !0), FF._areTexturesDirty && cF.texturesEnabled && (this._texture && EF.e.AnisotropicTextureEnabled ? (0, WF.ib)(this._texture, FF, "ANISOTROPIC_TEXTURE") : FF.ANISOTROPIC_TEXTURE = !1), FF._areMiscDirty && (FF.ANISOTROPIC_LEGACY = this._legacy)) : (FF.ANISOTROPIC = !1, FF.ANISOTROPIC_TEXTURE = !1, FF.ANISOTROPIC_TEXTUREDIRECTUV = 0, FF.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(FF, cF) {
          if (!this._isEnabled) return;
          const IF = this._material.isFrozen;
          FF.useUbo && IF && FF.isSync || (this._texture && EF.e.AnisotropicTextureEnabled && (FF.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, WF.E)(this._texture, FF, "anisotropy")), FF.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), cF.texturesEnabled && this._texture && EF.e.AnisotropicTextureEnabled && FF.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(FF) {
          return this._texture === FF
        }
        getActiveTextures(FF) {
          this._texture && FF.push(this._texture)
        }
        getAnimatables(FF) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && FF.push(this._texture)
        }
        dispose(FF) {
          FF && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(FF, cF, IF) {
          return FF.ANISOTROPIC && cF.addFallback(IF++, "ANISOTROPIC"), IF
        }
        getSamplers(FF) {
          FF.push("anisotropySampler")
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
        parse(FF, cF, IF) {
          super.parse(FF, cF, IF), void 0 === FF.legacy && (this.legacy = !0)
        }
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(oF[Symbol.metadata] ?? null) : void 0;
        sF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], AF = [(0, DF.K)()], uF = [(0, DF.E)()], iF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], bF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], (0, eF.f)(FF, null, sF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, cF) => {
              FF.isEnabled = cF
            }
          },
          metadata: cF
        }, rF, GF), (0, eF.f)(FF, null, iF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, cF) => {
              FF.texture = cF
            }
          },
          metadata: cF
        }, BF, JF), (0, eF.f)(FF, null, bF, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: FF => "legacy" in FF,
            get: FF => FF.legacy,
            set: (FF, cF) => {
              FF.legacy = cF
            }
          },
          metadata: cF
        }, SF, VF), (0, eF.f)(null, null, AF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, cF) => {
              FF.intensity = cF
            }
          },
          metadata: cF
        }, kF, QF), (0, eF.f)(null, null, uF, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: FF => "direction" in FF,
            get: FF => FF.direction,
            set: (FF, cF) => {
              FF.direction = cF
            }
          },
          metadata: cF
        }, YF, zF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF
    })();
    class Ac extends OF.b {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let uc = (() => {
      var FF, cF, IF, KF, sF, AF, uF, iF;
      let bF, oF, rF, GF, kF, QF, YF, zF, BF, JF = UF.b,
        SF = [],
        VF = [],
        tF = [],
        RF = [],
        pF = [],
        fF = [],
        MF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [];
      return FF = class extends JF {
        get isEnabled() {
          return (0, eF.b)(this, cF, "f")
        }
        set isEnabled(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, eF.b)(this, IF, "f")
        }
        set linkSheenWithAlbedo(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get texture() {
          return (0, eF.b)(this, KF, "f")
        }
        set texture(FF) {
          (0, eF.e)(this, KF, FF, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, eF.b)(this, sF, "f")
        }
        set useRoughnessFromMainTexture(FF) {
          (0, eF.e)(this, sF, FF, "f")
        }
        get roughness() {
          return (0, eF.b)(this, AF, "f")
        }
        set roughness(FF) {
          (0, eF.e)(this, AF, FF, "f")
        }
        get textureRoughness() {
          return (0, eF.b)(this, uF, "f")
        }
        set textureRoughness(FF) {
          (0, eF.e)(this, uF, FF, "f")
        }
        get albedoScaling() {
          return (0, eF.b)(this, iF, "f")
        }
        set albedoScaling(FF) {
          (0, eF.e)(this, iF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(FF) {
          let bF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(FF, "Sheen", 120, new Ac, bF), this._isEnabled = !1, cF.set(this, (0, eF.h)(this, SF, !1)), this._linkSheenWithAlbedo = ((0, eF.h)(this, VF), !1), IF.set(this, (0, eF.h)(this, tF, !1)), this.intensity = ((0, eF.h)(this, RF), (0, eF.h)(this, pF, 1)), this.color = ((0, eF.h)(this, fF), (0, eF.h)(this, MF, ZF.d.White())), this._texture = ((0, eF.h)(this, LF), null), KF.set(this, (0, eF.h)(this, CF, null)), this._useRoughnessFromMainTexture = ((0, eF.h)(this, xF), !0), sF.set(this, (0, eF.h)(this, aF, !0)), this._roughness = ((0, eF.h)(this, qF), null), AF.set(this, (0, eF.h)(this, PF, null)), this._textureRoughness = ((0, eF.h)(this, TF), null), uF.set(this, (0, eF.h)(this, dF, null)), this._albedoScaling = ((0, eF.h)(this, XF), !1), iF.set(this, (0, eF.h)(this, yF, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, eF.h)(this, lF), this._internalMarkAllSubMeshesAsTexturesDirty = FF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, cF) {
          if (!this._isEnabled) return !0;
          if (FF._areTexturesDirty && cF.texturesEnabled) {
            if (this._texture && EF.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && EF.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(FF, cF) {
          this._isEnabled ? (FF.SHEEN = !0, FF.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, FF.SHEEN_ROUGHNESS = null !== this._roughness, FF.SHEEN_ALBEDOSCALING = this._albedoScaling, FF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, FF._areTexturesDirty && cF.texturesEnabled && (this._texture && EF.e.SheenTextureEnabled ? ((0, WF.ib)(this._texture, FF, "SHEEN_TEXTURE"), FF.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : FF.SHEEN_TEXTURE = !1, this._textureRoughness && EF.e.SheenTextureEnabled ? (0, WF.ib)(this._textureRoughness, FF, "SHEEN_TEXTURE_ROUGHNESS") : FF.SHEEN_TEXTURE_ROUGHNESS = !1)) : (FF.SHEEN = !1, FF.SHEEN_TEXTURE = !1, FF.SHEEN_TEXTURE_ROUGHNESS = !1, FF.SHEEN_LINKWITHALBEDO = !1, FF.SHEEN_ROUGHNESS = !1, FF.SHEEN_ALBEDOSCALING = !1, FF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, FF.SHEEN_GAMMATEXTURE = !1, FF.SHEEN_TEXTUREDIRECTUV = 0, FF.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(FF, cF, IF, KF) {
          if (!this._isEnabled) return;
          const sF = KF.materialDefines,
            AF = this._material.isFrozen;
          FF.useUbo && AF && FF.isSync || ((this._texture || this._textureRoughness) && EF.e.SheenTextureEnabled && (FF.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, WF.E)(this._texture, FF, "sheen"), this._textureRoughness && !sF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, WF.E)(this._textureRoughness, FF, "sheenRoughness")), FF.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && FF.updateFloat("vSheenRoughness", this._roughness)), cF.texturesEnabled && (this._texture && EF.e.SheenTextureEnabled && FF.setTexture("sheenSampler", this._texture), this._textureRoughness && !sF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && EF.e.SheenTextureEnabled && FF.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(FF) {
          return this._texture === FF || this._textureRoughness === FF
        }
        getActiveTextures(FF) {
          this._texture && FF.push(this._texture), this._textureRoughness && FF.push(this._textureRoughness)
        }
        getAnimatables(FF) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && FF.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && FF.push(this._textureRoughness)
        }
        dispose(FF) {
          FF && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(FF, cF, IF) {
          return FF.SHEEN && cF.addFallback(IF++, "SHEEN"), IF
        }
        getSamplers(FF) {
          FF.push("sheenSampler", "sheenRoughnessSampler")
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
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, sF = new WeakMap, AF = new WeakMap, uF = new WeakMap, iF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(JF[Symbol.metadata] ?? null) : void 0;
        bF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], oF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], rF = [(0, DF.K)()], GF = [(0, DF.k)()], kF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], QF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], YF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], zF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], BF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], (0, eF.f)(FF, null, bF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, cF) => {
              FF.isEnabled = cF
            }
          },
          metadata: cF
        }, SF, VF), (0, eF.f)(FF, null, oF, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: FF => "linkSheenWithAlbedo" in FF,
            get: FF => FF.linkSheenWithAlbedo,
            set: (FF, cF) => {
              FF.linkSheenWithAlbedo = cF
            }
          },
          metadata: cF
        }, tF, RF), (0, eF.f)(FF, null, kF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, cF) => {
              FF.texture = cF
            }
          },
          metadata: cF
        }, CF, xF), (0, eF.f)(FF, null, QF, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMainTexture" in FF,
            get: FF => FF.useRoughnessFromMainTexture,
            set: (FF, cF) => {
              FF.useRoughnessFromMainTexture = cF
            }
          },
          metadata: cF
        }, aF, qF), (0, eF.f)(FF, null, YF, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughness" in FF,
            get: FF => FF.roughness,
            set: (FF, cF) => {
              FF.roughness = cF
            }
          },
          metadata: cF
        }, PF, TF), (0, eF.f)(FF, null, zF, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "textureRoughness" in FF,
            get: FF => FF.textureRoughness,
            set: (FF, cF) => {
              FF.textureRoughness = cF
            }
          },
          metadata: cF
        }, dF, XF), (0, eF.f)(FF, null, BF, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: FF => "albedoScaling" in FF,
            get: FF => FF.albedoScaling,
            set: (FF, cF) => {
              FF.albedoScaling = cF
            }
          },
          metadata: cF
        }, yF, lF), (0, eF.f)(null, null, rF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, cF) => {
              FF.intensity = cF
            }
          },
          metadata: cF
        }, pF, fF), (0, eF.f)(null, null, GF, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: FF => "color" in FF,
            get: FF => FF.color,
            set: (FF, cF) => {
              FF.color = cF
            }
          },
          metadata: cF
        }, MF, LF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF
    })();
    class ic extends OF.b {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let bc = (() => {
      var FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF;
      let JF, SF, VF, tF, RF, pF, fF, MF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, HF, OF, hF, mF, nF, jF, NF, wF, gF, vF, Fc, cc, Ic = UF.b,
        Kc = [],
        sc = [],
        Ac = [],
        uc = [],
        bc = [],
        oc = [],
        rc = [],
        Gc = [],
        kc = [],
        Qc = [],
        Yc = [],
        zc = [],
        Bc = [],
        Jc = [],
        Sc = [],
        Vc = [],
        tc = [],
        Rc = [],
        pc = [],
        fc = [],
        Mc = [],
        ec = [],
        Dc = [],
        Lc = [],
        Cc = [],
        xc = [],
        ac = [],
        qc = [],
        Pc = [],
        Tc = [],
        dc = [],
        Xc = [],
        yc = [],
        lc = [],
        Hc = [],
        Oc = [],
        Uc = [],
        hc = [],
        mc = [],
        nc = [],
        Zc = [],
        jc = [],
        Nc = [],
        wc = [],
        Ec = [],
        gc = [],
        Wc = [],
        vc = [],
        FI = [],
        cI = [],
        II = [],
        KI = [],
        sI = [],
        AI = [],
        uI = [],
        iI = [],
        bI = [],
        oI = [],
        rI = [],
        GI = [];
      return FF = class extends Ic {
        get isRefractionEnabled() {
          return (0, eF.b)(this, cF, "f")
        }
        set isRefractionEnabled(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        get isTranslucencyEnabled() {
          return (0, eF.b)(this, IF, "f")
        }
        set isTranslucencyEnabled(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get isDispersionEnabled() {
          return (0, eF.b)(this, KF, "f")
        }
        set isDispersionEnabled(FF) {
          (0, eF.e)(this, KF, FF, "f")
        }
        get isScatteringEnabled() {
          return (0, eF.b)(this, sF, "f")
        }
        set isScatteringEnabled(FF) {
          (0, eF.e)(this, sF, FF, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(FF) {
          this._scene.enableSubSurfaceForPrePass() && FF && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(FF))
        }
        get useAlbedoToTintRefraction() {
          return (0, eF.b)(this, AF, "f")
        }
        set useAlbedoToTintRefraction(FF) {
          (0, eF.e)(this, AF, FF, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, eF.b)(this, uF, "f")
        }
        set useAlbedoToTintTranslucency(FF) {
          (0, eF.e)(this, uF, FF, "f")
        }
        get thicknessTexture() {
          return (0, eF.b)(this, iF, "f")
        }
        set thicknessTexture(FF) {
          (0, eF.e)(this, iF, FF, "f")
        }
        get refractionTexture() {
          return (0, eF.b)(this, bF, "f")
        }
        set refractionTexture(FF) {
          (0, eF.e)(this, bF, FF, "f")
        }
        get indexOfRefraction() {
          return (0, eF.b)(this, oF, "f")
        }
        set indexOfRefraction(FF) {
          (0, eF.e)(this, oF, FF, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(FF) {
          const cF = FF >= 1 ? FF : -1;
          this._volumeIndexOfRefraction !== cF && (this._volumeIndexOfRefraction = cF, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, eF.b)(this, rF, "f")
        }
        set invertRefractionY(FF) {
          (0, eF.e)(this, rF, FF, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, eF.b)(this, GF, "f")
        }
        set linkRefractionWithTransparency(FF) {
          (0, eF.e)(this, GF, FF, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, eF.b)(this, kF, "f")
        }
        set useMaskFromThicknessTexture(FF) {
          (0, eF.e)(this, kF, FF, "f")
        }
        get refractionIntensityTexture() {
          return (0, eF.b)(this, QF, "f")
        }
        set refractionIntensityTexture(FF) {
          (0, eF.e)(this, QF, FF, "f")
        }
        get translucencyIntensityTexture() {
          return (0, eF.b)(this, YF, "f")
        }
        set translucencyIntensityTexture(FF) {
          (0, eF.e)(this, YF, FF, "f")
        }
        get translucencyColorTexture() {
          return (0, eF.b)(this, zF, "f")
        }
        set translucencyColorTexture(FF) {
          (0, eF.e)(this, zF, FF, "f")
        }
        get useGltfStyleTextures() {
          return (0, eF.b)(this, BF, "f")
        }
        set useGltfStyleTextures(FF) {
          (0, eF.e)(this, BF, FF, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(FF) {
          this.legacyTranslucency = FF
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
        constructor(JF) {
          let SF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(JF, "PBRSubSurface", 130, new ic, SF), this._isRefractionEnabled = !1, cF.set(this, (0, eF.h)(this, Kc, !1)), this._isTranslucencyEnabled = ((0, eF.h)(this, sc), !1), IF.set(this, (0, eF.h)(this, Ac, !1)), this._isDispersionEnabled = ((0, eF.h)(this, uc), !1), KF.set(this, (0, eF.h)(this, bc, !1)), this._isScatteringEnabled = ((0, eF.h)(this, oc), !1), sF.set(this, (0, eF.h)(this, rc, !1)), this._scatteringDiffusionProfileIndex = ((0, eF.h)(this, Gc), (0, eF.h)(this, kc, 0)), this.refractionIntensity = ((0, eF.h)(this, Qc), (0, eF.h)(this, Yc, 1)), this.translucencyIntensity = ((0, eF.h)(this, zc), (0, eF.h)(this, Bc, 1)), this._useAlbedoToTintRefraction = ((0, eF.h)(this, Jc), !1), AF.set(this, (0, eF.h)(this, Sc, !1)), this._useAlbedoToTintTranslucency = ((0, eF.h)(this, Vc), !1), uF.set(this, (0, eF.h)(this, tc, !1)), this._thicknessTexture = ((0, eF.h)(this, Rc), null), iF.set(this, (0, eF.h)(this, pc, null)), this._refractionTexture = ((0, eF.h)(this, fc), null), bF.set(this, (0, eF.h)(this, Mc, null)), this._indexOfRefraction = ((0, eF.h)(this, ec), 1.5), oF.set(this, (0, eF.h)(this, Dc, 1.5)), this._volumeIndexOfRefraction = ((0, eF.h)(this, Lc), (0, eF.h)(this, Cc, -1)), this._invertRefractionY = ((0, eF.h)(this, xc), !1), rF.set(this, (0, eF.h)(this, ac, !1)), this._linkRefractionWithTransparency = ((0, eF.h)(this, qc), !1), GF.set(this, (0, eF.h)(this, Pc, !1)), this.minimumThickness = ((0, eF.h)(this, Tc), (0, eF.h)(this, dc, 0)), this.maximumThickness = ((0, eF.h)(this, Xc), (0, eF.h)(this, yc, 1)), this.useThicknessAsDepth = ((0, eF.h)(this, lc), (0, eF.h)(this, Hc, !1)), this.tintColor = ((0, eF.h)(this, Oc), (0, eF.h)(this, Uc, ZF.d.White())), this.tintColorAtDistance = ((0, eF.h)(this, hc), (0, eF.h)(this, mc, 1)), this.dispersion = ((0, eF.h)(this, nc), (0, eF.h)(this, Zc, 0)), this.diffusionDistance = ((0, eF.h)(this, jc), (0, eF.h)(this, Nc, ZF.d.White())), this._useMaskFromThicknessTexture = ((0, eF.h)(this, wc), !1), kF.set(this, (0, eF.h)(this, Ec, !1)), this._refractionIntensityTexture = ((0, eF.h)(this, gc), null), QF.set(this, (0, eF.h)(this, Wc, null)), this._translucencyIntensityTexture = ((0, eF.h)(this, vc), null), YF.set(this, (0, eF.h)(this, FI, null)), this.translucencyColor = ((0, eF.h)(this, cI), (0, eF.h)(this, II, null)), this._translucencyColorTexture = ((0, eF.h)(this, KI), null), zF.set(this, (0, eF.h)(this, sI, null)), this._useGltfStyleTextures = ((0, eF.h)(this, AI), !0), BF.set(this, (0, eF.h)(this, uI, !0)), this.applyAlbedoAfterSubSurface = ((0, eF.h)(this, iI), (0, eF.h)(this, bI, FF.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, eF.h)(this, oI), (0, eF.h)(this, rI, FF.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, eF.h)(this, GI), this._scene = JF.vN(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = JF._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = JF._dirtyCallbacks[32]
        }
        isReadyForSubMesh(FF, cF) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (FF._areTexturesDirty && cF.texturesEnabled) {
            if (this._thicknessTexture && EF.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && EF.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && EF.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && EF.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const FF = this._getRefractionTexture(cF);
            if (FF && EF.e.RefractionTextureEnabled && !FF.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(FF, cF) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return FF.SUBSURFACE = !1, FF.SS_DISPERSION = !1, FF.SS_TRANSLUCENCY = !1, FF.SS_SCATTERING = !1, FF.SS_REFRACTION = !1, FF.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_THICKNESSANDMASK_TEXTURE = !1, FF.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, FF.SS_HAS_THICKNESS = !1, FF.SS_REFRACTIONINTENSITY_TEXTURE = !1, FF.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, FF.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, FF.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, FF.SS_REFRACTIONMAP_3D = !1, FF.SS_REFRACTIONMAP_OPPOSITEZ = !1, FF.SS_LODINREFRACTIONALPHA = !1, FF.SS_GAMMAREFRACTION = !1, FF.SS_RGBDREFRACTION = !1, FF.SS_LINEARSPECULARREFRACTION = !1, FF.SS_LINKREFRACTIONTOTRANSPARENCY = !1, FF.SS_ALBEDOFORREFRACTIONTINT = !1, FF.SS_ALBEDOFORTRANSLUCENCYTINT = !1, FF.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, FF.SS_USE_THICKNESS_AS_DEPTH = !1, FF.SS_USE_GLTF_TEXTURES = !1, FF.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, FF.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, FF.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(FF.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (FF._areTexturesDirty) {
            if (FF.SUBSURFACE = !0, FF.SS_DISPERSION = this._isDispersionEnabled, FF.SS_TRANSLUCENCY = this._isTranslucencyEnabled, FF.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, FF.SS_SCATTERING = this._isScatteringEnabled, FF.SS_THICKNESSANDMASK_TEXTURE = !1, FF.SS_REFRACTIONINTENSITY_TEXTURE = !1, FF.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, FF.SS_HAS_THICKNESS = !1, FF.SS_USE_GLTF_TEXTURES = !1, FF.SS_REFRACTION = !1, FF.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_REFRACTIONMAP_3D = !1, FF.SS_GAMMAREFRACTION = !1, FF.SS_RGBDREFRACTION = !1, FF.SS_LINEARSPECULARREFRACTION = !1, FF.SS_REFRACTIONMAP_OPPOSITEZ = !1, FF.SS_LODINREFRACTIONALPHA = !1, FF.SS_LINKREFRACTIONTOTRANSPARENCY = !1, FF.SS_ALBEDOFORREFRACTIONTINT = !1, FF.SS_ALBEDOFORTRANSLUCENCYTINT = !1, FF.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, FF.SS_USE_THICKNESS_AS_DEPTH = !1, FF.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, FF.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, FF._areTexturesDirty && cF.texturesEnabled && (this._thicknessTexture && EF.e.ThicknessTextureEnabled && (0, WF.ib)(this._thicknessTexture, FF, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && EF.e.RefractionIntensityTextureEnabled && (0, WF.ib)(this._refractionIntensityTexture, FF, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && EF.e.TranslucencyIntensityTextureEnabled && (0, WF.ib)(this._translucencyIntensityTexture, FF, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && EF.e.TranslucencyColorTextureEnabled && ((0, WF.ib)(this._translucencyColorTexture, FF, "SS_TRANSLUCENCYCOLOR_TEXTURE"), FF.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), FF.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, FF.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, FF.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, FF.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && cF.texturesEnabled) {
              const IF = this._getRefractionTexture(cF);
              IF && EF.e.RefractionTextureEnabled && (FF.SS_REFRACTION = !0, FF.SS_REFRACTIONMAP_3D = IF.isCube, FF.SS_GAMMAREFRACTION = IF.gammaSpace, FF.SS_RGBDREFRACTION = IF.isRGBD, FF.SS_LINEARSPECULARREFRACTION = IF.linearSpecularLOD, FF.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && IF.isCube ? !IF.invertZ : IF.invertZ, FF.SS_LODINREFRACTIONALPHA = IF.lodLevelInAlpha, FF.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, FF.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, FF.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = IF.isCube && IF.boundingBoxSize, FF.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (FF.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(FF, cF, IF, KF) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) FF.updateFloat2("vThicknessParam", 0, 0);
            else {
              KF.getRenderingMesh().getWorldMatrix().decompose(lF.l.vY[0]);
              const cF = Math.max(Math.abs(lF.l.vY[0].x), Math.abs(lF.l.vY[0].y), Math.abs(lF.l.vY[0].z));
              FF.updateFloat2("vThicknessParam", this.minimumThickness * cF, (this.maximumThickness - this.minimumThickness) * cF)
            }
        }
        bindForSubMesh(FF, cF, IF, KF) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const sF = KF.materialDefines,
            AF = this._material.isFrozen,
            uF = this._material.realTimeFiltering,
            iF = sF.LODBASEDMICROSFURACE,
            bF = this._getRefractionTexture(cF);
          if (!FF.useUbo || !AF || !FF.isSync) {
            if (this._thicknessTexture && EF.e.ThicknessTextureEnabled && (FF.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, WF.E)(this._thicknessTexture, FF, "thickness")), this._refractionIntensityTexture && EF.e.RefractionIntensityTextureEnabled && sF.SS_REFRACTIONINTENSITY_TEXTURE && (FF.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, WF.E)(this._refractionIntensityTexture, FF, "refractionIntensity")), this._translucencyColorTexture && EF.e.TranslucencyColorTextureEnabled && sF.SS_TRANSLUCENCYCOLOR_TEXTURE && (FF.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, WF.E)(this._translucencyColorTexture, FF, "translucencyColor")), this._translucencyIntensityTexture && EF.e.TranslucencyIntensityTextureEnabled && sF.SS_TRANSLUCENCYINTENSITY_TEXTURE && (FF.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, WF.E)(this._translucencyIntensityTexture, FF, "translucencyIntensity")), bF && EF.e.RefractionTextureEnabled) {
              FF.dIF("refractionMatrix", bF.getRefractionTextureMatrix());
              let cF = 1;
              bF.isCube || bF.depth && (cF = bF.depth);
              const IF = bF.getSize().width,
                KF = this.volumeIndexOfRefraction;
              if (FF.updateFloat4("vRefractionInfos", bF.level, 1 / KF, cF, this._invertRefractionY ? -1 : 1), FF.updateFloat4("vRefractionMicrosurfaceInfos", IF, bF.lodGenerationScale, bF.lodGenerationOffset, 1 / this.indexOfRefraction), uF && FF.updateFloat2("vRefractionFilteringInfo", IF, Math.log2(IF)), bF.boundingBoxSize) {
                const cF = bF;
                FF.updateVector3("vRefractionPosition", cF.boundingBoxPosition), FF.updateVector3("vRefractionSize", cF.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && FF.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), FF.updateColor3("vDiffusionDistance", this.diffusionDistance), FF.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), FF.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), FF.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), FF.updateFloat("dispersion", this.dispersion)
          }
          cF.texturesEnabled && (this._thicknessTexture && EF.e.ThicknessTextureEnabled && FF.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && EF.e.RefractionIntensityTextureEnabled && sF.SS_REFRACTIONINTENSITY_TEXTURE && FF.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && EF.e.TranslucencyIntensityTextureEnabled && sF.SS_TRANSLUCENCYINTENSITY_TEXTURE && FF.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && EF.e.TranslucencyColorTextureEnabled && sF.SS_TRANSLUCENCYCOLOR_TEXTURE && FF.setTexture("translucencyColorSampler", this._translucencyColorTexture), bF && EF.e.RefractionTextureEnabled && (iF ? FF.setTexture("refractionSampler", bF) : (FF.setTexture("refractionSampler", bF._lodTextureMid || bF), FF.setTexture("refractionSamplerLow", bF._lodTextureLow || bF), FF.setTexture("refractionSamplerHigh", bF._lodTextureHigh || bF))))
        }
        _getRefractionTexture(FF) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? FF.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(FF) {
          EF.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && FF.push(this._refractionTexture)
        }
        hasTexture(FF) {
          return this._thicknessTexture === FF || (this._refractionTexture === FF || (this._refractionIntensityTexture === FF || (this._translucencyIntensityTexture === FF || this._translucencyColorTexture === FF)))
        }
        hasRenderTargetTextures() {
          return !!(EF.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(FF) {
          this._thicknessTexture && FF.push(this._thicknessTexture), this._refractionTexture && FF.push(this._refractionTexture), this._refractionIntensityTexture && FF.push(this._refractionIntensityTexture), this._translucencyColorTexture && FF.push(this._translucencyColorTexture), this._translucencyIntensityTexture && FF.push(this._translucencyIntensityTexture)
        }
        getAnimatables(FF) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && FF.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && FF.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && FF.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && FF.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && FF.push(this._translucencyIntensityTexture)
        }
        dispose(FF) {
          FF && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(FF, cF, IF) {
          return FF.SS_SCATTERING && cF.addFallback(IF++, "SS_SCATTERING"), FF.SS_TRANSLUCENCY && cF.addFallback(IF++, "SS_TRANSLUCENCY"), IF
        }
        getSamplers(FF) {
          FF.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, sF = new WeakMap, AF = new WeakMap, uF = new WeakMap, iF = new WeakMap, bF = new WeakMap, oF = new WeakMap, rF = new WeakMap, GF = new WeakMap, kF = new WeakMap, QF = new WeakMap, YF = new WeakMap, zF = new WeakMap, BF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ic[Symbol.metadata] ?? null) : void 0;
        JF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], SF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], VF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], tF = [(0, DF.K)(), (0, DF.d)("_markScenePrePassDirty")], RF = [(0, DF.K)()], pF = [(0, DF.K)()], fF = [(0, DF.K)()], MF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], LF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], CF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], xF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], aF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], qF = [(0, DF.K)()], PF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], TF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], dF = [(0, DF.K)()], XF = [(0, DF.K)()], yF = [(0, DF.K)()], HF = [(0, DF.k)()], OF = [(0, DF.K)()], hF = [(0, DF.K)()], mF = [(0, DF.k)()], nF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], jF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], NF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], wF = [(0, DF.k)()], gF = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], vF = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Fc = [(0, DF.K)()], cc = [(0, DF.K)()], (0, eF.f)(FF, null, JF, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isRefractionEnabled" in FF,
            get: FF => FF.isRefractionEnabled,
            set: (FF, cF) => {
              FF.isRefractionEnabled = cF
            }
          },
          metadata: cF
        }, Kc, sc), (0, eF.f)(FF, null, SF, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isTranslucencyEnabled" in FF,
            get: FF => FF.isTranslucencyEnabled,
            set: (FF, cF) => {
              FF.isTranslucencyEnabled = cF
            }
          },
          metadata: cF
        }, Ac, uc), (0, eF.f)(FF, null, VF, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isDispersionEnabled" in FF,
            get: FF => FF.isDispersionEnabled,
            set: (FF, cF) => {
              FF.isDispersionEnabled = cF
            }
          },
          metadata: cF
        }, bc, oc), (0, eF.f)(FF, null, tF, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isScatteringEnabled" in FF,
            get: FF => FF.isScatteringEnabled,
            set: (FF, cF) => {
              FF.isScatteringEnabled = cF
            }
          },
          metadata: cF
        }, rc, Gc), (0, eF.f)(FF, null, MF, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlbedoToTintRefraction" in FF,
            get: FF => FF.useAlbedoToTintRefraction,
            set: (FF, cF) => {
              FF.useAlbedoToTintRefraction = cF
            }
          },
          metadata: cF
        }, Sc, Vc), (0, eF.f)(FF, null, LF, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlbedoToTintTranslucency" in FF,
            get: FF => FF.useAlbedoToTintTranslucency,
            set: (FF, cF) => {
              FF.useAlbedoToTintTranslucency = cF
            }
          },
          metadata: cF
        }, tc, Rc), (0, eF.f)(FF, null, CF, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "thicknessTexture" in FF,
            get: FF => FF.thicknessTexture,
            set: (FF, cF) => {
              FF.thicknessTexture = cF
            }
          },
          metadata: cF
        }, pc, fc), (0, eF.f)(FF, null, xF, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "refractionTexture" in FF,
            get: FF => FF.refractionTexture,
            set: (FF, cF) => {
              FF.refractionTexture = cF
            }
          },
          metadata: cF
        }, Mc, ec), (0, eF.f)(FF, null, aF, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "indexOfRefraction" in FF,
            get: FF => FF.indexOfRefraction,
            set: (FF, cF) => {
              FF.indexOfRefraction = cF
            }
          },
          metadata: cF
        }, Dc, Lc), (0, eF.f)(FF, null, PF, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertRefractionY" in FF,
            get: FF => FF.invertRefractionY,
            set: (FF, cF) => {
              FF.invertRefractionY = cF
            }
          },
          metadata: cF
        }, ac, qc), (0, eF.f)(FF, null, TF, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: FF => "linkRefractionWithTransparency" in FF,
            get: FF => FF.linkRefractionWithTransparency,
            set: (FF, cF) => {
              FF.linkRefractionWithTransparency = cF
            }
          },
          metadata: cF
        }, Pc, Tc), (0, eF.f)(FF, null, nF, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useMaskFromThicknessTexture" in FF,
            get: FF => FF.useMaskFromThicknessTexture,
            set: (FF, cF) => {
              FF.useMaskFromThicknessTexture = cF
            }
          },
          metadata: cF
        }, Ec, gc), (0, eF.f)(FF, null, jF, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "refractionIntensityTexture" in FF,
            get: FF => FF.refractionIntensityTexture,
            set: (FF, cF) => {
              FF.refractionIntensityTexture = cF
            }
          },
          metadata: cF
        }, Wc, vc), (0, eF.f)(FF, null, NF, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyIntensityTexture" in FF,
            get: FF => FF.translucencyIntensityTexture,
            set: (FF, cF) => {
              FF.translucencyIntensityTexture = cF
            }
          },
          metadata: cF
        }, FI, cI), (0, eF.f)(FF, null, gF, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyColorTexture" in FF,
            get: FF => FF.translucencyColorTexture,
            set: (FF, cF) => {
              FF.translucencyColorTexture = cF
            }
          },
          metadata: cF
        }, sI, AI), (0, eF.f)(FF, null, vF, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: FF => "useGltfStyleTextures" in FF,
            get: FF => FF.useGltfStyleTextures,
            set: (FF, cF) => {
              FF.useGltfStyleTextures = cF
            }
          },
          metadata: cF
        }, uI, iI), (0, eF.f)(null, null, RF, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: FF => "_scatteringDiffusionProfileIndex" in FF,
            get: FF => FF._scatteringDiffusionProfileIndex,
            set: (FF, cF) => {
              FF._scatteringDiffusionProfileIndex = cF
            }
          },
          metadata: cF
        }, kc, Qc), (0, eF.f)(null, null, pF, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "refractionIntensity" in FF,
            get: FF => FF.refractionIntensity,
            set: (FF, cF) => {
              FF.refractionIntensity = cF
            }
          },
          metadata: cF
        }, Yc, zc), (0, eF.f)(null, null, fF, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyIntensity" in FF,
            get: FF => FF.translucencyIntensity,
            set: (FF, cF) => {
              FF.translucencyIntensity = cF
            }
          },
          metadata: cF
        }, Bc, Jc), (0, eF.f)(null, null, qF, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "_volumeIndexOfRefraction" in FF,
            get: FF => FF._volumeIndexOfRefraction,
            set: (FF, cF) => {
              FF._volumeIndexOfRefraction = cF
            }
          },
          metadata: cF
        }, Cc, xc), (0, eF.f)(null, null, dF, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "minimumThickness" in FF,
            get: FF => FF.minimumThickness,
            set: (FF, cF) => {
              FF.minimumThickness = cF
            }
          },
          metadata: cF
        }, dc, Xc), (0, eF.f)(null, null, XF, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "maximumThickness" in FF,
            get: FF => FF.maximumThickness,
            set: (FF, cF) => {
              FF.maximumThickness = cF
            }
          },
          metadata: cF
        }, yc, lc), (0, eF.f)(null, null, yF, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: FF => "useThicknessAsDepth" in FF,
            get: FF => FF.useThicknessAsDepth,
            set: (FF, cF) => {
              FF.useThicknessAsDepth = cF
            }
          },
          metadata: cF
        }, Hc, Oc), (0, eF.f)(null, null, HF, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColor" in FF,
            get: FF => FF.tintColor,
            set: (FF, cF) => {
              FF.tintColor = cF
            }
          },
          metadata: cF
        }, Uc, hc), (0, eF.f)(null, null, OF, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColorAtDistance" in FF,
            get: FF => FF.tintColorAtDistance,
            set: (FF, cF) => {
              FF.tintColorAtDistance = cF
            }
          },
          metadata: cF
        }, mc, nc), (0, eF.f)(null, null, hF, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: FF => "dispersion" in FF,
            get: FF => FF.dispersion,
            set: (FF, cF) => {
              FF.dispersion = cF
            }
          },
          metadata: cF
        }, Zc, jc), (0, eF.f)(null, null, mF, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "diffusionDistance" in FF,
            get: FF => FF.diffusionDistance,
            set: (FF, cF) => {
              FF.diffusionDistance = cF
            }
          },
          metadata: cF
        }, Nc, wc), (0, eF.f)(null, null, wF, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyColor" in FF,
            get: FF => FF.translucencyColor,
            set: (FF, cF) => {
              FF.translucencyColor = cF
            }
          },
          metadata: cF
        }, II, KI), (0, eF.f)(null, null, Fc, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: FF => "applyAlbedoAfterSubSurface" in FF,
            get: FF => FF.applyAlbedoAfterSubSurface,
            set: (FF, cF) => {
              FF.applyAlbedoAfterSubSurface = cF
            }
          },
          metadata: cF
        }, bI, oI), (0, eF.f)(null, null, cc, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: FF => "legacyTranslucency" in FF,
            get: FF => FF.legacyTranslucency,
            set: (FF, cF) => {
              FF.legacyTranslucency = cF
            }
          },
          metadata: cF
        }, rI, GI), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, FF.DEFAULT_LEGACY_TRANSLUCENCY = !1, FF
    })();
    var oc = IF(43820),
      rc = IF(43805),
      Gc = IF(43830),
      kc = IF(43837),
      Qc = IF(43842),
      Yc = IF(43844),
      zc = IF(43848),
      Bc = IF(43852),
      Jc = IF(43351);
    const Sc = {
      effect: null,
      subMesh: null
    };
    class Vc extends((0, zc.d)((0, Yc.e)(OF.b))) {}
    class tc extends((0, jF.e)(Vc)) {
      constructor(FF) {
        super(FF), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class Rc extends((0, Bc.b)(wF.c)) {}
    let pc = (() => {
      var FF, cF;
      let KF, sF = Rc,
        uF = [],
        iF = [];
      return FF = class extends sF {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(FF) {
          this._realTimeFiltering = FF, this.lsF(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(FF) {
          this._realTimeFilteringQuality = FF, this.lsF(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, eF.b)(this, cF, "f")
        }
        set debugMode(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        constructor(IF, KF) {
          super(IF, KF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || FF.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new lF.r(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = ZF.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new ZF.d(0, 0, 0), this._albedoColor = new ZF.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new ZF.d(1, 1, 1), this._reflectionColor = new ZF.d(1, 1, 1), this._emissiveColor = new ZF.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = FF.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new CF.f(16), this._globalAmbientColor = new ZF.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, cF.set(this, (0, eF.h)(this, uF, 0)), this.debugLimit = ((0, eF.h)(this, iF), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new mF(this), this.clearCoat = new Fc(this), this.iridescence = new Ic(this), this.anisotropy = new sc(this), this.sheen = new uc(this), this.subSurface = new bc(this), this.detailMap = new oc.e(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), EF.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = TF(this.vN()), this.prePassConfiguration = new nF.b
        }
        get hasRenderTargetTextures() {
          return !!(EF.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === FF.PBRMATERIAL_OPAQUE || this._transparencyMode === FF.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === FF.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== FF.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(FF, cF, IF) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const KF = cF._drawWrapper;
          if (KF.effect && this.isFrozen && KF._wasPreviouslyReady && KF._wasPreviouslyUsingInstances === IF) return !0;
          cF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), cF.materialDefines = new tc(this._eventInfo.defineNames));
          const sF = cF.materialDefines;
          if (this._isReadyForSubMesh(cF)) return !0;
          const AF = this.vN(),
            uF = AF.gY();
          if (sF._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, AF.texturesEnabled)) {
            if (this._albedoTexture && EF.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && EF.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && EF.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && EF.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && EF.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const FF = this._getReflectionTexture();
            if (FF && EF.e.ReflectionTextureEnabled) {
              if (!FF.isReadyOrNotBlocking()) return !1;
              if (FF.irradianceTexture) {
                if (!FF.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!FF.sphericalPolynomial && FF.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && EF.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && EF.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (EF.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (uF.getCaps().standardDerivatives && this._bumpTexture && EF.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && EF.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = sF, this._eventInfo.subMesh = cF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (sF._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (sF.AREALIGHTUSED || sF.CLUSTLIGHT_BATCH)
            for (let GF = 0; GF < FF.lightSources.length; GF++)
              if (!FF.lightSources[GF]._isReady()) return !1;
          if (uF.getCaps().standardDerivatives || FF.isVerticesDataPresent(HF.o.NormalKind) || (FF.createNormals(!0), LF.e.Warn("PBRMaterial: Normals have been created for the mesh: " + FF.name)), !(0, WF.e)(AF, FF, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const iF = cF.effect,
            bF = sF._areLightsDisposed,
            oF = this._prepareEffect(FF, cF.getRenderingMesh(), sF, this.onCompiled, this.onError, IF, null);
          let rF = !1;
          if (oF)
            if (this._onEffectCreatedObservable && (Sc.effect = oF, Sc.subMesh = cF, this._onEffectCreatedObservable.notifyObservers(Sc)), this.allowShaderHotSwapping && iF && !oF.isReady()) {
              if (sF.markAsUnprocessed(), rF = this.isFrozen, bF) return sF._areLightsDisposed = !0, !1
            } else AF.resetCachedMaterial(), cF.setEffect(oF, sF, this._materialContext);
          return !(!cF.effect || !cF.effect.isReady()) && (sF._renderId = AF.getRenderId(), KF._wasPreviouslyReady = !rF, KF._wasPreviouslyUsingInstances = !!IF, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(cF, IF, KF) {
          let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(cF, IF, KF, uF, iF), !KF.isDirty) return null;
          KF.markAsProcessed();
          const bF = this.vN().gY(),
            oF = new gF.b;
          let rF = 0;
          KF.USESPHERICALINVERTEX && oF.addFallback(rF++, "USESPHERICALINVERTEX"), KF.FOG && oF.addFallback(rF, "FOG"), KF.SPECULARAA && oF.addFallback(rF, "SPECULARAA"), KF.POINTSIZE && oF.addFallback(rF, "POINTSIZE"), KF.LOGARITHMICDEPTH && oF.addFallback(rF, "LOGARITHMICDEPTH"), KF.PARALLAX && oF.addFallback(rF, "PARALLAX"), KF.PARALLAX_RHS && oF.addFallback(rF, "PARALLAX_RHS"), KF.PARALLAXOCCLUSION && oF.addFallback(rF++, "PARALLAXOCCLUSION"), KF.ENVIRONMENTBRDF && oF.addFallback(rF++, "ENVIRONMENTBRDF"), KF.TANGENT && oF.addFallback(rF++, "TANGENT"), KF.BUMP && oF.addFallback(rF++, "BUMP"), rF = (0, WF.H)(KF, oF, this._maxSimultaneousLights, rF), KF.SPECULARTERM && oF.addFallback(rF++, "SPECULARTERM"), KF.USESPHERICALFROMREFLECTIONMAP && oF.addFallback(rF++, "USESPHERICALFROMREFLECTIONMAP"), KF.USEIRRADIANCEMAP && oF.addFallback(rF++, "USEIRRADIANCEMAP"), KF.LIGHTMAP && oF.addFallback(rF++, "LIGHTMAP"), KF.NORMAL && oF.addFallback(rF++, "NORMAL"), KF.AMBIENT && oF.addFallback(rF++, "AMBIENT"), KF.EMISSIVE && oF.addFallback(rF++, "EMISSIVE"), KF.VERTEXCOLOR && oF.addFallback(rF++, "VERTEXCOLOR"), KF.MORPHTARGETS && oF.addFallback(rF++, "MORPHTARGETS"), KF.MULTIVIEW && oF.addFallback(0, "MULTIVIEW");
          const GF = [HF.o.PositionKind];
          KF.NORMAL && GF.push(HF.o.NormalKind), KF.TANGENT && GF.push(HF.o.TangentKind);
          for (let FF = 1; FF <= 6; ++FF) KF["UV" + FF] && GF.push(`uv${1===FF?"":FF}`);
          KF.VERTEXCOLOR && GF.push(HF.o.ColorKind), (0, WF.N)(GF, cF, KF, oF), (0, WF.R)(GF, KF), (0, WF.V)(GF, cF, KF), (0, WF.K)(GF, cF, KF);
          let kF = "pbr";
          const QF = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            YF = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, WF.wb)(QF, YF, !0);
          const zF = ["Material", "Scene", "Mesh"],
            BF = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: KF.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = oF, this._eventInfo.fallbackRank = rF, this._eventInfo.defines = KF, this._eventInfo.uniforms = QF, this._eventInfo.attributes = GF, this._eventInfo.samplers = YF, this._eventInfo.uniformBuffersNames = zF, this._eventInfo.customCode = void 0, this._eventInfo.mesh = cF, this._eventInfo.indexParameters = BF, this._callbackPluginEventGeneric(128, this._eventInfo), Qc.e.AddUniformsAndSamplers(QF, YF), nF.b.AddUniforms(QF), nF.b.AddSamplers(YF), (0, rc.e)(QF), this._useVertexPulling) {
            const FF = IF?.geometry;
            FF && (this._vertexPullingMetadata = (0, Gc.f)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, cF) => {
              QF.push(`vp_${cF}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          NF.e && (NF.e.PrepareUniforms(QF, KF), NF.e.PrepareSamplers(YF, KF)), (0, WF.xb)({
            uniformsNames: QF,
            uniformBuffersNames: zF,
            samplers: YF,
            defines: KF,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const JF = {};
          this.customShaderNameResolve && (kF = this.customShaderNameResolve(kF, QF, zF, YF, KF, GF, JF));
          const SF = KF.toString(),
            VF = bF.createEffect(kF, {
              attributes: GF,
              uniformsNames: QF,
              uniformBuffersNames: zF,
              samplers: YF,
              defines: SF,
              fallbacks: oF,
              onCompiled: sF,
              onError: AF,
              indexParameters: BF,
              processFinalCode: JF.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: KF.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, bF);
          return this._eventInfo.customCode = void 0, VF
        }
        _prepareDefines(cF, IF, KF) {
          let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const uF = IF.hasThinInstances,
            iF = this.vN(),
            bF = iF.gY();
          (0, WF.gb)(iF, cF, KF, !0, this._maxSimultaneousLights, this._disableLighting), KF._needNormals = !0, (0, WF.pb)(iF, KF);
          const oF = this.needAlphaBlendingForMesh(cF) && this.vN().useOrderIndependentTransparency;
          if ((0, WF.rb)(iF, KF, this.canRenderToMRT && !oF), (0, WF.qb)(iF, KF, oF), Qc.e.PrepareDefines(bF.currentRenderPassId, cF, KF), KF.METALLICWORKFLOW = this.isMetallicWorkflow(), KF._areTexturesDirty) {
            KF._needUVs = !1;
            for (let FF = 1; FF <= 6; ++FF) KF["MAINUV" + FF] = !1;
            if (iF.texturesEnabled) {
              KF.ALBEDODIRECTUV = 0, KF.BASE_WEIGHTDIRECTUV = 0, KF.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, KF.AMBIENTDIRECTUV = 0, KF.OPACITYDIRECTUV = 0, KF.EMISSIVEDIRECTUV = 0, KF.REFLECTIVITYDIRECTUV = 0, KF.MICROSURFACEMAPDIRECTUV = 0, KF.METALLIC_REFLECTANCEDIRECTUV = 0, KF.REFLECTANCEDIRECTUV = 0, KF.BUMPDIRECTUV = 0, KF.LIGHTMAPDIRECTUV = 0, bF.getCaps().textureLOD && (KF.LODBASEDMICROSFURACE = !0), this._albedoTexture && EF.e.DiffuseTextureEnabled ? ((0, WF.ib)(this._albedoTexture, KF, "ALBEDO"), KF.GAMMAALBEDO = this._albedoTexture.gammaSpace) : KF.ALBEDO = !1, this._baseWeightTexture && EF.e.BaseWeightTextureEnabled ? (0, WF.ib)(this._baseWeightTexture, KF, "BASE_WEIGHT") : KF.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && EF.e.BaseDiffuseRoughnessTextureEnabled ? (0, WF.ib)(this._baseDiffuseRoughnessTexture, KF, "BASE_DIFFUSE_ROUGHNESS") : KF.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && EF.e.AmbientTextureEnabled ? ((0, WF.ib)(this._ambientTexture, KF, "AMBIENT"), KF.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : KF.AMBIENT = !1, this._opacityTexture && EF.e.OpacityTextureEnabled ? ((0, WF.ib)(this._opacityTexture, KF, "OPACITY"), KF.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : KF.OPACITY = !1;
              const FF = this._getReflectionTexture(),
                cF = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || bF.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, WF.db)(iF, FF, KF, this.realTimeFiltering, this.realTimeFilteringQuality, !cF), this._lightmapTexture && EF.e.LightmapTextureEnabled ? ((0, WF.ib)(this._lightmapTexture, KF, "LIGHTMAP"), KF.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, KF.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, KF.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : KF.LIGHTMAP = !1, this._emissiveTexture && EF.e.EmissiveTextureEnabled ? ((0, WF.ib)(this._emissiveTexture, KF, "EMISSIVE"), KF.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : KF.EMISSIVE = !1, EF.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, WF.ib)(this._metallicTexture, KF, "REFLECTIVITY"), KF.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, KF.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, KF.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, KF.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, KF.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, WF.ib)(this._reflectivityTexture, KF, "REFLECTIVITY"), KF.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, KF.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, KF.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : KF.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (KF.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, WF.ib)(this._metallicReflectanceTexture, KF, "METALLIC_REFLECTANCE"), KF.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : KF.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, WF.ib)(this._reflectanceTexture, KF, "REFLECTANCE"), KF.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : KF.REFLECTANCE = !1) : (KF.METALLIC_REFLECTANCE = !1, KF.REFLECTANCE = !1), this._microSurfaceTexture ? (0, WF.ib)(this._microSurfaceTexture, KF, "MICROSURFACEMAP") : KF.MICROSURFACEMAP = !1) : (KF.REFLECTIVITY = !1, KF.MICROSURFACEMAP = !1), bF.getCaps().standardDerivatives && this._bumpTexture && EF.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, WF.ib)(this._bumpTexture, KF, "BUMP"), this._useParallax && this._albedoTexture && EF.e.DiffuseTextureEnabled ? (KF.PARALLAX = !0, KF.PARALLAX_RHS = iF.useRightHandedSystem, KF.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : KF.PARALLAX = !1, KF.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (KF.BUMP = !1, KF.PARALLAX = !1, KF.PARALLAX_RHS = !1, KF.PARALLAXOCCLUSION = !1, KF.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && EF.e.ReflectionTextureEnabled ? (KF.ENVIRONMENTBRDF = !0, KF.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (KF.ENVIRONMENTBRDF = !1, KF.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? KF.ALPHAFROMALBEDO = !0 : KF.ALPHAFROMALBEDO = !1
            }
            KF.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === FF.LIGHTFALLOFF_STANDARD ? (KF.USEPHYSICALLIGHTFALLOFF = !1, KF.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === FF.LIGHTFALLOFF_GLTF ? (KF.USEPHYSICALLIGHTFALLOFF = !1, KF.USEGLTFLIGHTFALLOFF = !0) : (KF.USEPHYSICALLIGHTFALLOFF = !0, KF.USEGLTFLIGHTFALLOFF = !1), KF.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? KF.TWOSIDEDLIGHTING = !0 : KF.TWOSIDEDLIGHTING = !1, KF.MIRRORED = !!iF._mirroredCameraPosition, KF.SPECULARAA = bF.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(KF._areTexturesDirty || KF._areMiscDirty) && (KF.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, KF.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, KF.ALPHABLEND = this.needAlphaBlendingForMesh(cF), KF.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, KF.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), KF._areTexturesDirty && (KF.TEXTURE_REPETITION_MODE = bF.version > 1 || bF.isWebGPU ? this.textureRepetitionMode : 0), KF._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(KF), KF.FORCENORMALFORWARD = this._forceNormalForward, KF.RADIANCEOCCLUSION = this._useRadianceOcclusion, KF.HORIZONOCCLUSION = this._useHorizonOcclusion, KF._areMiscDirty && ((0, WF.mb)(cF, iF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(cF), KF, this._applyDecalMapAfterDetailMap, this._useVertexPulling, IF, this._isVertexOutputInvariant), KF.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !cF.isVerticesDataPresent(HF.o.NormalKind), KF.DEBUGMODE = this._debugMode), (0, WF.cb)(iF, bF, this, KF, !!sF, AF, uF), this._eventInfo.defines = KF, this._eventInfo.mesh = cF, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, WF._)(cF, KF, !0, !0, !0, this._transparencyMode !== FF.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(FF, cF, IF) {
          const KF = {
            clipPlane: !1,
            useInstances: !1,
            ...IF
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const IF = new tc(this._eventInfo.defineNames),
              sF = this._prepareEffect(FF, FF, IF, void 0, void 0, KF.useInstances, KF.clipPlane);
            this._onEffectCreatedObservable && (Sc.effect = sF, Sc.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Sc)), sF.isReady() ? cF && cF(this) : sF.onCompileObservable.add((() => {
              cF && cF(this)
            }))
          })()
        }
        buildUniformLayout() {
          const FF = this._uniformBuffer;
          FF.addUniform("vAlbedoInfos", 2), FF.addUniform("vBaseWeightInfos", 2), FF.addUniform("vBaseDiffuseRoughnessInfos", 2), FF.addUniform("vAmbientInfos", 4), FF.addUniform("vOpacityInfos", 2), FF.addUniform("vEmissiveInfos", 2), FF.addUniform("vLightmapInfos", 2), FF.addUniform("vReflectivityInfos", 3), FF.addUniform("vMicroSurfaceSamplerInfos", 2), FF.addUniform("vBumpInfos", 3), FF.addUniform("albedoMatrix", 16), FF.addUniform("baseWeightMatrix", 16), FF.addUniform("baseDiffuseRoughnessMatrix", 16), FF.addUniform("ambientMatrix", 16), FF.addUniform("opacityMatrix", 16), FF.addUniform("emissiveMatrix", 16), FF.addUniform("lightmapMatrix", 16), FF.addUniform("reflectivityMatrix", 16), FF.addUniform("microSurfaceSamplerMatrix", 16), FF.addUniform("bumpMatrix", 16), FF.addUniform("vTangentSpaceParams", 2), FF.addUniform("vAlbedoColor", 4), FF.addUniform("baseWeight", 1), FF.addUniform("baseDiffuseRoughness", 1), FF.addUniform("vLightingIntensity", 4), FF.addUniform("pointSize", 1), FF.addUniform("vReflectivityColor", 4), FF.addUniform("vEmissiveColor", 3), FF.addUniform("vAmbientColor", 3), FF.addUniform("vDebugMode", 2), FF.addUniform("vMetallicReflectanceFactors", 4), FF.addUniform("vMetallicReflectanceInfos", 2), FF.addUniform("metallicReflectanceMatrix", 16), FF.addUniform("vReflectanceInfos", 2), FF.addUniform("reflectanceMatrix", 16), FF.addUniform("cameraInfo", 4), FF.addUniform("vTextureRepetitionHexTilingParams", 4), (0, WF.sb)(FF, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(FF, cF, IF) {
          const KF = this.vN(),
            sF = IF.materialDefines;
          if (!sF) return;
          const AF = IF.effect;
          if (!AF) return;
          this._activeEffect = AF, cF.getMeshUniformBuffer().bindToEffect(AF, "Mesh"), cF.transferToEffect(FF);
          const uF = KF.gY();
          this._uniformBuffer.bindToEffect(AF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, KF, cF, FF, this.isFrozen), Qc.e.Bind(uF.currentRenderPassId, this._activeEffect, cF, FF, this);
          const iF = KF.activeCamera;
          iF ? this._uniformBuffer.updateFloat4("cameraInfo", iF.minZ, iF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const bF = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", bF[0], bF[1], bF[2], bF[3]), this._eventInfo.subMesh = IF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), sF.OBJECTSPACE_NORMALMAP && (FF.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const oF = this._mustRebind(KF, AF, IF, cF.visibility),
            rF = uF._features.needToAlwaysBindUniformBuffers;
          (0, WF.h)(cF, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Gc.e)(this._activeEffect, this._vertexPullingMetadata);
          let GF = null;
          const kF = this._uniformBuffer;
          if (oF) {
            if (this.bindViewProjection(AF), GF = this._getReflectionTexture(), !kF.useUbo || !this.isFrozen || !kF.isSync || IF._drawWrapper._forceRebindOnNextCall) {
              if (KF.texturesEnabled && (this._albedoTexture && EF.e.DiffuseTextureEnabled && (kF.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, WF.E)(this._albedoTexture, kF, "albedo")), this._baseWeightTexture && EF.e.BaseWeightTextureEnabled && (kF.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, WF.E)(this._baseWeightTexture, kF, "baseWeight")), this._baseDiffuseRoughnessTexture && EF.e.BaseDiffuseRoughnessTextureEnabled && (kF.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, WF.E)(this._baseDiffuseRoughnessTexture, kF, "baseDiffuseRoughness")), this._ambientTexture && EF.e.AmbientTextureEnabled && (kF.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, WF.E)(this._ambientTexture, kF, "ambient")), this._opacityTexture && EF.e.OpacityTextureEnabled && (kF.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, WF.E)(this._opacityTexture, kF, "opacity")), this._emissiveTexture && EF.e.EmissiveTextureEnabled && (kF.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, WF.E)(this._emissiveTexture, kF, "emissive")), this._lightmapTexture && EF.e.LightmapTextureEnabled && (kF.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, WF.E)(this._lightmapTexture, kF, "lightmap")), EF.e.SpecularTextureEnabled && (this._metallicTexture ? (kF.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, WF.E)(this._metallicTexture, kF, "reflectivity")) : this._reflectivityTexture && (kF.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, WF.E)(this._reflectivityTexture, kF, "reflectivity")), this._metallicReflectanceTexture && (kF.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, WF.E)(this._metallicReflectanceTexture, kF, "metallicReflectance")), this._reflectanceTexture && sF.REFLECTANCE && (kF.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, WF.E)(this._reflectanceTexture, kF, "reflectance")), this._microSurfaceTexture && (kF.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, WF.E)(this._microSurfaceTexture, kF, "microSurfaceSampler"))), this._bumpTexture && uF.getCaps().standardDerivatives && EF.e.BumpTextureEnabled && !this._disableBumpMap && (kF.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, WF.E)(this._bumpTexture, kF, "bump"), KF._mirroredCameraPosition ? kF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : kF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, WF.p)(KF, sF, kF, this._reflectionColor, GF, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && kF.updateFloat("pointSize", this.pointSize), sF.METALLICWORKFLOW) {
                ZF.j.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, ZF.j.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const FF = this.subSurface?._indexOfRefraction ?? 1.5,
                  cF = 1;
                ZF.j.Color4[0].b = FF;
                const IF = Math.pow((FF - cF) / (FF + cF), 2);
                ZF.j.Color4[0].a = IF, kF.updateDirectColor4("vReflectivityColor", ZF.j.Color4[0]), kF.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else kF.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              kF.updateColor3("vEmissiveColor", EF.e.EmissiveTextureEnabled ? this._emissiveColor : ZF.d.BlackReadOnly), !sF.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? kF.updateColor4("vAlbedoColor", this._albedoColor, 1) : kF.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), kF.updateFloat("baseWeight", this._baseWeight), kF.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * KF.environmentIntensity, this._lightingInfos.w = this._specularIntensity, kF.updateVector4("vLightingIntensity", this._lightingInfos), KF.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), kF.updateColor3("vAmbientColor", this._globalAmbientColor), kF.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            KF.texturesEnabled && (this._albedoTexture && EF.e.DiffuseTextureEnabled && kF.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && EF.e.BaseWeightTextureEnabled && kF.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && EF.e.BaseDiffuseRoughnessTextureEnabled && kF.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && EF.e.AmbientTextureEnabled && kF.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && EF.e.OpacityTextureEnabled && kF.setTexture("opacitySampler", this._opacityTexture), (0, WF.t)(KF, sF, kF, GF, this.realTimeFiltering), sF.ENVIRONMENTBRDF && kF.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && EF.e.EmissiveTextureEnabled && kF.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && EF.e.LightmapTextureEnabled && kF.setTexture("lightmapSampler", this._lightmapTexture), EF.e.SpecularTextureEnabled && (this._metallicTexture ? kF.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && kF.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && kF.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && sF.REFLECTANCE && kF.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && kF.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && uF.getCaps().standardDerivatives && EF.e.BumpTextureEnabled && !this._disableBumpMap && kF.setTexture("bumpSampler", this._bumpTexture)), this.vN().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(cF) && this.vN().depthPeelingRenderer.bind(AF), this._eventInfo.subMesh = IF, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, rc.i)(this._activeEffect, this, KF), this.bindEyePosition(AF)
          } else rF && (this._needToBindSceneUbo = !0);
          !oF && this.isFrozen && !rF || !KF.lightsEnabled || this._disableLighting || (0, WF.w)(KF, cF, this._activeEffect, sF, this._maxSimultaneousLights), !oF && this.isFrozen || ((KF.fogEnabled && cF.applyFog && KF.fogMode !== yF.g.FOGMODE_NONE || GF || this.subSurface.refractionTexture || cF.receiveShadows || sF.PREPASS || sF.CLUSTLIGHT_BATCH) && this.bindView(AF), (0, WF.l)(KF, cF, this._activeEffect, !0), sF.NUM_MORPH_INFLUENCERS && (0, WF.A)(cF, this._activeEffect), sF.BAKED_VERTEX_ANIMATION_TEXTURE && cF.bakedVertexAnimationManager?.bind(AF, sF.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, WF.x)(sF, this._activeEffect, KF)), this._afterBind(cF, this._activeEffect, IF), kF.update()
        }
        getAnimatables() {
          const FF = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && FF.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && FF.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && FF.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && FF.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && FF.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && FF.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && FF.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? FF.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && FF.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && FF.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && FF.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && FF.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && FF.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && FF.push(this._microSurfaceTexture), FF
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.vN().environmentTexture
        }
        getActiveTextures() {
          const FF = super.getActiveTextures();
          return this._albedoTexture && FF.push(this._albedoTexture), this._baseWeightTexture && FF.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && FF.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && FF.push(this._ambientTexture), this._opacityTexture && FF.push(this._opacityTexture), this._reflectionTexture && FF.push(this._reflectionTexture), this._emissiveTexture && FF.push(this._emissiveTexture), this._reflectivityTexture && FF.push(this._reflectivityTexture), this._metallicTexture && FF.push(this._metallicTexture), this._metallicReflectanceTexture && FF.push(this._metallicReflectanceTexture), this._reflectanceTexture && FF.push(this._reflectanceTexture), this._microSurfaceTexture && FF.push(this._microSurfaceTexture), this._bumpTexture && FF.push(this._bumpTexture), this._lightmapTexture && FF.push(this._lightmapTexture), FF
        }
        hasTexture(FF) {
          return !!super.hasTexture(FF) || (this._albedoTexture === FF || (this._baseWeightTexture === FF || (this._baseDiffuseRoughnessTexture === FF || (this._ambientTexture === FF || (this._opacityTexture === FF || (this._reflectionTexture === FF || (this._emissiveTexture === FF || (this._reflectivityTexture === FF || (this._metallicTexture === FF || (this._metallicReflectanceTexture === FF || (this._reflectanceTexture === FF || (this._microSurfaceTexture === FF || (this._bumpTexture === FF || this._lightmapTexture === FF)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const FF = this.vN().enableSubSurfaceForPrePass();
          return FF && (FF.enabled = !0), !0
        }
        dispose(FF, cF) {
          this._breakShaderLoadedCheck = !0, cF && (this._environmentBRDFTexture && this.vN().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(FF, cF)
        }
      }, cF = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(sF[Symbol.metadata] ?? null) : void 0;
        KF = [(0, DF.d)("_markAllSubMeshesAsMiscDirty")], (0, eF.f)(FF, null, KF, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "debugMode" in FF,
            get: FF => FF.debugMode,
            set: (FF, cF) => {
              FF.debugMode = cF
            }
          },
          metadata: cF
        }, uF, iF), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF.PBRMATERIAL_OPAQUE = AF.c.MATERIAL_OPAQUE, FF.PBRMATERIAL_ALPHATEST = AF.c.MATERIAL_ALPHATEST, FF.PBRMATERIAL_ALPHABLEND = AF.c.MATERIAL_ALPHABLEND, FF.PBRMATERIAL_ALPHATESTANDBLEND = AF.c.MATERIAL_ALPHATESTANDBLEND, FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, FF.LIGHTFALLOFF_PHYSICAL = 0, FF.LIGHTFALLOFF_GLTF = 1, FF.LIGHTFALLOFF_STANDARD = 2, FF.ForceGLSL = !1, FF._ShaderLoader = new kc.c((() => [Promise.all([IF.e(669), IF.e(680)]).then((() => IF(67306))), Promise.all([IF.e(674), IF.e(670), IF.e(732), IF.e(683), IF.e(731)]).then((() => IF(67321)))]), (() => [Promise.all([IF.e(688), IF.e(690), IF.e(697)]).then((() => IF(67404))), Promise.all([IF.e(688), IF.e(691), IF.e(735), IF.e(701), IF.e(734)]).then((() => IF(67424)))])), FF
    })();
    Object.getOwnPropertyDescriptor(pc.prototype, "decalMap") || Object.defineProperty(pc.prototype, "decalMap", (0, Jc.e)("PBRBaseMaterial", "decalMap")), (0, IF(56663).b)();
    var fc = IF(43481);
    var Mc = IF(43558),
      ec = IF(56646),
      Dc = IF(43296),
      Lc = IF(43307),
      Cc = IF(43410);
    let xc = !1;
    const ac = new ZF.e,
      qc = new ZF.e;
    class Pc extends ec.e {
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
      set wrapU(FF) {
        if (this._textures)
          for (let cF = 0; cF < this._textures.length; cF++) this._textures[cF].wrapU = FF
      }
      set wrapV(FF) {
        if (this._textures)
          for (let cF = 0; cF < this._textures.length; cF++) this._textures[cF].wrapV = FF
      }
      constructor(FF, cF, IF, KF, sF, AF) {
        const uF = !(!sF || !sF.generateMipMaps) && sF.generateMipMaps,
          iF = !(!sF || !sF.generateDepthTexture) && sF.generateDepthTexture,
          bF = sF && sF.depthTextureFormat ? sF.depthTextureFormat : 15,
          oF = !sF || void 0 === sF.doNotChangeAspectRatio || sF.doNotChangeAspectRatio,
          rF = !(!sF || !sF.drawOnlyOnFirstAttachmentByDefault) && sF.drawOnlyOnFirstAttachmentByDefault;
        if (super(FF, cF, KF, uF, oF, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), xc || (xc = !0, Lc.ThinEngine.prototype.restoreSingleAttachment = function() {
            const FF = this._gl;
            this.bindAttachments([FF.BACK])
          }, Lc.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const FF = this._gl;
            this.bindAttachments([FF.COLOR_ATTACHMENT0])
          }, Lc.ThinEngine.prototype.buildTextureLayout = function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const IF = this._gl,
              KF = [];
            if (cF) KF.push(IF.BACK);
            else
              for (let sF = 0; sF < FF.length; sF++) FF[sF] ? KF.push(IF["COLOR_ATTACHMENT" + sF]) : KF.push(IF.NONE);
            return KF
          }, Lc.ThinEngine.prototype.bindAttachments = function(FF) {
            const cF = this._gl,
              IF = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, IF)
              for (let KF = 0; KF < FF.length; KF++) FF[KF] !== cF.NONE && IF[KF] && (0, Cc.i)(IF[KF].format) && (this._integerMRTAttachmentsMask |= 1 << KF);
            cF.drawBuffers(FF)
          }, Lc.ThinEngine.prototype.clearAttachments = function(FF, cF, IF, KF) {
            let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const uF = this._currentRenderTarget?.textures;
            let iF = !1;
            if (IF && FF && uF)
              for (let bF = 0; bF < cF.length; bF++) {
                const FF = uF[bF];
                if (cF[bF] !== this._gl.NONE && FF && (0, Cc.i)(FF.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  iF = !0;
                  break
                }
              }
            if (!iF || !FF || !uF) return this.bindAttachments(cF), void this.clear(FF, IF, KF, sF, AF);
            this.bindAttachments(cF), this._applyColorWriteState();
            for (let bF = 0; bF < cF.length; bF++) {
              const IF = uF[bF];
              if (cF[bF] !== this._gl.NONE && IF) {
                let cF = FF;
                if ((0, Cc.i)(IF.format)) {
                  const KF = (0, Cc.j)(IF.type);
                  cF = KF ? ac : qc;
                  const sF = KF ? 255 : 1;
                  cF.r = Math.round(FF.r * sF), cF.g = Math.round(FF.g * sF), cF.b = Math.round(FF.b * sF), cF.a = Math.round(FF.a * sF)
                }
                this._clearColorAttachment(bF, cF, IF.format, IF.type)
              }
            }
            if (KF || sF) {
              const FF = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, KF, sF, AF)
              } finally {
                this._integerMRTAttachmentsMask = FF
              }
            }
          }, Lc.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              IF = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, FF.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(FF), cF || this.generateMipMapsMultiFramebuffer(FF), IF && (FF._MSAAFramebuffer && this._bindUnboundFramebuffer(FF._framebuffer), IF()), this._bindUnboundFramebuffer(null)
          }, Lc.ThinEngine.prototype.createMultipleRenderTarget = function(FF, cF) {
            let IF, KF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              sF = !1,
              AF = !0,
              uF = !1,
              iF = !1,
              bF = 1,
              oF = 1,
              rF = [],
              GF = [],
              kF = [],
              QF = [],
              YF = [],
              zF = [],
              BF = [],
              JF = [],
              SF = [],
              VF = !1;
            const tF = this._createHardwareRenderTargetWrapper(!0, !1, FF);
            void 0 !== cF && (sF = void 0 !== cF.generateMipMaps && cF.generateMipMaps, AF = void 0 === cF.generateDepthBuffer || cF.generateDepthBuffer, uF = void 0 !== cF.generateStencilBuffer && cF.generateStencilBuffer, iF = void 0 !== cF.generateDepthTexture && cF.generateDepthTexture, bF = cF.woF ?? 1, oF = cF.samples ?? oF, rF = cF.types || rF, GF = cF.samplingModes || GF, kF = cF.useSRGBBuffers || kF, QF = cF.formats || QF, YF = cF.targetTypes || YF, zF = cF.faceIndex || zF, BF = cF.layerIndex || BF, JF = cF.layerCounts || JF, SF = cF.labels || SF, VF = cF.dontCreateTextures ?? !1, this.Lz > 1 && (13 === cF.depthTextureFormat || 17 === cF.depthTextureFormat || 16 === cF.depthTextureFormat || 14 === cF.depthTextureFormat || 18 === cF.depthTextureFormat) && (IF = cF.depthTextureFormat)), void 0 === IF && (IF = uF ? 13 : 14);
            const RF = this._gl,
              pF = this._currentFramebuffer,
              fF = RF.createFramebuffer();
            this._bindUnboundFramebuffer(fF);
            const MF = FF.width ?? FF,
              eF = FF.height ?? FF,
              DF = [],
              CF = [],
              xF = this.Lz > 1 && (13 === IF || 17 === IF || 18 === IF);
            tF.label = cF?.label ?? "MultiRenderTargetWrapper", tF._framebuffer = fF, tF._generateDepthBuffer = iF || AF, tF._generateStencilBuffer = iF ? xF : uF, tF._depthStencilBuffer = this._setupFramebufferDepthAttachments(tF._generateStencilBuffer, tF._generateDepthBuffer, MF, eF, 1, IF), tF._attachments = CF;
            for (let aF = 0; aF < bF; aF++) {
              let FF = GF[aF] || 3,
                cF = rF[aF] || 0,
                IF = kF[aF] || !1;
              const KF = QF[aF] || 5,
                AF = YF[aF] || 3553,
                uF = JF[aF] ?? 1;
              (1 !== cF || this._caps.textureFloatLinearFiltering) && (2 !== cF || this._caps.textureHalfFloatLinearFiltering) || (FF = 1);
              const iF = this._getSamplingParameters(FF, sF);
              1 !== cF || this._caps.textureFloat || (cF = 0, LF.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), IF = IF && this._caps.supportSRGBBuffers && (this.Lz > 1 || this.isWebGPU);
              const bF = this.Lz > 1,
                oF = RF[bF ? "COLOR_ATTACHMENT" + aF : "COLOR_ATTACHMENT" + aF + "_WEBGL"];
              if (CF.push(oF), -1 === AF || VF) continue;
              const zF = new Dc.e(this, 6);
              DF[aF] = zF, RF.activeTexture(RF["TEXTURE" + aF]), RF.bindTexture(AF, zF._hardwareTexture.underlyingResource), RF.texParameteri(AF, RF.TEXTURE_MAG_FILTER, iF.mag), RF.texParameteri(AF, RF.TEXTURE_MIN_FILTER, iF.min), RF.texParameteri(AF, RF.TEXTURE_WRAP_S, RF.CLAMP_TO_EDGE), RF.texParameteri(AF, RF.TEXTURE_WRAP_T, RF.CLAMP_TO_EDGE);
              const BF = this._getRGBABufferInternalSizedFormat(cF, KF, IF),
                pF = this._getInternalFormat(KF),
                fF = this._getWebGLTextureType(cF);
              if (!bF || 35866 !== AF && 32879 !== AF)
                if (34067 === AF) {
                  for (let FF = 0; FF < 6; FF++) RF.texImage2D(RF.TEXTURE_CUBE_MAP_POSITIVE_X + FF, 0, BF, MF, eF, 0, pF, fF, null);
                  zF.isCube = !0
                } else RF.texImage2D(RF.TEXTURE_2D, 0, BF, MF, eF, 0, pF, fF, null);
              else 35866 === AF ? zF.is2DArray = !0 : zF.is3D = !0, zF.baseDepth = zF.depth = uF, RF.texImage3D(AF, 0, BF, MF, eF, uF, 0, pF, fF, null);
              sF && RF.generateMipmap(AF), this._bindTextureDirectly(AF, null), zF.baseWidth = MF, zF.baseHeight = eF, zF.width = MF, zF.height = eF, zF.isReady = !0, zF.samples = 1, zF.generateMipMaps = sF, zF.samplingMode = FF, zF.type = cF, zF._useSRGBBuffer = IF, zF.format = KF, zF.label = SF[aF] ?? tF.label + "-Texture" + aF, this._internalTexturesCache.push(zF)
            }
            if (iF && this._caps.depthTextureExtension && !VF) {
              const FF = new Dc.e(this, 14);
              let cF = 5,
                KF = RF.DEPTH_COMPONENT16,
                AF = RF.DEPTH_COMPONENT,
                uF = RF.UNSIGNED_SHORT,
                iF = RF.DEPTH_ATTACHMENT;
              this.Lz < 2 ? KF = RF.DEPTH_COMPONENT : 14 === IF ? (cF = 1, uF = RF.FLOAT, KF = RF.DEPTH_COMPONENT32F) : 18 === IF ? (cF = 0, uF = RF.FLOAT_32_UNSIGNED_INT_24_8_REV, KF = RF.DEPTH32F_STENCIL8, AF = RF.DEPTH_STENCIL, iF = RF.DEPTH_STENCIL_ATTACHMENT) : 16 === IF ? (cF = 0, uF = RF.UNSIGNED_INT, KF = RF.DEPTH_COMPONENT24, iF = RF.DEPTH_ATTACHMENT) : 13 !== IF && 17 !== IF || (cF = 12, uF = RF.UNSIGNED_INT_24_8, KF = RF.DEPTH24_STENCIL8, AF = RF.DEPTH_STENCIL, iF = RF.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(RF.TEXTURE_2D, FF, !0), RF.texParameteri(RF.TEXTURE_2D, RF.TEXTURE_MAG_FILTER, RF.NEAREST), RF.texParameteri(RF.TEXTURE_2D, RF.TEXTURE_MIN_FILTER, RF.NEAREST), RF.texParameteri(RF.TEXTURE_2D, RF.TEXTURE_WRAP_S, RF.CLAMP_TO_EDGE), RF.texParameteri(RF.TEXTURE_2D, RF.TEXTURE_WRAP_T, RF.CLAMP_TO_EDGE), RF.texImage2D(RF.TEXTURE_2D, 0, KF, MF, eF, 0, AF, uF, null), RF.framebufferTexture2D(RF.FRAMEBUFFER, iF, RF.TEXTURE_2D, FF._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(RF.TEXTURE_2D, null), tF._depthStencilTexture = FF, tF._depthStencilTextureWithStencil = xF, FF.baseWidth = MF, FF.baseHeight = eF, FF.width = MF, FF.height = eF, FF.isReady = !0, FF.samples = 1, FF.generateMipMaps = sF, FF.samplingMode = 1, FF.format = IF, FF.type = cF, FF.label = tF.label + "-DepthStencil", DF[bF] = FF, this._internalTexturesCache.push(FF)
            }
            if (tF.setTextures(DF), KF && RF.drawBuffers(CF), this._bindUnboundFramebuffer(pF), tF.setLayerAndFaceIndices(BF, zF), this.resetTextureCache(), VF) {
              if (oF > 1) {
                const FF = RF.createFramebuffer();
                if (!FF) throw new Error("Unable to create multi sampled framebuffer");
                tF._samples = oF, tF._MSAAFramebuffer = FF, bF > 0 && KF && (this._bindUnboundFramebuffer(FF), RF.drawBuffers(CF), this._bindUnboundFramebuffer(pF))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(tF, oF, KF);
            return tF
          }, Lc.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(FF, cF) {
            let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Lz < 2 || !FF) return 1;
            if (FF.samples === cF) return cF;
            const KF = this._gl;
            cF = Math.min(cF, this.getCaps().maxMSAASamples), FF._depthStencilBuffer && (KF.deleteRenderbuffer(FF._depthStencilBuffer), FF._depthStencilBuffer = null), FF._MSAAFramebuffer && (KF.deleteFramebuffer(FF._MSAAFramebuffer), FF._MSAAFramebuffer = null);
            const sF = FF._attachments.length;
            for (let uF = 0; uF < sF; uF++) {
              const cF = FF.textures[uF]._hardwareTexture;
              cF?.releaseMSAARenderBuffers()
            }
            if (cF > 1 && "function" === typeof KF.renderbufferStorageMultisample) {
              const AF = KF.createFramebuffer();
              if (!AF) throw new Error("Unable to create multi sampled framebuffer");
              FF._MSAAFramebuffer = AF, this._bindUnboundFramebuffer(AF);
              const uF = [];
              for (let IF = 0; IF < sF; IF++) {
                const sF = FF.textures[IF],
                  AF = sF._hardwareTexture,
                  iF = KF[this.Lz > 1 ? "COLOR_ATTACHMENT" + IF : "COLOR_ATTACHMENT" + IF + "_WEBGL"],
                  bF = this._createRenderBuffer(sF.width, sF.height, cF, -1, this._getRGBABufferInternalSizedFormat(sF.type, sF.format, sF._useSRGBBuffer), iF);
                if (!bF) throw new Error("Unable to create multi sampled framebuffer");
                AF.addMSAARenderBuffer(bF), sF.samples = cF, uF.push(iF)
              }
              IF && KF.drawBuffers(uF)
            } else this._bindUnboundFramebuffer(FF._framebuffer);
            const AF = FF._depthStencilTexture ? FF._depthStencilTexture.format : void 0;
            return FF._depthStencilBuffer = this._setupFramebufferDepthAttachments(FF._generateStencilBuffer, FF._generateDepthBuffer, FF.width, FF.height, cF, AF), this._bindUnboundFramebuffer(null), FF._samples = cF, cF
          }, Lc.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(FF) {
            const cF = FF,
              IF = this._gl;
            if (cF.isMulti)
              for (let KF = 0; KF < cF._attachments.length; KF++) {
                const FF = cF.textures[KF];
                !FF?.generateMipMaps || FF?.isCube || FF?.is3D || (this._bindTextureDirectly(IF.TEXTURE_2D, FF, !0), IF.generateMipmap(IF.TEXTURE_2D), this._bindTextureDirectly(IF.TEXTURE_2D, null))
              }
          }, Lc.ThinEngine.prototype.resolveMultiFramebuffer = function(FF) {
            const cF = FF,
              IF = this._gl;
            if (!cF._MSAAFramebuffer || !cF.isMulti) return;
            let KF = cF.resolveMSAAColors ? IF.COLOR_BUFFER_BIT : 0;
            KF |= cF._generateDepthBuffer && cF.resolveMSAADepth ? IF.DEPTH_BUFFER_BIT : 0, KF |= cF._generateStencilBuffer && cF.resolveMSAAStencil ? IF.STENCIL_BUFFER_BIT : 0;
            const sF = cF._attachments,
              AF = sF.length;
            IF.bindFramebuffer(IF.READ_FRAMEBUFFER, cF._MSAAFramebuffer), IF.bindFramebuffer(IF.DRAW_FRAMEBUFFER, cF._framebuffer);
            for (let uF = 0; uF < AF; uF++) {
              const FF = cF.textures[uF];
              for (let cF = 0; cF < AF; cF++) sF[cF] = IF.NONE;
              sF[uF] = IF[this.Lz > 1 ? "COLOR_ATTACHMENT" + uF : "COLOR_ATTACHMENT" + uF + "_WEBGL"], IF.readBuffer(sF[uF]), IF.drawBuffers(sF), IF.blitFramebuffer(0, 0, FF.width, FF.height, 0, 0, FF.width, FF.height, KF, IF.NEAREST)
            }
            for (let uF = 0; uF < AF; uF++) sF[uF] = IF[this.Lz > 1 ? "COLOR_ATTACHMENT" + uF : "COLOR_ATTACHMENT" + uF + "_WEBGL"];
            IF.drawBuffers(sF), IF.bindFramebuffer(this._gl.FRAMEBUFFER, cF._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = AF;
        const GF = [],
          kF = [],
          QF = [],
          YF = [],
          zF = [],
          BF = [],
          JF = [],
          SF = [];
        this._initTypes(IF, GF, kF, QF, YF, zF, BF, JF, SF, sF);
        const VF = !sF || void 0 === sF.generateDepthBuffer || sF.generateDepthBuffer,
          tF = !(!sF || void 0 === sF.generateStencilBuffer) && sF.generateStencilBuffer,
          RF = sF && sF.samples ? sF.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: kF,
          generateMipMaps: uF,
          generateDepthBuffer: VF,
          generateStencilBuffer: tF,
          generateDepthTexture: iF,
          depthTextureFormat: bF,
          types: GF,
          woF: IF,
          useSRGBBuffers: QF,
          samples: RF,
          formats: YF,
          targetTypes: zF,
          faceIndex: BF,
          layerIndex: JF,
          layerCounts: SF,
          labels: AF,
          label: FF
        }, this._count = IF, this._drawOnlyOnFirstAttachmentByDefault = rF, IF > 0 && (this._createInternalTextures(), this._createTextures(AF))
      }
      _initTypes(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        for (let rF = 0; rF < FF; rF++) oF && oF.types && void 0 !== oF.types[rF] ? cF.push(oF.types[rF]) : cF.push(oF && oF.defaultType ? oF.defaultType : 0), oF && oF.samplingModes && void 0 !== oF.samplingModes[rF] ? IF.push(oF.samplingModes[rF]) : IF.push(xF.e.BILINEAR_SAMPLINGMODE), oF && oF.useSRGBBuffers && void 0 !== oF.useSRGBBuffers[rF] ? KF.push(oF.useSRGBBuffers[rF]) : KF.push(!1), oF && oF.formats && void 0 !== oF.formats[rF] ? sF.push(oF.formats[rF]) : sF.push(5), oF && oF.targetTypes && void 0 !== oF.targetTypes[rF] ? AF.push(oF.targetTypes[rF]) : AF.push(3553), oF && oF.faceIndex && void 0 !== oF.faceIndex[rF] ? uF.push(oF.faceIndex[rF]) : uF.push(0), oF && oF.layerIndex && void 0 !== oF.layerIndex[rF] ? iF.push(oF.layerIndex[rF]) : iF.push(0), oF && oF.layerCounts && void 0 !== oF.layerCounts[rF] ? bF.push(oF.layerCounts[rF]) : bF.push(1)
      }
      _createInternaTextureIndexMapping() {
        const FF = {},
          cF = [];
        if (!this._renderTarget) return cF;
        const IF = this._renderTarget.textures;
        for (let KF = 0; KF < IF.length; KF++) {
          const sF = IF[KF];
          if (!sF) continue;
          const AF = FF[sF.uniqueId];
          void 0 !== AF ? cF[KF] = AF : FF[sF.uniqueId] = KF
        }
        return cF
      }
      _rebuild() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || FF) return;
        const KF = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), cF && (this._releaseTextures(), this._createTextures(IF));
        const sF = this._renderTarget.textures;
        for (let AF = 0; AF < sF.length; AF++) {
          const FF = this._textures[AF];
          void 0 !== KF[AF] && this._renderTarget.setTexture(sF[KF[AF]], AF), FF._texture = sF[AF], FF._texture && (FF._noMipmap = !FF._texture.useMipMaps, FF._useSRGBBuffer = FF._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let FF = 0; FF < this._textures.length; FF++) this._textures[FF]._texture = null, this._textures[FF].dispose()
      }
      _createTextures(FF) {
        const cF = this._renderTarget.textures;
        this._textures = [];
        for (let IF = 0; IF < cF.length; IF++) {
          const KF = new xF.e(null, this.vN());
          FF?.[IF] && (KF.name = FF[IF]), KF._texture = cF[IF], KF._texture && (KF._noMipmap = !KF._texture.useMipMaps, KF._useSRGBBuffer = KF._texture._useSRGBBuffer), this._textures.push(KF)
        }
      }
      setInternalTexture(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === cF && (this._texture = FF), this.renderTarget.setTexture(FF, cF, IF), this.textures[cF] || (this.textures[cF] = new xF.e(null, this.vN()), this.textures[cF].name = this._textureNames?.[cF] ?? this.textures[cF].name), this.textures[cF]._texture = FF, this.textures[cF]._noMipmap = !FF.useMipMaps, this.textures[cF]._useSRGBBuffer = FF._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[cF] = FF.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[cF] = FF.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[cF] = FF._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[cF])) {
          let IF;
          IF = FF.is2DArray ? 35866 : FF.isCube ? 34067 : FF.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[cF] = IF
        }
      }
      setLayerAndFaceIndex(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[FF] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[FF] = cF), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[FF] = IF), this.renderTarget.setLayerAndFaceIndex(FF, cF, IF))
      }
      setLayerAndFaceIndices(FF, cF) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = FF, this._multiRenderTargetOptions.faceIndex = cF, this.renderTarget.setLayerAndFaceIndices(FF, cF))
      }
      get samples() {
        return this._samples
      }
      set samples(FF) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(FF) : this._samples = FF
      }
      resize(FF) {
        this._processSizeParameter(FF), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(FF, cF, IF) {
        this._multiRenderTargetOptions.woF = FF, this._count = FF;
        const KF = [],
          sF = [],
          AF = [],
          uF = [],
          iF = [],
          bF = [],
          oF = [],
          rF = [];
        this._textureNames = IF, this._initTypes(FF, KF, sF, AF, uF, iF, bF, oF, rF, cF), this._multiRenderTargetOptions.types = KF, this._multiRenderTargetOptions.samplingModes = sF, this._multiRenderTargetOptions.useSRGBBuffers = AF, this._multiRenderTargetOptions.formats = uF, this._multiRenderTargetOptions.targetTypes = iF, this._multiRenderTargetOptions.faceIndex = bF, this._multiRenderTargetOptions.layerIndex = oF, this._multiRenderTargetOptions.layerCounts = rF, this._multiRenderTargetOptions.labels = IF, this._rebuild(!1, !0, IF)
      }
      _unbindFrameBuffer(FF, cF) {
        this._renderTarget && FF.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(cF)
        }))
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), FF ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const FF = this._renderTarget?.textures;
        if (FF) {
          for (let cF = FF.length - 1; cF >= 0; cF--) this._textures[cF]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var Tc = IF(43620);
    class dc {
      constructor(FF) {
        this.name = Tc.d.NAME_GEOMETRYBUFFERRENDERER, this.bB = FF
      }
      register() {
        this.bB._gatherRenderTargetsStage.registerStep(Tc.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(FF) {
        this.bB._geometryBufferRenderer && FF.push(this.bB._geometryBufferRenderer.getGBuffer())
      }
    }
    let Xc = !1;
    var yc;
    ! function(FF) {
      FF[FF.Small = 0] = "Small", FF[FF.Medium = 1] = "Medium", FF[FF.Large = 2] = "Large", FF[FF.ExtraLarge = 3] = "ExtraLarge"
    }(yc || (yc = {}));
    const lc = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      Hc = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Oc {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(FF) {
        if (FF && this._enableMeshBlendTag && !this._scene.gY().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = FF
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(FF) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = FF, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(FF, cF) {
        FF === Oc.POSITION_TEXTURE_TYPE ? (this._positionIndex = cF, this._enablePosition = !0) : FF === Oc.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = cF, this._enableVelocity = !0) : FF === Oc.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = cF, this._enableVelocityLinear = !0) : FF === Oc.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = cF, this._enableReflectivity = !0) : FF === Oc.DEPTH_TEXTURE_TYPE ? (this._depthIndex = cF, this._enableDepth = !0) : FF === Oc.NORMAL_TEXTURE_TYPE ? (this._normalIndex = cF, this._enableNormal = !0) : FF === Oc.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = cF, this._enableScreenspaceDepth = !0) : FF === Oc.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = cF, this._enableIrradiance = !0) : FF === Oc.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = cF, this._enableObjectId = !0) : FF === Oc.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = cF, this._enableMeshBlendTag = !0)
      }
      _setAttachments(FF) {
        this._attachmentsFromPrePass = FF
      }
      _linkInternalTexture(FF) {
        this._multiRenderTarget.setInternalTexture(FF, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(FF) {
        this._multiRenderTarget.renderList = FF
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(FF) {
        switch (FF) {
          case Oc.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Oc.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Oc.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Oc.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Oc.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Oc.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Oc.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Oc.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Oc.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Oc.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(FF) {
        this._enableDepth = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(FF) {
        this._enableNormal = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(FF) {
        this._enablePosition = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(FF) {
        this._enableVelocity = FF, FF || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = FF
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(FF) {
        this._enableVelocityLinear = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(FF) {
        this._enableReflectivity = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(FF) {
        this._enableScreenspaceDepth = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(FF) {
        this._enableIrradiance = FF, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(FF) {
        if (FF && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (FF && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (FF && !this._enableObjectId && !this._linkedWithPrePass) {
          const FF = this._scene.gY(),
            cF = Math.min(FF.getCaps().maxDrawBuffers ?? 1, 8),
            IF = this._assignRenderTargetIndices()[0] + 1;
          if (FF.getCaps().drawBuffersExtension && IF > cF) throw new Error(`GeometryBufferRenderer: ${IF} color attachments were requested, but this engine supports at most ${cF}`)
        }
        this._enableObjectId = FF, FF || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(FF) {
        if (this._enableMeshBlendTag !== FF) {
          if (FF) {
            const FF = this._scene.gY();
            if (! function(FF) {
                return "NATIVE" !== FF.shaderPlatformName && (FF.isWebGPU || 2 === FF.Lz)
              }(FF)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !FF.isWebGPU && !FF.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const cF = Math.min(FF.getCaps().maxDrawBuffers ?? 1, 8),
                IF = this._assignRenderTargetIndices()[0] + 1;
              if (FF.getCaps().drawBuffersExtension && IF > cF) throw new Error(`GeometryBufferRenderer: ${IF} color attachments were requested, but this engine supports at most ${cF}`)
            }
          }
          this._enableMeshBlendTag = FF, FF || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get bB() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        var sF;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new ZF.e(0, 0, 0, 0), this._clearDepthColor = new ZF.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = FF, this._ratioOrDimensions = cF, this._useUbo = FF.gY().supportsUniformBuffers, this._depthFormat = IF, this._textureTypesAndFormats = KF || {}, this._initShaderSourceAsync(), sF = Oc, Xc || (Xc = !0, Object.defineProperty(yF.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(FF) {
            FF && FF.isSupported && (this._geometryBufferRenderer = FF)
          },
          enumerable: !0,
          configurable: !0
        }), yF.g.prototype.enableGeometryBufferRenderer = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            IF = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new sF(this, FF, cF, IF), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, yF.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, sF._SceneComponentInitialization = FF => {
          let cF = FF._getComponent(Tc.d.NAME_GEOMETRYBUFFERRENDERER);
          cF || (cF = new dc(FF), FF.cuF(cF))
        }), Oc._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.gY().isWebGPU && !Oc.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([IF.e(689).then((() => IF(67606))), Promise.all([IF.e(688), IF.e(700)]).then((() => IF(67613)))])) : await Promise.all([IF.e(672).then((() => IF(67618))), IF.e(671).then((() => IF(67627)))]), this._shadersLoaded = !0
      }
      isReady(FF, cF) {
        if (!this._shadersLoaded) return !1;
        const IF = FF.Kz();
        if (IF && IF.disableDepthWrite) return !1;
        if (function(FF) {
            return FF._isGaussianSplatting || "GaussianSplattingMesh" === (cF = FF.getClassName()) || "GaussianSplattingStream" === cF;
            var cF
          }(FF.getMesh())) return !1;
        const KF = [],
          sF = [HF.o.PositionKind],
          AF = FF.getMesh();
        AF.isVerticesDataPresent(HF.o.NormalKind) && (KF.push("#define HAS_NORMAL_ATTRIBUTE"), sF.push(HF.o.NormalKind));
        let uF = !1,
          iF = !1;
        if (IF) {
          let FF = !1;
          if (IF.needAlphaTestingForMesh(AF) && IF.getAlphaTestTexture() && (KF.push("#define ALPHATEST"), KF.push(`#define ALPHATEST_UV${IF.getAlphaTestTexture().coordinatesIndex+1}`), FF = !0), (IF.bumpTexture || IF.normalTexture || IF.geometryNormalTexture) && EF.e.BumpTextureEnabled) {
            const cF = IF.bumpTexture || IF.normalTexture || IF.geometryNormalTexture;
            KF.push("#define BUMP"), KF.push(`#define BUMP_UV${cF.coordinatesIndex+1}`), FF = !0
          }
          if (this._enableReflectivity) {
            let cF = !1;
            if ("PBRMetallicRoughnessMaterial" === IF.getClassName()) IF.metallicRoughnessTexture && (KF.push("#define ORMTEXTURE"), KF.push(`#define REFLECTIVITY_UV${IF.metallicRoughnessTexture.coordinatesIndex+1}`), KF.push("#define METALLICWORKFLOW"), FF = !0, cF = !0), null != IF.metallic && (KF.push("#define METALLIC"), KF.push("#define METALLICWORKFLOW"), cF = !0), null != IF.roughness && (KF.push("#define ROUGHNESS"), KF.push("#define METALLICWORKFLOW"), cF = !0), cF && (IF.baseTexture && (KF.push("#define ALBEDOTEXTURE"), KF.push(`#define ALBEDO_UV${IF.baseTexture.coordinatesIndex+1}`), IF.baseTexture.gammaSpace && KF.push("#define GAMMAALBEDO"), FF = !0), IF.baseColor && KF.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === IF.getClassName()) IF.specularGlossinessTexture ? (KF.push("#define SPECULARGLOSSINESSTEXTURE"), KF.push(`#define REFLECTIVITY_UV${IF.specularGlossinessTexture.coordinatesIndex+1}`), FF = !0, IF.specularGlossinessTexture.gammaSpace && KF.push("#define GAMMAREFLECTIVITYTEXTURE")) : IF.specularColor && KF.push("#define REFLECTIVITYCOLOR"), null != IF.glossiness && KF.push("#define GLOSSINESS");
            else if ("PBRMaterial" === IF.getClassName()) IF.metallicTexture && (KF.push("#define ORMTEXTURE"), KF.push(`#define REFLECTIVITY_UV${IF.metallicTexture.coordinatesIndex+1}`), KF.push("#define METALLICWORKFLOW"), FF = !0, cF = !0), null != IF.metallic && (KF.push("#define METALLIC"), KF.push("#define METALLICWORKFLOW"), cF = !0), null != IF.roughness && (KF.push("#define ROUGHNESS"), KF.push("#define METALLICWORKFLOW"), cF = !0), cF ? (IF.albedoTexture && (KF.push("#define ALBEDOTEXTURE"), KF.push(`#define ALBEDO_UV${IF.albedoTexture.coordinatesIndex+1}`), IF.albedoTexture.gammaSpace && KF.push("#define GAMMAALBEDO"), FF = !0), IF.albedoColor && KF.push("#define ALBEDOCOLOR")) : (IF.reflectivityTexture ? (KF.push("#define SPECULARGLOSSINESSTEXTURE"), KF.push(`#define REFLECTIVITY_UV${IF.reflectivityTexture.coordinatesIndex+1}`), IF.reflectivityTexture.gammaSpace && KF.push("#define GAMMAREFLECTIVITYTEXTURE"), FF = !0) : IF.reflectivityColor && KF.push("#define REFLECTIVITYCOLOR"), null != IF.microSurface && KF.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === IF.getClassName()) IF.specularTexture && (KF.push("#define REFLECTIVITYTEXTURE"), KF.push(`#define REFLECTIVITY_UV${IF.specularTexture.coordinatesIndex+1}`), IF.specularTexture.gammaSpace && KF.push("#define GAMMAREFLECTIVITYTEXTURE"), FF = !0), IF.specularColor && KF.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === IF.getClassName()) {
              const cF = IF;
              KF.push("#define METALLIC"), KF.push("#define ROUGHNESS"), cF._useRoughnessFromMetallicTextureGreen && cF.baseMetalnessTexture ? (KF.push("#define ORMTEXTURE"), KF.push(`#define REFLECTIVITY_UV${cF.baseMetalnessTexture.coordinatesIndex+1}`), FF = !0) : cF.baseMetalnessTexture ? (KF.push("#define METALLIC_TEXTURE"), KF.push(`#define METALLIC_UV${cF.baseMetalnessTexture.coordinatesIndex+1}`), FF = !0) : cF.specularRoughnessTexture && (KF.push("#define ROUGHNESS_TEXTURE"), KF.push(`#define ROUGHNESS_UV${cF.specularRoughnessTexture.coordinatesIndex+1}`), FF = !0), cF.baseColorTexture && (KF.push("#define ALBEDOTEXTURE"), KF.push(`#define ALBEDO_UV${cF.baseColorTexture.coordinatesIndex+1}`), cF.baseColorTexture.gammaSpace && KF.push("#define GAMMAALBEDO"), FF = !0), cF.baseColor && KF.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (KF.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === IF.getClassName())) {
            const cF = IF;
            cF.subsurfaceWeight > 0 && cF.subsurfaceWeightTexture && (KF.push("#define SUBSURFACE_WEIGHT"), KF.push(`#define SUBSURFACEWEIGHT_UV${cF.subsurfaceWeightTexture.coordinatesIndex+1}`), FF = !0), cF.transmissionWeight > 0 && cF.transmissionWeightTexture && (KF.push("#define TRANSMISSION_WEIGHT"), KF.push(`#define TRANSMISSIONWEIGHT_UV${cF.transmissionWeightTexture.coordinatesIndex+1}`), FF = !0)
          }
          FF && (KF.push("#define NEED_UV"), AF.isVerticesDataPresent(HF.o.UVKind) && (sF.push(HF.o.UVKind), KF.push("#define UV1"), uF = !0), AF.isVerticesDataPresent(HF.o.UV2Kind) && (sF.push(HF.o.UV2Kind), KF.push("#define UV2"), iF = !0))
        }
        if (this._enableDepth && (KF.push("#define DEPTH"), KF.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (KF.push("#define NORMAL"), KF.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (KF.push("#define POSITION"), KF.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (KF.push("#define VELOCITY"), KF.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(AF) && KF.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (KF.push("#define VELOCITY_LINEAR"), KF.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(AF) && KF.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (KF.push("#define REFLECTIVITY"), KF.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (KF.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), KF.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          KF.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), KF.push("#define IRRADIANCE");
          const FF = this._scene;
          if (FF.environmentTexture) {
            const cF = {};
            let sF = !1,
              AF = 0;
            "OpenPBRMaterial" !== IF.getClassName() && "StandardMaterial" !== IF.getClassName() && "PBRMetallicRoughnessMaterial" !== IF.getClassName() && "PBRSpecularGlossinessMaterial" !== IF.getClassName() && "PBRMaterial" !== IF.getClassName() || (sF = !!IF.realtimeFiltering, AF = IF.realtimeFilteringQuality || 0), (0, WF.db)(FF, FF.environmentTexture, cF, sF, AF, !0);
            for (const FF in cF) cF[FF] && KF.push("#define " + FF);
            cF.USEIRRADIANCEMAP || KF.push("#define SPHERICAL_HARMONICS");
            const uF = FF.postProcessRenderPipelineManager.supportedPipelines.find((FF => "IBLShadowsRenderPipeline" === FF.getClassName()));
            if (uF) {
              const FF = uF;
              FF._getAccumulatedTexture() && (KF.push("#define IBL_SHADOW_TEXTURE"), FF.coloredShadows && KF.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (KF.push("#define OBJECT_ID"), KF.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (KF.push("#define MESH_BLEND_TAG"), KF.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && KF.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && KF.push("#define ENCODE_NORMAL"), AF.useBones && AF.computeBonesUsingShaders && AF.skeleton ? (sF.push(HF.o.MatricesIndicesKind), sF.push(HF.o.MatricesWeightsKind), AF.numBoneInfluencers > 4 && (sF.push(HF.o.MatricesIndicesExtraKind), sF.push(HF.o.MatricesWeightsExtraKind)), KF.push("#define NUM_BONE_INFLUENCERS " + AF.numBoneInfluencers), KF.push("#define BONETEXTURE " + AF.skeleton.isUsingTextureForMatrices), KF.push("#define BonesPerMesh " + (AF.skeleton.bones.length + 1))) : (KF.push("#define NUM_BONE_INFLUENCERS 0"), KF.push("#define BONETEXTURE false"), KF.push("#define BonesPerMesh 0"));
        const bF = AF.morphTargetManager ? (0, WF.Z)(AF.morphTargetManager, KF, sF, AF, !0, !0, !1, uF, iF, !1) : 0;
        cF && (KF.push("#define INSTANCES"), (0, WF.Bb)(sF, this._enableVelocity || this._enableVelocityLinear), FF.getRenderingMesh().hasThinInstances && KF.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? KF.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : KF.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, rc.q)(IF, this._scene, KF);
        const oF = this._scene.gY(),
          rF = FF._getDrawWrapper(void 0, !0),
          GF = rF.defines,
          kF = KF.join("\n");
        return GF !== kF && rF.setEffect(oF.createEffect("geometry", {
          attributes: sF,
          uniformsNames: Hc,
          samplers: lc,
          defines: kF,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: bF
          },
          shaderLanguage: this.shaderLanguage
        }, oF), kF), rF.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(FF) {
        if (this._enableObjectId && 1 !== FF) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== FF) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = FF
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.gY().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.bB.gY()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.bB.gY().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const FF = [],
          cF = [];
        let IF = 0;
        return this._enableDepth && (this._depthIndex = IF, IF++, FF.push("gBuffer_Depth"), cF.push(this._textureTypesAndFormats[Oc.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = IF, IF++, FF.push("gBuffer_Normal"), cF.push(this._textureTypesAndFormats[Oc.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = IF, IF++, FF.push("gBuffer_Position"), cF.push(this._textureTypesAndFormats[Oc.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = IF, IF++, FF.push("gBuffer_Velocity"), cF.push(this._textureTypesAndFormats[Oc.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = IF, IF++, FF.push("gBuffer_VelocityLinear"), cF.push(this._textureTypesAndFormats[Oc.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = IF, IF++, FF.push("gBuffer_Reflectivity"), cF.push(this._textureTypesAndFormats[Oc.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = IF, IF++, FF.push("gBuffer_ScreenspaceDepth"), cF.push(this._textureTypesAndFormats[Oc.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = IF, IF++, FF.push("gBuffer_Irradiance"), cF.push(this._textureTypesAndFormats[Oc.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = IF, IF++, FF.push("gBuffer_ObjectId"), cF.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = IF, IF++, FF.push("gBuffer_MeshBlendTag"), cF.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [IF, FF, cF]
      }
      _createRenderTargets() {
        const FF = this._scene.gY(),
          [cF, IF, KF] = this._assignRenderTargetIndices(),
          sF = Math.min(FF.getCaps().maxDrawBuffers ?? 1, 8);
        if (FF.getCaps().drawBuffersExtension && cF > sF) throw new Error(`GeometryBufferRenderer: ${cF} color attachments were requested, but this engine supports at most ${sF}`);
        let uF = 0;
        FF._caps.textureFloat && FF._caps.textureFloatLinearFiltering ? uF = 1 : FF._caps.textureHalfFloat && FF._caps.textureHalfFloatLinearFiltering && (uF = 2);
        const iF = this._getRenderTargetDimensions(),
          bF = [],
          oF = [],
          rF = [];
        for (const AF of KF) AF ? (bF.push(AF.textureType), oF.push(AF.textureFormat), rF.push(AF.samplingMode ?? 2)) : (bF.push(uF), oF.push(5), rF.push(2));
        if (this._normalsAreUnsigned = 11 === bF[Oc.NORMAL_TEXTURE_TYPE] || 13 === bF[Oc.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new Pc("gBuffer", iF, cF, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: bF,
            formats: oF,
            samplingModes: rF,
            depthTextureFormat: this._depthFormat
          }, IF.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = xF.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = xF.e.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const GF = [!0],
          kF = [!1],
          QF = [!0];
        for (let AF = 1; AF < cF; ++AF) GF.push(!0), QF.push(!1), kF.push(!0);
        const YF = FF.buildTextureLayout(GF),
          zF = FF.buildTextureLayout(kF),
          BF = FF.buildTextureLayout(QF);
        this._multiRenderTarget.onClearObservable.add((FF => {
          const cF = this.useSpecificClearForDepthTexture ? zF : YF;
          FF.clearAttachments(this._clearColor, cF, !0, !0, !0), this.useSpecificClearForDepthTexture && FF.clearAttachments(this._clearDepthColor, BF, !0, !1, !1), FF.bindAttachments(YF)
        })), this._resizeObserver = FF.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const JF = FF => {
          const cF = FF.getRenderingMesh(),
            IF = FF.getEffectiveMesh(),
            KF = this._scene,
            sF = KF.gY(),
            uF = FF.Kz();
          if (!uF) return;
          if (IF._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[IF.uniqueId] && (this._previousTransformationMatrices[IF.uniqueId] = {
              NG: lF.e.Identity(),
              viewProjection: KF.getTransformMatrix()
            }, cF.skeleton)) {
            const FF = cF.skeleton.getTransformMatrices(cF);
            this._previousBonesTransformationMatrices[cF.uniqueId] = this._copyBonesTransformationMatrices(FF, new Float32Array(FF.length))
          }
          const iF = cF._getInstancesRenderList(FF._id, !!FF.getReplacementMesh());
          if (iF.mustReturn) return;
          const bF = sF.getCaps().instancedArrays && (null !== iF.visibleInstances[FF._id] || cF.hasThinInstances),
            oF = IF.getWorldMatrix();
          if (this.isReady(FF, bF)) {
            const rF = FF._getDrawWrapper();
            if (!rF) return;
            const GF = rF.effect;
            let kF;
            sF.enableEffect(rF), bF || cF._bind(FF, GF, uF.fillMode), this._useUbo ? ((0, WF.D)(GF, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (GF.setMatrix("viewProjection", KF.getTransformMatrix()), GF.setMatrix("view", KF.getViewMatrix()), this._scene.bindEyePosition(GF, "vEyePosition"));
            if (cF._instanceDataStorage.isFrozen || !uF.backFaceCulling && null === uF.sideOrientation) kF = cF._effectiveSideOrientation;
            else {
              const FF = IF._getWorldMatrixDeterminant();
              kF = uF._getEffectiveOrientation(cF), FF < 0 && (kF = kF === AF.c.ClockWiseSideOrientation ? AF.c.CounterClockWiseSideOrientation : AF.c.ClockWiseSideOrientation)
            }
            if (uF._preBind(rF, kF), uF.needAlphaTestingForMesh(IF)) {
              const FF = uF.getAlphaTestTexture();
              FF && (GF.setTexture("diffuseSampler", FF), GF.setMatrix("diffuseMatrix", FF.getTextureMatrix()), GF.setFloat("alphaCutOff", uF.alphaCutOff ?? .4))
            }
            if ((uF.bumpTexture || uF.normalTexture || uF.geometryNormalTexture) && KF.gY().getCaps().standardDerivatives && EF.e.BumpTextureEnabled) {
              const FF = uF.bumpTexture || uF.normalTexture || uF.geometryNormalTexture;
              GF.setFloat3("vBumpInfos", FF.coordinatesIndex, 1 / FF.level, uF.parallaxScaleBias), GF.setMatrix("bumpMatrix", FF.getTextureMatrix()), GF.setTexture("bumpSampler", FF), GF.setFloat2("vTangentSpaceParams", uF.invertNormalMapX ? -1 : 1, uF.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === uF.getClassName()) null !== uF.metallicRoughnessTexture && (GF.setTexture("reflectivitySampler", uF.metallicRoughnessTexture), GF.setMatrix("reflectivityMatrix", uF.metallicRoughnessTexture.getTextureMatrix())), null !== uF.metallic && GF.setFloat("metallic", uF.metallic), null !== uF.roughness && GF.setFloat("glossiness", 1 - uF.roughness), null !== uF.baseTexture && (GF.setTexture("albedoSampler", uF.baseTexture), GF.setMatrix("albedoMatrix", uF.baseTexture.getTextureMatrix())), null !== uF.baseColor && GF.setColor3("albedoColor", uF.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === uF.getClassName()) null !== uF.specularGlossinessTexture ? (GF.setTexture("reflectivitySampler", uF.specularGlossinessTexture), GF.setMatrix("reflectivityMatrix", uF.specularGlossinessTexture.getTextureMatrix())) : null !== uF.specularColor && GF.setColor3("reflectivityColor", uF.specularColor), null !== uF.glossiness && GF.setFloat("glossiness", uF.glossiness);
            else if ("PBRMaterial" === uF.getClassName()) null !== uF.metallicTexture && (GF.setTexture("reflectivitySampler", uF.metallicTexture), GF.setMatrix("reflectivityMatrix", uF.metallicTexture.getTextureMatrix())), null !== uF.metallic && GF.setFloat("metallic", uF.metallic), null !== uF.roughness && GF.setFloat("glossiness", 1 - uF.roughness), null !== uF.roughness || null !== uF.metallic || null !== uF.metallicTexture ? (null !== uF.albedoTexture && (GF.setTexture("albedoSampler", uF.albedoTexture), GF.setMatrix("albedoMatrix", uF.albedoTexture.getTextureMatrix())), null !== uF.albedoColor && GF.setColor3("albedoColor", uF.albedoColor)) : (null !== uF.reflectivityTexture ? (GF.setTexture("reflectivitySampler", uF.reflectivityTexture), GF.setMatrix("reflectivityMatrix", uF.reflectivityTexture.getTextureMatrix())) : null !== uF.reflectivityColor && GF.setColor3("reflectivityColor", uF.reflectivityColor), null !== uF.microSurface && GF.setFloat("glossiness", uF.microSurface));
            else if ("StandardMaterial" === uF.getClassName()) null !== uF.specularTexture && (GF.setTexture("reflectivitySampler", uF.specularTexture), GF.setMatrix("reflectivityMatrix", uF.specularTexture.getTextureMatrix())), null !== uF.specularColor && GF.setColor3("reflectivityColor", uF.specularColor);
            else if ("OpenPBRMaterial" === uF.getClassName()) {
              const FF = uF;
              FF._useRoughnessFromMetallicTextureGreen && FF.baseMetalnessTexture ? (GF.setTexture("reflectivitySampler", FF.baseMetalnessTexture), GF.setMatrix("reflectivityMatrix", FF.baseMetalnessTexture.getTextureMatrix())) : FF.baseMetalnessTexture ? (GF.setTexture("metallicSampler", FF.baseMetalnessTexture), GF.setMatrix("metallicMatrix", FF.baseMetalnessTexture.getTextureMatrix())) : FF.specularRoughnessTexture && (GF.setTexture("roughnessSampler", FF.specularRoughnessTexture), GF.setMatrix("roughnessMatrix", FF.specularRoughnessTexture.getTextureMatrix())), GF.setFloat("metallic", FF.baseMetalness), GF.setFloat("glossiness", 1 - FF.specularRoughness), null !== FF.baseColorTexture && (GF.setTexture("albedoSampler", FF.baseColorTexture), GF.setMatrix("albedoMatrix", FF.baseColorTexture.getTextureMatrix())), null !== FF.baseColor && GF.setColor3("albedoColor", FF.baseColor)
            }
            if (this._enableIrradiance && KF.environmentTexture) {
              const FF = KF.environmentTexture,
                cF = KF.postProcessRenderPipelineManager.supportedPipelines.find((FF => "IBLShadowsRenderPipeline" === FF.getClassName()));
              if (cF) {
                const FF = cF._getAccumulatedTexture();
                FF && (GF.setTexture("iblShadowSampler", FF), GF.setFloat2("shadowTextureSize", FF.getSize().width, FF.getSize().height))
              }
              if (GF.setMatrix("reflectionMatrix", FF.getReflectionTextureMatrix()), GF.setFloat2("vReflectionInfos", FF.level * KF.iblIntensity, 0), GF.setTexture("reflectionSampler", FF), FF.irradianceTexture && (GF.setTexture("irradianceSampler", FF.irradianceTexture), FF.irradianceTexture._dominantDirection && GF.setVector3("vReflectionDominantDirection", FF.irradianceTexture._dominantDirection)), FF.sphericalPolynomial) {
                const cF = FF.sphericalPolynomial;
                if (cF.preScaledHarmonics) {
                  const FF = cF.preScaledHarmonics;
                  GF.setVector3("vSphericalL00", FF.l00), GF.setVector3("vSphericalL1_1", FF.l1_1), GF.setVector3("vSphericalL10", FF.l10), GF.setVector3("vSphericalL11", FF.l11), GF.setVector3("vSphericalL2_2", FF.l2_2), GF.setVector3("vSphericalL2_1", FF.l2_1), GF.setVector3("vSphericalL20", FF.l20), GF.setVector3("vSphericalL21", FF.l21), GF.setVector3("vSphericalL22", FF.l22)
                } else GF.setFloat3("vSphericalX", cF.x.x, cF.x.y, cF.x.z), GF.setFloat3("vSphericalY", cF.y.x, cF.y.y, cF.y.z), GF.setFloat3("vSphericalZ", cF.z.x, cF.z.y, cF.z.z), GF.setFloat3("vSphericalXX_ZZ", cF.xx.x - cF.zz.x, cF.xx.y - cF.zz.y, cF.xx.z - cF.zz.z), GF.setFloat3("vSphericalYY_ZZ", cF.yy.x - cF.zz.x, cF.yy.y - cF.zz.y, cF.yy.z - cF.zz.z), GF.setFloat3("vSphericalZZ", cF.zz.x, cF.zz.y, cF.zz.z), GF.setFloat3("vSphericalXY", cF.xy.x, cF.xy.y, cF.xy.z), GF.setFloat3("vSphericalYZ", cF.yz.x, cF.yz.y, cF.yz.z), GF.setFloat3("vSphericalZX", cF.zx.x, cF.zx.y, cF.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === uF.getClassName()) {
                const FF = uF;
                GF.setFloat("vSubsurfaceWeight", FF.subsurfaceWeight), FF.subsurfaceWeightTexture && (GF.setTexture("subsurfaceWeightSampler", FF.subsurfaceWeightTexture), GF.setMatrix("subsurfaceWeightMatrix", FF.subsurfaceWeightTexture.getTextureMatrix())), GF.setFloat("vTransmissionWeight", FF.transmissionWeight), FF.transmissionWeightTexture && (GF.setTexture("transmissionWeightSampler", FF.transmissionWeightTexture), GF.setMatrix("transmissionWeightMatrix", FF.transmissionWeightTexture.getTextureMatrix())), GF.setFloat("vTransmissionScatterAnisotropy", FF.transmissionScatterAnisotropy), GF.setFloat("vSubsurfaceScatterAnisotropy", FF.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, rc.i)(GF, uF, this._scene), cF.useBones && cF.computeBonesUsingShaders && cF.skeleton) {
              const FF = cF.skeleton;
              if (FF.isUsingTextureForMatrices && GF.getUniformIndex("boneTextureInfo") > -1) {
                const IF = FF.getTransformMatrixTexture(cF);
                GF.setTexture("boneSampler", IF), GF.setFloat2("boneTextureInfo", FF._textureWidth, FF._textureHeight)
              } else GF.setMatrices("mBones", cF.skeleton.getTransformMatrices(cF));
              (this._enableVelocity || this._enableVelocityLinear) && GF.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[cF.uniqueId])
            }
            if ((0, WF.A)(cF, GF), cF.morphTargetManager && cF.morphTargetManager.isUsingTextureForTargets && cF.morphTargetManager._bind(GF), (this._enableVelocity || this._enableVelocityLinear) && (GF.setMatrix("previousWorld", this._previousTransformationMatrices[IF.uniqueId].NG), GF.setMatrix("previousViewProjection", this._previousTransformationMatrices[IF.uniqueId].viewProjection)), this._enableObjectId) {
              let FF = cF.uniqueId;
              if (this.objectIdProvider) FF = (0, Qc.l)(cF, this.objectIdProvider);
              else if (FF > 16777215) throw new Error(`Invalid geometry object ID ${FF} for mesh "${cF.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              GF.setFloat("objectId", FF)
            }
            if (this._enableMeshBlendTag) {
              const FF = this.meshBlendTagProvider ? (0, Qc.h)(cF, this.meshBlendTagProvider) : cF.meshBlendingTag;
              GF.setInt("meshBlendTag", FF)
            }
            bF && cF.hasThinInstances && GF.setMatrix("world", oF), cF._processRendering(IF, FF, GF, uF.fillMode, iF, bF, ((FF, cF) => {
              FF || GF.setMatrix("world", cF)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[IF.uniqueId].NG = oF.clone(), this._previousTransformationMatrices[IF.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), cF.skeleton && this._copyBonesTransformationMatrices(cF.skeleton.getTransformMatrices(cF), this._previousBonesTransformationMatrices[IF.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (cF, IF, KF) => {
          if ((KF || 0 === IF) && cF.dL)
            for (let sF = 0; sF < cF.dL.length; ++sF) {
              const IF = cF.dL[sF],
                KF = IF.Kz(),
                AF = IF.getRenderingMesh();
              if (!KF) continue;
              const uF = AF._getInstancesRenderList(IF._id, !!IF.getReplacementMesh()),
                iF = FF.getCaps().instancedArrays && (null !== uF.visibleInstances[IF._id] || AF.hasThinInstances);
              if (!this.isReady(IF, iF)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (cF, IF, KF, sF) => {
          let AF;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.gY().bindAttachments(this._attachmentsFromPrePass)
          }
          if (sF.length) {
            for (FF.setColorWrite(!1), AF = 0; AF < sF.length; AF++) JF(sF.data[AF]);
            FF.setColorWrite(!0)
          }
          for (AF = 0; AF < cF.length; AF++) JF(cF.data[AF]);
          for (FF.setDepthWrite(!1), AF = 0; AF < IF.length; AF++) JF(IF.data[AF]);
          if (this.renderTransparentMeshes)
            for (AF = 0; AF < KF.length; AF++) JF(KF.data[AF]);
          FF.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const FF = this._scene.gY();
        return {
          width: Math.max(1, Math.floor(FF.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(FF.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(FF, cF) {
        for (let IF = 0; IF < FF.length; IF++) cF[IF] = FF[IF];
        return cF
      }
    }
    Oc.ForceGLSL = !1, Oc.DEPTH_TEXTURE_TYPE = 0, Oc.NORMAL_TEXTURE_TYPE = 1, Oc.POSITION_TEXTURE_TYPE = 2, Oc.VELOCITY_TEXTURE_TYPE = 3, Oc.REFLECTIVITY_TEXTURE_TYPE = 4, Oc.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Oc.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Oc.IRRADIANCE_TEXTURE_TYPE = 7, Oc.OBJECT_ID_TEXTURE_TYPE = 8, Oc.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Oc._SceneComponentInitialization = FF => {
      throw (0, Jc.j)("GeometryBufferRendererSceneComponent")
    };
    var Uc = IF(40111);
    const hc = {
      effect: null,
      subMesh: null
    };

    function mc(FF) {
      if ("number" === typeof FF) return 1;
      if (FF instanceof lF.n) return 2;
      if (FF instanceof lF.o || FF instanceof ZF.d) return 3;
      if (FF instanceof lF.r || FF instanceof ZF.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class nc {
      populateVectorFromLinkedProperties(FF) {
        const cF = mc(FF);
        for (const IF in this.linkedProperties) {
          const FF = this.linkedProperties[IF],
            KF = FF.numComponents;
          if (cF < KF || FF.targetUniformComponentOffset > cF - KF) return void(1 == KF ? LF.e.Error(`Float property ${FF.name} has an offset that is too large.`) : LF.e.Error(`Vector${KF} property ${FF.name} won't fit in Vector${cF} or has an offset that is too large.`));
          "number" === typeof FF.value ? nc._tmpArray[FF.targetUniformComponentOffset] = FF.value : FF.value.toArray(nc._tmpArray, FF.targetUniformComponentOffset)
        }
        FF.JG(nc._tmpArray)
      }
      constructor(FF, cF) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = FF, this.numComponents = cF
      }
    }
    nc._tmpArray = [0, 0, 0, 0];
    class Zc {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = FF, this.targetUniformName = IF, this.defaultValue = cF, this.value = cF, this.targetUniformComponentNum = KF, this.targetUniformComponentOffset = sF, this.requiredDefine = AF
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : mc(this.defaultValue)
      }
    }
    class jc {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(FF, cF, IF) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = FF, this.samplerPrefix = cF, this.textureDefine = IF
      }
    }
    class Nc extends((0, zc.d)((0, Yc.e)(OF.b))) {}
    class wc extends(function(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(Nc)) {}
    class Ec extends((0, jF.e)(wc)) {
      constructor(FF) {
        super(FF), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class gc extends((0, Bc.b)(wF.c)) {}
    let Wc = (() => {
        var FF, cF, KF, sF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, aF, qF, PF, TF, yF, OF, UF, hF, mF, jF, wF, vF, Fc, cc, Ic, Kc, sc, Ac, uc, ic, bc, oc, Yc, zc, Bc, Jc, Sc, Vc, tc, Rc, pc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Uc, mc, Nc, wc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI, VI, tI, RI, pI, fI, MI, eI, DI, LI, CI;
        let xI, aI, qI, PI, TI, dI, XI, yI, lI, HI, OI, UI, hI, mI, nI, ZI, jI, NI, wI, EI, gI, WI, vI, FK, cK, IK, KK, sK, AK, uK, iK, bK, oK, rK, GK, kK, QK, YK, zK, BK, JK, SK, VK, tK, RK, pK, fK, MK, eK, DK, LK, CK, xK, aK, qK, PK, TK, dK, XK, yK, lK, HK, OK, UK, hK, mK, nK, ZK, jK, NK, wK, EK, gK, WK, vK, Fs, cs, Is, Ks, ss, As, us, is, bs, os, rs, Gs, ks, Qs, Ys, zs, Bs, Ss, Vs, ts, Rs, ps, fs, Ms, es, Ds, Ls, Cs, xs, as, qs = gc,
          Ps = [],
          Ts = [],
          ds = [],
          Xs = [],
          ys = [],
          ls = [],
          Hs = [],
          Os = [],
          Us = [],
          hs = [],
          ms = [],
          ns = [],
          Zs = [],
          Ns = [],
          ws = [],
          Es = [],
          gs = [],
          Ws = [],
          vs = [],
          FA = [],
          cA = [],
          IA = [],
          KA = [],
          sA = [],
          AA = [],
          uA = [],
          iA = [],
          bA = [],
          oA = [],
          rA = [],
          GA = [],
          kA = [],
          QA = [],
          YA = [],
          zA = [],
          BA = [],
          JA = [],
          SA = [],
          VA = [],
          tA = [],
          RA = [],
          pA = [],
          fA = [],
          MA = [],
          eA = [],
          DA = [],
          LA = [],
          CA = [],
          xA = [],
          aA = [],
          qA = [],
          PA = [],
          TA = [],
          dA = [],
          XA = [],
          yA = [],
          lA = [],
          HA = [],
          OA = [],
          UA = [],
          hA = [],
          mA = [],
          nA = [],
          ZA = [],
          jA = [],
          NA = [],
          wA = [],
          EA = [],
          gA = [],
          WA = [],
          vA = [],
          Fu = [],
          cu = [],
          Iu = [],
          Ku = [],
          su = [],
          Au = [],
          uu = [],
          iu = [],
          bu = [],
          ou = [],
          ru = [],
          Gu = [],
          ku = [],
          Qu = [],
          Yu = [],
          zu = [],
          Bu = [],
          Ju = [],
          Su = [],
          Vu = [],
          tu = [],
          Ru = [],
          pu = [],
          fu = [],
          Mu = [],
          eu = [],
          Du = [],
          Lu = [],
          Cu = [],
          xu = [],
          au = [],
          qu = [],
          Pu = [],
          Tu = [],
          du = [],
          Xu = [],
          yu = [],
          lu = [],
          Hu = [],
          Ou = [],
          Uu = [],
          hu = [],
          mu = [],
          nu = [],
          Zu = [],
          ju = [],
          Nu = [],
          wu = [],
          Eu = [],
          gu = [],
          Wu = [],
          vu = [],
          Fi = [],
          ci = [],
          Ii = [],
          Ki = [],
          si = [],
          Ai = [],
          ui = [],
          ii = [],
          bi = [],
          oi = [],
          ri = [],
          Gi = [],
          ki = [],
          Qi = [],
          Yi = [],
          zi = [],
          Bi = [],
          Ji = [],
          Si = [],
          Vi = [],
          ti = [],
          Ri = [],
          fi = [],
          Mi = [],
          ei = [],
          Di = [],
          Li = [],
          Ci = [],
          xi = [],
          ai = [],
          qi = [],
          Pi = [],
          Ti = [],
          di = [],
          Xi = [],
          yi = [],
          li = [],
          Hi = [],
          Oi = [],
          Ui = [],
          mi = [],
          ni = [],
          Zi = [],
          ji = [],
          Ni = [],
          wi = [],
          Ei = [],
          gi = [],
          Wi = [],
          vi = [],
          Fb = [],
          cb = [],
          Ib = [],
          Kb = [],
          sb = [],
          Ab = [],
          ub = [],
          ib = [],
          bb = [],
          ob = [],
          rb = [],
          Gb = [],
          kb = [],
          Qb = [],
          Yb = [],
          zb = [],
          Bb = [],
          Jb = [],
          Sb = [],
          Vb = [],
          tb = [],
          Rb = [],
          pb = [],
          fb = [],
          Mb = [],
          eb = [],
          Db = [],
          Lb = [],
          Cb = [],
          xb = [],
          ab = [],
          qb = [];
        return FF = class extends qs {
          get baseWeight() {
            return (0, eF.b)(this, cF, "f")
          }
          set baseWeight(FF) {
            (0, eF.e)(this, cF, FF, "f")
          }
          get baseWeightTexture() {
            return (0, eF.b)(this, KF, "f")
          }
          set baseWeightTexture(FF) {
            (0, eF.e)(this, KF, FF, "f")
          }
          get baseColor() {
            return (0, eF.b)(this, sF, "f")
          }
          set baseColor(FF) {
            (0, eF.e)(this, sF, FF, "f")
          }
          get baseColorTexture() {
            return (0, eF.b)(this, uF, "f")
          }
          set baseColorTexture(FF) {
            (0, eF.e)(this, uF, FF, "f")
          }
          get baseDiffuseRoughness() {
            return (0, eF.b)(this, iF, "f")
          }
          set baseDiffuseRoughness(FF) {
            (0, eF.e)(this, iF, FF, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, eF.b)(this, bF, "f")
          }
          set baseDiffuseRoughnessTexture(FF) {
            (0, eF.e)(this, bF, FF, "f")
          }
          get baseMetalness() {
            return (0, eF.b)(this, oF, "f")
          }
          set baseMetalness(FF) {
            (0, eF.e)(this, oF, FF, "f")
          }
          get baseMetalnessTexture() {
            return (0, eF.b)(this, rF, "f")
          }
          set baseMetalnessTexture(FF) {
            (0, eF.e)(this, rF, FF, "f")
          }
          get specularWeight() {
            return (0, eF.b)(this, GF, "f")
          }
          set specularWeight(FF) {
            (0, eF.e)(this, GF, FF, "f")
          }
          get specularWeightTexture() {
            return (0, eF.b)(this, kF, "f")
          }
          set specularWeightTexture(FF) {
            (0, eF.e)(this, kF, FF, "f")
          }
          get specularColor() {
            return (0, eF.b)(this, QF, "f")
          }
          set specularColor(FF) {
            (0, eF.e)(this, QF, FF, "f")
          }
          get specularColorTexture() {
            return (0, eF.b)(this, YF, "f")
          }
          set specularColorTexture(FF) {
            (0, eF.e)(this, YF, FF, "f")
          }
          get specularRoughness() {
            return (0, eF.b)(this, zF, "f")
          }
          set specularRoughness(FF) {
            (0, eF.e)(this, zF, FF, "f")
          }
          get specularRoughnessTexture() {
            return (0, eF.b)(this, BF, "f")
          }
          set specularRoughnessTexture(FF) {
            (0, eF.e)(this, BF, FF, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, eF.b)(this, JF, "f")
          }
          set specularRoughnessAnisotropy(FF) {
            (0, eF.e)(this, JF, FF, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, eF.b)(this, SF, "f")
          }
          set specularRoughnessAnisotropyTexture(FF) {
            (0, eF.e)(this, SF, FF, "f")
          }
          get specularIor() {
            return (0, eF.b)(this, VF, "f")
          }
          set specularIor(FF) {
            (0, eF.e)(this, VF, FF, "f")
          }
          get transmissionWeight() {
            return (0, eF.b)(this, tF, "f")
          }
          set transmissionWeight(FF) {
            (0, eF.e)(this, tF, FF, "f")
          }
          get transmissionWeightTexture() {
            return (0, eF.b)(this, RF, "f")
          }
          set transmissionWeightTexture(FF) {
            (0, eF.e)(this, RF, FF, "f")
          }
          get transmissionColor() {
            return (0, eF.b)(this, pF, "f")
          }
          set transmissionColor(FF) {
            (0, eF.e)(this, pF, FF, "f")
          }
          get transmissionColorTexture() {
            return (0, eF.b)(this, fF, "f")
          }
          set transmissionColorTexture(FF) {
            (0, eF.e)(this, fF, FF, "f")
          }
          get transmissionDepth() {
            return (0, eF.b)(this, MF, "f")
          }
          set transmissionDepth(FF) {
            (0, eF.e)(this, MF, FF, "f")
          }
          get transmissionDepthTexture() {
            return (0, eF.b)(this, aF, "f")
          }
          set transmissionDepthTexture(FF) {
            (0, eF.e)(this, aF, FF, "f")
          }
          get transmissionScatter() {
            return (0, eF.b)(this, qF, "f")
          }
          set transmissionScatter(FF) {
            (0, eF.e)(this, qF, FF, "f")
          }
          get transmissionScatterTexture() {
            return (0, eF.b)(this, PF, "f")
          }
          set transmissionScatterTexture(FF) {
            (0, eF.e)(this, PF, FF, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, eF.b)(this, TF, "f")
          }
          set transmissionScatterAnisotropy(FF) {
            (0, eF.e)(this, TF, FF, "f")
          }
          get transmissionDispersionScale() {
            return (0, eF.b)(this, yF, "f")
          }
          set transmissionDispersionScale(FF) {
            (0, eF.e)(this, yF, FF, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, eF.b)(this, OF, "f")
          }
          set transmissionDispersionScaleTexture(FF) {
            (0, eF.e)(this, OF, FF, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, eF.b)(this, UF, "f")
          }
          set transmissionDispersionAbbeNumber(FF) {
            (0, eF.e)(this, UF, FF, "f")
          }
          get subsurfaceWeight() {
            return (0, eF.b)(this, hF, "f")
          }
          set subsurfaceWeight(FF) {
            (0, eF.e)(this, hF, FF, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, eF.b)(this, mF, "f")
          }
          set subsurfaceWeightTexture(FF) {
            (0, eF.e)(this, mF, FF, "f")
          }
          get subsurfaceColor() {
            return (0, eF.b)(this, jF, "f")
          }
          set subsurfaceColor(FF) {
            (0, eF.e)(this, jF, FF, "f")
          }
          get subsurfaceColorTexture() {
            return (0, eF.b)(this, wF, "f")
          }
          set subsurfaceColorTexture(FF) {
            (0, eF.e)(this, wF, FF, "f")
          }
          get subsurfaceRadius() {
            return (0, eF.b)(this, vF, "f")
          }
          set subsurfaceRadius(FF) {
            (0, eF.e)(this, vF, FF, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, eF.b)(this, Fc, "f")
          }
          set subsurfaceRadiusScale(FF) {
            (0, eF.e)(this, Fc, FF, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, eF.b)(this, cc, "f")
          }
          set subsurfaceRadiusScaleTexture(FF) {
            (0, eF.e)(this, cc, FF, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, eF.b)(this, Ic, "f")
          }
          set subsurfaceScatterAnisotropy(FF) {
            (0, eF.e)(this, Ic, FF, "f")
          }
          get coatWeight() {
            return (0, eF.b)(this, Kc, "f")
          }
          set coatWeight(FF) {
            (0, eF.e)(this, Kc, FF, "f")
          }
          get coatWeightTexture() {
            return (0, eF.b)(this, sc, "f")
          }
          set coatWeightTexture(FF) {
            (0, eF.e)(this, sc, FF, "f")
          }
          get coatColor() {
            return (0, eF.b)(this, Ac, "f")
          }
          set coatColor(FF) {
            (0, eF.e)(this, Ac, FF, "f")
          }
          get coatColorTexture() {
            return (0, eF.b)(this, uc, "f")
          }
          set coatColorTexture(FF) {
            (0, eF.e)(this, uc, FF, "f")
          }
          get coatRoughness() {
            return (0, eF.b)(this, ic, "f")
          }
          set coatRoughness(FF) {
            (0, eF.e)(this, ic, FF, "f")
          }
          get coatRoughnessTexture() {
            return (0, eF.b)(this, bc, "f")
          }
          set coatRoughnessTexture(FF) {
            (0, eF.e)(this, bc, FF, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, eF.b)(this, oc, "f")
          }
          set coatRoughnessAnisotropy(FF) {
            (0, eF.e)(this, oc, FF, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, eF.b)(this, Yc, "f")
          }
          set coatRoughnessAnisotropyTexture(FF) {
            (0, eF.e)(this, Yc, FF, "f")
          }
          get coatIor() {
            return (0, eF.b)(this, zc, "f")
          }
          set coatIor(FF) {
            (0, eF.e)(this, zc, FF, "f")
          }
          get coatDarkening() {
            return (0, eF.b)(this, Bc, "f")
          }
          set coatDarkening(FF) {
            (0, eF.e)(this, Bc, FF, "f")
          }
          get coatDarkeningTexture() {
            return (0, eF.b)(this, Jc, "f")
          }
          set coatDarkeningTexture(FF) {
            (0, eF.e)(this, Jc, FF, "f")
          }
          get fuzzWeight() {
            return (0, eF.b)(this, Sc, "f")
          }
          set fuzzWeight(FF) {
            (0, eF.e)(this, Sc, FF, "f")
          }
          get fuzzWeightTexture() {
            return (0, eF.b)(this, Vc, "f")
          }
          set fuzzWeightTexture(FF) {
            (0, eF.e)(this, Vc, FF, "f")
          }
          get fuzzColor() {
            return (0, eF.b)(this, tc, "f")
          }
          set fuzzColor(FF) {
            (0, eF.e)(this, tc, FF, "f")
          }
          get fuzzColorTexture() {
            return (0, eF.b)(this, Rc, "f")
          }
          set fuzzColorTexture(FF) {
            (0, eF.e)(this, Rc, FF, "f")
          }
          get fuzzRoughness() {
            return (0, eF.b)(this, pc, "f")
          }
          set fuzzRoughness(FF) {
            (0, eF.e)(this, pc, FF, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, eF.b)(this, ec, "f")
          }
          set fuzzRoughnessTexture(FF) {
            (0, eF.e)(this, ec, FF, "f")
          }
          get geometryThinWalled() {
            return (0, eF.b)(this, Dc, "f")
          }
          set geometryThinWalled(FF) {
            (0, eF.e)(this, Dc, FF, "f")
          }
          get geometryNormalTexture() {
            return (0, eF.b)(this, Lc, "f")
          }
          set geometryNormalTexture(FF) {
            (0, eF.e)(this, Lc, FF, "f")
          }
          get geometryTangent() {
            return (0, eF.b)(this, Cc, "f")
          }
          set geometryTangent(FF) {
            (0, eF.e)(this, Cc, FF, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(FF) {
            this.geometryTangent = new lF.n(Math.cos(FF), Math.sin(FF))
          }
          get geometryTangentTexture() {
            return (0, eF.b)(this, xc, "f")
          }
          set geometryTangentTexture(FF) {
            (0, eF.e)(this, xc, FF, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, eF.b)(this, ac, "f")
          }
          set geometryCoatNormalTexture(FF) {
            (0, eF.e)(this, ac, FF, "f")
          }
          get geometryCoatTangent() {
            return (0, eF.b)(this, qc, "f")
          }
          set geometryCoatTangent(FF) {
            (0, eF.e)(this, qc, FF, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(FF) {
            this.geometryCoatTangent = new lF.n(Math.cos(FF), Math.sin(FF))
          }
          get geometryCoatTangentTexture() {
            return (0, eF.b)(this, Pc, "f")
          }
          set geometryCoatTangentTexture(FF) {
            (0, eF.e)(this, Pc, FF, "f")
          }
          get geometryOpacity() {
            return (0, eF.b)(this, Tc, "f")
          }
          set geometryOpacity(FF) {
            (0, eF.e)(this, Tc, FF, "f")
          }
          get geometryOpacityTexture() {
            return (0, eF.b)(this, dc, "f")
          }
          set geometryOpacityTexture(FF) {
            (0, eF.e)(this, dc, FF, "f")
          }
          get geometryThickness() {
            return (0, eF.b)(this, Xc, "f")
          }
          set geometryThickness(FF) {
            (0, eF.e)(this, Xc, FF, "f")
          }
          get geometryThicknessTexture() {
            return (0, eF.b)(this, yc, "f")
          }
          set geometryThicknessTexture(FF) {
            (0, eF.e)(this, yc, FF, "f")
          }
          get emissionLuminance() {
            return (0, eF.b)(this, lc, "f")
          }
          set emissionLuminance(FF) {
            (0, eF.e)(this, lc, FF, "f")
          }
          get emissionColor() {
            return (0, eF.b)(this, Hc, "f")
          }
          set emissionColor(FF) {
            (0, eF.e)(this, Hc, FF, "f")
          }
          get emissionColorTexture() {
            return (0, eF.b)(this, Uc, "f")
          }
          set emissionColorTexture(FF) {
            (0, eF.e)(this, Uc, FF, "f")
          }
          get thinFilmWeight() {
            return (0, eF.b)(this, mc, "f")
          }
          set thinFilmWeight(FF) {
            (0, eF.e)(this, mc, FF, "f")
          }
          get thinFilmWeightTexture() {
            return (0, eF.b)(this, Nc, "f")
          }
          set thinFilmWeightTexture(FF) {
            (0, eF.e)(this, Nc, FF, "f")
          }
          get thinFilmThickness() {
            return (0, eF.b)(this, wc, "f")
          }
          set thinFilmThickness(FF) {
            (0, eF.e)(this, wc, FF, "f")
          }
          get thinFilmThicknessMin() {
            return (0, eF.b)(this, Wc, "f")
          }
          set thinFilmThicknessMin(FF) {
            (0, eF.e)(this, Wc, FF, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, eF.b)(this, vc, "f")
          }
          set thinFilmThicknessTexture(FF) {
            (0, eF.e)(this, vc, FF, "f")
          }
          get thinFilmIor() {
            return (0, eF.b)(this, FI, "f")
          }
          set thinFilmIor(FF) {
            (0, eF.e)(this, FI, FF, "f")
          }
          get ambientOcclusionTexture() {
            return (0, eF.b)(this, cI, "f")
          }
          set ambientOcclusionTexture(FF) {
            (0, eF.e)(this, cI, FF, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(FF) {
            this._sssQuality !== FF && (this._sssQuality = FF, this.lsF(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(FF) {
            this._sssIrradianceTexture !== FF && (this._sssIrradianceTexture = FF, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(FF) {
            this._sssDepthTexture !== FF && (this._sssDepthTexture = FF, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, eF.b)(this, II, "f")
          }
          set directIntensity(FF) {
            (0, eF.e)(this, II, FF, "f")
          }
          get environmentIntensity() {
            return (0, eF.b)(this, KI, "f")
          }
          set environmentIntensity(FF) {
            (0, eF.e)(this, KI, FF, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, eF.b)(this, sI, "f")
          }
          set useSpecularWeightFromTextureAlpha(FF) {
            (0, eF.e)(this, sI, FF, "f")
          }
          get forceAlphaTest() {
            return (0, eF.b)(this, AI, "f")
          }
          set forceAlphaTest(FF) {
            (0, eF.e)(this, AI, FF, "f")
          }
          get alphaCutOff() {
            return (0, eF.b)(this, uI, "f")
          }
          set alphaCutOff(FF) {
            (0, eF.e)(this, uI, FF, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, eF.b)(this, iI, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(FF) {
            (0, eF.e)(this, iI, FF, "f")
          }
          get useAmbientInGrayScale() {
            return (0, eF.b)(this, bI, "f")
          }
          set useAmbientInGrayScale(FF) {
            (0, eF.e)(this, bI, FF, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(ZF.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === AF.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(FF) {
            FF !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? AF.c.LIGHTFALLOFF_PHYSICAL : AF.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === AF.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(FF) {
            FF !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? AF.c.LIGHTFALLOFF_GLTF : AF.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, eF.b)(this, oI, "f")
          }
          set useObjectSpaceNormalMap(FF) {
            (0, eF.e)(this, oI, FF, "f")
          }
          get useParallax() {
            return (0, eF.b)(this, rI, "f")
          }
          set useParallax(FF) {
            (0, eF.e)(this, rI, FF, "f")
          }
          get useParallaxOcclusion() {
            return (0, eF.b)(this, GI, "f")
          }
          set useParallaxOcclusion(FF) {
            (0, eF.e)(this, GI, FF, "f")
          }
          get parallaxScaleBias() {
            return (0, eF.b)(this, kI, "f")
          }
          set parallaxScaleBias(FF) {
            (0, eF.e)(this, kI, FF, "f")
          }
          get disableLighting() {
            return (0, eF.b)(this, QI, "f")
          }
          set disableLighting(FF) {
            (0, eF.e)(this, QI, FF, "f")
          }
          get forceIrradianceInFragment() {
            return (0, eF.b)(this, YI, "f")
          }
          set forceIrradianceInFragment(FF) {
            (0, eF.e)(this, YI, FF, "f")
          }
          get maxSimultaneousLights() {
            return (0, eF.b)(this, zI, "f")
          }
          set maxSimultaneousLights(FF) {
            (0, eF.e)(this, zI, FF, "f")
          }
          get invertNormalMapX() {
            return (0, eF.b)(this, BI, "f")
          }
          set invertNormalMapX(FF) {
            (0, eF.e)(this, BI, FF, "f")
          }
          get invertNormalMapY() {
            return (0, eF.b)(this, JI, "f")
          }
          set invertNormalMapY(FF) {
            (0, eF.e)(this, JI, FF, "f")
          }
          get twoSidedLighting() {
            return (0, eF.b)(this, SI, "f")
          }
          set twoSidedLighting(FF) {
            (0, eF.e)(this, SI, FF, "f")
          }
          get useAlphaFresnel() {
            return (0, eF.b)(this, VI, "f")
          }
          set useAlphaFresnel(FF) {
            (0, eF.e)(this, VI, FF, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, eF.b)(this, tI, "f")
          }
          set useLinearAlphaFresnel(FF) {
            (0, eF.e)(this, tI, FF, "f")
          }
          get environmentBRDFTexture() {
            return (0, eF.b)(this, RI, "f")
          }
          set environmentBRDFTexture(FF) {
            (0, eF.e)(this, RI, FF, "f")
          }
          get forceNormalForward() {
            return (0, eF.b)(this, pI, "f")
          }
          set forceNormalForward(FF) {
            (0, eF.e)(this, pI, FF, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, eF.b)(this, fI, "f")
          }
          set enableSpecularAntiAliasing(FF) {
            (0, eF.e)(this, fI, FF, "f")
          }
          get useHorizonOcclusion() {
            return (0, eF.b)(this, MI, "f")
          }
          set useHorizonOcclusion(FF) {
            (0, eF.e)(this, MI, FF, "f")
          }
          get useRadianceOcclusion() {
            return (0, eF.b)(this, eI, "f")
          }
          set useRadianceOcclusion(FF) {
            (0, eF.e)(this, eI, FF, "f")
          }
          get unlit() {
            return (0, eF.b)(this, DI, "f")
          }
          set unlit(FF) {
            (0, eF.e)(this, DI, FF, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, eF.b)(this, LI, "f")
          }
          set applyDecalMapAfterDetailMap(FF) {
            (0, eF.e)(this, LI, FF, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(FF) {
            this._backgroundRefractionTexture = FF, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(FF) {
            this._refractionHighQualityBlur !== FF && (this._refractionHighQualityBlur = FF, this.lsF(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(FF) {
            this._realTimeFiltering = FF, this.lsF(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(FF) {
            this._realTimeFilteringQuality = FF, this.lsF(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(FF) {
            this._fuzzSampleNumber = FF, this.lsF(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, eF.b)(this, CI, "f")
          }
          set debugMode(FF) {
            (0, eF.e)(this, CI, FF, "f")
          }
          constructor(IF, DF) {
            super(IF, DF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || FF.ForceGLSL), cF.set(this, ((0, eF.h)(this, Ps), (0, eF.h)(this, Ts, void 0))), this._baseWeight = ((0, eF.h)(this, ds), new Zc("base_weight", 1, "vBaseWeight", 1)), KF.set(this, (0, eF.h)(this, Xs, void 0)), this._baseWeightTexture = ((0, eF.h)(this, ys), new jc("base_weight", "baseWeight", "BASE_WEIGHT")), sF.set(this, (0, eF.h)(this, ls, void 0)), this._baseColor = ((0, eF.h)(this, Hs), new Zc("base_color", ZF.d.White(), "vBaseColor", 4)), uF.set(this, (0, eF.h)(this, Os, void 0)), this._baseColorTexture = ((0, eF.h)(this, Us), new jc("base_color", "baseColor", "BASE_COLOR")), iF.set(this, (0, eF.h)(this, hs, void 0)), this._baseDiffuseRoughness = ((0, eF.h)(this, ms), new Zc("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), bF.set(this, (0, eF.h)(this, ns, void 0)), this._baseDiffuseRoughnessTexture = ((0, eF.h)(this, Zs), new jc("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), oF.set(this, (0, eF.h)(this, Ns, void 0)), this._baseMetalness = ((0, eF.h)(this, ws), new Zc("base_metalness", 0, "vReflectanceInfo", 4, 0)), rF.set(this, (0, eF.h)(this, Es, void 0)), this._baseMetalnessTexture = ((0, eF.h)(this, gs), new jc("base_metalness", "baseMetalness", "BASE_METALNESS")), GF.set(this, (0, eF.h)(this, Ws, void 0)), this._specularWeight = ((0, eF.h)(this, vs), new Zc("specular_weight", 1, "vReflectanceInfo", 4, 3)), kF.set(this, (0, eF.h)(this, FA, void 0)), this._specularWeightTexture = ((0, eF.h)(this, cA), new jc("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), QF.set(this, (0, eF.h)(this, IA, void 0)), this._specularColor = ((0, eF.h)(this, KA), new Zc("specular_color", ZF.d.White(), "vSpecularColor", 4)), YF.set(this, (0, eF.h)(this, sA, void 0)), this._specularColorTexture = ((0, eF.h)(this, AA), new jc("specular_color", "specularColor", "SPECULAR_COLOR")), zF.set(this, (0, eF.h)(this, uA, void 0)), this._specularRoughness = ((0, eF.h)(this, iA), new Zc("specular_roughness", .3, "vReflectanceInfo", 4, 1)), BF.set(this, (0, eF.h)(this, bA, void 0)), this._specularRoughnessTexture = ((0, eF.h)(this, oA), new jc("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), JF.set(this, (0, eF.h)(this, rA, void 0)), this._specularRoughnessAnisotropy = ((0, eF.h)(this, GA), new Zc("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), SF.set(this, (0, eF.h)(this, kA, void 0)), this._specularRoughnessAnisotropyTexture = ((0, eF.h)(this, QA), new jc("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), VF.set(this, (0, eF.h)(this, YA, void 0)), this._specularIor = ((0, eF.h)(this, zA), new Zc("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), tF.set(this, (0, eF.h)(this, BA, void 0)), this._transmissionWeight = ((0, eF.h)(this, JA), new Zc("transmission_weight", 0, "vTransmissionWeight", 1)), RF.set(this, (0, eF.h)(this, SA, void 0)), this._transmissionWeightTexture = ((0, eF.h)(this, VA), new jc("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), pF.set(this, (0, eF.h)(this, tA, void 0)), this._transmissionColor = ((0, eF.h)(this, RA), new Zc("transmission_color", ZF.d.White(), "vTransmissionColor", 3, 0)), fF.set(this, (0, eF.h)(this, pA, void 0)), this._transmissionColorTexture = ((0, eF.h)(this, fA), new jc("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), MF.set(this, (0, eF.h)(this, MA, void 0)), this._transmissionDepth = ((0, eF.h)(this, eA), new Zc("transmission_depth", 0, "vTransmissionDepth", 1, 0)), aF.set(this, (0, eF.h)(this, DA, void 0)), this._transmissionDepthTexture = ((0, eF.h)(this, LA), new jc("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), qF.set(this, (0, eF.h)(this, CA, void 0)), this._transmissionScatter = ((0, eF.h)(this, xA), new Zc("transmission_scatter", ZF.d.Black(), "vTransmissionScatter", 3, 0)), PF.set(this, (0, eF.h)(this, aA, void 0)), this._transmissionScatterTexture = ((0, eF.h)(this, qA), new jc("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), TF.set(this, (0, eF.h)(this, PA, void 0)), this._transmissionScatterAnisotropy = ((0, eF.h)(this, TA), new Zc("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), yF.set(this, (0, eF.h)(this, dA, void 0)), this._transmissionDispersionScale = ((0, eF.h)(this, XA), new Zc("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), OF.set(this, (0, eF.h)(this, yA, void 0)), this._transmissionDispersionScaleTexture = ((0, eF.h)(this, lA), new jc("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), UF.set(this, (0, eF.h)(this, HA, void 0)), this._transmissionDispersionAbbeNumber = ((0, eF.h)(this, OA), new Zc("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), hF.set(this, (0, eF.h)(this, UA, void 0)), this._subsurfaceWeight = ((0, eF.h)(this, hA), new Zc("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), mF.set(this, (0, eF.h)(this, mA, void 0)), this._subsurfaceWeightTexture = ((0, eF.h)(this, nA), new jc("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), jF.set(this, (0, eF.h)(this, ZA, void 0)), this._subsurfaceColor = ((0, eF.h)(this, jA), new Zc("subsurface_color", new ZF.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), wF.set(this, (0, eF.h)(this, NA, void 0)), this._subsurfaceColorTexture = ((0, eF.h)(this, wA), new jc("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), vF.set(this, (0, eF.h)(this, EA, void 0)), this._subsurfaceRadius = ((0, eF.h)(this, gA), new Zc("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), Fc.set(this, (0, eF.h)(this, WA, void 0)), this._subsurfaceRadiusScale = ((0, eF.h)(this, vA), new Zc("subsurface_radius_scale", new ZF.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), cc.set(this, (0, eF.h)(this, Fu, void 0)), this._subsurfaceRadiusScaleTexture = ((0, eF.h)(this, cu), new jc("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), Ic.set(this, (0, eF.h)(this, Iu, void 0)), this._subsurfaceScatterAnisotropy = ((0, eF.h)(this, Ku), new Zc("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), Kc.set(this, (0, eF.h)(this, su, void 0)), this._coatWeight = ((0, eF.h)(this, Au), new Zc("coat_weight", 0, "vCoatWeight", 1, 0)), sc.set(this, (0, eF.h)(this, uu, void 0)), this._coatWeightTexture = ((0, eF.h)(this, iu), new jc("coat_weight", "coatWeight", "COAT_WEIGHT")), Ac.set(this, (0, eF.h)(this, bu, void 0)), this._coatColor = ((0, eF.h)(this, ou), new Zc("coat_color", ZF.d.White(), "vCoatColor", 3, 0)), uc.set(this, (0, eF.h)(this, ru, void 0)), this._coatColorTexture = ((0, eF.h)(this, Gu), new jc("coat_color", "coatColor", "COAT_COLOR")), ic.set(this, (0, eF.h)(this, ku, void 0)), this._coatRoughness = ((0, eF.h)(this, Qu), new Zc("coat_roughness", 0, "vCoatRoughness", 1, 0)), bc.set(this, (0, eF.h)(this, Yu, void 0)), this._coatRoughnessTexture = ((0, eF.h)(this, zu), new jc("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), oc.set(this, (0, eF.h)(this, Bu, void 0)), this._coatRoughnessAnisotropy = ((0, eF.h)(this, Ju), new Zc("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), Yc.set(this, (0, eF.h)(this, Su, void 0)), this._coatRoughnessAnisotropyTexture = ((0, eF.h)(this, Vu), new jc("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), zc.set(this, (0, eF.h)(this, tu, void 0)), this._coatIor = ((0, eF.h)(this, Ru), new Zc("coat_ior", 1.5, "vCoatIor", 1, 0)), Bc.set(this, (0, eF.h)(this, pu, void 0)), this._coatDarkening = ((0, eF.h)(this, fu), new Zc("coat_darkening", 1, "vCoatDarkening", 1, 0)), Jc.set(this, (0, eF.h)(this, Mu, void 0)), this._coatDarkeningTexture = ((0, eF.h)(this, eu), new jc("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, Sc.set(this, (0, eF.h)(this, Du, void 0)), this._fuzzWeight = ((0, eF.h)(this, Lu), new Zc("fuzz_weight", 0, "vFuzzWeight", 1, 0)), Vc.set(this, (0, eF.h)(this, Cu, void 0)), this._fuzzWeightTexture = ((0, eF.h)(this, xu), new jc("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), tc.set(this, (0, eF.h)(this, au, void 0)), this._fuzzColor = ((0, eF.h)(this, qu), new Zc("fuzz_color", ZF.d.White(), "vFuzzColor", 3, 0)), Rc.set(this, (0, eF.h)(this, Pu, void 0)), this._fuzzColorTexture = ((0, eF.h)(this, Tu), new jc("fuzz_color", "fuzzColor", "FUZZ_COLOR")), pc.set(this, (0, eF.h)(this, du, void 0)), this._fuzzRoughness = ((0, eF.h)(this, Xu), new Zc("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), ec.set(this, (0, eF.h)(this, yu, void 0)), this._fuzzRoughnessTexture = ((0, eF.h)(this, lu), new jc("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Dc.set(this, (0, eF.h)(this, Hu, void 0)), this._geometryThinWalled = ((0, eF.h)(this, Ou), new Zc("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), Lc.set(this, (0, eF.h)(this, Uu, void 0)), this._geometryNormalTexture = ((0, eF.h)(this, hu), new jc("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), Cc.set(this, (0, eF.h)(this, mu, void 0)), this._geometryTangent = ((0, eF.h)(this, nu), new Zc("geometry_tangent", new lF.n(1, 0), "vSpecularAnisotropy", 3, 0)), xc.set(this, (0, eF.h)(this, Zu, void 0)), this._geometryTangentTexture = ((0, eF.h)(this, ju), new jc("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), ac.set(this, (0, eF.h)(this, Nu, void 0)), this._geometryCoatNormalTexture = ((0, eF.h)(this, wu), new jc("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), qc.set(this, (0, eF.h)(this, Eu, void 0)), this._geometryCoatTangent = ((0, eF.h)(this, gu), new Zc("geometry_coat_tangent", new lF.n(1, 0), "vGeometryCoatTangent", 2, 0)), Pc.set(this, (0, eF.h)(this, Wu, void 0)), this._geometryCoatTangentTexture = ((0, eF.h)(this, vu), new jc("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), Tc.set(this, (0, eF.h)(this, Fi, void 0)), this._geometryOpacity = ((0, eF.h)(this, ci), new Zc("geometry_opacity", 1, "vBaseColor", 4, 3)), dc.set(this, (0, eF.h)(this, Ii, void 0)), this._geometryOpacityTexture = ((0, eF.h)(this, Ki), new jc("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), Xc.set(this, (0, eF.h)(this, si, void 0)), this._geometryThickness = ((0, eF.h)(this, Ai), new Zc("geometry_thickness", 0, "vGeometryThickness", 1, 0)), yc.set(this, (0, eF.h)(this, ui, void 0)), this._geometryThicknessTexture = ((0, eF.h)(this, ii), new jc("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), lc.set(this, (0, eF.h)(this, bi, void 0)), this._emissionLuminance = ((0, eF.h)(this, oi), new Zc("emission_luminance", 1, "vLightingIntensity", 4, 1)), Hc.set(this, (0, eF.h)(this, ri, void 0)), this._emissionColor = ((0, eF.h)(this, Gi), new Zc("emission_color", ZF.d.Black(), "vEmissionColor", 3)), Uc.set(this, (0, eF.h)(this, ki, void 0)), this._emissionColorTexture = ((0, eF.h)(this, Qi), new jc("emission_color", "emissionColor", "EMISSION_COLOR")), mc.set(this, (0, eF.h)(this, Yi, void 0)), this._thinFilmWeight = ((0, eF.h)(this, zi), new Zc("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), Nc.set(this, (0, eF.h)(this, Bi, void 0)), this._thinFilmWeightTexture = ((0, eF.h)(this, Ji), new jc("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), wc.set(this, (0, eF.h)(this, Si, void 0)), this._thinFilmThickness = ((0, eF.h)(this, Vi), new Zc("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), Wc.set(this, (0, eF.h)(this, ti, void 0)), this._thinFilmThicknessMin = ((0, eF.h)(this, Ri), new Zc("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), vc.set(this, (0, eF.h)(this, fi, void 0)), this._thinFilmThicknessTexture = ((0, eF.h)(this, Mi), new jc("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), FI.set(this, (0, eF.h)(this, ei, void 0)), this._thinFilmIor = ((0, eF.h)(this, Di), new Zc("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), cI.set(this, (0, eF.h)(this, Li, void 0)), this._ambientOcclusionTexture = ((0, eF.h)(this, Ci), new jc("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = FF.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, II.set(this, (0, eF.h)(this, xi, 1)), KI.set(this, ((0, eF.h)(this, ai), (0, eF.h)(this, qi, 1))), sI.set(this, ((0, eF.h)(this, Pi), (0, eF.h)(this, Ti, !1))), AI.set(this, ((0, eF.h)(this, di), (0, eF.h)(this, Xi, !1))), uI.set(this, ((0, eF.h)(this, yi), (0, eF.h)(this, li, .4))), iI.set(this, ((0, eF.h)(this, Hi), (0, eF.h)(this, Oi, !1))), bI.set(this, ((0, eF.h)(this, Ui), (0, eF.h)(this, mi, !1))), oI.set(this, ((0, eF.h)(this, ni), (0, eF.h)(this, Zi, !1))), rI.set(this, ((0, eF.h)(this, ji), (0, eF.h)(this, Ni, !1))), GI.set(this, ((0, eF.h)(this, wi), (0, eF.h)(this, Ei, !1))), kI.set(this, ((0, eF.h)(this, gi), (0, eF.h)(this, Wi, .05))), QI.set(this, ((0, eF.h)(this, vi), (0, eF.h)(this, Fb, !1))), YI.set(this, ((0, eF.h)(this, cb), (0, eF.h)(this, Ib, !1))), zI.set(this, ((0, eF.h)(this, Kb), (0, eF.h)(this, sb, 4))), BI.set(this, ((0, eF.h)(this, Ab), (0, eF.h)(this, ub, !1))), JI.set(this, ((0, eF.h)(this, ib), (0, eF.h)(this, bb, !1))), SI.set(this, ((0, eF.h)(this, ob), (0, eF.h)(this, rb, !1))), VI.set(this, ((0, eF.h)(this, Gb), (0, eF.h)(this, kb, !1))), tI.set(this, ((0, eF.h)(this, Qb), (0, eF.h)(this, Yb, !1))), RI.set(this, ((0, eF.h)(this, zb), (0, eF.h)(this, Bb, null))), pI.set(this, ((0, eF.h)(this, Jb), (0, eF.h)(this, Sb, !1))), fI.set(this, ((0, eF.h)(this, Vb), (0, eF.h)(this, tb, !1))), MI.set(this, ((0, eF.h)(this, Rb), (0, eF.h)(this, pb, !0))), eI.set(this, ((0, eF.h)(this, fb), (0, eF.h)(this, Mb, !0))), DI.set(this, ((0, eF.h)(this, eb), (0, eF.h)(this, Db, !1))), LI.set(this, ((0, eF.h)(this, Lb), (0, eF.h)(this, Cb, !1))), this._lightingInfos = ((0, eF.h)(this, xb), new lF.r(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = AF.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new CF.f(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, CI.set(this, (0, eF.h)(this, ab, 0)), this.debugLimit = ((0, eF.h)(this, qb), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = AF.c.MATERIAL_OPAQUE, this.vN() && !this.vN()?.gY().isWebGPU && this.vN().gY().Lz < 2 && LF.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), FF._noiseTextures[this.vN().uniqueId] || (FF._noiseTextures[this.vN().uniqueId] = new xF.e(Mc.l.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.vN(), !1, !0, 1), this.vN().Iw.addOnce((() => {
              FF._noiseTextures[this.vN().uniqueId]?.dispose(), delete FF._noiseTextures[this.vN().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), EF.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), EF.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = XF(this.vN()), this._environmentFuzzBRDFTexture = dF(this.vN()), this.prePassConfiguration = new nF.b, this._propertyList = {};
            for (const FF of Object.getOwnPropertyNames(this)) {
              const cF = this[FF];
              cF instanceof Zc && (this._propertyList[FF] = cF)
            }
            Object.keys(this._propertyList).forEach((FF => {
              const cF = this._propertyList[FF];
              let IF = this._uniformsList[cF.targetUniformName];
              IF ? IF.numComponents !== cF.targetUniformComponentNum ? LF.e.Error(`Uniform ${cF.targetUniformName} already exists of size ${IF.numComponents}, but trying to set it to ${cF.targetUniformComponentNum}.`) : IF.requiredDefine !== cF.requiredDefine && (IF.requiredDefine = void 0) : (IF = new nc(cF.targetUniformName, cF.targetUniformComponentNum), IF.requiredDefine = cF.requiredDefine, this._uniformsList[cF.targetUniformName] = IF), "" === IF.firstLinkedKey && (IF.firstLinkedKey = cF.name), IF.linkedProperties[cF.name] = cF
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const FF of Object.getOwnPropertyNames(this)) {
              const cF = this[FF];
              cF instanceof jc && (this._samplersList[FF] = cF)
            }
            for (const FF in this._samplersList) {
              const cF = this._samplersList[FF].textureDefine;
              this._samplerDefines[cF] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[cF + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[cF + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(EF.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(EF.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(FF) {
            this._transparencyMode !== FF && (this._transparencyMode = FF, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== AF.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(FF) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(FF)
          }
          clone(cF) {
            let IF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const sF = fc.b.Clone((() => new FF(cF, this.vN())), this, {
              cloneTexturesOnlyOnce: IF
            });
            return sF.id = cF, sF.name = cF, this.stencil.copyTo(sF.stencil), this._clonePlugins(sF, KF), sF
          }
          serialize() {
            const FF = super.serialize();
            return FF.customType = "BABYLON.OpenPBRMaterial", FF
          }
          static Parse(cF, IF, KF) {
            const sF = fc.b.Parse((() => new FF(cF.name, IF)), cF, IF, KF);
            return cF.stencil && sF.stencil.parse(cF.stencil, IF, KF), AF.c._ParsePlugins(cF, sF, IF, KF), sF
          }
          forceCompilation(FF, cF, IF) {
            const KF = {
              clipPlane: !1,
              useInstances: !1,
              ...IF
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const IF = new Ec({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                sF = this._prepareEffect(FF, FF, IF, void 0, void 0, KF.useInstances, KF.clipPlane);
              this._onEffectCreatedObservable && (hc.effect = sF, hc.subMesh = null, this._onEffectCreatedObservable.notifyObservers(hc)), sF.isReady() ? cF && cF(this) : sF.onCompileObservable.add((() => {
                cF && cF(this)
              }))
            })()
          }
          isReadyForSubMesh(cF, IF, KF) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const sF = IF._drawWrapper;
            if (sF.effect && this.isFrozen && sF._wasPreviouslyReady && sF._wasPreviouslyUsingInstances === KF) return !0;
            IF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), IF.materialDefines = new Ec({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const AF = IF.materialDefines;
            if (this._isReadyForSubMesh(IF)) return !0;
            const uF = this.vN(),
              iF = uF.gY();
            if (AF._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, uF.texturesEnabled)) {
              for (const FF in this._samplersList) {
                const cF = this._samplersList[FF];
                if (cF.value && !cF.value.isReadyOrNotBlocking()) return !1
              }
              const cF = this._getRadianceTexture();
              if (cF && EF.e.ReflectionTextureEnabled) {
                if (!cF.isReadyOrNotBlocking()) return !1;
                if (cF.irradianceTexture) {
                  if (!cF.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!cF.sphericalPolynomial && cF.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && EF.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && EF.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && EF.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (FF._noiseTextures[uF.uniqueId] && !FF._noiseTextures[uF.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = AF, this._eventInfo.subMesh = IF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (AF._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (AF.AREALIGHTUSED)
              for (let FF = 0; FF < cF.lightSources.length; FF++)
                if (!cF.lightSources[FF]._isReady()) return !1;
            if (iF.getCaps().standardDerivatives || cF.isVerticesDataPresent(HF.o.NormalKind) || (cF.createNormals(!0), LF.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + cF.name)), !(0, WF.e)(uF, cF, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const bF = IF.effect,
              oF = AF._areLightsDisposed,
              rF = this._prepareEffect(cF, IF.getRenderingMesh(), AF, this.onCompiled, this.onError, KF, null);
            let GF = !1;
            if (rF)
              if (this._onEffectCreatedObservable && (hc.effect = rF, hc.subMesh = IF, this._onEffectCreatedObservable.notifyObservers(hc)), this.allowShaderHotSwapping && bF && !rF.isReady()) {
                if (AF.markAsUnprocessed(), GF = this.isFrozen, oF) return AF._areLightsDisposed = !0, !1
              } else uF.resetCachedMaterial(), IF.setEffect(rF, AF, this._materialContext);
            return !(!IF.effect || !IF.effect.isReady()) && (AF._renderId = uF.getRenderId(), sF._wasPreviouslyReady = !GF, sF._wasPreviouslyUsingInstances = !!KF, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const FF = this._uniformBuffer;
            FF.addUniform("vTangentSpaceParams", 2), FF.addUniform("vLightingIntensity", 4), FF.addUniform("pointSize", 1), FF.addUniform("vDebugMode", 2), FF.addUniform("renderTargetSize", 2), FF.addUniform("cameraInfo", 4), FF.addUniform("vTextureRepetitionHexTilingParams", 4), FF.addUniform("backgroundRefractionMatrix", 16), FF.addUniform("vBackgroundRefractionInfos", 3), (0, WF.sb)(FF, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((cF => {
              FF.addUniform(cF.name, cF.numComponents)
            })), Object.values(this._samplersList).forEach((cF => {
              FF.addUniform(cF.samplerInfoName, 2), FF.addUniform(cF.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(FF, cF, IF, KF) {
            if (0 === this.geometryThickness) FF.updateFloat("vGeometryThickness", 0);
            else {
              KF.getRenderingMesh().getWorldMatrix().decompose(lF.l.vY[0]);
              const cF = Math.max(Math.abs(lF.l.vY[0].x), Math.abs(lF.l.vY[0].y), Math.abs(lF.l.vY[0].z));
              FF.updateFloat("vGeometryThickness", this.geometryThickness * cF)
            }
          }
          bindForSubMesh(cF, IF, KF) {
            const sF = this.vN(),
              AF = KF.materialDefines;
            if (!AF) return;
            const uF = KF.effect;
            if (!uF) return;
            this._activeEffect = uF, IF.getMeshUniformBuffer().bindToEffect(uF, "Mesh"), IF.transferToEffect(cF);
            const iF = sF.gY();
            this._uniformBuffer.bindToEffect(uF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sF, IF, cF, this.isFrozen), Qc.e.Bind(iF.currentRenderPassId, this._activeEffect, IF, cF, this);
            const bF = sF.activeCamera;
            bF ? this._uniformBuffer.updateFloat4("cameraInfo", bF.minZ, bF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const oF = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", oF[0], oF[1], oF[2], oF[3]), this._eventInfo.subMesh = KF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), AF.OBJECTSPACE_NORMALMAP && (cF.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const rF = this._mustRebind(sF, uF, KF, IF.visibility),
              GF = iF._features.needToAlwaysBindUniformBuffers;
            (0, WF.h)(IF, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Gc.e)(this._activeEffect, this._vertexPullingMetadata);
            const kF = this._uniformBuffer;
            if (rF) {
              this.bindViewProjection(uF);
              const cF = this._getRadianceTexture();
              if (!kF.useUbo || !this.isFrozen || !kF.isSync || KF._drawWrapper._forceRebindOnNextCall) {
                if (sF.texturesEnabled) {
                  for (const FF in this._samplersList) {
                    const cF = this._samplersList[FF];
                    cF.value && (kF.updateFloat2(cF.samplerInfoName, cF.value.coordinatesIndex, cF.value.level), (0, WF.E)(cF.value, kF, cF.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (sF._mirroredCameraPosition ? kF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : kF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, WF.p)(sF, AF, kF, ZF.d.White(), cF, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && kF.updateFloat("pointSize", this.pointSize);
                const FF = this._uniformsArray;
                for (let cF = 0, IF = FF.length; cF < IF; cF++) {
                  const IF = FF[cF];
                  (void 0 === IF.requiredDefine || AF[IF.requiredDefine]) && (4 === IF.numComponents ? (IF.populateVectorFromLinkedProperties(lF.l.Vector4[0]), kF.updateVector4(IF.name, lF.l.Vector4[0])) : 3 === IF.numComponents ? (IF.populateVectorFromLinkedProperties(lF.l.vY[0]), kF.updateVector3(IF.name, lF.l.vY[0])) : 2 === IF.numComponents ? (IF.populateVectorFromLinkedProperties(lF.l.Vector2[0]), kF.updateFloat2(IF.name, lF.l.Vector2[0].x, lF.l.Vector2[0].y)) : 1 === IF.numComponents && kF.updateFloat(IF.name, IF.linkedProperties[IF.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * sF.environmentIntensity, this._lightingInfos.w = 1, kF.updateVector4("vLightingIntensity", this._lightingInfos), kF.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (sF.texturesEnabled) {
                for (const FF in this._samplersList) {
                  const cF = this._samplersList[FF];
                  cF.value && kF.setTexture(cF.samplerName, cF.value)
                }
                if ((0, WF.t)(sF, AF, kF, cF, this.realTimeFiltering), AF.ENVIRONMENTBRDF && kF.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), AF.FUZZENVIRONMENTBRDF && kF.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), AF.REFRACTED_BACKGROUND && (kF.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), kF.dIF("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), lF.l.vY[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), kF.updateVector3("vBackgroundRefractionInfos", lF.l.vY[1])), (AF.ANISOTROPIC || AF.FUZZ || AF.REFRACTED_BACKGROUND || AF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && kF.setTexture("blueNoiseSampler", FF._noiseTextures[this.vN().uniqueId]), AF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const FF = this.sssIrradianceTexture.getSize().width,
                    cF = this.sssIrradianceTexture.getSize().height;
                  kF.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), kF.setTexture("sceneDepthSampler", this.sssDepthTexture), kF.updateFloat2("renderTargetSize", FF, cF)
                }
              }
              this.vN().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(IF) && this.vN().depthPeelingRenderer.bind(uF), this._eventInfo.subMesh = KF, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, rc.i)(this._activeEffect, this, sF), this.bindEyePosition(uF)
            } else GF && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, sF, sF.gY(), KF), !rF && this.isFrozen && !GF || !sF.lightsEnabled || this._disableLighting || (0, WF.w)(sF, IF, this._activeEffect, AF, this._maxSimultaneousLights), !rF && this.isFrozen || (this.bindView(uF), (0, WF.l)(sF, IF, this._activeEffect, !0), AF.NUM_MORPH_INFLUENCERS && (0, WF.A)(IF, this._activeEffect), AF.BAKED_VERTEX_ANIMATION_TEXTURE && IF.bakedVertexAnimationManager?.bind(uF, AF.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, WF.x)(AF, this._activeEffect, sF)), this._afterBind(IF, this._activeEffect, KF), kF.update()
          }
          getAnimatables() {
            const FF = super.getAnimatables();
            for (const cF in this._samplersList) {
              const IF = this._samplersList[cF];
              IF.value && IF.value.animations && IF.value.animations.length > 0 && FF.push(IF.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && FF.push(this._radianceTexture), FF
          }
          getActiveTextures() {
            const FF = super.getActiveTextures();
            for (const cF in this._samplersList) {
              const IF = this._samplersList[cF];
              IF.value && FF.push(IF.value)
            }
            return this._radianceTexture && FF.push(this._radianceTexture), FF
          }
          hasTexture(FF) {
            if (super.hasTexture(FF)) return !0;
            for (const cF in this._samplersList) {
              if (this._samplersList[cF].value === FF) return !0
            }
            return this._radianceTexture === FF
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(FF, cF) {
            if (this._breakShaderLoadedCheck = !0, cF) {
              this._environmentBRDFTexture && this.vN().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.vN().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const FF in this._samplersList) {
                const cF = this._samplersList[FF];
                cF.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(FF, cF)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.vN().environmentTexture
          }
          _prepareEffect(cF, IF, KF) {
            let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(cF, IF, KF, uF, iF), !KF.isDirty) return null;
            KF.markAsProcessed();
            const bF = this.vN().gY(),
              oF = new gF.b;
            let rF = 0;
            KF.USESPHERICALINVERTEX && oF.addFallback(rF++, "USESPHERICALINVERTEX"), KF.FOG && oF.addFallback(rF, "FOG"), KF.SPECULARAA && oF.addFallback(rF, "SPECULARAA"), KF.POINTSIZE && oF.addFallback(rF, "POINTSIZE"), KF.LOGARITHMICDEPTH && oF.addFallback(rF, "LOGARITHMICDEPTH"), KF.PARALLAX && oF.addFallback(rF, "PARALLAX"), KF.PARALLAX_RHS && oF.addFallback(rF, "PARALLAX_RHS"), KF.PARALLAXOCCLUSION && oF.addFallback(rF++, "PARALLAXOCCLUSION"), KF.ENVIRONMENTBRDF && oF.addFallback(rF++, "ENVIRONMENTBRDF"), KF.TANGENT && oF.addFallback(rF++, "TANGENT"), rF = (0, WF.H)(KF, oF, this._maxSimultaneousLights, rF), KF.SPECULARTERM && oF.addFallback(rF++, "SPECULARTERM"), KF.USESPHERICALFROMREFLECTIONMAP && oF.addFallback(rF++, "USESPHERICALFROMREFLECTIONMAP"), KF.USEIRRADIANCEMAP && oF.addFallback(rF++, "USEIRRADIANCEMAP"), KF.NORMAL && oF.addFallback(rF++, "NORMAL"), KF.VERTEXCOLOR && oF.addFallback(rF++, "VERTEXCOLOR"), KF.MORPHTARGETS && oF.addFallback(rF++, "MORPHTARGETS"), KF.MULTIVIEW && oF.addFallback(0, "MULTIVIEW");
            const GF = [HF.o.PositionKind];
            KF.NORMAL && GF.push(HF.o.NormalKind), KF.TANGENT && GF.push(HF.o.TangentKind);
            for (let FF = 1; FF <= 6; ++FF) KF["UV" + FF] && GF.push(`uv${1===FF?"":FF}`);
            KF.VERTEXCOLOR && GF.push(HF.o.ColorKind), (0, WF.N)(GF, cF, KF, oF), (0, WF.R)(GF, KF), (0, WF.V)(GF, cF, KF), (0, WF.K)(GF, cF, KF);
            let kF = "openpbr";
            const QF = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const FF in this._uniformsList) QF.push(FF);
            const YF = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            KF.FUZZENVIRONMENTBRDF && YF.push("environmentFuzzBrdfSampler"), KF.REFRACTED_BACKGROUND && YF.push("backgroundRefractionSampler"), (KF.ANISOTROPIC || KF.FUZZ || KF.REFRACTED_BACKGROUND || KF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && YF.push("blueNoiseSampler"), KF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (YF.push("sceneIrradianceSampler"), YF.push("sceneDepthSampler"));
            for (const FF in this._samplersList) {
              const cF = this._samplersList[FF];
              YF.push(cF.samplerName), QF.push(cF.samplerInfoName), QF.push(cF.samplerMatrixName)
            }(0, WF.wb)(QF, YF, !0);
            const zF = ["Material", "Scene", "Mesh"],
              BF = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: KF.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = oF, this._eventInfo.fallbackRank = rF, this._eventInfo.defines = KF, this._eventInfo.uniforms = QF, this._eventInfo.attributes = GF, this._eventInfo.samplers = YF, this._eventInfo.uniformBuffersNames = zF, this._eventInfo.customCode = void 0, this._eventInfo.mesh = cF, this._eventInfo.indexParameters = BF, this._callbackPluginEventGeneric(128, this._eventInfo), Qc.e.AddUniformsAndSamplers(QF, YF), nF.b.AddUniforms(QF), nF.b.AddSamplers(YF), (0, rc.e)(QF), this._useVertexPulling) {
              const FF = IF?.geometry;
              FF && (this._vertexPullingMetadata = (0, Gc.f)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, cF) => {
                QF.push(`vp_${cF}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            NF.e && (NF.e.PrepareUniforms(QF, KF), NF.e.PrepareSamplers(YF, KF)), (0, WF.xb)({
              uniformsNames: QF,
              uniformBuffersNames: zF,
              samplers: YF,
              defines: KF,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const JF = {};
            this.customShaderNameResolve && (kF = this.customShaderNameResolve(kF, QF, zF, YF, KF, GF, JF));
            const SF = KF.toString(),
              VF = bF.createEffect(kF, {
                attributes: GF,
                uniformsNames: QF,
                uniformBuffersNames: zF,
                samplers: YF,
                defines: SF,
                fallbacks: oF,
                onCompiled: sF,
                onError: AF,
                indexParameters: BF,
                processFinalCode: JF.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: KF.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, bF);
            return this._eventInfo.customCode = void 0, VF
          }
          _prepareDefines(cF, IF, KF) {
            let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              uF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const iF = IF.hasThinInstances,
              bF = this.vN(),
              oF = bF.gY();
            (0, WF.gb)(bF, cF, KF, !0, this._maxSimultaneousLights, this._disableLighting), KF._needNormals = !0, (0, WF.pb)(bF, KF);
            const rF = this.needAlphaBlendingForMesh(cF) && this.vN().useOrderIndependentTransparency;
            if ((0, WF.rb)(bF, KF, this.canRenderToMRT && !rF), (0, WF.qb)(bF, KF, rF), Qc.e.PrepareDefines(oF.currentRenderPassId, cF, KF), KF._areTexturesDirty) {
              KF._needUVs = !1;
              for (let FF = 1; FF <= 6; ++FF) KF["MAINUV" + FF] = !1;
              if (bF.texturesEnabled) {
                for (const IF in this._samplersList) {
                  const FF = this._samplersList[IF];
                  FF.value ? ((0, WF.ib)(FF.value, KF, FF.textureDefine), KF[FF.textureDefine + "_GAMMA"] = FF.value.gammaSpace) : KF[FF.textureDefine] = !1
                }
                const FF = this._getRadianceTexture(),
                  cF = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || oF.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, WF.db)(bF, FF, KF, this.realTimeFiltering, this.realTimeFilteringQuality, !cF), this._baseMetalnessTexture && (KF.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), KF.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, KF.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, KF.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, KF.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, KF.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, KF.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, KF.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, KF.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, KF.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, KF.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, KF.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && EF.e.DiffuseTextureEnabled ? (KF.PARALLAX = !0, KF.PARALLAX_RHS = bF.useRightHandedSystem, KF.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : KF.PARALLAX = !1, KF.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (KF.PARALLAX = !1, KF.PARALLAX_RHS = !1, KF.PARALLAXOCCLUSION = !1, KF.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && EF.e.ReflectionTextureEnabled ? (KF.ENVIRONMENTBRDF = !0, KF.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (KF.ENVIRONMENTBRDF = !1, KF.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? KF.FUZZENVIRONMENTBRDF = !0 : KF.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  KF.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && EF.e.RefractionTextureEnabled, KF.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, KF.REFRACTED_LIGHTS = !0;
                  const FF = this._getRadianceTexture();
                  FF ? (KF.REFRACTED_ENVIRONMENT = EF.e.RefractionTextureEnabled, KF.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.vN().useRightHandedSystem ? !FF.invertZ : FF.invertZ, KF.REFRACTED_ENVIRONMENT_LOCAL_CUBE = FF.isCube && FF.boundingBoxSize) : KF.REFRACTED_ENVIRONMENT = !1
                } else KF.REFRACTED_BACKGROUND = !1, KF.REFRACTED_LIGHTS = !1, KF.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? KF.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : KF.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === AF.c.LIGHTFALLOFF_STANDARD ? (KF.USEPHYSICALLIGHTFALLOFF = !1, KF.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === AF.c.LIGHTFALLOFF_GLTF ? (KF.USEPHYSICALLIGHTFALLOFF = !1, KF.USEGLTFLIGHTFALLOFF = !0) : (KF.USEPHYSICALLIGHTFALLOFF = !0, KF.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? KF.TWOSIDEDLIGHTING = !0 : KF.TWOSIDEDLIGHTING = !1, KF.MIRRORED = !!bF._mirroredCameraPosition, KF.SPECULARAA = oF.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(KF._areTexturesDirty || KF._areMiscDirty) && (KF.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, KF.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, KF.ALPHABLEND = this.needAlphaBlendingForMesh(cF)), KF._areTexturesDirty && (KF.TEXTURE_REPETITION_MODE = oF.version > 1 || oF.isWebGPU ? this.textureRepetitionMode : 0), KF._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(KF), KF.FORCENORMALFORWARD = this._forceNormalForward, KF.RADIANCEOCCLUSION = this._useRadianceOcclusion, KF.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && FF._noiseTextures[bF.uniqueId] && EF.e.ReflectionTextureEnabled ? (KF.ANISOTROPIC = !0, cF.isVerticesDataPresent(HF.o.TangentKind) || (KF._needUVs = !0, KF.MAINUV1 = !0), this._useGltfStyleAnisotropy && (KF.USE_GLTF_STYLE_ANISOTROPY = !0), KF.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, KF.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (KF.ANISOTROPIC = !1, KF.USE_GLTF_STYLE_ANISOTROPY = !1, KF.ANISOTROPIC_BASE = !1, KF.ANISOTROPIC_COAT = !1), KF.THIN_FILM = this.thinFilmWeight > 0, KF.IRIDESCENCE = this.thinFilmWeight > 0, KF.DISPERSION = this.transmissionDispersionScale > 0, KF.SCATTERING = this.hasScattering;
            if (KF.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, KF.TRANSMISSION_SLAB = this.transmissionWeight > 0, KF.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, KF.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !KF.PREPASS && (KF.SUBSURFACE_SLAB || KF.TRANSMISSION_SLAB_VOLUME)) {
              let FF = !1;
              if (!this.sssIrradianceTexture && bF.geometryBufferRenderer) {
                const cF = bF.geometryBufferRenderer.getTextureIndex(Oc.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = bF.geometryBufferRenderer.getGBuffer().textures[cF], FF = !0
              }
              if (!this.sssDepthTexture && bF.geometryBufferRenderer) {
                const cF = bF.geometryBufferRenderer.getTextureIndex(Oc.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = bF.geometryBufferRenderer.getGBuffer().textures[cF], FF = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (KF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, FF && (KF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            KF.FUZZ = this.fuzzWeight > 0 && EF.e.ReflectionTextureEnabled, KF.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, KF.FUZZ ? (cF.isVerticesDataPresent(HF.o.TangentKind) || (KF._needUVs = !0, KF.MAINUV1 = !0), this._environmentFuzzBRDFTexture = dF(this.vN()), KF.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, KF.FUZZENVIRONMENTBRDF = !1, KF.FUZZ_IBL_SAMPLES = 0), KF._areMiscDirty && ((0, WF.mb)(cF, bF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(cF), KF, this._applyDecalMapAfterDetailMap, this._useVertexPulling, IF, this._isVertexOutputInvariant), KF.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !cF.isVerticesDataPresent(HF.o.NormalKind), KF.DEBUGMODE = this._debugMode), (0, WF.cb)(bF, oF, this, KF, !!sF, uF, iF), this._eventInfo.defines = KF, this._eventInfo.mesh = cF, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, WF._)(cF, KF, !0, !0, !0, this._transparencyMode !== AF.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, cF = new WeakMap, KF = new WeakMap, sF = new WeakMap, uF = new WeakMap, iF = new WeakMap, bF = new WeakMap, oF = new WeakMap, rF = new WeakMap, GF = new WeakMap, kF = new WeakMap, QF = new WeakMap, YF = new WeakMap, zF = new WeakMap, BF = new WeakMap, JF = new WeakMap, SF = new WeakMap, VF = new WeakMap, tF = new WeakMap, RF = new WeakMap, pF = new WeakMap, fF = new WeakMap, MF = new WeakMap, aF = new WeakMap, qF = new WeakMap, PF = new WeakMap, TF = new WeakMap, yF = new WeakMap, OF = new WeakMap, UF = new WeakMap, hF = new WeakMap, mF = new WeakMap, jF = new WeakMap, wF = new WeakMap, vF = new WeakMap, Fc = new WeakMap, cc = new WeakMap, Ic = new WeakMap, Kc = new WeakMap, sc = new WeakMap, Ac = new WeakMap, uc = new WeakMap, ic = new WeakMap, bc = new WeakMap, oc = new WeakMap, Yc = new WeakMap, zc = new WeakMap, Bc = new WeakMap, Jc = new WeakMap, Sc = new WeakMap, Vc = new WeakMap, tc = new WeakMap, Rc = new WeakMap, pc = new WeakMap, ec = new WeakMap, Dc = new WeakMap, Lc = new WeakMap, Cc = new WeakMap, xc = new WeakMap, ac = new WeakMap, qc = new WeakMap, Pc = new WeakMap, Tc = new WeakMap, dc = new WeakMap, Xc = new WeakMap, yc = new WeakMap, lc = new WeakMap, Hc = new WeakMap, Uc = new WeakMap, mc = new WeakMap, Nc = new WeakMap, wc = new WeakMap, Wc = new WeakMap, vc = new WeakMap, FI = new WeakMap, cI = new WeakMap, II = new WeakMap, KI = new WeakMap, sI = new WeakMap, AI = new WeakMap, uI = new WeakMap, iI = new WeakMap, bI = new WeakMap, oI = new WeakMap, rI = new WeakMap, GI = new WeakMap, kI = new WeakMap, QI = new WeakMap, YI = new WeakMap, zI = new WeakMap, BI = new WeakMap, JI = new WeakMap, SI = new WeakMap, VI = new WeakMap, tI = new WeakMap, RI = new WeakMap, pI = new WeakMap, fI = new WeakMap, MI = new WeakMap, eI = new WeakMap, DI = new WeakMap, LI = new WeakMap, CI = new WeakMap, (() => {
          const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
          xI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], aI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], qI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], PI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], TI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], dI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], XI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], yI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], lI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], HI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], OI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], UI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], hI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], mI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], nI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], ZI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], jI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], NI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], wI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], EI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], gI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], WI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], vI = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], FK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], cK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], IK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], KK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], sK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], AK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], uK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], iK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], bK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], oK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], rK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], GK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], kK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], QK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], YK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], zK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], BK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], JK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], SK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], VK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], tK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], RK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], pK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], fK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], MK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], eK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], DK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], LK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], CK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], xK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], aK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], qK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], PK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], TK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], dK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], XK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], yK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], lK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], HK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], OK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], UK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], hK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], mK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], nK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], ZK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], jK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], NK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], wK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], EK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], gK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], WK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], vK = [(0, DF.c)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Is = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], ss = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], As = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], us = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], is = [(0, DF.K)()], bs = [(0, DF.K)()], os = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], rs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Gs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], ks = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Qs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsLightsDirty")], Ys = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], zs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsLightsDirty")], Bs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Ss = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Vs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Rs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, DF.d)("_markAllSubMeshesAsTexturesDirty")], fs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Ms = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], es = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], Cs = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], xs = [(0, DF.d)("_markAllSubMeshesAsMiscDirty")], as = [(0, DF.K)()], (0, eF.f)(FF, null, xI, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseWeight" in FF,
              get: FF => FF.baseWeight,
              set: (FF, cF) => {
                FF.baseWeight = cF
              }
            },
            metadata: cF
          }, Ts, ds), (0, eF.f)(FF, null, aI, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseWeightTexture" in FF,
              get: FF => FF.baseWeightTexture,
              set: (FF, cF) => {
                FF.baseWeightTexture = cF
              }
            },
            metadata: cF
          }, Xs, ys), (0, eF.f)(FF, null, qI, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseColor" in FF,
              get: FF => FF.baseColor,
              set: (FF, cF) => {
                FF.baseColor = cF
              }
            },
            metadata: cF
          }, ls, Hs), (0, eF.f)(FF, null, PI, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseColorTexture" in FF,
              get: FF => FF.baseColorTexture,
              set: (FF, cF) => {
                FF.baseColorTexture = cF
              }
            },
            metadata: cF
          }, Os, Us), (0, eF.f)(FF, null, TI, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseDiffuseRoughness" in FF,
              get: FF => FF.baseDiffuseRoughness,
              set: (FF, cF) => {
                FF.baseDiffuseRoughness = cF
              }
            },
            metadata: cF
          }, hs, ms), (0, eF.f)(FF, null, dI, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseDiffuseRoughnessTexture" in FF,
              get: FF => FF.baseDiffuseRoughnessTexture,
              set: (FF, cF) => {
                FF.baseDiffuseRoughnessTexture = cF
              }
            },
            metadata: cF
          }, ns, Zs), (0, eF.f)(FF, null, XI, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseMetalness" in FF,
              get: FF => FF.baseMetalness,
              set: (FF, cF) => {
                FF.baseMetalness = cF
              }
            },
            metadata: cF
          }, Ns, ws), (0, eF.f)(FF, null, yI, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseMetalnessTexture" in FF,
              get: FF => FF.baseMetalnessTexture,
              set: (FF, cF) => {
                FF.baseMetalnessTexture = cF
              }
            },
            metadata: cF
          }, Es, gs), (0, eF.f)(FF, null, lI, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularWeight" in FF,
              get: FF => FF.specularWeight,
              set: (FF, cF) => {
                FF.specularWeight = cF
              }
            },
            metadata: cF
          }, Ws, vs), (0, eF.f)(FF, null, HI, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularWeightTexture" in FF,
              get: FF => FF.specularWeightTexture,
              set: (FF, cF) => {
                FF.specularWeightTexture = cF
              }
            },
            metadata: cF
          }, FA, cA), (0, eF.f)(FF, null, OI, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularColor" in FF,
              get: FF => FF.specularColor,
              set: (FF, cF) => {
                FF.specularColor = cF
              }
            },
            metadata: cF
          }, IA, KA), (0, eF.f)(FF, null, UI, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularColorTexture" in FF,
              get: FF => FF.specularColorTexture,
              set: (FF, cF) => {
                FF.specularColorTexture = cF
              }
            },
            metadata: cF
          }, sA, AA), (0, eF.f)(FF, null, hI, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughness" in FF,
              get: FF => FF.specularRoughness,
              set: (FF, cF) => {
                FF.specularRoughness = cF
              }
            },
            metadata: cF
          }, uA, iA), (0, eF.f)(FF, null, mI, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughnessTexture" in FF,
              get: FF => FF.specularRoughnessTexture,
              set: (FF, cF) => {
                FF.specularRoughnessTexture = cF
              }
            },
            metadata: cF
          }, bA, oA), (0, eF.f)(FF, null, nI, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughnessAnisotropy" in FF,
              get: FF => FF.specularRoughnessAnisotropy,
              set: (FF, cF) => {
                FF.specularRoughnessAnisotropy = cF
              }
            },
            metadata: cF
          }, rA, GA), (0, eF.f)(FF, null, ZI, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughnessAnisotropyTexture" in FF,
              get: FF => FF.specularRoughnessAnisotropyTexture,
              set: (FF, cF) => {
                FF.specularRoughnessAnisotropyTexture = cF
              }
            },
            metadata: cF
          }, kA, QA), (0, eF.f)(FF, null, jI, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularIor" in FF,
              get: FF => FF.specularIor,
              set: (FF, cF) => {
                FF.specularIor = cF
              }
            },
            metadata: cF
          }, YA, zA), (0, eF.f)(FF, null, NI, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionWeight" in FF,
              get: FF => FF.transmissionWeight,
              set: (FF, cF) => {
                FF.transmissionWeight = cF
              }
            },
            metadata: cF
          }, BA, JA), (0, eF.f)(FF, null, wI, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionWeightTexture" in FF,
              get: FF => FF.transmissionWeightTexture,
              set: (FF, cF) => {
                FF.transmissionWeightTexture = cF
              }
            },
            metadata: cF
          }, SA, VA), (0, eF.f)(FF, null, EI, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionColor" in FF,
              get: FF => FF.transmissionColor,
              set: (FF, cF) => {
                FF.transmissionColor = cF
              }
            },
            metadata: cF
          }, tA, RA), (0, eF.f)(FF, null, gI, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionColorTexture" in FF,
              get: FF => FF.transmissionColorTexture,
              set: (FF, cF) => {
                FF.transmissionColorTexture = cF
              }
            },
            metadata: cF
          }, pA, fA), (0, eF.f)(FF, null, WI, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDepth" in FF,
              get: FF => FF.transmissionDepth,
              set: (FF, cF) => {
                FF.transmissionDepth = cF
              }
            },
            metadata: cF
          }, MA, eA), (0, eF.f)(FF, null, vI, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDepthTexture" in FF,
              get: FF => FF.transmissionDepthTexture,
              set: (FF, cF) => {
                FF.transmissionDepthTexture = cF
              }
            },
            metadata: cF
          }, DA, LA), (0, eF.f)(FF, null, FK, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionScatter" in FF,
              get: FF => FF.transmissionScatter,
              set: (FF, cF) => {
                FF.transmissionScatter = cF
              }
            },
            metadata: cF
          }, CA, xA), (0, eF.f)(FF, null, cK, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionScatterTexture" in FF,
              get: FF => FF.transmissionScatterTexture,
              set: (FF, cF) => {
                FF.transmissionScatterTexture = cF
              }
            },
            metadata: cF
          }, aA, qA), (0, eF.f)(FF, null, IK, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionScatterAnisotropy" in FF,
              get: FF => FF.transmissionScatterAnisotropy,
              set: (FF, cF) => {
                FF.transmissionScatterAnisotropy = cF
              }
            },
            metadata: cF
          }, PA, TA), (0, eF.f)(FF, null, KK, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDispersionScale" in FF,
              get: FF => FF.transmissionDispersionScale,
              set: (FF, cF) => {
                FF.transmissionDispersionScale = cF
              }
            },
            metadata: cF
          }, dA, XA), (0, eF.f)(FF, null, sK, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDispersionScaleTexture" in FF,
              get: FF => FF.transmissionDispersionScaleTexture,
              set: (FF, cF) => {
                FF.transmissionDispersionScaleTexture = cF
              }
            },
            metadata: cF
          }, yA, lA), (0, eF.f)(FF, null, AK, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDispersionAbbeNumber" in FF,
              get: FF => FF.transmissionDispersionAbbeNumber,
              set: (FF, cF) => {
                FF.transmissionDispersionAbbeNumber = cF
              }
            },
            metadata: cF
          }, HA, OA), (0, eF.f)(FF, null, uK, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceWeight" in FF,
              get: FF => FF.subsurfaceWeight,
              set: (FF, cF) => {
                FF.subsurfaceWeight = cF
              }
            },
            metadata: cF
          }, UA, hA), (0, eF.f)(FF, null, iK, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceWeightTexture" in FF,
              get: FF => FF.subsurfaceWeightTexture,
              set: (FF, cF) => {
                FF.subsurfaceWeightTexture = cF
              }
            },
            metadata: cF
          }, mA, nA), (0, eF.f)(FF, null, bK, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceColor" in FF,
              get: FF => FF.subsurfaceColor,
              set: (FF, cF) => {
                FF.subsurfaceColor = cF
              }
            },
            metadata: cF
          }, ZA, jA), (0, eF.f)(FF, null, oK, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceColorTexture" in FF,
              get: FF => FF.subsurfaceColorTexture,
              set: (FF, cF) => {
                FF.subsurfaceColorTexture = cF
              }
            },
            metadata: cF
          }, NA, wA), (0, eF.f)(FF, null, rK, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceRadius" in FF,
              get: FF => FF.subsurfaceRadius,
              set: (FF, cF) => {
                FF.subsurfaceRadius = cF
              }
            },
            metadata: cF
          }, EA, gA), (0, eF.f)(FF, null, GK, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceRadiusScale" in FF,
              get: FF => FF.subsurfaceRadiusScale,
              set: (FF, cF) => {
                FF.subsurfaceRadiusScale = cF
              }
            },
            metadata: cF
          }, WA, vA), (0, eF.f)(FF, null, kK, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceRadiusScaleTexture" in FF,
              get: FF => FF.subsurfaceRadiusScaleTexture,
              set: (FF, cF) => {
                FF.subsurfaceRadiusScaleTexture = cF
              }
            },
            metadata: cF
          }, Fu, cu), (0, eF.f)(FF, null, QK, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceScatterAnisotropy" in FF,
              get: FF => FF.subsurfaceScatterAnisotropy,
              set: (FF, cF) => {
                FF.subsurfaceScatterAnisotropy = cF
              }
            },
            metadata: cF
          }, Iu, Ku), (0, eF.f)(FF, null, YK, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatWeight" in FF,
              get: FF => FF.coatWeight,
              set: (FF, cF) => {
                FF.coatWeight = cF
              }
            },
            metadata: cF
          }, su, Au), (0, eF.f)(FF, null, zK, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatWeightTexture" in FF,
              get: FF => FF.coatWeightTexture,
              set: (FF, cF) => {
                FF.coatWeightTexture = cF
              }
            },
            metadata: cF
          }, uu, iu), (0, eF.f)(FF, null, BK, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatColor" in FF,
              get: FF => FF.coatColor,
              set: (FF, cF) => {
                FF.coatColor = cF
              }
            },
            metadata: cF
          }, bu, ou), (0, eF.f)(FF, null, JK, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatColorTexture" in FF,
              get: FF => FF.coatColorTexture,
              set: (FF, cF) => {
                FF.coatColorTexture = cF
              }
            },
            metadata: cF
          }, ru, Gu), (0, eF.f)(FF, null, SK, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughness" in FF,
              get: FF => FF.coatRoughness,
              set: (FF, cF) => {
                FF.coatRoughness = cF
              }
            },
            metadata: cF
          }, ku, Qu), (0, eF.f)(FF, null, VK, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughnessTexture" in FF,
              get: FF => FF.coatRoughnessTexture,
              set: (FF, cF) => {
                FF.coatRoughnessTexture = cF
              }
            },
            metadata: cF
          }, Yu, zu), (0, eF.f)(FF, null, tK, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughnessAnisotropy" in FF,
              get: FF => FF.coatRoughnessAnisotropy,
              set: (FF, cF) => {
                FF.coatRoughnessAnisotropy = cF
              }
            },
            metadata: cF
          }, Bu, Ju), (0, eF.f)(FF, null, RK, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughnessAnisotropyTexture" in FF,
              get: FF => FF.coatRoughnessAnisotropyTexture,
              set: (FF, cF) => {
                FF.coatRoughnessAnisotropyTexture = cF
              }
            },
            metadata: cF
          }, Su, Vu), (0, eF.f)(FF, null, pK, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatIor" in FF,
              get: FF => FF.coatIor,
              set: (FF, cF) => {
                FF.coatIor = cF
              }
            },
            metadata: cF
          }, tu, Ru), (0, eF.f)(FF, null, fK, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatDarkening" in FF,
              get: FF => FF.coatDarkening,
              set: (FF, cF) => {
                FF.coatDarkening = cF
              }
            },
            metadata: cF
          }, pu, fu), (0, eF.f)(FF, null, MK, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatDarkeningTexture" in FF,
              get: FF => FF.coatDarkeningTexture,
              set: (FF, cF) => {
                FF.coatDarkeningTexture = cF
              }
            },
            metadata: cF
          }, Mu, eu), (0, eF.f)(FF, null, eK, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzWeight" in FF,
              get: FF => FF.fuzzWeight,
              set: (FF, cF) => {
                FF.fuzzWeight = cF
              }
            },
            metadata: cF
          }, Du, Lu), (0, eF.f)(FF, null, DK, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzWeightTexture" in FF,
              get: FF => FF.fuzzWeightTexture,
              set: (FF, cF) => {
                FF.fuzzWeightTexture = cF
              }
            },
            metadata: cF
          }, Cu, xu), (0, eF.f)(FF, null, LK, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzColor" in FF,
              get: FF => FF.fuzzColor,
              set: (FF, cF) => {
                FF.fuzzColor = cF
              }
            },
            metadata: cF
          }, au, qu), (0, eF.f)(FF, null, CK, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzColorTexture" in FF,
              get: FF => FF.fuzzColorTexture,
              set: (FF, cF) => {
                FF.fuzzColorTexture = cF
              }
            },
            metadata: cF
          }, Pu, Tu), (0, eF.f)(FF, null, xK, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzRoughness" in FF,
              get: FF => FF.fuzzRoughness,
              set: (FF, cF) => {
                FF.fuzzRoughness = cF
              }
            },
            metadata: cF
          }, du, Xu), (0, eF.f)(FF, null, aK, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzRoughnessTexture" in FF,
              get: FF => FF.fuzzRoughnessTexture,
              set: (FF, cF) => {
                FF.fuzzRoughnessTexture = cF
              }
            },
            metadata: cF
          }, yu, lu), (0, eF.f)(FF, null, qK, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryThinWalled" in FF,
              get: FF => FF.geometryThinWalled,
              set: (FF, cF) => {
                FF.geometryThinWalled = cF
              }
            },
            metadata: cF
          }, Hu, Ou), (0, eF.f)(FF, null, PK, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryNormalTexture" in FF,
              get: FF => FF.geometryNormalTexture,
              set: (FF, cF) => {
                FF.geometryNormalTexture = cF
              }
            },
            metadata: cF
          }, Uu, hu), (0, eF.f)(FF, null, TK, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryTangent" in FF,
              get: FF => FF.geometryTangent,
              set: (FF, cF) => {
                FF.geometryTangent = cF
              }
            },
            metadata: cF
          }, mu, nu), (0, eF.f)(FF, null, dK, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryTangentTexture" in FF,
              get: FF => FF.geometryTangentTexture,
              set: (FF, cF) => {
                FF.geometryTangentTexture = cF
              }
            },
            metadata: cF
          }, Zu, ju), (0, eF.f)(FF, null, XK, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryCoatNormalTexture" in FF,
              get: FF => FF.geometryCoatNormalTexture,
              set: (FF, cF) => {
                FF.geometryCoatNormalTexture = cF
              }
            },
            metadata: cF
          }, Nu, wu), (0, eF.f)(FF, null, yK, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryCoatTangent" in FF,
              get: FF => FF.geometryCoatTangent,
              set: (FF, cF) => {
                FF.geometryCoatTangent = cF
              }
            },
            metadata: cF
          }, Eu, gu), (0, eF.f)(FF, null, lK, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryCoatTangentTexture" in FF,
              get: FF => FF.geometryCoatTangentTexture,
              set: (FF, cF) => {
                FF.geometryCoatTangentTexture = cF
              }
            },
            metadata: cF
          }, Wu, vu), (0, eF.f)(FF, null, HK, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryOpacity" in FF,
              get: FF => FF.geometryOpacity,
              set: (FF, cF) => {
                FF.geometryOpacity = cF
              }
            },
            metadata: cF
          }, Fi, ci), (0, eF.f)(FF, null, OK, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryOpacityTexture" in FF,
              get: FF => FF.geometryOpacityTexture,
              set: (FF, cF) => {
                FF.geometryOpacityTexture = cF
              }
            },
            metadata: cF
          }, Ii, Ki), (0, eF.f)(FF, null, UK, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryThickness" in FF,
              get: FF => FF.geometryThickness,
              set: (FF, cF) => {
                FF.geometryThickness = cF
              }
            },
            metadata: cF
          }, si, Ai), (0, eF.f)(FF, null, hK, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryThicknessTexture" in FF,
              get: FF => FF.geometryThicknessTexture,
              set: (FF, cF) => {
                FF.geometryThicknessTexture = cF
              }
            },
            metadata: cF
          }, ui, ii), (0, eF.f)(FF, null, mK, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissionLuminance" in FF,
              get: FF => FF.emissionLuminance,
              set: (FF, cF) => {
                FF.emissionLuminance = cF
              }
            },
            metadata: cF
          }, bi, oi), (0, eF.f)(FF, null, nK, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissionColor" in FF,
              get: FF => FF.emissionColor,
              set: (FF, cF) => {
                FF.emissionColor = cF
              }
            },
            metadata: cF
          }, ri, Gi), (0, eF.f)(FF, null, ZK, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissionColorTexture" in FF,
              get: FF => FF.emissionColorTexture,
              set: (FF, cF) => {
                FF.emissionColorTexture = cF
              }
            },
            metadata: cF
          }, ki, Qi), (0, eF.f)(FF, null, jK, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmWeight" in FF,
              get: FF => FF.thinFilmWeight,
              set: (FF, cF) => {
                FF.thinFilmWeight = cF
              }
            },
            metadata: cF
          }, Yi, zi), (0, eF.f)(FF, null, NK, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmWeightTexture" in FF,
              get: FF => FF.thinFilmWeightTexture,
              set: (FF, cF) => {
                FF.thinFilmWeightTexture = cF
              }
            },
            metadata: cF
          }, Bi, Ji), (0, eF.f)(FF, null, wK, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmThickness" in FF,
              get: FF => FF.thinFilmThickness,
              set: (FF, cF) => {
                FF.thinFilmThickness = cF
              }
            },
            metadata: cF
          }, Si, Vi), (0, eF.f)(FF, null, EK, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmThicknessMin" in FF,
              get: FF => FF.thinFilmThicknessMin,
              set: (FF, cF) => {
                FF.thinFilmThicknessMin = cF
              }
            },
            metadata: cF
          }, ti, Ri), (0, eF.f)(FF, null, gK, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmThicknessTexture" in FF,
              get: FF => FF.thinFilmThicknessTexture,
              set: (FF, cF) => {
                FF.thinFilmThicknessTexture = cF
              }
            },
            metadata: cF
          }, fi, Mi), (0, eF.f)(FF, null, WK, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmIor" in FF,
              get: FF => FF.thinFilmIor,
              set: (FF, cF) => {
                FF.thinFilmIor = cF
              }
            },
            metadata: cF
          }, ei, Di), (0, eF.f)(FF, null, vK, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "ambientOcclusionTexture" in FF,
              get: FF => FF.ambientOcclusionTexture,
              set: (FF, cF) => {
                FF.ambientOcclusionTexture = cF
              }
            },
            metadata: cF
          }, Li, Ci), (0, eF.f)(FF, null, Fs, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: FF => "directIntensity" in FF,
              get: FF => FF.directIntensity,
              set: (FF, cF) => {
                FF.directIntensity = cF
              }
            },
            metadata: cF
          }, xi, ai), (0, eF.f)(FF, null, cs, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: FF => "environmentIntensity" in FF,
              get: FF => FF.environmentIntensity,
              set: (FF, cF) => {
                FF.environmentIntensity = cF
              }
            },
            metadata: cF
          }, qi, Pi), (0, eF.f)(FF, null, Is, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useSpecularWeightFromTextureAlpha" in FF,
              get: FF => FF.useSpecularWeightFromTextureAlpha,
              set: (FF, cF) => {
                FF.useSpecularWeightFromTextureAlpha = cF
              }
            },
            metadata: cF
          }, Ti, di), (0, eF.f)(FF, null, Ks, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceAlphaTest" in FF,
              get: FF => FF.forceAlphaTest,
              set: (FF, cF) => {
                FF.forceAlphaTest = cF
              }
            },
            metadata: cF
          }, Xi, yi), (0, eF.f)(FF, null, ss, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaCutOff" in FF,
              get: FF => FF.alphaCutOff,
              set: (FF, cF) => {
                FF.alphaCutOff = cF
              }
            },
            metadata: cF
          }, li, Hi), (0, eF.f)(FF, null, As, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAmbientOcclusionFromMetallicTextureRed" in FF,
              get: FF => FF.useAmbientOcclusionFromMetallicTextureRed,
              set: (FF, cF) => {
                FF.useAmbientOcclusionFromMetallicTextureRed = cF
              }
            },
            metadata: cF
          }, Oi, Ui), (0, eF.f)(FF, null, us, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAmbientInGrayScale" in FF,
              get: FF => FF.useAmbientInGrayScale,
              set: (FF, cF) => {
                FF.useAmbientInGrayScale = cF
              }
            },
            metadata: cF
          }, mi, ni), (0, eF.f)(FF, null, is, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: FF => "usePhysicalLightFalloff" in FF,
              get: FF => FF.usePhysicalLightFalloff
            },
            metadata: cF
          }, null, Ps), (0, eF.f)(FF, null, bs, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: FF => "useGLTFLightFalloff" in FF,
              get: FF => FF.useGLTFLightFalloff
            },
            metadata: cF
          }, null, Ps), (0, eF.f)(FF, null, os, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "useObjectSpaceNormalMap" in FF,
              get: FF => FF.useObjectSpaceNormalMap,
              set: (FF, cF) => {
                FF.useObjectSpaceNormalMap = cF
              }
            },
            metadata: cF
          }, Zi, ji), (0, eF.f)(FF, null, rs, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallax" in FF,
              get: FF => FF.useParallax,
              set: (FF, cF) => {
                FF.useParallax = cF
              }
            },
            metadata: cF
          }, Ni, wi), (0, eF.f)(FF, null, Gs, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallaxOcclusion" in FF,
              get: FF => FF.useParallaxOcclusion,
              set: (FF, cF) => {
                FF.useParallaxOcclusion = cF
              }
            },
            metadata: cF
          }, Ei, gi), (0, eF.f)(FF, null, ks, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: FF => "parallaxScaleBias" in FF,
              get: FF => FF.parallaxScaleBias,
              set: (FF, cF) => {
                FF.parallaxScaleBias = cF
              }
            },
            metadata: cF
          }, Wi, vi), (0, eF.f)(FF, null, Qs, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "disableLighting" in FF,
              get: FF => FF.disableLighting,
              set: (FF, cF) => {
                FF.disableLighting = cF
              }
            },
            metadata: cF
          }, Fb, cb), (0, eF.f)(FF, null, Ys, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceIrradianceInFragment" in FF,
              get: FF => FF.forceIrradianceInFragment,
              set: (FF, cF) => {
                FF.forceIrradianceInFragment = cF
              }
            },
            metadata: cF
          }, Ib, Kb), (0, eF.f)(FF, null, zs, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: FF => "maxSimultaneousLights" in FF,
              get: FF => FF.maxSimultaneousLights,
              set: (FF, cF) => {
                FF.maxSimultaneousLights = cF
              }
            },
            metadata: cF
          }, sb, Ab), (0, eF.f)(FF, null, Bs, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapX" in FF,
              get: FF => FF.invertNormalMapX,
              set: (FF, cF) => {
                FF.invertNormalMapX = cF
              }
            },
            metadata: cF
          }, ub, ib), (0, eF.f)(FF, null, Ss, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapY" in FF,
              get: FF => FF.invertNormalMapY,
              set: (FF, cF) => {
                FF.invertNormalMapY = cF
              }
            },
            metadata: cF
          }, bb, ob), (0, eF.f)(FF, null, Vs, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "twoSidedLighting" in FF,
              get: FF => FF.twoSidedLighting,
              set: (FF, cF) => {
                FF.twoSidedLighting = cF
              }
            },
            metadata: cF
          }, rb, Gb), (0, eF.f)(FF, null, ts, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAlphaFresnel" in FF,
              get: FF => FF.useAlphaFresnel,
              set: (FF, cF) => {
                FF.useAlphaFresnel = cF
              }
            },
            metadata: cF
          }, kb, Qb), (0, eF.f)(FF, null, Rs, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: FF => "useLinearAlphaFresnel" in FF,
              get: FF => FF.useLinearAlphaFresnel,
              set: (FF, cF) => {
                FF.useLinearAlphaFresnel = cF
              }
            },
            metadata: cF
          }, Yb, zb), (0, eF.f)(FF, null, ps, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "environmentBRDFTexture" in FF,
              get: FF => FF.environmentBRDFTexture,
              set: (FF, cF) => {
                FF.environmentBRDFTexture = cF
              }
            },
            metadata: cF
          }, Bb, Jb), (0, eF.f)(FF, null, fs, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceNormalForward" in FF,
              get: FF => FF.forceNormalForward,
              set: (FF, cF) => {
                FF.forceNormalForward = cF
              }
            },
            metadata: cF
          }, Sb, Vb), (0, eF.f)(FF, null, Ms, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: FF => "enableSpecularAntiAliasing" in FF,
              get: FF => FF.enableSpecularAntiAliasing,
              set: (FF, cF) => {
                FF.enableSpecularAntiAliasing = cF
              }
            },
            metadata: cF
          }, tb, Rb), (0, eF.f)(FF, null, es, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useHorizonOcclusion" in FF,
              get: FF => FF.useHorizonOcclusion,
              set: (FF, cF) => {
                FF.useHorizonOcclusion = cF
              }
            },
            metadata: cF
          }, pb, fb), (0, eF.f)(FF, null, Ds, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useRadianceOcclusion" in FF,
              get: FF => FF.useRadianceOcclusion,
              set: (FF, cF) => {
                FF.useRadianceOcclusion = cF
              }
            },
            metadata: cF
          }, Mb, eb), (0, eF.f)(FF, null, Ls, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: FF => "unlit" in FF,
              get: FF => FF.unlit,
              set: (FF, cF) => {
                FF.unlit = cF
              }
            },
            metadata: cF
          }, Db, Lb), (0, eF.f)(FF, null, Cs, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "applyDecalMapAfterDetailMap" in FF,
              get: FF => FF.applyDecalMapAfterDetailMap,
              set: (FF, cF) => {
                FF.applyDecalMapAfterDetailMap = cF
              }
            },
            metadata: cF
          }, Cb, xb), (0, eF.f)(FF, null, xs, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "debugMode" in FF,
              get: FF => FF.debugMode,
              set: (FF, cF) => {
                FF.debugMode = cF
              }
            },
            metadata: cF
          }, ab, qb), (0, eF.f)(FF, null, as, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "transparencyMode" in FF,
              get: FF => FF.transparencyMode
            },
            metadata: cF
          }, null, Ps), cF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cF
          })
        })(), FF.SSS_QUALITY_LOW = 0, FF.SSS_QUALITY_MEDIUM = 1, FF.SSS_QUALITY_HIGH = 2, FF._noiseTextures = {}, FF.ForceGLSL = !1, FF._ShaderLoader = new kc.c((() => [Promise.all([IF.e(669), IF.e(733)]).then((() => IF(67506))), Promise.all([IF.e(674), IF.e(670), IF.e(732), IF.e(737)]).then((() => IF(67517)))]), (() => [Promise.all([IF.e(688), IF.e(690), IF.e(736)]).then((() => IF(67556))), Promise.all([IF.e(688), IF.e(691), IF.e(735), IF.e(738)]).then((() => IF(67564)))])), FF
      })(),
      vc = !1;
    vc || (vc = !0, (0, NF.f)(), (0, Uc.i)("BABYLON.OpenPBRMaterial", Wc));
    var FI = IF(40097);
    class cI {
      constructor(FF) {
        this.name = Tc.d.NAME_PROCEDURALTEXTURE, this.bB = FF
      }
      register() {
        this.bB._beforeClearStage.registerStep(Tc.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.bB.proceduralTexturesEnabled) {
          Mc.l.StartPerformanceCounter("Procedural textures", this.bB.proceduralTextures.length > 0);
          for (let FF = 0; FF < this.bB.proceduralTextures.length; FF++) {
            const cF = this.bB.proceduralTextures[FF];
            cF._shouldRender() && cF.render()
          }
          Mc.l.EndPerformanceCounter("Procedural textures", this.bB.proceduralTextures.length > 0)
        }
      }
    }
    var II = IF(43796);
    let KI = (() => {
      var FF;
      let cF, KF, sF, uF, iF, bF = xF.e,
        oF = [],
        rF = [],
        GF = [],
        kF = [],
        QF = [],
        YF = [],
        BF = [],
        JF = [],
        SF = [];
      return FF = class extends bF {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(FF, cF, IF, KF) {
          let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, KF, !AF), this.isEnabled = ((0, eF.h)(this, oF), (0, eF.h)(this, rF, !0)), this.autoClear = ((0, eF.h)(this, GF), (0, eF.h)(this, kF, !0)), this.onGenerated = (0, eF.h)(this, QF), this.onGeneratedObservable = new FI.c, this.onBeforeGenerationObservable = new FI.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, eF.h)(this, YF, void 0), this._drawWrapper = (0, eF.h)(this, BF), this._textures = {}, this._size = (0, eF.h)(this, JF, void 0), this._textureType = (0, eF.h)(this, SF), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === sF || sF instanceof xF.e ? (this._options = {}, this._fallbackTexture = sF) : (this._options = sF, this._fallbackTexture = sF.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let bF = (KF = this.vN() || zF.e.LastCreatedScene)._getComponent(Tc.d.NAME_PROCEDURALTEXTURE);
          bF || (bF = new cI(KF), KF.cuF(bF)), this._options.skipSceneRegistration || KF.proceduralTextures.push(this), this._fullEngine = KF.gY(), this.name = FF, this.isRenderTarget = !0, this._size = cF, this._textureType = iF, this._generateMipMaps = AF, this._drawWrapper = new II.e(this._fullEngine), this.setFragment(IF);
          const VF = this._createRtWrapper(uF, cF, AF, iF);
          this._texture = VF.texture;
          const tF = [];
          tF.push(1, 1), tF.push(-1, 1), tF.push(-1, -1), tF.push(1, -1), this._vertexBuffers[HF.o.PositionKind] = new HF.o(this._fullEngine, tF, HF.o.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(FF, cF, IF, KF) {
          return FF ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(cF, {
            generateMipMaps: IF,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: KF,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(cF, {
            generateMipMaps: IF,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: KF,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(FF) {
          this._drawWrapper.effect = FF
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((FF => {
            this._contentData = this.readPixels(0, 0, FF), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const FF = this._fullEngine,
            cF = [];
          cF.push(0), cF.push(1), cF.push(2), cF.push(0), cF.push(2), cF.push(3), this._indexBuffer = FF.createIndexBuffer(cF)
        }
        _rebuild() {
          const FF = this._vertexBuffers[HF.o.PositionKind];
          FF && FF._rebuild(), this._createIndexBuffer(), this.refreshRate === ec.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = ec.e.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(FF) {
          if (this.isReady()) return void FF(this);
          const cF = this.getEffect();
          cF && cF.executeWhenCompiled((() => {
            FF(this)
          }))
        }
        isReady() {
          const FF = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const cF = this._getDefines();
          if (this._drawWrapper.effect && cF === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const KF = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== cF && (this._cachedDefines = cF, this._drawWrapper.effect = FF.createEffect(KF, [HF.o.PositionKind], this._uniforms, this._samplers, cF, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([IF.e(741).then((() => IF(67639))), this._options.extraInitializationsAsync()]) : await Promise.all([IF.e(742).then((() => IF(67644))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await IF.e(741).then((() => IF(67639))) : await IF.e(742).then((() => IF(67644)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(FF) {
          this._fragment = FF
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(FF) {
          this._refreshRate = FF, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(FF, cF) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const IF = this._texture.isCube;
          this._rtWrapper.dispose();
          const KF = this._createRtWrapper(IF, FF, cF, this._textureType);
          this._texture = KF.texture, this._size = FF, this._generateMipMaps = cF
        }
        _checkUniform(FF) {
          -1 === this._uniforms.indexOf(FF) && this._uniforms.push(FF)
        }
        setTexture(FF, cF) {
          return -1 === this._samplers.indexOf(FF) && this._samplers.push(FF), this._textures[FF] = cF, this
        }
        setFloat(FF, cF) {
          return this._checkUniform(FF), this._floats[FF] = cF, this
        }
        setInt(FF, cF) {
          return this._checkUniform(FF), this._ints[FF] = cF, this
        }
        setFloats(FF, cF) {
          return this._checkUniform(FF), this._floatsArrays[FF] = cF, this
        }
        setColor3(FF, cF) {
          return this._checkUniform(FF), this._colors3[FF] = cF, this
        }
        setColor4(FF, cF) {
          return this._checkUniform(FF), this._colors4[FF] = cF, this
        }
        setVector2(FF, cF) {
          return this._checkUniform(FF), this._vectors2[FF] = cF, this
        }
        setVector3(FF, cF) {
          return this._checkUniform(FF), this._vectors3[FF] = cF, this
        }
        setVector4(FF, cF) {
          return this._checkUniform(FF), this._vectors4[FF] = cF, this
        }
        setMatrix(FF, cF) {
          return this._checkUniform(FF), this._matrices[FF] = cF, this
        }
        render(FF) {
          const cF = this.vN();
          if (!cF) return;
          const IF = this._fullEngine;
          if (IF.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), IF.setState(!1), !this.nodeMaterialSource) {
            for (const FF in this._textures) this._drawWrapper.effect.setTexture(FF, this._textures[FF]);
            for (const FF in this._ints) this._drawWrapper.effect.setInt(FF, this._ints[FF]);
            for (const FF in this._floats) this._drawWrapper.effect.setFloat(FF, this._floats[FF]);
            for (const FF in this._floatsArrays) this._drawWrapper.effect.setArray(FF, this._floatsArrays[FF]);
            for (const FF in this._colors3) this._drawWrapper.effect.setColor3(FF, this._colors3[FF]);
            for (const FF in this._colors4) {
              const cF = this._colors4[FF];
              this._drawWrapper.effect.setFloat4(FF, cF.r, cF.g, cF.b, cF.a)
            }
            for (const FF in this._vectors2) this._drawWrapper.effect.setVector2(FF, this._vectors2[FF]);
            for (const FF in this._vectors3) this._drawWrapper.effect.setVector3(FF, this._vectors3[FF]);
            for (const FF in this._vectors4) this._drawWrapper.effect.setVector4(FF, this._vectors4[FF]);
            for (const FF in this._matrices) this._drawWrapper.effect.setMatrix(FF, this._matrices[FF])
          }
          if (!this._texture || !this._rtWrapper) return;
          IF._enableGPUDebugMarkers && IF._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const KF = IF.currentViewport;
          if (this.isCube)
            for (let sF = 0; sF < 6; sF++) IF.bindFramebuffer(this._rtWrapper, sF, void 0, void 0, !0), IF.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", sF), this.autoClear && IF.clear(cF.clearColor, !0, !1, !1), IF.drawElementsType(AF.c.TriangleFillMode, 0, 6), IF.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let FF = 1;
            this._rtWrapper.is3D ? FF = this._rtWrapper.depth : this._rtWrapper.is2DArray && (FF = this._rtWrapper.layers);
            for (let KF = 0; KF < FF; KF++) {
              if (IF.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, KF), IF.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== FF ? KF / (FF - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", KF);
                for (const FF in this._textures) this._drawWrapper.effect.setTexture(FF, this._textures[FF])
              }
              this.autoClear && IF.clear(cF.clearColor, !0, !1, !1), IF.drawElementsType(AF.c.TriangleFillMode, 0, 6), IF.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          KF && IF.setViewport(KF), this.isCube && IF.generateMipMapsForCubemap(this._texture, !0), IF._enableGPUDebugMarkers && IF._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const cF = this.getSize(),
            IF = new FF(this.name, cF.width, this._fragment, this.vN(), this._fallbackTexture, this._generateMipMaps);
          return IF.hasAlpha = this.hasAlpha, IF.level = this.level, IF.coordinatesMode = this.coordinatesMode, IF
        }
        dispose() {
          const FF = this.vN();
          if (!FF) return;
          const cF = FF.proceduralTextures.indexOf(this);
          cF >= 0 && FF.proceduralTextures.splice(cF, 1);
          const IF = this._vertexBuffers[HF.o.PositionKind];
          IF && (IF.dispose(), this._vertexBuffers[HF.o.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const IF = "function" === typeof Symbol && Symbol.metadata ? Object.create(bF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, DF.K)()], KF = [(0, DF.K)()], sF = [(0, DF.K)()], uF = [(0, DF.K)()], iF = [(0, DF.K)()], (0, eF.f)(FF, null, iF, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: FF => "refreshRate" in FF,
            get: FF => FF.refreshRate
          },
          metadata: IF
        }, null, oF), (0, eF.f)(null, null, cF, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, cF) => {
              FF.isEnabled = cF
            }
          },
          metadata: IF
        }, rF, GF), (0, eF.f)(null, null, KF, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: FF => "autoClear" in FF,
            get: FF => FF.autoClear,
            set: (FF, cF) => {
              FF.autoClear = cF
            }
          },
          metadata: IF
        }, kF, QF), (0, eF.f)(null, null, sF, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: FF => "_generateMipMaps" in FF,
            get: FF => FF._generateMipMaps,
            set: (FF, cF) => {
              FF._generateMipMaps = cF
            }
          },
          metadata: IF
        }, YF, BF), (0, eF.f)(null, null, uF, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: FF => "_size" in FF,
            get: FF => FF._size,
            set: (FF, cF) => {
              FF._size = cF
            }
          },
          metadata: IF
        }, JF, SF), IF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: IF
        })
      })(), FF
    })();

    function sI(FF) {
      return "texture" in FF
    }

    function AI(FF) {
      return "value" in FF
    }
    async function uI(FF, cF, KF) {
      const sF = [cF.red, cF.green, cF.blue, cF.alpha],
        AF = [],
        uF = [];
      for (let IF = 0; IF < 4; IF++) {
        const FF = sF[IF];
        if (FF)
          if (sI(FF)) {
            if (FF.sourceChannel < 0 || FF.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let cF = AF.indexOf(FF.texture); - 1 === cF && (cF = AF.length, AF.push(FF.texture)), uF[IF] = cF
          } else {
            if (!AI(FF)) throw new Error("Invalid channel input configuration");
            if (FF.value < 0 || FF.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            uF[IF] = -1
          }
        else uF[IF] = -1
      }
      let iF = cF.outputSize;
      if (!iF && AF.length > 0) {
        let FF = 0;
        for (const cF of AF) {
          const IF = cF.getSize(),
            KF = Math.max(IF.width, IF.height);
          KF > FF && (FF = KF, iF = IF.width === IF.height ? FF : IF)
        }
      }
      iF = iF || 512;
      const bF = [],
        oF = new Set;
      for (let IF = 0; IF < 4; IF++) {
        const FF = sF[IF],
          cF = ["RED", "GREEN", "BLUE", "ALPHA"][IF];
        if (FF && sI(FF)) {
          bF.push(`${cF}_FROM_TEXTURE`);
          const FF = uF[IF];
          oF.add(FF)
        }
      }
      oF.forEach((FF => {
        bF.push(`USE_TEXTURE${FF}`)
      }));
      const rF = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: KF.gY().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            KF.gY().isWebGPU ? await Promise.all([IF.e(739).then((() => IF(67630)))]) : await Promise.all([IF.e(740).then((() => IF(67633)))])
          },
          skipSceneRegistration: !0
        },
        GF = new KI(FF, iF, "textureMerger", KF, rF);
      GF.refreshRate = -1, GF.defines = bF.length > 0 ? "#define " + bF.join("\n#define ") + "\n" : "";
      for (let IF = 0; IF < AF.length; IF++) kF = AF[IF], (QF = GF).uOffset = kF.uOffset, QF.vOffset = kF.vOffset, QF.uScale = kF.uScale, QF.vScale = kF.vScale, QF.uAng = kF.uAng, QF.vAng = kF.vAng, QF.wAng = kF.wAng, QF.uRotationCenter = kF.uRotationCenter, QF.vRotationCenter = kF.vRotationCenter, GF.setTexture(`inputTexture${IF}`, AF[IF]);
      var kF, QF;
      for (let IF = 0; IF < 4; IF++) {
        const FF = sF[IF],
          cF = ["red", "green", "blue", "alpha"][IF];
        if (FF && sI(FF)) {
          const KF = uF[IF];
          GF.setInt(`${cF}TextureIndex`, KF), GF.setInt(`${cF}SourceChannel`, FF.sourceChannel)
        } else {
          let KF;
          KF = FF && AI(FF) ? FF.value : 3 === IF ? 1 : 0, GF.setFloat(`${cF}ConstantValue`, KF)
        }
      }
      return await new Promise(((FF, cF) => {
        GF.executeWhenReady((() => {
          try {
            GF.render(), FF(GF)
          } catch (IF) {
            cF(IF instanceof Error ? IF : new Error(String(IF)))
          }
        }))
      }))
    }

    function iI(FF, cF) {
      return {
        texture: FF,
        sourceChannel: cF
      }
    }

    function bI(FF) {
      return {
        value: FF
      }
    }

    function oI(FF, cF, IF, KF) {
      return {
        red: FF,
        green: cF,
        blue: IF,
        alpha: KF
      }
    }
    var rI = IF(43288),
      GI = IF(43393),
      kI = IF(40085),
      QI = IF(43443),
      YI = IF(43382);
    class zI {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class BI extends rI.b {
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
        return !!this._options?.enableMultiview || this.Lz > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zI;
        super(null), void 0 === FF.deterministicLockstep && (FF.deterministicLockstep = !1), void 0 !== FF.timeStep && (this._timeStep = FF.timeStep), void 0 === FF.lockstepMaxSteps && (FF.lockstepMaxSteps = 4), this._options = FF, kI.b.SetMatrixPrecision(!!FF.useHighPrecisionMatrix), this._caps = {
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
        }, FF.enableMultiview && (this._caps.multiview = {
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
        }, FF.renderingCanvas && (this._renderingCanvas = FF.renderingCanvas), LF.e.Log(`Babylon.js v${rI.b.Version} - Null engine`);
        const cF = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (cF.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (cF.Blob = function() {})
      }
      createVertexBuffer(FF) {
        const cF = new GI.b;
        return cF.references = 1, cF
      }
      createIndexBuffer(FF) {
        const cF = new GI.b;
        return cF.references = 1, cF
      }
      clear(FF, cF, IF) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(FF, cF, IF) {
        this._cachedViewport = FF
      }
      createUniformBuffer(FF) {
        const cF = new GI.b;
        return cF.references = 1, cF.capacity = FF instanceof Array ? FF.length * Float32Array.BYTES_PER_ELEMENT : FF.byteLength, cF
      }
      createDynamicUniformBuffer(FF) {
        return this.createUniformBuffer(FF)
      }
      updateUniformBuffer(FF, cF, IF, KF) {}
      bindUniformBufferBase(FF, cF, IF) {}
      bindUniformBlock(FF, cF, IF) {}
      createShaderProgram(FF, cF, IF, KF, sF) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(FF, cF) {
        return []
      }
      getAttributes(FF, cF) {
        return []
      }
      bindSamplers(FF) {
        this._currentEffect = null
      }
      enableEffect(FF) {
        FF = null !== FF && (0, YI.d)(FF) ? FF.effect : FF, this._currentEffect = FF, FF && (FF.onBind && FF.onBind(FF), FF._onBindObservable && FF._onBindObservable.notifyObservers(FF))
      }
      setStateCullFaceType(FF, cF) {}
      setState(FF) {}
      setIntArray(FF, cF) {
        return !0
      }
      setIntArray2(FF, cF) {
        return !0
      }
      setIntArray3(FF, cF) {
        return !0
      }
      setIntArray4(FF, cF) {
        return !0
      }
      setFloatArray(FF, cF) {
        return !0
      }
      setFloatArray2(FF, cF) {
        return !0
      }
      setFloatArray3(FF, cF) {
        return !0
      }
      setFloatArray4(FF, cF) {
        return !0
      }
      setArray(FF, cF) {
        return !0
      }
      setArray2(FF, cF) {
        return !0
      }
      setArray3(FF, cF) {
        return !0
      }
      setArray4(FF, cF) {
        return !0
      }
      setMatrices(FF, cF) {
        return !0
      }
      setMatrix3x3(FF, cF) {
        return !0
      }
      setMatrix2x2(FF, cF) {
        return !0
      }
      setFloat(FF, cF) {
        return !0
      }
      setFloat2(FF, cF, IF) {
        return !0
      }
      setFloat3(FF, cF, IF, KF) {
        return !0
      }
      setBool(FF, cF) {
        return !0
      }
      setFloat4(FF, cF, IF, KF, sF) {
        return !0
      }
      setAlphaMode(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[IF] !== FF && (this.alphaState.setAlphaBlend(0 !== FF, 0), cF || this.setDepthWrite(0 === FF), this._alphaMode[IF] = FF)
      }
      bindBuffers(FF, cF, IF) {}
      wipeCaches(FF) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, FF && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(FF, cF, IF, KF) {}
      drawElementsType(FF, cF, IF, KF) {}
      drawArraysType(FF, cF, IF, KF) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(FF) {}
      createTexture(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          uF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          iF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const bF = new Dc.e(this, 1),
          oF = String(FF);
        return bF.url = oF, bF.generateMipMaps = !cF, bF.samplingMode = sF, bF.invertY = IF, bF.baseWidth = this._options.textureSize, bF.baseHeight = this._options.textureSize, bF.width = this._options.textureSize, bF.height = this._options.textureSize, iF && (bF.format = iF), uF && (bF._buffer = uF), bF.isReady = !0, AF && setTimeout((() => {
          AF(bF)
        })), this._internalTexturesCache.push(bF), bF
      }
      _createHardwareRenderTargetWrapper(FF, cF, IF) {
        const KF = new QI.d(FF, cF, IF, this);
        return this._renderTargetWrapperCache.push(KF), KF
      }
      createRenderTargetTexture(FF, cF) {
        const IF = this._createHardwareRenderTargetWrapper(!1, !1, FF),
          KF = {};
        void 0 !== cF && "object" === typeof cF ? (KF.generateMipMaps = cF.generateMipMaps, KF.generateDepthBuffer = void 0 === cF.generateDepthBuffer || cF.generateDepthBuffer, KF.generateStencilBuffer = KF.generateDepthBuffer && cF.generateStencilBuffer, KF.type = void 0 === cF.type ? 0 : cF.type, KF.samplingMode = void 0 === cF.samplingMode ? 3 : cF.samplingMode) : (KF.generateMipMaps = cF, KF.generateDepthBuffer = !0, KF.generateStencilBuffer = !1, KF.type = 0, KF.samplingMode = 3);
        const sF = new Dc.e(this, 5);
        IF.setTexture(sF);
        const AF = FF.width || FF,
          uF = FF.height || FF;
        return IF._generateDepthBuffer = KF.generateDepthBuffer, IF._generateStencilBuffer = !!KF.generateStencilBuffer, sF.baseWidth = AF, sF.baseHeight = uF, sF.width = AF, sF.height = uF, sF.isReady = !0, sF.samples = 1, sF.generateMipMaps = !!KF.generateMipMaps, sF.samplingMode = KF.samplingMode, sF.type = KF.type, this._internalTexturesCache.push(sF), IF
      }
      createMultiviewRenderTargetTexture(FF, cF) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const IF = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: FF,
            height: cF
          }),
          KF = new Dc.e(this, 5, !0);
        return KF.baseWidth = FF, KF.baseHeight = cF, KF.width = FF, KF.height = cF, KF.isMultiview = !0, KF.isReady = !0, KF.format = 5, KF.samples = 1, IF.setTextures(KF), IF
      }
      bindMultiviewFramebuffer(FF) {
        this.bindFramebuffer(FF, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(FF, cF) {
        const IF = this._createHardwareRenderTargetWrapper(!1, !0, FF),
          KF = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...cF
          };
        KF.generateStencilBuffer = KF.generateDepthBuffer && KF.generateStencilBuffer, (1 !== KF.type || this._caps.textureFloatLinearFiltering) && (2 !== KF.type || this._caps.textureHalfFloatLinearFiltering) || (KF.samplingMode = 1), IF._generateDepthBuffer = KF.generateDepthBuffer, IF._generateStencilBuffer = !!KF.generateStencilBuffer;
        const sF = new Dc.e(this, 5);
        return sF.baseWidth = FF, sF.baseHeight = FF, sF.width = FF, sF.height = FF, sF.isReady = !0, sF.isCube = !0, sF.samples = 1, sF.generateMipMaps = !!KF.generateMipMaps, sF.samplingMode = KF.samplingMode, sF.type = KF.type, this._internalTexturesCache.push(sF), IF
      }
      updateTextureSamplingMode(FF, cF) {
        cF.samplingMode = FF
      }
      createRawTexture(FF, cF, IF, KF, sF, AF, uF) {
        let iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          bF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          oF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const rF = new Dc.e(this, 3);
        return rF.baseWidth = cF, rF.baseHeight = IF, rF.width = cF, rF.height = IF, rF.format = KF, rF.generateMipMaps = sF, rF.samplingMode = uF, rF.invertY = AF, rF._compression = iF, rF.type = bF, rF._useSRGBBuffer = oF, this._doNotHandleContextLost || (rF._bufferView = FF), rF
      }
      updateRawTexture(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        FF && (FF._bufferView = cF, FF.format = IF, FF.invertY = KF, FF._compression = sF, FF.type = AF, FF._useSRGBBuffer = uF)
      }
      bindFramebuffer(FF, cF, IF, KF, sF) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = FF, this._currentFramebuffer = null, this._cachedViewport && !sF && this.setViewport(this._cachedViewport, IF, KF)
      }
      unBindFramebuffer(FF) {
        let cF = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, cF && cF(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(FF) {
        const cF = new GI.b;
        return cF.references = 1, cF.capacity = 1, cF
      }
      updateDynamicTexture(FF, cF, IF) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(FF) {}
      updateDynamicIndexBuffer(FF, cF) {}
      updateDynamicVertexBuffer(FF, cF, IF, KF) {}
      _bindTextureDirectly(FF, cF) {
        return this._boundTexturesCache[this._activeChannel] !== cF && (this._boundTexturesCache[this._activeChannel] = cF, !0)
      }
      _bindTexture(FF, cF) {
        FF < 0 || this._bindTextureDirectly(0, cF)
      }
      _deleteBuffer(FF) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(FF) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(FF, cF, IF, KF, sF) {}
      _uploadDataToTextureDirectly(FF, cF) {}
      _uploadArrayBufferViewToTexture(FF, cF) {}
      _uploadImageToTexture(FF, cF) {}
    }
    IF(43504), IF(43534), IF(43495);
    async function JI(FF) {
      const cF = FF.getInternalTexture();
      if (!cF || 1 !== cF.source) return null;
      if (cF.invertY) {
        const cF = FF.vN()?.gY();
        if (!(cF instanceof BI)) return null
      }
      const IF = cF._buffer;
      let KF, AF = FF.mimeType;
      try {
        IF ? ArrayBuffer.isView(IF) ? KF = IF.buffer.slice(IF.byteOffset, IF.byteOffset + IF.byteLength) : IF instanceof ArrayBuffer ? KF = IF : IF instanceof Blob ? (KF = await IF.arrayBuffer(), AF = IF.type || AF) : "string" === typeof IF ? (KF = await sF.Tools.LoadFileAsync(IF), AF = (0, bF.e)(IF) || AF) : "undefined" !== typeof HTMLImageElement && IF instanceof HTMLImageElement && (KF = await sF.Tools.LoadFileAsync(IF.src), AF = (0, bF.e)(IF.src) || AF) : (KF = await sF.Tools.LoadFileAsync(cF.url), AF = (0, bF.e)(cF.url) || AF)
      } catch {
        return null
      }
      if (KF && !AF && cF.url) {
        const FF = cF.url.match(/^data:([^;,]+)/);
        AF = FF ? FF[1] : (0, bF.e)(cF.url)
      }
      return KF && AF ? {
        data: KF,
        mimeType: AF
      } : null
    }
    const SI = 1e-6,
      VI = new BF.Color3(.04, .04, .04),
      tI = 1024,
      RI = BF.Color3.White(),
      pI = BF.Color3.BlackReadOnly;

    function fI(FF) {
      switch (FF) {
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

    function MI(FF, cF, IF) {
      if (cF < VI.r) return 0;
      const KF = VI.r,
        sF = FF * IF / (1 - VI.r) + cF - 2 * VI.r,
        AF = sF * sF - 4 * KF * (VI.r - cF);
      return VF.Clamp((-sF + Math.sqrt(AF)) / (2 * KF), 0, 1)
    }

    function eI(FF) {
      const cF = FF.diffuseColor.toLinearSpace(FF.vN().gY().useExactSrgbConversions).scale(.5),
        IF = FF.alpha,
        KF = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new lF.n(0, 1),
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new lF.n(0, .1),
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new lF.n(0, .1),
            sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new lF.n(1300, .1);
          return function(FF, cF, IF, KF, sF) {
            return (1 - FF) * (1 - FF) * (1 - FF) * cF + 3 * (1 - FF) * (1 - FF) * FF * IF + 3 * (1 - FF) * FF * FF * KF + FF * FF * FF * sF
          }(Math.pow(FF / sF.x, .333333), cF.y, IF.y, KF.y, sF.y)
        }(VF.Clamp(FF.specularPower, 0, tI));
      return {
        baseColorFactor: [cF.r, cF.g, cF.b, IF],
        metallicFactor: 0,
        roughnessFactor: KF
      }
    }

    function DI(FF, cF) {
      cF.needAlphaBlending() ? FF.alphaMode = "BLEND" : cF.needAlphaTesting() && (FF.alphaMode = "MASK", FF.alphaCutoff = cF.alphaCutOff)
    }

    function LI(FF, cF, IF) {
      const KF = new Uint8Array(FF * cF * 4);
      for (let sF = 0; sF < KF.length; sF += 4) KF[sF] = KF[sF + 1] = KF[sF + 2] = KF[sF + 3] = 255;
      return pF.d.CreateRGBATexture(KF, FF, cF, IF)
    }

    function CI(FF) {
      if (FF instanceof Uint8Array) {
        const cF = FF.length,
          IF = new Float32Array(FF.length);
        for (let KF = 0; KF < cF; ++KF) IF[KF] = FF[KF] / 255;
        return IF
      }
      if (FF instanceof Float32Array) return FF;
      throw new Error("Unsupported pixel format!")
    }
    class xI {
      constructor(FF) {
        this._exporter = FF, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(FF) {
        return FF ? this._textureMap.get(FF.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(FF, cF) {
        const IF = eI(FF),
          KF = {
            name: FF.name
          };
        if (null == FF.backFaceCulling || FF.backFaceCulling || (FF.twoSidedLighting || sF.Tools.Warn(FF.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), KF.doubleSided = !0), cF) {
          const cF = [],
            sF = FF.diffuseTexture;
          sF && cF.push(this.exportTextureAsync(sF).then((FF => {
            FF && (IF.baseColorTexture = FF)
          })));
          const AF = FF.bumpTexture;
          AF && cF.push(this.exportTextureAsync(AF).then((FF => {
            FF && (KF.normalTexture = FF, 1 !== AF.level && (KF.normalTexture.scale = AF.level))
          })));
          const uF = FF.emissiveTexture;
          uF && (KF.emissiveFactor = [1, 1, 1], cF.push(this.exportTextureAsync(uF).then((FF => {
            FF && (KF.emissiveTexture = FF)
          }))));
          const iF = FF.ambientTexture;
          iF && cF.push(this.exportTextureAsync(iF).then((FF => {
            if (FF) {
              const cF = {
                index: FF.index
              };
              KF.occlusionTexture = cF
            }
          }))), cF.length > 0 && (this._exporter._materialNeedsUVsSet.add(FF), await Promise.all(cF))
        }(FF.alpha < 1 || FF.opacityTexture) && (FF.alphaMode === fF.c.ALPHA_COMBINE ? KF.alphaMode = "BLEND" : sF.Tools.Warn(FF.name + ": glTF 2.0 does not support alpha mode: " + FF.alphaMode.toString())), FF.emissiveColor && !FF.emissiveColor.equalsWithEpsilon(pI, SI) && (KF.emissiveFactor = FF.emissiveColor.fuF()), KF.pbrMetallicRoughness = IF, DI(KF, FF), await this._finishMaterialAsync(KF, FF);
        const AF = this._exporter._materials;
        return AF.push(KF), AF.length - 1
      }
      async _finishMaterialAsync(FF, cF) {
        const IF = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", FF, cF),
          KF = [];
        for (const sF of IF) KF.push(this.exportTextureAsync(sF));
        await Promise.all(KF), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", FF, cF)
      }
      _resizeTexturesToSameDimensions(FF, cF, IF) {
        const KF = FF ? FF.getSize() : {
            width: 0,
            height: 0
          },
          sF = cF ? cF.getSize() : {
            width: 0,
            height: 0
          };
        let AF, uF;
        return KF.width < sF.width ? (AF = FF && FF instanceof RF.b ? tF.i.CreateResizedCopy(FF, sF.width, sF.height, !0) : LI(sF.width, sF.height, IF), uF = cF) : KF.width > sF.width ? (uF = cF && cF instanceof RF.b ? tF.i.CreateResizedCopy(cF, KF.width, KF.height, !0) : LI(KF.width, KF.height, IF), AF = FF) : (AF = FF, uF = cF), {
          texture1: AF,
          texture2: uF
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(FF, cF, IF) {
        const KF = new Array;
        if (!FF && !cF) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const sF = FF ? FF.vN() : cF ? cF.vN() : null;
        if (sF) {
          const AF = this._resizeTexturesToSameDimensions(FF, cF, sF),
            uF = AF.texture1?.getSize();
          let iF, bF;
          const oF = uF.width,
            rF = uF.height,
            GF = await AF.texture1.readPixels(),
            kF = await AF.texture2.readPixels();
          if (!GF) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (iF = CI(GF), !kF) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          bF = CI(kF);
          const QF = bF.byteLength,
            YF = new Uint8Array(QF),
            zF = new Uint8Array(QF),
            JF = 4,
            SF = new BF.Color3(0, 0, 0);
          let VF = 0,
            tF = 0;
          for (let FF = 0; FF < rF; ++FF)
            for (let cF = 0; cF < oF; ++cF) {
              const KF = (oF * FF + cF) * JF,
                uF = {
                  diffuseColor: new BF.Color3(iF[KF], iF[KF + 1], iF[KF + 2]).toLinearSpace(sF.gY().useExactSrgbConversions).multiply(IF.diffuseColor),
                  specularColor: new BF.Color3(bF[KF], bF[KF + 1], bF[KF + 2]).toLinearSpace(sF.gY().useExactSrgbConversions).multiply(IF.specularColor),
                  glossiness: bF[KF + 3] * IF.glossiness
                },
                rF = this._convertSpecularGlossinessToMetallicRoughness(uF);
              SF.r = Math.max(SF.r, rF.baseColor.r), SF.g = Math.max(SF.g, rF.baseColor.g), SF.b = Math.max(SF.b, rF.baseColor.b), VF = Math.max(VF, rF.metallic), tF = Math.max(tF, rF.roughness), zF[KF] = 255 * rF.baseColor.r, zF[KF + 1] = 255 * rF.baseColor.g, zF[KF + 2] = 255 * rF.baseColor.b, zF[KF + 3] = AF.texture1.hasAlpha ? 255 * iF[KF + 3] : 255, YF[KF] = 0, YF[KF + 1] = 255 * rF.roughness, YF[KF + 2] = 255 * rF.metallic, YF[KF + 3] = 255
            }
          const RF = {
            baseColor: SF,
            metallic: VF,
            roughness: tF
          };
          let pF = !1,
            fF = !1;
          for (let FF = 0; FF < rF; ++FF)
            for (let cF = 0; cF < oF; ++cF) {
              const IF = (oF * FF + cF) * JF;
              zF[IF] /= RF.baseColor.r > SI ? RF.baseColor.r : 1, zF[IF + 1] /= RF.baseColor.g > SI ? RF.baseColor.g : 1, zF[IF + 2] /= RF.baseColor.b > SI ? RF.baseColor.b : 1;
              const KF = BF.Color3.FromInts(zF[IF], zF[IF + 1], zF[IF + 2]).toGammaSpace(sF.gY().useExactSrgbConversions);
              zF[IF] = 255 * KF.r, zF[IF + 1] = 255 * KF.g, zF[IF + 2] = 255 * KF.b, KF.equalsWithEpsilon(RI, SI) || (fF = !0), YF[IF + 1] /= RF.roughness > SI ? RF.roughness : 1, YF[IF + 2] /= RF.metallic > SI ? RF.metallic : 1;
              BF.Color3.FromInts(255, YF[IF + 1], YF[IF + 2]).equalsWithEpsilon(RI, SI) || (pF = !0)
            }
          return pF && KF.push((0, MF.EncodeImageAsync)(YF, oF, rF).then((FF => {
            RF.metallicRoughnessTextureData = FF
          }))), fF && KF.push((0, MF.EncodeImageAsync)(zF, oF, rF).then((FF => {
            RF.baseColorTextureData = FF
          }))), await Promise.all(KF).then((() => RF))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(FF) {
        const cF = this._getPerceivedBrightness(FF.diffuseColor),
          IF = this._getPerceivedBrightness(FF.specularColor),
          KF = 1 - this._getMaxComponent(FF.specularColor),
          sF = MI(cF, IF, KF),
          AF = FF.diffuseColor.scale(KF / (1 - VI.r) / Math.max(1 - sF, SI)),
          uF = FF.specularColor.subtract(VI.scale(1 - sF)).scale(1 / Math.max(sF, SI));
        let iF = BF.Color3.Lerp(AF, uF, sF * sF);
        iF = iF.clampToRef(0, 1, iF);
        return {
          baseColor: iF,
          metallic: sF,
          roughness: 1 - FF.glossiness
        }
      }
      _getPerceivedBrightness(FF) {
        return Math.sqrt(.299 * FF.r * FF.r + .587 * FF.g * FF.g + .114 * FF.b * FF.b)
      }
      _getMaxComponent(FF) {
        return Math.max(FF.r, Math.max(FF.g, FF.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        const oF = [],
          rF = {
            baseColor: FF,
            metallic: cF,
            roughness: IF
          };
        if (bF)
          if (uF instanceof Wc) {
            if (uF.geometryOpacityTexture) {
              const FF = KF && KF.getInternalTexture() ? KF.getInternalTexture().uniqueId : 0,
                cF = uF.geometryOpacityTexture && uF.geometryOpacityTexture.getInternalTexture() ? uF.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                IF = Number(`${FF}${cF}`),
                sF = this._textureMap.get(IF);
              sF ? iF.baseColorTexture = sF : oF.push(uI("baseColorOpacityTexture", oI(KF ? iI(KF, 0) : bI(1), KF ? iI(KF, 1) : bI(1), KF ? iI(KF, 2) : bI(1), iI(uF.geometryOpacityTexture, 0)), uF.vN()).then((async FF => {
                const cF = await this.exportTextureAsync(FF, IF);
                cF && (iF.baseColorTexture = cF)
              })))
            } else KF && oF.push(this.exportTextureAsync(KF).then((FF => {
              FF && (iF.baseColorTexture = FF)
            })));
            if (uF._useMetallicFromMetallicTextureBlue && sF) oF.push(this.exportTextureAsync(sF).then((FF => {
              FF && (iF.metallicRoughnessTexture = FF)
            })));
            else if (AF || sF) {
              const FF = sF && sF.getInternalTexture() ? sF.getInternalTexture().uniqueId : 0,
                cF = AF && AF.getInternalTexture() ? AF.getInternalTexture().uniqueId : 0,
                IF = Number(`${FF}${cF}`),
                KF = this._textureMap.get(IF);
              KF ? iF.metallicRoughnessTexture = KF : oF.push(uI("MetalRoughTexture", oI(uF.ambientOcclusionTexture ? iI(uF.ambientOcclusionTexture, 0) : bI(1), AF ? iI(AF, 0) : bI(1), sF ? iI(sF, 0) : bI(1)), uF.vN()).then((async FF => {
                const cF = await this.exportTextureAsync(FF, IF);
                cF && (iF.metallicRoughnessTexture = cF)
              })))
            }
          } else KF && oF.push(this.exportTextureAsync(KF).then((FF => {
            FF && (iF.baseColorTexture = FF)
          }))), sF && oF.push(this.exportTextureAsync(sF).then((FF => {
            FF && (iF.metallicRoughnessTexture = FF)
          })));
        return oF.length > 0 && (this._exporter._materialNeedsUVsSet.add(uF), await Promise.all(oF)), rF
      }
      _getTextureSampler(FF) {
        const cF = {};
        if (!FF || !(FF instanceof RF.b)) return cF;
        const IF = this._getGLTFTextureWrapMode(FF.wrapU);
        10497 !== IF && (cF.wrapS = IF);
        const KF = this._getGLTFTextureWrapMode(FF.wrapV);
        switch (10497 !== KF && (cF.wrapT = KF), FF.samplingMode) {
          case RF.b.LINEAR_LINEAR:
            cF.magFilter = 9729, cF.minFilter = 9729;
            break;
          case RF.b.LINEAR_NEAREST:
            cF.magFilter = 9729, cF.minFilter = 9728;
            break;
          case RF.b.NEAREST_LINEAR:
            cF.magFilter = 9728, cF.minFilter = 9729;
            break;
          case RF.b.NEAREST_LINEAR_MIPLINEAR:
            cF.magFilter = 9728, cF.minFilter = 9987;
            break;
          case RF.b.NEAREST_NEAREST:
            cF.magFilter = 9728, cF.minFilter = 9728;
            break;
          case RF.b.NEAREST_LINEAR_MIPNEAREST:
            cF.magFilter = 9728, cF.minFilter = 9985;
            break;
          case RF.b.LINEAR_NEAREST_MIPNEAREST:
            cF.magFilter = 9729, cF.minFilter = 9984;
            break;
          case RF.b.LINEAR_NEAREST_MIPLINEAR:
            cF.magFilter = 9729, cF.minFilter = 9986;
            break;
          case RF.b.NEAREST_NEAREST_MIPLINEAR:
            cF.magFilter = 9728, cF.minFilter = 9986;
            break;
          case RF.b.LINEAR_LINEAR_MIPLINEAR:
            cF.magFilter = 9729, cF.minFilter = 9987;
            break;
          case RF.b.LINEAR_LINEAR_MIPNEAREST:
            cF.magFilter = 9729, cF.minFilter = 9985;
            break;
          case RF.b.NEAREST_NEAREST_MIPNEAREST:
            cF.magFilter = 9728, cF.minFilter = 9984
        }
        return cF
      }
      _getGLTFTextureWrapMode(FF) {
        switch (FF) {
          case RF.b.WRAP_ADDRESSMODE:
            return 10497;
          case RF.b.CLAMP_ADDRESSMODE:
            return 33071;
          case RF.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return sF.Tools.Error(`Unsupported Texture Wrap Mode ${FF}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(FF, cF, IF) {
        const KF = {
            diffuseColor: FF._albedoColor,
            specularColor: FF._reflectivityColor,
            glossiness: FF._microSurface
          },
          sF = FF._albedoTexture,
          AF = FF._reflectivityTexture,
          uF = FF._useMicroSurfaceFromReflectivityMapAlpha;
        if (AF && !uF) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((sF || AF) && IF) {
          this._exporter._materialNeedsUVsSet.add(FF);
          const IF = this._exportTextureSampler(sF || AF),
            uF = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(sF, AF, KF),
            iF = this._exporter._textures;
          if (uF.baseColorTextureData) {
            const FF = await this._exportImageAsync(`baseColor${iF.length}`, uF.baseColorTextureData);
            cF.baseColorTexture = this._exportTextureInfo(FF, IF, sF?.coordinatesIndex)
          }
          if (uF.metallicRoughnessTextureData) {
            const FF = await this._exportImageAsync(`metallicRoughness${iF.length}`, uF.metallicRoughnessTextureData);
            cF.metallicRoughnessTexture = this._exportTextureInfo(FF, IF, AF?.coordinatesIndex)
          }
          return uF
        }
        return this._convertSpecularGlossinessToMetallicRoughness(KF)
      }
      async exportPBRMaterialAsync(FF, cF) {
        const IF = {},
          KF = {
            name: FF.name
          },
          sF = FF.isMetallicWorkflow();
        if (sF) {
          const cF = FF._albedoColor,
            KF = FF.alpha;
          cF && (IF.baseColorFactor = [cF.r, cF.g, cF.b, KF])
        }
        const AF = sF ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(FF._albedoColor, FF._metallic, FF._roughness, FF._albedoTexture, FF._metallicTexture, FF._metallicTexture, FF, IF, cF) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(FF, IF, cF);
        await this._setMetallicRoughnessPbrMaterialAsync(AF, FF, KF, IF, cF), await this._finishMaterialAsync(KF, FF);
        const uF = this._exporter._materials;
        return uF.push(KF), uF.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(FF, cF, IF, KF, AF) {
        if (DI(IF, cF), FF.baseColor.equalsWithEpsilon(RI, SI) && VF.WithinEpsilon(cF.alpha, 1, SI) || (KF.baseColorFactor = [FF.baseColor.r, FF.baseColor.g, FF.baseColor.b, cF.alpha]), null != FF.metallic && 1 !== FF.metallic && (KF.metallicFactor = FF.metallic), null != FF.roughness && 1 !== FF.roughness && (KF.roughnessFactor = FF.roughness), null == cF.backFaceCulling || cF.backFaceCulling || (cF._twoSidedLighting || sF.Tools.Warn(cF.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), IF.doubleSided = !0), AF) {
          const FF = [],
            sF = cF instanceof pc ? cF._bumpTexture : cF.geometryNormalTexture;
          sF && FF.push(this.exportTextureAsync(sF).then((FF => {
            FF && (IF.normalTexture = FF, 1 !== sF.level && (IF.normalTexture.scale = sF.level))
          })));
          const AF = cF instanceof pc ? cF._ambientTexture : cF.ambientOcclusionTexture;
          AF && FF.push(new Promise((async FF => {
            if (cF instanceof Wc && KF.metallicRoughnessTexture) {
              const cF = this._exportTextureSampler(AF),
                IF = this._exporter._textures[KF.metallicRoughnessTexture.index].source,
                sF = this._exportTextureInfo(IF, cF, AF.coordinatesIndex);
              return this._textureMap.set(AF.uniqueId, sF), this._exporter._extensionsPostExportTextures("exporter", sF, AF), FF(sF)
            }
            return FF(await this.exportTextureAsync(AF))
          })).then((async FF => {
            if (FF) {
              const KF = {
                index: FF.index,
                texCoord: FF.texCoord,
                extensions: FF.extensions
              };
              IF.occlusionTexture = KF, KF.strength = cF instanceof pc ? cF._ambientTextureStrength : cF.ambientOcclusionTexture.level
            }
          })));
          const uF = cF instanceof pc ? cF._emissiveTexture : cF.emissionColorTexture;
          uF && FF.push(this.exportTextureAsync(uF).then((FF => {
            FF && (IF.emissiveTexture = FF)
          }))), FF.length > 0 && (this._exporter._materialNeedsUVsSet.add(cF), await Promise.all(FF))
        }
        const uF = cF instanceof pc ? cF._emissiveColor : cF.emissionColor;
        uF.equalsWithEpsilon(pI, SI) || (IF.emissiveFactor = uF.fuF()), IF.pbrMetallicRoughness = KF
      }
      async exportOpenPBRMaterialAsync(FF, cF) {
        const IF = {},
          KF = {
            name: FF.name
          },
          sF = FF.baseColor,
          AF = FF.geometryOpacity;
        sF && (IF.baseColorFactor = [sF.r, sF.g, sF.b, AF]);
        const uF = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(FF.baseColor, FF.baseMetalness, FF.specularRoughness, FF.baseColorTexture, FF.baseMetalnessTexture, FF.specularRoughnessTexture, FF, IF, cF);
        await this._setMetallicRoughnessPbrMaterialAsync(uF, FF, KF, IF, cF), await this._finishMaterialAsync(KF, FF);
        const iF = this._exporter._materials;
        return iF.push(KF), iF.length - 1
      }
      async exportTextureAsync(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = this._textureMap.get(cF ?? FF.uniqueId);
        if (IF) return IF;
        const KF = this._exportTextureSampler(FF),
          sF = await this._exportTextureImageAsync(FF);
        return IF = this._exportTextureInfo(sF, KF, FF.coordinatesIndex), this._textureMap.set(cF ?? FF.uniqueId, IF), this._exporter._extensionsPostExportTextures("exporter", IF, FF), IF
      }
      async _exportTextureImageAsync(FF) {
        const cF = FF.mimeType ?? "none",
          IF = this._internalTextureToImage,
          KF = FF.getInternalTexture().uniqueId;
        IF[KF] = IF[KF] || {};
        let AF = IF[KF][cF];
        return void 0 === AF && (AF = (async () => {
          const IF = await JI(FF);
          if (IF && fI(IF.mimeType) && ("none" === cF || IF.mimeType === cF)) return await this._exportImageAsync(FF.name, new Blob([IF.data], {
            type: IF.mimeType
          }));
          let KF = "image/png";
          "none" !== cF && (fI(cF) ? KF = cF : (KF = "image/png", sF.Tools.Warn(`Unsupported media type: ${cF}. Exporting texture as PNG.`)));
          const AF = FF.getSize(),
            uF = await (0, tF.g)(FF),
            iF = await (0, MF.EncodeImageAsync)(uF, AF.width, AF.height, KF);
          return await this._exportImageAsync(FF.name, iF)
        })(), IF[KF][cF] = AF), await AF
      }
      async _exportImageAsync(FF, cF) {
        const IF = this._exporter._images;
        let KF;
        if (this._exporter._shouldUseGlb) {
          KF = {
            name: FF,
            mimeType: cF.type,
            bufferView: void 0
          };
          const IF = await cF.arrayBuffer(),
            sF = this._exporter._bufferManager.createBufferView(new Uint8Array(IF));
          this._exporter._bufferManager.setBufferView(KF, sF)
        } else {
          const AF = FF.replace(/\.\/|\/|\.\\|\\/g, "_"),
            uF = function(FF) {
              switch (FF) {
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
            }(cF.type);
          let iF = AF + uF;
          IF.some((FF => FF.uri === iF)) && (iF = `${AF}_${sF.Tools.RandomId()}${uF}`), KF = {
            name: FF,
            uri: iF
          }, this._exporter._imageData[iF] = cF
        }
        return IF.push(KF), IF.length - 1
      }
      _exportTextureInfo(FF, cF, IF) {
        const KF = this._exporter._textures;
        let sF = KF.findIndex((IF => IF.sampler == cF && IF.source === FF)); - 1 === sF && (sF = KF.length, KF.push({
          source: FF,
          sampler: cF
        }));
        const AF = {
          index: sF
        };
        return IF && (AF.texCoord = IF), AF
      }
      _exportTextureSampler(FF) {
        const cF = this._getTextureSampler(FF),
          IF = this._exporter._samplers,
          KF = IF.findIndex((FF => FF.minFilter === cF.minFilter && FF.magFilter === cF.magFilter && FF.wrapS === cF.wrapS && FF.wrapT === cF.wrapT));
        return -1 !== KF ? KF : (IF.push(cF), IF.length - 1)
      }
    }
    var aI = IF(43527),
      qI = IF(43663);
    (0, qI.c)();
    var PI = IF(40076);
    const TI = KF.Matrix.Compose(new KF.vY(-1, 1, 1), KF.Quaternion.Identity(), KF.vY.Zero());

    function dI(FF, cF) {
      if (!(FF instanceof GF.d)) return !1;
      if (cF) {
        if (!FF.getWorldMatrix().equalsWithEpsilon(KF.Matrix.IdentityReadOnly, PI.b)) return !1
      } else {
        if (!FF.getWorldMatrix().multiplyToRef(TI, KF.TmpVectors.Matrix[0]).equalsWithEpsilon(KF.Matrix.IdentityReadOnly, PI.b)) return !1
      }
      return !(FF instanceof kF.b && FF.geometry)
    }
    const XI = KF.vY.ZeroReadOnly,
      yI = KF.Quaternion.Identity(),
      lI = KF.vY.OneReadOnly,
      HI = new KF.vY(-1, 1, 1);

    function OI(FF, cF) {
      const {
        byteOffset: IF,
        byteStride: KF,
        type: sF,
        normalized: AF
      } = FF, uF = FF.getSize(), iF = cF.reduce(((FF, cF) => cF.getTotalVertices() > FF ? cF.getTotalVertices() : FF), -Number.MAX_VALUE);
      return {
        byteOffset: IF,
        byteStride: KF,
        componentCount: uF,
        type: sF,
        count: iF * uF,
        normalized: AF,
        totalVertices: iF,
        kind: FF.getKind()
      }
    }

    function UI(FF) {
      switch (FF) {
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

    function hI(FF) {
      switch (FF) {
        case rF.f.PositionKind:
        case rF.f.NormalKind:
        case rF.f.TangentKind:
        case rF.f.ColorKind:
        case rF.f.MatricesIndicesKind:
        case rF.f.MatricesIndicesExtraKind:
        case rF.f.MatricesWeightsKind:
        case rF.f.MatricesWeightsExtraKind:
        case rF.f.UVKind:
        case rF.f.UV2Kind:
        case rF.f.UV3Kind:
        case rF.f.UV4Kind:
        case rF.f.UV5Kind:
        case rF.f.UV6Kind:
          return !0
      }
      return !1
    }

    function mI(FF) {
      const cF = Math.sqrt(FF.x * FF.x + FF.y * FF.y + FF.z * FF.z);
      cF > 0 && (FF.x /= cF, FF.y /= cF, FF.z /= cF)
    }

    function nI(FF) {
      return FF.x *= -1, FF
    }

    function ZI(FF) {
      if (FF.x * FF.x + FF.y * FF.y > .5) {
        const cF = Math.abs(FF.x),
          IF = Math.abs(FF.y);
        if (cF > IF) {
          const IF = Math.sign(FF.x);
          FF.x = cF, FF.y *= -IF, FF.z *= -IF, FF.w *= IF
        } else {
          const cF = Math.sign(FF.y);
          FF.x *= -cF, FF.y = IF, FF.z *= cF, FF.w *= -cF
        }
      } else {
        const cF = Math.abs(FF.z),
          IF = Math.abs(FF.w);
        if (cF > IF) {
          const IF = Math.sign(FF.z);
          FF.x *= -IF, FF.y *= IF, FF.z = cF, FF.w *= -IF
        } else {
          const cF = Math.sign(FF.w);
          FF.x *= cF, FF.y *= -cF, FF.z *= -cF, FF.w = IF
        }
      }
      return FF
    }

    function jI(FF) {
      FF.gIF(-FF.z, FF.w, FF.x, -FF.y)
    }

    function NI(FF, cF) {
      const IF = KF.vY.FromArrayToRef(cF.translation || [0, 0, 0], 0, KF.TmpVectors.vY[0]),
        sF = KF.Quaternion.FromArrayToRef(cF.rotation || [0, 0, 0, 1], 0, KF.TmpVectors.Quaternion[0]),
        AF = KF.Matrix.ComposeToRef(lI, sF, IF, KF.TmpVectors.Matrix[0]),
        uF = KF.vY.FromArrayToRef(FF.translation || [0, 0, 0], 0, KF.TmpVectors.vY[2]),
        iF = KF.Quaternion.FromArrayToRef(FF.rotation || [0, 0, 0, 1], 0, KF.TmpVectors.Quaternion[1]),
        bF = KF.Matrix.ComposeToRef(lI, iF, uF, KF.TmpVectors.Matrix[1]);
      AF.multiplyToRef(bF, bF), bF.decompose(void 0, sF, IF), IF.equalsWithEpsilon(XI, PI.b) ? delete cF.translation : cF.translation = IF.fuF(), sF.equalsWithEpsilon(yI, PI.b) ? delete cF.rotation : cF.rotation = sF.fuF(), cF.scale && delete cF.scale
    }

    function wI(FF, cF) {
      if (!(cF instanceof GF.d)) return !1;
      if (!(1 === cF.getChildren().length && 0 === FF.getChildren().length && FF.parent === cF)) return !1;
      const IF = FF.vN(),
        KF = FF instanceof qI.e && !IF.useRightHandedSystem ? HI : lI;
      return !!cF.HG.equalsWithEpsilon(KF, PI.b) || (LF.e.Warn(`Cannot collapse node ${FF.name} into parent node ${cF.name} with modified scaling.`), !1)
    }

    function EI(FF) {
      if (FF instanceof Array) {
        const cF = new Float32Array(FF);
        return new Uint8Array(cF.buffer, cF.byteOffset, cF.byteLength)
      }
      return ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF)
    }

    function gI(FF, cF) {
      for (const [IF, KF] of Object.entries(FF)) {
        const sF = cF[IF];
        (Array.isArray(KF) && Array.isArray(sF) && WI(KF, sF) || KF === sF) && delete FF[IF]
      }
      return FF
    }

    function WI(FF, cF) {
      return FF.length === cF.length && FF.every(((FF, IF) => FF === cF[IF]))
    }
    const vI = new Map([
      [Int8Array, (FF, cF, IF) => FF.setInt8(cF, IF)],
      [Uint8Array, (FF, cF, IF) => FF.setUint8(cF, IF)],
      [Uint8ClampedArray, (FF, cF, IF) => FF.setUint8(cF, IF)],
      [Int16Array, (FF, cF, IF) => FF.setInt16(cF, IF, !0)],
      [Uint16Array, (FF, cF, IF) => FF.setUint16(cF, IF, !0)],
      [Int32Array, (FF, cF, IF) => FF.setInt32(cF, IF, !0)],
      [Uint32Array, (FF, cF, IF) => FF.setUint32(cF, IF, !0)],
      [Float32Array, (FF, cF, IF) => FF.setFloat32(cF, IF, !0)],
      [Float64Array, (FF, cF, IF) => FF.setFloat64(cF, IF, !0)]
    ]);
    class FK {
      writeTypedArray(FF) {
        this._checkGrowBuffer(FF.byteLength);
        const cF = vI.get(FF.constructor);
        for (let IF = 0; IF < FF.length; IF++) cF(this._dataView, this._byteOffset, FF[IF]), this._byteOffset += FF.BYTES_PER_ELEMENT
      }
      constructor(FF) {
        this._data = new Uint8Array(FF), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(FF) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, FF), this._byteOffset++
      }
      writeInt8(FF) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, FF), this._byteOffset++
      }
      writeInt16(FF) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, FF, !0), this._byteOffset += 2
      }
      writeUInt16(FF) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, FF, !0), this._byteOffset += 2
      }
      writeInt32(FF) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, FF, !0), this._byteOffset += 4
      }
      writeUInt32(FF) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, FF, !0), this._byteOffset += 4
      }
      writeFloat32(FF) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, FF, !0), this._byteOffset += 4
      }
      writeFloat64(FF) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, FF, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(FF) {
        const cF = this.byteOffset + FF;
        if (cF > this._data.byteLength) {
          const FF = new Uint8Array(2 * cF);
          FF.set(this._data), this._data = FF, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function cK(FF) {
      return FF % 4 === 0 ? 4 : FF % 2 === 0 ? 2 : 1
    }
    class IK {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(FF) {
        let cF = 0;
        this._bufferViewToData.forEach((FF => {
          cF += FF.byteLength
        }));
        const IF = new FK(cF),
          KF = Array.from(this._bufferViewToData.keys()).sort(((FF, cF) => cK(cF.byteLength) - cK(FF.byteLength)));
        for (const sF of KF) {
          sF.byteOffset = IF.byteOffset, FF.push(sF);
          const cF = FF.length - 1,
            KF = this.getPropertiesWithBufferView(sF);
          for (const FF of KF) FF.bufferView = cF;
          IF.writeTypedArray(this._bufferViewToData.get(sF)), this._bufferViewToData.delete(sF)
        }
        return IF.getOutputData()
      }
      createBufferView(FF, cF) {
        const IF = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: FF.byteLength,
          byteStride: cF
        };
        return this._bufferViewToData.set(IF, FF), IF
      }
      createAccessor(FF, cF, IF, KF, sF, AF, uF) {
        this._verifyBufferView(FF);
        const iF = {
          bufferView: void 0,
          componentType: IF,
          count: KF,
          type: cF,
          min: AF?.min,
          max: AF?.max,
          normalized: uF,
          byteOffset: sF
        };
        return this.setBufferView(iF, FF), this._accessorToBufferView.set(iF, FF), iF
      }
      setBufferView(FF, cF) {
        this._verifyBufferView(cF);
        this.getPropertiesWithBufferView(cF).push(FF)
      }
      removeBufferView(FF) {
        const cF = this.getPropertiesWithBufferView(FF);
        for (const IF of cF) void 0 !== IF.bufferView && delete IF.bufferView;
        this._bufferViewToData.delete(FF), this._bufferViewToProperties.delete(FF), this._accessorToBufferView.forEach(((cF, IF) => {
          cF === FF && (void 0 !== IF.byteOffset && delete IF.byteOffset, this._accessorToBufferView.delete(IF))
        }))
      }
      getBufferView(FF) {
        const cF = this._accessorToBufferView.get(FF);
        return this._verifyBufferView(cF), cF
      }
      getPropertiesWithBufferView(FF) {
        return this._verifyBufferView(FF), this._bufferViewToProperties.set(FF, this._bufferViewToProperties.get(FF) ?? []), this._bufferViewToProperties.get(FF)
      }
      getData(FF) {
        return this._verifyBufferView(FF), this._bufferViewToData.get(FF)
      }
      _verifyBufferView(FF) {
        if (void 0 === FF || !this._bufferViewToData.has(FF)) throw new Error(`BufferView ${FF} not found in BufferManager.`)
      }
    }
    var KK = IF(43672);
    (0, KK.h)();
    var sK = IF(43908);
    (0, sK.f)();
    var AK = IF(43718),
      uK = IF(44468);
    (0, uK.e)();
    let iK = (() => {
      var FF;
      let cF, IF, KF = [],
        sF = [],
        AF = [],
        uF = [];
      return FF = class {
        get influence() {
          return this._influence
        }
        set influence(FF) {
          if (this._influence === FF) return;
          const cF = this._influence;
          this._influence = FF, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === cF || 0 === FF)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(FF) {
          this._animationPropertiesOverride = FF
        }
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = FF, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new FI.c, this._onDataLayoutChanged = new FI.c, this.id = (0, eF.h)(this, KF, void 0), this.morphTargetManager = ((0, eF.h)(this, sF), (0, eF.h)(this, AF, null)), this._animationPropertiesOverride = ((0, eF.h)(this, uF), null), this.id = FF, this.morphTargetManager = iF, this._scene = IF || zF.e.LastCreatedScene, this.influence = cF, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        EoF(FF) {
          const cF = this.hasPositions;
          this._positions = FF, cF !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(FF) {
          const cF = this.hasNormals;
          this._normals = FF, cF !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(FF) {
          const cF = this.hasTangents;
          this._tangents = FF, cF !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(FF) {
          const cF = this.hasUVs;
          this._uvs = FF, cF !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(FF) {
          const cF = this.hasUV2s;
          this._uv2s = FF, cF !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(FF) {
          const cF = this.hasColors;
          this._colors = FF, cF !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const cF = fc.b.Clone((() => new FF(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return cF._positions = this._positions, cF._normals = this._normals, cF._tangents = this._tangents, cF._uvs = this._uvs, cF._uv2s = this._uv2s, cF._colors = this._colors, cF
        }
        serialize() {
          const FF = {};
          return FF.name = this.name, FF.influence = this.influence, null != this.id && (FF.id = this.id), FF.uniqueId = this.uniqueId, FF.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (FF.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (FF.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (FF.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (FF.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (FF.colors = Array.prototype.slice.call(this.getColors())), fc.b.AppendSerializedAnimations(this, FF), FF
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(cF, IF) {
          let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const sF = new FF(cF.name, cF.influence, IF, KF);
          if (sF.EoF(cF.positions), null != cF.id && (sF.id = cF.id), cF.normals && sF.setNormals(cF.normals), cF.tangents && sF.setTangents(cF.tangents), cF.uvs && sF.setUVs(cF.uvs), cF.uv2s && sF.setUV2s(cF.uv2s), cF.colors && sF.setColors(cF.colors), cF.animations) {
            for (let FF = 0; FF < cF.animations.length; FF++) {
              const IF = cF.animations[FF],
                KF = (0, Uc.e)("BABYLON.Animation");
              KF && sF.animations.push(KF.Parse(IF))
            }
            cF.autoAnimate && IF && IF.beginAnimation(sF, cF.autoAnimateFrom, cF.autoAnimateTo, cF.autoAnimateLoop, cF.autoAnimateSpeed || 1)
          }
          return sF
        }
        static FromMesh(cF, IF, KF) {
          IF || (IF = cF.name);
          const sF = new FF(IF, KF, cF.vN(), cF.morphTargetManager);
          return sF.EoF(cF.getVerticesData(HF.o.PositionKind)), cF.isVerticesDataPresent(HF.o.NormalKind) && sF.setNormals(cF.getVerticesData(HF.o.NormalKind)), cF.isVerticesDataPresent(HF.o.TangentKind) && sF.setTangents(cF.getVerticesData(HF.o.TangentKind)), cF.isVerticesDataPresent(HF.o.UVKind) && sF.setUVs(cF.getVerticesData(HF.o.UVKind)), cF.isVerticesDataPresent(HF.o.UV2Kind) && sF.setUV2s(cF.getVerticesData(HF.o.UV2Kind)), cF.isVerticesDataPresent(HF.o.ColorKind) && sF.setColors(cF.getVerticesData(HF.o.ColorKind)), sF
        }
      }, (() => {
        const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, DF.K)()], IF = [(0, DF.K)()], (0, eF.f)(null, null, cF, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: FF => "id" in FF,
            get: FF => FF.id,
            set: (FF, cF) => {
              FF.id = cF
            }
          },
          metadata: iF
        }, KF, sF), (0, eF.f)(null, null, IF, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: FF => "morphTargetManager" in FF,
            get: FF => FF.morphTargetManager,
            set: (FF, cF) => {
              FF.morphTargetManager = cF
            }
          },
          metadata: iF
        }, AF, uF), iF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: iF
        })
      })(), FF
    })();
    var bK, oK = IF(44536),
      rK = IF(43715);
    ! function(FF) {
      FF[FF.INTANGENT = 0] = "INTANGENT", FF[FF.OUTTANGENT = 1] = "OUTTANGENT"
    }(bK || (bK = {}));
    class GK {
      static _IsTransformable(FF) {
        return FF && (FF instanceof GF.d || FF instanceof KK.d || FF instanceof rK.c)
      }
      static _CreateNodeAnimation(FF, cF, IF, KF, AF) {
        if (this._IsTransformable(FF)) {
          const uF = [],
            iF = [],
            bF = cF.getKeys(),
            oF = GK._CalculateMinMaxKeyFrames(bF),
            rF = GK._DeduceInterpolation(bF, IF, KF),
            GF = rF.interpolationType,
            kF = rF.shouldBakeAnimation;
          if (kF ? GK._CreateBakedAnimation(FF, cF, IF, oF.min, oF.max, cF.framePerSecond, AF, uF, iF, oF, KF) : "LINEAR" === GF || "STEP" === GF ? GK._CreateLinearOrStepAnimation(FF, cF, IF, uF, iF, KF) : "CUBICSPLINE" === GF ? GK._CreateCubicSplineAnimation(FF, cF, IF, uF, iF, KF) : GK._CreateBakedAnimation(FF, cF, IF, oF.min, oF.max, cF.framePerSecond, AF, uF, iF, oF, KF), uF.length && iF.length) {
            return {
              inputs: uF,
              outputs: iF,
              samplerInterpolation: GF,
              inputsMin: kF ? oF.min : sF.Tools.FloatRound(oF.min / cF.framePerSecond),
              inputsMax: kF ? oF.max : sF.Tools.FloatRound(oF.max / cF.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(FF) {
        let cF = null,
          IF = "VEC3",
          KF = !1;
        const AF = FF.targetProperty.split(".");
        switch (AF[0]) {
          case "HG":
            cF = "scale";
            break;
          case "position":
            cF = "translation";
            break;
          case "rotation":
            IF = "VEC4", cF = "rotation";
            break;
          case "rotationQuaternion":
            IF = "VEC4", KF = !0, cF = "rotation";
            break;
          case "influence":
            IF = "SCALAR", cF = "weights";
            break;
          default:
            sF.Tools.Error(`Unsupported animatable property ${AF[0]}`)
        }
        return cF ? {
          animationChannelTargetPath: cF,
          dataAccessorType: IF,
          useQuaternion: KF
        } : (sF.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        let GF;
        if (GK._IsTransformable(FF) && FF.animations)
          for (const kF of FF.animations) {
            if (rF && !rF(kF)) continue;
            const sF = GK._DeduceAnimationInfo(kF);
            sF && (GF = {
              name: kF.name,
              samplers: [],
              channels: []
            }, GK._AddAnimation(`${kF.name}`, kF.hasRunningRuntimeAnimations ? cF : GF, FF, kF, sF.dataAccessorType, sF.animationChannelTargetPath, KF, AF, uF, iF, sF.useQuaternion, bF, oF), GF.samplers.length && GF.channels.length && IF.push(GF))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        let GF;
        if (FF instanceof oK.e) {
          const sF = FF.morphTargetManager;
          if (sF)
            for (let kF = 0; kF < sF.numTargets; ++kF) {
              const QF = sF.getTarget(kF);
              for (const YF of QF.animations) {
                if (rF && !rF(YF)) continue;
                const QF = new uK.d(`${YF.name}`, "influence", YF.framePerSecond, YF.dataType, YF.bF, YF.enableBlending),
                  zF = [],
                  BF = YF.getKeys();
                for (let FF = 0; FF < BF.length; ++FF) {
                  const cF = BF[FF];
                  for (let FF = 0; FF < sF.numTargets; ++FF) FF == kF ? zF.push(cF) : zF.push({
                    frame: cF.frame,
                    value: 0
                  })
                }
                QF.setKeys(zF, !0);
                const JF = GK._DeduceAnimationInfo(QF);
                JF && (GF = {
                  name: QF.name,
                  samplers: [],
                  channels: []
                }, GK._AddAnimation(YF.name, YF.hasRunningRuntimeAnimations ? cF : GF, FF, QF, JF.dataAccessorType, JF.animationChannelTargetPath, KF, AF, uF, iF, JF.useQuaternion, bF, oF, sF.numTargets), GF.samplers.length && GF.channels.length && IF.push(GF))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        let rF;
        if (FF.animationGroups) {
          const GF = FF.animationGroups;
          for (const kF of GF) {
            const GF = new Map,
              QF = new Map,
              YF = new Set,
              zF = kF.to - kF.from;
            rF = {
              name: kF.name,
              channels: [],
              samplers: []
            };
            for (let cF = 0; cF < kF.targetedAnimations.length; ++cF) {
              const oF = kF.targetedAnimations[cF],
                zF = oF.target,
                BF = oF.animation;
              if (bF && !bF(BF)) continue;
              const JF = iF.has(zF);
              if (this._IsTransformable(zF) || 1 === zF.length && this._IsTransformable(zF[0])) {
                const FF = GK._DeduceAnimationInfo(oF.animation);
                if (FF) {
                  const cF = this._IsTransformable(zF) ? zF : this._IsTransformable(zF[0]) ? zF[0] : null;
                  cF && GK._AddAnimation(`${BF.name}`, rF, cF, BF, FF.dataAccessorType, FF.animationChannelTargetPath, IF, KF, sF, AF, FF.useQuaternion, uF, JF)
                }
              } else if (zF instanceof iK || 1 === zF.length && zF[0] instanceof iK) {
                if (GK._DeduceAnimationInfo(oF.animation)) {
                  const cF = zF instanceof iK ? zF : zF[0];
                  if (cF) {
                    const IF = FF.morphTargetManagers.find((FF => {
                      for (let IF = 0; IF < FF.numTargets; ++IF)
                        if (FF.getTarget(IF) === cF) return !0;
                      return !1
                    }));
                    if (IF) {
                      const KF = FF.meshes.find((FF => FF.morphTargetManager === IF));
                      KF && (GF.has(KF) || GF.set(KF, new Map), GF.get(KF)?.set(cF, BF), YF.add(KF), QF.set(KF, BF))
                    }
                  }
                }
              }
            }
            YF.forEach((FF => {
              const cF = FF.morphTargetManager;
              let iF = null;
              const bF = [],
                oF = QF.get(FF).getKeys(),
                YF = oF.length;
              for (let IF = 0; IF < YF; ++IF)
                for (let KF = 0; KF < cF.numTargets; ++KF) {
                  const sF = cF.getTarget(KF),
                    AF = GF.get(FF);
                  if (AF) {
                    const cF = AF.get(sF);
                    cF ? (iF || (iF = new uK.d(`${kF.name}_${FF.name}_MorphWeightAnimation`, "influence", cF.framePerSecond, uK.d.ANIMATIONTYPE_FLOAT, cF.bF, cF.enableBlending)), bF.push(cF.getKeys()[IF])) : bF.push({
                      frame: kF.from + zF / YF * IF,
                      value: sF.influence,
                      inTangent: oF[0].inTangent ? 0 : void 0,
                      outTangent: oF[0].outTangent ? 0 : void 0
                    })
                  }
                }
              iF.setKeys(bF, !0);
              const BF = GK._DeduceAnimationInfo(iF);
              BF && GK._AddAnimation(`${kF.name}_${FF.name}_MorphWeightAnimation`, rF, FF, iF, BF.dataAccessorType, BF.animationChannelTargetPath, IF, KF, sF, AF, BF.useQuaternion, uF, !1, cF?.numTargets)
            })), rF.channels.length && rF.samplers.length && (oF?.set(kF, cF.length), cF.push(rF))
          }
        }
      }
      static _AddAnimation(FF, cF, IF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF) {
        const zF = GK._CreateNodeAnimation(IF, sF, uF, GF, kF);
        let BF, JF, SF, VF, tF, RF;
        if (zF) {
          if (YF) {
            let FF, cF = 0;
            const IF = [];
            for (; zF.inputs.length > 0;) FF = zF.inputs.shift(), cF % YF == 0 && IF.push(FF), cF++;
            zF.inputs = IF
          }
          const FF = iF.get(IF),
            sF = new Float32Array(zF.inputs);
          BF = bF.createBufferView(sF), JF = bF.createAccessor(BF, "SCALAR", 5126, zF.inputs.length, void 0, {
            min: [zF.inputsMin],
            max: [zF.inputsMax]
          }), rF.push(JF), SF = rF.length - 1;
          const oF = new KF.Quaternion,
            GF = new KF.vY,
            kF = new KF.vY,
            pF = IF instanceof KK.d,
            fF = UI(AF),
            MF = new Float32Array(zF.outputs.length * fF);
          zF.outputs.forEach((function(FF, cF) {
            let IF = FF;
            switch (uF) {
              case "translation":
                QF && (KF.vY.FromArrayToRef(FF, 0, kF), nI(kF), kF.toArray(IF));
                break;
              case "rotation":
                4 === FF.length ? KF.Quaternion.FromArrayToRef(FF, 0, oF) : (IF = new Array(4), KF.vY.FromArrayToRef(FF, 0, GF), KF.Quaternion.FromEulerVectorToRef(GF, oF)), QF && (ZI(oF), pF && jI(oF)), oF.toArray(IF)
            }
            MF.set(IF, cF * fF)
          })), BF = bF.createBufferView(MF), JF = bF.createAccessor(BF, AF, 5126, zF.outputs.length), rF.push(JF), VF = rF.length - 1, tF = {
            interpolation: zF.samplerInterpolation,
            input: SF,
            output: VF
          }, cF.samplers.push(tF), RF = {
            sampler: cF.samplers.length - 1,
            target: {
              node: FF,
              path: uF
            }
          }, cF.channels.push(RF)
        }
      }
      static _CreateBakedAnimation(FF, cF, IF, AF, uF, iF, bF, oF, rF, GF, kF) {
        let QF;
        const YF = KF.Quaternion.Identity();
        let zF, BF, JF, SF, VF, tF = null,
          RF = null;
        GF.min = sF.Tools.FloatRound(AF / iF);
        const pF = cF.getKeys();
        for (let KF = 0, fF = pF.length; KF < fF; ++KF) {
          if (BF = pF[KF], KF + 1 < fF)
            if (JF = pF[KF + 1], BF.value.equals && BF.value.equals(JF.value) || BF.value === JF.value) {
              if (0 !== KF) continue;
              VF = BF.frame
            } else VF = JF.frame;
          else {
            if (SF = pF[KF - 1], BF.value.equals && BF.value.equals(SF.value) || BF.value === SF.value) continue;
            VF = uF
          }
          if (VF)
            for (let KF = BF.frame; KF <= VF; KF += bF) {
              if (zF = sF.Tools.FloatRound(KF / iF), zF === tF) continue;
              tF = zF, RF = zF;
              const AF = {
                key: 0,
                repeatCount: 0,
                bF: cF.bF
              };
              QF = cF._interpolate(KF, AF), GK._SetInterpolatedValue(FF, QF, zF, cF, IF, YF, oF, rF, kF)
            }
        }
        RF && (GF.max = RF)
      }
      static _ConvertFactorToVector3OrQuaternion(FF, cF, IF, AF, uF) {
        const iF = GK._GetBasePositionRotationOrScale(cF, AF, uF),
          bF = IF.targetProperty.split("."),
          oF = bF ? bF[1] : "",
          rF = uF ? KF.Quaternion.FromArray(iF).normalize() : KF.vY.FromArray(iF);
        switch (oF) {
          case "x":
          case "y":
          case "z":
            rF[oF] = FF;
            break;
          case "w":
            rF.w = FF;
            break;
          default:
            sF.Tools.Error(`glTFAnimation: Unsupported component name "${oF}"!`)
        }
        return rF
      }
      static _SetInterpolatedValue(FF, cF, IF, sF, AF, uF, iF, bF, oF) {
        let rF;
        iF.push(IF), "weights" !== AF ? (sF.dataType === uK.d.ANIMATIONTYPE_FLOAT && (cF = this._ConvertFactorToVector3OrQuaternion(cF, FF, sF, AF, oF)), "rotation" === AF ? (oF ? uF = cF : (rF = cF, KF.Quaternion.RotationYawPitchRollToRef(rF.y, rF.x, rF.z, uF)), bF.push(uF.fuF())) : (rF = cF, bF.push(rF.fuF()))) : bF.push([cF])
      }
      static _CreateLinearOrStepAnimation(FF, cF, IF, KF, sF, AF) {
        for (const uF of cF.getKeys()) KF.push(uF.frame / cF.framePerSecond), GK._AddKeyframeValue(uF, cF, sF, IF, FF, AF)
      }
      static _CreateCubicSplineAnimation(FF, cF, IF, KF, sF, AF) {
        cF.getKeys().forEach((function(uF) {
          KF.push(uF.frame / cF.framePerSecond), GK._AddSplineTangent(bK.INTANGENT, sF, IF, "CUBICSPLINE", uF, AF), GK._AddKeyframeValue(uF, cF, sF, IF, FF, AF), GK._AddSplineTangent(bK.OUTTANGENT, sF, IF, "CUBICSPLINE", uF, AF)
        }))
      }
      static _GetBasePositionRotationOrScale(FF, cF, IF) {
        let sF;
        if ("rotation" === cF)
          if (IF) {
            sF = (FF.rotationQuaternion ?? KF.Quaternion.Identity()).fuF()
          } else {
            sF = (FF.rotation ?? KF.vY.Zero()).fuF()
          }
        else if ("translation" === cF) {
          sF = (FF.position ?? KF.vY.Zero()).fuF()
        } else {
          sF = (FF.HG ?? KF.vY.One()).fuF()
        }
        return sF
      }
      static _AddKeyframeValue(FF, cF, IF, AF, uF, iF) {
        let bF;
        const oF = cF.dataType;
        if (oF === uK.d.ANIMATIONTYPE_VECTOR3) {
          let cF = FF.value.fuF();
          if ("rotation" === AF) {
            const FF = KF.vY.FromArray(cF);
            cF = KF.Quaternion.RotationYawPitchRoll(FF.y, FF.x, FF.z).fuF()
          }
          IF.push(cF)
        } else if (oF === uK.d.ANIMATIONTYPE_FLOAT) {
          if ("weights" === AF) IF.push([FF.value]);
          else if (bF = this._ConvertFactorToVector3OrQuaternion(FF.value, uF, cF, AF, iF), bF) {
            if ("rotation" === AF) {
              const FF = iF ? bF : KF.Quaternion.RotationYawPitchRoll(bF.y, bF.x, bF.z).normalize();
              IF.push(FF.fuF())
            }
            IF.push(bF.fuF())
          }
        } else oF === uK.d.ANIMATIONTYPE_QUATERNION ? IF.push(FF.value.normalize().fuF()) : sF.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(FF, cF, IF) {
        let KF, sF, AF = !1;
        if ("rotation" === cF && !IF) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let uF = 0, iF = FF.length; uF < iF; ++uF)
          if (sF = FF[uF], sF.inTangent || sF.outTangent)
            if (KF) {
              if ("CUBICSPLINE" !== KF) {
                KF = "LINEAR", AF = !0;
                break
              }
            } else KF = "CUBICSPLINE";
        else if (KF) {
          if ("CUBICSPLINE" === KF || sF.interpolation && 1 === sF.interpolation && "STEP" !== KF) {
            KF = "LINEAR", AF = !0;
            break
          }
        } else KF = sF.interpolation && 1 === sF.interpolation ? "STEP" : "LINEAR";
        return KF || (KF = "LINEAR"), {
          interpolationType: KF,
          shouldBakeAnimation: AF
        }
      }
      static _AddSplineTangent(FF, cF, IF, sF, AF, uF) {
        let iF;
        const bF = FF === bK.INTANGENT ? AF.inTangent : AF.outTangent;
        if ("CUBICSPLINE" === sF) {
          if ("rotation" === IF)
            if (bF)
              if (uF) iF = bF.fuF();
              else {
                const FF = bF;
                iF = KF.Quaternion.RotationYawPitchRoll(FF.y, FF.x, FF.z).fuF()
              }
          else iF = [0, 0, 0, 0];
          else iF = "weights" === IF ? bF ? [bF] : [0] : bF ? bF.fuF() : [0, 0, 0];
          cF.push(iF)
        }
      }
      static _CalculateMinMaxKeyFrames(FF) {
        let cF = 1 / 0,
          IF = -1 / 0;
        return FF.forEach((function(FF) {
          cF = Math.min(cF, FF.frame), IF = Math.max(IF, FF.frame)
        })), {
          min: cF,
          max: IF
        }
      }
    }

    function kK(FF, cF, IF, AF, uF, iF) {
      const bF = {
          attributes: {},
          influence: FF.influence,
          name: FF.name
        },
        oF = cF.geometry;
      if (!oF) return sF.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), bF;
      const GF = iF ? -1 : 1,
        kF = KF.vY.Zero();
      let QF, YF;
      if (FF.hasPositions) {
        const AF = FF.getPositions(),
          iF = oF.getVerticesData(rF.f.PositionKind);
        if (iF) {
          const FF = new Float32Array(iF.length),
            cF = [1 / 0, 1 / 0, 1 / 0],
            sF = [-1 / 0, -1 / 0, -1 / 0];
          YF = iF.length / 3, QF = 0;
          for (let IF = QF; IF < YF; ++IF) {
            const uF = KF.vY.FromArray(iF, 3 * IF);
            KF.vY.FromArray(AF, 3 * IF).subtractToRef(uF, kF), kF.x *= GF, cF[0] = Math.min(cF[0], kF.x), sF[0] = Math.max(sF[0], kF.x), cF[1] = Math.min(cF[1], kF.y), sF[1] = Math.max(sF[1], kF.y), cF[2] = Math.min(cF[2], kF.z), sF[2] = Math.max(sF[2], kF.z), FF[3 * IF] = kF.x, FF[3 * IF + 1] = kF.y, FF[3 * IF + 2] = kF.z
          }
          const oF = IF.createBufferView(FF, 12),
            rF = IF.createAccessor(oF, "VEC3", 5126, AF.length / 3, 0, {
              min: cF,
              max: sF
            });
          uF.push(rF), bF.attributes.POSITION = uF.length - 1
        } else sF.Tools.Warn(`Morph target positions for mesh ${cF.name} were not exported. Mesh does not have position vertex data`)
      }
      if (FF.hasNormals) {
        const AF = FF.getNormals(),
          iF = oF.getVerticesData(rF.f.NormalKind);
        if (iF) {
          const FF = new Float32Array(iF.length);
          YF = iF.length / 3, QF = 0;
          for (let IF = QF; IF < YF; ++IF) {
            const cF = KF.vY.FromArray(iF, 3 * IF).normalize();
            KF.vY.FromArray(AF, 3 * IF).normalize().subtractToRef(cF, kF), FF[3 * IF] = kF.x * GF, FF[3 * IF + 1] = kF.y, FF[3 * IF + 2] = kF.z
          }
          const cF = IF.createBufferView(FF, 12),
            sF = IF.createAccessor(cF, "VEC3", 5126, AF.length / 3, 0);
          uF.push(sF), bF.attributes.NORMAL = uF.length - 1
        } else sF.Tools.Warn(`Morph target normals for mesh ${cF.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (FF.hasTangents) {
        const AF = FF.getTangents(),
          iF = oF.getVerticesData(rF.f.TangentKind);
        if (iF) {
          YF = iF.length / 4;
          const FF = new Float32Array(3 * YF);
          QF = 0;
          for (let IF = QF; IF < YF; ++IF) {
            const cF = KF.vY.FromArray(iF, 4 * IF);
            mI(cF);
            const sF = KF.vY.FromArray(AF, 3 * IF);
            mI(sF), sF.subtractToRef(cF, kF), FF[3 * IF] = kF.x * GF, FF[3 * IF + 1] = kF.y, FF[3 * IF + 2] = kF.z
          }
          const cF = IF.createBufferView(FF, 12),
            sF = IF.createAccessor(cF, "VEC3", 5126, YF, 0);
          uF.push(sF), bF.attributes.TANGENT = uF.length - 1
        } else sF.Tools.Warn(`Morph target tangents for mesh ${cF.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (FF.hasColors) {
        const AF = FF.getColors(),
          iF = oF.getVerticesData(rF.f.ColorKind),
          GF = oF.getVertexBuffer(rF.f.ColorKind);
        if (iF && GF) {
          const FF = GF.getSize();
          YF = iF.length / FF;
          const cF = new Float32Array(YF * FF);
          QF = 0;
          for (let IF = QF; IF < YF; ++IF)
            if (3 === FF) {
              const sF = KF.vY.FromArray(iF, IF * FF);
              KF.vY.FromArray(AF, IF * FF).subtractToRef(sF, kF), cF[3 * IF] = kF.x, cF[3 * IF + 1] = kF.y, cF[3 * IF + 2] = kF.z
            } else if (4 === FF) {
            const sF = new KF.Vector4,
              uF = KF.Vector4.FromArray(iF, IF * FF);
            KF.Vector4.FromArray(AF, IF * FF).subtractToRef(uF, sF), cF[4 * IF] = sF.x, cF[4 * IF + 1] = sF.y, cF[4 * IF + 2] = sF.z, cF[4 * IF + 3] = sF.w
          } else sF.Tools.Warn(`Unsupported number of components for color attribute: ${FF}`);
          const oF = IF.createBufferView(cF, 4 * FF),
            rF = IF.createAccessor(oF, 3 === FF ? "VEC3" : "VEC4", 5126, YF, 0);
          uF.push(rF), bF.attributes.COLOR_0 = uF.length - 1
        } else sF.Tools.Warn(`Morph target colors for mesh ${cF.name} were not exported. Mesh does not have colors vertex data`)
      }
      return bF
    }
    var QK = IF(56410);
    class YK {}
    YK.DEFAULT_COLOR = ZF.d.White(), YK.DEFAULT_WIDTH_ATTENUATED = 1, YK.DEFAULT_WIDTH = .1;
    var zK = IF(44461);
    class BK {
      constructor(FF) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = FF
      }
      moveTo(FF, cF) {
        this._currentPath = new zK.g(FF, cF), this._tempPaths.push(this._currentPath)
      }
      lineTo(FF, cF) {
        this._currentPath.addLineTo(FF, cF)
      }
      quadraticCurveTo(FF, cF, IF, KF) {
        this._currentPath.addQuadraticCurveTo(FF, cF, IF, KF, this._resolution)
      }
      bezierCurveTo(FF, cF, IF, KF, sF, AF) {
        this._currentPath.addBezierCurveTo(FF, cF, IF, KF, sF, AF, this._resolution)
      }
      extractHoles() {
        for (const FF of this._tempPaths) FF.area() > 0 ? this._holes.push(FF) : this._paths.push(FF);
        if (!this._paths.length && this._holes.length) {
          const FF = this._holes;
          this._holes = this._paths, this._paths = FF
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

    function JK(FF, cF, IF, KF, sF, AF) {
      const uF = AF.glyphs[FF] || AF.glyphs["?"];
      if (!uF) return null;
      const iF = new BK(sF);
      if (uF.o) {
        const FF = uF.o.split(" ");
        for (let sF = 0, AF = FF.length; sF < AF;) {
          switch (FF[sF++]) {
            case "m": {
              const AF = parseInt(FF[sF++]) * cF + IF,
                uF = parseInt(FF[sF++]) * cF + KF;
              iF.moveTo(AF, uF);
              break
            }
            case "l": {
              const AF = parseInt(FF[sF++]) * cF + IF,
                uF = parseInt(FF[sF++]) * cF + KF;
              iF.lineTo(AF, uF);
              break
            }
            case "q": {
              const AF = parseInt(FF[sF++]) * cF + IF,
                uF = parseInt(FF[sF++]) * cF + KF,
                bF = parseInt(FF[sF++]) * cF + IF,
                oF = parseInt(FF[sF++]) * cF + KF;
              iF.quadraticCurveTo(bF, oF, AF, uF);
              break
            }
            case "b": {
              const AF = parseInt(FF[sF++]) * cF + IF,
                uF = parseInt(FF[sF++]) * cF + KF,
                bF = parseInt(FF[sF++]) * cF + IF,
                oF = parseInt(FF[sF++]) * cF + KF,
                rF = parseInt(FF[sF++]) * cF + IF,
                GF = parseInt(FF[sF++]) * cF + KF;
              iF.bezierCurveTo(bF, oF, rF, GF, AF, uF);
              break
            }
          }
        }
      }
      return iF.extractHoles(), {
        offsetX: uF.ha * cF,
        shapePath: iF
      }
    }

    function SK(FF, cF, IF, KF) {
      const sF = Array.from(FF),
        AF = cF / KF.resolution,
        uF = (KF.boundingBox.yMax - KF.boundingBox.yMin + KF.underlineThickness) * AF,
        iF = [];
      let bF = 0,
        oF = 0;
      for (let rF = 0; rF < sF.length; rF++) {
        const FF = sF[rF];
        if ("\n" === FF) bF = 0, oF -= uF;
        else {
          const cF = JK(FF, AF, bF, oF, IF, KF);
          cF && (bF += cF.offsetX, iF.push(cF.shapePath))
        }
      }
      return iF
    }
    class VK {
      static ConvertPoints(FF, cF) {
        if (FF.length && Array.isArray(FF) && "number" === typeof FF[0]) return [FF];
        if (FF.length && Array.isArray(FF[0]) && "number" === typeof FF[0][0]) return FF;
        if (FF.length && !Array.isArray(FF[0]) && FF[0] instanceof lF.o) {
          const cF = [];
          for (let IF = 0; IF < FF.length; IF++) {
            const KF = FF[IF];
            cF.push(KF.x, KF.y, KF.z)
          }
          return [cF]
        }
        if (FF.length > 0 && Array.isArray(FF[0]) && FF[0].length > 0 && FF[0][0] instanceof lF.o) {
          const cF = [],
            IF = FF;
          for (const FF of IF) cF.push(FF.flatMap((FF => [FF.x, FF.y, FF.z])));
          return cF
        }
        if (FF instanceof Float32Array) {
          if (cF?.floatArrayStride) {
            const IF = [],
              KF = 3 * cF.floatArrayStride;
            for (let cF = 0; cF < FF.length; cF += KF) {
              const sF = new Array(KF);
              for (let IF = 0; IF < KF; IF++) sF[IF] = FF[cF + IF];
              IF.push(sF)
            }
            return IF
          }
          return [Array.from(FF)]
        }
        if (FF.length && FF[0] instanceof Float32Array) {
          const cF = [];
          for (const IF of FF) cF.push(Array.from(IF));
          return cF
        }
        return []
      }
      static OmitZeroLengthPredicate(FF, cF, IF) {
        const KF = [];
        return cF.subtract(FF).lengthSquared() > 0 && KF.push([FF, cF]), IF.subtract(cF).lengthSquared() > 0 && KF.push([cF, IF]), FF.subtract(IF).lengthSquared() > 0 && KF.push([IF, FF]), 0 === KF.length ? null : KF
      }
      static OmitDuplicatesPredicate(FF, cF, IF, KF) {
        const sF = [];
        return VK._SearchInPoints(FF, cF, KF) || sF.push([FF, cF]), VK._SearchInPoints(cF, IF, KF) || sF.push([cF, IF]), VK._SearchInPoints(IF, FF, KF) || sF.push([IF, FF]), 0 === sF.length ? null : sF
      }
      static _SearchInPoints(FF, cF, IF) {
        for (const KF of IF)
          for (let IF = 0; IF < KF.length; IF++)
            if (KF[IF]?.equals(FF) && (KF[IF + 1]?.equals(cF) || KF[IF - 1]?.equals(cF))) return !0;
        return !1
      }
      static MeshesToLines(FF, cF) {
        const IF = [];
        for (let KF = 0; KF < FF.length; KF++) {
          const sF = FF[KF],
            AF = sF.getVerticesData(HF.o.PositionKind),
            uF = sF.MuF();
          if (AF && uF)
            for (let FF = 0, iF = 0; FF < uF.length; FF++) {
              const bF = 3 * uF[iF++],
                oF = 3 * uF[iF++],
                rF = 3 * uF[iF++],
                GF = new lF.o(AF[bF], AF[bF + 1], AF[bF + 2]),
                kF = new lF.o(AF[oF], AF[oF + 1], AF[oF + 2]),
                QF = new lF.o(AF[rF], AF[rF + 1], AF[rF + 2]);
              if (cF) {
                const iF = cF(GF, kF, QF, IF, FF, bF, sF, KF, AF, uF);
                if (iF)
                  for (const FF of iF) IF.push(FF)
              } else IF.push([GF, kF], [kF, QF], [QF, GF])
            }
        }
        return IF
      }
      static ToVector3Array(FF) {
        if (Array.isArray(FF[0])) {
          const cF = [],
            IF = FF;
          for (const FF of IF) {
            const IF = [];
            for (let cF = 0; cF < FF.length; cF += 3) IF.push(new lF.o(FF[cF], FF[cF + 1], FF[cF + 2]));
            cF.push(IF)
          }
          return cF
        }
        const cF = FF,
          IF = [];
        for (let KF = 0; KF < cF.length; KF += 3) IF.push(new lF.o(cF[KF], cF[KF + 1], cF[KF + 2]));
        return IF
      }
      static ToNumberArray(FF) {
        return FF.flatMap((FF => [FF.x, FF.y, FF.z]))
      }
      static GetPointsCountInfo(FF) {
        const cF = new Array(FF.length);
        let IF = 0;
        for (let KF = FF.length; KF--;) cF[KF] = FF[KF].length / 3, IF += cF[KF];
        return {
          total: IF,
          counts: cF
        }
      }
      static GetLineLength(FF) {
        if (0 === FF.length) return 0;
        let cF;
        cF = "number" === typeof FF[0] ? VK.ToVector3Array(FF) : FF;
        const IF = lF.l.vY[0];
        let KF = 0;
        for (let sF = 0; sF < cF.length - 1; sF++) {
          const FF = cF[sF];
          KF += cF[sF + 1].subtractToRef(FF, IF).length()
        }
        return KF
      }
      static GetLineLengthArray(FF, cF) {
        const IF = cF ? new Float32Array(cF, 0, FF.length / 3) : new Float32Array(FF.length / 3);
        let KF = 0;
        for (let sF = 0, AF = FF.length / 3 - 1; sF < AF; sF++) {
          let cF = FF[3 * sF + 0],
            AF = FF[3 * sF + 1],
            uF = FF[3 * sF + 2];
          cF -= FF[3 * sF + 3], AF -= FF[3 * sF + 4], uF -= FF[3 * sF + 5];
          KF += Math.sqrt(cF * cF + AF * AF + uF * uF), IF[sF + 1] = KF
        }
        return IF
      }
      static SegmentizeSegmentByCount(FF, cF, IF) {
        const KF = [],
          sF = cF.subtract(FF),
          AF = lF.l.vY[0];
        AF.RIF(IF);
        const uF = lF.l.vY[1];
        sF.divideToRef(AF, uF);
        let iF = FF.clone();
        KF.push(iF);
        for (let bF = 0; bF < IF; bF++) iF = iF.clone(), KF.push(iF.addInPlace(uF));
        return KF
      }
      static SegmentizeLineBySegmentLength(FF, cF) {
        const IF = FF[0] instanceof lF.o ? VK.GetLineSegments(FF) : "number" === typeof FF[0] ? VK.GetLineSegments(VK.ToVector3Array(FF)) : FF,
          KF = [];
        for (const sF of IF)
          if (sF.length > cF) {
            const FF = VK.SegmentizeSegmentByCount(sF.point1, sF.point2, Math.ceil(sF.length / cF));
            for (const cF of FF) KF.push(cF)
          } else KF.push(sF.point1), KF.push(sF.point2);
        return KF
      }
      static SegmentizeLineBySegmentCount(FF, cF) {
        const IF = "number" === typeof FF[0] ? VK.ToVector3Array(FF) : FF,
          KF = VK.GetLineLength(IF) / cF;
        return VK.SegmentizeLineBySegmentLength(IF, KF)
      }
      static GetLineSegments(FF) {
        const cF = [];
        for (let IF = 0; IF < FF.length - 1; IF++) {
          const KF = FF[IF],
            sF = FF[IF + 1],
            AF = sF.subtract(KF).length();
          cF.push({
            point1: KF,
            point2: sF,
            length: AF
          })
        }
        return cF
      }
      static GetMinMaxSegmentLength(FF) {
        const cF = VK.GetLineSegments(FF).sort((FF => FF.length));
        return {
          min: cF[0].length,
          max: cF[cF.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sF = cF * IF;
        let AF = 0,
          uF = 0;
        const iF = FF.length;
        for (let oF = 0; oF < iF; oF++) {
          if (sF <= AF + FF[oF].length) {
            uF = oF;
            break
          }
          AF += FF[oF].length
        }
        const bF = (sF - AF) / FF[uF].length;
        return FF[uF].point2.subtractToRef(FF[uF].point1, lF.l.vY[0]), lF.l.vY[0].scaleToRef(bF, lF.l.vY[1]), KF || lF.l.vY[1].addInPlace(FF[uF].point1), lF.l.vY[1].clone()
      }
      static GetCircleLinePoints(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / cF;
        const AF = [];
        for (let uF = 0; uF <= cF; uF++) AF.push(new lF.o(Math.cos(uF * sF) * FF, Math.sin(uF * sF) * KF, IF));
        return AF
      }
      static GetBezierLinePoints(FF, cF, IF, KF) {
        return zK.e.CreateQuadraticBezier(FF, cF, IF, KF).getPoints().flatMap((FF => [FF.x, FF.y, FF.z]))
      }
      static GetArrowCap(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [FF.clone(), FF.add(cF.multiplyByFloats(IF, IF, IF))],
          widths: [KF, sF, AF, uF]
        }
      }
      static GetPointsFromText(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const uF = [],
          iF = SK(FF, cF, IF, KF);
        for (const bF of iF) {
          for (const FF of bF.paths) {
            const cF = [],
              IF = FF.getPoints();
            for (const FF of IF) cF.push(FF.x, FF.y, sF);
            uF.push(cF)
          }
          if (AF)
            for (const FF of bF.holes) {
              const cF = [],
                IF = FF.getPoints();
              for (const FF of IF) cF.push(FF.x, FF.y, sF);
              uF.push(cF)
            }
        }
        return uF
      }
      static Color3toRGBAUint8(FF) {
        const cF = new Uint8Array(4 * FF.length);
        for (let IF = 0, KF = 0; IF < FF.length; IF++) cF[KF++] = 255 * FF[IF].r, cF[KF++] = 255 * FF[IF].g, cF[KF++] = 255 * FF[IF].b, cF[KF++] = 255;
        return cF
      }
      static CreateColorsTexture(FF, cF, IF, KF) {
        const sF = KF.gY().getCaps().maxTextureSize ?? 1,
          AF = cF.length > sF ? sF : cF.length,
          uF = Math.ceil(cF.length / sF);
        uF > 1 && (cF = [...cF, ...Array(AF * uF - cF.length).fill(cF[0])]);
        const iF = VK.Color3toRGBAUint8(cF),
          bF = new pF.d(iF, AF, uF, rI.b.TEXTUREFORMAT_RGBA, KF, !1, !0, IF);
        return bF.name = FF, bF
      }
      static PrepareEmptyColorsTexture(FF) {
        if (!YK.EmptyColorsTexture) {
          const cF = new Uint8Array(4);
          YK.EmptyColorsTexture = new pF.d(cF, 1, 1, rI.b.TEXTUREFORMAT_RGBA, FF, !1, !1, pF.d.NEAREST_NEAREST), YK.EmptyColorsTexture.name = "grlEmptyColorsTexture", YK.EmptyColorsTexture.Iw.addOnce((() => {
            YK.EmptyColorsTexture = null
          }))
        }
        return YK.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        YK.EmptyColorsTexture?.dispose(), YK.EmptyColorsTexture = null
      }
      static BooleanToNumber(FF) {
        return FF ? 1 : 0
      }
    }
    class tK extends OF.b {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class RK extends UF.b {
      isCompatible(FF) {
        return !0
      }
      constructor(FF, cF, IF) {
        IF = IF || {
          color: YK.DEFAULT_COLOR
        };
        const KF = new tK;
        KF.GREASED_LINE_HAS_COLOR = !!IF.color && !IF.useColors, KF.GREASED_LINE_SIZE_ATTENUATION = IF.sizeAttenuation ?? !1, KF.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === IF.colorDistributionType, KF.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (cF ?? FF.vN()).useRightHandedSystem, KF.GREASED_LINE_CAMERA_FACING = IF.cameraFacing ?? !0, super(FF, RK.GREASED_LINE_MATERIAL_NAME, 200, KF, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = IF?.forceGLSL || RK.ForceGLSL, this._scene = cF ?? FF.vN(), this._engine = this._scene.gY(), this._cameraFacing = IF.cameraFacing ?? !0, this.visibility = IF.visibility ?? 1, this.useDash = IF.useDash ?? !1, this.dashRatio = IF.dashRatio ?? .5, this.dashOffset = IF.dashOffset ?? 0, this.width = IF.width ? IF.width : IF.sizeAttenuation ? YK.DEFAULT_WIDTH_ATTENUATED : YK.DEFAULT_WIDTH, this._sizeAttenuation = IF.sizeAttenuation ?? !1, this.colorMode = IF.colorMode ?? 0, this._color = IF.color ?? null, this.useColors = IF.useColors ?? !1, this._colorsDistributionType = IF.colorDistributionType ?? 0, this.colorsSampling = IF.colorsSampling ?? pF.d.NEAREST_NEAREST, this._colors = IF.colors ?? null, this.dashCount = IF.dashCount ?? 1, this.resolution = IF.resolution ?? new lF.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), IF.colorsTexture ? this.colorsTexture = IF.colorsTexture : this._colors ? this.colorsTexture = VK.CreateColorsTexture(`${FF.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? YK.DEFAULT_COLOR, VK.PrepareEmptyColorsTexture(this._scene)), this._engine.Iw.add((() => {
          VK.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(FF) {
        FF.push("grl_offsets"), FF.push("grl_widths"), FF.push("grl_colorPointers"), FF.push("grl_counters"), this._cameraFacing ? (FF.push("grl_previousAndSide"), FF.push("grl_nextAndCounters")) : FF.push("grl_slopes")
      }
      getSamplers(FF) {
        FF.push("grl_colors")
      }
      getActiveTextures(FF) {
        this.colorsTexture && FF.push(this.colorsTexture)
      }
      getUniforms() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const cF = [{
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
        return this._cameraFacing && cF.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === FF && cF.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: cF,
          vertex: this._cameraFacing && this._isGLSL(FF) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(FF) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(FF) {
        if (this._cameraFacing) {
          FF.dIF("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || FF.dIF("viewProjection", this._scene.getTransformMatrix());
          const cF = lF.l.Vector4[0];
          cF.x = this._aspect, cF.y = this._resolution.x, cF.z = this._resolution.y, cF.w = this.width, FF.updateVector4("grl_aspect_resolution_lineWidth", cF)
        }
        const cF = lF.l.Vector4[0];
        cF.x = VK.BooleanToNumber(this.useDash), cF.y = this._dashArray, cF.z = this.dashOffset, cF.w = this.dashRatio, FF.updateVector4("grl_dashOptions", cF);
        const IF = lF.l.Vector4[1];
        IF.x = this.colorMode, IF.y = this.visibility, IF.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, IF.w = VK.BooleanToNumber(this.useColors), FF.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", IF), this._color && FF.updateColor3("grl_singleColor", this._color);
        const KF = this.colorsTexture ?? YK.EmptyColorsTexture;
        FF.setTexture("grl_colors", KF), FF.updateFloat2("grl_textureSize", KF?.getSize().width ?? 1, KF?.getSize().height ?? 1)
      }
      prepareDefines(FF, cF, IF) {
        FF.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, FF.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, FF.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, FF.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = cF.useRightHandedSystem, FF.GREASED_LINE_CAMERA_FACING = this._cameraFacing, FF.GREASED_LINE_USE_OFFSETS = !!IF.offsets
      }
      getClassName() {
        return RK.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(cF) ? function(FF, cF) {
          if ("vertex" === FF) {
            const FF = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return cF && (FF["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), FF
          }
          return "fragment" === FF ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(FF, this._cameraFacing) : function(FF, cF) {
          if ("vertex" === FF) {
            const FF = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return cF && (FF["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), FF
          }
          return "fragment" === FF ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(FF, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(FF) {
        this.setColors(FF)
      }
      setColors(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = this._colors?.length ?? 0;
        if (this._colors = FF, null !== FF && 0 !== FF.length) {
          if (!cF || IF)
            if (this.colorsTexture && KF === FF.length && !IF) {
              const cF = VK.Color3toRGBAUint8(FF);
              this.colorsTexture.update(cF)
            } else this.colorsTexture?.dispose(), this.colorsTexture = VK.CreateColorsTexture(`${this._material.name}-colors-texture`, FF, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(FF) {
        this._dashCount = FF, this._dashArray = 1 / FF
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(FF) {
        this._sizeAttenuation = FF, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(FF) {
        this.setColor(FF)
      }
      setColor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== FF || null !== this._color && null === FF ? (this._color = FF, cF || this.markAllDefinesAsDirty()) : this._color = FF
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(FF) {
        this._colorsDistributionType = FF, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(FF) {
        this._aspect = FF.x / FF.y, this._resolution = FF
      }
      serialize() {
        const FF = super.serialize(),
          cF = {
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
        return this._colors && (cF.colors = this._colors), this._color && (cF.color = this._color), FF.greasedLineMaterialOptions = cF, FF
      }
      parse(FF, cF, IF) {
        super.parse(FF, cF, IF);
        const KF = FF.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), KF.color && this.setColor(KF.color, !0), KF.colorDistributionType && (this.colorsDistributionType = KF.colorDistributionType), KF.colors && (this.colors = KF.colors), KF.colorsSampling && (this.colorsSampling = KF.colorsSampling), KF.colorMode && (this.colorMode = KF.colorMode), KF.useColors && (this.useColors = KF.useColors), KF.visibility && (this.visibility = KF.visibility), KF.useDash && (this.useDash = KF.useDash), KF.dashCount && (this.dashCount = KF.dashCount), KF.dashRatio && (this.dashRatio = KF.dashRatio), KF.dashOffset && (this.dashOffset = KF.dashOffset), KF.width && (this.width = KF.width), KF.sizeAttenuation && (this.sizeAttenuation = KF.sizeAttenuation), KF.resolution && (this.resolution = KF.resolution), this.colors ? this.colorsTexture = VK.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, cF) : VK.PrepareEmptyColorsTexture(cF), this.markAllDefinesAsDirty()
      }
      copyTo(FF) {
        const cF = FF;
        cF.colorsTexture?.dispose(), this._colors && (cF.colorsTexture = VK.CreateColorsTexture(`${cF._material.name}-colors-texture`, this._colors, cF.colorsSampling, this._scene)), cF.setColor(this.color, !0), cF.colorsDistributionType = this.colorsDistributionType, cF.colorsSampling = this.colorsSampling, cF.colorMode = this.colorMode, cF.useColors = this.useColors, cF.visibility = this.visibility, cF.useDash = this.useDash, cF.dashCount = this.dashCount, cF.dashRatio = this.dashRatio, cF.dashOffset = this.dashOffset, cF.width = this.width, cF.sizeAttenuation = this.sizeAttenuation, cF.resolution = this.resolution, cF.markAllDefinesAsDirty()
      }
      _isGLSL(FF) {
        return 0 === FF || this._forceGLSL
      }
    }
    RK.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", RK.ForceGLSL = !1;
    var pK = IF(43865),
      fK = IF(43880),
      MK = IF(41713),
      eK = IF(43926),
      DK = IF(43299);
    class LK extends eK.o {
      constructor(FF, cF, KF) {
        const sF = cF.gY(),
          AF = sF.isWebGPU && !(KF.forceGLSL || LK.ForceGLSL),
          uF = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        cF.useRightHandedSystem && uF.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const iF = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        KF.cameraFacing ? (uF.push("GREASED_LINE_CAMERA_FACING"), iF.push("grl_previousAndSide", "grl_nextAndCounters")) : (iF.push("grl_slopes"), iF.push("grl_counters"));
        const bF = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (AF || bF.push("world", "viewProjection", "view", "projection"), super(FF, cF, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: AF ? ["Scene", "Mesh"] : void 0,
            attributes: iF,
            uniforms: bF,
            samplers: AF ? [] : ["grlColors"],
            defines: uF,
            extraInitializationsAsync: async () => {
              AF ? await Promise.all([IF.e(686).then((() => IF(67648))), IF.e(743).then((() => IF(67652)))]) : await Promise.all([IF.e(679).then((() => IF(67658))), IF.e(744).then((() => IF(67664)))])
            },
            shaderLanguage: AF ? 1 : 0
          }), this._color = ZF.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, KF = KF || {
            color: YK.DEFAULT_COLOR
          }, this.visibility = KF.visibility ?? 1, this.useDash = KF.useDash ?? !1, this.dashRatio = KF.dashRatio ?? .5, this.dashOffset = KF.dashOffset ?? 0, this.dashCount = KF.dashCount ?? 1, this.width = KF.width ? KF.width : KF.sizeAttenuation && KF.cameraFacing ? YK.DEFAULT_WIDTH_ATTENUATED : YK.DEFAULT_WIDTH, this.sizeAttenuation = KF.sizeAttenuation ?? !1, this.color = KF.color ?? ZF.d.White(), this.useColors = KF.useColors ?? !1, this.colorsDistributionType = KF.colorDistributionType ?? 0, this.colorsSampling = KF.colorsSampling ?? pF.d.NEAREST_NEAREST, this.colorMode = KF.colorMode ?? 0, this._colors = KF.colors ?? null, this._cameraFacing = KF.cameraFacing ?? !0, this.resolution = KF.resolution ?? new lF.n(sF.getRenderWidth(), sF.getRenderHeight()), KF.colorsTexture ? this.colorsTexture = KF.colorsTexture : this._colors ? this.colorsTexture = VK.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, cF) : (this._color = this._color ?? YK.DEFAULT_COLOR, this.colorsTexture = VK.PrepareEmptyColorsTexture(cF)), AF) {
          const FF = new DK.c;
          FF.setParameters(), FF.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", FF)
        }
        sF.Iw.add((() => {
          VK.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== YK.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new lF.n(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(FF) {
        this.setColors(FF)
      }
      setColors(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = this._colors?.length ?? 0;
        if (this._colors = FF, null !== FF && 0 !== FF.length) {
          if (!cF || IF)
            if (this._colorsTexture && KF === FF.length && !IF) {
              const cF = VK.Color3toRGBAUint8(FF);
              this._colorsTexture.update(cF)
            } else this._colorsTexture && this._colorsTexture !== YK.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = VK.CreateColorsTexture(`${this.name}-colors-texture`, FF, this.colorsSampling, this.vN())
        } else {
          this._colorsTexture && this._colorsTexture !== YK.EmptyColorsTexture && this._colorsTexture.dispose();
          const FF = this.vN();
          FF && (this.colorsTexture = VK.PrepareEmptyColorsTexture(FF))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(FF) {
        this._colorsTexture = FF, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(FF) {
        this._width = FF, this.setFloat("grlWidth", FF)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(FF) {
        this._useColors = FF, this.setFloat("grlUseColors", VK.BooleanToNumber(FF))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(FF) {
        this._colorsSampling = FF
      }
      get visibility() {
        return this._visibility
      }
      set visibility(FF) {
        this._visibility = FF, this.setFloat("grlVisibility", FF)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(FF) {
        this._useDash = FF, this.setFloat("grlUseDash", VK.BooleanToNumber(FF))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(FF) {
        this._dashOffset = FF, this.setFloat("grlDashOffset", FF)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(FF) {
        this._dashRatio = FF, this.setFloat("grlDashRatio", FF)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(FF) {
        this._dashCount = FF, this._dashArray = 1 / FF, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(FF) {
        this._sizeAttenuation = FF, this.setFloat("grlSizeAttenuation", VK.BooleanToNumber(FF))
      }
      get color() {
        return this._color
      }
      set color(FF) {
        this.setColor(FF)
      }
      setColor(FF) {
        FF = FF ?? YK.DEFAULT_COLOR, this._color = FF, this.setColor3("grlColor", FF)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(FF) {
        this._colorsDistributionType = FF, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(FF) {
        this._colorMode = FF, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(FF) {
        this._resolution = FF, this.setVector2("grlResolution", FF), this.setFloat("grlAspect", FF.x / FF.y)
      }
      serialize() {
        const FF = super.serialize(),
          cF = {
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
        return this._colors && (cF.colors = this._colors), FF.greasedLineMaterialOptions = cF, FF
      }
      parse(FF, cF, IF) {
        const KF = FF.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), KF.color && (this.color = KF.color), KF.colorDistributionType && (this.colorsDistributionType = KF.colorDistributionType), KF.colorsSampling && (this.colorsSampling = KF.colorsSampling), KF.colorMode && (this.colorMode = KF.colorMode), KF.useColors && (this.useColors = KF.useColors), KF.visibility && (this.visibility = KF.visibility), KF.useDash && (this.useDash = KF.useDash), KF.dashCount && (this.dashCount = KF.dashCount), KF.dashRatio && (this.dashRatio = KF.dashRatio), KF.dashOffset && (this.dashOffset = KF.dashOffset), KF.width && (this.width = KF.width), KF.sizeAttenuation && (this.sizeAttenuation = KF.sizeAttenuation), KF.resolution && (this.resolution = KF.resolution), KF.colors ? this.colorsTexture = VK.CreateColorsTexture(`${this.name}-colors-texture`, KF.colors, this.colorsSampling, this.vN()) : this.colorsTexture = VK.PrepareEmptyColorsTexture(cF), this._cameraFacing = KF.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var CK, xK, aK;
    LK.ForceGLSL = !1,
      function(FF) {
        FF[FF.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", FF[FF.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(CK || (CK = {})),
      function(FF) {
        FF[FF.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", FF[FF.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", FF[FF.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(xK || (xK = {})),
      function(FF) {
        FF[FF.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", FF[FF.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", FF[FF.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", FF[FF.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", FF[FF.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(aK || (aK = {}));
    class qK extends pK.b {
      constructor(FF, cF, IF) {
        super(FF, cF, null, null, !1, !1), this.name = FF, this._options = IF, this._lazy = !1, this._updatable = !1, this._engine = cF.gY(), this._lazy = IF.lazy ?? !1, this._updatable = IF.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = IF.colorPointers ?? [], this._widths = IF.widths ?? new Array(IF.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(FF) {
        let cF = 0;
        for (const KF of this._points) cF += KF.length;
        const IF = cF / 3 * 2 - this._widths.length;
        for (let KF = 0; KF < IF; KF++) this._widths.push(FF)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.Iz && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(FF, cF) {
        for (const IF of FF) this._points.push(IF);
        this._lazy || this.setPoints(this._points, cF)
      }
      dispose(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(FF, cF)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(FF) {
        this._uvs = FF instanceof Float32Array ? FF : new Float32Array(FF), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(FF) {
        this.material instanceof LK && this.material.setDefine("GREASED_LINE_USE_OFFSETS", FF?.length > 0), this._offsets = FF, this._offsetsBuffer ? this._offsetsBuffer.update(FF) : this._createOffsetsBuffer(FF)
      }
      get widths() {
        return this._widths
      }
      set widths(FF) {
        this._widths = FF, this._lazy || this._widthsBuffer && this._widthsBuffer.update(FF)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(FF) {
        this._colorPointers = FF, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(FF)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof LK) return this.material;
        const FF = this.material?.pluginManager?.getPlugin(RK.GREASED_LINE_MATERIAL_NAME);
        return FF || void 0
      }
      get points() {
        const FF = [];
        return MK.d.DeepCopy(this._points, FF), FF
      }
      setPoints(FF, cF) {
        this._points = VK.ConvertPoints(FF, cF?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), cF?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, cF)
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
      serialize(FF) {
        super.serialize(FF), FF.type = this.getClassName(), FF.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = new fK.d;
        return cF.positions = this._vertexPositions, cF.indices = this._indices, cF.uvs = this._uvs, FF && (cF.normals = [], fK.d.ComputeNormals(this._vertexPositions, this._indices, cF.normals)), cF.applyToMesh(this, this._options.updatable), cF
      }
      _createOffsetsBuffer(FF) {
        const cF = this._scene.gY(),
          IF = new HF.e(cF, FF, this._updatable, 3);
        this.setVerticesBuffer(IF.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = IF
      }
    }
    class PK {
      constructor(FF, cF) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = FF, this.wasAddedByNoopNode = cF
      }
      getIndicesAccessor(FF, cF, IF, KF, sF) {
        return this._indicesAccessorMap.get(FF)?.get(cF)?.get(IF)?.get(KF)?.get(sF)
      }
      setIndicesAccessor(FF, cF, IF, KF, sF, AF) {
        let uF = this._indicesAccessorMap.get(FF);
        uF || (uF = new Map, this._indicesAccessorMap.set(FF, uF));
        let iF = uF.get(cF);
        iF || (iF = new Map, uF.set(cF, iF));
        let bF = iF.get(IF);
        bF || (bF = new Map, iF.set(IF, bF));
        let oF = bF.get(KF);
        oF || (oF = new Map, bF.set(KF, oF)), oF.set(sF, AF)
      }
      pushExportedNode(FF) {
        this._exportedNodes.has(FF) || this._exportedNodes.add(FF)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(FF) {
        return this._vertexBufferViewMap.get(FF)
      }
      setVertexBufferView(FF, cF) {
        this._vertexBufferViewMap.set(FF, cF)
      }
      setRemappedBufferView(FF, cF, IF) {
        this._remappedBufferView.set(FF, new Map), this._remappedBufferView.get(FF).set(cF, IF)
      }
      getRemappedBufferView(FF, cF) {
        return this._remappedBufferView.get(FF)?.get(cF)
      }
      getVertexAccessor(FF, cF, IF) {
        return this._vertexAccessorMap.get(FF)?.get(cF)?.get(IF)
      }
      setVertexAccessor(FF, cF, IF, KF) {
        let sF = this._vertexAccessorMap.get(FF);
        sF || (sF = new Map, this._vertexAccessorMap.set(FF, sF));
        let AF = sF.get(cF);
        AF || (AF = new Map, sF.set(cF, AF)), AF.set(IF, KF)
      }
      hasVertexColorAlpha(FF) {
        return this._vertexMapColorAlpha.get(FF) || !1
      }
      setHasVertexColorAlpha(FF, cF) {
        return this._vertexMapColorAlpha.set(FF, cF)
      }
      getMesh(FF) {
        return this._meshMap.get(FF)
      }
      setMesh(FF, cF) {
        this._meshMap.set(FF, cF)
      }
      bindMorphDataToMesh(FF, cF) {
        const IF = this._meshMorphTargetMap.get(FF) || [];
        this._meshMorphTargetMap.set(FF, IF), -1 === IF.indexOf(cF) && IF.push(cF)
      }
      getMorphTargetsFromMesh(FF) {
        return this._meshMorphTargetMap.get(FF)
      }
    }
    class TK {
      _ApplyExtension(FF, cF, IF, KF) {
        if (IF >= cF.length) return Promise.resolve(FF);
        const sF = KF(cF[IF], FF);
        return sF ? sF.then((async FF => FF ? await this._ApplyExtension(FF, cF, IF + 1, KF) : null)) : this._ApplyExtension(FF, cF, IF + 1, KF)
      }
      _ApplyExtensions(FF, cF) {
        const IF = [];
        for (const KF of TK._ExtensionNames) IF.push(this._extensions[KF]);
        return this._ApplyExtension(FF, IF, 0, cF)
      }
      _extensionsPostExportNodeAsync(FF, cF, IF, KF, sF) {
        return this._ApplyExtensions(cF, ((cF, AF) => cF.postExportNodeAsync && cF.postExportNodeAsync(FF, AF, IF, KF, sF, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(FF, cF, IF) {
        return this._ApplyExtensions(cF, ((cF, KF) => cF.postExportMaterialAsync && cF.postExportMaterialAsync(FF, KF, IF)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        return await Promise.all(TK._ExtensionNames.map((async sF => {
          const AF = this._extensions[sF];
          if (AF.postExportMaterialAdditionalTexturesAsync) {
            const sF = await AF.postExportMaterialAdditionalTexturesAsync(FF, cF, IF);
            KF.push(...sF)
          }
        }))), KF
      }
      _extensionsPostExportTextures(FF, cF, IF) {
        for (const KF of TK._ExtensionNames) {
          const sF = this._extensions[KF];
          sF.postExportTexture && sF.postExportTexture(FF, cF, IF)
        }
      }
      _extensionsPostExportMeshPrimitive(FF) {
        for (const cF of TK._ExtensionNames) {
          const IF = this._extensions[cF];
          IF.postExportMeshPrimitive && IF.postExportMeshPrimitive(FF, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const FF of TK._ExtensionNames) {
          const cF = this._extensions[FF];
          cF.preGenerateBinaryAsync && await cF.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(FF) {
        for (const cF of TK._ExtensionNames) {
          const IF = this._extensions[cF];
          IF.enabled && FF(IF)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((FF => {
          var cF, IF, KF;
          FF.wasUsed && ((cF = this._glTF).extensionsUsed || (cF.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(FF.name) && this._glTF.extensionsUsed.push(FF.name), FF.required && ((IF = this._glTF).extensionsRequired || (IF.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(FF.name) && this._glTF.extensionsRequired.push(FF.name)), (KF = this._glTF).extensions || (KF.extensions = {}), FF.onExporting && FF.onExporting())
        }))
      }
      _loadExtensions() {
        for (const FF of TK._ExtensionNames) {
          const cF = TK._ExtensionFactories[FF](this);
          this._extensions[FF] = cF
        }
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zF.e.LastCreatedScene,
          cF = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${YF.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new xI(this), this._extensions = {}, this._bufferManager = new IK, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !FF) throw new Error("No scene available to export");
        this._babylonScene = FF, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: FF => FF?.sZ?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...cF
        }, this._loadExtensions()
      }
      dispose() {
        for (const FF in this._extensions) {
          this._extensions[FF].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        TK.UnregisterExtension(FF) && sF.Tools.Warn(`Extension with the name ${FF} already exists`), TK._ExtensionFactories[FF] = cF;
        const KF = IF ?? 0;
        TK._ExtensionOrders[FF] = KF;
        let AF = TK._ExtensionNames.length;
        for (let sF = 0; sF < TK._ExtensionNames.length; sF++) {
          const FF = TK._ExtensionNames[sF];
          if (KF < TK._ExtensionOrders[FF]) {
            AF = sF;
            break
          }
        }
        TK._ExtensionNames.splice(AF, 0, FF)
      }
      static UnregisterExtension(FF) {
        if (!TK._ExtensionFactories[FF]) return !1;
        delete TK._ExtensionFactories[FF], delete TK._ExtensionOrders[FF];
        const cF = TK._ExtensionNames.indexOf(FF);
        return -1 !== cF && TK._ExtensionNames.splice(cF, 1), !0
      }
      _generateJSON(FF, cF, IF) {
        const KF = {
          byteLength: FF
        };
        return KF.byteLength && (this._glTF.buffers = [KF]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.bB = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (KF.uri = cF + ".bin"), IF ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(FF) {
        const cF = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const IF = this._generateJSON(cF.byteLength, FF, !0),
          KF = new Blob([cF], {
            type: "application/octet-stream"
          }),
          sF = FF + ".gltf",
          AF = FF + ".bin",
          uF = new oF;
        if (uF.files[sF] = IF, uF.files[AF] = KF, this._imageData)
          for (const iF in this._imageData) uF.files[iF] = this._imageData[iF];
        return uF
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(FF) {
        const cF = FF % 4;
        return 0 === cF ? cF : 4 - cF
      }
      async generateGLBAsync(FF) {
        this._shouldUseGlb = !0;
        const cF = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const IF = this._generateJSON(cF.byteLength),
          KF = FF + ".glb";
        let sF, AF = IF.length;
        if ("undefined" !== typeof TextEncoder) {
          sF = (new TextEncoder).encode(IF), AF = sF.length
        }
        const uF = this._getPadding(AF),
          iF = this._getPadding(cF.byteLength),
          bF = 28 + AF + uF + cF.byteLength + iF,
          rF = new FK(bF);
        if (rF.writeUInt32(1179937895), rF.writeUInt32(2), rF.writeUInt32(bF), rF.writeUInt32(AF + uF), rF.writeUInt32(1313821514), sF) rF.writeTypedArray(sF);
        else {
          const FF = "_".charCodeAt(0);
          for (let cF = 0; cF < AF; ++cF) {
            const KF = IF.charCodeAt(cF);
            KF != IF.codePointAt(cF) ? rF.writeUInt8(FF) : rF.writeUInt8(KF)
          }
        }
        for (let oF = 0; oF < uF; ++oF) rF.writeUInt8(32);
        rF.writeUInt32(cF.byteLength + iF), rF.writeUInt32(5130562), rF.writeTypedArray(cF);
        for (let oF = 0; oF < iF; ++oF) rF.writeUInt8(0);
        const GF = new oF;
        return GF.files[KF] = new Blob([rF.getOutputData()], {
          type: "application/octet-stream"
        }), GF
      }
      _setNodeTransformation(FF, cF, IF) {
        if (cF.getPivotPoint().equalsWithEpsilon(XI, PI.b) || sF.Tools.Warn("Pivot points are not supported in the glTF serializer"), !cF.position.equalsWithEpsilon(XI, PI.b)) {
          const sF = KF.TmpVectors.vY[0].vy(cF.position);
          IF && nI(sF), FF.translation = sF.fuF()
        }
        cF.HG.equalsWithEpsilon(lI, PI.b) || (FF.scale = cF.HG.fuF());
        const AF = cF.rotationQuaternion?.clone() || KF.Quaternion.FromEulerAngles(cF.rotation.x, cF.rotation.y, cF.rotation.z);
        AF.equalsWithEpsilon(yI, PI.b) || (IF && ZI(AF), FF.rotation = AF.normalize().fuF())
      }
      _setCameraTransformation(FF, cF, IF) {
        const sF = KF.TmpVectors.vY[0],
          AF = KF.TmpVectors.Quaternion[0],
          uF = cF.getWorldMatrix();
        if (cF.parent) {
          const FF = cF.parent.getWorldMatrix().invertToRef(KF.TmpVectors.Matrix[0]);
          uF.multiplyToRef(FF, KF.TmpVectors.Matrix[1]).decompose(void 0, AF, sF)
        } else uF.decompose(void 0, AF, sF);
        sF.equalsWithEpsilon(XI, PI.b) || (IF && nI(sF), FF.translation = sF.fuF()), IF && ZI(AF), this._babylonScene.useRightHandedSystem || jI(AF), AF.equalsWithEpsilon(yI, PI.b) || (FF.rotation = AF.fuF())
      }
      _listAvailableCameras() {
        for (const FF of this._babylonScene.cameras) {
          const cF = {
            type: FF.mode === KK.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (FF.name && (cF.name = FF.name), "perspective" === cF.type) cF.perspective = {
            aspectRatio: FF.gY().getAspectRatio(FF),
            yfov: FF.fovMode === KK.d.FOVMODE_VERTICAL_FIXED ? FF.fov : FF.fov * FF.gY().getAspectRatio(FF),
            znear: FF.minZ,
            zfar: FF.maxZ
          };
          else if ("orthographic" === cF.type) {
            const IF = FF.orthoLeft && FF.orthoRight ? .5 * (FF.orthoRight - FF.orthoLeft) : .5 * FF.gY().getRenderWidth(),
              KF = FF.orthoBottom && FF.orthoTop ? .5 * (FF.orthoTop - FF.orthoBottom) : .5 * FF.gY().getRenderHeight();
            cF.orthographic = {
              xmag: IF,
              ymag: KF,
              znear: FF.minZ,
              zfar: FF.maxZ
            }
          }
          this._camerasMap.set(FF, cF)
        }
      }
      _exportAndAssignCameras() {
        const FF = Array.from(this._camerasMap.values());
        for (const cF of FF) {
          const FF = this._nodesCameraMap.get(cF);
          if (void 0 !== FF) {
            this._cameras.push(cF);
            for (const cF of FF) cF.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const FF of this._babylonScene.skeletons) {
          if (FF.bones.length <= 0) continue;
          const cF = {
            joints: []
          };
          this._skinMap.set(FF, cF)
        }
      }
      _exportAndAssignSkeletons(FF) {
        for (const IF of this._babylonScene.skeletons) {
          if (IF.bones.length <= 0) continue;
          const AF = this._skinMap.get(IF);
          if (void 0 == AF) continue;
          const uF = {};
          let iF = -1;
          for (let FF = 0; FF < IF.bones.length; ++FF) {
            const cF = IF.bones[FF],
              KF = cF.getIndex() ?? FF; - 1 !== KF && (uF[KF] = cF, KF > iF && (iF = KF))
          }
          const bF = [];
          for (let IF = 0; IF <= iF; ++IF) {
            const iF = uF[IF],
              oF = iF.getTransformNode(),
              rF = oF ? this._nodeMap.get(oF) : void 0;
            if (void 0 === rF) {
              sF.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            AF.joints.push(rF);
            const GF = iF.getAbsoluteInverseBindMatrix().clone();
            FF.has(oF) && (cF = GF, TI.invertToRef(KF.TmpVectors.Matrix[0]).multiplyToRef(cF, cF).multiplyToRef(TI, cF)), bF.push(GF)
          }
          const oF = this._nodesSkinMap.get(AF);
          if (AF.joints.length > 0 && void 0 !== oF) {
            const FF = new Float32Array(16 * bF.length);
            bF.forEach(((cF, IF) => {
              FF.set(cF.m, 16 * IF)
            }));
            const cF = this._bufferManager.createBufferView(FF);
            this._accessors.push(this._bufferManager.createAccessor(cF, "MAT4", 5126, bF.length)), AF.inverseBindMatrices = this._accessors.length - 1, this._skins.push(AF);
            const IF = this._skins.length - 1;
            for (const KF of oF) KF.skin = IF
          }
        }
        var cF
      }
      async _exportSceneAsync() {
        const FF = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const cF = this._options.metadataSelector(this._babylonScene.metadata);
          cF && (FF.extras = cF)
        }
        const cF = new Array,
          IF = new Array,
          KF = new Array,
          sF = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let AF;
        if (sF && !this._options.includeCoordinateSystemConversionNodes)
          for (const oF of this._babylonScene.animationGroups)
            for (const FF of oF.targetedAnimations) {
              const cF = FF.target;
              cF instanceof GF.d && !cF.parent && (AF ?? (AF = new Set)).add(cF)
            }
        for (const oF of this._babylonScene.rootNodes) {
          const FF = oF.animations,
            uF = !!FF && FF.length > 0 || AF?.has(oF);
          sF && !this._options.includeCoordinateSystemConversionNodes && dI(oF, this._babylonScene.useRightHandedSystem) && !uF ? KF.push(...oF.getChildren()) : this._babylonScene.useRightHandedSystem ? cF.push(oF) : IF.push(oF)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const uF = new PK(!0, !1);
        FF.nodes.push(...await this._exportNodesAsync(IF, uF));
        const iF = new PK(!1, !1);
        FF.nodes.push(...await this._exportNodesAsync(cF, iF));
        const bF = new PK(!1, !0);
        FF.nodes.push(...await this._exportNodesAsync(KF, bF)), FF.nodes.length && this._scenes.push(FF), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(uF.getNodesSet()), this._babylonScene.animationGroups.length && GK._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, uF.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(FF) {
        return this._nodeMap.get(FF)
      }
      _getAnimationIndex(FF) {
        return this._animationGroupMap.get(FF)
      }
      _getCameraIndex(FF) {
        const cF = this._camerasMap.get(FF);
        if (!cF) return;
        const IF = this._cameras.indexOf(cF);
        return IF >= 0 ? IF : void 0
      }
      _getMaterialIndex(FF) {
        return this._materialMap.get(FF)
      }
      _getRootIndex(FF, cF) {
        switch (FF) {
          case "nodes":
            return this._getNodeIndex(cF);
          case "animations":
            return this._getAnimationIndex(cF);
          case "cameras":
            return this._getCameraIndex(cF);
          case "materials":
            return this._getMaterialIndex(cF);
          case "meshes": {
            const FF = this._getNodeIndex(cF);
            return void 0 === FF ? void 0 : this._nodes[FF]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(cF)?.index;
          case "images": {
            const FF = this._materialExporter.getTextureInfo(cF)?.index;
            if (void 0 === FF) return;
            const IF = this._textures[FF];
            for (const cF of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const FF = IF?.extensions?.[cF]?.source;
              if ("number" === typeof FF) return FF
            }
            return IF?.source
          }
          case "samplers": {
            const FF = this._materialExporter.getTextureInfo(cF)?.index;
            return void 0 === FF ? void 0 : this._textures[FF]?.sampler
          }
          case "skins": {
            const FF = this._skinMap.get(cF),
              IF = FF ? this._skins.indexOf(FF) : -1;
            return IF >= 0 ? IF : void 0
          }
          case "scenes":
            return cF === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(FF, cF, IF) {
        const KF = this._nodes[FF];
        if (!KF) throw new Error(`Cannot write ${cF}: glTF node ${FF} does not exist.`);
        KF.extensions || (KF.extensions = {}), KF.extensions[cF] = IF
      }
      _shouldExportNode(FF) {
        let cF = this._shouldExportNodeMap.get(FF);
        return void 0 === cF && (cF = this._options.shouldExportNode(FF), this._shouldExportNodeMap.set(FF, cF)), cF
      }
      async _exportNodesAsync(FF, cF) {
        const IF = new Array;
        this._exportBuffers(FF, cF);
        for (const KF of FF) await this._exportNodeAsync(KF, IF, cF);
        return IF
      }
      _collectBuffers(FF, cF, IF, KF, sF) {
        if (this._shouldExportNode(FF) && FF instanceof kF.b && FF.geometry) {
          const AF = FF.geometry.getVertexBuffers();
          if (AF)
            for (const KF in AF) {
              if (!hI(KF)) continue;
              const uF = AF[KF];
              sF.setHasVertexColorAlpha(uF, FF.hasVertexAlpha);
              const iF = uF._buffer,
                bF = cF.get(iF) || [];
              cF.set(iF, bF), -1 === bF.indexOf(uF) && bF.push(uF);
              const oF = IF.get(uF) || [];
              IF.set(uF, oF), -1 === oF.indexOf(FF) && oF.push(FF)
            }
          const uF = FF.morphTargetManager;
          if (uF)
            for (let cF = 0; cF < uF.numTargets; cF++) {
              const IF = uF.getTarget(cF),
                sF = KF.get(IF) || [];
              KF.set(IF, sF), -1 === sF.indexOf(FF) && sF.push(FF)
            }
        }
        for (const AF of FF.getChildren()) this._collectBuffers(AF, cF, IF, KF, sF)
      }
      _exportBuffers(FF, cF) {
        const IF = new Map,
          KF = new Map,
          sF = new Map;
        for (const iF of FF) this._collectBuffers(iF, IF, KF, sF, cF);
        const AF = Array.from(IF.keys());
        for (const iF of AF) {
          const FF = iF.getData();
          if (!FF) throw new Error("Buffer data is not available");
          const sF = IF.get(iF);
          if (!sF) continue;
          const AF = sF[0].byteStride;
          if (sF.some((FF => FF.byteStride !== AF))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const uF = EI(FF).slice();
          for (const cF of sF) {
            const FF = KF.get(cF),
              {
                byteOffset: IF,
                byteStride: sF,
                componentCount: AF,
                type: iF,
                count: bF,
                normalized: oF,
                kind: GF
              } = OI(cF, FF);
            switch (GF) {
              case rF.f.NormalKind:
              case rF.f.TangentKind:
                (0, aI.g)(uF, IF, sF, AF, iF, bF, oF, (FF => {
                  const cF = Math.sqrt(FF[0] * FF[0] + FF[1] * FF[1] + FF[2] * FF[2]);
                  if (cF > 0) {
                    const IF = 1 / cF;
                    FF[0] *= IF, FF[1] *= IF, FF[2] *= IF
                  }
                }));
                break;
              case rF.f.ColorKind: {
                const cF = FF.filter((FF => FF.material instanceof AK.StandardMaterial || null == FF.material)).length;
                if (0 == cF) break;
                if (cF != FF.length) {
                  LF.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                iF == rF.f.UNSIGNED_BYTE && LF.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const KF = new BF.Color3,
                  GF = new BF.c,
                  kF = this._babylonScene.gY().useExactSrgbConversions;
                (0, aI.g)(uF, IF, sF, AF, iF, bF, oF, (FF => {
                  3 === FF.length ? (KF.JG(FF, 0), KF.toLinearSpaceToRef(KF, kF), KF.toArray(FF, 0)) : (GF.JG(FF, 0), GF.toLinearSpaceToRef(GF, kF), GF.toArray(FF, 0))
                }))
              }
            }
          }
          if (cF.convertToRightHanded) {
            for (const FF of sF) {
              const cF = KF.get(FF),
                {
                  byteOffset: IF,
                  byteStride: sF,
                  componentCount: AF,
                  type: iF,
                  count: bF,
                  normalized: oF,
                  kind: GF
                } = OI(FF, cF);
              switch (GF) {
                case rF.f.PositionKind:
                case rF.f.NormalKind:
                case rF.f.TangentKind:
                  (0, aI.g)(uF, IF, sF, AF, iF, bF, oF, (FF => {
                    FF[0] = -FF[0]
                  }))
              }
            }
            cF.convertedToRightHandedBuffers.set(iF, uF)
          }
          const bF = this._bufferManager.createBufferView(uF, AF);
          cF.setVertexBufferView(iF, bF);
          const oF = new Map;
          for (const cF of sF) {
            const FF = KF.get(cF),
              {
                kind: IF,
                totalVertices: sF
              } = OI(cF, FF);
            switch (IF) {
              case rF.f.MatricesIndicesKind:
              case rF.f.MatricesIndicesExtraKind:
                if (cF.type == rF.f.FLOAT) {
                  const FF = cF.getFloatData(sF);
                  null !== FF && oF.set(cF, FF)
                }
            }
          }
          0 !== oF.size && LF.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const GF = Array.from(oF.keys());
          for (const IF of GF) {
            const FF = oF.get(IF);
            if (!FF) continue;
            const KF = FF.some((FF => FF >= 256)),
              sF = new(KF ? Uint16Array : Uint8Array)(FF.length);
            for (let cF = 0; cF < FF.length; cF++) sF[cF] = FF[cF];
            const AF = this._bufferManager.createBufferView(sF, 4 * (KF ? 2 : 1));
            cF.setRemappedBufferView(iF, IF, AF)
          }
        }
        const uF = Array.from(sF.keys());
        for (const iF of uF) {
          const FF = sF.get(iF);
          if (!FF) continue;
          const IF = kK(iF, FF[0], this._bufferManager, this._bufferViews, this._accessors, cF.convertToRightHanded);
          for (const KF of FF) cF.bindMorphDataToMesh(KF, IF)
        }
      }
      async _exportNodeAsync(FF, cF, IF) {
        let KF = this._nodeMap.get(FF);
        if (void 0 !== KF) return void(cF.includes(KF) || cF.push(KF));
        const sF = await this._createNodeAsync(FF, IF);
        if (sF) {
          KF = this._nodes.length, this._nodes.push(sF), this._nodeMap.set(FF, KF), IF.pushExportedNode(FF), cF.push(KF);
          const AF = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            uF = [];
          this._babylonScene.animationGroups.length || (GK._CreateMorphTargetAnimationFromMorphTargetAnimations(FF, AF, uF, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, IF.convertToRightHanded, this._options.shouldExportAnimation), FF.animations.length && GK._CreateNodeAnimationFromNodeAnimations(FF, AF, uF, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, IF.convertToRightHanded, this._options.shouldExportAnimation)), AF.channels.length && AF.samplers.length && this._animations.push(AF), uF.forEach((FF => {
            FF.channels.length && FF.samplers.length && this._animations.push(FF)
          }))
        }
        const AF = sF ? [] : cF;
        for (const uF of FF.getChildren()) await this._exportNodeAsync(uF, AF, IF);
        sF && AF.length && (sF.children = AF)
      }
      async _createNodeAsync(FF, cF) {
        if (!this._shouldExportNode(FF)) return null;
        const IF = {};
        if (FF.name && (IF.name = FF.name), FF.metadata) {
          const cF = this._options.metadataSelector(FF.metadata);
          cF && (IF.extras = cF)
        }
        if (FF instanceof GF.d && (this._setNodeTransformation(IF, FF, cF.convertToRightHanded), FF instanceof kF.b)) {
          const KF = FF instanceof QF.b ? FF.ZoF : FF;
          if (KF.dL && KF.dL.length > 0 && (IF.mesh = await this._exportMeshAsync(KF, cF)), FF.skeleton) {
            const cF = this._skinMap.get(FF.skeleton);
            void 0 !== cF && (void 0 === this._nodesSkinMap.get(cF) && this._nodesSkinMap.set(cF, []), this._nodesSkinMap.get(cF)?.push(IF))
          }
        }
        if (FF instanceof qI.e) {
          const KF = this._camerasMap.get(FF);
          if (KF) {
            void 0 === this._nodesCameraMap.get(KF) && this._nodesCameraMap.set(KF, []), this._setCameraTransformation(IF, FF, cF.convertToRightHanded);
            const sF = FF.parent;
            if (null !== sF && wI(FF, sF)) {
              const FF = this._nodeMap.get(sF);
              if (void 0 !== FF) {
                const cF = this._nodes[FF];
                return NI(IF, cF), this._nodesCameraMap.get(KF)?.push(cF), null
              }
            }
            this._nodesCameraMap.get(KF)?.push(IF)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", IF, FF, this._nodeMap, cF.convertToRightHanded) ? IF : (LF.e.Warn(`Not exporting node ${FF.name}`), null)
      }
      _exportIndices(FF, cF, IF, KF, sF, uF, iF, bF, oF) {
        let rF = null;
        oF.mode = function(FF) {
          switch (FF) {
            case AF.c.TriangleFillMode:
              return 4;
            case AF.c.TriangleStripDrawMode:
              return 5;
            case AF.c.TriangleFanDrawMode:
              return 6;
            case AF.c.PointListDrawMode:
            case AF.c.PointFillMode:
              return 0;
            case AF.c.LineLoopDrawMode:
              return 2;
            case AF.c.LineListDrawMode:
              return 1;
            case AF.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${FF}`)
        }(uF);
        const GF = iF !== AF.c.CounterClockWiseSideOrientation && function(FF) {
          switch (FF) {
            case AF.c.TriangleFillMode:
            case AF.c.TriangleStripDrawMode:
            case AF.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(uF);
        if (GF) {
          if (uF === AF.c.TriangleStripDrawMode || uF === AF.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const iF = cF ? new Uint32Array(KF) : new Uint16Array(KF);
          if (FF)
            for (let cF = 0; cF + 2 < KF; cF += 3) iF[cF] = FF[IF + cF] + sF, iF[cF + 1] = FF[IF + cF + 2] + sF, iF[cF + 2] = FF[IF + cF + 1] + sF;
          else
            for (let FF = 0; FF + 2 < KF; FF += 3) iF[FF] = FF, iF[FF + 1] = FF + 2, iF[FF + 2] = FF + 1;
          rF = iF
        } else if (FF && 0 !== sF) {
          const AF = cF ? new Uint32Array(KF) : new Uint16Array(KF);
          for (let cF = 0; cF < KF; cF++) AF[cF] = FF[IF + cF] + sF;
          rF = AF
        } else FF && (rF = function(FF, cF, IF, KF) {
          let sF = FF;
          return 0 === cF && IF === FF.length || (sF = Array.isArray(FF) ? FF.slice(cF, cF + IF) : FF.subarray(cF, cF + IF)), sF instanceof Int32Array ? new Uint32Array(sF.buffer, sF.byteOffset, sF.length) : Array.isArray(sF) ? KF ? new Uint32Array(sF) : new Uint16Array(sF) : sF
        }(FF, IF, KF, cF));
        if (rF) {
          let AF = bF.getIndicesAccessor(FF, IF, KF, sF, GF);
          if (void 0 === AF) {
            const uF = this._bufferManager.createBufferView(rF),
              iF = cF ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(uF, "SCALAR", iF, KF, 0)), AF = this._accessors.length - 1, bF.setIndicesAccessor(FF, IF, KF, sF, GF, AF)
          }
          oF.indices = AF
        }
      }
      _exportVertexBuffer(FF, cF, IF, KF, sF, AF) {
        const uF = FF.getKind();
        if (!hI(uF)) return;
        if (uF.startsWith("uv") && !this._options.exportUnusedUVs && (!cF || !this._materialNeedsUVsSet.has(cF))) return;
        let iF = sF.getVertexAccessor(FF, IF, KF);
        if (void 0 === iF) {
          const cF = sF.convertedToRightHandedBuffers.get(FF._buffer) || FF._buffer.getData(),
            AF = uF === rF.f.PositionKind ? function(FF, cF, IF, KF) {
              const {
                byteOffset: sF,
                byteStride: AF,
                type: uF,
                normalized: iF
              } = cF, bF = cF.getSize(), oF = new Array(bF).fill(1 / 0), rF = new Array(bF).fill(-1 / 0);
              return (0, aI.g)(FF, sF + IF * AF, AF, bF, uF, KF * bF, iF, (FF => {
                for (let cF = 0; cF < bF; cF++) oF[cF] = Math.min(oF[cF], FF[cF]), rF[cF] = Math.max(rF[cF], FF[cF])
              })), {
                min: oF,
                max: rF
              }
            }(cF, FF, IF, KF) : void 0,
            bF = (uF === rF.f.MatricesIndicesKind || uF === rF.f.MatricesIndicesExtraKind) && FF.type === rF.f.FLOAT,
            oF = bF ? rF.f.UNSIGNED_BYTE : FF.type,
            GF = bF ? void 0 : FF.normalized,
            kF = bF ? sF.getRemappedBufferView(FF._buffer, FF) : sF.getVertexBufferView(FF._buffer),
            QF = FF.byteOffset + IF * FF.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(kF, function(FF, cF) {
            if (FF == rF.f.ColorKind) return cF ? "VEC4" : "VEC3";
            switch (FF) {
              case rF.f.PositionKind:
              case rF.f.NormalKind:
                return "VEC3";
              case rF.f.TangentKind:
              case rF.f.MatricesIndicesKind:
              case rF.f.MatricesIndicesExtraKind:
              case rF.f.MatricesWeightsKind:
              case rF.f.MatricesWeightsExtraKind:
                return "VEC4";
              case rF.f.UVKind:
              case rF.f.UV2Kind:
              case rF.f.UV3Kind:
              case rF.f.UV4Kind:
              case rF.f.UV5Kind:
              case rF.f.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${FF}`)
          }(uF, sF.hasVertexColorAlpha(FF)), oF, KF, QF, AF, GF)), iF = this._accessors.length - 1, sF.setVertexAccessor(FF, IF, KF, iF)
        }
        AF.attributes[function(FF) {
          switch (FF) {
            case rF.f.PositionKind:
              return "POSITION";
            case rF.f.NormalKind:
              return "NORMAL";
            case rF.f.TangentKind:
              return "TANGENT";
            case rF.f.ColorKind:
              return "COLOR_0";
            case rF.f.UVKind:
              return "TEXCOORD_0";
            case rF.f.UV2Kind:
              return "TEXCOORD_1";
            case rF.f.UV3Kind:
              return "TEXCOORD_2";
            case rF.f.UV4Kind:
              return "TEXCOORD_3";
            case rF.f.UV5Kind:
              return "TEXCOORD_4";
            case rF.f.UV6Kind:
              return "TEXCOORD_5";
            case rF.f.MatricesIndicesKind:
              return "JOINTS_0";
            case rF.f.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case rF.f.MatricesWeightsKind:
              return "WEIGHTS_0";
            case rF.f.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${FF}`)
        }(uF)] = iF
      }
      async _exportMaterialAsync(FF, cF, IF, KF) {
        let sF = this._materialMap.get(FF);
        if (void 0 === sF) {
          const KF = cF && Object.keys(cF).some((FF => FF.startsWith("uv")));
          if ((FF = FF instanceof sK.e ? FF.jIF[IF.materialIndex] : FF) instanceof pc) sF = await this._materialExporter.exportPBRMaterialAsync(FF, KF);
          else if (FF instanceof AK.StandardMaterial) sF = await this._materialExporter.exportStandardMaterialAsync(FF, KF);
          else {
            if (!(FF instanceof Wc)) return void LF.e.Warn(`Unsupported material '${FF.name}' with type ${FF.getClassName()}`);
            sF = await this._materialExporter.exportOpenPBRMaterialAsync(FF, KF)
          }
          this._materialMap.set(FF, sF)
        }
        KF.material = sF
      }
      async _exportMeshAsync(FF, cF) {
        let IF = cF.getMesh(FF);
        if (void 0 !== IF) return IF;
        const KF = {
          primitives: []
        };
        IF = this._meshes.length, this._meshes.push(KF), cF.setMesh(FF, IF);
        const sF = FF.isUnIndexed ? null : FF.MuF(),
          uF = FF.geometry?.getVertexBuffers(),
          iF = cF.getMorphTargetsFromMesh(FF),
          bF = FF instanceof QK.d,
          oF = FF instanceof qK,
          rF = FF.dL;
        if (uF && rF && rF.length > 0)
          for (const GF of rF) {
            const IF = {
                attributes: {}
              },
              rF = GF.Kz() || this._babylonScene.defaultMaterial;
            if (oF) {
              const cF = {
                  name: rF.name
                },
                KF = FF,
                sF = BF.Color3.White(),
                AF = KF.material?.alpha ?? 1,
                uF = KF.greasedLineMaterial?.color ?? sF;
              (!uF.equalsWithEpsilon(sF, PI.b) || AF < 1) && (cF.pbrMetallicRoughness = {
                baseColorFactor: [...uF.fuF(), AF]
              }), this._materials.push(cF), IF.material = this._materials.length - 1
            } else if (bF) {
              const cF = {
                  name: rF.name
                },
                KF = FF;
              (!KF.color.equalsWithEpsilon(BF.Color3.White(), PI.b) || KF.alpha < 1) && (cF.pbrMetallicRoughness = {
                baseColorFactor: [...KF.color.fuF(), KF.alpha]
              }), this._materials.push(cF), IF.material = this._materials.length - 1
            } else await this._exportMaterialAsync(rF, uF, GF, IF);
            const kF = bF || oF ? AF.c.LineListDrawMode : FF.overrideRenderingFillMode ?? rF.fillMode;
            let QF = rF._getEffectiveOrientation(FF);
            cF.wasAddedByNoopNode && !FF.vN().useRightHandedSystem && (QF = QF === AF.c.ClockWiseSideOrientation ? AF.c.CounterClockWiseSideOrientation : AF.c.ClockWiseSideOrientation), this._exportIndices(sF, sF ? (0, aI.d)(sF, GF.indexCount, GF.indexStart, GF.verticesStart) : GF.verticesCount > 65535, sF ? GF.indexStart : GF.verticesStart, sF ? GF.indexCount : GF.verticesCount, -GF.verticesStart, kF, QF, cF, IF);
            for (const FF of Object.values(uF)) this._exportVertexBuffer(FF, rF, GF.verticesStart, GF.verticesCount, cF, IF);
            if (iF) {
              IF.targets = [];
              for (const FF of iF) IF.targets.push(FF.attributes)
            }
            KF.primitives.push(IF), this._extensionsPostExportMeshPrimitive(IF)
          }
        if (iF) {
          KF.weights = [], KF.extras || (KF.extras = {}), KF.extras.targetNames = [];
          for (const FF of iF) KF.weights.push(FF.influence), KF.extras.targetNames.push(FF.name)
        }
        return IF
      }
    }
    TK._ExtensionNames = new Array, TK._ExtensionFactories = {}, TK._ExtensionOrders = {};
    class dK {
      static async GLTFAsync(FF, cF, IF) {
        IF && IF.exportWithoutWaitingForScene || await FF.whenReadyAsync();
        const KF = new TK(FF, IF),
          sF = await KF.generateGLTFAsync(cF.replace(/\.[^/.]+$/, ""));
        return KF.dispose(), sF
      }
      static async GLBAsync(FF, cF, IF) {
        IF && IF.exportWithoutWaitingForScene || await FF.whenReadyAsync();
        const KF = new TK(FF, IF),
          sF = await KF.generateGLBAsync(cF.replace(/\.[^/.]+$/, ""));
        return KF.dispose(), sF
      }
    }
    const XK = "EXT_mesh_gpu_instancing";

    function yK(FF, cF) {
      const IF = new Float32Array(3 * cF);
      for (let KF = 0; KF < cF; KF++) IF[3 * KF + 0] = FF[4 * KF + 0], IF[3 * KF + 1] = FF[4 * KF + 1], IF[3 * KF + 2] = FF[4 * KF + 2];
      return IF
    }
    class lK {
      constructor(FF) {
        this.name = XK, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(FF, cF, IF, KF, sF, AF) {
        return await new Promise((FF => {
          if (cF && IF instanceof pK.b && IF.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const FF = lF.o.Zero(),
              KF = lF.h.Identity(),
              uF = lF.o.One(),
              iF = IF.thinInstanceGetWorldMatrices(),
              bF = lF.l.vY[2],
              oF = lF.l.Quaternion[1],
              rF = lF.l.vY[3];
            let GF = !1,
              kF = !1,
              QF = !1;
            const YF = new Float32Array(3 * IF.LIF),
              zF = new Float32Array(4 * IF.LIF),
              BF = new Float32Array(3 * IF.LIF);
            let JF = 0;
            for (const cF of iF) cF.decompose(rF, oF, bF), sF && (nI(bF), ZI(oF)), YF.set(bF.fuF(), 3 * JF), zF.set(oF.normalize().fuF(), 4 * JF), BF.set(rF.fuF(), 3 * JF), GF = GF || !bF.equalsWithEpsilon(FF), kF = kF || !oF.equalsWithEpsilon(KF), QF = QF || !rF.equalsWithEpsilon(uF), JF++;
            const SF = {
              attributes: {}
            };
            GF && (SF.attributes.TRANSLATION = this._buildAccessor(YF, "VEC3", IF.LIF, AF)), kF && (SF.attributes.ROTATION = this._buildAccessor(zF, "VEC4", IF.LIF, AF)), QF && (SF.attributes.SCALE = this._buildAccessor(BF, "VEC3", IF.LIF, AF));
            let VF = IF._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (VF) {
              const FF = IF.LIF,
                cF = "VEC3";
              IF.hasVertexAlpha && VF.length === 4 * FF ? (this._instanceColorWarned || (LF.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), VF = yK(VF, FF)) : VF.length === 4 * FF && (VF = yK(VF, FF)), VF.length === 3 * FF && (SF.attributes._COLOR_0 = this._buildAccessor(VF, cF, FF, AF))
            }
            cF.extensions = cF.extensions || {}, cF.extensions[XK] = SF
          }
          FF(cF)
        }))
      }
      _buildAccessor(FF, cF, IF, KF) {
        const sF = KF.createBufferView(FF),
          AF = KF.createAccessor(sF, cF, 5126, IF);
        return this._exporter._accessors.push(AF), this._exporter._accessors.length - 1
      }
    }
    let HK = !1;

    function OK() {
      HK || (HK = !0, TK.RegisterExtension(XK, (FF => new lK(FF))))
    }
    IF(43935);
    OK();
    var UK = IF(56678);

    function hK(FF, cF, IF, KF) {
      const sF = FF;
      let AF = null,
        uF = null,
        iF = null,
        bF = null;
      const oF = {},
        rF = cF.find((FF => "POSITION" === FF.dracoName));
      if (!rF) throw new Error("Draco: Missing position attribute for encoding.");
      if (!IF) {
        const FF = rF.data.length / rF.size;
        IF = new(FF > 65535 ? Uint32Array : Uint16Array)(FF);
        for (let cF = 0; cF < FF; cF++) IF[cF] = cF
      }
      try {
        AF = new sF.Encoder, uF = new sF.MeshBuilder, iF = new sF.Mesh, uF.AddFacesToMesh(iF, IF.length / 3, IF);
        const FF = new Map([
          [Float32Array, (FF, cF, IF, KF, sF, AF) => FF.AddFloatAttribute(cF, IF, KF, sF, AF)],
          [Uint32Array, (FF, cF, IF, KF, sF, AF) => FF.AddUInt32Attribute(cF, IF, KF, sF, AF)],
          [Uint16Array, (FF, cF, IF, KF, sF, AF) => FF.AddUInt16Attribute(cF, IF, KF, sF, AF)],
          [Uint8Array, (FF, cF, IF, KF, sF, AF) => FF.AddUInt8Attribute(cF, IF, KF, sF, AF)],
          [Int32Array, (FF, cF, IF, KF, sF, AF) => FF.AddInt32Attribute(cF, IF, KF, sF, AF)],
          [Int16Array, (FF, cF, IF, KF, sF, AF) => FF.AddInt16Attribute(cF, IF, KF, sF, AF)],
          [Int8Array, (FF, cF, IF, KF, sF, AF) => FF.AddInt8Attribute(cF, IF, KF, sF, AF)]
        ]);
        for (const IF of cF) {
          IF.data instanceof Uint8ClampedArray && (IF.data = new Uint8Array(IF.data));
          const cF = FF.get(IF.data.constructor),
            bF = IF.data.length / IF.size;
          oF[IF.kind] = cF(uF, iF, sF[IF.dracoName], bF, IF.size, IF.data), KF.quantizationBits && KF.quantizationBits[IF.dracoName] && AF.SetAttributeQuantization(sF[IF.dracoName], KF.quantizationBits[IF.dracoName])
        }
        KF.method && AF.SetEncodingMethod(sF[KF.method]), void 0 !== KF.encodeSpeed && void 0 !== KF.decodeSpeed && AF.SetSpeedOptions(KF.encodeSpeed, KF.decodeSpeed), bF = new sF.DracoInt8Array;
        const rF = AF.EncodeMeshToDracoBuffer(iF, bF);
        if (rF <= 0) throw new Error("Draco: Failed to encode.");
        const GF = new Int8Array(rF);
        for (let cF = 0; cF < rF; cF++) GF[cF] = bF.GetValue(cF);
        return {
          data: GF,
          attributeIds: oF
        }
      } finally {
        iF && sF.destroy(iF), uF && sF.destroy(uF), AF && sF.destroy(AF), bF && sF.destroy(bF)
      }
    }

    function mK() {
      let FF;
      onmessage = cF => {
        const IF = cF.data;
        switch (IF.id) {
          case "init": {
            IF.url && importScripts(IF.url);
            const cF = IF.wasmBinary ? {
              wasmBinary: IF.wasmBinary
            } : {};
            FF = DracoEncoderModule(cF), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!FF) throw new Error("Draco: Encoder module is not available.");
            FF.then((FF => {
              const cF = hK(FF, IF.attributes, IF.indices, IF.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: cF
              }, cF ? [cF.data.buffer] : void 0)
            })).catch((FF => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: FF.message
              })
            }))
        }
      }
    }
    class nK {
      constructor(FF) {
        if (FF.workerPool) return void(this._workerPoolPromise = Promise.resolve(FF.workerPool));
        const cF = FF.wasmBinary,
          IF = FF.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          KF = IF && "function" === typeof Worker && "function" === typeof URL,
          sF = KF || !FF.jsModule,
          AF = FF.wasmUrl && FF.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: sF ? Mc.l.GetBabylonScriptURL(FF.wasmUrl, !0) : "",
            wasmBinaryPromise: cF ? Promise.resolve(cF) : Mc.l.LoadFileAsync(Mc.l.GetBabylonScriptURL(FF.wasmBinaryUrl, !0))
          } : {
            url: sF ? Mc.l.GetBabylonScriptURL(FF.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        KF ? this._workerPoolPromise = AF.wasmBinaryPromise.then((FF => {
          const cF = this._getWorkerContent(),
            KF = URL.createObjectURL(new Blob([cF], {
              type: "application/javascript"
            }));
          return new UK.b(IF, (() => async function(FF, cF, IF) {
            return await new Promise(((KF, sF) => {
              const AF = cF => {
                  FF.removeEventListener("error", AF), FF.removeEventListener("message", uF), sF(cF)
                },
                uF = cF => {
                  "initDone" === cF.data.id && (FF.removeEventListener("error", AF), FF.removeEventListener("message", uF), KF(FF))
                };
              if (FF.addEventListener("error", AF), FF.addEventListener("message", uF), cF) {
                const KF = cF.slice(0);
                FF.postMessage({
                  id: "init",
                  url: IF,
                  wasmBinary: KF
                }, [KF])
              } else FF.postMessage({
                id: "init",
                url: IF
              })
            }))
          }(new Worker(KF), FF, AF.url)))
        })) : this._modulePromise = AF.wasmBinaryPromise.then((async cF => {
          if (!this._isModuleAvailable() && !FF.jsModule) {
            if (!AF.url) throw new Error("Draco codec module is not available");
            await Mc.l.LoadBabylonScriptAsync(AF.url)
          }
          return await this._createModuleAsync(cF, FF.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((FF => {
          FF.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function ZK() {
      const FF = FF => !!FF && "object" === typeof FF;
      for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
      return IF.reduce(((cF, IF) => {
        const KF = Object.keys(IF);
        for (const sF of KF) {
          const KF = cF[sF],
            AF = IF[sF];
          Array.isArray(KF) && Array.isArray(AF) ? cF[sF] = KF.concat(AF) : FF(KF) && FF(AF) ? cF[sF] = ZK(KF, AF) : cF[sF] = AF
        }
        return cF
      }), {})
    }

    function jK(FF) {
      return FF === HF.o.PositionKind ? "POSITION" : FF === HF.o.NormalKind ? "NORMAL" : FF === HF.o.ColorKind ? "COLOR" : FF.startsWith(HF.o.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const NK = {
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
    class wK extends nK {
      static get DefaultAvailable() {
        return !!((FF = wK.DefaultConfiguration).wasmUrl && (FF.wasmBinary || FF.wasmBinaryUrl) && "object" === typeof WebAssembly || FF.fallbackUrl);
        var FF
      }
      static get Default() {
        return wK._Default ?? (wK._Default = new wK), wK._Default
      }
      static ResetDefault(FF) {
        wK._Default && (FF || wK._Default.dispose(), wK._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(FF, cF) {
        return {
          module: await (cF || DracoEncoderModule)({
            wasmBinary: FF
          })
        }
      }
      _getWorkerContent() {
        return `${hK}(${mK})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wK.DefaultConfiguration)
      }
      async _encodeAsync(FF, cF, IF) {
        const KF = IF ? ZK(NK, IF) : NK;
        if (this._workerPoolPromise) {
          const IF = await this._workerPoolPromise;
          return await new Promise(((sF, AF) => {
            IF.push(((IF, uF) => {
              const iF = FF => {
                  IF.removeEventListener("error", iF), IF.removeEventListener("message", bF), AF(FF), uF()
                },
                bF = FF => {
                  "encodeMeshSuccess" === FF.data.id ? (IF.removeEventListener("error", iF), IF.removeEventListener("message", bF), sF(FF.data.encodedMeshData), uF()) : "encodeMeshError" === FF.data.id && (IF.removeEventListener("error", iF), IF.removeEventListener("message", bF), AF(new Error(FF.data.errorMessage)), uF())
                };
              IF.addEventListener("error", iF), IF.addEventListener("message", bF);
              const oF = [];
              for (const cF of FF) oF.push(cF.data.buffer);
              cF && oF.push(cF.buffer), IF.postMessage({
                id: "encodeMesh",
                attributes: FF,
                indices: cF,
                options: KF
              }, oF)
            }))
          }))
        }
        if (this._modulePromise) {
          return hK((await this._modulePromise).module, FF, cF, KF)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(FF, cF) {
        if (0 == FF.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        FF instanceof pK.b && FF.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === cF?.method && (LF.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), cF.method = "MESH_SEQUENTIAL_ENCODING");
        const IF = function(FF) {
            let cF = FF.MuF(void 0, !0);
            return !cF || cF instanceof Uint32Array || cF instanceof Uint16Array || (cF = ((0, aI.d)(cF, cF.length) ? Uint32Array : Uint16Array).from(cF)), cF
          }(FF),
          KF = function(FF, cF) {
            const IF = [];
            for (const KF of FF.getVerticesDataKinds()) {
              if (cF?.includes(KF)) {
                if (KF === HF.o.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const sF = FF.getVertexBuffer(KF),
                AF = sF.getSize(),
                uF = (0, aI.o)(sF.getData(), AF, sF.type, sF.byteOffset, sF.byteStride, FF.getTotalVertices(), !0);
              IF.push({
                kind: KF,
                dracoName: jK(KF),
                size: AF,
                data: uF
              })
            }
            return IF
          }(FF, cF?.excludedAttributes);
        return await this._encodeAsync(KF, IF, cF)
      }
    }
    wK.DefaultConfiguration = {
      wasmUrl: `${Mc.l._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Mc.l._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Mc.l._DefaultCdnUrl}/draco_encoder.js`
    }, wK._Default = null;
    const EK = "KHR_draco_mesh_compression";
    class gK {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = EK, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === FF.options.meshCompressionMethod && wK.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(FF, cF, IF) {
        if (!this.enabled) return;
        if (4 !== FF.mode && 5 !== FF.mode) return void LF.e.Warn("Cannot compress primitive with mode " + FF.mode + ".");
        const KF = [],
          sF = [];
        let AF = null;
        if (void 0 !== FF.indices) {
          const uF = IF[FF.indices],
            iF = cF.getBufferView(uF);
          AF = cF.getData(iF).slice(), KF.push(iF), sF.push(uF)
        }
        const uF = [];
        for (const [rF, GF] of Object.entries(FF.attributes)) {
          const FF = IF[GF],
            AF = cF.getBufferView(FF),
            bF = UI(FF.type),
            oF = (0, aI.o)(cF.getData(AF), bF, FF.componentType, FF.byteOffset || 0, AF.byteStride || (0, aI.n)(FF.componentType) * bF, FF.count, !0);
          uF.push({
            kind: rF,
            dracoName: (iF = rF, "POSITION" === iF ? "POSITION" : "NORMAL" === iF ? "NORMAL" : iF.startsWith("COLOR") ? "COLOR" : iF.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: UI(FF.type),
            data: oF
          }), KF.push(AF), sF.push(FF)
        }
        var iF;
        const bF = {
            method: FF.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          oF = wK.Default._encodeAsync(uF, AF, bF).then((IF => {
            const AF = {
                bufferView: -1,
                attributes: IF.attributeIds
              },
              uF = cF.createBufferView(IF.data);
            cF.setBufferView(AF, uF);
            for (const FF of KF) this._bufferViewsUsed.add(FF);
            for (const FF of sF) this._accessorsUsed.add(FF);
            FF.extensions || (FF.extensions = {}), FF.extensions[EK] = AF
          })).catch((FF => {
            LF.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + FF.message)
          }));
        this._encodePromises.push(oF), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(FF) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((cF => {
          FF.getPropertiesWithBufferView(cF).every((FF => this._accessorsUsed.has(FF))) && FF.removeBufferView(cF)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let WK = !1;

    function vK() {
      WK || (WK = !0, TK.RegisterExtension(EK, (FF => new gK(FF))))
    }
    vK();
    var Fs = IF(56401);
    const cs = "KHR_lights_punctual",
      Is = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Ks = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      ss = lF.o.Backward();
    class As {
      constructor(FF) {
        this.name = cs, this.enabled = !0, this.required = !1, this._exporter = FF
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
      async postExportNodeAsync(FF, cF, IF, KF, sF) {
        return await new Promise((AF => {
          if (!(IF instanceof rK.c)) return void AF(cF);
          const uF = IF.getTypeID() == rK.c.LIGHTTYPEID_POINTLIGHT ? "point" : IF.getTypeID() == rK.c.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : IF.getTypeID() == rK.c.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!uF || !(IF instanceof Fs.d)) return LF.e.Warn(`${FF}: Light ${IF.name} is not supported in ${cs}`), void AF(cF);
          if (IF.falloffType !== rK.c.FALLOFF_GLTF && LF.e.Warn(`${FF}: Light falloff for ${IF.name} does not match the ${cs} specification!`), !IF.position.goF(0, 0, 0)) {
            const FF = lF.l.vY[0].vy(IF.position);
            sF && nI(FF), cF.translation = FF.fuF()
          }
          if ("point" !== uF) {
            const FF = IF.direction.normalizeToRef(lF.l.vY[0]);
            sF && nI(FF);
            const KF = lF.h.FromUnitVectorsToRef(ss, FF, lF.l.Quaternion[0]);
            lF.h.IsIdentity(KF) || (cF.rotation = KF.fuF())
          }
          const iF = {
            type: uF,
            name: IF.name,
            color: IF.diffuse.fuF(),
            intensity: IF.intensity,
            range: IF.range
          };
          if (gI(iF, Is), "spot" === uF) {
            const FF = IF;
            iF.spot = {
              innerConeAngle: FF.innerAngle / 2,
              outerConeAngle: FF.angle / 2
            }, gI(iF.spot, Ks)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(iF);
          const bF = {
              light: this._lights.lights.length - 1
            },
            oF = IF.parent;
          if (oF && wI(IF, oF)) {
            const FF = KF.get(oF);
            if (FF) {
              const IF = this._exporter._nodes[FF];
              return NI(cF, IF), IF.extensions || (IF.extensions = {}), IF.extensions[cs] = bF, void AF(null)
            }
          }
          cF.extensions || (cF.extensions = {}), cF.extensions[cs] = bF, AF(cF)
        }))
      }
    }
    let us = !1;

    function is() {
      us || (us = !0, TK.RegisterExtension(cs, (FF => new As(FF))))
    }
    is();
    const bs = "KHR_interactivity";
    class os {
      constructor(FF) {
        this._exporter = FF, this.name = bs, this.enabled = !!FF.options.khrInteractivity, this.required = FF.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var FF, cF, IF;
        const KF = this._exporter.options.khrInteractivity;
        if (!KF) return;
        const sF = KF.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: FF => this._exporter._getNodeIndex(FF),
          getAnimationIndex: FF => this._exporter._getAnimationIndex(FF),
          getCameraIndex: FF => this._exporter._getCameraIndex(FF),
          getMaterialIndex: FF => this._exporter._getMaterialIndex(FF),
          getRootIndex: (FF, cF) => this._exporter._getRootIndex(FF, cF),
          setNodeExtension: (FF, cF, IF) => this._exporter._setNodeExtension(FF, cF, IF)
        });
        this._exporter._glTF.extensions[bs] = sF;
        for (const AF of KF.additionalExtensionsUsed)(FF = this._exporter._glTF).extensionsUsed || (FF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(AF) && this._exporter._glTF.extensionsUsed.push(AF);
        for (const AF of KF.additionalExtensionsRequired)(cF = this._exporter._glTF).extensionsUsed || (cF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(AF) && this._exporter._glTF.extensionsUsed.push(AF), (IF = this._exporter._glTF).extensionsRequired || (IF.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(AF) && this._exporter._glTF.extensionsRequired.push(AF)
      }
    }
    let rs = !1;

    function Gs() {
      rs || (rs = !0, TK.RegisterExtension(bs, (FF => new os(FF)), 200))
    }
    Gs();
    const ks = "EXT_lights_area",
      Qs = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      Ys = {
        aspect: 1
      },
      zs = lF.o.Backward();
    class Bs {
      constructor(FF) {
        this.name = ks, this.enabled = !0, this.required = !1, this._exporter = FF
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[ks] = this._lights
      }
      async postExportNodeAsync(FF, cF, IF, KF, sF) {
        return await new Promise((AF => {
          if (!(IF instanceof rK.c)) return void AF(cF);
          const uF = IF.getTypeID() == rK.c.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!uF) return LF.e.Warn(`${FF}: Light ${IF.name} is not supported in ${ks}`), void AF(cF);
          const iF = IF;
          if (iF.falloffType !== rK.c.FALLOFF_GLTF && LF.e.Warn(`${FF}: Light falloff for ${IF.name} does not match the ${ks} specification!`), !iF.position.goF(0, 0, 0)) {
            const FF = lF.l.vY[0].vy(iF.position);
            sF && nI(FF), cF.translation = FF.fuF()
          }
          const bF = lF.o.Forward();
          sF && nI(bF);
          const oF = lF.h.FromUnitVectorsToRef(zs, bF, lF.l.Quaternion[0]);
          lF.h.IsIdentity(oF) || (cF.rotation = oF.fuF());
          const rF = {
            type: uF,
            name: iF.name,
            color: iF.diffuse.fuF(),
            intensity: iF.intensity,
            size: iF.height,
            rect: {
              aspect: iF.width / iF.height
            }
          };
          gI(rF, Qs), rF.rect && gI(rF.rect, Ys), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(rF);
          const GF = {
              light: this._lights.lights.length - 1
            },
            kF = IF.parent;
          if (kF && wI(iF, kF)) {
            const FF = KF.get(kF);
            if (FF) {
              const IF = this._exporter._nodes[FF];
              return NI(cF, IF), IF.extensions || (IF.extensions = {}), IF.extensions[ks] = GF, void AF(null)
            }
          }
          cF.extensions || (cF.extensions = {}), cF.extensions[ks] = GF, AF(cF)
        }))
      }
    }
    let Ss = !1;

    function Vs() {
      Ss || (Ss = !0, TK.RegisterExtension(ks, (FF => new Bs(FF))))
    }
    Vs();
    const ts = "KHR_materials_anisotropy";
    class Rs {
      constructor(FF) {
        this.name = ts, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof pc) {
          if (IF.anisotropy.isEnabled && !IF.anisotropy.legacy) return IF.anisotropy.texture && KF.push(IF.anisotropy.texture), KF
        } else if (IF instanceof Wc && IF.specularRoughnessAnisotropy > 0) {
          const FF = function(FF) {
            const cF = FF.specularRoughnessAnisotropyTexture,
              IF = FF.geometryTangentTexture;
            return `${cF&&cF.getInternalTexture()?cF.getInternalTexture().uniqueId:"NoStrength"}_${IF&&IF.getInternalTexture()?IF.getInternalTexture().uniqueId:"NoTangent"}`
          }(IF);
          if (this._anisoTexturesMap[FF]) KF.push(this._anisoTexturesMap[FF]);
          else {
            const cF = await async function(FF) {
              const cF = FF.vN(),
                IF = FF.specularRoughnessAnisotropyTexture,
                KF = FF.geometryTangentTexture;
              return IF || KF ? await uI("AnisotropyTexture", oI(KF ? iI(KF, 0) : bI(1), KF ? iI(KF, 1) : bI(0), IF ? iI(IF, 0) : bI(1)), cF) : null
            }(IF);
            cF && (KF.push(cF), this._anisoTexturesMap[FF] = cF)
          }
          return KF
        }
        return []
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          var KF;
          if (IF instanceof pc) {
            if (!IF.anisotropy.isEnabled || IF.anisotropy.legacy) return void FF(cF);
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            const KF = this._exporter._materialExporter.getTextureInfo(IF.anisotropy.texture),
              sF = {
                anisotropyStrength: IF.anisotropy.intensity,
                anisotropyRotation: IF.anisotropy.angle,
                anisotropyTexture: KF ?? void 0
              };
            null !== sF.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[ts] = sF
          } else if (IF instanceof Wc && IF.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            let sF = IF.specularRoughnessTexture;
            IF._useRoughnessFromMetallicTextureGreen && (sF = IF.baseMetalnessTexture);
            const AF = this._anisoTexturesMap[IF.id];
            if (!sF && !AF) {
              let KF = IF.specularRoughness,
                sF = IF.specularRoughnessAnisotropy;
              if (!IF._useGltfStyleAnisotropy) {
                const FF = function(FF, cF) {
                  const IF = FF * FF,
                    KF = IF * Math.sqrt(2 / (1 + (1 - cF) * (1 - cF))),
                    sF = (1 - cF) * KF;
                  return {
                    newBaseRoughness: Math.sqrt(sF),
                    newAnisotropyStrength: Math.min(Math.sqrt((KF - IF) / Math.max(1 - IF, 1e-4)), 1)
                  }
                }(IF.specularRoughness, IF.specularRoughnessAnisotropy);
                KF = FF.newBaseRoughness, sF = FF.newAnisotropyStrength
              }
              cF.pbrMetallicRoughness && (cF.pbrMetallicRoughness.roughnessFactor = KF);
              const AF = {
                anisotropyStrength: sF,
                anisotropyRotation: IF.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return cF.extensions[ts] = AF, FF(cF)
            }
            const uF = AF ? this._exporter._materialExporter.getTextureInfo(AF) : null,
              iF = {
                anisotropyStrength: IF.specularRoughnessAnisotropy,
                anisotropyRotation: IF.geometryTangentAngle,
                anisotropyTexture: uF || void 0,
                extensions: {}
              };
            IF._useGltfStyleAnisotropy || (cF.extensions.KHR_materials_openpbr = {}, (KF = this._exporter._glTF).extensionsUsed || (KF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[ts] = iF
          }
          FF(cF)
        }))
      }
    }
    let ps = !1;

    function fs() {
      ps || (ps = !0, TK.RegisterExtension(ts, (FF => new Rs(FF))))
    }
    fs();
    const Ms = "KHR_materials_clearcoat";

    function es(FF, cF) {
      const IF = new xF.e(cF.name, cF.vN());
      return IF._texture = FF, IF.coordinatesIndex = cF.coordinatesIndex, cF instanceof xF.e && (IF.uOffset = cF.uOffset, IF.vOffset = cF.vOffset, IF.uScale = cF.uScale, IF.vScale = cF.vScale, IF.wAng = cF.wAng), IF.wrapU = cF.wrapU, IF.wrapV = cF.wrapV, IF
    }
    class Ds {
      constructor(FF) {
        this.name = Ms, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = FF
      }
      dispose() {
        for (const FF of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[FF].dispose()
        }
        this._mergedTexturesMap = {};
        for (const FF of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[FF].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof pc) {
          if (IF.clearCoat.isEnabled) return IF.clearCoat.texture && KF.push(IF.clearCoat.texture), !IF.clearCoat.useRoughnessFromMainTexture && IF.clearCoat.textureRoughness && KF.push(IF.clearCoat.textureRoughness), IF.clearCoat.bumpTexture && KF.push(IF.clearCoat.bumpTexture), KF
        } else if (IF instanceof Wc && IF.coatWeight > 0) {
          let FF = !1;
          if (IF.coatWeightTexture ? IF.coatRoughnessTexture ? IF._useCoatRoughnessFromGreenChannel && IF.coatWeightTexture.getInternalTexture() === IF.coatRoughnessTexture.getInternalTexture() ? (KF.push(IF.coatWeightTexture), KF.push(IF.coatRoughnessTexture)) : FF = !0 : KF.push(IF.coatWeightTexture) : IF.coatRoughnessTexture && (IF._useCoatRoughnessFromGreenChannel ? KF.push(IF.coatRoughnessTexture) : FF = !0), FF) {
            const FF = function(FF) {
              const cF = FF.coatWeightTexture,
                IF = cF && cF.getInternalTexture() ? cF.getInternalTexture().uniqueId : "NoCoat",
                KF = FF.coatRoughnessTexture;
              return `${IF}_${KF&&KF.getInternalTexture()?KF.getInternalTexture().uniqueId:"NoRoughness"}`
            }(IF);
            if (!this._cachedInternalTexturesMap[FF]) {
              const cF = await async function(FF) {
                const cF = FF.vN(),
                  IF = FF.coatWeightTexture,
                  KF = FF.coatRoughnessTexture;
                return IF || KF ? (await uI("CoatTexture", oI(IF ? iI(IF, 0) : bI(1), KF ? iI(KF, FF._useCoatRoughnessFromGreenChannel ? 1 : 0) : bI(1)), cF)).getInternalTexture() : null
              }(IF);
              cF && (this._cachedInternalTexturesMap[FF] = cF)
            }
            this._cachedInternalTexturesMap[FF] && (IF.coatWeightTexture && (this._mergedTexturesMap[IF.coatWeightTexture.uniqueId] = es(this._cachedInternalTexturesMap[FF], IF.coatWeightTexture), KF.push(this._mergedTexturesMap[IF.coatWeightTexture.uniqueId])), IF.coatRoughnessTexture && (this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId] = es(this._cachedInternalTexturesMap[FF], IF.coatRoughnessTexture), KF.push(this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId])))
          }
          return IF.geometryCoatNormalTexture && KF.push(IF.geometryCoatNormalTexture), KF
        }
        return []
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          if (IF instanceof pc) {
            if (!IF.clearCoat.isEnabled) return void FF(cF);
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            const KF = this._exporter._materialExporter.getTextureInfo(IF.clearCoat.texture);
            let sF;
            sF = IF.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(IF.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(IF.clearCoat.textureRoughness), IF.clearCoat.isTintEnabled && Mc.l.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${IF.name}`), IF.clearCoat.remapF0OnInterfaceChange && Mc.l.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${IF.name}`);
            const AF = this._exporter._materialExporter.getTextureInfo(IF.clearCoat.bumpTexture),
              uF = {
                clearcoatFactor: IF.clearCoat.intensity,
                clearcoatTexture: KF ?? void 0,
                clearcoatRoughnessFactor: IF.clearCoat.roughness,
                clearcoatRoughnessTexture: sF ?? void 0,
                clearcoatNormalTexture: AF ?? void 0
              };
            null === uF.clearcoatTexture && null === uF.clearcoatRoughnessTexture && null === uF.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[Ms] = uF
          } else if (IF instanceof Wc) {
            if (0 == IF.coatWeight) return void FF(cF);
            let KF, sF, AF, uF;
            this._wasUsed = !0, cF.extensions = cF.extensions || {}, IF.coatWeightTexture && (KF = this._mergedTexturesMap[IF.coatWeightTexture.uniqueId], sF = this._exporter._materialExporter.getTextureInfo(KF)), IF.coatRoughnessTexture && (AF = this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId], uF = this._exporter._materialExporter.getTextureInfo(AF)), IF.coatColorTexture && Mc.l.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${IF.name}`);
            const iF = this._exporter._materialExporter.getTextureInfo(IF.geometryCoatNormalTexture),
              bF = {
                clearcoatFactor: IF.coatWeight,
                clearcoatTexture: sF ?? void 0,
                clearcoatRoughnessFactor: IF.coatRoughness,
                clearcoatRoughnessTexture: uF ?? void 0,
                clearcoatNormalTexture: iF ?? void 0
              };
            null === bF.clearcoatTexture && null === bF.clearcoatRoughnessTexture && null === bF.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[Ms] = bF
          }
          FF(cF)
        }))
      }
    }
    let Ls = !1;

    function Cs() {
      Ls || (Ls = !0, TK.RegisterExtension(Ms, (FF => new Ds(FF))))
    }
    Cs();
    const xs = "KHR_materials_coat";

    function as(FF) {
      const cF = FF.coatRoughnessAnisotropyTexture,
        IF = FF.geometryCoatTangentTexture;
      return `${cF&&cF.getInternalTexture()?cF.getInternalTexture().uniqueId:"NoStrength"}_${IF&&IF.getInternalTexture()?IF.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function qs(FF, cF) {
      const IF = new xF.e(cF.name, cF.vN());
      return IF._texture = FF, IF.coordinatesIndex = cF.coordinatesIndex, cF instanceof xF.e && (IF.uOffset = cF.uOffset, IF.vOffset = cF.vOffset, IF.uScale = cF.uScale, IF.vScale = cF.vScale, IF.wAng = cF.wAng), IF.wrapU = cF.wrapU, IF.wrapV = cF.wrapV, IF
    }
    class Ps {
      constructor(FF) {
        this.name = xs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = FF
      }
      dispose() {
        for (const FF of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[FF].dispose()
        }
        this._mergedTexturesMap = {};
        for (const FF of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[FF].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof pc) {
          if (IF.clearCoat.isEnabled) return IF.clearCoat.texture && KF.push(IF.clearCoat.texture), !IF.clearCoat.useRoughnessFromMainTexture && IF.clearCoat.textureRoughness && KF.push(IF.clearCoat.textureRoughness), IF.clearCoat.bumpTexture && KF.push(IF.clearCoat.bumpTexture), IF.clearCoat.tintTexture && KF.push(IF.clearCoat.tintTexture), KF
        } else if (IF instanceof Wc && IF.coatWeight > 0) {
          let FF = !1;
          if (IF.coatWeightTexture ? IF.coatRoughnessTexture ? IF._useCoatRoughnessFromGreenChannel && IF.coatWeightTexture.getInternalTexture() === IF.coatRoughnessTexture.getInternalTexture() ? (KF.push(IF.coatWeightTexture), KF.push(IF.coatRoughnessTexture)) : FF = !0 : KF.push(IF.coatWeightTexture) : IF.coatRoughnessTexture && (IF._useCoatRoughnessFromGreenChannel ? KF.push(IF.coatRoughnessTexture) : FF = !0), FF) {
            const FF = function(FF) {
              const cF = FF.coatWeightTexture,
                IF = cF && cF.getInternalTexture() ? cF.getInternalTexture().uniqueId : "NoCoat",
                KF = FF.coatRoughnessTexture;
              return `${IF}_${KF&&KF.getInternalTexture()?KF.getInternalTexture().uniqueId:"NoRoughness"}`
            }(IF);
            if (!this._cachedInternalTexturesMap[FF]) {
              const cF = await async function(FF) {
                const cF = FF.vN(),
                  IF = FF.coatWeightTexture,
                  KF = FF.coatRoughnessTexture;
                return IF || KF ? (await uI("CoatTexture", oI(IF ? iI(IF, 0) : bI(1), KF ? iI(KF, FF._useCoatRoughnessFromGreenChannel ? 1 : 0) : bI(1)), cF)).getInternalTexture() : null
              }(IF);
              cF && (this._cachedInternalTexturesMap[FF] = cF)
            }
            this._cachedInternalTexturesMap[FF] && (IF.coatWeightTexture && (this._mergedTexturesMap[IF.coatWeightTexture.uniqueId] = qs(this._cachedInternalTexturesMap[FF], IF.coatWeightTexture), KF.push(this._mergedTexturesMap[IF.coatWeightTexture.uniqueId])), IF.coatRoughnessTexture && (this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId] = qs(this._cachedInternalTexturesMap[FF], IF.coatRoughnessTexture), KF.push(this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId])))
          }
          if (IF.geometryCoatNormalTexture && KF.push(IF.geometryCoatNormalTexture), IF.coatColorTexture && KF.push(IF.coatColorTexture), IF.coatRoughnessAnisotropy > 0) {
            const FF = as(IF);
            if (this._mergedTexturesMap[FF]) KF.push(this._mergedTexturesMap[FF]);
            else {
              const cF = await async function(FF) {
                const cF = FF.vN(),
                  IF = FF.coatRoughnessAnisotropyTexture,
                  KF = FF.geometryCoatTangentTexture;
                return IF || KF ? await uI("AnisotropyTexture", oI(KF ? iI(KF, 0) : bI(1), KF ? iI(KF, 1) : bI(0), IF ? iI(IF, 0) : bI(1)), cF) : null
              }(IF);
              cF && (KF.push(cF), this._mergedTexturesMap[FF] = cF)
            }
            return KF
          }
          return KF
        }
        return []
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          var KF;
          if (IF instanceof pc) {
            if (!IF.clearCoat.isEnabled) return void FF(cF);
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            const KF = this._exporter._materialExporter.getTextureInfo(IF.clearCoat.texture);
            let sF, AF;
            sF = IF.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(IF.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(IF.clearCoat.textureRoughness), IF.clearCoat.isTintEnabled && (AF = this._exporter._materialExporter.getTextureInfo(IF.clearCoat.tintTexture));
            const uF = this._exporter._materialExporter.getTextureInfo(IF.clearCoat.bumpTexture),
              iF = IF.clearCoat.indexOfRefraction,
              bF = {
                coatFactor: IF.clearCoat.intensity,
                coatTexture: KF ?? void 0,
                coatRoughnessFactor: IF.clearCoat.roughness,
                coatRoughnessTexture: sF ?? void 0,
                coatNormalTexture: uF ?? void 0,
                coatColorFactor: IF.clearCoat.tintColor.fuF(),
                coatColorTexture: AF ?? void 0,
                coatIor: 1.5 !== iF ? iF : void 0
              };
            null === bF.coatTexture && null === bF.coatRoughnessTexture && null === bF.coatRoughnessTexture && null === bF.coatColorTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[xs] = bF
          } else if (IF instanceof Wc) {
            if (0 == IF.coatWeight) return void FF(cF);
            let sF, AF, uF, iF;
            this._wasUsed = !0, cF.extensions = cF.extensions || {}, IF.coatWeightTexture && (sF = this._mergedTexturesMap[IF.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[IF.coatWeightTexture.uniqueId] : IF.coatWeightTexture, AF = this._exporter._materialExporter.getTextureInfo(sF)), IF.coatRoughnessTexture && (uF = this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[IF.coatRoughnessTexture.uniqueId] : IF.coatRoughnessTexture, iF = this._exporter._materialExporter.getTextureInfo(uF));
            const bF = this._exporter._materialExporter.getTextureInfo(IF.geometryCoatNormalTexture),
              oF = this._exporter._materialExporter.getTextureInfo(IF.coatColorTexture),
              rF = IF.coatIor,
              GF = IF.coatDarkening,
              kF = IF.coatRoughnessTexture,
              QF = as(IF),
              YF = this._mergedTexturesMap[QF];
            let zF, BF = 0,
              JF = 0;
            if (IF.coatRoughnessAnisotropy > 0) {
              if (kF || YF) {
                const FF = YF ? this._exporter._materialExporter.getTextureInfo(YF) : null;
                BF = IF.coatRoughnessAnisotropy, JF = IF.geometryCoatTangentAngle, zF = FF || void 0
              } else {
                let FF = IF.coatRoughness,
                  KF = IF.coatRoughnessAnisotropy;
                if (!IF._useGltfStyleAnisotropy) {
                  const cF = function(FF, cF) {
                    const IF = FF * FF,
                      KF = IF * Math.sqrt(2 / (1 + (1 - cF) * (1 - cF))),
                      sF = (1 - cF) * KF;
                    return {
                      newBaseRoughness: Math.sqrt(sF),
                      newAnisotropyStrength: Math.min(Math.sqrt((KF - IF) / Math.max(1 - IF, 1e-4)), 1)
                    }
                  }(IF.coatRoughness, IF.coatRoughnessAnisotropy);
                  FF = cF.newBaseRoughness, KF = cF.newAnisotropyStrength
                }
                cF.pbrMetallicRoughness && (cF.pbrMetallicRoughness.roughnessFactor = FF), BF = KF, JF = IF.geometryCoatTangentAngle + .5 * Math.PI, zF = void 0
              }
              IF._useGltfStyleAnisotropy || (cF.extensions.KHR_materials_openpbr = {}, (KF = this._exporter._glTF).extensionsUsed || (KF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const SF = {
              coatFactor: IF.coatWeight,
              coatTexture: AF ?? void 0,
              coatRoughnessFactor: IF.coatRoughness,
              coatRoughnessTexture: iF ?? void 0,
              coatNormalTexture: bF ?? void 0,
              coatColorFactor: IF.coatColor.fuF(),
              coatColorTexture: oF ?? void 0,
              coatIor: 1.5 !== rF ? rF : void 0,
              coatDarkeningFactor: 1 !== GF ? GF : void 0,
              coatAnisotropyRotation: JF,
              coatAnisotropyStrength: BF,
              coatAnisotropyTexture: zF
            };
            null === SF.coatTexture && null === SF.coatRoughnessTexture && null === SF.coatRoughnessTexture && null === SF.coatAnisotropyTexture && null === SF.coatColorTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[xs] = SF
          }
          FF(cF)
        }))
      }
    }
    let Ts = !1;

    function ds() {
      Ts || (Ts = !0, TK.RegisterExtension(xs, (FF => new Ps(FF))))
    }
    ds();
    let Xs = (() => {
      var FF, cF, IF, KF, sF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, LF, CF, xF, aF, qF, PF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, jF, NF, wF, EF, gF, WF, vF, Fc, cc, Ic, Kc, sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc, Bc, Jc, Sc, Vc;
      let tc, Rc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI, VI, tI, RI, pI, fI, MI, eI, DI, LI, CI, xI, aI, qI, PI, TI, dI, XI, yI, lI, HI = pc,
        OI = [],
        UI = [],
        hI = [],
        mI = [],
        nI = [],
        ZI = [],
        jI = [],
        NI = [],
        wI = [],
        EI = [],
        gI = [],
        WI = [],
        vI = [],
        FK = [],
        cK = [],
        IK = [],
        KK = [],
        sK = [],
        AK = [],
        uK = [],
        iK = [],
        bK = [],
        oK = [],
        rK = [],
        GK = [],
        kK = [],
        QK = [],
        YK = [],
        zK = [],
        BK = [],
        JK = [],
        SK = [],
        VK = [],
        tK = [],
        RK = [],
        pK = [],
        fK = [],
        MK = [],
        eK = [],
        DK = [],
        LK = [],
        CK = [],
        xK = [],
        aK = [],
        qK = [],
        PK = [],
        TK = [],
        dK = [],
        XK = [],
        yK = [],
        lK = [],
        HK = [],
        OK = [],
        UK = [],
        hK = [],
        mK = [],
        nK = [],
        ZK = [],
        jK = [],
        NK = [],
        wK = [],
        EK = [],
        gK = [],
        WK = [],
        vK = [],
        Fs = [],
        cs = [],
        Is = [],
        Ks = [],
        ss = [],
        As = [],
        us = [],
        is = [],
        bs = [],
        os = [],
        rs = [],
        Gs = [],
        ks = [],
        Qs = [],
        Ys = [],
        zs = [],
        Bs = [],
        Ss = [],
        Vs = [],
        ts = [],
        Rs = [],
        ps = [],
        fs = [],
        Ms = [],
        es = [],
        Ds = [],
        Ls = [],
        Cs = [],
        xs = [],
        as = [],
        qs = [],
        Ps = [],
        Ts = [],
        ds = [],
        Xs = [],
        ys = [],
        ls = [],
        Hs = [],
        Os = [],
        Us = [],
        hs = [],
        ms = [],
        ns = [],
        Zs = [],
        Ns = [],
        ws = [],
        Es = [],
        gs = [],
        Ws = [],
        vs = [],
        FA = [],
        cA = [],
        IA = [],
        KA = [],
        sA = [],
        AA = [],
        uA = [],
        iA = [],
        bA = [],
        oA = [],
        rA = [],
        GA = [],
        kA = [],
        QA = [],
        YA = [],
        zA = [],
        BA = [],
        JA = [];
      return FF = class extends HI {
        get directIntensity() {
          return (0, eF.b)(this, cF, "f")
        }
        set directIntensity(FF) {
          (0, eF.e)(this, cF, FF, "f")
        }
        get emissiveIntensity() {
          return (0, eF.b)(this, IF, "f")
        }
        set emissiveIntensity(FF) {
          (0, eF.e)(this, IF, FF, "f")
        }
        get environmentIntensity() {
          return (0, eF.b)(this, KF, "f")
        }
        set environmentIntensity(FF) {
          (0, eF.e)(this, KF, FF, "f")
        }
        get specularIntensity() {
          return (0, eF.b)(this, sF, "f")
        }
        set specularIntensity(FF) {
          (0, eF.e)(this, sF, FF, "f")
        }
        get disableBumpMap() {
          return (0, eF.b)(this, uF, "f")
        }
        set disableBumpMap(FF) {
          (0, eF.e)(this, uF, FF, "f")
        }
        get albedoTexture() {
          return (0, eF.b)(this, iF, "f")
        }
        set albedoTexture(FF) {
          (0, eF.e)(this, iF, FF, "f")
        }
        get baseWeightTexture() {
          return (0, eF.b)(this, bF, "f")
        }
        set baseWeightTexture(FF) {
          (0, eF.e)(this, bF, FF, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, eF.b)(this, oF, "f")
        }
        set baseDiffuseRoughnessTexture(FF) {
          (0, eF.e)(this, oF, FF, "f")
        }
        get ambientTexture() {
          return (0, eF.b)(this, rF, "f")
        }
        set ambientTexture(FF) {
          (0, eF.e)(this, rF, FF, "f")
        }
        get ambientTextureStrength() {
          return (0, eF.b)(this, GF, "f")
        }
        set ambientTextureStrength(FF) {
          (0, eF.e)(this, GF, FF, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, eF.b)(this, kF, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(FF) {
          (0, eF.e)(this, kF, FF, "f")
        }
        get opacityTexture() {
          return (0, eF.b)(this, QF, "f")
        }
        set opacityTexture(FF) {
          (0, eF.e)(this, QF, FF, "f")
        }
        get reflectionTexture() {
          return (0, eF.b)(this, YF, "f")
        }
        set reflectionTexture(FF) {
          (0, eF.e)(this, YF, FF, "f")
        }
        get emissiveTexture() {
          return (0, eF.b)(this, zF, "f")
        }
        set emissiveTexture(FF) {
          (0, eF.e)(this, zF, FF, "f")
        }
        get reflectivityTexture() {
          return (0, eF.b)(this, BF, "f")
        }
        set reflectivityTexture(FF) {
          (0, eF.e)(this, BF, FF, "f")
        }
        get metallicTexture() {
          return (0, eF.b)(this, JF, "f")
        }
        set metallicTexture(FF) {
          (0, eF.e)(this, JF, FF, "f")
        }
        get metallic() {
          return (0, eF.b)(this, SF, "f")
        }
        set metallic(FF) {
          (0, eF.e)(this, SF, FF, "f")
        }
        get roughness() {
          return (0, eF.b)(this, VF, "f")
        }
        set roughness(FF) {
          (0, eF.e)(this, VF, FF, "f")
        }
        get metallicF0Factor() {
          return (0, eF.b)(this, tF, "f")
        }
        set metallicF0Factor(FF) {
          (0, eF.e)(this, tF, FF, "f")
        }
        get metallicReflectanceColor() {
          return (0, eF.b)(this, RF, "f")
        }
        set metallicReflectanceColor(FF) {
          (0, eF.e)(this, RF, FF, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, eF.b)(this, pF, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(FF) {
          (0, eF.e)(this, pF, FF, "f")
        }
        get metallicReflectanceTexture() {
          return (0, eF.b)(this, fF, "f")
        }
        set metallicReflectanceTexture(FF) {
          (0, eF.e)(this, fF, FF, "f")
        }
        get reflectanceTexture() {
          return (0, eF.b)(this, MF, "f")
        }
        set reflectanceTexture(FF) {
          (0, eF.e)(this, MF, FF, "f")
        }
        get microSurfaceTexture() {
          return (0, eF.b)(this, LF, "f")
        }
        set microSurfaceTexture(FF) {
          (0, eF.e)(this, LF, FF, "f")
        }
        get bumpTexture() {
          return (0, eF.b)(this, CF, "f")
        }
        set bumpTexture(FF) {
          (0, eF.e)(this, CF, FF, "f")
        }
        get lightmapTexture() {
          return (0, eF.b)(this, xF, "f")
        }
        set lightmapTexture(FF) {
          (0, eF.e)(this, xF, FF, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(FF) {
          this.subSurface.refractionTexture = FF, FF ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, eF.b)(this, aF, "f")
        }
        set ambientColor(FF) {
          (0, eF.e)(this, aF, FF, "f")
        }
        get albedoColor() {
          return (0, eF.b)(this, qF, "f")
        }
        set albedoColor(FF) {
          (0, eF.e)(this, qF, FF, "f")
        }
        get baseWeight() {
          return (0, eF.b)(this, PF, "f")
        }
        set baseWeight(FF) {
          (0, eF.e)(this, PF, FF, "f")
        }
        get baseDiffuseRoughness() {
          return (0, eF.b)(this, dF, "f")
        }
        set baseDiffuseRoughness(FF) {
          (0, eF.e)(this, dF, FF, "f")
        }
        get reflectivityColor() {
          return (0, eF.b)(this, XF, "f")
        }
        set reflectivityColor(FF) {
          (0, eF.e)(this, XF, FF, "f")
        }
        get reflectionColor() {
          return (0, eF.b)(this, yF, "f")
        }
        set reflectionColor(FF) {
          (0, eF.e)(this, yF, FF, "f")
        }
        get emissiveColor() {
          return (0, eF.b)(this, lF, "f")
        }
        set emissiveColor(FF) {
          (0, eF.e)(this, lF, FF, "f")
        }
        get microSurface() {
          return (0, eF.b)(this, HF, "f")
        }
        set microSurface(FF) {
          (0, eF.e)(this, HF, FF, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(FF) {
          this.subSurface.indexOfRefraction = FF
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(FF) {
          this.subSurface.invertRefractionY = FF
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(FF) {
          this.subSurface.linkRefractionWithTransparency = FF, FF && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, eF.b)(this, OF, "f")
        }
        set useLightmapAsShadowmap(FF) {
          (0, eF.e)(this, OF, FF, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, eF.b)(this, UF, "f")
        }
        set useAlphaFromAlbedoTexture(FF) {
          (0, eF.e)(this, UF, FF, "f")
        }
        get forceAlphaTest() {
          return (0, eF.b)(this, hF, "f")
        }
        set forceAlphaTest(FF) {
          (0, eF.e)(this, hF, FF, "f")
        }
        get alphaCutOff() {
          return (0, eF.b)(this, mF, "f")
        }
        set alphaCutOff(FF) {
          (0, eF.e)(this, mF, FF, "f")
        }
        get useSpecularOverAlpha() {
          return (0, eF.b)(this, nF, "f")
        }
        set useSpecularOverAlpha(FF) {
          (0, eF.e)(this, nF, FF, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, eF.b)(this, jF, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(FF) {
          (0, eF.e)(this, jF, FF, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, eF.b)(this, NF, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(FF) {
          (0, eF.e)(this, NF, FF, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, eF.b)(this, wF, "f")
        }
        set useRoughnessFromMetallicTextureGreen(FF) {
          (0, eF.e)(this, wF, FF, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, eF.b)(this, EF, "f")
        }
        set useMetallnessFromMetallicTextureBlue(FF) {
          (0, eF.e)(this, EF, FF, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, eF.b)(this, gF, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(FF) {
          (0, eF.e)(this, gF, FF, "f")
        }
        get useAmbientInGrayScale() {
          return (0, eF.b)(this, WF, "f")
        }
        set useAmbientInGrayScale(FF) {
          (0, eF.e)(this, WF, FF, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, eF.b)(this, vF, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(FF) {
          (0, eF.e)(this, vF, FF, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === pc.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(FF) {
          FF !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? pc.LIGHTFALLOFF_PHYSICAL : pc.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === pc.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(FF) {
          FF !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? pc.LIGHTFALLOFF_GLTF : pc.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, eF.b)(this, Fc, "f")
        }
        set useRadianceOverAlpha(FF) {
          (0, eF.e)(this, Fc, FF, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, eF.b)(this, cc, "f")
        }
        set useObjectSpaceNormalMap(FF) {
          (0, eF.e)(this, cc, FF, "f")
        }
        get useParallax() {
          return (0, eF.b)(this, Ic, "f")
        }
        set useParallax(FF) {
          (0, eF.e)(this, Ic, FF, "f")
        }
        get useParallaxOcclusion() {
          return (0, eF.b)(this, Kc, "f")
        }
        set useParallaxOcclusion(FF) {
          (0, eF.e)(this, Kc, FF, "f")
        }
        get parallaxScaleBias() {
          return (0, eF.b)(this, sc, "f")
        }
        set parallaxScaleBias(FF) {
          (0, eF.e)(this, sc, FF, "f")
        }
        get disableLighting() {
          return (0, eF.b)(this, Ac, "f")
        }
        set disableLighting(FF) {
          (0, eF.e)(this, Ac, FF, "f")
        }
        get forceIrradianceInFragment() {
          return (0, eF.b)(this, uc, "f")
        }
        set forceIrradianceInFragment(FF) {
          (0, eF.e)(this, uc, FF, "f")
        }
        get maxSimultaneousLights() {
          return (0, eF.b)(this, ic, "f")
        }
        set maxSimultaneousLights(FF) {
          (0, eF.e)(this, ic, FF, "f")
        }
        get invertNormalMapX() {
          return (0, eF.b)(this, bc, "f")
        }
        set invertNormalMapX(FF) {
          (0, eF.e)(this, bc, FF, "f")
        }
        get invertNormalMapY() {
          return (0, eF.b)(this, oc, "f")
        }
        set invertNormalMapY(FF) {
          (0, eF.e)(this, oc, FF, "f")
        }
        get twoSidedLighting() {
          return (0, eF.b)(this, rc, "f")
        }
        set twoSidedLighting(FF) {
          (0, eF.e)(this, rc, FF, "f")
        }
        get useAlphaFresnel() {
          return (0, eF.b)(this, Gc, "f")
        }
        set useAlphaFresnel(FF) {
          (0, eF.e)(this, Gc, FF, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, eF.b)(this, kc, "f")
        }
        set useLinearAlphaFresnel(FF) {
          (0, eF.e)(this, kc, FF, "f")
        }
        get environmentBRDFTexture() {
          return (0, eF.b)(this, Qc, "f")
        }
        set environmentBRDFTexture(FF) {
          (0, eF.e)(this, Qc, FF, "f")
        }
        get forceNormalForward() {
          return (0, eF.b)(this, Yc, "f")
        }
        set forceNormalForward(FF) {
          (0, eF.e)(this, Yc, FF, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, eF.b)(this, zc, "f")
        }
        set enableSpecularAntiAliasing(FF) {
          (0, eF.e)(this, zc, FF, "f")
        }
        get useHorizonOcclusion() {
          return (0, eF.b)(this, Bc, "f")
        }
        set useHorizonOcclusion(FF) {
          (0, eF.e)(this, Bc, FF, "f")
        }
        get useRadianceOcclusion() {
          return (0, eF.b)(this, Jc, "f")
        }
        set useRadianceOcclusion(FF) {
          (0, eF.e)(this, Jc, FF, "f")
        }
        get unlit() {
          return (0, eF.b)(this, Sc, "f")
        }
        set unlit(FF) {
          (0, eF.e)(this, Sc, FF, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, eF.b)(this, Vc, "f")
        }
        set applyDecalMapAfterDetailMap(FF) {
          (0, eF.e)(this, Vc, FF, "f")
        }
        constructor(AF, DF) {
          super(AF, DF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), cF.set(this, ((0, eF.h)(this, OI), (0, eF.h)(this, UI, 1))), IF.set(this, ((0, eF.h)(this, hI), (0, eF.h)(this, mI, 1))), KF.set(this, ((0, eF.h)(this, nI), (0, eF.h)(this, ZI, 1))), sF.set(this, ((0, eF.h)(this, jI), (0, eF.h)(this, NI, 1))), uF.set(this, ((0, eF.h)(this, wI), (0, eF.h)(this, EI, !1))), iF.set(this, ((0, eF.h)(this, gI), (0, eF.h)(this, WI, void 0))), bF.set(this, ((0, eF.h)(this, vI), (0, eF.h)(this, FK, void 0))), oF.set(this, ((0, eF.h)(this, cK), (0, eF.h)(this, IK, void 0))), rF.set(this, ((0, eF.h)(this, KK), (0, eF.h)(this, sK, void 0))), GF.set(this, ((0, eF.h)(this, AK), (0, eF.h)(this, uK, 1))), kF.set(this, ((0, eF.h)(this, iK), (0, eF.h)(this, bK, FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), QF.set(this, ((0, eF.h)(this, oK), (0, eF.h)(this, rK, void 0))), YF.set(this, ((0, eF.h)(this, GK), (0, eF.h)(this, kK, void 0))), zF.set(this, ((0, eF.h)(this, QK), (0, eF.h)(this, YK, void 0))), BF.set(this, ((0, eF.h)(this, zK), (0, eF.h)(this, BK, void 0))), JF.set(this, ((0, eF.h)(this, JK), (0, eF.h)(this, SK, void 0))), SF.set(this, ((0, eF.h)(this, VK), (0, eF.h)(this, tK, void 0))), VF.set(this, ((0, eF.h)(this, RK), (0, eF.h)(this, pK, void 0))), tF.set(this, ((0, eF.h)(this, fK), (0, eF.h)(this, MK, 1))), RF.set(this, ((0, eF.h)(this, eK), (0, eF.h)(this, DK, ZF.d.White()))), pF.set(this, ((0, eF.h)(this, LK), (0, eF.h)(this, CK, !1))), fF.set(this, ((0, eF.h)(this, xK), (0, eF.h)(this, aK, void 0))), MF.set(this, ((0, eF.h)(this, qK), (0, eF.h)(this, PK, void 0))), LF.set(this, ((0, eF.h)(this, TK), (0, eF.h)(this, dK, void 0))), CF.set(this, ((0, eF.h)(this, XK), (0, eF.h)(this, yK, void 0))), xF.set(this, ((0, eF.h)(this, lK), (0, eF.h)(this, HK, void 0))), aF.set(this, ((0, eF.h)(this, OK), (0, eF.h)(this, UK, new ZF.d(0, 0, 0)))), qF.set(this, ((0, eF.h)(this, hK), (0, eF.h)(this, mK, new ZF.d(1, 1, 1)))), PF.set(this, ((0, eF.h)(this, nK), (0, eF.h)(this, ZK, 1))), dF.set(this, ((0, eF.h)(this, jK), (0, eF.h)(this, NK, void 0))), XF.set(this, ((0, eF.h)(this, wK), (0, eF.h)(this, EK, new ZF.d(1, 1, 1)))), yF.set(this, ((0, eF.h)(this, gK), (0, eF.h)(this, WK, new ZF.d(1, 1, 1)))), lF.set(this, ((0, eF.h)(this, vK), (0, eF.h)(this, Fs, new ZF.d(0, 0, 0)))), HF.set(this, ((0, eF.h)(this, cs), (0, eF.h)(this, Is, 1))), OF.set(this, ((0, eF.h)(this, Ks), (0, eF.h)(this, ss, !1))), UF.set(this, ((0, eF.h)(this, As), (0, eF.h)(this, us, !1))), hF.set(this, ((0, eF.h)(this, is), (0, eF.h)(this, bs, !1))), mF.set(this, ((0, eF.h)(this, os), (0, eF.h)(this, rs, .4))), nF.set(this, ((0, eF.h)(this, Gs), (0, eF.h)(this, ks, !0))), jF.set(this, ((0, eF.h)(this, Qs), (0, eF.h)(this, Ys, !1))), NF.set(this, ((0, eF.h)(this, zs), (0, eF.h)(this, Bs, !0))), wF.set(this, ((0, eF.h)(this, Ss), (0, eF.h)(this, Vs, !1))), EF.set(this, ((0, eF.h)(this, ts), (0, eF.h)(this, Rs, !1))), gF.set(this, ((0, eF.h)(this, ps), (0, eF.h)(this, fs, !1))), WF.set(this, ((0, eF.h)(this, Ms), (0, eF.h)(this, es, !1))), vF.set(this, ((0, eF.h)(this, Ds), (0, eF.h)(this, Ls, !1))), Fc.set(this, ((0, eF.h)(this, Cs), (0, eF.h)(this, xs, !0))), cc.set(this, ((0, eF.h)(this, as), (0, eF.h)(this, qs, !1))), Ic.set(this, ((0, eF.h)(this, Ps), (0, eF.h)(this, Ts, !1))), Kc.set(this, ((0, eF.h)(this, ds), (0, eF.h)(this, Xs, !1))), sc.set(this, ((0, eF.h)(this, ys), (0, eF.h)(this, ls, .05))), Ac.set(this, ((0, eF.h)(this, Hs), (0, eF.h)(this, Os, !1))), uc.set(this, ((0, eF.h)(this, Us), (0, eF.h)(this, hs, !1))), ic.set(this, ((0, eF.h)(this, ms), (0, eF.h)(this, ns, 4))), bc.set(this, ((0, eF.h)(this, Zs), (0, eF.h)(this, Ns, !1))), oc.set(this, ((0, eF.h)(this, ws), (0, eF.h)(this, Es, !1))), rc.set(this, ((0, eF.h)(this, gs), (0, eF.h)(this, Ws, !1))), Gc.set(this, ((0, eF.h)(this, vs), (0, eF.h)(this, FA, !1))), kc.set(this, ((0, eF.h)(this, cA), (0, eF.h)(this, IA, !1))), Qc.set(this, ((0, eF.h)(this, KA), (0, eF.h)(this, sA, null))), Yc.set(this, ((0, eF.h)(this, AA), (0, eF.h)(this, uA, !1))), zc.set(this, ((0, eF.h)(this, iA), (0, eF.h)(this, bA, !1))), Bc.set(this, ((0, eF.h)(this, oA), (0, eF.h)(this, rA, !0))), Jc.set(this, ((0, eF.h)(this, GA), (0, eF.h)(this, kA, !0))), Sc.set(this, ((0, eF.h)(this, QA), (0, eF.h)(this, YA, !1))), Vc.set(this, ((0, eF.h)(this, zA), (0, eF.h)(this, BA, !1))), (0, eF.h)(this, JA), this._environmentBRDFTexture = TF(this.vN())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(cF) {
          let IF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sF = fc.b.Clone((() => new FF(cF, this.vN())), this, {
            cloneTexturesOnlyOnce: IF
          });
          return sF.id = cF, sF.name = cF, this.stencil.copyTo(sF.stencil), this._clonePlugins(sF, KF), sF
        }
        serialize() {
          const FF = super.serialize();
          return FF.customType = "BABYLON.PBRMaterial", FF
        }
        static Parse(cF, IF, KF) {
          const sF = fc.b.Parse((() => new FF(cF.name, IF)), cF, IF, KF);
          return cF.stencil && sF.stencil.parse(cF.stencil, IF, KF), AF.c._ParsePlugins(cF, sF, IF, KF), cF.clearCoat && sF.clearCoat.parse(cF.clearCoat, IF, KF), cF.anisotropy && sF.anisotropy.parse(cF.anisotropy, IF, KF), cF.brdf && sF.brdf.parse(cF.brdf, IF, KF), cF.sheen && sF.sheen.parse(cF.sheen, IF, KF), cF.subSurface && sF.subSurface.parse(cF.subSurface, IF, KF), cF.iridescence && sF.iridescence.parse(cF.iridescence, IF, KF), sF
        }
      }, cF = new WeakMap, IF = new WeakMap, KF = new WeakMap, sF = new WeakMap, uF = new WeakMap, iF = new WeakMap, bF = new WeakMap, oF = new WeakMap, rF = new WeakMap, GF = new WeakMap, kF = new WeakMap, QF = new WeakMap, YF = new WeakMap, zF = new WeakMap, BF = new WeakMap, JF = new WeakMap, SF = new WeakMap, VF = new WeakMap, tF = new WeakMap, RF = new WeakMap, pF = new WeakMap, fF = new WeakMap, MF = new WeakMap, LF = new WeakMap, CF = new WeakMap, xF = new WeakMap, aF = new WeakMap, qF = new WeakMap, PF = new WeakMap, dF = new WeakMap, XF = new WeakMap, yF = new WeakMap, lF = new WeakMap, HF = new WeakMap, OF = new WeakMap, UF = new WeakMap, hF = new WeakMap, mF = new WeakMap, nF = new WeakMap, jF = new WeakMap, NF = new WeakMap, wF = new WeakMap, EF = new WeakMap, gF = new WeakMap, WF = new WeakMap, vF = new WeakMap, Fc = new WeakMap, cc = new WeakMap, Ic = new WeakMap, Kc = new WeakMap, sc = new WeakMap, Ac = new WeakMap, uc = new WeakMap, ic = new WeakMap, bc = new WeakMap, oc = new WeakMap, rc = new WeakMap, Gc = new WeakMap, kc = new WeakMap, Qc = new WeakMap, Yc = new WeakMap, zc = new WeakMap, Bc = new WeakMap, Jc = new WeakMap, Sc = new WeakMap, Vc = new WeakMap, (() => {
        const cF = "function" === typeof Symbol && Symbol.metadata ? Object.create(HI[Symbol.metadata] ?? null) : void 0;
        tc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Rc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Mc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], ec = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Dc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Lc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Cc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], xc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], ac = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], qc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Pc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Tc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], dc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Xc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], yc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], lc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Hc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Oc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Uc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], hc = [(0, DF.k)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], mc = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], nc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Zc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], jc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Nc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], wc = [(0, DF.A)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty", null)], Ec = [(0, DF.k)("ambient"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], gc = [(0, DF.k)("albedo"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], Wc = [(0, DF.K)("baseWeight"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], vc = [(0, DF.K)("baseDiffuseRoughness"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], FI = [(0, DF.k)("reflectivity"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], cI = [(0, DF.k)("reflection"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], II = [(0, DF.k)("emissive"), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], KI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], sI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], AI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], uI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], iI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], bI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], oI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], rI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], GI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], kI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], QI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], YI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], zI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], BI = [(0, DF.K)()], JI = [(0, DF.K)()], SI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], VI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], tI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], RI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], pI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], fI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsLightsDirty")], MI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], eI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsLightsDirty")], DI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], LI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], CI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], xI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], aI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], qI = [(0, DF.d)("_markAllSubMeshesAsTexturesDirty")], PI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], TI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], dI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], XI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsTexturesDirty")], yI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], lI = [(0, DF.K)(), (0, DF.d)("_markAllSubMeshesAsMiscDirty")], (0, eF.f)(FF, null, tc, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "directIntensity" in FF,
            get: FF => FF.directIntensity,
            set: (FF, cF) => {
              FF.directIntensity = cF
            }
          },
          metadata: cF
        }, UI, hI), (0, eF.f)(FF, null, Rc, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "emissiveIntensity" in FF,
            get: FF => FF.emissiveIntensity,
            set: (FF, cF) => {
              FF.emissiveIntensity = cF
            }
          },
          metadata: cF
        }, mI, nI), (0, eF.f)(FF, null, Mc, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "environmentIntensity" in FF,
            get: FF => FF.environmentIntensity,
            set: (FF, cF) => {
              FF.environmentIntensity = cF
            }
          },
          metadata: cF
        }, ZI, jI), (0, eF.f)(FF, null, ec, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "specularIntensity" in FF,
            get: FF => FF.specularIntensity,
            set: (FF, cF) => {
              FF.specularIntensity = cF
            }
          },
          metadata: cF
        }, NI, wI), (0, eF.f)(FF, null, Dc, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableBumpMap" in FF,
            get: FF => FF.disableBumpMap,
            set: (FF, cF) => {
              FF.disableBumpMap = cF
            }
          },
          metadata: cF
        }, EI, gI), (0, eF.f)(FF, null, Lc, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "albedoTexture" in FF,
            get: FF => FF.albedoTexture,
            set: (FF, cF) => {
              FF.albedoTexture = cF
            }
          },
          metadata: cF
        }, WI, vI), (0, eF.f)(FF, null, Cc, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseWeightTexture" in FF,
            get: FF => FF.baseWeightTexture,
            set: (FF, cF) => {
              FF.baseWeightTexture = cF
            }
          },
          metadata: cF
        }, FK, cK), (0, eF.f)(FF, null, xc, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseDiffuseRoughnessTexture" in FF,
            get: FF => FF.baseDiffuseRoughnessTexture,
            set: (FF, cF) => {
              FF.baseDiffuseRoughnessTexture = cF
            }
          },
          metadata: cF
        }, IK, KK), (0, eF.f)(FF, null, ac, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientTexture" in FF,
            get: FF => FF.ambientTexture,
            set: (FF, cF) => {
              FF.ambientTexture = cF
            }
          },
          metadata: cF
        }, sK, AK), (0, eF.f)(FF, null, qc, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientTextureStrength" in FF,
            get: FF => FF.ambientTextureStrength,
            set: (FF, cF) => {
              FF.ambientTextureStrength = cF
            }
          },
          metadata: cF
        }, uK, iK), (0, eF.f)(FF, null, Pc, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientTextureImpactOnAnalyticalLights" in FF,
            get: FF => FF.ambientTextureImpactOnAnalyticalLights,
            set: (FF, cF) => {
              FF.ambientTextureImpactOnAnalyticalLights = cF
            }
          },
          metadata: cF
        }, bK, oK), (0, eF.f)(FF, null, Tc, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "opacityTexture" in FF,
            get: FF => FF.opacityTexture,
            set: (FF, cF) => {
              FF.opacityTexture = cF
            }
          },
          metadata: cF
        }, rK, GK), (0, eF.f)(FF, null, dc, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectionTexture" in FF,
            get: FF => FF.reflectionTexture,
            set: (FF, cF) => {
              FF.reflectionTexture = cF
            }
          },
          metadata: cF
        }, kK, QK), (0, eF.f)(FF, null, Xc, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "emissiveTexture" in FF,
            get: FF => FF.emissiveTexture,
            set: (FF, cF) => {
              FF.emissiveTexture = cF
            }
          },
          metadata: cF
        }, YK, zK), (0, eF.f)(FF, null, yc, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectivityTexture" in FF,
            get: FF => FF.reflectivityTexture,
            set: (FF, cF) => {
              FF.reflectivityTexture = cF
            }
          },
          metadata: cF
        }, BK, JK), (0, eF.f)(FF, null, lc, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicTexture" in FF,
            get: FF => FF.metallicTexture,
            set: (FF, cF) => {
              FF.metallicTexture = cF
            }
          },
          metadata: cF
        }, SK, VK), (0, eF.f)(FF, null, Hc, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallic" in FF,
            get: FF => FF.metallic,
            set: (FF, cF) => {
              FF.metallic = cF
            }
          },
          metadata: cF
        }, tK, RK), (0, eF.f)(FF, null, Oc, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughness" in FF,
            get: FF => FF.roughness,
            set: (FF, cF) => {
              FF.roughness = cF
            }
          },
          metadata: cF
        }, pK, fK), (0, eF.f)(FF, null, Uc, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicF0Factor" in FF,
            get: FF => FF.metallicF0Factor,
            set: (FF, cF) => {
              FF.metallicF0Factor = cF
            }
          },
          metadata: cF
        }, MK, eK), (0, eF.f)(FF, null, hc, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicReflectanceColor" in FF,
            get: FF => FF.metallicReflectanceColor,
            set: (FF, cF) => {
              FF.metallicReflectanceColor = cF
            }
          },
          metadata: cF
        }, DK, LK), (0, eF.f)(FF, null, mc, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useOnlyMetallicFromMetallicReflectanceTexture" in FF,
            get: FF => FF.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (FF, cF) => {
              FF.useOnlyMetallicFromMetallicReflectanceTexture = cF
            }
          },
          metadata: cF
        }, CK, xK), (0, eF.f)(FF, null, nc, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicReflectanceTexture" in FF,
            get: FF => FF.metallicReflectanceTexture,
            set: (FF, cF) => {
              FF.metallicReflectanceTexture = cF
            }
          },
          metadata: cF
        }, aK, qK), (0, eF.f)(FF, null, Zc, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectanceTexture" in FF,
            get: FF => FF.reflectanceTexture,
            set: (FF, cF) => {
              FF.reflectanceTexture = cF
            }
          },
          metadata: cF
        }, PK, TK), (0, eF.f)(FF, null, jc, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "microSurfaceTexture" in FF,
            get: FF => FF.microSurfaceTexture,
            set: (FF, cF) => {
              FF.microSurfaceTexture = cF
            }
          },
          metadata: cF
        }, dK, XK), (0, eF.f)(FF, null, Nc, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "bumpTexture" in FF,
            get: FF => FF.bumpTexture,
            set: (FF, cF) => {
              FF.bumpTexture = cF
            }
          },
          metadata: cF
        }, yK, lK), (0, eF.f)(FF, null, wc, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "lightmapTexture" in FF,
            get: FF => FF.lightmapTexture,
            set: (FF, cF) => {
              FF.lightmapTexture = cF
            }
          },
          metadata: cF
        }, HK, OK), (0, eF.f)(FF, null, Ec, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientColor" in FF,
            get: FF => FF.ambientColor,
            set: (FF, cF) => {
              FF.ambientColor = cF
            }
          },
          metadata: cF
        }, UK, hK), (0, eF.f)(FF, null, gc, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "albedoColor" in FF,
            get: FF => FF.albedoColor,
            set: (FF, cF) => {
              FF.albedoColor = cF
            }
          },
          metadata: cF
        }, mK, nK), (0, eF.f)(FF, null, Wc, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseWeight" in FF,
            get: FF => FF.baseWeight,
            set: (FF, cF) => {
              FF.baseWeight = cF
            }
          },
          metadata: cF
        }, ZK, jK), (0, eF.f)(FF, null, vc, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseDiffuseRoughness" in FF,
            get: FF => FF.baseDiffuseRoughness,
            set: (FF, cF) => {
              FF.baseDiffuseRoughness = cF
            }
          },
          metadata: cF
        }, NK, wK), (0, eF.f)(FF, null, FI, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectivityColor" in FF,
            get: FF => FF.reflectivityColor,
            set: (FF, cF) => {
              FF.reflectivityColor = cF
            }
          },
          metadata: cF
        }, EK, gK), (0, eF.f)(FF, null, cI, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectionColor" in FF,
            get: FF => FF.reflectionColor,
            set: (FF, cF) => {
              FF.reflectionColor = cF
            }
          },
          metadata: cF
        }, WK, vK), (0, eF.f)(FF, null, II, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "emissiveColor" in FF,
            get: FF => FF.emissiveColor,
            set: (FF, cF) => {
              FF.emissiveColor = cF
            }
          },
          metadata: cF
        }, Fs, cs), (0, eF.f)(FF, null, KI, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: FF => "microSurface" in FF,
            get: FF => FF.microSurface,
            set: (FF, cF) => {
              FF.microSurface = cF
            }
          },
          metadata: cF
        }, Is, Ks), (0, eF.f)(FF, null, sI, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLightmapAsShadowmap" in FF,
            get: FF => FF.useLightmapAsShadowmap,
            set: (FF, cF) => {
              FF.useLightmapAsShadowmap = cF
            }
          },
          metadata: cF
        }, ss, As), (0, eF.f)(FF, null, AI, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlphaFromAlbedoTexture" in FF,
            get: FF => FF.useAlphaFromAlbedoTexture,
            set: (FF, cF) => {
              FF.useAlphaFromAlbedoTexture = cF
            }
          },
          metadata: cF
        }, us, is), (0, eF.f)(FF, null, uI, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceAlphaTest" in FF,
            get: FF => FF.forceAlphaTest,
            set: (FF, cF) => {
              FF.forceAlphaTest = cF
            }
          },
          metadata: cF
        }, bs, os), (0, eF.f)(FF, null, iI, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: FF => "alphaCutOff" in FF,
            get: FF => FF.alphaCutOff,
            set: (FF, cF) => {
              FF.alphaCutOff = cF
            }
          },
          metadata: cF
        }, rs, Gs), (0, eF.f)(FF, null, bI, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSpecularOverAlpha" in FF,
            get: FF => FF.useSpecularOverAlpha,
            set: (FF, cF) => {
              FF.useSpecularOverAlpha = cF
            }
          },
          metadata: cF
        }, ks, Qs), (0, eF.f)(FF, null, oI, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useMicroSurfaceFromReflectivityMapAlpha" in FF,
            get: FF => FF.useMicroSurfaceFromReflectivityMapAlpha,
            set: (FF, cF) => {
              FF.useMicroSurfaceFromReflectivityMapAlpha = cF
            }
          },
          metadata: cF
        }, Ys, zs), (0, eF.f)(FF, null, rI, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMetallicTextureAlpha" in FF,
            get: FF => FF.useRoughnessFromMetallicTextureAlpha,
            set: (FF, cF) => {
              FF.useRoughnessFromMetallicTextureAlpha = cF
            }
          },
          metadata: cF
        }, Bs, Ss), (0, eF.f)(FF, null, GI, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMetallicTextureGreen" in FF,
            get: FF => FF.useRoughnessFromMetallicTextureGreen,
            set: (FF, cF) => {
              FF.useRoughnessFromMetallicTextureGreen = cF
            }
          },
          metadata: cF
        }, Vs, ts), (0, eF.f)(FF, null, kI, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: FF => "useMetallnessFromMetallicTextureBlue" in FF,
            get: FF => FF.useMetallnessFromMetallicTextureBlue,
            set: (FF, cF) => {
              FF.useMetallnessFromMetallicTextureBlue = cF
            }
          },
          metadata: cF
        }, Rs, ps), (0, eF.f)(FF, null, QI, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAmbientOcclusionFromMetallicTextureRed" in FF,
            get: FF => FF.useAmbientOcclusionFromMetallicTextureRed,
            set: (FF, cF) => {
              FF.useAmbientOcclusionFromMetallicTextureRed = cF
            }
          },
          metadata: cF
        }, fs, Ms), (0, eF.f)(FF, null, YI, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAmbientInGrayScale" in FF,
            get: FF => FF.useAmbientInGrayScale,
            set: (FF, cF) => {
              FF.useAmbientInGrayScale = cF
            }
          },
          metadata: cF
        }, es, Ds), (0, eF.f)(FF, null, zI, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAutoMicroSurfaceFromReflectivityMap" in FF,
            get: FF => FF.useAutoMicroSurfaceFromReflectivityMap,
            set: (FF, cF) => {
              FF.useAutoMicroSurfaceFromReflectivityMap = cF
            }
          },
          metadata: cF
        }, Ls, Cs), (0, eF.f)(FF, null, BI, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: FF => "usePhysicalLightFalloff" in FF,
            get: FF => FF.usePhysicalLightFalloff
          },
          metadata: cF
        }, null, OI), (0, eF.f)(FF, null, JI, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: FF => "useGLTFLightFalloff" in FF,
            get: FF => FF.useGLTFLightFalloff
          },
          metadata: cF
        }, null, OI), (0, eF.f)(FF, null, SI, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRadianceOverAlpha" in FF,
            get: FF => FF.useRadianceOverAlpha,
            set: (FF, cF) => {
              FF.useRadianceOverAlpha = cF
            }
          },
          metadata: cF
        }, xs, as), (0, eF.f)(FF, null, VI, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "useObjectSpaceNormalMap" in FF,
            get: FF => FF.useObjectSpaceNormalMap,
            set: (FF, cF) => {
              FF.useObjectSpaceNormalMap = cF
            }
          },
          metadata: cF
        }, qs, Ps), (0, eF.f)(FF, null, tI, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: FF => "useParallax" in FF,
            get: FF => FF.useParallax,
            set: (FF, cF) => {
              FF.useParallax = cF
            }
          },
          metadata: cF
        }, Ts, ds), (0, eF.f)(FF, null, RI, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: FF => "useParallaxOcclusion" in FF,
            get: FF => FF.useParallaxOcclusion,
            set: (FF, cF) => {
              FF.useParallaxOcclusion = cF
            }
          },
          metadata: cF
        }, Xs, ys), (0, eF.f)(FF, null, pI, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: FF => "parallaxScaleBias" in FF,
            get: FF => FF.parallaxScaleBias,
            set: (FF, cF) => {
              FF.parallaxScaleBias = cF
            }
          },
          metadata: cF
        }, ls, Hs), (0, eF.f)(FF, null, fI, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableLighting" in FF,
            get: FF => FF.disableLighting,
            set: (FF, cF) => {
              FF.disableLighting = cF
            }
          },
          metadata: cF
        }, Os, Us), (0, eF.f)(FF, null, MI, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceIrradianceInFragment" in FF,
            get: FF => FF.forceIrradianceInFragment,
            set: (FF, cF) => {
              FF.forceIrradianceInFragment = cF
            }
          },
          metadata: cF
        }, hs, ms), (0, eF.f)(FF, null, eI, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: FF => "maxSimultaneousLights" in FF,
            get: FF => FF.maxSimultaneousLights,
            set: (FF, cF) => {
              FF.maxSimultaneousLights = cF
            }
          },
          metadata: cF
        }, ns, Zs), (0, eF.f)(FF, null, DI, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertNormalMapX" in FF,
            get: FF => FF.invertNormalMapX,
            set: (FF, cF) => {
              FF.invertNormalMapX = cF
            }
          },
          metadata: cF
        }, Ns, ws), (0, eF.f)(FF, null, LI, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertNormalMapY" in FF,
            get: FF => FF.invertNormalMapY,
            set: (FF, cF) => {
              FF.invertNormalMapY = cF
            }
          },
          metadata: cF
        }, Es, gs), (0, eF.f)(FF, null, CI, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: FF => "twoSidedLighting" in FF,
            get: FF => FF.twoSidedLighting,
            set: (FF, cF) => {
              FF.twoSidedLighting = cF
            }
          },
          metadata: cF
        }, Ws, vs), (0, eF.f)(FF, null, xI, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlphaFresnel" in FF,
            get: FF => FF.useAlphaFresnel,
            set: (FF, cF) => {
              FF.useAlphaFresnel = cF
            }
          },
          metadata: cF
        }, FA, cA), (0, eF.f)(FF, null, aI, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLinearAlphaFresnel" in FF,
            get: FF => FF.useLinearAlphaFresnel,
            set: (FF, cF) => {
              FF.useLinearAlphaFresnel = cF
            }
          },
          metadata: cF
        }, IA, KA), (0, eF.f)(FF, null, qI, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "environmentBRDFTexture" in FF,
            get: FF => FF.environmentBRDFTexture,
            set: (FF, cF) => {
              FF.environmentBRDFTexture = cF
            }
          },
          metadata: cF
        }, sA, AA), (0, eF.f)(FF, null, PI, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceNormalForward" in FF,
            get: FF => FF.forceNormalForward,
            set: (FF, cF) => {
              FF.forceNormalForward = cF
            }
          },
          metadata: cF
        }, uA, iA), (0, eF.f)(FF, null, TI, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: FF => "enableSpecularAntiAliasing" in FF,
            get: FF => FF.enableSpecularAntiAliasing,
            set: (FF, cF) => {
              FF.enableSpecularAntiAliasing = cF
            }
          },
          metadata: cF
        }, bA, oA), (0, eF.f)(FF, null, dI, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: FF => "useHorizonOcclusion" in FF,
            get: FF => FF.useHorizonOcclusion,
            set: (FF, cF) => {
              FF.useHorizonOcclusion = cF
            }
          },
          metadata: cF
        }, rA, GA), (0, eF.f)(FF, null, XI, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRadianceOcclusion" in FF,
            get: FF => FF.useRadianceOcclusion,
            set: (FF, cF) => {
              FF.useRadianceOcclusion = cF
            }
          },
          metadata: cF
        }, kA, QA), (0, eF.f)(FF, null, yI, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: FF => "unlit" in FF,
            get: FF => FF.unlit,
            set: (FF, cF) => {
              FF.unlit = cF
            }
          },
          metadata: cF
        }, YA, zA), (0, eF.f)(FF, null, lI, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "applyDecalMapAfterDetailMap" in FF,
            get: FF => FF.applyDecalMapAfterDetailMap,
            set: (FF, cF) => {
              FF.applyDecalMapAfterDetailMap = cF
            }
          },
          metadata: cF
        }, BA, JA), cF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cF
        })
      })(), FF.PBRMATERIAL_OPAQUE = pc.PBRMATERIAL_OPAQUE, FF.PBRMATERIAL_ALPHATEST = pc.PBRMATERIAL_ALPHATEST, FF.PBRMATERIAL_ALPHABLEND = pc.PBRMATERIAL_ALPHABLEND, FF.PBRMATERIAL_ALPHATESTANDBLEND = pc.PBRMATERIAL_ALPHATESTANDBLEND, FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = pc.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, FF
    })();
    const ys = "KHR_materials_diffuse_transmission";

    function ls(FF, cF) {
      const IF = cF.subSurface;
      let KF = null;
      return IF.translucencyIntensityTexture ? KF = IF.translucencyIntensityTexture : IF.thicknessTexture && IF.useMaskFromThicknessTexture && (KF = IF.thicknessTexture), KF && !IF.useGltfStyleTextures ? (LF.e.Warn(`${FF}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${cF.name}`, 1), null) : KF
    }
    class Hs {
      constructor(FF) {
        this.name = ys, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof Xs && this._isExtensionEnabled(IF)) {
          const cF = ls(FF, IF);
          return cF && KF.push(cF), IF.subSurface.translucencyColorTexture && KF.push(IF.subSurface.translucencyColorTexture), KF
        }
        return KF
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const cF = FF.subSurface;
        return !!cF.isTranslucencyEnabled && (!FF.unlit && !cF.useAlbedoToTintTranslucency && cF.useGltfStyleTextures && 1 === cF.volumeIndexOfRefraction && 0 === cF.minimumThickness && 0 === cF.maximumThickness)
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((KF => {
          if (IF instanceof Xs && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0;
            const KF = IF.subSurface,
              sF = ls(FF, IF),
              AF = 0 == KF.translucencyIntensity ? void 0 : KF.translucencyIntensity,
              uF = this._exporter._materialExporter.getTextureInfo(sF) ?? void 0,
              iF = !KF.translucencyColor || KF.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : KF.translucencyColor.fuF(),
              bF = this._exporter._materialExporter.getTextureInfo(KF.translucencyColorTexture) ?? void 0,
              oF = {
                diffuseTransmissionFactor: AF,
                diffuseTransmissionTexture: uF,
                diffuseTransmissionColorFactor: iF,
                diffuseTransmissionColorTexture: bF
              };
            (uF || bF) && this._exporter._materialNeedsUVsSet.add(IF), cF.extensions = cF.extensions || {}, cF.extensions[ys] = oF
          }
          KF(cF)
        }))
      }
    }
    let Os = !1;

    function Us() {
      Os || (Os = !0, TK.RegisterExtension(ys, (FF => new Hs(FF))))
    }
    Us();
    const hs = "KHR_materials_dispersion";
    class ms {
      constructor() {
        this.name = hs, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const cF = FF.subSurface;
        return !(!cF.isRefractionEnabled && !cF.isDispersionEnabled)
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          if (IF instanceof Xs && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0;
            const FF = {
              dispersion: IF.subSurface.dispersion
            };
            cF.extensions = cF.extensions || {}, cF.extensions[hs] = FF
          }
          FF(cF)
        }))
      }
    }
    let ns = !1;

    function Zs() {
      ns || (ns = !0, TK.RegisterExtension(hs, (() => new ms)))
    }
    Zs();
    const Ns = "KHR_materials_emissive_strength";
    class ws {
      constructor() {
        this.name = Ns, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(FF, cF, IF) {
        return await new Promise((FF => {
          if (!(IF instanceof Xs)) return FF(cF);
          const KF = IF.emissiveColor.scale(IF.emissiveIntensity),
            sF = Math.max(...KF.fuF());
          if (sF > 1) {
            cF.emissiveFactor = KF.scale(1 / sF).fuF(), this._wasUsed = !0;
            const FF = {
              emissiveStrength: sF
            };
            cF.extensions || (cF.extensions = {}), cF.extensions[Ns] = FF
          } else cF.emissiveFactor = KF.fuF();
          return FF(cF)
        }))
      }
    }
    let Es = !1;

    function gs() {
      Es || (Es = !0, TK.RegisterExtension(Ns, (() => new ws)))
    }
    gs();
    const Ws = "KHR_materials_ior";
    class vs {
      constructor() {
        this.name = Ws, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(FF) {
        return !FF.unlit && (FF instanceof Wc ? 1.5 != FF.specularIor : FF instanceof Xs && (void 0 != FF.indexOfRefraction && 1.5 != FF.indexOfRefraction))
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          if (IF instanceof Xs && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0;
            const FF = {
              ior: IF.indexOfRefraction
            };
            cF.extensions = cF.extensions || {}, cF.extensions[Ws] = FF
          } else if (IF instanceof Wc && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0;
            const FF = {
              ior: IF.specularIor
            };
            cF.extensions = cF.extensions || {}, cF.extensions[Ws] = FF
          }
          FF(cF)
        }))
      }
    }
    let FA = !1;

    function cA() {
      FA || (FA = !0, TK.RegisterExtension(Ws, (() => new vs)))
    }
    cA();
    const IA = "KHR_materials_iridescence";
    class KA {
      constructor(FF) {
        this.name = IA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof pc) {
          if (IF.iridescence.isEnabled) return IF.iridescence.texture && KF.push(IF.iridescence.texture), IF.iridescence.thicknessTexture && IF.iridescence.thicknessTexture !== IF.iridescence.texture && KF.push(IF.iridescence.thicknessTexture), KF
        } else if (IF instanceof Wc && IF.thinFilmWeight > 0) return IF.thinFilmWeightTexture && KF.push(IF.thinFilmWeightTexture), IF.thinFilmThicknessTexture && IF.thinFilmThicknessTexture !== IF.thinFilmWeightTexture && KF.push(IF.thinFilmThicknessTexture), KF;
        return []
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          if (IF instanceof pc) {
            if (!IF.iridescence.isEnabled) return void FF(cF);
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            const KF = this._exporter._materialExporter.getTextureInfo(IF.iridescence.texture),
              sF = this._exporter._materialExporter.getTextureInfo(IF.iridescence.thicknessTexture),
              AF = {
                iridescenceFactor: IF.iridescence.intensity,
                iridescenceIor: IF.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: IF.iridescence.minimumThickness,
                iridescenceThicknessMaximum: IF.iridescence.maximumThickness,
                iridescenceTexture: KF ?? void 0,
                iridescenceThicknessTexture: sF ?? void 0
              };
            null === AF.iridescenceTexture && null === AF.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[IA] = AF
          } else if (IF instanceof Wc) {
            if (IF.thinFilmWeight <= 0) return void FF(cF);
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            const KF = this._exporter._materialExporter.getTextureInfo(IF.thinFilmWeightTexture),
              sF = this._exporter._materialExporter.getTextureInfo(IF.thinFilmThicknessTexture),
              AF = {
                iridescenceFactor: IF.thinFilmWeight,
                iridescenceIor: IF.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * IF.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * IF.thinFilmThickness,
                iridescenceTexture: KF ?? void 0,
                iridescenceThicknessTexture: sF ?? void 0
              };
            null === AF.iridescenceTexture && null === AF.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[IA] = AF
          }
          FF(cF)
        }))
      }
    }
    let sA = !1;

    function AA() {
      sA || (sA = !0, TK.RegisterExtension(IA, (FF => new KA(FF))))
    }
    AA();
    const uA = "KHR_materials_sheen";
    class iA {
      constructor(FF) {
        this.name = uA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        return IF instanceof Xs && IF.sheen.isEnabled && IF.sheen.texture ? [IF.sheen.texture] : []
      }
      async postExportMaterialAsync(FF, cF, IF) {
        return await new Promise((FF => {
          if (IF instanceof Xs) {
            if (!IF.sheen.isEnabled) return void FF(cF);
            this._wasUsed = !0, null == cF.extensions && (cF.extensions = {});
            const KF = {
              sheenColorFactor: IF.sheen.color.fuF(),
              sheenRoughnessFactor: IF.sheen.roughness ?? 0
            };
            null === KF.sheenColorTexture && null === KF.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(IF), IF.sheen.texture && (KF.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(IF.sheen.texture) ?? void 0), IF.sheen.textureRoughness && !IF.sheen.useRoughnessFromMainTexture ? KF.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(IF.sheen.textureRoughness) ?? void 0 : IF.sheen.texture && IF.sheen.useRoughnessFromMainTexture && (KF.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(IF.sheen.texture) ?? void 0), cF.extensions[uA] = KF
          }
          FF(cF)
        }))
      }
    }
    let bA = !1;

    function oA() {
      bA || (bA = !0, TK.RegisterExtension(uA, (FF => new iA(FF))))
    }
    oA();
    const rA = "KHR_materials_fuzz";

    function GA(FF, cF) {
      const IF = new xF.e(cF.name, cF.vN());
      return IF._texture = FF, IF.coordinatesIndex = cF.coordinatesIndex, cF instanceof xF.e && (IF.uOffset = cF.uOffset, IF.vOffset = cF.vOffset, IF.uScale = cF.uScale, IF.vScale = cF.vScale, IF.wAng = cF.wAng), IF.wrapU = cF.wrapU, IF.wrapV = cF.wrapV, IF
    }
    class kA {
      constructor(FF) {
        this.name = rA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = FF
      }
      dispose() {
        for (const FF of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[FF].dispose()
        }
        this._mergedTexturesMap = {};
        for (const FF of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[FF].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        if (IF instanceof Wc) {
          const FF = [];
          if (IF.fuzzWeight > 0) {
            IF.fuzzWeightTexture && FF.push(IF.fuzzWeightTexture);
            let cF = !1;
            if (IF.fuzzRoughnessTexture && (IF._useFuzzRoughnessFromTextureAlpha ? FF.push(IF.fuzzRoughnessTexture) : cF = !0), IF.fuzzColorTexture && !cF && FF.push(IF.fuzzColorTexture), cF) {
              const cF = function(FF) {
                const cF = FF.fuzzColorTexture,
                  IF = cF && cF.getInternalTexture() ? cF.getInternalTexture().uniqueId : "NoFuzzColor",
                  KF = FF.fuzzRoughnessTexture;
                return `FuzzColor_${IF}_FuzzRoughness_${KF&&KF.getInternalTexture()?KF.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(IF);
              if (!this._cachedInternalTexturesMap[cF]) {
                const FF = await async function(FF) {
                  const cF = FF.vN(),
                    IF = FF.fuzzColorTexture,
                    KF = FF.fuzzRoughnessTexture;
                  return IF || KF ? (await uI("FuzzTexture", oI(IF ? iI(IF, 0) : bI(1), IF ? iI(IF, 1) : bI(1), IF ? iI(IF, 2) : bI(1), KF ? iI(KF, FF._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : bI(1)), cF)).getInternalTexture() : null
                }(IF);
                FF && (this._cachedInternalTexturesMap[cF] = FF)
              }
              this._cachedInternalTexturesMap[cF] && (IF.fuzzColorTexture && (this._mergedTexturesMap[IF.fuzzColorTexture.uniqueId] = GA(this._cachedInternalTexturesMap[cF], IF.fuzzColorTexture), FF.push(this._mergedTexturesMap[IF.fuzzColorTexture.uniqueId])), IF.fuzzRoughnessTexture && (this._mergedTexturesMap[IF.fuzzRoughnessTexture.uniqueId] = GA(this._cachedInternalTexturesMap[cF], IF.fuzzRoughnessTexture), FF.push(this._mergedTexturesMap[IF.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return FF
        }
        return []
      }
      async postExportMaterialAsync(FF, cF, IF) {
        return await new Promise((FF => {
          if (IF instanceof Wc) {
            if (0 == IF.fuzzWeight) return void FF(cF);
            this._wasUsed = !0, null == cF.extensions && (cF.extensions = {});
            const KF = {
              fuzzFactor: IF.fuzzWeight,
              fuzzColorFactor: IF.fuzzColor.fuF(),
              fuzzRoughnessFactor: IF.fuzzRoughness
            };
            let sF, AF;
            IF.fuzzWeightTexture && (KF.fuzzTexture = this._exporter._materialExporter.getTextureInfo(IF.fuzzWeightTexture) ?? void 0), IF.fuzzColorTexture && (sF = this._mergedTexturesMap[IF.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[IF.fuzzColorTexture.uniqueId] : IF.fuzzColorTexture, KF.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(sF) ?? void 0), IF.fuzzRoughnessTexture && (AF = this._mergedTexturesMap[IF.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[IF.fuzzRoughnessTexture.uniqueId] : IF.fuzzRoughnessTexture, KF.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(AF) ?? void 0), null === KF.fuzzColorTexture && null === KF.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[rA] = KF
          }
          FF(cF)
        }))
      }
    }
    let QA = !1;

    function YA() {
      QA || (QA = !0, TK.RegisterExtension(rA, (FF => new kA(FF))))
    }
    YA();
    const zA = "KHR_materials_specular";
    class BA {
      constructor(FF) {
        this.name = zA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        return IF instanceof Xs && this._isExtensionEnabled(IF) ? (IF.metallicReflectanceTexture && KF.push(IF.metallicReflectanceTexture), IF.reflectanceTexture && KF.push(IF.reflectanceTexture), KF) : KF
      }
      _isExtensionEnabled(FF) {
        return !FF.unlit && (void 0 != FF.metallicF0Factor && 1 != FF.metallicF0Factor || void 0 != FF.metallicReflectanceColor && !FF.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(FF))
      }
      _hasTexturesExtension(FF) {
        return null != FF.metallicReflectanceTexture || null != FF.reflectanceTexture
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          var KF;
          if (IF instanceof Xs && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0, cF.extensions = cF.extensions || {};
            const FF = this._exporter._materialExporter.getTextureInfo(IF.metallicReflectanceTexture) ?? void 0,
              KF = this._exporter._materialExporter.getTextureInfo(IF.reflectanceTexture) ?? void 0,
              sF = {
                specularFactor: 1 == IF.metallicF0Factor ? void 0 : IF.metallicF0Factor,
                specularTexture: FF,
                specularColorFactor: IF.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : IF.metallicReflectanceColor.fuF(),
                specularColorTexture: KF
              };
            this._hasTexturesExtension(IF) && this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[zA] = sF
          } else if (IF instanceof Wc) {
            cF.extensions = cF.extensions || {};
            const sF = this._exporter._materialExporter.getTextureInfo(IF.specularWeightTexture) ?? void 0,
              AF = this._exporter._materialExporter.getTextureInfo(IF.specularColorTexture) ?? void 0,
              uF = 1 == IF.specularWeight ? void 0 : IF.specularWeight,
              iF = IF.specularColor.equalsFloats(1, 1, 1) ? void 0 : IF.specularColor.fuF();
            if (!AF && !sF && void 0 === uF && void 0 === iF) return FF(cF);
            this._wasUsed = !0;
            const bF = {
                specularEdgeColorEnabled: !0
              },
              oF = {
                specularFactor: uF,
                specularTexture: sF,
                specularColorFactor: iF,
                specularColorTexture: AF,
                extensions: {}
              };
            oF.extensions.EXT_materials_specular_edge_color = bF, (KF = this._exporter._glTF).extensionsUsed || (KF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (sF || AF) && this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[zA] = oF
          }
          FF(cF)
        }))
      }
    }
    let JA = !1;

    function SA() {
      JA || (JA = !0, TK.RegisterExtension(zA, (FF => new BA(FF))))
    }
    SA();
    const VA = "KHR_materials_transmission";
    class tA {
      constructor(FF) {
        this.name = VA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof Xs) {
          if (this._isExtensionEnabled(IF)) return IF.subSurface.refractionIntensityTexture && IF.subSurface.useGltfStyleTextures && KF.push(IF.subSurface.refractionIntensityTexture), KF
        } else IF instanceof Wc && (IF.transmissionWeight > 0 && IF.transmissionWeightTexture && (KF.push(IF.transmissionWeightTexture), IF.transmissionColorTexture && KF.push(IF.transmissionColorTexture)), IF.subsurfaceWeight > 0 && IF.subsurfaceWeightTexture && KF.push(IF.subsurfaceWeightTexture));
        return KF
      }
      _isExtensionEnabled(FF) {
        if (FF instanceof Wc && !FF.unlit) return FF.transmissionWeight > 0 || FF.subsurfaceWeight > 0;
        if (FF instanceof Xs && !FF.unlit) {
          const cF = FF.subSurface;
          return cF.isRefractionEnabled && void 0 != cF.refractionIntensity && 0 != cF.refractionIntensity || null != cF.refractionIntensityTexture && cF.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(FF, cF, IF) {
        if (!this._isExtensionEnabled(IF)) return cF;
        if (IF instanceof Xs) {
          this._wasUsed = !0;
          const KF = IF.subSurface,
            sF = {
              transmissionFactor: 0 === KF.refractionIntensity ? void 0 : KF.refractionIntensity
            };
          if (KF.refractionIntensityTexture)
            if (KF.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(IF);
              const FF = this._exporter._materialExporter.getTextureInfo(KF.refractionIntensityTexture);
              FF && (sF.transmissionTexture = FF)
            } else LF.e.Warn(`${FF}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          cF.extensions || (cF.extensions = {}), cF.extensions[VA] = sF
        } else if (IF instanceof Wc) {
          this._wasUsed = !0;
          const FF = {
            transmissionFactor: (1 - IF.transmissionWeight) * IF.subsurfaceWeight + IF.transmissionWeight
          };
          if (IF.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(IF);
            const cF = this._exporter._materialExporter.getTextureInfo(IF.transmissionWeightTexture);
            cF && (FF.transmissionTexture = cF)
          } else if (IF.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(IF);
            const cF = this._exporter._materialExporter.getTextureInfo(IF.subsurfaceWeightTexture);
            cF && (FF.transmissionTexture = cF)
          }
          if (0 == IF.transmissionDepth && (!IF.transmissionColor.equals(ZF.d.White()) || IF.transmissionColorTexture) && cF.pbrMetallicRoughness && (cF.pbrMetallicRoughness.baseColorFactor || (cF.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), cF.pbrMetallicRoughness.baseColorFactor[0] *= IF.transmissionColor.r, cF.pbrMetallicRoughness.baseColorFactor[1] *= IF.transmissionColor.g, cF.pbrMetallicRoughness.baseColorFactor[2] *= IF.transmissionColor.b, IF.transmissionColorTexture && !cF.pbrMetallicRoughness.baseColorTexture)) {
            const FF = this._exporter._materialExporter.getTextureInfo(IF.transmissionColorTexture);
            FF && (cF.pbrMetallicRoughness.baseColorTexture = FF, this._exporter._materialNeedsUVsSet.add(IF))
          }
          cF.extensions || (cF.extensions = {}), cF.extensions[VA] = FF
        }
        return cF
      }
    }
    let RA = !1;

    function pA() {
      RA || (RA = !0, TK.RegisterExtension(VA, (FF => new tA(FF))))
    }
    pA();
    var fA = IF(43725);
    const MA = "KHR_materials_unlit";
    class eA {
      constructor() {
        this.name = MA, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          let KF = !1;
          IF instanceof Xs ? KF = IF.unlit : IF instanceof fA.f && (KF = IF.disableLighting), KF && (this._wasUsed = !0, null == cF.extensions && (cF.extensions = {}), cF.extensions[MA] = {}), FF(cF)
        }))
      }
    }
    let DA = !1;

    function LA() {
      DA || (DA = !0, TK.RegisterExtension(MA, (() => new eA)))
    }
    LA();
    const CA = "KHR_materials_volume";
    class xA {
      constructor(FF) {
        this.name = CA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof Xs) {
          if (this._isExtensionEnabled(IF)) return IF.subSurface.thicknessTexture && KF.push(IF.subSurface.thicknessTexture), KF
        } else IF instanceof Wc && (IF.transmissionWeight > 0 || IF.subsurfaceWeight > 0) && IF.geometryThicknessTexture && KF.push(IF.geometryThicknessTexture);
        return KF
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const cF = FF.subSurface;
        return !(!cF.isRefractionEnabled && !cF.isTranslucencyEnabled) && (void 0 != cF.maximumThickness && 0 != cF.maximumThickness || void 0 != cF.tintColorAtDistance && cF.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != cF.tintColor && cF.tintColor != ZF.d.White() || this._hasTexturesExtension(FF))
      }
      _hasTexturesExtension(FF) {
        return null != FF.subSurface.thicknessTexture
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          if (IF instanceof Xs && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0;
            const FF = IF.subSurface,
              KF = {
                thicknessFactor: 0 == FF.maximumThickness ? void 0 : FF.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(FF.thicknessTexture) ?? void 0,
                attenuationDistance: FF.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : FF.tintColorAtDistance,
                attenuationColor: FF.tintColor.equalsFloats(1, 1, 1) ? void 0 : FF.tintColor.fuF()
              };
            this._hasTexturesExtension(IF) && this._exporter._materialNeedsUVsSet.add(IF), cF.extensions = cF.extensions || {}, cF.extensions[CA] = KF
          } else if (IF instanceof Wc) {
            const FF = IF.transmissionWeight > 0 && !IF.geometryThinWalled,
              KF = IF.subsurfaceWeight > 0 && !IF.geometryThinWalled;
            if (FF || KF) {
              this._wasUsed = !0;
              const sF = IF.geometryThickness,
                AF = this._exporter._materialExporter.getTextureInfo(IF.geometryThicknessTexture) ?? void 0;
              let uF;
              AF && this._exporter._materialNeedsUVsSet.add(IF);
              const iF = ZF.d.White().fuF();
              if (FF && IF.transmissionDepth > 0) {
                const FF = 1 / IF.transmissionDepth;
                let cF = new lF.o(-Math.log(IF.transmissionColor.r) * FF, -Math.log(IF.transmissionColor.g) * FF, -Math.log(IF.transmissionColor.b) * FF);
                const KF = new lF.o(IF.transmissionScatter.r * FF, IF.transmissionScatter.g * FF, IF.transmissionScatter.b * FF),
                  sF = cF.subtract(KF),
                  AF = Math.min(sF.x, sF.y, sF.z);
                AF < 0 && (sF.x = sF.x - AF, sF.y = sF.y - AF, sF.z = sF.z - AF), cF = sF.add(KF);
                uF = 1 / Math.max(cF.x, cF.y, cF.z), iF[0] = Math.exp(-cF.x * uF), iF[1] = Math.exp(-cF.y * uF), iF[2] = Math.exp(-cF.z * uF)
              } else uF = Number.MAX_VALUE, iF[0] = 1, iF[1] = 1, iF[2] = 1;
              let bF = 1;
              const oF = ZF.d.White().fuF();
              if (KF) {
                const FF = IF.subsurfaceRadius,
                  cF = IF.subsurfaceRadiusScale,
                  KF = new lF.o(cF.r, cF.g, cF.b).multiplyByFloats(FF, FF, FF),
                  sF = new lF.o(1 / Math.max(KF.x, 1e-6), 1 / Math.max(KF.y, 1e-6), 1 / Math.max(KF.z, 1e-6));
                bF = 1 / Math.max(sF.x, sF.y, sF.z), oF[0] = Math.exp(-sF.x * bF), oF[1] = Math.exp(-sF.y * bF), oF[2] = Math.exp(-sF.z * bF)
              }
              const rF = (1 - IF.transmissionWeight) * IF.subsurfaceWeight,
                GF = rF + IF.transmissionWeight,
                kF = 1 / Math.max(GF, 1e-6),
                QF = IF.transmissionWeight * kF,
                YF = rF * kF,
                zF = iF.map(((FF, cF) => FF * QF + oF[cF] * YF)),
                BF = {
                  thicknessFactor: sF,
                  thicknessTexture: AF,
                  attenuationDistance: uF * QF + bF * YF,
                  attenuationColor: zF
                };
              cF.extensions = cF.extensions || {}, cF.extensions[CA] = BF
            }
          }
          FF(cF)
        }))
      }
    }
    let aA = !1;

    function qA() {
      aA || (aA = !0, TK.RegisterExtension(CA, (FF => new xA(FF))))
    }
    qA();
    const PA = "KHR_materials_volume_scatter";
    class TA {
      constructor(FF) {
        this.name = PA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        return IF instanceof Wc && (IF.transmissionWeight > 0 && IF.transmissionScatterTexture && KF.push(IF.transmissionScatterTexture), IF.subsurfaceWeight > 0 && IF.subsurfaceColorTexture && KF.push(IF.subsurfaceColorTexture)), KF
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const cF = FF.transmissionWeight > 0 && !FF.geometryThinWalled && FF.transmissionDepth > 0 && !FF.transmissionScatter.equals(ZF.d.Black()),
          IF = FF.subsurfaceWeight > 0 && !FF.geometryThinWalled;
        return !(!cF && !IF)
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          if (IF instanceof Wc && this._isExtensionEnabled(IF)) {
            this._wasUsed = !0;
            let FF = lF.o.Zero(),
              KF = 0;
            if (IF.transmissionWeight > 0) {
              FF = function(FF) {
                const cF = new lF.o(Math.sqrt(1 - FF.x), Math.sqrt(1 - FF.y), Math.sqrt(1 - FF.z)),
                  IF = new lF.o(1, 1, 1),
                  KF = IF.subtract(cF),
                  sF = IF.subtract(new lF.o(.139, .139, .139).multiplyInPlace(cF)),
                  AF = IF.add(new lF.o(1.17, 1.17, 1.17).multiplyInPlace(cF));
                return KF.multiplyInPlace(sF).divideInPlace(AF)
              }(new lF.o(IF.transmissionScatter.r, IF.transmissionScatter.g, IF.transmissionScatter.b)), KF = IF.transmissionScatterAnisotropy
            }
            const sF = lF.o.Zero();
            let AF = 0;
            IF.subsurfaceWeight > 0 && (sF.set(IF.subsurfaceColor.r, IF.subsurfaceColor.g, IF.subsurfaceColor.b), AF = IF.subsurfaceScatterAnisotropy);
            const uF = (1 - IF.transmissionWeight) * IF.subsurfaceWeight,
              iF = uF + IF.transmissionWeight,
              bF = 1 / Math.max(iF, 1e-6),
              oF = IF.transmissionWeight * bF,
              rF = uF * bF,
              GF = {
                multiscatterColorFactor: FF.multiplyByFloats(oF, oF, oF).addInPlace(sF.multiplyByFloats(rF, rF, rF)).fuF(),
                scatterAnisotropy: KF * oF + AF * rF
              };
            if (IF.subsurfaceWeight > 0 && IF.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(IF);
              const FF = this._exporter._materialExporter.getTextureInfo(IF.subsurfaceColorTexture);
              FF && (GF.multiscatterColorTexture = FF)
            } else if (IF.transmissionWeight > 0 && IF.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(IF);
              const FF = this._exporter._materialExporter.getTextureInfo(IF.transmissionScatterTexture);
              FF && (GF.multiscatterColorTexture = FF)
            }
            cF.extensions = cF.extensions || {}, cF.extensions[PA] = GF
          }
          FF(cF)
        }))
      }
    }
    let dA = !1;

    function XA() {
      dA || (dA = !0, TK.RegisterExtension(PA, (FF => new TA(FF)), 101))
    }
    XA();
    const yA = "KHR_materials_diffuse_roughness";
    class lA {
      constructor(FF) {
        this.name = yA, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, cF, IF) {
        const KF = [];
        if (IF instanceof pc) {
          if (IF._baseDiffuseRoughness) return IF._baseDiffuseRoughnessTexture && KF.push(IF._baseDiffuseRoughnessTexture), KF
        } else if (IF instanceof Wc && IF.baseDiffuseRoughness) return IF.baseDiffuseRoughnessTexture && KF.push(IF.baseDiffuseRoughnessTexture), KF;
        return []
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          let KF = null,
            sF = null;
          if (IF instanceof pc ? (KF = IF._baseDiffuseRoughness, sF = IF._baseDiffuseRoughnessTexture) : IF instanceof Wc && (KF = IF.baseDiffuseRoughness, sF = IF.baseDiffuseRoughnessTexture), !KF) return void FF(cF);
          this._wasUsed = !0, cF.extensions = cF.extensions || {};
          const AF = {
            diffuseRoughnessFactor: KF,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(sF) ?? void 0
          };
          null !== AF.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(IF), cF.extensions[yA] = AF, FF(cF)
        }))
      }
    }
    let HA = !1;

    function OA() {
      HA || (HA = !0, TK.RegisterExtension(yA, (FF => new lA(FF))))
    }
    OA();
    const UA = "KHR_materials_openpbr";
    class hA {
      constructor() {
        this.name = UA, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(FF, cF, IF) {
        return new Promise((FF => {
          IF instanceof Wc && (this._wasUsed = !0, cF.extensions = cF.extensions || {}, cF.extensions[UA] = {}), FF(cF)
        }))
      }
    }
    let mA = !1;

    function nA() {
      mA || (mA = !0, TK.RegisterExtension(UA, (() => new hA)))
    }
    nA();
    const ZA = "KHR_texture_transform";
    class jA {
      constructor() {
        this.name = ZA, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(FF, cF, IF) {
        if (IF.vN() || Mc.l.Warn(`${FF}: "scene" is not defined for Babylon texture ${IF.name}!`), (0 !== IF.uAng || 0 !== IF.vAng) && (Mc.l.Warn(`${FF}: Texture ${IF.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== IF.uRotationCenter || 0 !== IF.vRotationCenter)) return;
        const KF = {};
        let sF = !1;
        if (0 === IF.uOffset && 0 === IF.vOffset || (KF.offset = [IF.uOffset, IF.vOffset], sF = !0), 1 === IF.uScale && 1 === IF.vScale || (KF.scale = [IF.uScale, IF.vScale], sF = !0), 0 !== IF.wAng) {
          if (0 !== IF.uRotationCenter || 0 !== IF.vRotationCenter) {
            if (IF.homogeneousRotationInUVTransform && IF.uScale !== IF.vScale) return void Mc.l.Warn(`${FF}: Texture ${IF.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${ZA}.`);
            Mc.l.Warn(`${FF}: Texture ${IF.name} with non-origin rotation center will be exported using an adjusted offset with ${ZA}.`), KF.offset = function(FF) {
              const {
                uOffset: cF,
                vOffset: IF,
                uRotationCenter: KF,
                vRotationCenter: sF,
                uScale: AF,
                vScale: uF,
                wAng: iF
              } = FF, bF = Math.cos(iF), oF = Math.sin(iF), rF = KF * AF, GF = sF * uF;
              return [cF + (rF * (1 - bF) + GF * oF), IF + (GF * (1 - bF) - rF * oF)]
            }(IF)
          }
          KF.rotation = -IF.wAng, sF = !0
        }
        0 !== IF.coordinatesIndex && (KF.texCoord = IF.coordinatesIndex, sF = !0), sF && (this._wasUsed = !0, cF.extensions || (cF.extensions = {}), cF.extensions[ZA] = KF)
      }
    }
    let NA = !1;

    function wA() {
      NA || (NA = !0, TK.RegisterExtension(ZA, (() => new jA)))
    }
    wA();
    var EA = IF(43507);
    const gA = "KHR_texture_basisu";
    class WA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = gA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      postExportTexture(FF, cF) {
        const IF = this._exporter._textures[cF.index],
          KF = IF.source;
        if (void 0 === KF) return;
        const sF = this._exporter._images[KF];
        "image/ktx2" === (sF.mimeType || (0, EA.h)(sF.uri)) && (IF.source = void 0, IF.extensions || (IF.extensions = {}), IF.extensions[gA] = {
          source: KF
        }, this._wasUsed = !0)
      }
    }
    let vA = !1;

    function Fu() {
      vA || (vA = !0, TK.RegisterExtension(gA, (FF => new WA(FF))))
    }
    Fu();
    const cu = "EXT_texture_webp";
    class Iu {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = cu, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      postExportTexture(FF, cF) {
        const IF = this._exporter._textures[cF.index],
          KF = IF.source;
        if (void 0 === KF) return;
        const sF = this._exporter._images[KF];
        "image/webp" === (sF.mimeType || (0, EA.h)(sF.uri)) && (IF.source = void 0, IF.extensions || (IF.extensions = {}), IF.extensions[cu] = {
          source: KF
        }, this._wasUsed = !0)
      }
    }
    let Ku = !1;

    function su() {
      Ku || (Ku = !0, TK.RegisterExtension(cu, (FF => new Iu(FF))))
    }
    su();
    const Au = "EXT_texture_avif";
    class uu {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = Au, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      postExportTexture(FF, cF) {
        const IF = this._exporter._textures[cF.index],
          KF = IF.source;
        if (void 0 === KF) return;
        const sF = this._exporter._images[KF];
        "image/avif" === (sF.mimeType || (0, EA.h)(sF.uri)) && (IF.source = void 0, IF.extensions || (IF.extensions = {}), IF.extensions[Au] = {
          source: KF
        }, this._wasUsed = !0)
      }
    }
    let iu = !1;

    function bu() {
      iu || (iu = !0, TK.RegisterExtension(Au, (FF => new uu(FF))))
    }
    bu();
    class ou {
      static CreateSTL(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          AF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          bF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const oF = function(FF, cF, IF) {
            const sF = [3 * FF[IF], 3 * FF[IF + 1], 3 * FF[IF + 2]],
              AF = [new KF.vY(cF[sF[0]], cF[sF[0] + 2], cF[sF[0] + 1]), new KF.vY(cF[sF[1]], cF[sF[1] + 2], cF[sF[1] + 1]), new KF.vY(cF[sF[2]], cF[sF[2] + 2], cF[sF[2] + 1])],
              uF = AF[0].subtract(AF[1]),
              iF = AF[2].subtract(AF[1]);
            return {
              v: AF,
              n: KF.vY.Cross(iF, uF).normalize()
            }
          },
          GF = function(FF, cF, IF, KF) {
            return cF = kF(FF, cF, IF.x, KF), cF = kF(FF, cF, IF.y, KF), kF(FF, cF, IF.z, KF)
          },
          kF = function(FF, cF, IF, KF) {
            return FF.setFloat32(cF, IF, KF), cF + 4
          },
          YF = function(FF) {
            if (iF) {
              let cF = FF;
              FF instanceof QF.b && (cF = FF.ZoF);
              const IF = cF.getVerticesData(rF.f.PositionKind, !0, !0);
              if (!IF) return [];
              const sF = KF.vY.Zero();
              let AF;
              for (AF = 0; AF < IF.length; AF += 3) KF.vY.TransformCoordinatesFromFloatsToRef(IF[AF], IF[AF + 1], IF[AF + 2], FF.computeWorldMatrix(!0), sF).toArray(IF, AF);
              return IF
            }
            return FF.getVerticesData(rF.f.PositionKind) || []
          };
        iF && (uF = !0);
        let zF = "",
          BF = 0,
          JF = 0;
        if (sF) {
          for (let IF = 0; IF < FF.length; IF++) {
            const cF = FF[IF].MuF();
            BF += cF ? cF.length / 3 : 0
          }
          const cF = new ArrayBuffer(84 + 50 * BF);
          zF = new DataView(cF), JF += 80, zF.setUint32(JF, BF, AF), JF += 4
        } else bF || (zF = "solid stlmesh\r\n");
        for (let KF = 0; KF < FF.length; KF++) {
          const cF = FF[KF];
          !sF && bF && (zF += "solid " + cF.name + "\r\n"), !uF && cF instanceof oK.e && cF.bakeCurrentTransformIntoVertices();
          const IF = YF(cF),
            iF = cF.MuF() || [];
          for (let FF = 0; FF < iF.length; FF += 3) {
            const cF = oF(iF, IF, FF);
            sF ? (JF = GF(zF, JF, cF.n, AF), JF = GF(zF, JF, cF.v[0], AF), JF = GF(zF, JF, cF.v[1], AF), JF = GF(zF, JF, cF.v[2], AF), JF += 2) : (zF += "\tfacet normal " + cF.n.x + " " + cF.n.y + " " + cF.n.z + "\r\n", zF += "\t\touter loop\r\n", zF += "\t\t\tvertex " + cF.v[0].x + " " + cF.v[0].y + " " + cF.v[0].z + "\r\n", zF += "\t\t\tvertex " + cF.v[1].x + " " + cF.v[1].y + " " + cF.v[1].z + "\r\n", zF += "\t\t\tvertex " + cF.v[2].x + " " + cF.v[2].y + " " + cF.v[2].z + "\r\n", zF += "\t\tendloop\r\n", zF += "\tendfacet\r\n")
          }!sF && bF && (zF += "endsolid " + name + "\r\n")
        }
        if (sF || bF || (zF += "endsolid stlmesh"), cF) {
          const FF = document.createElement("a"),
            cF = new Blob([zF], {
              type: "application/octet-stream"
            });
          FF.href = window.URL.createObjectURL(cF), FF.download = IF + ".stl", FF.click()
        }
        return zF
      }
    }

    function ru(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sF = [];
      for (let AF = 0; AF < FF.length / IF; AF++) {
        const uF = FF[AF * IF] * (KF ? -1 : 1),
          iF = FF[AF * IF + 1],
          bF = FF[AF * IF + 2];
        sF.push(`(${uF.toPrecision(cF.precision)}, ${iF.toPrecision(cF.precision)}, ${bF.toPrecision(cF.precision)})`)
      }
      return sF.join(", ")
    }

    function Gu(FF, cF) {
      const IF = [];
      for (let KF = 0; KF < FF.length / 2; KF++) {
        const sF = FF[2 * KF],
          AF = FF[2 * KF + 1];
        IF.push(`(${sF.toPrecision(cF.precision)}, ${(1-AF).toPrecision(cF.precision)})`)
      }
      return IF.join(", ")
    }

    function ku(FF, cF, IF, KF) {
      const sF = FF.getVerticesData(rF.f.PositionKind),
        AF = FF.getVerticesData(rF.f.NormalKind);
      if (sF && AF) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${IF}"\n\t\tint[] faceVertexCounts = [${function(FF){const cF=FF.MuF()?.length?FF.getTotalIndices():FF.getTotalVertices();return Array(cF/3).fill(3).join(", ")}(FF)}]\n\t\tint[] faceVertexIndices = [${function(FF){const cF=FF.MuF(),IF=cF?.length??FF.getTotalVertices(),KF=[];if(null!==cF)for(let sF=0;sF<IF;sF++)KF.push(cF[sF]);else for(let sF=0;sF<IF;sF++)KF.push(sF);return KF.join(", ")}(FF)}]\n\t\tnormal3f[] normals = [${ru(AF,cF,void 0,KF)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${ru(sF,cF,void 0,KF)}]\n        ${function(FF,cF){let IF="";for(let sF=0;sF<4;sF++){const KF=sF>0?sF:"",AF=FF.getVerticesData(rF.f.UVKind+(KF?KF+1:""));AF&&(IF+=`\n\t\ttexCoord2f[] primvars:st${KF} = [${Gu(AF,cF)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const KF=FF.getVerticesData(rF.f.ColorKind);return KF&&(IF+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        ru(KF, cF, KF.length / FF.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),IF}(FF,cF)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function Qu(FF, cF, IF, KF) {
      return `\n        def "Geometry"\n        {\n        ${ku(FF,cF,IF,KF)}\n        }\n        `
    }

    function Yu(FF) {
      let cF = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return cF += FF, fflate.strToU8(cF)
    }

    function zu(FF) {
      const cF = FF.m;
      return `( ${Bu(cF,0)}, ${Bu(cF,4)}, ${Bu(cF,8)}, ${Bu(cF,12)} )`
    }

    function Bu(FF, cF) {
      return `(${FF[cF+0]}, ${FF[cF+1]}, ${FF[cF+2]}, ${FF[cF+3]})`
    }

    function Ju(FF, cF) {
      const IF = "Object_" + FF.uniqueId,
        KF = zu(cF);
      return `def Xform "${IF}" (\n\tprepend references = @./geometries/Geometry_${FF.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${KF}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${FF.material.uniqueId}>\n}\n\n`
    }

    function Su(FF) {
      switch (FF) {
        case fF.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case fF.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case fF.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function Vu(FF) {
      return `(${FF.x}, ${FF.y})`
    }

    function tu(FF) {
      return `(${FF.r}, ${FF.g}, ${FF.b})`
    }

    function Ru(FF) {
      return "image/jpeg" === FF || "image/png" === FF
    }

    function pu(FF, cF, IF, sF, AF, uF) {
      const iF = FF.getInternalTexture().uniqueId + "_" + FF.invertY,
        oF = FF.mimeType || (0, bF.e)(FF.getInternalTexture()?.url ?? ""),
        rF = Ru(oF) ? oF : "image/png",
        GF = "image/jpeg" === rF ? "jpg" : "png";
      AF[iF] = {
        texture: FF,
        mimeType: rF,
        ext: GF
      };
      const kF = FF.coordinatesIndex > 0 ? "st" + FF.coordinatesIndex : "st",
        QF = new KF.Vector2(FF.uScale, FF.vScale),
        YF = new KF.Vector2(FF.uOffset, FF.vOffset),
        zF = FF.wAng,
        BF = Math.sin(zF),
        JF = Math.cos(zF);
      return YF.y = 1 - YF.y - QF.y, YF.x += BF * QF.x, YF.y += (1 - JF) * QF.y, `\n    def Shader "PrimvarReader_${IF}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${kF}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${IF}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${cF.uniqueId}/PrimvarReader_${IF}.outputs:result>\n        float inputs:rotation = ${(zF*(180/Math.PI)).toFixed(uF.precision)}\n        float2 inputs:scale = ${Vu(QF)}\n        float2 inputs:translation = ${Vu(YF)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${FF.uniqueId}_${IF}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${iF}.${GF}@\n        float2 inputs:st.connect = </Root/Materials/Material_${cF.uniqueId}/Transform2d_${IF}.outputs:result>\n        ${sF?"float4 inputs:scale = "+function(FF){return`(${FF.r}, ${FF.g}, ${FF.b}, 1.0)`}(sF):""}\n        token inputs:sourceColorSpace = "${FF.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${Su(FF.wrapU)}"\n        token inputs:wrapT = "${Su(FF.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${cF.needAlphaBlending()||cF.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function fu(FF, cF, IF) {
      const KF = "\t\t\t",
        sF = [],
        AF = [],
        {
          diffuseMap: uF,
          diffuse: iF,
          alphaCutOff: bF,
          emissiveMap: oF,
          emissive: rF,
          normalMap: GF,
          roughnessMap: kF,
          roughnessChannel: QF,
          roughness: YF,
          metalnessMap: zF,
          metalnessChannel: JF,
          metalness: SF,
          aoMap: VF,
          aoMapChannel: tF,
          aoMapIntensity: RF,
          alphaMap: pF,
          ior: fF,
          clearCoatEnabled: MF,
          clearCoat: eF,
          clearCoatMap: DF,
          clearCoatRoughness: LF,
          clearCoatRoughnessMap: CF
        } = function(FF) {
          const cF = {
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
          return FF instanceof AK.StandardMaterial ? {
            ...cF,
            diffuseMap: FF.diffuseTexture,
            diffuse: FF.diffuseColor,
            alphaCutOff: FF.alphaCutOff,
            emissiveMap: FF.emissiveTexture,
            emissive: FF.emissiveColor,
            roughness: 1,
            alphaMap: FF.opacityTexture
          } : FF instanceof pc ? {
            ...cF,
            diffuseMap: FF._albedoTexture,
            diffuse: FF._albedoColor,
            alphaCutOff: FF._alphaCutOff,
            emissiveMap: FF._emissiveTexture,
            emissive: FF._emissiveColor,
            normalMap: FF._bumpTexture,
            roughnessMap: FF._metallicTexture,
            roughnessChannel: FF._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: FF._roughness ?? 1,
            metalnessMap: FF._metallicTexture,
            metalnessChannel: FF._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: FF._metallic ?? 0,
            aoMap: FF._ambientTexture,
            aoMapChannel: FF._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: FF._ambientTextureStrength,
            alphaMap: FF._opacityTexture,
            ior: FF.subSurface.indexOfRefraction,
            clearCoatEnabled: FF.clearCoat.isEnabled,
            clearCoat: FF.clearCoat.intensity,
            clearCoatMap: FF.clearCoat.texture,
            clearCoatRoughness: FF.clearCoat.roughness,
            clearCoatRoughnessMap: FF.clearCoat.useRoughnessFromMainTexture ? FF.clearCoat.texture : FF.clearCoat.textureRoughness
          } : cF
        }(FF);
      return null !== uF ? (sF.push(`${KF}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${uF.uniqueId}_diffuse.outputs:rgb>`), FF.needAlphaBlending() ? sF.push(`${KF}float inputs:opacity.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${uF.uniqueId}_diffuse.outputs:a>`) : FF.needAlphaTesting() && (sF.push(`${KF}float inputs:opacity.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${uF.uniqueId}_diffuse.outputs:a>`), sF.push(`${KF}float inputs:opacityThreshold = ${bF}`)), AF.push(pu(uF, FF, "diffuse", iF, cF, IF))) : sF.push(`${KF}color3f inputs:diffuseColor = ${tu(iF||BF.Color3.White())}`), null !== oF ? (sF.push(`${KF}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${oF.uniqueId}_emissive.outputs:rgb>`), AF.push(pu(oF, FF, "emissive", rF, cF, IF))) : rF && rF.toLuminance() > 0 && sF.push(`${KF}color3f inputs:emissiveColor = ${tu(rF)}`), null !== GF && (sF.push(`${KF}normal3f inputs:normal.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${GF.uniqueId}_normal.outputs:rgb>`), AF.push(pu(GF, FF, "normal", null, cF, IF))), null !== VF && (sF.push(`${KF}float inputs:occlusion.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${VF.uniqueId}_occlusion.outputs:${tF}>`), AF.push(pu(VF, FF, "occlusion", new BF.Color3(RF, RF, RF), cF, IF))), null !== kF ? (sF.push(`${KF}float inputs:roughness.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${kF.uniqueId}_roughness.outputs:${QF}>`), AF.push(pu(kF, FF, "roughness", new BF.Color3(YF, YF, YF), cF, IF))) : sF.push(`${KF}float inputs:roughness = ${YF}`), null !== zF ? (sF.push(`${KF}float inputs:metallic.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${zF.uniqueId}_metallic.outputs:${JF}>`), AF.push(pu(zF, FF, "metallic", new BF.Color3(SF, SF, SF), cF, IF))) : sF.push(`${KF}float inputs:metallic = ${SF}`), null !== pF ? (sF.push(`${KF}float inputs:opacity.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${pF.uniqueId}_opacity.outputs:r>`), sF.push(`${KF}float inputs:opacityThreshold = 0.0001`), AF.push(pu(pF, FF, "opacity", null, cF, IF))) : sF.push(`${KF}float inputs:opacity = ${FF.alpha}`), MF && (null !== DF ? (sF.push(`${KF}float inputs:clearcoat.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${DF.uniqueId}_clearcoat.outputs:r>`), AF.push(pu(DF, FF, "clearcoat", new BF.Color3(eF, eF, eF), cF, IF))) : sF.push(`${KF}float inputs:clearcoat = ${eF}`), null !== CF ? (sF.push(`${KF}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${CF.uniqueId}_clearcoatRoughness.outputs:g>`), AF.push(pu(CF, FF, "clearcoatRoughness", new BF.Color3(LF, LF, LF), cF, IF))) : sF.push(`${KF}float inputs:clearcoatRoughness = ${LF}`)), sF.push(`${KF}float inputs:ior = ${fF}`), `\n\tdef Material "Material_${FF.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${sF.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${FF.uniqueId}/PreviewSurface.outputs:surface>\n\n${AF.join("\n")}\n\n\t}\n`
    }

    function Mu(FF) {
      FF.computeWorldMatrix(!0);
      const cF = FF.getWorldMatrix().clone(),
        IF = FF.vN().useRightHandedSystem;
      let KF = FF.material?._getEffectiveOrientation(FF) ?? FF.sideOrientation,
        uF = !IF,
        iF = FF.parent;
      for (; iF;) {
        if (dI(iF, IF) && null === iF.parent) {
          IF || (cF.multiplyToRef(iF.getWorldMatrix().invert(), cF), KF = KF === AF.c.ClockWiseSideOrientation ? AF.c.CounterClockWiseSideOrientation : AF.c.ClockWiseSideOrientation), uF = !1;
          break
        }
        iF = iF.parent
      }
      return cF.determinant() < 0 && sF.Tools.Warn(`Mesh ${FF.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: cF,
        windingOrder: KF === AF.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: uF
      }
    }
    async function eu(FF, cF, IF) {
      const AF = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...cF
      };
      "undefined" === typeof fflate && await sF.Tools.LoadScriptAsync(AF.fflateUrl);
      const uF = {};
      uF[AF.modelFileName] = null;
      let iF = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      iF += function(FF) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===FF.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${FF.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${FF.planeAnchoringAlignment}"`:""}\n            `
      }(AF);
      const bF = {};
      for (const KF of FF.meshes) {
        if (0 === KF.getTotalVertices()) continue;
        const FF = KF,
          cF = FF.geometry,
          oF = FF.material;
        if (!oF || !cF || IF && !IF(FF)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(oF.getClassName())) {
          const IF = "geometries/Geometry_" + cF.uniqueId + ".usda",
            {
              matrix: KF,
              windingOrder: sF,
              convertToRightHanded: rF
            } = Mu(FF);
          if (!(IF in uF)) {
            const FF = Qu(cF, AF, sF, rF);
            uF[IF] = Yu(FF)
          }
          oF.uniqueId in bF || (bF[oF.uniqueId] = oF), iF += Ju(FF, KF)
        } else sF.Tools.Warn("USDZExportAsync does not support this material type: " + oF.getClassName())
      }
      FF.activeCamera && AF.exportCamera && (iF += function(FF, cF) {
        const IF = "Camera_" + FF.uniqueId,
          sF = zu(KF.Matrix.RotationY(Math.PI).multiply(FF.getWorldMatrix()));
        if (FF.mode === fF.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${IF}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${sF}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${FF.minZ.toPrecision(cF.precision)}, ${FF.maxZ.toPrecision(cF.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(FF.orthoLeft||1)+Math.abs(FF.orthoRight||1))).toPrecision(cF.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(FF.orthoTop||1)+Math.abs(FF.orthoBottom||1))).toPrecision(cF.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const KF = FF.gY().getAspectRatio(FF),
            AF = cF.cameraSensorWidth || 35;
          return `def Camera "${IF}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${sF}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${FF.minZ.toPrecision(cF.precision)}, ${FF.maxZ.toPrecision(cF.precision)})\n\t\t\tfloat focalLength = ${(AF/(2*Math.tan(.5*FF.fov))).toPrecision(cF.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(AF*KF).toPrecision(cF.precision)}\n\t\t\tfloat verticalAperture = ${(AF/KF).toPrecision(cF.precision)}            \n\t\t}\n\t\n\t`
        }
      }(FF.activeCamera, AF)), iF += "\n            }\n        }";
      const oF = {};
      iF += function(FF, cF, IF) {
        const KF = [];
        for (const sF in FF) {
          const AF = FF[sF];
          KF.push(fu(AF, cF, IF))
        }
        return `\n    def "Materials"\n{\n${KF.join("")}\n}\n\n`
      }(bF, oF, AF), iF += "\n    }", uF[AF.modelFileName] = fflate.strToU8(iF);
      for (const KF in oF) {
        const {
          texture: FF,
          ext: cF,
          mimeType: IF
        } = oF[KF], sF = await JI(FF);
        if (sF && Ru(sF.mimeType) && sF.mimeType === IF) uF[`textures/Texture_${KF}.${cF}`] = new Uint8Array(sF.data);
        else {
          const sF = FF.getSize(),
            AF = await (0, tF.g)(FF),
            iF = await MF.DumpTools.DumpDataAsync(sF.width, sF.height, AF, IF, void 0, !1, !0);
          uF[`textures/Texture_${KF}.${cF}`] = new Uint8Array(iF).slice()
        }
      }
      let rF = 0;
      for (const KF in uF) {
        const FF = uF[KF];
        if (!FF) continue;
        rF += 34 + KF.length;
        const cF = 63 & rF;
        if (4 !== cF) {
          const IF = new Uint8Array(64 - cF);
          uF[KF] = [FF, {
            extra: {
              12345: IF
            }
          }]
        }
        rF = FF.length
      }
      return fflate.zipSync(uF, {
        level: 0
      })
    }
    var Du = IF(44473);
    class Lu {
      static Export(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (!FF || 0 === FF.bones.length) throw new Error("Invalid or empty skeleton provided");
        let KF = cF;
        cF && 0 !== cF.length || (KF = FF.animations.map((FF => FF.name)));
        let sF = null;
        for (const oF of KF) {
          const cF = FF.getAnimationRange(oF);
          cF && (sF = sF ? new Du.e("animation-range", Math.min(sF.from, cF.from), Math.max(sF.to, cF.to)) : cF)
        }
        if (!sF && (FF.animations.length > 0 && (sF = FF.getAnimationRange(FF.animations[0].name)), !sF)) throw new Error("No animation range found in skeleton");
        const AF = IF || 1 / (FF.animations[0]?.framePerSecond || 30),
          uF = this._BuildBoneHierarchy(FF, KF);
        let iF = 0;
        for (const oF of uF) oF.positionKeys.length > 0 && (iF = Math.max(iF, oF.positionKeys.length)), oF.rotationKeys.length > 0 && (iF = Math.max(iF, oF.rotationKeys.length));
        0 === iF && (iF = Math.floor((sF.to - sF.from) / AF) + 1);
        let bF = "";
        return bF += "HIERARCHY\n", bF += this._ExportHierarchy(uF, 0), bF += "MOTION\n", bF += `Frames: ${iF}\n`, bF += `Frame Time: ${AF.toFixed(6)}\n`, bF += this._ExportMotionData(uF, iF, 0, KF), bF
      }
      static _BuildBoneHierarchy(FF, cF) {
        const IF = new Map,
          KF = [];
        for (const sF of FF.bones) {
          const FF = {
            bone: sF,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          IF.set(sF, FF)
        }
        for (const sF of FF.bones) {
          const FF = IF.get(sF);
          if (sF.animations.length > 0)
            for (const IF of sF.animations) cF.includes(IF.name) && ("position" === IF.targetProperty ? (FF.hasPositionChannels = !0, FF.positionKeys.push(...IF.getKeys())) : "rotationQuaternion" === IF.targetProperty && (FF.hasRotationChannels = !0, FF.rotationKeys.push(...IF.getKeys())));
          if (sF.getParent()) {
            const cF = IF.get(sF.getParent());
            cF && cF.children.push(FF)
          } else KF.push(FF)
        }
        return KF
      }
      static _ExportHierarchy(FF, cF) {
        let IF = "";
        const KF = "    ".repeat(cF);
        for (const sF of FF) {
          const FF = sF.bone;
          if (this._IsEndSite(sF)) {
            IF += `${KF}End Site\n`, IF += `${KF}{\n`;
            const cF = this._GetBoneOffset(FF);
            IF += `${KF}    OFFSET ${cF.x.toFixed(6)} ${cF.y.toFixed(6)} ${cF.z.toFixed(6)}\n`, IF += `${KF}}\n`
          } else {
            IF += `${0===cF?"ROOT":`${KF}JOINT`} ${FF.name}\n`, IF += `${KF}{\n`;
            const AF = this._GetBoneOffset(FF);
            IF += `${KF}    OFFSET ${AF.x.toFixed(6)} ${AF.y.toFixed(6)} ${AF.z.toFixed(6)}\n`;
            const uF = [];
            sF.hasPositionChannels && uF.push("Xposition", "Yposition", "Zposition"), sF.hasRotationChannels && uF.push("Zrotation", "Xrotation", "Yrotation"), uF.length > 0 && (IF += `${KF}    CHANNELS ${uF.length} ${uF.join(" ")}\n`), sF.children.length > 0 && (IF += this._ExportHierarchy(sF.children, cF + 1)), IF += `${KF}}\n`
          }
        }
        return IF
      }
      static _IsEndSite(FF) {
        return 0 === FF.children.length
      }
      static _GetBoneOffset(FF) {
        try {
          if (!FF.getParent()) return FF.getRestMatrix().getTranslation();
          return FF.getLocalMatrix().getTranslation()
        } catch (cF) {
          return KF.vY.Zero()
        }
      }
      static _ExportMotionData(FF, cF, IF, KF) {
        let sF = "";
        for (let AF = 0; AF < cF; AF++) {
          const cF = [];
          this._CollectFrameValues(FF, AF + IF, cF, KF), sF += cF.map((FF => FF.toFixed(6))).join(" ") + "\n"
        }
        return sF
      }
      static _CollectFrameValues(FF, cF, IF, KF) {
        for (const sF of FF)
          if (!this._IsEndSite(sF)) {
            if (sF.hasPositionChannels) {
              const FF = this._GetPositionAtFrameIndex(sF.positionKeys, cF);
              IF.push(FF.x, FF.y, FF.z)
            }
            if (sF.hasRotationChannels) {
              const FF = this._GetRotationAtFrameIndex(sF.rotationKeys, cF),
                KF = this._QuaternionToEuler(FF);
              IF.push(KF.z, KF.x, KF.y)
            }
            sF.children.length > 0 && this._CollectFrameValues(sF.children, cF, IF, KF)
          }
      }
      static _GetPositionAtFrameIndex(FF, cF) {
        if (0 === FF.length) return KF.vY.Zero();
        return FF[Math.max(0, Math.min(cF, FF.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(FF, cF) {
        if (0 === FF.length) return KF.Quaternion.Identity();
        return FF[Math.max(0, Math.min(cF, FF.length - 1))].value.clone()
      }
      static _QuaternionToEuler(FF) {
        const cF = new KF.Matrix;
        FF.toRotationMatrix(cF);
        const IF = cF.m;
        let AF, uF, iF;
        const bF = Math.sqrt(IF[0] * IF[0] + IF[1] * IF[1]);
        return bF > PI.b ? (AF = Math.atan2(IF[6], IF[10]), uF = Math.atan2(-IF[2], bF), iF = Math.atan2(IF[1], IF[0])) : (AF = Math.atan2(-IF[9], IF[5]), uF = Math.atan2(-IF[2], bF), iF = 0), new KF.vY(sF.Tools.ToDegrees(AF), sF.Tools.ToDegrees(uF), sF.Tools.ToDegrees(iF))
      }
    }

    function Cu(FF) {
      return "string" === typeof FF?.name
    }
    const xu = Symbol("__xml:meta$__"),
      au = Symbol("__xml:name$__");

    function qu(FF, cF) {
      Object.prototype.hasOwnProperty.call(FF.metadata, xu) || (FF.metadata[xu] = []), FF.metadata[xu].push(cF)
    }

    function Pu(FF) {
      return (cF, IF) => {
        cF[au] = FF
      }
    }

    function Tu() {
      return (FF, cF) => qu(cF, {
        kind: "none",
        prop: String(cF.name),
        ignore: !0
      })
    }

    function du(FF) {
      return (cF, IF) => qu(IF, {
        kind: "attr",
        prop: String(IF.name),
        ...FF
      })
    }

    function Xu(FF) {
      return (cF, IF) => qu(IF, {
        kind: "elem",
        prop: String(IF.name),
        ...FF
      })
    }

    function yu(FF) {
      const cF = "function" === typeof FF ? FF : FF?.constructor,
        IF = cF?.[Symbol.metadata];
      if (!IF) return [];
      const KF = [];
      let sF = IF;
      for (; sF;) Object.prototype.hasOwnProperty.call(sF, xu) && KF.push(...sF[xu]), sF = Object.getPrototypeOf(sF);
      return KF
    }

    function lu(FF) {
      const cF = FF?.constructor?.[au];
      return cF || void 0
    }

    function Hu(FF) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(FF)
    }

    function Ou(FF) {
      if (Cu(FF)) return FF;
      const cF = (FF ?? "").trim();
      if (!cF) return {
        name: ""
      };
      const IF = cF.indexOf(":");
      if (-1 === IF) return {
        name: cF
      };
      if (-1 !== cF.indexOf(":", IF + 1)) return {
        name: cF
      };
      const KF = cF.slice(0, IF),
        sF = cF.slice(IF + 1);
      return Hu(KF) && Hu(sF) ? {
        ns: KF,
        name: sF
      } : {
        name: cF
      }
    }

    function Uu(FF, cF) {
      return cF ? `${cF}:${FF}` : FF
    }
    const hu = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      mu = Object.freeze({
        number: hu
      });

    function nu(FF) {
      const cF = FF?.eps ?? hu.eps;
      return {
        eps: cF,
        maxDecimalsCap: FF?.maxDecimalsCap ?? hu.maxDecimalsCap,
        trimTrailingZeros: FF?.trimTrailingZeros ?? hu.trimTrailingZeros,
        fixedDecimals: FF?.fixedDecimals,
        allowScientific: FF?.allowScientific ?? hu.allowScientific,
        snapNearZero: FF?.snapNearZero ?? hu.snapNearZero,
        zeroThreshold: FF?.zeroThreshold ?? cF,
        perAttributeEps: FF?.perAttributeEps
      }
    }

    function Zu(FF) {
      return {
        number: nu(FF?.number)
      }
    }
    class ju {
      constructor(FF) {
        if (this.o = FF, this._o = FF.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(FF) {
        if (!Number.isFinite(FF)) throw new Error(`Cannot format non-finite number: ${FF}`);
        const cF = this._o,
          IF = this._clampInt(cF.maxDecimalsCap ?? 15, 0, 20),
          KF = cF.trimTrailingZeros ?? !0,
          sF = cF.snapNearZero ?? !0,
          AF = cF.zeroThreshold ?? cF.eps,
          uF = 1 / cF.eps;
        let iF, bF = Math.round(FF * uF) / uF;
        if (Object.is(bF, -0) && (bF = 0), sF && Math.abs(bF) <= AF && (bF = 0), iF = void 0 !== cF.fixedDecimals ? this._clampInt(cF.fixedDecimals, 0, IF) : this._clampInt(Math.ceil(-Math.log10(cF.eps)), 0, IF), cF.allowScientific, 0 === iF) return String(Math.trunc(bF));
        let oF = bF.toFixed(iF);
        if (KF && void 0 === cF.fixedDecimals && (oF = oF.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(oF)) throw new Error(`Scientific notation not allowed in XML output: ${oF}`);
        return oF
      }
      _clampInt(FF, cF, IF) {
        return Number.isFinite(FF) ? (FF = Math.trunc(FF), Math.max(cF, Math.min(IF, FF))) : cF
      }
    }

    function Nu(FF) {
      return FF instanceof Date
    }

    function wu(FF) {
      return "string" === typeof FF
    }

    function Eu(FF) {
      return "string" === typeof FF || "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || Nu(FF)
    }

    function gu(FF) {
      return "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || Nu(FF)
    }
    class Wu {
      constructor(FF, cF) {
        this._ns = new Map, this._prefixCount = 0, this._builder = FF, this._format = Zu(cF), this._nFmt = new ju(this._format)
      }
      withNamespace() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        for (const KF of cF) this._assignNamespace(KF);
        return this
      }
      serialize(FF, cF) {
        if (!(cF = cF ?? lu(FF))) throw new Error("can not find name for given object");
        const IF = Ou(cF);
        IF.ns && this._assignNamespace(IF.ns, "xmlns"), this._gatherNamespaces(FF, new WeakSet);
        const KF = this._builder.ele(null, IF.name);
        for (const [sF, AF] of Array.from(this._ns.entries())) KF.att("xmlns", AF, sF);
        this._writeObjectContent(KF, FF, (new WeakSet).add(FF)), this._builder.end()
      }
      _writeObject(FF, cF, IF) {
        if (IF.has(cF)) return;
        if (IF.add(cF), Array.isArray(cF)) {
          for (const KF of cF) gu(KF) || (wu(KF) ? this._builder.text(KF) : this._writeObject(FF, KF, IF));
          return
        }
        const KF = lu(cF);
        if (!KF) return;
        const sF = Ou(KF),
          AF = this._getPrefix(sF),
          uF = Uu(sF.name, AF);
        FF.ele(null, uF), this._writeObjectContent(FF, cF, IF), this._builder.end()
      }
      _getPrefix(FF) {
        if (FF.ns) {
          const cF = this._ns.get(FF.ns.toLowerCase());
          if ("xmlns" !== cF) return cF
        }
      }
      _writeObjectContent(FF, cF, IF) {
        const KF = yu(cF) ?? [],
          sF = new Map;
        for (const uF of KF) {
          const FF = sF.get(uF.prop) ?? [];
          FF.push(uF), sF.set(uF.prop, FF)
        }
        const AF = Object.keys(cF).sort(((FF, cF) => {
          const IF = (sF.get(FF) ?? []).some((FF => "attr" === FF.kind));
          return IF === (sF.get(cF) ?? []).some((FF => "attr" === FF.kind)) ? 0 : IF ? -1 : 1
        }));
        for (const uF of AF) {
          const KF = cF[uF];
          if (null === KF || void 0 === KF) continue;
          const AF = sF.get(uF);
          if (AF) {
            if (AF.some((FF => !0 === FF.ignore || "none" === FF.kind))) continue;
            for (const cF of AF) {
              const IF = cF.name ?? cF.prop.toLowerCase();
              if (IF) switch (cF.kind) {
                case "attr": {
                  let sF = null;
                  if ("number" === typeof KF && this._nFmt && (sF = this._nFmt.toString(KF)), cF.formatter) {
                    sF = new cF.formatter(this._format).toString(KF)
                  }
                  if (sF = sF ?? KF.toString(), sF) {
                    const cF = Ou(IF),
                      KF = this._getPrefix(cF),
                      AF = Uu(cF.name, KF);
                    FF.att(null, AF, sF)
                  }
                  break
                }
              }
            }
          } else gu(KF) || (wu(KF) ? this._builder.text(KF) : this._writeObject(FF, KF, IF))
        }
      }
      _gatherNamespaces(FF, cF) {
        if (cF.has(FF)) return;
        if (cF.add(FF), Array.isArray(FF)) {
          for (const IF of FF) Eu(IF) || this._gatherNamespaces(IF, cF);
          return
        }
        const IF = lu(FF);
        IF && this._assignNamespace(IF);
        const KF = yu(FF) ?? [],
          sF = new Map;
        for (const uF of KF) {
          const FF = sF.get(uF.prop) ?? [];
          FF.push(uF), sF.set(uF.prop, FF)
        }
        const AF = [];
        for (const uF of Object.keys(FF)) {
          const cF = FF[uF];
          if (null === cF || void 0 === cF) continue;
          const IF = sF.get(uF);
          if (IF) {
            if (IF.some((FF => !0 === FF.ignore || "none" === FF.kind))) continue;
            for (const FF of IF) FF.name && this._assignNamespace(FF.name)
          }
          AF.push(cF)
        }
        for (const uF of AF) Eu(uF) || this._gatherNamespaces(uF, cF)
      }
      _assignNamespace(FF, cF) {
        const IF = Ou(FF);
        if (IF?.ns) {
          const FF = IF.ns.toLowerCase();
          this._ns.get(FF) || this._ns.set(FF, cF ?? this._buildNsPrefix(FF))
        } else if ("xmlns" === cF) {
          const FF = IF.name.toLowerCase();
          this._ns.get(FF) || this._ns.set(FF, cF ?? this._buildNsPrefix(FF))
        }
      }
      _buildNsPrefix(FF) {
        let cF, IF = !1;
        do {
          cF = "ns" + this._prefixCount++;
          for (const FF of Array.from(this._ns.values()))
            if (FF === cF) {
              IF = !0;
              break
            }
        } while (IF);
        return cF
      }
    }
    class vu {}
    var Fi;
    vu.OpenTag = "<", vu.CloseTag = ">", vu.Slash = "/", vu.Question = "?", vu.Quote = '"', vu.Equal = "=", vu.Space = " ", vu.Semicolon = ":", vu.Dec = "<?xml", vu.Xml = "xml", vu.Xmlns = "xmlns", vu.Xsi = "xsi", vu.VersionKeyword = "version", vu.EncodingKeyword = "encoding", vu.StandaloneKeyword = "standalone",
      function(FF) {
        FF[FF.Declaration = 0] = "Declaration", FF[FF.Tag = 1] = "Tag", FF[FF.Attribute = 2] = "Attribute", FF[FF.Text = 3] = "Text"
      }(Fi || (Fi = {}));
    class ci {
      constructor(FF) {
        this._ctxStack = [], this._d = 0, this._w = FF
      }
      dec(FF, cF, IF) {
        return this._w.write(vu.Dec), this._writeAttStr(vu.VersionKeyword, FF), cF && this._writeAttStr(vu.EncodingKeyword, cF), void 0 !== IF && this._writeAttStr(vu.StandaloneKeyword, IF ? "yes" : "no"), this._w.write(vu.Question, vu.CloseTag), this
      }
      att(FF, cF, IF) {
        const KF = this._peekContext();
        if (!KF) throw new Error("att() without open element");
        if (KF.closed) throw new Error(`att() after start tag closed for <${KF.name}>`);
        if (this._isXmlnsDecl(FF, cF)) {
          if (cF === vu.Xmlns) KF.defaultNs = IF, this._registerNamespace(KF, "", IF), this._writeAttStr(vu.Xmlns, IF);
          else if (FF) this._registerNamespace(KF, cF, IF), this._writeAttStr(`${FF}:${cF}`, IF);
          else {
            const FF = cF.slice(6);
            this._registerNamespace(KF, FF, IF), this._writeAttStr(cF, IF)
          }
          return KF.lastToken = Fi.Attribute, this
        }
        let sF = cF;
        if (FF) {
          sF = `${this._ensurePrefixDeclared(KF,FF)}:${cF}`
        }
        return KF.lastToken = Fi.Attribute, this._writeAttStr(sF, IF), this
      }
      ele(FF, cF) {
        const IF = this._peekContext();
        IF && this._closeOpenTagIfNeeded(IF);
        let KF = cF;
        if (FF) {
          KF = `${this._lookupPrefix(FF)??FF}:${cF}`
        }
        return this._pushContext(KF, ++this._d), this._w.write(vu.OpenTag, KF), this
      }
      text(FF) {
        const cF = this._peekContext();
        if (!cF) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(cF), cF.lastToken = Fi.Text, this._w.write(this._escText(FF)), this
      }
      end() {
        const FF = this._popContext();
        return FF && (this._d--, FF.closed ? this._w.write(vu.OpenTag, vu.Slash, FF.name, vu.CloseTag) : this._w.write(vu.Slash, vu.CloseTag)), this
      }
      _pushContext(FF, cF) {
        const IF = new ci.Context(FF, cF);
        return this._ctxStack.push(IF), IF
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
      _writeAttStr(FF, cF) {
        this._w.write(vu.Space, FF, vu.Equal, vu.Quote, this._escAttr(cF), vu.Quote)
      }
      _lookupPrefix(FF) {
        let cF = this._ctxStack.length - 1;
        if (cF >= 0)
          do {
            const IF = this._ctxStack[cF--],
              KF = IF.ns2prefix?.get(FF);
            if (KF) return KF
          } while (cF >= 0)
      }
      _escText(FF) {
        return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(FF) {
        return this._escText(FF).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(FF, cF) {
        if (FF) return FF === vu.Xmlns;
        const IF = cF.length,
          KF = vu.Xmlns.length;
        return IF >= KF && (cF.startsWith(vu.Xmlns) && (cF.length == KF || cF[KF] == vu.Semicolon))
      }
      _registerNamespace(FF, cF, IF) {
        if (cF === vu.Xml || cF === vu.Xmlns) throw new Error(`reserved prefix '${cF}'`);
        const KF = FF.prefix2ns.get(cF);
        if (KF && KF !== IF) throw new Error(`prefix '${cF}' already bound to a different namespace`);
        FF.ns2prefix.get(IF) || FF.ns2prefix.set(IF, cF), FF.prefix2ns.set(cF, IF)
      }
      _allocPrefix(FF) {
        let cF = 1;
        for (;;) {
          const IF = "ns" + cF++;
          if (!FF.prefix2ns.has(IF)) return IF
        }
      }
      _ensurePrefixDeclared(FF, cF) {
        const IF = this._lookupPrefix(cF);
        if (IF) return IF;
        if (FF.closed) throw new Error(`can not declare namespace after start tag closed for <${FF.name}>`);
        const KF = this._allocPrefix(FF);
        return this._writeAttStr(`${vu.Xmlns}:${KF}`, cF), this._registerNamespace(FF, KF, cF), KF
      }
      _closeOpenTagIfNeeded(FF) {
        FF.closed || (this._w.write(vu.CloseTag), FF.closed = !0)
      }
    }
    ci.Context = class {
      constructor(FF, cF) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = FF, this.depth = cF
      }
    };
    class Ii {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        if (0 === cF.length) return this;
        const KF = cF.join("");
        return this._chunks.push(KF), this.count += KF.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Ki {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = FF, this._opts = cF, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        if (0 === cF.length) return this;
        const KF = cF.join("");
        if (0 === KF.length) return this;
        this._pending += KF, this._pendingChars += KF.length;
        const sF = this._opts.flushChars ?? 65536;
        return this._pendingChars >= sF && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const FF = this._encoder.encode(this._pending);
        return this._sink.push(FF), this.count += FF.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const si = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Ai = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var ui, ii;
    ! function(FF) {
      FF.micron = "micron", FF.millimeter = "millimeter", FF.centimeter = "centimeter", FF.inch = "inch", FF.foot = "foot", FF.meter = "meter"
    }(ui || (ui = {})),
    function(FF) {
      FF.model = "model", FF.solidsupport = "solidsupport", FF.support = "support", FF.surface = "surface", FF.other = "other"
    }(ii || (ii = {}));
    const bi = "http://schemas.openxmlformats.org/package/2006/content-types",
      oi = "http://schemas.openxmlformats.org/package/2006/relationships";
    var ri;
    ! function(FF) {
      FF.Relationships = "application/vnd.openxmlformats-package.relationships+xml", FF.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", FF.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", FF.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", FF.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", FF.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", FF.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", FF.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", FF.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", FF.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", FF.Png = "image/png", FF.Jpeg = "image/jpeg", FF.Tiff = "image/tiff", FF.Xml = "application/xml"
    }(ri || (ri = {}));
    const Gi = "_rels/",
      ki = "3D/",
      Qi = "3dmodel.model",
      Yi = ".rels",
      zi = "[Content_Types].xml";
    class Bi {
      static IsKnown(FF) {
        return Bi.Known.has(FF)
      }
      static IsThreeDimModel(FF) {
        return FF === Bi.ThreeDimModel
      }
    }
    Bi.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", Bi.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", Bi.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", Bi.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", Bi.Known = new Set([Bi.ThreeDimModel, Bi.Thumbnail, Bi.PrintTicket, Bi.MustPreserve]);
    let Ji = (() => {
        let FF, cF, IF = [Pu({
            ns: bi,
            name: "Types"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.items = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfContentTypes"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      Si = (() => {
        let FF, cF, IF, KF, sF = [Pu({
            ns: bi,
            name: "Default"
          })],
          AF = [],
          uF = [],
          iF = [],
          bF = [],
          oF = [];
        cF = class {
          constructor(FF, cF) {
            this.ext = (0, eF.h)(this, uF, void 0), this.ct = ((0, eF.h)(this, iF), (0, eF.h)(this, bF, void 0)), (0, eF.h)(this, oF), this.ext = FF, this.ct = cF
          }
        };
        return (0, eF.i)(cF, "ThreeMfContentType"), (() => {
          const rF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: {
              ns: bi,
              name: "Extension"
            }
          })], KF = [du({
            name: {
              ns: bi,
              name: "ContentType"
            }
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: FF => "ext" in FF,
              get: FF => FF.ext,
              set: (FF, cF) => {
                FF.ext = cF
              }
            },
            metadata: rF
          }, uF, iF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: FF => "ct" in FF,
              get: FF => FF.ct,
              set: (FF, cF) => {
                FF.ct = cF
              }
            },
            metadata: rF
          }, bF, oF), (0, eF.f)(null, FF = {
            value: cF
          }, sF, {
            kind: "class",
            name: cF.name,
            metadata: rF
          }, null, AF), cF = FF.value, rF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rF
          }), (0, eF.h)(cF, AF)
        })(), cF
      })(),
      Vi = (() => {
        let FF, cF, IF = [Pu({
            ns: oi,
            name: "Relationships"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.items = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfRelationships"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      ti = (() => {
        let FF, cF, IF, KF, sF, AF = [Pu({
            ns: oi,
            name: "Relationship"
          })],
          uF = [],
          iF = [],
          bF = [],
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        cF = class {
          constructor(FF, cF, IF) {
            this.id = (0, eF.h)(this, iF, void 0), this.type = ((0, eF.h)(this, bF), (0, eF.h)(this, oF, void 0)), this.target = ((0, eF.h)(this, rF), (0, eF.h)(this, GF, void 0)), (0, eF.h)(this, kF), this.id = FF, this.type = cF, this.target = IF
          }
        };
        return (0, eF.i)(cF, "ThreeMfRelationship"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "Id"
          })], KF = [du({
            name: "Type"
          })], sF = [du({
            name: "Target"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: FF => "id" in FF,
              get: FF => FF.id,
              set: (FF, cF) => {
                FF.id = cF
              }
            },
            metadata: QF
          }, iF, bF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: FF => "type" in FF,
              get: FF => FF.type,
              set: (FF, cF) => {
                FF.type = cF
              }
            },
            metadata: QF
          }, oF, rF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: FF => "target" in FF,
              get: FF => FF.target,
              set: (FF, cF) => {
                FF.target = cF
              }
            },
            metadata: QF
          }, GF, kF), (0, eF.f)(null, FF = {
            value: cF
          }, AF, {
            kind: "class",
            name: cF.name,
            metadata: QF
          }, null, uF), cF = FF.value, QF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          }), (0, eF.h)(cF, uF)
        })(), cF
      })();
    class Ri {
      constructor(FF, cF, IF) {
        this.contentTypes = FF, this.relationships = cF, this.model = IF
      }
    }
    class fi {
      static Zero() {
        return new fi([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(FF) {
        this.values = FF
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class Mi {
      constructor(FF) {
        this.o = FF, this._f = new ju(FF)
      }
      toString(FF) {
        return FF.values.map((FF => this._f.toString(FF))).join(" ")
      }
    }
    let ei = (() => {
        let FF, cF, IF, KF, sF, AF = [Pu({
            ns: si,
            name: "model"
          })],
          uF = [],
          iF = [],
          bF = [],
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        cF = class {
          constructor() {
            this.unit = (0, eF.h)(this, iF, ui.millimeter), this.requiredextensions = ((0, eF.h)(this, bF), (0, eF.h)(this, oF, void 0)), this.recommendedextensions = ((0, eF.h)(this, rF), (0, eF.h)(this, GF, void 0)), this.metadata = (0, eF.h)(this, kF)
          }
        };
        return (0, eF.i)(cF, "ThreeMfModel"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "unit"
          })], KF = [du({
            name: "requiredextensions"
          })], sF = [du({
            name: "recommendedextensions"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: FF => "unit" in FF,
              get: FF => FF.unit,
              set: (FF, cF) => {
                FF.unit = cF
              }
            },
            metadata: QF
          }, iF, bF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: FF => "requiredextensions" in FF,
              get: FF => FF.requiredextensions,
              set: (FF, cF) => {
                FF.requiredextensions = cF
              }
            },
            metadata: QF
          }, oF, rF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: FF => "recommendedextensions" in FF,
              get: FF => FF.recommendedextensions,
              set: (FF, cF) => {
                FF.recommendedextensions = cF
              }
            },
            metadata: QF
          }, GF, kF), (0, eF.f)(null, FF = {
            value: cF
          }, AF, {
            kind: "class",
            name: cF.name,
            metadata: QF
          }, null, uF), cF = FF.value, QF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          })
        })(), cF.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, eF.h)(cF, uF), cF
      })(),
      Di = (() => {
        let FF, cF, IF, KF, sF, AF = [Pu({
            ns: si,
            name: "meta"
          })],
          uF = [],
          iF = [],
          bF = [],
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        cF = class {
          constructor(FF, cF, IF, KF) {
            this.name = (0, eF.h)(this, iF, void 0), this.preserve = ((0, eF.h)(this, bF), (0, eF.h)(this, oF, void 0)), this.type = ((0, eF.h)(this, rF), (0, eF.h)(this, GF, void 0)), this.value = (0, eF.h)(this, kF), this.name = FF, this.value = cF, this.preserve = IF, this.type = KF
          }
        };
        return (0, eF.i)(cF, "ThreeMfMeta"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "name"
          })], KF = [du({
            name: "preserve"
          })], sF = [du({
            name: "type"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, cF) => {
                FF.name = cF
              }
            },
            metadata: QF
          }, iF, bF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: FF => "preserve" in FF,
              get: FF => FF.preserve,
              set: (FF, cF) => {
                FF.preserve = cF
              }
            },
            metadata: QF
          }, oF, rF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: FF => "type" in FF,
              get: FF => FF.type,
              set: (FF, cF) => {
                FF.type = cF
              }
            },
            metadata: QF
          }, GF, kF), (0, eF.f)(null, FF = {
            value: cF
          }, AF, {
            kind: "class",
            name: cF.name,
            metadata: QF
          }, null, uF), cF = FF.value, QF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          }), (0, eF.h)(cF, uF)
        })(), cF
      })(),
      Li = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "metadatagroup"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfMetadataGroup"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      Ci = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "resources"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.object = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfResources"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      xi = (() => {
        let FF, cF, IF, KF, sF, AF, uF, iF, bF, oF = [Pu({
            ns: si,
            name: "object"
          })],
          rF = [],
          GF = [],
          kF = [],
          QF = [],
          YF = [],
          zF = [],
          BF = [],
          JF = [],
          SF = [],
          VF = [],
          tF = [],
          RF = [],
          pF = [],
          fF = [],
          MF = [];
        cF = class {
          constructor(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.model;
            this.id = (0, eF.h)(this, GF, void 0), this.type = ((0, eF.h)(this, kF), (0, eF.h)(this, QF, void 0)), this.thumbnail = ((0, eF.h)(this, YF), (0, eF.h)(this, zF, void 0)), this.partnumber = ((0, eF.h)(this, BF), (0, eF.h)(this, JF, void 0)), this.name = ((0, eF.h)(this, SF), (0, eF.h)(this, VF, void 0)), this.pid = ((0, eF.h)(this, tF), (0, eF.h)(this, RF, void 0)), this.pindex = ((0, eF.h)(this, pF), (0, eF.h)(this, fF, void 0)), this.metadatagroup = (0, eF.h)(this, MF), this.id = FF, this.type = cF
          }
        };
        return (0, eF.i)(cF, "ThreeMfObject"), (() => {
          const DF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "id"
          })], KF = [du({
            name: "type"
          })], sF = [du({
            name: "thumbnail"
          })], AF = [du({
            name: "partnumber"
          })], uF = [du({
            name: "name"
          })], iF = [du({
            name: "pid"
          })], bF = [du({
            name: "pindex"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: FF => "id" in FF,
              get: FF => FF.id,
              set: (FF, cF) => {
                FF.id = cF
              }
            },
            metadata: DF
          }, GF, kF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: FF => "type" in FF,
              get: FF => FF.type,
              set: (FF, cF) => {
                FF.type = cF
              }
            },
            metadata: DF
          }, QF, YF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: FF => "thumbnail" in FF,
              get: FF => FF.thumbnail,
              set: (FF, cF) => {
                FF.thumbnail = cF
              }
            },
            metadata: DF
          }, zF, BF), (0, eF.f)(null, null, AF, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: FF => "partnumber" in FF,
              get: FF => FF.partnumber,
              set: (FF, cF) => {
                FF.partnumber = cF
              }
            },
            metadata: DF
          }, JF, SF), (0, eF.f)(null, null, uF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, cF) => {
                FF.name = cF
              }
            },
            metadata: DF
          }, VF, tF), (0, eF.f)(null, null, iF, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: FF => "pid" in FF,
              get: FF => FF.pid,
              set: (FF, cF) => {
                FF.pid = cF
              }
            },
            metadata: DF
          }, RF, pF), (0, eF.f)(null, null, bF, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: FF => "pindex" in FF,
              get: FF => FF.pindex,
              set: (FF, cF) => {
                FF.pindex = cF
              }
            },
            metadata: DF
          }, fF, MF), (0, eF.f)(null, FF = {
            value: cF
          }, oF, {
            kind: "class",
            name: cF.name,
            metadata: DF
          }, null, rF), cF = FF.value, DF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: DF
          }), (0, eF.h)(cF, rF)
        })(), cF
      })(),
      ai = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "mesh"
          })],
          KF = [];
        cF = class {
          constructor(FF, cF) {
            this.vertices = FF ?? new qi, this.triangles = cF ?? new Ti
          }
        };
        return (0, eF.i)(cF, "ThreeMfMesh"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      qi = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "vertices"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfVertices"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      Pi = (() => {
        let FF, cF, IF, KF, sF, AF = [Pu({
            ns: si,
            name: "vertex"
          })],
          uF = [],
          iF = [],
          bF = [],
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        cF = class {
          constructor() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, eF.h)(this, iF, void 0), this.y = ((0, eF.h)(this, bF), (0, eF.h)(this, oF, void 0)), this.z = ((0, eF.h)(this, rF), (0, eF.h)(this, GF, void 0)), (0, eF.h)(this, kF), this.x = FF, this.y = cF, this.z = IF
          }
        };
        return (0, eF.i)(cF, "ThreeMfVertex"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "x"
          })], KF = [du({
            name: "y"
          })], sF = [du({
            name: "z"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: FF => "x" in FF,
              get: FF => FF.x,
              set: (FF, cF) => {
                FF.x = cF
              }
            },
            metadata: QF
          }, iF, bF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: FF => "y" in FF,
              get: FF => FF.y,
              set: (FF, cF) => {
                FF.y = cF
              }
            },
            metadata: QF
          }, oF, rF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: FF => "z" in FF,
              get: FF => FF.z,
              set: (FF, cF) => {
                FF.z = cF
              }
            },
            metadata: QF
          }, GF, kF), (0, eF.f)(null, FF = {
            value: cF
          }, AF, {
            kind: "class",
            name: cF.name,
            metadata: QF
          }, null, uF), cF = FF.value, QF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          }), (0, eF.h)(cF, uF)
        })(), cF
      })(),
      Ti = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "triangles"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfTriangles"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      di = (() => {
        let FF, cF, IF, KF, sF, AF, uF, iF, bF, oF = [Pu({
            ns: si,
            name: "triangle"
          })],
          rF = [],
          GF = [],
          kF = [],
          QF = [],
          YF = [],
          zF = [],
          BF = [],
          JF = [],
          SF = [],
          VF = [],
          tF = [],
          RF = [],
          pF = [],
          fF = [],
          MF = [];
        cF = class {
          constructor(FF, cF, IF) {
            this.v1 = (0, eF.h)(this, GF, void 0), this.v2 = ((0, eF.h)(this, kF), (0, eF.h)(this, QF, void 0)), this.v3 = ((0, eF.h)(this, YF), (0, eF.h)(this, zF, void 0)), this.p1 = ((0, eF.h)(this, BF), (0, eF.h)(this, JF, void 0)), this.p2 = ((0, eF.h)(this, SF), (0, eF.h)(this, VF, void 0)), this.p3 = ((0, eF.h)(this, tF), (0, eF.h)(this, RF, void 0)), this.pid = ((0, eF.h)(this, pF), (0, eF.h)(this, fF, void 0)), (0, eF.h)(this, MF), this.v1 = FF, this.v2 = cF, this.v3 = IF
          }
        };
        return (0, eF.i)(cF, "ThreeMfTriangle"), (() => {
          const DF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "v1"
          })], KF = [du({
            name: "v2"
          })], sF = [du({
            name: "v3"
          })], AF = [du({
            name: "p1"
          })], uF = [du({
            name: "p2"
          })], iF = [du({
            name: "p3"
          })], bF = [du({
            name: "pid"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: FF => "v1" in FF,
              get: FF => FF.v1,
              set: (FF, cF) => {
                FF.v1 = cF
              }
            },
            metadata: DF
          }, GF, kF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: FF => "v2" in FF,
              get: FF => FF.v2,
              set: (FF, cF) => {
                FF.v2 = cF
              }
            },
            metadata: DF
          }, QF, YF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: FF => "v3" in FF,
              get: FF => FF.v3,
              set: (FF, cF) => {
                FF.v3 = cF
              }
            },
            metadata: DF
          }, zF, BF), (0, eF.f)(null, null, AF, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: FF => "p1" in FF,
              get: FF => FF.p1,
              set: (FF, cF) => {
                FF.p1 = cF
              }
            },
            metadata: DF
          }, JF, SF), (0, eF.f)(null, null, uF, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: FF => "p2" in FF,
              get: FF => FF.p2,
              set: (FF, cF) => {
                FF.p2 = cF
              }
            },
            metadata: DF
          }, VF, tF), (0, eF.f)(null, null, iF, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: FF => "p3" in FF,
              get: FF => FF.p3,
              set: (FF, cF) => {
                FF.p3 = cF
              }
            },
            metadata: DF
          }, RF, pF), (0, eF.f)(null, null, bF, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: FF => "pid" in FF,
              get: FF => FF.pid,
              set: (FF, cF) => {
                FF.pid = cF
              }
            },
            metadata: DF
          }, fF, MF), (0, eF.f)(null, FF = {
            value: cF
          }, oF, {
            kind: "class",
            name: cF.name,
            metadata: DF
          }, null, rF), cF = FF.value, DF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: DF
          }), (0, eF.h)(cF, rF)
        })(), cF
      })(),
      Xi = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "components"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.component = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfComponents"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      yi = (() => {
        let FF, cF, IF, KF, sF = [Pu({
            ns: si,
            name: "component"
          })],
          AF = [],
          uF = [],
          iF = [],
          bF = [],
          oF = [];
        cF = class {
          constructor(FF, cF) {
            this.objectid = (0, eF.h)(this, uF, void 0), this.transform = ((0, eF.h)(this, iF), (0, eF.h)(this, bF, void 0)), (0, eF.h)(this, oF), this.objectid = FF, this.transform = cF
          }
        };
        return (0, eF.i)(cF, "ThreeMfComponent"), (() => {
          const rF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "objectid"
          })], KF = [du({
            name: "transform",
            formatter: Mi
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: FF => "objectid" in FF,
              get: FF => FF.objectid,
              set: (FF, cF) => {
                FF.objectid = cF
              }
            },
            metadata: rF
          }, uF, iF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: FF => "transform" in FF,
              get: FF => FF.transform,
              set: (FF, cF) => {
                FF.transform = cF
              }
            },
            metadata: rF
          }, bF, oF), (0, eF.f)(null, FF = {
            value: cF
          }, sF, {
            kind: "class",
            name: cF.name,
            metadata: rF
          }, null, AF), cF = FF.value, rF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rF
          }), (0, eF.h)(cF, AF)
        })(), cF
      })(),
      li = (() => {
        let FF, cF, IF, KF = [Pu({
            ns: si,
            name: "basematerials"
          })],
          sF = [],
          AF = [],
          uF = [];
        cF = class {
          constructor(FF) {
            this.id = (0, eF.h)(this, AF, void 0), this.base = ((0, eF.h)(this, uF), []), this.id = FF
          }
        };
        return (0, eF.i)(cF, "ThreeMfBaseMaterials"), (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "id"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: FF => "id" in FF,
              get: FF => FF.id,
              set: (FF, cF) => {
                FF.id = cF
              }
            },
            metadata: iF
          }, AF, uF), (0, eF.f)(null, FF = {
            value: cF
          }, KF, {
            kind: "class",
            name: cF.name,
            metadata: iF
          }, null, sF), cF = FF.value, iF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          }), (0, eF.h)(cF, sF)
        })(), cF
      })(),
      Hi = (() => {
        let FF, cF, IF, KF, sF = [Pu({
            ns: si,
            name: "base"
          })],
          AF = [],
          uF = [],
          iF = [],
          bF = [],
          oF = [];
        cF = class {
          constructor(FF, cF) {
            this.name = (0, eF.h)(this, uF, void 0), this.displaycolor = ((0, eF.h)(this, iF), (0, eF.h)(this, bF, void 0)), (0, eF.h)(this, oF), this.name = FF, this.displaycolor = cF
          }
        };
        return (0, eF.i)(cF, "ThreeMfBase"), (() => {
          const rF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "name"
          })], KF = [du({
            name: "displaycolor"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, cF) => {
                FF.name = cF
              }
            },
            metadata: rF
          }, uF, iF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: FF => "displaycolor" in FF,
              get: FF => FF.displaycolor,
              set: (FF, cF) => {
                FF.displaycolor = cF
              }
            },
            metadata: rF
          }, bF, oF), (0, eF.f)(null, FF = {
            value: cF
          }, sF, {
            kind: "class",
            name: cF.name,
            metadata: rF
          }, null, AF), cF = FF.value, rF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rF
          }), (0, eF.h)(cF, AF)
        })(), cF
      })(),
      Oi = (() => {
        let FF, cF, IF = [Pu({
            ns: si,
            name: "build"
          })],
          KF = [];
        cF = class {
          constructor() {
            this.item = []
          }
        };
        return (0, eF.i)(cF, "ThreeMfBuild"), (() => {
          const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, eF.f)(null, FF = {
            value: cF
          }, IF, {
            kind: "class",
            name: cF.name,
            metadata: sF
          }, null, KF), cF = FF.value, sF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sF
          }), (0, eF.h)(cF, KF)
        })(), cF
      })(),
      Ui = (() => {
        let FF, cF, IF, KF, sF, AF = [Pu({
            ns: si,
            name: "item"
          })],
          uF = [],
          iF = [],
          bF = [],
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        cF = class {
          constructor(FF, cF, IF) {
            this.objectid = (0, eF.h)(this, iF, void 0), this.transform = ((0, eF.h)(this, bF), (0, eF.h)(this, oF, void 0)), this.partnumber = ((0, eF.h)(this, rF), (0, eF.h)(this, GF, void 0)), this.metadatagroup = (0, eF.h)(this, kF), this.objectid = FF, this.transform = cF, this.partnumber = IF
          }
        };
        return (0, eF.i)(cF, "ThreeMfItem"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          IF = [du({
            name: "objectid"
          })], KF = [du({
            name: "transform",
            formatter: Mi
          })], sF = [du({
            name: "partnumber"
          })], (0, eF.f)(null, null, IF, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: FF => "objectid" in FF,
              get: FF => FF.objectid,
              set: (FF, cF) => {
                FF.objectid = cF
              }
            },
            metadata: QF
          }, iF, bF), (0, eF.f)(null, null, KF, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: FF => "transform" in FF,
              get: FF => FF.transform,
              set: (FF, cF) => {
                FF.transform = cF
              }
            },
            metadata: QF
          }, oF, rF), (0, eF.f)(null, null, sF, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: FF => "partnumber" in FF,
              get: FF => FF.partnumber,
              set: (FF, cF) => {
                FF.partnumber = cF
              }
            },
            metadata: QF
          }, GF, kF), (0, eF.f)(null, FF = {
            value: cF
          }, AF, {
            kind: "class",
            name: cF.name,
            metadata: QF
          }, null, uF), cF = FF.value, QF && Object.defineProperty(cF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          }), (0, eF.h)(cF, uF)
        })(), cF
      })();
    class mi {
      constructor(FF, cF) {
        this._object = new xi(FF, cF)
      }
      withName(FF) {
        return this._object.name = FF, this
      }
      withThumbnail(FF) {
        return this._object.thumbnail = FF, this
      }
      withProperty(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = FF, this._object.id = cF, this
      }
      build() {
        return this._object
      }
      reset(FF, cF) {
        this._object = new xi(FF, cF)
      }
    }
    class ni extends mi {
      constructor(FF) {
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.model), this._object.content = new Xi
      }
      withComponent(FF, cF) {
        return this._object.content.component.push(new yi(FF, cF)), this
      }
    }
    class Zi extends mi {
      constructor(FF) {
        super(FF, ii.model)
      }
      withPostProcessHandlers(FF, cF) {
        return this._vh = FF, this._th = cF, this
      }
      withData(FF) {
        return this._object.content = this._buildMesh(FF), this
      }
      withMaterial(FF, cF) {
        return this._object.pid = FF, this._object.pindex = cF, this
      }
      _buildMesh(FF) {
        const cF = this._buildVertices(FF.positions),
          IF = this._buildTriangle(FF.indices);
        return new ai(cF, IF)
      }
      _buildVertices(FF) {
        const cF = new qi;
        if (FF)
          for (let IF = 0; IF < FF.length;) {
            const KF = FF[IF++],
              sF = FF[IF++],
              AF = FF[IF++];
            let uF = new Pi(KF, sF, AF);
            this._vh && (uF = this._vh(uF)), cF.vertex.push(uF)
          }
        return cF
      }
      _buildTriangle(FF) {
        const cF = new Ti;
        if (FF)
          for (let IF = 0; IF < FF.length;) {
            const KF = FF[IF++],
              sF = FF[IF++],
              AF = FF[IF++];
            let uF = new di(KF, sF, AF);
            this._th && (uF = this._th(uF)), cF.triangle.push(uF)
          }
        return cF
      }
    }
    class ji {
      constructor(FF) {
        this._m = new li(FF)
      }
      withColor(FF, cF) {
        this._m.base = this._m.base ?? [];
        let IF = this._m.base.find((cF => cF.name.toLowerCase() === FF.toLowerCase()));
        return IF ? (IF.displaycolor = this._rgbaToHex(cF), this) : (IF = new Hi(FF, this._rgbaToHex(cF)), this._m.base.push(IF), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(FF) {
        const cF = FF => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(FF, 1 / 2.2)))),
          IF = cF(FF.r).toString(16).padStart(2, "0").toUpperCase(),
          KF = cF(FF.g).toString(16).padStart(2, "0").toUpperCase(),
          sF = cF(FF.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof FF.a) {
          return `#${IF}${KF}${sF}${Math.round(Math.min(255,Math.max(0,255*FF.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${IF}${KF}${sF}`
      }
    }
    class Ni {
      constructor() {
        this._model = new ei, this._objects = new Map
      }
      withMetaData(FF, cF, IF, KF) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Di(FF, cF, IF, KF)), this
      }
      withMaterial(FF) {
        return FF instanceof ji && (FF = FF.build()), FF && (this._model.resources = this._model.resources ?? new Ci, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(FF)), this
      }
      withMesh(FF) {
        return FF instanceof Zi && (FF = FF.build()), this._model.resources = this._model.resources ?? new Ci, this._model.resources.object.push(FF), this
      }
      withComponents(FF) {
        return FF instanceof ni && (FF = FF.build()), this._model.resources = this._model.resources ?? new Ci, this._model.resources.object.push(FF), this
      }
      withBuild(FF, cF, IF) {
        return this._model.build = this._model.build ?? new Oi, this._model.build.item?.push(new Ui(FF, cF, IF)), this
      }
      withUnit(FF) {
        return this._model.unit = FF, this
      }
      reset() {
        return this._model = new ei, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    Ni.KnownMetaSet = new Set(ei.KnownMeta.map((FF => FF.toLowerCase())));
    class wi {
      withContentType(FF) {
        this._cts || (this._cts = new Ji);
        const cF = this._cts.items;
        return cF.some((cF => cF.ext === FF.ext && cF.ct === FF.ct)) || cF.push(FF), this
      }
      withRelationship(FF) {
        this._rs || (this._rs = new Vi);
        const cF = this._rs.items;
        return cF.some((cF => cF.id === FF.id)) || cF.push(FF), this.withContentType(new Si("rels", ri.Relationships)), this
      }
      withModel(FF) {
        return FF instanceof Ni && (FF = FF.build()), this._m = FF, this.withContentType(new Si("model", ri.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const FF = `${ki}${Qi}`;
        if (!this._rs) {
          const cF = `/${FF}`;
          this.withRelationship(new ti("rel0", Bi.ThreeDimModel, cF))
        }
        return new Ri(this._cts, this._rs, this._m)
      }
    }
    class Ei {
      constructor(FF) {
        this._o = FF
      }
      get options() {
        return this._o
      }
      async serializeAsync(FF) {
        const cF = await this.ensureZipLibReadyAsync();
        if (!cF) return;
        const IF = cF.Zip,
          KF = cF.ZipDeflate;
        if (!IF || !KF) throw new Error("fflate Zip / ZipDeflate not available");
        const sF = function(FF, cF, IF) {
          const sF = new KF(cF, {
            level: 6
          });
          FF.add(sF);
          const AF = function(FF) {
              return {
                push: (cF, IF) => FF.push(cF, IF)
              }
            }(sF),
            uF = new Ki(AF),
            iF = new ci(uF).dec("1.0", "UTF-8");
          new Wu(iF).serialize(IF), uF.finish()
        };
        for (var AF = arguments.length, uF = new Array(AF > 1 ? AF - 1 : 0), iF = 1; iF < AF; iF++) uF[iF - 1] = arguments[iF];
        const bF = this.toDocument(...uF);
        if (!bF) return;
        const oF = new IF(FF);
        sF(oF, zi, bF.contentTypes), sF(oF, `${Gi}${Yi}`, bF.relationships), sF(oF, `${ki}${Qi}`, bF.model), oF.end()
      }
      toDocument() {
        const FF = (new Ni).withUnit(this._o?.unit ?? ui.millimeter);
        if (this.options.metadata)
          for (const sF in this.options.metadata) FF.withMetaData(sF, this.options.metadata[sF]);
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return (new wi).withModel(this.toModel(FF, ...IF)).build()
      }
    }
    class gi {
      static async SerializeToMemoryAsync(FF) {
        const cF = new Array;
        let IF = 0;
        for (var KF = arguments.length, sF = new Array(KF > 1 ? KF - 1 : 0), AF = 1; AF < KF; AF++) sF[AF - 1] = arguments[AF];
        if (await FF.serializeAsync((function(FF, KF, sF) {
            cF.push(KF), IF += KF.length
          }), ...sF), !IF) return;
        const uF = new Uint8Array(IF);
        let iF = 0;
        for (const bF of cF) uF.set(bF, iF), iF += bF.length;
        return uF
      }
    }
    class Wi {}
    Wi.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class vi {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = FF, this._to = cF, this._step = IF, this._i = FF
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const FF = this._i;
        return this._i += this._step, FF
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class Fb extends Ei {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...Fb.DefaultOptions,
          ...FF
        })
      }
      toModel(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        IF = IF.filter((FF => FF instanceof oK.e || FF instanceof QF.b));
        const sF = new vi,
          AF = FF,
          uF = new Map,
          iF = this.options.exportInstances ? [] : null;
        for (let bF = 0; bF < IF.length; bF++) {
          const FF = IF[bF];
          if (FF instanceof QF.b) {
            iF?.push(FF);
            continue
          }
          const cF = FF.name || `mesh${bF}`,
            KF = FF.getWorldMatrix(),
            oF = this._handleBabylonTo3mfMatrixTransformToRef(KF, fi.Zero()),
            rF = FF.dL;
          if (void 0 === rF) continue;
          const GF = 1 == rF.length;
          for (let IF = 0; IF < rF.length; IF++) {
            const KF = rF[IF],
              iF = this._extractSubMesh(FF, KF);
            if (iF) {
              const FF = GF ? `${cF}` : `${cF}_${IF}`,
                bF = new Zi(sF.next()).withData(iF).withName(FF).build();
              AF.withMesh(bF), AF.withBuild(bF.id, oF), uF.set(KF, bF)
            }
          }
        }
        if (iF && iF.length) {
          const FF = this._groupBy(iF, (FF => FF.ZoF));
          for (const [cF, IF] of Array.from(FF.entries()))
            if (IF && IF.length)
              for (let FF = 0; FF < IF.length; FF++) {
                const KF = IF[FF].getWorldMatrix(),
                  sF = cF.dL;
                for (let FF = 0; FF < sF.length; FF++) {
                  const cF = sF[FF],
                    IF = uF.get(cF);
                  IF && AF.withBuild(IF.id, this._handleBabylonTo3mfMatrixTransformToRef(KF, fi.Zero()))
                }
              }
        }
        return AF.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const FF = globalThis;
          return FF.fflate || await sF.Tools.LoadScriptAsync(Wi.FFLATEUrl), FF.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(FF, cF) {
        const IF = FF.MuF();
        if (!IF) return;
        const KF = FF.getVerticesData(Fb._PositionKind);
        if (!KF) return;
        if (0 == cF.indexStart && cF.indexCount == IF.length) return {
          positions: KF,
          indices: IF
        };
        const sF = cF.indexStart,
          AF = new Map,
          uF = [],
          iF = new Uint32Array(cF.indexCount);
        for (let bF = 0; bF < cF.indexCount; bF++) {
          const FF = IF[sF + bF];
          let cF = AF.get(FF);
          if (void 0 === cF) {
            cF = AF.size, AF.set(FF, cF);
            const IF = 3 * FF;
            uF.push(KF[IF], KF[IF + 1], KF[IF + 2])
          }
          iF[bF] = cF
        }
        return {
          positions: new Float32Array(uF),
          indices: iF
        }
      }
      _groupBy(FF, cF) {
        const IF = new Map;
        for (const KF of FF) {
          const FF = cF(KF),
            sF = IF.get(FF);
          sF ? sF.push(KF) : IF.set(FF, [KF])
        }
        return IF
      }
      _handleBabylonTo3mfMatrixTransformToRef(FF, cF) {
        const IF = FF.multiplyToRef(Fb._R_BJS_TO_3MF, lF.e.Zero()).m;
        return cF.values = [IF[0], IF[1], IF[2], IF[4], IF[5], IF[6], IF[8], IF[9], IF[10], IF[12], IF[13], IF[14]], cF
      }
    }
    Fb.DefaultOptions = {
      unit: ui.meter,
      exportInstances: !1
    }, Fb._PositionKind = "position", Fb._R_BJS_TO_3MF = lF.e.RotationX(Math.PI / 2).multiply(lF.e.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);