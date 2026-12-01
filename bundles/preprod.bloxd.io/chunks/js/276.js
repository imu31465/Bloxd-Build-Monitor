export const id = 276;
export const ids = [276, 281];
export const modules = {
  55234: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(55172),
      oF = pF(42807);
    let vF = !1;

    function WF() {
      vF || (vF = !0, oF.b.prototype._sphericalPolynomialTargetSize = 0, oF.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(oF.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = HF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((FF => {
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
  39503: (FF, jF, pF) => {
    pF.d(jF, {
      Color3: () => HF.e,
      b: () => HF.h
    });
    var HF = pF(39509);
    (0, HF.j)()
  },
  40065: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(40074);
    class oF {
      static GetPlanes(FF) {
        const jF = [];
        for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
        return oF.GetPlanesToRef(FF, jF), jF
      }
      static GetNearPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
      }
      static GetFarPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
      }
      static GetLeftPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
      }
      static GetRightPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
      }
      static GetTopPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
      }
      static GetBottomPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
      }
      static GetPlanesToRef(FF, jF) {
        oF.GetNearPlaneToRef(FF, jF[0]), oF.GetFarPlaneToRef(FF, jF[1]), oF.GetLeftPlaneToRef(FF, jF[2]), oF.GetRightPlaneToRef(FF, jF[3]), oF.GetTopPlaneToRef(FF, jF[4]), oF.GetBottomPlaneToRef(FF, jF[5])
      }
      static IsPointInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; pF++)
          if (jF[pF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40074: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(39410);
    class oF {
      constructor(FF, jF, pF, oF) {
        this.normal = new HF.q(FF, jF, pF), this.d = oF
      }
      RvF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jF = 0;
        return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
      }
      transform(FF) {
        const jF = oF._TmpMatrix;
        FF.invertToRef(jF);
        const pF = jF.m,
          HF = this.normal.x,
          vF = this.normal.y,
          WF = this.normal.z,
          tF = this.d,
          KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
          zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
          CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
          qF = HF * pF[12] + vF * pF[13] + WF * pF[14] + tF * pF[15];
        return new oF(KF, zF, CF, qF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, jF, pF) {
        const HF = jF.x - FF.x,
          oF = jF.y - FF.y,
          vF = jF.z - FF.z,
          WF = pF.x - FF.x,
          tF = pF.y - FF.y,
          KF = pF.z - FF.z,
          zF = oF * KF - vF * tF,
          CF = vF * WF - HF * KF,
          qF = HF * tF - oF * WF,
          gF = Math.sqrt(zF * zF + CF * CF + qF * qF);
        let iF;
        return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, jF) {
        return HF.q.Dot(this.normal, FF) <= jF
      }
      signedDistanceTo(FF) {
        return HF.q.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new oF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, jF, pF) {
        const HF = new oF(0, 0, 0, 0);
        return HF.copyFromPoints(FF, jF, pF), HF
      }
      static FromPositionAndNormal(FF, jF) {
        const pF = new oF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, jF, pF)
      }
      static FromPositionAndNormalToRef(FF, jF, pF) {
        return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, jF, pF) {
        const oF = -(jF.x * FF.x + jF.y * FF.y + jF.z * FF.z);
        return HF.q.Dot(pF, jF) + oF
      }
    }
    oF._TmpMatrix = HF.e.Identity()
  },
  39408: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Matrix: () => HF.e,
      Quaternion: () => HF.f,
      RegisterMathVector: () => HF.i,
      TmpVectors: () => HF.m,
      Vector2: () => HF.o,
      wl: () => HF.q,
      Vector4: () => HF.r
    });
    var HF = pF(39410);
    (0, HF.i)()
  },
  40411: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    class HF {
      constructor(FF, jF, pF, HF) {
        this.x = FF, this.y = jF, this.width = pF, this.height = HF
      }
      toGlobal(FF, jF) {
        return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
      }
      toGlobalToRef(FF, jF, pF) {
        return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
      }
      clone() {
        return new HF(this.x, this.y, this.width, this.height)
      }
    }
  },
  55172: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(42805),
      WF = pF(39416),
      tF = pF(39509);
    class KF {
      constructor(FF, jF, pF, HF) {
        this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
      }
    }
    class zF {
      static _NearestPow2Floor(FF) {
        return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(FF) {
        if (!FF.isCube) return null;
        FF.TE()?.Gl().flushFramebuffer();
        const jF = FF.getSize().width,
          pF = FF._sphericalPolynomialTargetSize,
          HF = pF > 0 ? this._NearestPow2Floor(pF) : 0,
          oF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
          vF = HF > 0 && HF < jF && oF,
          WF = vF ? Math.max(0, Math.round(Math.log2(jF / HF))) : 0,
          tF = vF ? Math.max(1, Math.floor(jF / Math.pow(2, WF))) : jF,
          KF = FF.readPixels(0, WF, void 0, !1),
          zF = FF.readPixels(1, WF, void 0, !1);
        let CF, qF;
        FF.isRenderTarget ? (CF = FF.readPixels(3, WF, void 0, !1), qF = FF.readPixels(2, WF, void 0, !1)) : (CF = FF.readPixels(2, WF, void 0, !1), qF = FF.readPixels(3, WF, void 0, !1));
        const gF = FF.readPixels(4, WF, void 0, !1),
          iF = FF.readPixels(5, WF, void 0, !1),
          lF = FF.gammaSpace,
          sF = HF > 0 && HF < jF && !vF;
        return new Promise((FF => {
          Promise.all([zF, KF, CF, qF, gF, iF]).then((pF => {
            let [oF, vF, WF, KF, zF, CF] = pF, qF = tF;
            if (sF) {
              const FF = 4;
              oF = this._DownsampleFace(oF, jF, HF, FF), vF = this._DownsampleFace(vF, jF, HF, FF), WF = this._DownsampleFace(WF, jF, HF, FF), KF = this._DownsampleFace(KF, jF, HF, FF), zF = this._DownsampleFace(zF, jF, HF, FF), CF = this._DownsampleFace(CF, jF, HF, FF), qF = HF
            }
            const gF = {
              size: qF,
              right: vF,
              left: oF,
              up: WF,
              down: KF,
              front: zF,
              back: CF,
              format: 5,
              type: oF instanceof Float32Array ? 1 : 0,
              gammaSpace: lF
            };
            FF(this.ConvertCubeMapToSphericalPolynomial(gF))
          }))
        }))
      }
      static _AreaElement(FF, jF) {
        return Math.atan2(FF * jF, Math.sqrt(FF * FF + jF * jF + 1))
      }
      static _DownsampleFace(FF, jF, pF, HF) {
        const oF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
          vF = pF * pF * HF,
          WF = new Float32Array(vF),
          tF = jF / pF,
          KF = 1 / (tF * tF);
        for (let CF = 0; CF < pF; CF++) {
          const FF = Math.floor(CF * tF),
            vF = Math.floor((CF + 1) * tF);
          for (let zF = 0; zF < pF; zF++) {
            const qF = Math.floor(zF * tF),
              gF = Math.floor((zF + 1) * tF),
              iF = (CF * pF + zF) * HF;
            for (let pF = 0; pF < HF; pF++) {
              let tF = 0;
              for (let WF = FF; WF < vF; WF++)
                for (let FF = qF; FF < gF; FF++) tF += oF[(WF * jF + FF) * HF + pF];
              WF[iF + pF] = tF * KF
            }
          }
        }
        if (FF instanceof Float32Array) return WF;
        const zF = new(0, FF.constructor)(vF);
        for (let CF = 0; CF < vF; CF++) zF[CF] = WF[CF] + .5 | 0;
        return zF
      }
      static ConvertCubeMapToSphericalPolynomial(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = jF > 0 ? this._NearestPow2Floor(jF) : 0;
        if (pF > 0 && FF.size > pF) {
          const jF = 5 === FF.format ? 4 : 3,
            HF = ["right", "left", "up", "down", "front", "back"],
            oF = {};
          for (const vF of HF) oF[vF] = this._DownsampleFace(FF[vF], FF.size, pF, jF);
          FF = {
            ...FF,
            ...oF,
            size: pF
          }
        }
        const HF = new vF.c;
        let KF = 0;
        const zF = 2 / FF.size,
          CF = zF,
          qF = .5 * zF,
          gF = qF - 1;
        for (let vF = 0; vF < 6; vF++) {
          const jF = this._FileFaces[vF],
            pF = FF[jF.name];
          let iF = gF;
          const lF = 5 === FF.format ? 4 : 3;
          for (let vF = 0; vF < FF.size; vF++) {
            let sF = gF;
            for (let CF = 0; CF < FF.size; CF++) {
              const gF = jF.worldAxisForFileX.scale(sF).add(jF.worldAxisForFileY.scale(iF)).add(jF.worldAxisForNormal);
              gF.normalize();
              const ZF = this._AreaElement(sF - qF, iF - qF) - this._AreaElement(sF - qF, iF + qF) - this._AreaElement(sF + qF, iF - qF) + this._AreaElement(sF + qF, iF + qF);
              let yF = pF[vF * FF.size * lF + CF * lF + 0],
                JF = pF[vF * FF.size * lF + CF * lF + 1],
                RF = pF[vF * FF.size * lF + CF * lF + 2];
              isNaN(yF) && (yF = 0), isNaN(JF) && (JF = 0), isNaN(RF) && (RF = 0), 0 === FF.type && (yF /= 255, JF /= 255, RF /= 255), FF.gammaSpace && (yF = Math.pow((0, oF.Clamp)(yF), WF.g), JF = Math.pow((0, oF.Clamp)(JF), WF.g), RF = Math.pow((0, oF.Clamp)(RF), WF.g));
              const DF = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const FF = Math.max(yF, JF, RF);
                if (FF > DF) {
                  const jF = DF / FF;
                  yF *= jF, JF *= jF, RF *= jF
                }
              } else yF = (0, oF.Clamp)(yF, 0, DF), JF = (0, oF.Clamp)(JF, 0, DF), RF = (0, oF.Clamp)(RF, 0, DF);
              const hF = new tF.e(yF, JF, RF);
              HF.addLight(gF, hF, ZF), KF += ZF, sF += zF
            }
            iF += CF
          }
        }
        const iF = 6 * (4 * Math.PI) / 6 / KF;
        return HF.scaleInPlace(iF), HF.convertIncidentRadianceToIrradiance(), HF.convertIrradianceToLambertianRadiance(), vF.f.FromHarmonics(HF)
      }
    }
    zF._FileFaces = [new KF("right", new HF.q(1, 0, 0), new HF.q(0, 0, -1), new HF.q(0, -1, 0)), new KF("left", new HF.q(-1, 0, 0), new HF.q(0, 0, 1), new HF.q(0, -1, 0)), new KF("up", new HF.q(0, 1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, 1)), new KF("down", new HF.q(0, -1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, -1)), new KF("front", new HF.q(0, 0, 1), new HF.q(1, 0, 0), new HF.q(0, -1, 0)), new KF("back", new HF.q(0, 0, -1), new HF.q(-1, 0, 0), new HF.q(0, -1, 0))], zF.MAX_HDRI_VALUE = 4096, zF.PRESERVE_CLAMPED_COLORS = !1
  },
  55030: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.j,
      e: () => HF.u
    });
    var HF = pF(42853);
    (0, HF.B)()
  },
  40227: (FF, jF, pF) => {
    function HF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const jF = 16 * Math.random() | 0;
        return ("x" === FF ? jF : 3 & jF | 8).toString(16)
      }))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  55212: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(55202),
      oF = pF(55217);
    class vF {
      static ExpandRGBDTexture(FF) {
        const jF = FF._texture;
        if (!jF || !FF.isRGBD) return;
        const oF = jF.Gl(),
          vF = oF.getCaps(),
          WF = jF.isReady;
        let tF = !1;
        vF.textureHalfFloatRender && vF.textureHalfFloatLinearFiltering ? (tF = !0, jF.type = 2) : vF.textureFloatRender && vF.textureFloatLinearFiltering && (tF = !0, jF.type = 1), tF && (jF.isReady = !1, jF._isRGBD = !1, jF.invertY = !1);
        const KF = async () => {
          const vF = oF.isWebGPU,
            WF = vF ? 1 : 0;
          jF.isReady = !1, vF ? await pF.e(676).then((() => pF(65847))) : await pF.e(658).then((() => pF(65850)));
          const tF = new HF.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, oF, !1, void 0, jF.type, void 0, null, !1, void 0, WF);
          tF.externalTextureSamplerBinding = !0;
          const KF = oF.createRenderTargetTexture(jF.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: jF.samplingMode,
            type: jF.type,
            format: 5
          });
          tF.onEffectCreatedObservable.addOnce((pF => {
            pF.executeWhenCompiled((() => {
              tF.onApply = FF => {
                FF._bindTexture("textureSampler", jF), FF.setFloat2("scale", 1, 1)
              }, FF.TE()?.postProcessManager.directRender([tF], KF, !0), oF.restoreDefaultFramebuffer(), oF._releaseTexture(jF), tF && tF.dispose(), KF._swapAndDie(jF), jF.isReady = !0
            }))
          }))
        };
        tF && (WF ? KF() : FF.onLoadObservable.addOnce(KF))
      }
      static async EncodeTextureToRGBD(FF, jF) {
        let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return jF.Gl().isWebGPU ? await pF.e(677).then((() => pF(65871))) : await pF.e(659).then((() => pF(65862))), await (0, oF.d)("rgbdEncode", FF, jF, HF, 1, 5)
      }
    }
  },
  65687: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      AsyncLoop: () => HF.e,
      RegisterTools: () => HF.h,
      Tools: () => HF.l,
      className: () => HF.m
    });
    var HF = pF(42910);
    (0, HF.h)()
  },
  55242: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    class HF {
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
        for (const jF of this._workerInfos)
          if (jF.idle) return this._execute(jF, FF), !0;
        return !1
      }
      _execute(FF, jF) {
        FF.idle = !1, FF.workerPromise.then((pF => {
          jF(pF, (() => {
            const jF = this._pendingActions.shift();
            jF ? this._execute(FF, jF) : FF.idle = !0
          }))
        }))
      }
    }
    class oF extends HF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.DefaultOptions;
        super([]), this._maxWorkers = FF, this._createWorkerAsync = jF, this._options = pF
      }
      push(FF) {
        if (!this._executeOnIdleWorker(FF))
          if (this._workerInfos.length < this._maxWorkers) {
            const jF = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(jF), this._execute(jF, FF)
          } else this._pendingActions.push(FF)
      }
      _execute(FF, jF) {
        FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((pF, HF) => {
          jF(pF, (() => {
            HF(), FF.idle && (FF.timeoutId = setTimeout((() => {
              FF.workerPromise.then((FF => {
                FF.terminate()
              }));
              const jF = this._workerInfos.indexOf(FF); - 1 !== jF && this._workerInfos.splice(jF, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    oF.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  65719: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      AbstractThreeMfSerializer: () => rt,
      BVHExporter: () => IW,
      ContentTypeFileName: () => Zt,
      DefaultXmlSerializerFormatOptions: () => GW,
      DefaultXmlSerializerNumberOptions: () => eW,
      EXT_lights_area: () => Jo,
      EXT_mesh_gpu_instancing: () => nH,
      EXT_texture_avif: () => tW,
      EXT_texture_webp: () => HW,
      GLTF2Export: () => VH,
      GLTFData: () => zF,
      GetXmlFieldMeta: () => dW,
      GetXmlName: () => nW,
      IsQualifiedName: () => MW,
      KHR_draco_mesh_compression: () => PH,
      KHR_interactivity: () => Co,
      KHR_lights_punctual: () => Wo,
      KHR_materials_anisotropy: () => bo,
      KHR_materials_clearcoat: () => mo,
      KHR_materials_coat: () => fo,
      KHR_materials_diffuse_roughness: () => nv,
      KHR_materials_diffuse_transmission: () => Ao,
      KHR_materials_dispersion: () => So,
      KHR_materials_emissive_strength: () => ro,
      KHR_materials_fuzz: () => iv,
      KHR_materials_ior: () => Fv,
      KHR_materials_iridescence: () => ov,
      KHR_materials_openpbr: () => ev,
      KHR_materials_sheen: () => Kv,
      KHR_materials_specular: () => yv,
      KHR_materials_transmission: () => hv,
      KHR_materials_unlit: () => Qv,
      KHR_materials_volume: () => Tv,
      KHR_materials_volume_scatter: () => av,
      KHR_texture_basisu: () => Nv,
      KHR_texture_transform: () => cv,
      Known3mfRelationshipTypes: () => yt,
      KnownI3mfContentType: () => qt,
      Matrix3d: () => Ot,
      MatrixFormatter: () => Yt,
      ModelFileName: () => lt,
      NumberFormatter: () => cW,
      OBJExport: () => WF,
      Object3dDirName: () => it,
      OpenXmlContentTypesNamespace: () => zt,
      OpenXmlRelationshipsNamespace: () => Ct,
      RegisterEXT_lights_area: () => Do,
      RegisterEXT_mesh_gpu_instancing: () => AH,
      RegisterEXT_texture_avif: () => zW,
      RegisterEXT_texture_webp: () => vW,
      RegisterKHR_draco_mesh_compression: () => Fo,
      RegisterKHR_interactivity: () => go,
      RegisterKHR_lights_punctual: () => Ko,
      RegisterKHR_materials_anisotropy: () => Yo,
      RegisterKHR_materials_clearcoat: () => Mo,
      RegisterKHR_materials_coat: () => Vo,
      RegisterKHR_materials_diffuse_roughness: () => Av,
      RegisterKHR_materials_diffuse_transmission: () => eo,
      RegisterKHR_materials_dispersion: () => co,
      RegisterKHR_materials_emissive_strength: () => Po,
      RegisterKHR_materials_fuzz: () => sv,
      RegisterKHR_materials_ior: () => pv,
      RegisterKHR_materials_iridescence: () => Wv,
      RegisterKHR_materials_openpbr: () => Sv,
      RegisterKHR_materials_sheen: () => Cv,
      RegisterKHR_materials_specular: () => Rv,
      RegisterKHR_materials_transmission: () => Ov,
      RegisterKHR_materials_unlit: () => Iv,
      RegisterKHR_materials_volume: () => xv,
      RegisterKHR_materials_volume_scatter: () => Ev,
      RegisterKHR_texture_basisu: () => jW,
      RegisterKHR_texture_transform: () => rv,
      RelationshipDirName: () => gt,
      RelationshipFileName: () => st,
      ResolveFormatOptions: () => wW,
      ResolveNumberOptions: () => SW,
      STLExport: () => CW,
      ST_ObjectType: () => Kt,
      ST_Unit: () => tt,
      StringXmlWriter: () => Ht,
      ThreeDimModelNamespace: () => vt,
      ThreeMf: () => kt,
      ThreeMfBase: () => Bt,
      ThreeMfBaseMaterials: () => nt,
      ThreeMfBuild: () => At,
      ThreeMfComponent: () => dt,
      ThreeMfComponents: () => Et,
      ThreeMfComponentsBuilder: () => Gt,
      ThreeMfContentType: () => Rt,
      ThreeMfContentTypes: () => Jt,
      ThreeMfDocument: () => bt,
      ThreeMfDocumentBuilder: () => ut,
      ThreeMfItem: () => Ut,
      ThreeMfMaterialBuilder: () => wt,
      ThreeMfMesh: () => Tt,
      ThreeMfMeshBuilder: () => St,
      ThreeMfMeta: () => Qt,
      ThreeMfMetadataGroup: () => mt,
      ThreeMfModel: () => Xt,
      ThreeMfModelBuilder: () => ct,
      ThreeMfObject: () => Mt,
      ThreeMfObjectBuilder: () => et,
      ThreeMfRelationship: () => ht,
      ThreeMfRelationships: () => Dt,
      ThreeMfResources: () => It,
      ThreeMfSerializer: () => FK,
      ThreeMfSerializerGlobalConfiguration: () => Pt,
      ThreeMfTriangle: () => Vt,
      ThreeMfTriangles: () => ft,
      ThreeMfVertex: () => xt,
      ThreeMfVertices: () => Lt,
      ToQualifiedString: () => UW,
      TokenType: () => jt,
      TriangleSetsNamespace: () => Wt,
      USDZExportAsync: () => QW,
      Utf8XmlWriterToBytes: () => ot,
      XmlAttr: () => VW,
      XmlBuilder: () => pt,
      XmlElem: () => EW,
      XmlIgnore: () => aW,
      XmlName: () => fW,
      XmlNameToParts: () => AW,
      XmlSerializer: () => NW,
      _ConvertToGLTFPBRMetallicRoughness: () => Xp,
      _SolveMetallic: () => Yp,
      __IGLTFExporterExtension: () => tF
    });
    var HF = pF(39408),
      oF = pF(65687),
      vF = pF(43073);
    class WF {
      static OBJ(FF, jF, pF, WF) {
        const tF = [];
        let KF = 1,
          zF = 1;
        jF && (pF || (pF = "mat"), tF.push("mtllib " + pF + ".mtl"));
        for (let CF = 0; CF < FF.length; CF++) {
          const pF = FF[CF],
            qF = pF.name || `mesh${CF}}`;
          tF.push(`o ${qF}`);
          let gF = null;
          if (WF) {
            const FF = pF.computeWorldMatrix(!0);
            gF = new HF.Matrix, FF.invertToRef(gF), pF.bakeTransformIntoVertices(FF)
          }
          if (jF) {
            const FF = pF.material;
            FF && tF.push("usemtl " + FF.id)
          }
          const iF = pF.geometry;
          if (!iF) {
            oF.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const lF = iF.getVerticesData("position"),
            sF = iF.getVerticesData("normal"),
            ZF = iF.getVerticesData("uv"),
            yF = iF.DvF();
          let JF = 0,
            RF = 0;
          if (!lF || !yF) {
            oF.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const DF = FF[0].TE().useRightHandedSystem ? 1 : -1;
          for (let FF = 0; FF < lF.length; FF += 3) tF.push("v " + lF[FF] * DF + " " + lF[FF + 1] + " " + lF[FF + 2]), JF++;
          if (null != sF)
            for (let FF = 0; FF < sF.length; FF += 3) tF.push("vn " + sF[FF] * DF + " " + sF[FF + 1] + " " + sF[FF + 2]);
          if (null != ZF)
            for (let FF = 0; FF < ZF.length; FF += 2) tF.push("vt " + ZF[FF] + " " + ZF[FF + 1]), RF++;
          const hF = ["", "", ""],
            bF = (pF.material || pF.TE().defaultMaterial)._getEffectiveOrientation(pF),
            [OF, YF] = bF === vF.d.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let FF = 0; FF < yF.length; FF += 3) {
            const jF = [String(yF[FF] + KF), String(yF[FF + OF] + KF), String(yF[FF + YF] + KF)],
              pF = [String(yF[FF] + zF), String(yF[FF + OF] + zF), String(yF[FF + YF] + zF)],
              HF = jF,
              oF = null != ZF ? pF : hF,
              vF = null != sF ? jF : hF;
            tF.push("f " + HF[0] + "/" + oF[0] + "/" + vF[0] + " " + HF[1] + "/" + oF[1] + "/" + vF[1] + " " + HF[2] + "/" + oF[2] + "/" + vF[2])
          }
          WF && gF && pF.bakeTransformIntoVertices(gF), KF += JF, zF += RF
        }
        return tF.join("\n")
      }
      static MTL(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const pF = [],
          HF = FF.material;
        pF.push("newmtl " + jF), pF.push("  Ns " + HF.specularPower.toFixed(4)), pF.push("  Ni 1.5000"), pF.push("  d " + HF.alpha.toFixed(4)), pF.push("  Tr 0.0000"), pF.push("  Tf 1.0000 1.0000 1.0000"), pF.push("  illum 2"), pF.push("  Ka " + HF.ambientColor.r.toFixed(4) + " " + HF.ambientColor.g.toFixed(4) + " " + HF.ambientColor.b.toFixed(4)), pF.push("  Kd " + HF.diffuseColor.r.toFixed(4) + " " + HF.diffuseColor.g.toFixed(4) + " " + HF.diffuseColor.b.toFixed(4)), pF.push("  Ks " + HF.specularColor.r.toFixed(4) + " " + HF.specularColor.g.toFixed(4) + " " + HF.specularColor.b.toFixed(4)), pF.push("  Ke " + HF.emissiveColor.r.toFixed(4) + " " + HF.emissiveColor.g.toFixed(4) + " " + HF.emissiveColor.b.toFixed(4));
        HF.ambientTexture && pF.push("  map_Ka " + HF.ambientTexture.name), HF.diffuseTexture && pF.push("  map_Kd " + HF.diffuseTexture.name), HF.specularTexture && pF.push("  map_Ks " + HF.specularTexture.name), HF.bumpTexture && pF.push("  map_bump -imfchan z " + HF.bumpTexture.name), HF.opacityTexture && pF.push("  map_d " + HF.opacityTexture.name);
        return pF.join("\n")
      }
    }
    var tF = 0,
      KF = pF(55030);
    class zF {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const FF in this.files) {
          const jF = this.files[FF],
            pF = new Blob([jF], {
              type: (0, KF.b)(FF)
            });
          oF.Tools.Download(pF, FF)
        }
      }
    }
    var CF = pF(43764),
      qF = pF(43708),
      gF = pF(55021),
      iF = pF(43720),
      lF = pF(42626),
      sF = pF(39427),
      ZF = pF(39503),
      yF = pF(39433);
    const JF = yF.HighestCommonFactor,
      RF = {
        ...yF,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: JF
      };
    var DF = pF(55217),
      hF = pF(43743),
      bF = pF(54981),
      OF = pF(54988),
      YF = pF(55228);
    (0, YF.RegisterDumpTools)();
    var XF = pF(42813),
      QF = pF(42815),
      mF = pF(41093),
      IF = pF(42920),
      MF = pF(43248),
      TF = pF(55212);
    let LF = 0;
    const xF = (FF, jF, pF, HF) => {
        if (!FF[pF]) {
          const oF = FF.useDelayedTextureLoading;
          FF.useDelayedTextureLoading = !1;
          const vF = FF._blockEntityCollection;
          FF._blockEntityCollection = !1;
          const WF = MF.g.CreateFromBase64String(jF, HF + LF++, FF, !0, !1, MF.g.BILINEAR_SAMPLINGMODE);
          FF._blockEntityCollection = vF;
          const tF = FF.Gl().getLoadedTexturesCache(),
            KF = tF.indexOf(WF.getInternalTexture()); - 1 !== KF && tF.splice(KF, 1), WF.isRGBD = !0, WF.wrapU = MF.g.CLAMP_ADDRESSMODE, WF.wrapV = MF.g.CLAMP_ADDRESSMODE, FF[pF] = WF, FF.useDelayedTextureLoading = oF, TF.c.ExpandRGBDTexture(WF);
          const zF = FF.Gl().el.add((() => {
            WF.isRGBD = !0;
            const jF = FF.onBeforeRenderObservable.add((() => {
              WF.isReady() && (FF.onBeforeRenderObservable.remove(jF), TF.c.ExpandRGBDTexture(WF))
            }))
          }));
          FF.aE.add((() => {
            FF.Gl().el.remove(zF)
          }))
        }
        return FF[pF]
      },
      fF = FF => xF(FF, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      aF = FF => xF(FF, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      VF = FF => xF(FF, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var EF = pF(42907),
      dF = pF(39410),
      nF = pF(42944),
      BF = pF(43071),
      AF = pF(43145);
    class UF extends BF.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let eF = (() => {
      var FF, jF, pF, HF, oF, vF, WF, tF, KF, zF;
      let CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF = AF.d,
        DF = [],
        hF = [],
        bF = [],
        OF = [],
        YF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [];
      return FF = class extends RF {
        get useEnergyConservation() {
          return (0, XF.b)(this, jF, "f")
        }
        set useEnergyConservation(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, XF.b)(this, pF, "f")
        }
        set useSmithVisibilityHeightCorrelated(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get useSphericalHarmonics() {
          return (0, XF.b)(this, HF, "f")
        }
        set useSphericalHarmonics(FF) {
          (0, XF.e)(this, HF, FF, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, XF.b)(this, oF, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(FF) {
          (0, XF.e)(this, oF, FF, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, XF.b)(this, vF, "f")
        }
        set mixIblRadianceWithIrradiance(FF) {
          (0, XF.e)(this, vF, FF, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, XF.b)(this, WF, "f")
        }
        set useLegacySpecularEnergyConservation(FF) {
          (0, XF.e)(this, WF, FF, "f")
        }
        get baseDiffuseModel() {
          return (0, XF.b)(this, tF, "f")
        }
        set baseDiffuseModel(FF) {
          (0, XF.e)(this, tF, FF, "f")
        }
        get dielectricSpecularModel() {
          return (0, XF.b)(this, KF, "f")
        }
        set dielectricSpecularModel(FF) {
          (0, XF.e)(this, KF, FF, "f")
        }
        get conductorSpecularModel() {
          return (0, XF.b)(this, zF, "f")
        }
        set conductorSpecularModel(FF) {
          (0, XF.e)(this, zF, FF, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(CF) {
          let qF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(CF, "PBRBRDF", 90, new UF, qF), this._useEnergyConservation = FF.DEFAULT_USE_ENERGY_CONSERVATION, jF.set(this, (0, XF.k)(this, DF, FF.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, XF.k)(this, hF), FF.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), pF.set(this, (0, XF.k)(this, bF, FF.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, XF.k)(this, OF), FF.DEFAULT_USE_SPHERICAL_HARMONICS), HF.set(this, (0, XF.k)(this, YF, FF.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, XF.k)(this, mF), FF.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), oF.set(this, (0, XF.k)(this, IF, FF.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, XF.k)(this, MF), FF.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), vF.set(this, (0, XF.k)(this, TF, FF.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, XF.k)(this, LF), FF.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), WF.set(this, (0, XF.k)(this, xF, FF.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, XF.k)(this, fF), FF.DEFAULT_DIFFUSE_MODEL), tF.set(this, (0, XF.k)(this, aF, FF.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, XF.k)(this, VF), FF.DEFAULT_DIELECTRIC_SPECULAR_MODEL), KF.set(this, (0, XF.k)(this, EF, FF.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, XF.k)(this, dF), FF.DEFAULT_CONDUCTOR_SPECULAR_MODEL), zF.set(this, (0, XF.k)(this, nF, FF.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, XF.k)(this, BF), this._internalMarkAllSubMeshesAsMiscDirty = CF._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(FF) {
          FF.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, FF.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, FF.SPHERICAL_HARMONICS = this._useSphericalHarmonics, FF.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, FF.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, FF.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, FF.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, FF.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, FF.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, oF = new WeakMap, vF = new WeakMap, WF = new WeakMap, tF = new WeakMap, KF = new WeakMap, zF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(RF[Symbol.metadata] ?? null) : void 0;
        CF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], qF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], gF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], iF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], lF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], sF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], ZF = [(0, QF.I)("baseDiffuseModel"), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], yF = [(0, QF.I)("dielectricSpecularModel"), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], JF = [(0, QF.I)("conductorSpecularModel"), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], (0, XF.i)(FF, null, CF, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: FF => "useEnergyConservation" in FF,
            get: FF => FF.useEnergyConservation,
            set: (FF, jF) => {
              FF.useEnergyConservation = jF
            }
          },
          metadata: jF
        }, DF, hF), (0, XF.i)(FF, null, qF, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSmithVisibilityHeightCorrelated" in FF,
            get: FF => FF.useSmithVisibilityHeightCorrelated,
            set: (FF, jF) => {
              FF.useSmithVisibilityHeightCorrelated = jF
            }
          },
          metadata: jF
        }, bF, OF), (0, XF.i)(FF, null, gF, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSphericalHarmonics" in FF,
            get: FF => FF.useSphericalHarmonics,
            set: (FF, jF) => {
              FF.useSphericalHarmonics = jF
            }
          },
          metadata: jF
        }, YF, mF), (0, XF.i)(FF, null, iF, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSpecularGlossinessInputEnergyConservation" in FF,
            get: FF => FF.useSpecularGlossinessInputEnergyConservation,
            set: (FF, jF) => {
              FF.useSpecularGlossinessInputEnergyConservation = jF
            }
          },
          metadata: jF
        }, IF, MF), (0, XF.i)(FF, null, lF, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: FF => "mixIblRadianceWithIrradiance" in FF,
            get: FF => FF.mixIblRadianceWithIrradiance,
            set: (FF, jF) => {
              FF.mixIblRadianceWithIrradiance = jF
            }
          },
          metadata: jF
        }, TF, LF), (0, XF.i)(FF, null, sF, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLegacySpecularEnergyConservation" in FF,
            get: FF => FF.useLegacySpecularEnergyConservation,
            set: (FF, jF) => {
              FF.useLegacySpecularEnergyConservation = jF
            }
          },
          metadata: jF
        }, xF, fF), (0, XF.i)(FF, null, ZF, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseDiffuseModel" in FF,
            get: FF => FF.baseDiffuseModel,
            set: (FF, jF) => {
              FF.baseDiffuseModel = jF
            }
          },
          metadata: jF
        }, aF, VF), (0, XF.i)(FF, null, yF, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: FF => "dielectricSpecularModel" in FF,
            get: FF => FF.dielectricSpecularModel,
            set: (FF, jF) => {
              FF.dielectricSpecularModel = jF
            }
          },
          metadata: jF
        }, EF, dF), (0, XF.i)(FF, null, JF, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: FF => "conductorSpecularModel" in FF,
            get: FF => FF.conductorSpecularModel,
            set: (FF, jF) => {
              FF.conductorSpecularModel = jF
            }
          },
          metadata: jF
        }, nF, BF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF.DEFAULT_USE_ENERGY_CONSERVATION = !0, FF.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, FF.DEFAULT_USE_SPHERICAL_HARMONICS = !0, FF.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, FF.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, FF.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, FF.DEFAULT_DIFFUSE_MODEL = 0, FF.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, FF.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, FF
    })();
    var GF = pF(43059),
      SF = pF(39509),
      wF = pF(43064),
      cF = pF(42922),
      uF = pF(43129),
      rF = pF(43127),
      kF = pF(43131),
      PF = pF(43115);
    class NF extends BF.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let Fj = (() => {
      var FF, jF, pF, HF, oF, vF, WF, tF, KF, zF;
      let CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF = AF.d,
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [],
        UF = [],
        eF = [],
        GF = [],
        wF = [],
        cF = [],
        uF = [],
        kF = [],
        Fj = [],
        jj = [],
        pj = [],
        Hj = [],
        oj = [],
        vj = [],
        Wj = [],
        tj = [];
      return FF = class extends YF {
        get isEnabled() {
          return (0, XF.b)(this, jF, "f")
        }
        set isEnabled(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        get indexOfRefraction() {
          return (0, XF.b)(this, pF, "f")
        }
        set indexOfRefraction(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get texture() {
          return (0, XF.b)(this, HF, "f")
        }
        set texture(FF) {
          (0, XF.e)(this, HF, FF, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, XF.b)(this, oF, "f")
        }
        set useRoughnessFromMainTexture(FF) {
          (0, XF.e)(this, oF, FF, "f")
        }
        get textureRoughness() {
          return (0, XF.b)(this, vF, "f")
        }
        set textureRoughness(FF) {
          (0, XF.e)(this, vF, FF, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, XF.b)(this, WF, "f")
        }
        set remapF0OnInterfaceChange(FF) {
          (0, XF.e)(this, WF, FF, "f")
        }
        get bumpTexture() {
          return (0, XF.b)(this, tF, "f")
        }
        set bumpTexture(FF) {
          (0, XF.e)(this, tF, FF, "f")
        }
        get isTintEnabled() {
          return (0, XF.b)(this, KF, "f")
        }
        set isTintEnabled(FF) {
          (0, XF.e)(this, KF, FF, "f")
        }
        get tintTexture() {
          return (0, XF.b)(this, zF, "f")
        }
        set tintTexture(FF) {
          (0, XF.e)(this, zF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(CF) {
          let qF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(CF, "PBRClearCoat", 100, new NF, qF), this._isEnabled = !1, jF.set(this, (0, XF.k)(this, mF, !1)), this.intensity = ((0, XF.k)(this, IF), (0, XF.k)(this, MF, 1)), this.roughness = ((0, XF.k)(this, TF), (0, XF.k)(this, LF, 0)), this._indexOfRefraction = ((0, XF.k)(this, xF), FF._DefaultIndexOfRefraction), pF.set(this, (0, XF.k)(this, fF, FF._DefaultIndexOfRefraction)), this._texture = ((0, XF.k)(this, aF), null), HF.set(this, (0, XF.k)(this, VF, null)), this._useRoughnessFromMainTexture = ((0, XF.k)(this, EF), !0), oF.set(this, (0, XF.k)(this, dF, !0)), this._textureRoughness = ((0, XF.k)(this, nF), null), vF.set(this, (0, XF.k)(this, BF, null)), this._remapF0OnInterfaceChange = ((0, XF.k)(this, UF), !0), WF.set(this, (0, XF.k)(this, eF, !0)), this._bumpTexture = ((0, XF.k)(this, GF), null), tF.set(this, (0, XF.k)(this, wF, null)), this._isTintEnabled = ((0, XF.k)(this, cF), !1), KF.set(this, (0, XF.k)(this, uF, !1)), this.tintColor = ((0, XF.k)(this, kF), (0, XF.k)(this, Fj, SF.e.White())), this.tintColorAtDistance = ((0, XF.k)(this, jj), (0, XF.k)(this, pj, 1)), this.tintThickness = ((0, XF.k)(this, Hj), (0, XF.k)(this, oj, 1)), this._tintTexture = ((0, XF.k)(this, vj), null), zF.set(this, (0, XF.k)(this, Wj, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, XF.k)(this, tj), this._internalMarkAllSubMeshesAsTexturesDirty = CF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, jF, pF) {
          if (!this._isEnabled) return !0;
          const HF = this._material._disableBumpMap;
          if (FF._areTexturesDirty && jF.texturesEnabled) {
            if (this._texture && rF.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && rF.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (pF.getCaps().standardDerivatives && this._bumpTexture && rF.b.ClearCoatBumpTextureEnabled && !HF && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && rF.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(jF, pF) {
          this._isEnabled ? (jF.CLEARCOAT = !0, jF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, jF.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, jF._areTexturesDirty && pF.texturesEnabled && (this._texture && rF.b.ClearCoatTextureEnabled ? (0, PF.X)(this._texture, jF, "CLEARCOAT_TEXTURE") : jF.CLEARCOAT_TEXTURE = !1, this._textureRoughness && rF.b.ClearCoatTextureEnabled ? (0, PF.X)(this._textureRoughness, jF, "CLEARCOAT_TEXTURE_ROUGHNESS") : jF.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && rF.b.ClearCoatBumpTextureEnabled ? (0, PF.X)(this._bumpTexture, jF, "CLEARCOAT_BUMP") : jF.CLEARCOAT_BUMP = !1, jF.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === FF._DefaultIndexOfRefraction, this._isTintEnabled ? (jF.CLEARCOAT_TINT = !0, this._tintTexture && rF.b.ClearCoatTintTextureEnabled ? ((0, PF.X)(this._tintTexture, jF, "CLEARCOAT_TINT_TEXTURE"), jF.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : jF.CLEARCOAT_TINT_TEXTURE = !1) : (jF.CLEARCOAT_TINT = !1, jF.CLEARCOAT_TINT_TEXTURE = !1))) : (jF.CLEARCOAT = !1, jF.CLEARCOAT_TEXTURE = !1, jF.CLEARCOAT_TEXTURE_ROUGHNESS = !1, jF.CLEARCOAT_BUMP = !1, jF.CLEARCOAT_TINT = !1, jF.CLEARCOAT_TINT_TEXTURE = !1, jF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, jF.CLEARCOAT_DEFAULTIOR = !1, jF.CLEARCOAT_TEXTUREDIRECTUV = 0, jF.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, jF.CLEARCOAT_BUMPDIRECTUV = 0, jF.CLEARCOAT_REMAP_F0 = !1, jF.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, jF.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(FF, jF, pF, HF) {
          if (!this._isEnabled) return;
          const oF = HF.materialDefines,
            vF = this._material.isFrozen,
            WF = this._material._disableBumpMap,
            tF = this._material._invertNormalMapX,
            KF = this._material._invertNormalMapY;
          if (!FF.useUbo || !vF || !FF.isSync) {
            (this._texture || this._textureRoughness) && rF.b.ClearCoatTextureEnabled && (FF.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, PF.z)(this._texture, FF, "clearCoat"), this._textureRoughness && !oF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, PF.z)(this._textureRoughness, FF, "clearCoatRoughness")), this._bumpTexture && pF.getCaps().standardDerivatives && rF.b.ClearCoatTextureEnabled && !WF && (FF.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, PF.z)(this._bumpTexture, FF, "clearCoatBump"), jF._mirroredCameraPosition ? FF.updateFloat2("vClearCoatTangentSpaceParams", tF ? 1 : -1, KF ? 1 : -1) : FF.updateFloat2("vClearCoatTangentSpaceParams", tF ? -1 : 1, KF ? -1 : 1)), this._tintTexture && rF.b.ClearCoatTintTextureEnabled && (FF.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, PF.z)(this._tintTexture, FF, "clearCoatTint")), FF.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const HF = 1 - this._indexOfRefraction,
              vF = 1 + this._indexOfRefraction,
              zF = Math.pow(-HF / vF, 2),
              CF = 1 / this._indexOfRefraction;
            FF.updateFloat4("vClearCoatRefractionParams", zF, CF, HF, vF), this._isTintEnabled && (FF.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), FF.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          jF.texturesEnabled && (this._texture && rF.b.ClearCoatTextureEnabled && FF.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !oF.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && rF.b.ClearCoatTextureEnabled && FF.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && pF.getCaps().standardDerivatives && rF.b.ClearCoatBumpTextureEnabled && !WF && FF.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && rF.b.ClearCoatTintTextureEnabled && FF.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(FF, jF, pF) {
          return FF.CLEARCOAT_BUMP && jF.addFallback(pF++, "CLEARCOAT_BUMP"), FF.CLEARCOAT_TINT && jF.addFallback(pF++, "CLEARCOAT_TINT"), FF.CLEARCOAT && jF.addFallback(pF++, "CLEARCOAT"), pF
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
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, oF = new WeakMap, vF = new WeakMap, WF = new WeakMap, tF = new WeakMap, KF = new WeakMap, zF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(YF[Symbol.metadata] ?? null) : void 0;
        CF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], qF = [(0, QF.I)()], gF = [(0, QF.I)()], iF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], lF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], sF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], ZF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], yF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], JF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], RF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], DF = [(0, QF.h)()], hF = [(0, QF.I)()], bF = [(0, QF.I)()], OF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], (0, XF.i)(FF, null, CF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, jF) => {
              FF.isEnabled = jF
            }
          },
          metadata: jF
        }, mF, IF), (0, XF.i)(FF, null, iF, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "indexOfRefraction" in FF,
            get: FF => FF.indexOfRefraction,
            set: (FF, jF) => {
              FF.indexOfRefraction = jF
            }
          },
          metadata: jF
        }, fF, aF), (0, XF.i)(FF, null, lF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, jF) => {
              FF.texture = jF
            }
          },
          metadata: jF
        }, VF, EF), (0, XF.i)(FF, null, sF, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMainTexture" in FF,
            get: FF => FF.useRoughnessFromMainTexture,
            set: (FF, jF) => {
              FF.useRoughnessFromMainTexture = jF
            }
          },
          metadata: jF
        }, dF, nF), (0, XF.i)(FF, null, ZF, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "textureRoughness" in FF,
            get: FF => FF.textureRoughness,
            set: (FF, jF) => {
              FF.textureRoughness = jF
            }
          },
          metadata: jF
        }, BF, UF), (0, XF.i)(FF, null, yF, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: FF => "remapF0OnInterfaceChange" in FF,
            get: FF => FF.remapF0OnInterfaceChange,
            set: (FF, jF) => {
              FF.remapF0OnInterfaceChange = jF
            }
          },
          metadata: jF
        }, eF, GF), (0, XF.i)(FF, null, JF, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "bumpTexture" in FF,
            get: FF => FF.bumpTexture,
            set: (FF, jF) => {
              FF.bumpTexture = jF
            }
          },
          metadata: jF
        }, wF, cF), (0, XF.i)(FF, null, RF, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isTintEnabled" in FF,
            get: FF => FF.isTintEnabled,
            set: (FF, jF) => {
              FF.isTintEnabled = jF
            }
          },
          metadata: jF
        }, uF, kF), (0, XF.i)(FF, null, OF, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintTexture" in FF,
            get: FF => FF.tintTexture,
            set: (FF, jF) => {
              FF.tintTexture = jF
            }
          },
          metadata: jF
        }, Wj, tj), (0, XF.i)(null, null, qF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, jF) => {
              FF.intensity = jF
            }
          },
          metadata: jF
        }, MF, TF), (0, XF.i)(null, null, gF, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughness" in FF,
            get: FF => FF.roughness,
            set: (FF, jF) => {
              FF.roughness = jF
            }
          },
          metadata: jF
        }, LF, xF), (0, XF.i)(null, null, DF, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColor" in FF,
            get: FF => FF.tintColor,
            set: (FF, jF) => {
              FF.tintColor = jF
            }
          },
          metadata: jF
        }, Fj, jj), (0, XF.i)(null, null, hF, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColorAtDistance" in FF,
            get: FF => FF.tintColorAtDistance,
            set: (FF, jF) => {
              FF.tintColorAtDistance = jF
            }
          },
          metadata: jF
        }, pj, Hj), (0, XF.i)(null, null, bF, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintThickness" in FF,
            get: FF => FF.tintThickness,
            set: (FF, jF) => {
              FF.tintThickness = jF
            }
          },
          metadata: jF
        }, oj, vj), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF._DefaultIndexOfRefraction = 1.5, FF
    })();
    class jj extends BF.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let pj = (() => {
      var FF, jF, pF, HF;
      let oF, vF, WF, tF, KF, zF, CF, qF = AF.d,
        gF = [],
        iF = [],
        lF = [],
        sF = [],
        ZF = [],
        yF = [],
        JF = [],
        RF = [],
        DF = [],
        hF = [],
        bF = [],
        OF = [],
        YF = [],
        mF = [];
      return FF = class extends qF {
        get isEnabled() {
          return (0, XF.b)(this, jF, "f")
        }
        set isEnabled(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        get texture() {
          return (0, XF.b)(this, pF, "f")
        }
        set texture(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get thicknessTexture() {
          return (0, XF.b)(this, HF, "f")
        }
        set thicknessTexture(FF) {
          (0, XF.e)(this, HF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(oF) {
          let vF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(oF, "PBRIridescence", 110, new jj, vF), this._isEnabled = !1, jF.set(this, (0, XF.k)(this, gF, !1)), this.intensity = ((0, XF.k)(this, iF), (0, XF.k)(this, lF, 1)), this.minimumThickness = ((0, XF.k)(this, sF), (0, XF.k)(this, ZF, FF._DefaultMinimumThickness)), this.maximumThickness = ((0, XF.k)(this, yF), (0, XF.k)(this, JF, FF._DefaultMaximumThickness)), this.indexOfRefraction = ((0, XF.k)(this, RF), (0, XF.k)(this, DF, FF._DefaultIndexOfRefraction)), this._texture = ((0, XF.k)(this, hF), null), pF.set(this, (0, XF.k)(this, bF, null)), this._thicknessTexture = ((0, XF.k)(this, OF), null), HF.set(this, (0, XF.k)(this, YF, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, XF.k)(this, mF), this._internalMarkAllSubMeshesAsTexturesDirty = oF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, jF) {
          if (!this._isEnabled) return !0;
          if (FF._areTexturesDirty && jF.texturesEnabled) {
            if (this._texture && rF.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && rF.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(FF, jF) {
          this._isEnabled ? (FF.IRIDESCENCE = !0, FF._areTexturesDirty && jF.texturesEnabled && (this._texture && rF.b.IridescenceTextureEnabled ? (0, PF.X)(this._texture, FF, "IRIDESCENCE_TEXTURE") : FF.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && rF.b.IridescenceTextureEnabled ? (0, PF.X)(this._thicknessTexture, FF, "IRIDESCENCE_THICKNESS_TEXTURE") : FF.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (FF.IRIDESCENCE = !1, FF.IRIDESCENCE_TEXTURE = !1, FF.IRIDESCENCE_THICKNESS_TEXTURE = !1, FF.IRIDESCENCE_TEXTUREDIRECTUV = 0, FF.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(FF, jF) {
          if (!this._isEnabled) return;
          const pF = this._material.isFrozen;
          FF.useUbo && pF && FF.isSync || ((this._texture || this._thicknessTexture) && rF.b.IridescenceTextureEnabled && (FF.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, PF.z)(this._texture, FF, "iridescence"), this._thicknessTexture && (0, PF.z)(this._thicknessTexture, FF, "iridescenceThickness")), FF.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), jF.texturesEnabled && (this._texture && rF.b.IridescenceTextureEnabled && FF.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && rF.b.IridescenceTextureEnabled && FF.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(FF, jF, pF) {
          return FF.IRIDESCENCE && jF.addFallback(pF++, "IRIDESCENCE"), pF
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
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(qF[Symbol.metadata] ?? null) : void 0;
        oF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], vF = [(0, QF.I)()], WF = [(0, QF.I)()], tF = [(0, QF.I)()], KF = [(0, QF.I)()], zF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], CF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], (0, XF.i)(FF, null, oF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, jF) => {
              FF.isEnabled = jF
            }
          },
          metadata: jF
        }, gF, iF), (0, XF.i)(FF, null, zF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, jF) => {
              FF.texture = jF
            }
          },
          metadata: jF
        }, bF, OF), (0, XF.i)(FF, null, CF, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "thicknessTexture" in FF,
            get: FF => FF.thicknessTexture,
            set: (FF, jF) => {
              FF.thicknessTexture = jF
            }
          },
          metadata: jF
        }, YF, mF), (0, XF.i)(null, null, vF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, jF) => {
              FF.intensity = jF
            }
          },
          metadata: jF
        }, lF, sF), (0, XF.i)(null, null, WF, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "minimumThickness" in FF,
            get: FF => FF.minimumThickness,
            set: (FF, jF) => {
              FF.minimumThickness = jF
            }
          },
          metadata: jF
        }, ZF, yF), (0, XF.i)(null, null, tF, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "maximumThickness" in FF,
            get: FF => FF.maximumThickness,
            set: (FF, jF) => {
              FF.maximumThickness = jF
            }
          },
          metadata: jF
        }, JF, RF), (0, XF.i)(null, null, KF, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "indexOfRefraction" in FF,
            get: FF => FF.indexOfRefraction,
            set: (FF, jF) => {
              FF.indexOfRefraction = jF
            }
          },
          metadata: jF
        }, DF, hF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF._DefaultMinimumThickness = 100, FF._DefaultMaximumThickness = 400, FF._DefaultIndexOfRefraction = 1.3, FF
    })();
    class Hj extends BF.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let oj = (() => {
      var FF, jF, pF, HF;
      let oF, vF, WF, tF, KF, zF = AF.d,
        CF = [],
        qF = [],
        gF = [],
        iF = [],
        lF = [],
        sF = [],
        ZF = [],
        yF = [],
        JF = [],
        RF = [];
      return FF = class extends zF {
        get isEnabled() {
          return (0, XF.b)(this, jF, "f")
        }
        set isEnabled(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        set angle(FF) {
          this.direction.x = Math.cos(FF), this.direction.y = Math.sin(FF)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, XF.b)(this, pF, "f")
        }
        set texture(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get legacy() {
          return (0, XF.b)(this, HF, "f")
        }
        set legacy(FF) {
          (0, XF.e)(this, HF, FF, "f")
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
          let oF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(FF, "PBRAnisotropic", 110, new Hj, oF), this._isEnabled = !1, jF.set(this, (0, XF.k)(this, CF, !1)), this.intensity = ((0, XF.k)(this, qF), (0, XF.k)(this, gF, 1)), this.direction = ((0, XF.k)(this, iF), (0, XF.k)(this, lF, new dF.o(1, 0))), this._texture = ((0, XF.k)(this, sF), null), pF.set(this, (0, XF.k)(this, ZF, null)), this._legacy = ((0, XF.k)(this, yF), !1), HF.set(this, (0, XF.k)(this, JF, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, XF.k)(this, RF), this._internalMarkAllSubMeshesAsTexturesDirty = FF._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = FF._dirtyCallbacks[16]
        }
        isReadyForSubMesh(FF, jF) {
          return !this._isEnabled || !(FF._areTexturesDirty && jF.texturesEnabled && this._texture && rF.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(FF, jF, pF) {
          this._isEnabled ? (FF.ANISOTROPIC = this._isEnabled, this._isEnabled && !pF.isVerticesDataPresent(nF.j.TangentKind) && (FF._needUVs = !0, FF.MAINUV1 = !0), FF._areTexturesDirty && jF.texturesEnabled && (this._texture && rF.b.AnisotropicTextureEnabled ? (0, PF.X)(this._texture, FF, "ANISOTROPIC_TEXTURE") : FF.ANISOTROPIC_TEXTURE = !1), FF._areMiscDirty && (FF.ANISOTROPIC_LEGACY = this._legacy)) : (FF.ANISOTROPIC = !1, FF.ANISOTROPIC_TEXTURE = !1, FF.ANISOTROPIC_TEXTUREDIRECTUV = 0, FF.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(FF, jF) {
          if (!this._isEnabled) return;
          const pF = this._material.isFrozen;
          FF.useUbo && pF && FF.isSync || (this._texture && rF.b.AnisotropicTextureEnabled && (FF.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, PF.z)(this._texture, FF, "anisotropy")), FF.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), jF.texturesEnabled && this._texture && rF.b.AnisotropicTextureEnabled && FF.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(FF, jF, pF) {
          return FF.ANISOTROPIC && jF.addFallback(pF++, "ANISOTROPIC"), pF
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
        parse(FF, jF, pF) {
          super.parse(FF, jF, pF), void 0 === FF.legacy && (this.legacy = !0)
        }
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(zF[Symbol.metadata] ?? null) : void 0;
        oF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], vF = [(0, QF.I)()], WF = [(0, QF.D)()], tF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], KF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], (0, XF.i)(FF, null, oF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, jF) => {
              FF.isEnabled = jF
            }
          },
          metadata: jF
        }, CF, qF), (0, XF.i)(FF, null, tF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, jF) => {
              FF.texture = jF
            }
          },
          metadata: jF
        }, ZF, yF), (0, XF.i)(FF, null, KF, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: FF => "legacy" in FF,
            get: FF => FF.legacy,
            set: (FF, jF) => {
              FF.legacy = jF
            }
          },
          metadata: jF
        }, JF, RF), (0, XF.i)(null, null, vF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, jF) => {
              FF.intensity = jF
            }
          },
          metadata: jF
        }, gF, iF), (0, XF.i)(null, null, WF, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: FF => "direction" in FF,
            get: FF => FF.direction,
            set: (FF, jF) => {
              FF.direction = jF
            }
          },
          metadata: jF
        }, lF, sF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF
    })();
    class vj extends BF.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let Wj = (() => {
      var FF, jF, pF, HF, oF, vF, WF, tF;
      let KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF = AF.d,
        JF = [],
        RF = [],
        DF = [],
        hF = [],
        bF = [],
        OF = [],
        YF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [];
      return FF = class extends yF {
        get isEnabled() {
          return (0, XF.b)(this, jF, "f")
        }
        set isEnabled(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, XF.b)(this, pF, "f")
        }
        set linkSheenWithAlbedo(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get texture() {
          return (0, XF.b)(this, HF, "f")
        }
        set texture(FF) {
          (0, XF.e)(this, HF, FF, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, XF.b)(this, oF, "f")
        }
        set useRoughnessFromMainTexture(FF) {
          (0, XF.e)(this, oF, FF, "f")
        }
        get roughness() {
          return (0, XF.b)(this, vF, "f")
        }
        set roughness(FF) {
          (0, XF.e)(this, vF, FF, "f")
        }
        get textureRoughness() {
          return (0, XF.b)(this, WF, "f")
        }
        set textureRoughness(FF) {
          (0, XF.e)(this, WF, FF, "f")
        }
        get albedoScaling() {
          return (0, XF.b)(this, tF, "f")
        }
        set albedoScaling(FF) {
          (0, XF.e)(this, tF, FF, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(FF) {
          let KF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(FF, "Sheen", 120, new vj, KF), this._isEnabled = !1, jF.set(this, (0, XF.k)(this, JF, !1)), this._linkSheenWithAlbedo = ((0, XF.k)(this, RF), !1), pF.set(this, (0, XF.k)(this, DF, !1)), this.intensity = ((0, XF.k)(this, hF), (0, XF.k)(this, bF, 1)), this.color = ((0, XF.k)(this, OF), (0, XF.k)(this, YF, SF.e.White())), this._texture = ((0, XF.k)(this, mF), null), HF.set(this, (0, XF.k)(this, IF, null)), this._useRoughnessFromMainTexture = ((0, XF.k)(this, MF), !0), oF.set(this, (0, XF.k)(this, TF, !0)), this._roughness = ((0, XF.k)(this, LF), null), vF.set(this, (0, XF.k)(this, xF, null)), this._textureRoughness = ((0, XF.k)(this, fF), null), WF.set(this, (0, XF.k)(this, aF, null)), this._albedoScaling = ((0, XF.k)(this, VF), !1), tF.set(this, (0, XF.k)(this, EF, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, XF.k)(this, dF), this._internalMarkAllSubMeshesAsTexturesDirty = FF._dirtyCallbacks[1]
        }
        isReadyForSubMesh(FF, jF) {
          if (!this._isEnabled) return !0;
          if (FF._areTexturesDirty && jF.texturesEnabled) {
            if (this._texture && rF.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && rF.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(FF, jF) {
          this._isEnabled ? (FF.SHEEN = !0, FF.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, FF.SHEEN_ROUGHNESS = null !== this._roughness, FF.SHEEN_ALBEDOSCALING = this._albedoScaling, FF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, FF._areTexturesDirty && jF.texturesEnabled && (this._texture && rF.b.SheenTextureEnabled ? ((0, PF.X)(this._texture, FF, "SHEEN_TEXTURE"), FF.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : FF.SHEEN_TEXTURE = !1, this._textureRoughness && rF.b.SheenTextureEnabled ? (0, PF.X)(this._textureRoughness, FF, "SHEEN_TEXTURE_ROUGHNESS") : FF.SHEEN_TEXTURE_ROUGHNESS = !1)) : (FF.SHEEN = !1, FF.SHEEN_TEXTURE = !1, FF.SHEEN_TEXTURE_ROUGHNESS = !1, FF.SHEEN_LINKWITHALBEDO = !1, FF.SHEEN_ROUGHNESS = !1, FF.SHEEN_ALBEDOSCALING = !1, FF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, FF.SHEEN_GAMMATEXTURE = !1, FF.SHEEN_TEXTUREDIRECTUV = 0, FF.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(FF, jF, pF, HF) {
          if (!this._isEnabled) return;
          const oF = HF.materialDefines,
            vF = this._material.isFrozen;
          FF.useUbo && vF && FF.isSync || ((this._texture || this._textureRoughness) && rF.b.SheenTextureEnabled && (FF.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, PF.z)(this._texture, FF, "sheen"), this._textureRoughness && !oF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, PF.z)(this._textureRoughness, FF, "sheenRoughness")), FF.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && FF.updateFloat("vSheenRoughness", this._roughness)), jF.texturesEnabled && (this._texture && rF.b.SheenTextureEnabled && FF.setTexture("sheenSampler", this._texture), this._textureRoughness && !oF.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && rF.b.SheenTextureEnabled && FF.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(FF, jF, pF) {
          return FF.SHEEN && jF.addFallback(pF++, "SHEEN"), pF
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
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, oF = new WeakMap, vF = new WeakMap, WF = new WeakMap, tF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(yF[Symbol.metadata] ?? null) : void 0;
        KF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], zF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], CF = [(0, QF.I)()], qF = [(0, QF.h)()], gF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], iF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], lF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], sF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], ZF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], (0, XF.i)(FF, null, KF, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, jF) => {
              FF.isEnabled = jF
            }
          },
          metadata: jF
        }, JF, RF), (0, XF.i)(FF, null, zF, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: FF => "linkSheenWithAlbedo" in FF,
            get: FF => FF.linkSheenWithAlbedo,
            set: (FF, jF) => {
              FF.linkSheenWithAlbedo = jF
            }
          },
          metadata: jF
        }, DF, hF), (0, XF.i)(FF, null, gF, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: FF => "texture" in FF,
            get: FF => FF.texture,
            set: (FF, jF) => {
              FF.texture = jF
            }
          },
          metadata: jF
        }, IF, MF), (0, XF.i)(FF, null, iF, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMainTexture" in FF,
            get: FF => FF.useRoughnessFromMainTexture,
            set: (FF, jF) => {
              FF.useRoughnessFromMainTexture = jF
            }
          },
          metadata: jF
        }, TF, LF), (0, XF.i)(FF, null, lF, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughness" in FF,
            get: FF => FF.roughness,
            set: (FF, jF) => {
              FF.roughness = jF
            }
          },
          metadata: jF
        }, xF, fF), (0, XF.i)(FF, null, sF, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "textureRoughness" in FF,
            get: FF => FF.textureRoughness,
            set: (FF, jF) => {
              FF.textureRoughness = jF
            }
          },
          metadata: jF
        }, aF, VF), (0, XF.i)(FF, null, ZF, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: FF => "albedoScaling" in FF,
            get: FF => FF.albedoScaling,
            set: (FF, jF) => {
              FF.albedoScaling = jF
            }
          },
          metadata: jF
        }, EF, dF), (0, XF.i)(null, null, CF, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "intensity" in FF,
            get: FF => FF.intensity,
            set: (FF, jF) => {
              FF.intensity = jF
            }
          },
          metadata: jF
        }, bF, OF), (0, XF.i)(null, null, qF, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: FF => "color" in FF,
            get: FF => FF.color,
            set: (FF, jF) => {
              FF.color = jF
            }
          },
          metadata: jF
        }, YF, mF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF
    })();
    class tj extends BF.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let Kj = (() => {
      var FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF;
      let yF, JF, RF, DF, hF, bF, OF, YF, mF, IF, MF, TF, LF, xF, fF, aF, VF, EF, nF, BF, UF, eF, GF, wF, cF, uF, kF, NF, Fj, jj, pj = AF.d,
        Hj = [],
        oj = [],
        vj = [],
        Wj = [],
        Kj = [],
        zj = [],
        Cj = [],
        qj = [],
        gj = [],
        ij = [],
        lj = [],
        sj = [],
        Zj = [],
        yj = [],
        Jj = [],
        Rj = [],
        Dj = [],
        hj = [],
        bj = [],
        Oj = [],
        Yj = [],
        Xj = [],
        Qj = [],
        mj = [],
        Ij = [],
        Mj = [],
        Tj = [],
        Lj = [],
        xj = [],
        fj = [],
        aj = [],
        Vj = [],
        Ej = [],
        dj = [],
        nj = [],
        Bj = [],
        Aj = [],
        Uj = [],
        ej = [],
        Gj = [],
        Sj = [],
        wj = [],
        cj = [],
        uj = [],
        rj = [],
        kj = [],
        Pj = [],
        Nj = [],
        Fp = [],
        jp = [],
        pp = [],
        Hp = [],
        op = [],
        vp = [],
        Wp = [],
        tp = [],
        Kp = [],
        zp = [],
        Cp = [],
        qp = [];
      return FF = class extends pj {
        get isRefractionEnabled() {
          return (0, XF.b)(this, jF, "f")
        }
        set isRefractionEnabled(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        get isTranslucencyEnabled() {
          return (0, XF.b)(this, pF, "f")
        }
        set isTranslucencyEnabled(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get isDispersionEnabled() {
          return (0, XF.b)(this, HF, "f")
        }
        set isDispersionEnabled(FF) {
          (0, XF.e)(this, HF, FF, "f")
        }
        get isScatteringEnabled() {
          return (0, XF.b)(this, oF, "f")
        }
        set isScatteringEnabled(FF) {
          (0, XF.e)(this, oF, FF, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(FF) {
          this._scene.enableSubSurfaceForPrePass() && FF && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(FF))
        }
        get useAlbedoToTintRefraction() {
          return (0, XF.b)(this, vF, "f")
        }
        set useAlbedoToTintRefraction(FF) {
          (0, XF.e)(this, vF, FF, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, XF.b)(this, WF, "f")
        }
        set useAlbedoToTintTranslucency(FF) {
          (0, XF.e)(this, WF, FF, "f")
        }
        get thicknessTexture() {
          return (0, XF.b)(this, tF, "f")
        }
        set thicknessTexture(FF) {
          (0, XF.e)(this, tF, FF, "f")
        }
        get refractionTexture() {
          return (0, XF.b)(this, KF, "f")
        }
        set refractionTexture(FF) {
          (0, XF.e)(this, KF, FF, "f")
        }
        get indexOfRefraction() {
          return (0, XF.b)(this, zF, "f")
        }
        set indexOfRefraction(FF) {
          (0, XF.e)(this, zF, FF, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(FF) {
          const jF = FF >= 1 ? FF : -1;
          this._volumeIndexOfRefraction !== jF && (this._volumeIndexOfRefraction = jF, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, XF.b)(this, CF, "f")
        }
        set invertRefractionY(FF) {
          (0, XF.e)(this, CF, FF, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, XF.b)(this, qF, "f")
        }
        set linkRefractionWithTransparency(FF) {
          (0, XF.e)(this, qF, FF, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, XF.b)(this, gF, "f")
        }
        set useMaskFromThicknessTexture(FF) {
          (0, XF.e)(this, gF, FF, "f")
        }
        get refractionIntensityTexture() {
          return (0, XF.b)(this, iF, "f")
        }
        set refractionIntensityTexture(FF) {
          (0, XF.e)(this, iF, FF, "f")
        }
        get translucencyIntensityTexture() {
          return (0, XF.b)(this, lF, "f")
        }
        set translucencyIntensityTexture(FF) {
          (0, XF.e)(this, lF, FF, "f")
        }
        get translucencyColorTexture() {
          return (0, XF.b)(this, sF, "f")
        }
        set translucencyColorTexture(FF) {
          (0, XF.e)(this, sF, FF, "f")
        }
        get useGltfStyleTextures() {
          return (0, XF.b)(this, ZF, "f")
        }
        set useGltfStyleTextures(FF) {
          (0, XF.e)(this, ZF, FF, "f")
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
        constructor(yF) {
          let JF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(yF, "PBRSubSurface", 130, new tj, JF), this._isRefractionEnabled = !1, jF.set(this, (0, XF.k)(this, Hj, !1)), this._isTranslucencyEnabled = ((0, XF.k)(this, oj), !1), pF.set(this, (0, XF.k)(this, vj, !1)), this._isDispersionEnabled = ((0, XF.k)(this, Wj), !1), HF.set(this, (0, XF.k)(this, Kj, !1)), this._isScatteringEnabled = ((0, XF.k)(this, zj), !1), oF.set(this, (0, XF.k)(this, Cj, !1)), this._scatteringDiffusionProfileIndex = ((0, XF.k)(this, qj), (0, XF.k)(this, gj, 0)), this.refractionIntensity = ((0, XF.k)(this, ij), (0, XF.k)(this, lj, 1)), this.translucencyIntensity = ((0, XF.k)(this, sj), (0, XF.k)(this, Zj, 1)), this._useAlbedoToTintRefraction = ((0, XF.k)(this, yj), !1), vF.set(this, (0, XF.k)(this, Jj, !1)), this._useAlbedoToTintTranslucency = ((0, XF.k)(this, Rj), !1), WF.set(this, (0, XF.k)(this, Dj, !1)), this._thicknessTexture = ((0, XF.k)(this, hj), null), tF.set(this, (0, XF.k)(this, bj, null)), this._refractionTexture = ((0, XF.k)(this, Oj), null), KF.set(this, (0, XF.k)(this, Yj, null)), this._indexOfRefraction = ((0, XF.k)(this, Xj), 1.5), zF.set(this, (0, XF.k)(this, Qj, 1.5)), this._volumeIndexOfRefraction = ((0, XF.k)(this, mj), (0, XF.k)(this, Ij, -1)), this._invertRefractionY = ((0, XF.k)(this, Mj), !1), CF.set(this, (0, XF.k)(this, Tj, !1)), this._linkRefractionWithTransparency = ((0, XF.k)(this, Lj), !1), qF.set(this, (0, XF.k)(this, xj, !1)), this.minimumThickness = ((0, XF.k)(this, fj), (0, XF.k)(this, aj, 0)), this.maximumThickness = ((0, XF.k)(this, Vj), (0, XF.k)(this, Ej, 1)), this.useThicknessAsDepth = ((0, XF.k)(this, dj), (0, XF.k)(this, nj, !1)), this.tintColor = ((0, XF.k)(this, Bj), (0, XF.k)(this, Aj, SF.e.White())), this.tintColorAtDistance = ((0, XF.k)(this, Uj), (0, XF.k)(this, ej, 1)), this.dispersion = ((0, XF.k)(this, Gj), (0, XF.k)(this, Sj, 0)), this.diffusionDistance = ((0, XF.k)(this, wj), (0, XF.k)(this, cj, SF.e.White())), this._useMaskFromThicknessTexture = ((0, XF.k)(this, uj), !1), gF.set(this, (0, XF.k)(this, rj, !1)), this._refractionIntensityTexture = ((0, XF.k)(this, kj), null), iF.set(this, (0, XF.k)(this, Pj, null)), this._translucencyIntensityTexture = ((0, XF.k)(this, Nj), null), lF.set(this, (0, XF.k)(this, Fp, null)), this.translucencyColor = ((0, XF.k)(this, jp), (0, XF.k)(this, pp, null)), this._translucencyColorTexture = ((0, XF.k)(this, Hp), null), sF.set(this, (0, XF.k)(this, op, null)), this._useGltfStyleTextures = ((0, XF.k)(this, vp), !0), ZF.set(this, (0, XF.k)(this, Wp, !0)), this.applyAlbedoAfterSubSurface = ((0, XF.k)(this, tp), (0, XF.k)(this, Kp, FF.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, XF.k)(this, zp), (0, XF.k)(this, Cp, FF.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, XF.k)(this, qp), this._scene = yF.TE(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = yF._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = yF._dirtyCallbacks[32]
        }
        isReadyForSubMesh(FF, jF) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (FF._areTexturesDirty && jF.texturesEnabled) {
            if (this._thicknessTexture && rF.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && rF.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && rF.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && rF.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const FF = this._getRefractionTexture(jF);
            if (FF && rF.b.RefractionTextureEnabled && !FF.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(FF, jF) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return FF.SUBSURFACE = !1, FF.SS_DISPERSION = !1, FF.SS_TRANSLUCENCY = !1, FF.SS_SCATTERING = !1, FF.SS_REFRACTION = !1, FF.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_THICKNESSANDMASK_TEXTURE = !1, FF.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, FF.SS_HAS_THICKNESS = !1, FF.SS_REFRACTIONINTENSITY_TEXTURE = !1, FF.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, FF.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, FF.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, FF.SS_REFRACTIONMAP_3D = !1, FF.SS_REFRACTIONMAP_OPPOSITEZ = !1, FF.SS_LODINREFRACTIONALPHA = !1, FF.SS_GAMMAREFRACTION = !1, FF.SS_RGBDREFRACTION = !1, FF.SS_LINEARSPECULARREFRACTION = !1, FF.SS_LINKREFRACTIONTOTRANSPARENCY = !1, FF.SS_ALBEDOFORREFRACTIONTINT = !1, FF.SS_ALBEDOFORTRANSLUCENCYTINT = !1, FF.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, FF.SS_USE_THICKNESS_AS_DEPTH = !1, FF.SS_USE_GLTF_TEXTURES = !1, FF.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, FF.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, FF.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(FF.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (FF._areTexturesDirty) {
            if (FF.SUBSURFACE = !0, FF.SS_DISPERSION = this._isDispersionEnabled, FF.SS_TRANSLUCENCY = this._isTranslucencyEnabled, FF.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, FF.SS_SCATTERING = this._isScatteringEnabled, FF.SS_THICKNESSANDMASK_TEXTURE = !1, FF.SS_REFRACTIONINTENSITY_TEXTURE = !1, FF.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, FF.SS_HAS_THICKNESS = !1, FF.SS_USE_GLTF_TEXTURES = !1, FF.SS_REFRACTION = !1, FF.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, FF.SS_REFRACTIONMAP_3D = !1, FF.SS_GAMMAREFRACTION = !1, FF.SS_RGBDREFRACTION = !1, FF.SS_LINEARSPECULARREFRACTION = !1, FF.SS_REFRACTIONMAP_OPPOSITEZ = !1, FF.SS_LODINREFRACTIONALPHA = !1, FF.SS_LINKREFRACTIONTOTRANSPARENCY = !1, FF.SS_ALBEDOFORREFRACTIONTINT = !1, FF.SS_ALBEDOFORTRANSLUCENCYTINT = !1, FF.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, FF.SS_USE_THICKNESS_AS_DEPTH = !1, FF.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, FF.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, FF._areTexturesDirty && jF.texturesEnabled && (this._thicknessTexture && rF.b.ThicknessTextureEnabled && (0, PF.X)(this._thicknessTexture, FF, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && rF.b.RefractionIntensityTextureEnabled && (0, PF.X)(this._refractionIntensityTexture, FF, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && rF.b.TranslucencyIntensityTextureEnabled && (0, PF.X)(this._translucencyIntensityTexture, FF, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && rF.b.TranslucencyColorTextureEnabled && ((0, PF.X)(this._translucencyColorTexture, FF, "SS_TRANSLUCENCYCOLOR_TEXTURE"), FF.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), FF.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, FF.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, FF.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, FF.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && jF.texturesEnabled) {
              const pF = this._getRefractionTexture(jF);
              pF && rF.b.RefractionTextureEnabled && (FF.SS_REFRACTION = !0, FF.SS_REFRACTIONMAP_3D = pF.isCube, FF.SS_GAMMAREFRACTION = pF.gammaSpace, FF.SS_RGBDREFRACTION = pF.isRGBD, FF.SS_LINEARSPECULARREFRACTION = pF.linearSpecularLOD, FF.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && pF.isCube ? !pF.invertZ : pF.invertZ, FF.SS_LODINREFRACTIONALPHA = pF.lodLevelInAlpha, FF.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, FF.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, FF.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = pF.isCube && pF.boundingBoxSize, FF.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (FF.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(FF, jF, pF, HF) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) FF.updateFloat2("vThicknessParam", 0, 0);
            else {
              HF.getRenderingMesh().getWorldMatrix().decompose(dF.m.wl[0]);
              const jF = Math.max(Math.abs(dF.m.wl[0].x), Math.abs(dF.m.wl[0].y), Math.abs(dF.m.wl[0].z));
              FF.updateFloat2("vThicknessParam", this.minimumThickness * jF, (this.maximumThickness - this.minimumThickness) * jF)
            }
        }
        bindForSubMesh(FF, jF, pF, HF) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const oF = HF.materialDefines,
            vF = this._material.isFrozen,
            WF = this._material.realTimeFiltering,
            tF = oF.LODBASEDMICROSFURACE,
            KF = this._getRefractionTexture(jF);
          if (!FF.useUbo || !vF || !FF.isSync) {
            if (this._thicknessTexture && rF.b.ThicknessTextureEnabled && (FF.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, PF.z)(this._thicknessTexture, FF, "thickness")), this._refractionIntensityTexture && rF.b.RefractionIntensityTextureEnabled && oF.SS_REFRACTIONINTENSITY_TEXTURE && (FF.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, PF.z)(this._refractionIntensityTexture, FF, "refractionIntensity")), this._translucencyColorTexture && rF.b.TranslucencyColorTextureEnabled && oF.SS_TRANSLUCENCYCOLOR_TEXTURE && (FF.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, PF.z)(this._translucencyColorTexture, FF, "translucencyColor")), this._translucencyIntensityTexture && rF.b.TranslucencyIntensityTextureEnabled && oF.SS_TRANSLUCENCYINTENSITY_TEXTURE && (FF.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, PF.z)(this._translucencyIntensityTexture, FF, "translucencyIntensity")), KF && rF.b.RefractionTextureEnabled) {
              FF.djF("refractionMatrix", KF.getRefractionTextureMatrix());
              let jF = 1;
              KF.isCube || KF.depth && (jF = KF.depth);
              const pF = KF.getSize().width,
                HF = this.volumeIndexOfRefraction;
              if (FF.updateFloat4("vRefractionInfos", KF.level, 1 / HF, jF, this._invertRefractionY ? -1 : 1), FF.updateFloat4("vRefractionMicrosurfaceInfos", pF, KF.lodGenerationScale, KF.lodGenerationOffset, 1 / this.indexOfRefraction), WF && FF.updateFloat2("vRefractionFilteringInfo", pF, Math.log2(pF)), KF.boundingBoxSize) {
                const jF = KF;
                FF.updateVector3("vRefractionPosition", jF.boundingBoxPosition), FF.updateVector3("vRefractionSize", jF.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && FF.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), FF.updateColor3("vDiffusionDistance", this.diffusionDistance), FF.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), FF.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), FF.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), FF.updateFloat("dispersion", this.dispersion)
          }
          jF.texturesEnabled && (this._thicknessTexture && rF.b.ThicknessTextureEnabled && FF.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && rF.b.RefractionIntensityTextureEnabled && oF.SS_REFRACTIONINTENSITY_TEXTURE && FF.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && rF.b.TranslucencyIntensityTextureEnabled && oF.SS_TRANSLUCENCYINTENSITY_TEXTURE && FF.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && rF.b.TranslucencyColorTextureEnabled && oF.SS_TRANSLUCENCYCOLOR_TEXTURE && FF.setTexture("translucencyColorSampler", this._translucencyColorTexture), KF && rF.b.RefractionTextureEnabled && (tF ? FF.setTexture("refractionSampler", KF) : (FF.setTexture("refractionSampler", KF._lodTextureMid || KF), FF.setTexture("refractionSamplerLow", KF._lodTextureLow || KF), FF.setTexture("refractionSamplerHigh", KF._lodTextureHigh || KF))))
        }
        _getRefractionTexture(FF) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? FF.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(FF) {
          rF.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && FF.push(this._refractionTexture)
        }
        hasTexture(FF) {
          return this._thicknessTexture === FF || (this._refractionTexture === FF || (this._refractionIntensityTexture === FF || (this._translucencyIntensityTexture === FF || this._translucencyColorTexture === FF)))
        }
        hasRenderTargetTextures() {
          return !!(rF.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(FF, jF, pF) {
          return FF.SS_SCATTERING && jF.addFallback(pF++, "SS_SCATTERING"), FF.SS_TRANSLUCENCY && jF.addFallback(pF++, "SS_TRANSLUCENCY"), pF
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
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, oF = new WeakMap, vF = new WeakMap, WF = new WeakMap, tF = new WeakMap, KF = new WeakMap, zF = new WeakMap, CF = new WeakMap, qF = new WeakMap, gF = new WeakMap, iF = new WeakMap, lF = new WeakMap, sF = new WeakMap, ZF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(pj[Symbol.metadata] ?? null) : void 0;
        yF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], JF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], RF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], DF = [(0, QF.I)(), (0, QF.d)("_markScenePrePassDirty")], hF = [(0, QF.I)()], bF = [(0, QF.I)()], OF = [(0, QF.I)()], YF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], mF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], IF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], MF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], TF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], LF = [(0, QF.I)()], xF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], fF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], aF = [(0, QF.I)()], VF = [(0, QF.I)()], EF = [(0, QF.I)()], nF = [(0, QF.h)()], BF = [(0, QF.I)()], UF = [(0, QF.I)()], eF = [(0, QF.h)()], GF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], wF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], cF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], uF = [(0, QF.h)()], kF = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], NF = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Fj = [(0, QF.I)()], jj = [(0, QF.I)()], (0, XF.i)(FF, null, yF, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isRefractionEnabled" in FF,
            get: FF => FF.isRefractionEnabled,
            set: (FF, jF) => {
              FF.isRefractionEnabled = jF
            }
          },
          metadata: jF
        }, Hj, oj), (0, XF.i)(FF, null, JF, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isTranslucencyEnabled" in FF,
            get: FF => FF.isTranslucencyEnabled,
            set: (FF, jF) => {
              FF.isTranslucencyEnabled = jF
            }
          },
          metadata: jF
        }, vj, Wj), (0, XF.i)(FF, null, RF, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isDispersionEnabled" in FF,
            get: FF => FF.isDispersionEnabled,
            set: (FF, jF) => {
              FF.isDispersionEnabled = jF
            }
          },
          metadata: jF
        }, Kj, zj), (0, XF.i)(FF, null, DF, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isScatteringEnabled" in FF,
            get: FF => FF.isScatteringEnabled,
            set: (FF, jF) => {
              FF.isScatteringEnabled = jF
            }
          },
          metadata: jF
        }, Cj, qj), (0, XF.i)(FF, null, YF, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlbedoToTintRefraction" in FF,
            get: FF => FF.useAlbedoToTintRefraction,
            set: (FF, jF) => {
              FF.useAlbedoToTintRefraction = jF
            }
          },
          metadata: jF
        }, Jj, Rj), (0, XF.i)(FF, null, mF, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlbedoToTintTranslucency" in FF,
            get: FF => FF.useAlbedoToTintTranslucency,
            set: (FF, jF) => {
              FF.useAlbedoToTintTranslucency = jF
            }
          },
          metadata: jF
        }, Dj, hj), (0, XF.i)(FF, null, IF, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "thicknessTexture" in FF,
            get: FF => FF.thicknessTexture,
            set: (FF, jF) => {
              FF.thicknessTexture = jF
            }
          },
          metadata: jF
        }, bj, Oj), (0, XF.i)(FF, null, MF, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "refractionTexture" in FF,
            get: FF => FF.refractionTexture,
            set: (FF, jF) => {
              FF.refractionTexture = jF
            }
          },
          metadata: jF
        }, Yj, Xj), (0, XF.i)(FF, null, TF, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "indexOfRefraction" in FF,
            get: FF => FF.indexOfRefraction,
            set: (FF, jF) => {
              FF.indexOfRefraction = jF
            }
          },
          metadata: jF
        }, Qj, mj), (0, XF.i)(FF, null, xF, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertRefractionY" in FF,
            get: FF => FF.invertRefractionY,
            set: (FF, jF) => {
              FF.invertRefractionY = jF
            }
          },
          metadata: jF
        }, Tj, Lj), (0, XF.i)(FF, null, fF, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: FF => "linkRefractionWithTransparency" in FF,
            get: FF => FF.linkRefractionWithTransparency,
            set: (FF, jF) => {
              FF.linkRefractionWithTransparency = jF
            }
          },
          metadata: jF
        }, xj, fj), (0, XF.i)(FF, null, GF, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useMaskFromThicknessTexture" in FF,
            get: FF => FF.useMaskFromThicknessTexture,
            set: (FF, jF) => {
              FF.useMaskFromThicknessTexture = jF
            }
          },
          metadata: jF
        }, rj, kj), (0, XF.i)(FF, null, wF, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "refractionIntensityTexture" in FF,
            get: FF => FF.refractionIntensityTexture,
            set: (FF, jF) => {
              FF.refractionIntensityTexture = jF
            }
          },
          metadata: jF
        }, Pj, Nj), (0, XF.i)(FF, null, cF, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyIntensityTexture" in FF,
            get: FF => FF.translucencyIntensityTexture,
            set: (FF, jF) => {
              FF.translucencyIntensityTexture = jF
            }
          },
          metadata: jF
        }, Fp, jp), (0, XF.i)(FF, null, kF, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyColorTexture" in FF,
            get: FF => FF.translucencyColorTexture,
            set: (FF, jF) => {
              FF.translucencyColorTexture = jF
            }
          },
          metadata: jF
        }, op, vp), (0, XF.i)(FF, null, NF, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: FF => "useGltfStyleTextures" in FF,
            get: FF => FF.useGltfStyleTextures,
            set: (FF, jF) => {
              FF.useGltfStyleTextures = jF
            }
          },
          metadata: jF
        }, Wp, tp), (0, XF.i)(null, null, hF, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: FF => "_scatteringDiffusionProfileIndex" in FF,
            get: FF => FF._scatteringDiffusionProfileIndex,
            set: (FF, jF) => {
              FF._scatteringDiffusionProfileIndex = jF
            }
          },
          metadata: jF
        }, gj, ij), (0, XF.i)(null, null, bF, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "refractionIntensity" in FF,
            get: FF => FF.refractionIntensity,
            set: (FF, jF) => {
              FF.refractionIntensity = jF
            }
          },
          metadata: jF
        }, lj, sj), (0, XF.i)(null, null, OF, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyIntensity" in FF,
            get: FF => FF.translucencyIntensity,
            set: (FF, jF) => {
              FF.translucencyIntensity = jF
            }
          },
          metadata: jF
        }, Zj, yj), (0, XF.i)(null, null, LF, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: FF => "_volumeIndexOfRefraction" in FF,
            get: FF => FF._volumeIndexOfRefraction,
            set: (FF, jF) => {
              FF._volumeIndexOfRefraction = jF
            }
          },
          metadata: jF
        }, Ij, Mj), (0, XF.i)(null, null, aF, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "minimumThickness" in FF,
            get: FF => FF.minimumThickness,
            set: (FF, jF) => {
              FF.minimumThickness = jF
            }
          },
          metadata: jF
        }, aj, Vj), (0, XF.i)(null, null, VF, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: FF => "maximumThickness" in FF,
            get: FF => FF.maximumThickness,
            set: (FF, jF) => {
              FF.maximumThickness = jF
            }
          },
          metadata: jF
        }, Ej, dj), (0, XF.i)(null, null, EF, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: FF => "useThicknessAsDepth" in FF,
            get: FF => FF.useThicknessAsDepth,
            set: (FF, jF) => {
              FF.useThicknessAsDepth = jF
            }
          },
          metadata: jF
        }, nj, Bj), (0, XF.i)(null, null, nF, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColor" in FF,
            get: FF => FF.tintColor,
            set: (FF, jF) => {
              FF.tintColor = jF
            }
          },
          metadata: jF
        }, Aj, Uj), (0, XF.i)(null, null, BF, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "tintColorAtDistance" in FF,
            get: FF => FF.tintColorAtDistance,
            set: (FF, jF) => {
              FF.tintColorAtDistance = jF
            }
          },
          metadata: jF
        }, ej, Gj), (0, XF.i)(null, null, UF, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: FF => "dispersion" in FF,
            get: FF => FF.dispersion,
            set: (FF, jF) => {
              FF.dispersion = jF
            }
          },
          metadata: jF
        }, Sj, wj), (0, XF.i)(null, null, eF, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "diffusionDistance" in FF,
            get: FF => FF.diffusionDistance,
            set: (FF, jF) => {
              FF.diffusionDistance = jF
            }
          },
          metadata: jF
        }, cj, uj), (0, XF.i)(null, null, uF, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "translucencyColor" in FF,
            get: FF => FF.translucencyColor,
            set: (FF, jF) => {
              FF.translucencyColor = jF
            }
          },
          metadata: jF
        }, pp, Hp), (0, XF.i)(null, null, Fj, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: FF => "applyAlbedoAfterSubSurface" in FF,
            get: FF => FF.applyAlbedoAfterSubSurface,
            set: (FF, jF) => {
              FF.applyAlbedoAfterSubSurface = jF
            }
          },
          metadata: jF
        }, Kp, zp), (0, XF.i)(null, null, jj, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: FF => "legacyTranslucency" in FF,
            get: FF => FF.legacyTranslucency,
            set: (FF, jF) => {
              FF.legacyTranslucency = jF
            }
          },
          metadata: jF
        }, Cp, qp), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, FF.DEFAULT_LEGACY_TRANSLUCENCY = !1, FF
    })();
    var zj = pF(43138),
      Cj = pF(43121),
      qj = pF(43154),
      gj = pF(43159),
      ij = pF(43164),
      lj = pF(43172),
      sj = pF(43174),
      Zj = pF(43177),
      yj = pF(42697);
    const Jj = {
      effect: null,
      subMesh: null
    };
    class Rj extends((0, sj.c)((0, lj.e)(BF.d))) {}
    class Dj extends((0, wF.d)(Rj)) {
      constructor(FF) {
        super(FF), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class hj extends((0, Zj.b)(uF.c)) {}
    let bj = (() => {
      var FF, jF;
      let HF, oF = hj,
        WF = [],
        tF = [];
      return FF = class extends oF {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(FF) {
          this._realTimeFiltering = FF, this.AHF(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(FF) {
          this._realTimeFilteringQuality = FF, this.AHF(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, XF.b)(this, jF, "f")
        }
        set debugMode(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        constructor(pF, HF) {
          super(pF, HF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || FF.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new dF.r(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = SF.e.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new SF.e(0, 0, 0), this._albedoColor = new SF.e(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new SF.e(1, 1, 1), this._reflectionColor = new SF.e(1, 1, 1), this._emissiveColor = new SF.e(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = FF.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new IF.e(16), this._globalAmbientColor = new SF.e(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, jF.set(this, (0, XF.k)(this, WF, 0)), this.debugLimit = ((0, XF.k)(this, tF), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new eF(this), this.clearCoat = new Fj(this), this.iridescence = new pj(this), this.anisotropy = new oj(this), this.sheen = new Wj(this), this.subSurface = new Kj(this), this.detailMap = new zj.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), rF.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = fF(this.TE()), this.prePassConfiguration = new GF.d
        }
        get hasRenderTargetTextures() {
          return !!(rF.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(FF, jF, pF) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const HF = jF._drawWrapper;
          if (HF.effect && this.isFrozen && HF._wasPreviouslyReady && HF._wasPreviouslyUsingInstances === pF) return !0;
          jF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), jF.materialDefines = new Dj(this._eventInfo.defineNames));
          const oF = jF.materialDefines;
          if (this._isReadyForSubMesh(jF)) return !0;
          const vF = this.TE(),
            WF = vF.Gl();
          if (oF._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, vF.texturesEnabled)) {
            if (this._albedoTexture && rF.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && rF.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && rF.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && rF.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && rF.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const FF = this._getReflectionTexture();
            if (FF && rF.b.ReflectionTextureEnabled) {
              if (!FF.isReadyOrNotBlocking()) return !1;
              if (FF.irradianceTexture) {
                if (!FF.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!FF.sphericalPolynomial && FF.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && rF.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && rF.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (rF.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (WF.getCaps().standardDerivatives && this._bumpTexture && rF.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && rF.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = oF, this._eventInfo.subMesh = jF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (oF._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (oF.AREALIGHTUSED || oF.CLUSTLIGHT_BATCH)
            for (let qF = 0; qF < FF.lightSources.length; qF++)
              if (!FF.lightSources[qF]._isReady()) return !1;
          if (WF.getCaps().standardDerivatives || FF.isVerticesDataPresent(nF.j.NormalKind) || (FF.createNormals(!0), mF.e.Warn("PBRMaterial: Normals have been created for the mesh: " + FF.name)), !(0, PF.c)(vF, FF, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const tF = jF.effect,
            KF = oF._areLightsDisposed,
            zF = this._prepareEffect(FF, jF.getRenderingMesh(), oF, this.onCompiled, this.onError, pF, null);
          let CF = !1;
          if (zF)
            if (this._onEffectCreatedObservable && (Jj.effect = zF, Jj.subMesh = jF, this._onEffectCreatedObservable.notifyObservers(Jj)), this.allowShaderHotSwapping && tF && !zF.isReady()) {
              if (oF.markAsUnprocessed(), CF = this.isFrozen, KF) return oF._areLightsDisposed = !0, !1
            } else vF.resetCachedMaterial(), jF.setEffect(zF, oF, this._materialContext);
          return !(!jF.effect || !jF.effect.isReady()) && (oF._renderId = vF.getRenderId(), HF._wasPreviouslyReady = !CF, HF._wasPreviouslyUsingInstances = !!pF, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(jF, pF, HF) {
          let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(jF, pF, HF, WF, tF), !HF.isDirty) return null;
          HF.markAsProcessed();
          const KF = this.TE().Gl(),
            zF = new kF.b;
          let CF = 0;
          HF.USESPHERICALINVERTEX && zF.addFallback(CF++, "USESPHERICALINVERTEX"), HF.FOG && zF.addFallback(CF, "FOG"), HF.SPECULARAA && zF.addFallback(CF, "SPECULARAA"), HF.POINTSIZE && zF.addFallback(CF, "POINTSIZE"), HF.LOGARITHMICDEPTH && zF.addFallback(CF, "LOGARITHMICDEPTH"), HF.PARALLAX && zF.addFallback(CF, "PARALLAX"), HF.PARALLAX_RHS && zF.addFallback(CF, "PARALLAX_RHS"), HF.PARALLAXOCCLUSION && zF.addFallback(CF++, "PARALLAXOCCLUSION"), HF.ENVIRONMENTBRDF && zF.addFallback(CF++, "ENVIRONMENTBRDF"), HF.TANGENT && zF.addFallback(CF++, "TANGENT"), HF.BUMP && zF.addFallback(CF++, "BUMP"), CF = (0, PF.A)(HF, zF, this._maxSimultaneousLights, CF), HF.SPECULARTERM && zF.addFallback(CF++, "SPECULARTERM"), HF.USESPHERICALFROMREFLECTIONMAP && zF.addFallback(CF++, "USESPHERICALFROMREFLECTIONMAP"), HF.USEIRRADIANCEMAP && zF.addFallback(CF++, "USEIRRADIANCEMAP"), HF.LIGHTMAP && zF.addFallback(CF++, "LIGHTMAP"), HF.NORMAL && zF.addFallback(CF++, "NORMAL"), HF.AMBIENT && zF.addFallback(CF++, "AMBIENT"), HF.EMISSIVE && zF.addFallback(CF++, "EMISSIVE"), HF.VERTEXCOLOR && zF.addFallback(CF++, "VERTEXCOLOR"), HF.MORPHTARGETS && zF.addFallback(CF++, "MORPHTARGETS"), HF.MULTIVIEW && zF.addFallback(0, "MULTIVIEW");
          const qF = [nF.j.PositionKind];
          HF.NORMAL && qF.push(nF.j.NormalKind), HF.TANGENT && qF.push(nF.j.TangentKind);
          for (let FF = 1; FF <= 6; ++FF) HF["UV" + FF] && qF.push(`uv${1===FF?"":FF}`);
          HF.VERTEXCOLOR && qF.push(nF.j.ColorKind), (0, PF.E)(qF, jF, HF, zF), (0, PF.G)(qF, HF), (0, PF.K)(qF, jF, HF), (0, PF.C)(qF, jF, HF);
          let gF = "pbr";
          const iF = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            lF = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, PF.gb)(iF, lF, !0);
          const sF = ["Material", "Scene", "Mesh"],
            ZF = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: HF.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = zF, this._eventInfo.fallbackRank = CF, this._eventInfo.defines = HF, this._eventInfo.uniforms = iF, this._eventInfo.attributes = qF, this._eventInfo.samplers = lF, this._eventInfo.uniformBuffersNames = sF, this._eventInfo.customCode = void 0, this._eventInfo.mesh = jF, this._eventInfo.indexParameters = ZF, this._callbackPluginEventGeneric(128, this._eventInfo), ij.b.AddUniformsAndSamplers(iF, lF), GF.d.AddUniforms(iF), GF.d.AddSamplers(lF), (0, Cj.d)(iF), this._useVertexPulling) {
            const FF = pF?.geometry;
            FF && (this._vertexPullingMetadata = (0, qj.i)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, jF) => {
              iF.push(`vp_${jF}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          cF.e && (cF.e.PrepareUniforms(iF, HF), cF.e.PrepareSamplers(lF, HF)), (0, PF.kb)({
            uniformsNames: iF,
            uniformBuffersNames: sF,
            samplers: lF,
            defines: HF,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const yF = {};
          this.customShaderNameResolve && (gF = this.customShaderNameResolve(gF, iF, sF, lF, HF, qF, yF));
          const JF = HF.toString(),
            RF = KF.createEffect(gF, {
              attributes: qF,
              uniformsNames: iF,
              uniformBuffersNames: sF,
              samplers: lF,
              defines: JF,
              fallbacks: zF,
              onCompiled: oF,
              onError: vF,
              indexParameters: ZF,
              processFinalCode: yF.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: HF.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, KF);
          return this._eventInfo.customCode = void 0, RF
        }
        _prepareDefines(jF, pF, HF) {
          let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const WF = pF.hasThinInstances,
            tF = this.TE(),
            KF = tF.Gl();
          (0, PF.W)(tF, jF, HF, !0, this._maxSimultaneousLights, this._disableLighting), HF._needNormals = !0, (0, PF.bb)(tF, HF);
          const zF = this.needAlphaBlendingForMesh(jF) && this.TE().useOrderIndependentTransparency;
          if ((0, PF.db)(tF, HF, this.canRenderToMRT && !zF), (0, PF.cb)(tF, HF, zF), ij.b.PrepareDefines(KF.currentRenderPassId, jF, HF), HF.METALLICWORKFLOW = this.isMetallicWorkflow(), HF._areTexturesDirty) {
            HF._needUVs = !1;
            for (let FF = 1; FF <= 6; ++FF) HF["MAINUV" + FF] = !1;
            if (tF.texturesEnabled) {
              HF.ALBEDODIRECTUV = 0, HF.BASE_WEIGHTDIRECTUV = 0, HF.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, HF.AMBIENTDIRECTUV = 0, HF.OPACITYDIRECTUV = 0, HF.EMISSIVEDIRECTUV = 0, HF.REFLECTIVITYDIRECTUV = 0, HF.MICROSURFACEMAPDIRECTUV = 0, HF.METALLIC_REFLECTANCEDIRECTUV = 0, HF.REFLECTANCEDIRECTUV = 0, HF.BUMPDIRECTUV = 0, HF.LIGHTMAPDIRECTUV = 0, KF.getCaps().textureLOD && (HF.LODBASEDMICROSFURACE = !0), this._albedoTexture && rF.b.DiffuseTextureEnabled ? ((0, PF.X)(this._albedoTexture, HF, "ALBEDO"), HF.GAMMAALBEDO = this._albedoTexture.gammaSpace) : HF.ALBEDO = !1, this._baseWeightTexture && rF.b.BaseWeightTextureEnabled ? (0, PF.X)(this._baseWeightTexture, HF, "BASE_WEIGHT") : HF.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && rF.b.BaseDiffuseRoughnessTextureEnabled ? (0, PF.X)(this._baseDiffuseRoughnessTexture, HF, "BASE_DIFFUSE_ROUGHNESS") : HF.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && rF.b.AmbientTextureEnabled ? ((0, PF.X)(this._ambientTexture, HF, "AMBIENT"), HF.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : HF.AMBIENT = !1, this._opacityTexture && rF.b.OpacityTextureEnabled ? ((0, PF.X)(this._opacityTexture, HF, "OPACITY"), HF.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : HF.OPACITY = !1;
              const FF = this._getReflectionTexture(),
                jF = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || KF.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, PF.S)(tF, FF, HF, this.realTimeFiltering, this.realTimeFilteringQuality, !jF), this._lightmapTexture && rF.b.LightmapTextureEnabled ? ((0, PF.X)(this._lightmapTexture, HF, "LIGHTMAP"), HF.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, HF.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, HF.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : HF.LIGHTMAP = !1, this._emissiveTexture && rF.b.EmissiveTextureEnabled ? ((0, PF.X)(this._emissiveTexture, HF, "EMISSIVE"), HF.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : HF.EMISSIVE = !1, rF.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, PF.X)(this._metallicTexture, HF, "REFLECTIVITY"), HF.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, HF.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, HF.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, HF.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, HF.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, PF.X)(this._reflectivityTexture, HF, "REFLECTIVITY"), HF.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, HF.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, HF.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : HF.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (HF.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, PF.X)(this._metallicReflectanceTexture, HF, "METALLIC_REFLECTANCE"), HF.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : HF.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, PF.X)(this._reflectanceTexture, HF, "REFLECTANCE"), HF.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : HF.REFLECTANCE = !1) : (HF.METALLIC_REFLECTANCE = !1, HF.REFLECTANCE = !1), this._microSurfaceTexture ? (0, PF.X)(this._microSurfaceTexture, HF, "MICROSURFACEMAP") : HF.MICROSURFACEMAP = !1) : (HF.REFLECTIVITY = !1, HF.MICROSURFACEMAP = !1), KF.getCaps().standardDerivatives && this._bumpTexture && rF.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, PF.X)(this._bumpTexture, HF, "BUMP"), this._useParallax && this._albedoTexture && rF.b.DiffuseTextureEnabled ? (HF.PARALLAX = !0, HF.PARALLAX_RHS = tF.useRightHandedSystem, HF.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : HF.PARALLAX = !1, HF.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (HF.BUMP = !1, HF.PARALLAX = !1, HF.PARALLAX_RHS = !1, HF.PARALLAXOCCLUSION = !1, HF.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && rF.b.ReflectionTextureEnabled ? (HF.ENVIRONMENTBRDF = !0, HF.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (HF.ENVIRONMENTBRDF = !1, HF.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? HF.ALPHAFROMALBEDO = !0 : HF.ALPHAFROMALBEDO = !1
            }
            HF.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === FF.LIGHTFALLOFF_STANDARD ? (HF.USEPHYSICALLIGHTFALLOFF = !1, HF.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === FF.LIGHTFALLOFF_GLTF ? (HF.USEPHYSICALLIGHTFALLOFF = !1, HF.USEGLTFLIGHTFALLOFF = !0) : (HF.USEPHYSICALLIGHTFALLOFF = !0, HF.USEGLTFLIGHTFALLOFF = !1), HF.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? HF.TWOSIDEDLIGHTING = !0 : HF.TWOSIDEDLIGHTING = !1, HF.MIRRORED = !!tF._mirroredCameraPosition, HF.SPECULARAA = KF.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(HF._areTexturesDirty || HF._areMiscDirty) && (HF.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, HF.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, HF.ALPHABLEND = this.needAlphaBlendingForMesh(jF), HF.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, HF.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), HF._areTexturesDirty && (HF.TEXTURE_REPETITION_MODE = KF.version > 1 || KF.isWebGPU ? this.textureRepetitionMode : 0), HF._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(HF), HF.FORCENORMALFORWARD = this._forceNormalForward, HF.RADIANCEOCCLUSION = this._useRadianceOcclusion, HF.HORIZONOCCLUSION = this._useHorizonOcclusion, HF._areMiscDirty && ((0, PF.Z)(jF, tF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(jF), HF, this._applyDecalMapAfterDetailMap, this._useVertexPulling, pF, this._isVertexOutputInvariant), HF.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !jF.isVerticesDataPresent(nF.j.NormalKind), HF.DEBUGMODE = this._debugMode), (0, PF.Q)(tF, KF, this, HF, !!oF, vF, WF), this._eventInfo.defines = HF, this._eventInfo.mesh = jF, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, PF.P)(jF, HF, !0, !0, !0, this._transparencyMode !== FF.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(FF, jF, pF) {
          const HF = {
            clipPlane: !1,
            useInstances: !1,
            ...pF
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const pF = new Dj(this._eventInfo.defineNames),
              oF = this._prepareEffect(FF, FF, pF, void 0, void 0, HF.useInstances, HF.clipPlane);
            this._onEffectCreatedObservable && (Jj.effect = oF, Jj.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Jj)), oF.isReady() ? jF && jF(this) : oF.onCompileObservable.add((() => {
              jF && jF(this)
            }))
          })()
        }
        buildUniformLayout() {
          const FF = this._uniformBuffer;
          FF.addUniform("vAlbedoInfos", 2), FF.addUniform("vBaseWeightInfos", 2), FF.addUniform("vBaseDiffuseRoughnessInfos", 2), FF.addUniform("vAmbientInfos", 4), FF.addUniform("vOpacityInfos", 2), FF.addUniform("vEmissiveInfos", 2), FF.addUniform("vLightmapInfos", 2), FF.addUniform("vReflectivityInfos", 3), FF.addUniform("vMicroSurfaceSamplerInfos", 2), FF.addUniform("vBumpInfos", 3), FF.addUniform("albedoMatrix", 16), FF.addUniform("baseWeightMatrix", 16), FF.addUniform("baseDiffuseRoughnessMatrix", 16), FF.addUniform("ambientMatrix", 16), FF.addUniform("opacityMatrix", 16), FF.addUniform("emissiveMatrix", 16), FF.addUniform("lightmapMatrix", 16), FF.addUniform("reflectivityMatrix", 16), FF.addUniform("microSurfaceSamplerMatrix", 16), FF.addUniform("bumpMatrix", 16), FF.addUniform("vTangentSpaceParams", 2), FF.addUniform("vAlbedoColor", 4), FF.addUniform("baseWeight", 1), FF.addUniform("baseDiffuseRoughness", 1), FF.addUniform("vLightingIntensity", 4), FF.addUniform("pointSize", 1), FF.addUniform("vReflectivityColor", 4), FF.addUniform("vEmissiveColor", 3), FF.addUniform("vAmbientColor", 3), FF.addUniform("vDebugMode", 2), FF.addUniform("vMetallicReflectanceFactors", 4), FF.addUniform("vMetallicReflectanceInfos", 2), FF.addUniform("metallicReflectanceMatrix", 16), FF.addUniform("vReflectanceInfos", 2), FF.addUniform("reflectanceMatrix", 16), FF.addUniform("cameraInfo", 4), FF.addUniform("vTextureRepetitionHexTilingParams", 4), (0, PF.eb)(FF, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(FF, jF, pF) {
          const HF = this.TE(),
            oF = pF.materialDefines;
          if (!oF) return;
          const vF = pF.effect;
          if (!vF) return;
          this._activeEffect = vF, jF.getMeshUniformBuffer().bindToEffect(vF, "Mesh"), jF.transferToEffect(FF);
          const WF = HF.Gl();
          this._uniformBuffer.bindToEffect(vF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, HF, jF, FF, this.isFrozen), ij.b.Bind(WF.currentRenderPassId, this._activeEffect, jF, FF, this);
          const tF = HF.activeCamera;
          tF ? this._uniformBuffer.updateFloat4("cameraInfo", tF.minZ, tF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const KF = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", KF[0], KF[1], KF[2], KF[3]), this._eventInfo.subMesh = pF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), oF.OBJECTSPACE_NORMALMAP && (FF.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const zF = this._mustRebind(HF, vF, pF, jF.visibility),
            CF = WF._features.needToAlwaysBindUniformBuffers;
          (0, PF.g)(jF, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, qj.e)(this._activeEffect, this._vertexPullingMetadata);
          let qF = null;
          const gF = this._uniformBuffer;
          if (zF) {
            if (this.bindViewProjection(vF), qF = this._getReflectionTexture(), !gF.useUbo || !this.isFrozen || !gF.isSync || pF._drawWrapper._forceRebindOnNextCall) {
              if (HF.texturesEnabled && (this._albedoTexture && rF.b.DiffuseTextureEnabled && (gF.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, PF.z)(this._albedoTexture, gF, "albedo")), this._baseWeightTexture && rF.b.BaseWeightTextureEnabled && (gF.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, PF.z)(this._baseWeightTexture, gF, "baseWeight")), this._baseDiffuseRoughnessTexture && rF.b.BaseDiffuseRoughnessTextureEnabled && (gF.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, PF.z)(this._baseDiffuseRoughnessTexture, gF, "baseDiffuseRoughness")), this._ambientTexture && rF.b.AmbientTextureEnabled && (gF.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, PF.z)(this._ambientTexture, gF, "ambient")), this._opacityTexture && rF.b.OpacityTextureEnabled && (gF.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, PF.z)(this._opacityTexture, gF, "opacity")), this._emissiveTexture && rF.b.EmissiveTextureEnabled && (gF.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, PF.z)(this._emissiveTexture, gF, "emissive")), this._lightmapTexture && rF.b.LightmapTextureEnabled && (gF.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, PF.z)(this._lightmapTexture, gF, "lightmap")), rF.b.SpecularTextureEnabled && (this._metallicTexture ? (gF.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, PF.z)(this._metallicTexture, gF, "reflectivity")) : this._reflectivityTexture && (gF.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, PF.z)(this._reflectivityTexture, gF, "reflectivity")), this._metallicReflectanceTexture && (gF.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, PF.z)(this._metallicReflectanceTexture, gF, "metallicReflectance")), this._reflectanceTexture && oF.REFLECTANCE && (gF.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, PF.z)(this._reflectanceTexture, gF, "reflectance")), this._microSurfaceTexture && (gF.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, PF.z)(this._microSurfaceTexture, gF, "microSurfaceSampler"))), this._bumpTexture && WF.getCaps().standardDerivatives && rF.b.BumpTextureEnabled && !this._disableBumpMap && (gF.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, PF.z)(this._bumpTexture, gF, "bump"), HF._mirroredCameraPosition ? gF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : gF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, PF.l)(HF, oF, gF, this._reflectionColor, qF, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && gF.updateFloat("pointSize", this.pointSize), oF.METALLICWORKFLOW) {
                SF.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, SF.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const FF = this.subSurface?._indexOfRefraction ?? 1.5,
                  jF = 1;
                SF.k.Color4[0].b = FF;
                const pF = Math.pow((FF - jF) / (FF + jF), 2);
                SF.k.Color4[0].a = pF, gF.updateDirectColor4("vReflectivityColor", SF.k.Color4[0]), gF.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else gF.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              gF.updateColor3("vEmissiveColor", rF.b.EmissiveTextureEnabled ? this._emissiveColor : SF.e.BlackReadOnly), !oF.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? gF.updateColor4("vAlbedoColor", this._albedoColor, 1) : gF.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), gF.updateFloat("baseWeight", this._baseWeight), gF.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * HF.environmentIntensity, this._lightingInfos.w = this._specularIntensity, gF.updateVector4("vLightingIntensity", this._lightingInfos), HF.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), gF.updateColor3("vAmbientColor", this._globalAmbientColor), gF.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            HF.texturesEnabled && (this._albedoTexture && rF.b.DiffuseTextureEnabled && gF.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && rF.b.BaseWeightTextureEnabled && gF.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && rF.b.BaseDiffuseRoughnessTextureEnabled && gF.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && rF.b.AmbientTextureEnabled && gF.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && rF.b.OpacityTextureEnabled && gF.setTexture("opacitySampler", this._opacityTexture), (0, PF.n)(HF, oF, gF, qF, this.realTimeFiltering), oF.ENVIRONMENTBRDF && gF.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && rF.b.EmissiveTextureEnabled && gF.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && rF.b.LightmapTextureEnabled && gF.setTexture("lightmapSampler", this._lightmapTexture), rF.b.SpecularTextureEnabled && (this._metallicTexture ? gF.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && gF.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && gF.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && oF.REFLECTANCE && gF.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && gF.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && WF.getCaps().standardDerivatives && rF.b.BumpTextureEnabled && !this._disableBumpMap && gF.setTexture("bumpSampler", this._bumpTexture)), this.TE().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(jF) && this.TE().depthPeelingRenderer.bind(vF), this._eventInfo.subMesh = pF, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Cj.g)(this._activeEffect, this, HF), this.bindEyePosition(vF)
          } else CF && (this._needToBindSceneUbo = !0);
          !zF && this.isFrozen && !CF || !HF.lightsEnabled || this._disableLighting || (0, PF.p)(HF, jF, this._activeEffect, oF, this._maxSimultaneousLights), !zF && this.isFrozen || ((HF.fogEnabled && jF.applyFog && HF.fogMode !== EF.e.FOGMODE_NONE || qF || this.subSurface.refractionTexture || jF.receiveShadows || oF.PREPASS || oF.CLUSTLIGHT_BATCH) && this.bindView(vF), (0, PF.h)(HF, jF, this._activeEffect, !0), oF.NUM_MORPH_INFLUENCERS && (0, PF.s)(jF, this._activeEffect), oF.BAKED_VERTEX_ANIMATION_TEXTURE && jF.bakedVertexAnimationManager?.bind(vF, oF.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, PF.r)(oF, this._activeEffect, HF)), this._afterBind(jF, this._activeEffect, pF), gF.update()
        }
        getAnimatables() {
          const FF = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && FF.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && FF.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && FF.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && FF.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && FF.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && FF.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && FF.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? FF.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && FF.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && FF.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && FF.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && FF.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && FF.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && FF.push(this._microSurfaceTexture), FF
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.TE().environmentTexture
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
          const FF = this.TE().enableSubSurfaceForPrePass();
          return FF && (FF.enabled = !0), !0
        }
        dispose(FF, jF) {
          this._breakShaderLoadedCheck = !0, jF && (this._environmentBRDFTexture && this.TE().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(FF, jF)
        }
      }, jF = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(oF[Symbol.metadata] ?? null) : void 0;
        HF = [(0, QF.d)("_markAllSubMeshesAsMiscDirty")], (0, XF.i)(FF, null, HF, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "debugMode" in FF,
            get: FF => FF.debugMode,
            set: (FF, jF) => {
              FF.debugMode = jF
            }
          },
          metadata: jF
        }, WF, tF), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF.PBRMATERIAL_OPAQUE = vF.d.MATERIAL_OPAQUE, FF.PBRMATERIAL_ALPHATEST = vF.d.MATERIAL_ALPHATEST, FF.PBRMATERIAL_ALPHABLEND = vF.d.MATERIAL_ALPHABLEND, FF.PBRMATERIAL_ALPHATESTANDBLEND = vF.d.MATERIAL_ALPHATESTANDBLEND, FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, FF.LIGHTFALLOFF_PHYSICAL = 0, FF.LIGHTFALLOFF_GLTF = 1, FF.LIGHTFALLOFF_STANDARD = 2, FF.ForceGLSL = !1, FF._ShaderLoader = new gj.d((() => [Promise.all([pF.e(651), pF.e(662)]).then((() => pF(65961))), Promise.all([pF.e(656), pF.e(652), pF.e(713), pF.e(665), pF.e(712)]).then((() => pF(65990)))]), (() => [Promise.all([pF.e(670), pF.e(672), pF.e(679)]).then((() => pF(66072))), Promise.all([pF.e(670), pF.e(673), pF.e(716), pF.e(683), pF.e(715)]).then((() => pF(66096)))])), FF
    })();
    Object.getOwnPropertyDescriptor(bj.prototype, "decalMap") || Object.defineProperty(bj.prototype, "decalMap", (0, yj.h)("PBRBaseMaterial", "decalMap")), (0, pF(55234).b)();
    var Oj = pF(42835);
    var Yj = pF(42910),
      Xj = pF(55221),
      Qj = pF(42641),
      mj = pF(42657),
      Ij = pF(42757);
    let Mj = !1;
    const Tj = new SF.h,
      Lj = new SF.h;
    class xj extends Xj.d {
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
          for (let jF = 0; jF < this._textures.length; jF++) this._textures[jF].wrapU = FF
      }
      set wrapV(FF) {
        if (this._textures)
          for (let jF = 0; jF < this._textures.length; jF++) this._textures[jF].wrapV = FF
      }
      constructor(FF, jF, pF, HF, oF, vF) {
        const WF = !(!oF || !oF.generateMipMaps) && oF.generateMipMaps,
          tF = !(!oF || !oF.generateDepthTexture) && oF.generateDepthTexture,
          KF = oF && oF.depthTextureFormat ? oF.depthTextureFormat : 15,
          zF = !oF || void 0 === oF.doNotChangeAspectRatio || oF.doNotChangeAspectRatio,
          CF = !(!oF || !oF.drawOnlyOnFirstAttachmentByDefault) && oF.drawOnlyOnFirstAttachmentByDefault;
        if (super(FF, jF, HF, WF, zF, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), Mj || (Mj = !0, mj.ThinEngine.prototype.restoreSingleAttachment = function() {
            const FF = this._gl;
            this.bindAttachments([FF.BACK])
          }, mj.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const FF = this._gl;
            this.bindAttachments([FF.COLOR_ATTACHMENT0])
          }, mj.ThinEngine.prototype.buildTextureLayout = function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const pF = this._gl,
              HF = [];
            if (jF) HF.push(pF.BACK);
            else
              for (let oF = 0; oF < FF.length; oF++) FF[oF] ? HF.push(pF["COLOR_ATTACHMENT" + oF]) : HF.push(pF.NONE);
            return HF
          }, mj.ThinEngine.prototype.bindAttachments = function(FF) {
            const jF = this._gl,
              pF = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, pF)
              for (let HF = 0; HF < FF.length; HF++) FF[HF] !== jF.NONE && pF[HF] && (0, Ij.g)(pF[HF].format) && (this._integerMRTAttachmentsMask |= 1 << HF);
            jF.drawBuffers(FF)
          }, mj.ThinEngine.prototype.clearAttachments = function(FF, jF, pF, HF) {
            let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const WF = this._currentRenderTarget?.textures;
            let tF = !1;
            if (pF && FF && WF)
              for (let KF = 0; KF < jF.length; KF++) {
                const FF = WF[KF];
                if (jF[KF] !== this._gl.NONE && FF && (0, Ij.g)(FF.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  tF = !0;
                  break
                }
              }
            if (!tF || !FF || !WF) return this.bindAttachments(jF), void this.clear(FF, pF, HF, oF, vF);
            this.bindAttachments(jF), this._applyColorWriteState();
            for (let KF = 0; KF < jF.length; KF++) {
              const pF = WF[KF];
              if (jF[KF] !== this._gl.NONE && pF) {
                let jF = FF;
                if ((0, Ij.g)(pF.format)) {
                  const HF = (0, Ij.h)(pF.type);
                  jF = HF ? Tj : Lj;
                  const oF = HF ? 255 : 1;
                  jF.r = Math.round(FF.r * oF), jF.g = Math.round(FF.g * oF), jF.b = Math.round(FF.b * oF), jF.a = Math.round(FF.a * oF)
                }
                this._clearColorAttachment(KF, jF, pF.format, pF.type)
              }
            }
            if (HF || oF) {
              const FF = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, HF, oF, vF)
              } finally {
                this._integerMRTAttachmentsMask = FF
              }
            }
          }, mj.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              pF = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, FF.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(FF), jF || this.generateMipMapsMultiFramebuffer(FF), pF && (FF._MSAAFramebuffer && this._bindUnboundFramebuffer(FF._framebuffer), pF()), this._bindUnboundFramebuffer(null)
          }, mj.ThinEngine.prototype.createMultipleRenderTarget = function(FF, jF) {
            let pF, HF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              oF = !1,
              vF = !0,
              WF = !1,
              tF = !1,
              KF = 1,
              zF = 1,
              CF = [],
              qF = [],
              gF = [],
              iF = [],
              lF = [],
              sF = [],
              ZF = [],
              yF = [],
              JF = [],
              RF = !1;
            const DF = this._createHardwareRenderTargetWrapper(!0, !1, FF);
            void 0 !== jF && (oF = void 0 !== jF.generateMipMaps && jF.generateMipMaps, vF = void 0 === jF.generateDepthBuffer || jF.generateDepthBuffer, WF = void 0 !== jF.generateStencilBuffer && jF.generateStencilBuffer, tF = void 0 !== jF.generateDepthTexture && jF.generateDepthTexture, KF = jF.GKF ?? 1, zF = jF.samples ?? zF, CF = jF.types || CF, qF = jF.samplingModes || qF, gF = jF.useSRGBBuffers || gF, iF = jF.formats || iF, lF = jF.targetTypes || lF, sF = jF.faceIndex || sF, ZF = jF.layerIndex || ZF, yF = jF.layerCounts || yF, JF = jF.labels || JF, RF = jF.dontCreateTextures ?? !1, this.Ys > 1 && (13 === jF.depthTextureFormat || 17 === jF.depthTextureFormat || 16 === jF.depthTextureFormat || 14 === jF.depthTextureFormat || 18 === jF.depthTextureFormat) && (pF = jF.depthTextureFormat)), void 0 === pF && (pF = WF ? 13 : 14);
            const hF = this._gl,
              bF = this._currentFramebuffer,
              OF = hF.createFramebuffer();
            this._bindUnboundFramebuffer(OF);
            const YF = FF.width ?? FF,
              XF = FF.height ?? FF,
              QF = [],
              IF = [],
              MF = this.Ys > 1 && (13 === pF || 17 === pF || 18 === pF);
            DF.label = jF?.label ?? "MultiRenderTargetWrapper", DF._framebuffer = OF, DF._generateDepthBuffer = tF || vF, DF._generateStencilBuffer = tF ? MF : WF, DF._depthStencilBuffer = this._setupFramebufferDepthAttachments(DF._generateStencilBuffer, DF._generateDepthBuffer, YF, XF, 1, pF), DF._attachments = IF;
            for (let TF = 0; TF < KF; TF++) {
              let FF = qF[TF] || 3,
                jF = CF[TF] || 0,
                pF = gF[TF] || !1;
              const HF = iF[TF] || 5,
                vF = lF[TF] || 3553,
                WF = yF[TF] ?? 1;
              (1 !== jF || this._caps.textureFloatLinearFiltering) && (2 !== jF || this._caps.textureHalfFloatLinearFiltering) || (FF = 1);
              const tF = this._getSamplingParameters(FF, oF);
              1 !== jF || this._caps.textureFloat || (jF = 0, mF.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), pF = pF && this._caps.supportSRGBBuffers && (this.Ys > 1 || this.isWebGPU);
              const KF = this.Ys > 1,
                zF = hF[KF ? "COLOR_ATTACHMENT" + TF : "COLOR_ATTACHMENT" + TF + "_WEBGL"];
              if (IF.push(zF), -1 === vF || RF) continue;
              const sF = new Qj.d(this, 6);
              QF[TF] = sF, hF.activeTexture(hF["TEXTURE" + TF]), hF.bindTexture(vF, sF._hardwareTexture.underlyingResource), hF.texParameteri(vF, hF.TEXTURE_MAG_FILTER, tF.mag), hF.texParameteri(vF, hF.TEXTURE_MIN_FILTER, tF.min), hF.texParameteri(vF, hF.TEXTURE_WRAP_S, hF.CLAMP_TO_EDGE), hF.texParameteri(vF, hF.TEXTURE_WRAP_T, hF.CLAMP_TO_EDGE);
              const ZF = this._getRGBABufferInternalSizedFormat(jF, HF, pF),
                bF = this._getInternalFormat(HF),
                OF = this._getWebGLTextureType(jF);
              if (!KF || 35866 !== vF && 32879 !== vF)
                if (34067 === vF) {
                  for (let FF = 0; FF < 6; FF++) hF.texImage2D(hF.TEXTURE_CUBE_MAP_POSITIVE_X + FF, 0, ZF, YF, XF, 0, bF, OF, null);
                  sF.isCube = !0
                } else hF.texImage2D(hF.TEXTURE_2D, 0, ZF, YF, XF, 0, bF, OF, null);
              else 35866 === vF ? sF.is2DArray = !0 : sF.is3D = !0, sF.baseDepth = sF.depth = WF, hF.texImage3D(vF, 0, ZF, YF, XF, WF, 0, bF, OF, null);
              oF && hF.generateMipmap(vF), this._bindTextureDirectly(vF, null), sF.baseWidth = YF, sF.baseHeight = XF, sF.width = YF, sF.height = XF, sF.isReady = !0, sF.samples = 1, sF.generateMipMaps = oF, sF.samplingMode = FF, sF.type = jF, sF._useSRGBBuffer = pF, sF.format = HF, sF.label = JF[TF] ?? DF.label + "-Texture" + TF, this._internalTexturesCache.push(sF)
            }
            if (tF && this._caps.depthTextureExtension && !RF) {
              const FF = new Qj.d(this, 14);
              let jF = 5,
                HF = hF.DEPTH_COMPONENT16,
                vF = hF.DEPTH_COMPONENT,
                WF = hF.UNSIGNED_SHORT,
                tF = hF.DEPTH_ATTACHMENT;
              this.Ys < 2 ? HF = hF.DEPTH_COMPONENT : 14 === pF ? (jF = 1, WF = hF.FLOAT, HF = hF.DEPTH_COMPONENT32F) : 18 === pF ? (jF = 0, WF = hF.FLOAT_32_UNSIGNED_INT_24_8_REV, HF = hF.DEPTH32F_STENCIL8, vF = hF.DEPTH_STENCIL, tF = hF.DEPTH_STENCIL_ATTACHMENT) : 16 === pF ? (jF = 0, WF = hF.UNSIGNED_INT, HF = hF.DEPTH_COMPONENT24, tF = hF.DEPTH_ATTACHMENT) : 13 !== pF && 17 !== pF || (jF = 12, WF = hF.UNSIGNED_INT_24_8, HF = hF.DEPTH24_STENCIL8, vF = hF.DEPTH_STENCIL, tF = hF.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(hF.TEXTURE_2D, FF, !0), hF.texParameteri(hF.TEXTURE_2D, hF.TEXTURE_MAG_FILTER, hF.NEAREST), hF.texParameteri(hF.TEXTURE_2D, hF.TEXTURE_MIN_FILTER, hF.NEAREST), hF.texParameteri(hF.TEXTURE_2D, hF.TEXTURE_WRAP_S, hF.CLAMP_TO_EDGE), hF.texParameteri(hF.TEXTURE_2D, hF.TEXTURE_WRAP_T, hF.CLAMP_TO_EDGE), hF.texImage2D(hF.TEXTURE_2D, 0, HF, YF, XF, 0, vF, WF, null), hF.framebufferTexture2D(hF.FRAMEBUFFER, tF, hF.TEXTURE_2D, FF._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(hF.TEXTURE_2D, null), DF._depthStencilTexture = FF, DF._depthStencilTextureWithStencil = MF, FF.baseWidth = YF, FF.baseHeight = XF, FF.width = YF, FF.height = XF, FF.isReady = !0, FF.samples = 1, FF.generateMipMaps = oF, FF.samplingMode = 1, FF.format = pF, FF.type = jF, FF.label = DF.label + "-DepthStencil", QF[KF] = FF, this._internalTexturesCache.push(FF)
            }
            if (DF.setTextures(QF), HF && hF.drawBuffers(IF), this._bindUnboundFramebuffer(bF), DF.setLayerAndFaceIndices(ZF, sF), this.resetTextureCache(), RF) {
              if (zF > 1) {
                const FF = hF.createFramebuffer();
                if (!FF) throw new Error("Unable to create multi sampled framebuffer");
                DF._samples = zF, DF._MSAAFramebuffer = FF, KF > 0 && HF && (this._bindUnboundFramebuffer(FF), hF.drawBuffers(IF), this._bindUnboundFramebuffer(bF))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(DF, zF, HF);
            return DF
          }, mj.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(FF, jF) {
            let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Ys < 2 || !FF) return 1;
            if (FF.samples === jF) return jF;
            const HF = this._gl;
            jF = Math.min(jF, this.getCaps().maxMSAASamples), FF._depthStencilBuffer && (HF.deleteRenderbuffer(FF._depthStencilBuffer), FF._depthStencilBuffer = null), FF._MSAAFramebuffer && (HF.deleteFramebuffer(FF._MSAAFramebuffer), FF._MSAAFramebuffer = null);
            const oF = FF._attachments.length;
            for (let WF = 0; WF < oF; WF++) {
              const jF = FF.textures[WF]._hardwareTexture;
              jF?.releaseMSAARenderBuffers()
            }
            if (jF > 1 && "function" === typeof HF.renderbufferStorageMultisample) {
              const vF = HF.createFramebuffer();
              if (!vF) throw new Error("Unable to create multi sampled framebuffer");
              FF._MSAAFramebuffer = vF, this._bindUnboundFramebuffer(vF);
              const WF = [];
              for (let pF = 0; pF < oF; pF++) {
                const oF = FF.textures[pF],
                  vF = oF._hardwareTexture,
                  tF = HF[this.Ys > 1 ? "COLOR_ATTACHMENT" + pF : "COLOR_ATTACHMENT" + pF + "_WEBGL"],
                  KF = this._createRenderBuffer(oF.width, oF.height, jF, -1, this._getRGBABufferInternalSizedFormat(oF.type, oF.format, oF._useSRGBBuffer), tF);
                if (!KF) throw new Error("Unable to create multi sampled framebuffer");
                vF.addMSAARenderBuffer(KF), oF.samples = jF, WF.push(tF)
              }
              pF && HF.drawBuffers(WF)
            } else this._bindUnboundFramebuffer(FF._framebuffer);
            const vF = FF._depthStencilTexture ? FF._depthStencilTexture.format : void 0;
            return FF._depthStencilBuffer = this._setupFramebufferDepthAttachments(FF._generateStencilBuffer, FF._generateDepthBuffer, FF.width, FF.height, jF, vF), this._bindUnboundFramebuffer(null), FF._samples = jF, jF
          }, mj.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(FF) {
            const jF = FF,
              pF = this._gl;
            if (jF.isMulti)
              for (let HF = 0; HF < jF._attachments.length; HF++) {
                const FF = jF.textures[HF];
                !FF?.generateMipMaps || FF?.isCube || FF?.is3D || (this._bindTextureDirectly(pF.TEXTURE_2D, FF, !0), pF.generateMipmap(pF.TEXTURE_2D), this._bindTextureDirectly(pF.TEXTURE_2D, null))
              }
          }, mj.ThinEngine.prototype.resolveMultiFramebuffer = function(FF) {
            const jF = FF,
              pF = this._gl;
            if (!jF._MSAAFramebuffer || !jF.isMulti) return;
            let HF = jF.resolveMSAAColors ? pF.COLOR_BUFFER_BIT : 0;
            HF |= jF._generateDepthBuffer && jF.resolveMSAADepth ? pF.DEPTH_BUFFER_BIT : 0, HF |= jF._generateStencilBuffer && jF.resolveMSAAStencil ? pF.STENCIL_BUFFER_BIT : 0;
            const oF = jF._attachments,
              vF = oF.length;
            pF.bindFramebuffer(pF.READ_FRAMEBUFFER, jF._MSAAFramebuffer), pF.bindFramebuffer(pF.DRAW_FRAMEBUFFER, jF._framebuffer);
            for (let WF = 0; WF < vF; WF++) {
              const FF = jF.textures[WF];
              for (let jF = 0; jF < vF; jF++) oF[jF] = pF.NONE;
              oF[WF] = pF[this.Ys > 1 ? "COLOR_ATTACHMENT" + WF : "COLOR_ATTACHMENT" + WF + "_WEBGL"], pF.readBuffer(oF[WF]), pF.drawBuffers(oF), pF.blitFramebuffer(0, 0, FF.width, FF.height, 0, 0, FF.width, FF.height, HF, pF.NEAREST)
            }
            for (let WF = 0; WF < vF; WF++) oF[WF] = pF[this.Ys > 1 ? "COLOR_ATTACHMENT" + WF : "COLOR_ATTACHMENT" + WF + "_WEBGL"];
            pF.drawBuffers(oF), pF.bindFramebuffer(this._gl.FRAMEBUFFER, jF._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = vF;
        const qF = [],
          gF = [],
          iF = [],
          lF = [],
          sF = [],
          ZF = [],
          yF = [],
          JF = [];
        this._initTypes(pF, qF, gF, iF, lF, sF, ZF, yF, JF, oF);
        const RF = !oF || void 0 === oF.generateDepthBuffer || oF.generateDepthBuffer,
          DF = !(!oF || void 0 === oF.generateStencilBuffer) && oF.generateStencilBuffer,
          hF = oF && oF.samples ? oF.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: gF,
          generateMipMaps: WF,
          generateDepthBuffer: RF,
          generateStencilBuffer: DF,
          generateDepthTexture: tF,
          depthTextureFormat: KF,
          types: qF,
          GKF: pF,
          useSRGBBuffers: iF,
          samples: hF,
          formats: lF,
          targetTypes: sF,
          faceIndex: ZF,
          layerIndex: yF,
          layerCounts: JF,
          labels: vF,
          label: FF
        }, this._count = pF, this._drawOnlyOnFirstAttachmentByDefault = CF, pF > 0 && (this._createInternalTextures(), this._createTextures(vF))
      }
      _initTypes(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        for (let CF = 0; CF < FF; CF++) zF && zF.types && void 0 !== zF.types[CF] ? jF.push(zF.types[CF]) : jF.push(zF && zF.defaultType ? zF.defaultType : 0), zF && zF.samplingModes && void 0 !== zF.samplingModes[CF] ? pF.push(zF.samplingModes[CF]) : pF.push(MF.g.BILINEAR_SAMPLINGMODE), zF && zF.useSRGBBuffers && void 0 !== zF.useSRGBBuffers[CF] ? HF.push(zF.useSRGBBuffers[CF]) : HF.push(!1), zF && zF.formats && void 0 !== zF.formats[CF] ? oF.push(zF.formats[CF]) : oF.push(5), zF && zF.targetTypes && void 0 !== zF.targetTypes[CF] ? vF.push(zF.targetTypes[CF]) : vF.push(3553), zF && zF.faceIndex && void 0 !== zF.faceIndex[CF] ? WF.push(zF.faceIndex[CF]) : WF.push(0), zF && zF.layerIndex && void 0 !== zF.layerIndex[CF] ? tF.push(zF.layerIndex[CF]) : tF.push(0), zF && zF.layerCounts && void 0 !== zF.layerCounts[CF] ? KF.push(zF.layerCounts[CF]) : KF.push(1)
      }
      _createInternaTextureIndexMapping() {
        const FF = {},
          jF = [];
        if (!this._renderTarget) return jF;
        const pF = this._renderTarget.textures;
        for (let HF = 0; HF < pF.length; HF++) {
          const oF = pF[HF];
          if (!oF) continue;
          const vF = FF[oF.uniqueId];
          void 0 !== vF ? jF[HF] = vF : FF[oF.uniqueId] = HF
        }
        return jF
      }
      _rebuild() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || FF) return;
        const HF = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), jF && (this._releaseTextures(), this._createTextures(pF));
        const oF = this._renderTarget.textures;
        for (let vF = 0; vF < oF.length; vF++) {
          const FF = this._textures[vF];
          void 0 !== HF[vF] && this._renderTarget.setTexture(oF[HF[vF]], vF), FF._texture = oF[vF], FF._texture && (FF._noMipmap = !FF._texture.useMipMaps, FF._useSRGBBuffer = FF._texture._useSRGBBuffer)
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
        const jF = this._renderTarget.textures;
        this._textures = [];
        for (let pF = 0; pF < jF.length; pF++) {
          const HF = new MF.g(null, this.TE());
          FF?.[pF] && (HF.name = FF[pF]), HF._texture = jF[pF], HF._texture && (HF._noMipmap = !HF._texture.useMipMaps, HF._useSRGBBuffer = HF._texture._useSRGBBuffer), this._textures.push(HF)
        }
      }
      setInternalTexture(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === jF && (this._texture = FF), this.renderTarget.setTexture(FF, jF, pF), this.textures[jF] || (this.textures[jF] = new MF.g(null, this.TE()), this.textures[jF].name = this._textureNames?.[jF] ?? this.textures[jF].name), this.textures[jF]._texture = FF, this.textures[jF]._noMipmap = !FF.useMipMaps, this.textures[jF]._useSRGBBuffer = FF._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[jF] = FF.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[jF] = FF.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[jF] = FF._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[jF])) {
          let pF;
          pF = FF.is2DArray ? 35866 : FF.isCube ? 34067 : FF.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[jF] = pF
        }
      }
      setLayerAndFaceIndex(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[FF] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[FF] = jF), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[FF] = pF), this.renderTarget.setLayerAndFaceIndex(FF, jF, pF))
      }
      setLayerAndFaceIndices(FF, jF) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = FF, this._multiRenderTargetOptions.faceIndex = jF, this.renderTarget.setLayerAndFaceIndices(FF, jF))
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
      updateCount(FF, jF, pF) {
        this._multiRenderTargetOptions.GKF = FF, this._count = FF;
        const HF = [],
          oF = [],
          vF = [],
          WF = [],
          tF = [],
          KF = [],
          zF = [],
          CF = [];
        this._textureNames = pF, this._initTypes(FF, HF, oF, vF, WF, tF, KF, zF, CF, jF), this._multiRenderTargetOptions.types = HF, this._multiRenderTargetOptions.samplingModes = oF, this._multiRenderTargetOptions.useSRGBBuffers = vF, this._multiRenderTargetOptions.formats = WF, this._multiRenderTargetOptions.targetTypes = tF, this._multiRenderTargetOptions.faceIndex = KF, this._multiRenderTargetOptions.layerIndex = zF, this._multiRenderTargetOptions.layerCounts = CF, this._multiRenderTargetOptions.labels = pF, this._rebuild(!1, !0, pF)
      }
      _unbindFrameBuffer(FF, jF) {
        this._renderTarget && FF.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(jF)
        }))
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), FF ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const FF = this._renderTarget?.textures;
        if (FF) {
          for (let jF = FF.length - 1; jF >= 0; jF--) this._textures[jF]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var fj = pF(42972);
    class aj {
      constructor(FF) {
        this.name = fj.e.NAME_GEOMETRYBUFFERRENDERER, this.CZ = FF
      }
      register() {
        this.CZ._gatherRenderTargetsStage.registerStep(fj.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(FF) {
        this.CZ._geometryBufferRenderer && FF.push(this.CZ._geometryBufferRenderer.getGBuffer())
      }
    }
    let Vj = !1;
    var Ej;
    ! function(FF) {
      FF[FF.Small = 0] = "Small", FF[FF.Medium = 1] = "Medium", FF[FF.Large = 2] = "Large", FF[FF.ExtraLarge = 3] = "ExtraLarge"
    }(Ej || (Ej = {}));
    const dj = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      nj = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class Bj {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(FF) {
        if (FF && this._enableMeshBlendTag && !this._scene.Gl().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(FF, jF) {
        FF === Bj.POSITION_TEXTURE_TYPE ? (this._positionIndex = jF, this._enablePosition = !0) : FF === Bj.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = jF, this._enableVelocity = !0) : FF === Bj.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = jF, this._enableVelocityLinear = !0) : FF === Bj.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = jF, this._enableReflectivity = !0) : FF === Bj.DEPTH_TEXTURE_TYPE ? (this._depthIndex = jF, this._enableDepth = !0) : FF === Bj.NORMAL_TEXTURE_TYPE ? (this._normalIndex = jF, this._enableNormal = !0) : FF === Bj.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = jF, this._enableScreenspaceDepth = !0) : FF === Bj.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = jF, this._enableIrradiance = !0) : FF === Bj.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = jF, this._enableObjectId = !0) : FF === Bj.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = jF, this._enableMeshBlendTag = !0)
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
          case Bj.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case Bj.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case Bj.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case Bj.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case Bj.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case Bj.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case Bj.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case Bj.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case Bj.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case Bj.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const FF = this._scene.Gl(),
            jF = Math.min(FF.getCaps().maxDrawBuffers ?? 1, 8),
            pF = this._assignRenderTargetIndices()[0] + 1;
          if (FF.getCaps().drawBuffersExtension && pF > jF) throw new Error(`GeometryBufferRenderer: ${pF} color attachments were requested, but this engine supports at most ${jF}`)
        }
        this._enableObjectId = FF, FF || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(FF) {
        if (this._enableMeshBlendTag !== FF) {
          if (FF) {
            const FF = this._scene.Gl();
            if (! function(FF) {
                return "NATIVE" !== FF.shaderPlatformName && (FF.isWebGPU || 2 === FF.Ys)
              }(FF)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !FF.isWebGPU && !FF.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const jF = Math.min(FF.getCaps().maxDrawBuffers ?? 1, 8),
                pF = this._assignRenderTargetIndices()[0] + 1;
              if (FF.getCaps().drawBuffersExtension && pF > jF) throw new Error(`GeometryBufferRenderer: ${pF} color attachments were requested, but this engine supports at most ${jF}`)
            }
          }
          this._enableMeshBlendTag = FF, FF || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get CZ() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        var oF;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new SF.h(0, 0, 0, 0), this._clearDepthColor = new SF.h(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = FF, this._ratioOrDimensions = jF, this._useUbo = FF.Gl().supportsUniformBuffers, this._depthFormat = pF, this._textureTypesAndFormats = HF || {}, this._initShaderSourceAsync(), oF = Bj, Vj || (Vj = !0, Object.defineProperty(EF.e.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(FF) {
            FF && FF.isSupported && (this._geometryBufferRenderer = FF)
          },
          enumerable: !0,
          configurable: !0
        }), EF.e.prototype.enableGeometryBufferRenderer = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            pF = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new oF(this, FF, jF, pF), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, EF.e.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, oF._SceneComponentInitialization = FF => {
          let jF = FF._getComponent(fj.e.NAME_GEOMETRYBUFFERRENDERER);
          jF || (jF = new aj(FF), FF.PoF(jF))
        }), Bj._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.Gl().isWebGPU && !Bj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([pF.e(671).then((() => pF(66275))), Promise.all([pF.e(670), pF.e(682)]).then((() => pF(66280)))])) : await Promise.all([pF.e(654).then((() => pF(66283))), pF.e(653).then((() => pF(66288)))]), this._shadersLoaded = !0
      }
      isReady(FF, jF) {
        if (!this._shadersLoaded) return !1;
        const pF = FF.rl();
        if (pF && pF.disableDepthWrite) return !1;
        if (function(FF) {
            return FF._isGaussianSplatting || "GaussianSplattingMesh" === (jF = FF.getClassName()) || "GaussianSplattingStream" === jF;
            var jF
          }(FF.getMesh())) return !1;
        const HF = [],
          oF = [nF.j.PositionKind],
          vF = FF.getMesh();
        vF.isVerticesDataPresent(nF.j.NormalKind) && (HF.push("#define HAS_NORMAL_ATTRIBUTE"), oF.push(nF.j.NormalKind));
        let WF = !1,
          tF = !1;
        if (pF) {
          let FF = !1;
          if (pF.needAlphaTestingForMesh(vF) && pF.getAlphaTestTexture() && (HF.push("#define ALPHATEST"), HF.push(`#define ALPHATEST_UV${pF.getAlphaTestTexture().coordinatesIndex+1}`), FF = !0), (pF.bumpTexture || pF.normalTexture || pF.geometryNormalTexture) && rF.b.BumpTextureEnabled) {
            const jF = pF.bumpTexture || pF.normalTexture || pF.geometryNormalTexture;
            HF.push("#define BUMP"), HF.push(`#define BUMP_UV${jF.coordinatesIndex+1}`), FF = !0
          }
          if (this._enableReflectivity) {
            let jF = !1;
            if ("PBRMetallicRoughnessMaterial" === pF.getClassName()) pF.metallicRoughnessTexture && (HF.push("#define ORMTEXTURE"), HF.push(`#define REFLECTIVITY_UV${pF.metallicRoughnessTexture.coordinatesIndex+1}`), HF.push("#define METALLICWORKFLOW"), FF = !0, jF = !0), null != pF.metallic && (HF.push("#define METALLIC"), HF.push("#define METALLICWORKFLOW"), jF = !0), null != pF.roughness && (HF.push("#define ROUGHNESS"), HF.push("#define METALLICWORKFLOW"), jF = !0), jF && (pF.baseTexture && (HF.push("#define ALBEDOTEXTURE"), HF.push(`#define ALBEDO_UV${pF.baseTexture.coordinatesIndex+1}`), pF.baseTexture.gammaSpace && HF.push("#define GAMMAALBEDO"), FF = !0), pF.baseColor && HF.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === pF.getClassName()) pF.specularGlossinessTexture ? (HF.push("#define SPECULARGLOSSINESSTEXTURE"), HF.push(`#define REFLECTIVITY_UV${pF.specularGlossinessTexture.coordinatesIndex+1}`), FF = !0, pF.specularGlossinessTexture.gammaSpace && HF.push("#define GAMMAREFLECTIVITYTEXTURE")) : pF.specularColor && HF.push("#define REFLECTIVITYCOLOR"), null != pF.glossiness && HF.push("#define GLOSSINESS");
            else if ("PBRMaterial" === pF.getClassName()) pF.metallicTexture && (HF.push("#define ORMTEXTURE"), HF.push(`#define REFLECTIVITY_UV${pF.metallicTexture.coordinatesIndex+1}`), HF.push("#define METALLICWORKFLOW"), FF = !0, jF = !0), null != pF.metallic && (HF.push("#define METALLIC"), HF.push("#define METALLICWORKFLOW"), jF = !0), null != pF.roughness && (HF.push("#define ROUGHNESS"), HF.push("#define METALLICWORKFLOW"), jF = !0), jF ? (pF.albedoTexture && (HF.push("#define ALBEDOTEXTURE"), HF.push(`#define ALBEDO_UV${pF.albedoTexture.coordinatesIndex+1}`), pF.albedoTexture.gammaSpace && HF.push("#define GAMMAALBEDO"), FF = !0), pF.albedoColor && HF.push("#define ALBEDOCOLOR")) : (pF.reflectivityTexture ? (HF.push("#define SPECULARGLOSSINESSTEXTURE"), HF.push(`#define REFLECTIVITY_UV${pF.reflectivityTexture.coordinatesIndex+1}`), pF.reflectivityTexture.gammaSpace && HF.push("#define GAMMAREFLECTIVITYTEXTURE"), FF = !0) : pF.reflectivityColor && HF.push("#define REFLECTIVITYCOLOR"), null != pF.microSurface && HF.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === pF.getClassName()) pF.specularTexture && (HF.push("#define REFLECTIVITYTEXTURE"), HF.push(`#define REFLECTIVITY_UV${pF.specularTexture.coordinatesIndex+1}`), pF.specularTexture.gammaSpace && HF.push("#define GAMMAREFLECTIVITYTEXTURE"), FF = !0), pF.specularColor && HF.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === pF.getClassName()) {
              const jF = pF;
              HF.push("#define METALLIC"), HF.push("#define ROUGHNESS"), jF._useRoughnessFromMetallicTextureGreen && jF.baseMetalnessTexture ? (HF.push("#define ORMTEXTURE"), HF.push(`#define REFLECTIVITY_UV${jF.baseMetalnessTexture.coordinatesIndex+1}`), FF = !0) : jF.baseMetalnessTexture ? (HF.push("#define METALLIC_TEXTURE"), HF.push(`#define METALLIC_UV${jF.baseMetalnessTexture.coordinatesIndex+1}`), FF = !0) : jF.specularRoughnessTexture && (HF.push("#define ROUGHNESS_TEXTURE"), HF.push(`#define ROUGHNESS_UV${jF.specularRoughnessTexture.coordinatesIndex+1}`), FF = !0), jF.baseColorTexture && (HF.push("#define ALBEDOTEXTURE"), HF.push(`#define ALBEDO_UV${jF.baseColorTexture.coordinatesIndex+1}`), jF.baseColorTexture.gammaSpace && HF.push("#define GAMMAALBEDO"), FF = !0), jF.baseColor && HF.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (HF.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === pF.getClassName())) {
            const jF = pF;
            jF.subsurfaceWeight > 0 && jF.subsurfaceWeightTexture && (HF.push("#define SUBSURFACE_WEIGHT"), HF.push(`#define SUBSURFACEWEIGHT_UV${jF.subsurfaceWeightTexture.coordinatesIndex+1}`), FF = !0), jF.transmissionWeight > 0 && jF.transmissionWeightTexture && (HF.push("#define TRANSMISSION_WEIGHT"), HF.push(`#define TRANSMISSIONWEIGHT_UV${jF.transmissionWeightTexture.coordinatesIndex+1}`), FF = !0)
          }
          FF && (HF.push("#define NEED_UV"), vF.isVerticesDataPresent(nF.j.UVKind) && (oF.push(nF.j.UVKind), HF.push("#define UV1"), WF = !0), vF.isVerticesDataPresent(nF.j.UV2Kind) && (oF.push(nF.j.UV2Kind), HF.push("#define UV2"), tF = !0))
        }
        if (this._enableDepth && (HF.push("#define DEPTH"), HF.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (HF.push("#define NORMAL"), HF.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (HF.push("#define POSITION"), HF.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (HF.push("#define VELOCITY"), HF.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(vF) && HF.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (HF.push("#define VELOCITY_LINEAR"), HF.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(vF) && HF.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (HF.push("#define REFLECTIVITY"), HF.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (HF.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), HF.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          HF.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), HF.push("#define IRRADIANCE");
          const FF = this._scene;
          if (FF.environmentTexture) {
            const jF = {};
            let oF = !1,
              vF = 0;
            "OpenPBRMaterial" !== pF.getClassName() && "StandardMaterial" !== pF.getClassName() && "PBRMetallicRoughnessMaterial" !== pF.getClassName() && "PBRSpecularGlossinessMaterial" !== pF.getClassName() && "PBRMaterial" !== pF.getClassName() || (oF = !!pF.realtimeFiltering, vF = pF.realtimeFilteringQuality || 0), (0, PF.S)(FF, FF.environmentTexture, jF, oF, vF, !0);
            for (const FF in jF) jF[FF] && HF.push("#define " + FF);
            jF.USEIRRADIANCEMAP || HF.push("#define SPHERICAL_HARMONICS");
            const WF = FF.postProcessRenderPipelineManager.supportedPipelines.find((FF => "IBLShadowsRenderPipeline" === FF.getClassName()));
            if (WF) {
              const FF = WF;
              FF._getAccumulatedTexture() && (HF.push("#define IBL_SHADOW_TEXTURE"), FF.coloredShadows && HF.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (HF.push("#define OBJECT_ID"), HF.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (HF.push("#define MESH_BLEND_TAG"), HF.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && HF.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && HF.push("#define ENCODE_NORMAL"), vF.useBones && vF.computeBonesUsingShaders && vF.skeleton ? (oF.push(nF.j.MatricesIndicesKind), oF.push(nF.j.MatricesWeightsKind), vF.numBoneInfluencers > 4 && (oF.push(nF.j.MatricesIndicesExtraKind), oF.push(nF.j.MatricesWeightsExtraKind)), HF.push("#define NUM_BONE_INFLUENCERS " + vF.numBoneInfluencers), HF.push("#define BONETEXTURE " + vF.skeleton.isUsingTextureForMatrices), HF.push("#define BonesPerMesh " + (vF.skeleton.bones.length + 1))) : (HF.push("#define NUM_BONE_INFLUENCERS 0"), HF.push("#define BONETEXTURE false"), HF.push("#define BonesPerMesh 0"));
        const KF = vF.morphTargetManager ? (0, PF.N)(vF.morphTargetManager, HF, oF, vF, !0, !0, !1, WF, tF, !1) : 0;
        jF && (HF.push("#define INSTANCES"), (0, PF.mb)(oF, this._enableVelocity || this._enableVelocityLinear), FF.getRenderingMesh().hasThinInstances && HF.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? HF.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : HF.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, Cj.n)(pF, this._scene, HF);
        const zF = this._scene.Gl(),
          CF = FF._getDrawWrapper(void 0, !0),
          qF = CF.defines,
          gF = HF.join("\n");
        return qF !== gF && CF.setEffect(zF.createEffect("geometry", {
          attributes: oF,
          uniformsNames: nj,
          samplers: dj,
          defines: gF,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: KF
          },
          shaderLanguage: this.shaderLanguage
        }, zF), gF), CF.effect.isReady()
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
          this._scene.Gl().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.CZ.Gl()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.CZ.Gl().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const FF = [],
          jF = [];
        let pF = 0;
        return this._enableDepth && (this._depthIndex = pF, pF++, FF.push("gBuffer_Depth"), jF.push(this._textureTypesAndFormats[Bj.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = pF, pF++, FF.push("gBuffer_Normal"), jF.push(this._textureTypesAndFormats[Bj.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = pF, pF++, FF.push("gBuffer_Position"), jF.push(this._textureTypesAndFormats[Bj.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = pF, pF++, FF.push("gBuffer_Velocity"), jF.push(this._textureTypesAndFormats[Bj.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = pF, pF++, FF.push("gBuffer_VelocityLinear"), jF.push(this._textureTypesAndFormats[Bj.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = pF, pF++, FF.push("gBuffer_Reflectivity"), jF.push(this._textureTypesAndFormats[Bj.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = pF, pF++, FF.push("gBuffer_ScreenspaceDepth"), jF.push(this._textureTypesAndFormats[Bj.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = pF, pF++, FF.push("gBuffer_Irradiance"), jF.push(this._textureTypesAndFormats[Bj.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = pF, pF++, FF.push("gBuffer_ObjectId"), jF.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = pF, pF++, FF.push("gBuffer_MeshBlendTag"), jF.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [pF, FF, jF]
      }
      _createRenderTargets() {
        const FF = this._scene.Gl(),
          [jF, pF, HF] = this._assignRenderTargetIndices(),
          oF = Math.min(FF.getCaps().maxDrawBuffers ?? 1, 8);
        if (FF.getCaps().drawBuffersExtension && jF > oF) throw new Error(`GeometryBufferRenderer: ${jF} color attachments were requested, but this engine supports at most ${oF}`);
        let WF = 0;
        FF._caps.textureFloat && FF._caps.textureFloatLinearFiltering ? WF = 1 : FF._caps.textureHalfFloat && FF._caps.textureHalfFloatLinearFiltering && (WF = 2);
        const tF = this._getRenderTargetDimensions(),
          KF = [],
          zF = [],
          CF = [];
        for (const vF of HF) vF ? (KF.push(vF.textureType), zF.push(vF.textureFormat), CF.push(vF.samplingMode ?? 2)) : (KF.push(WF), zF.push(5), CF.push(2));
        if (this._normalsAreUnsigned = 11 === KF[Bj.NORMAL_TEXTURE_TYPE] || 13 === KF[Bj.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new xj("gBuffer", tF, jF, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: KF,
            formats: zF,
            samplingModes: CF,
            depthTextureFormat: this._depthFormat
          }, pF.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = MF.g.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = MF.g.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const qF = [!0],
          gF = [!1],
          iF = [!0];
        for (let vF = 1; vF < jF; ++vF) qF.push(!0), iF.push(!1), gF.push(!0);
        const lF = FF.buildTextureLayout(qF),
          sF = FF.buildTextureLayout(gF),
          ZF = FF.buildTextureLayout(iF);
        this._multiRenderTarget.onClearObservable.add((FF => {
          const jF = this.useSpecificClearForDepthTexture ? sF : lF;
          FF.clearAttachments(this._clearColor, jF, !0, !0, !0), this.useSpecificClearForDepthTexture && FF.clearAttachments(this._clearDepthColor, ZF, !0, !1, !1), FF.bindAttachments(lF)
        })), this._resizeObserver = FF.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const yF = FF => {
          const jF = FF.getRenderingMesh(),
            pF = FF.getEffectiveMesh(),
            HF = this._scene,
            oF = HF.Gl(),
            WF = FF.rl();
          if (!WF) return;
          if (pF._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[pF.uniqueId] && (this._previousTransformationMatrices[pF.uniqueId] = {
              fq: dF.e.Identity(),
              viewProjection: HF.getTransformMatrix()
            }, jF.skeleton)) {
            const FF = jF.skeleton.getTransformMatrices(jF);
            this._previousBonesTransformationMatrices[jF.uniqueId] = this._copyBonesTransformationMatrices(FF, new Float32Array(FF.length))
          }
          const tF = jF._getInstancesRenderList(FF._id, !!FF.getReplacementMesh());
          if (tF.mustReturn) return;
          const KF = oF.getCaps().instancedArrays && (null !== tF.visibleInstances[FF._id] || jF.hasThinInstances),
            zF = pF.getWorldMatrix();
          if (this.isReady(FF, KF)) {
            const CF = FF._getDrawWrapper();
            if (!CF) return;
            const qF = CF.effect;
            let gF;
            oF.enableEffect(CF), KF || jF._bind(FF, qF, WF.fillMode), this._useUbo ? ((0, PF.w)(qF, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (qF.setMatrix("viewProjection", HF.getTransformMatrix()), qF.setMatrix("view", HF.getViewMatrix()), this._scene.bindEyePosition(qF, "vEyePosition"));
            if (jF._instanceDataStorage.isFrozen || !WF.backFaceCulling && null === WF.sideOrientation) gF = jF._effectiveSideOrientation;
            else {
              const FF = pF._getWorldMatrixDeterminant();
              gF = WF._getEffectiveOrientation(jF), FF < 0 && (gF = gF === vF.d.ClockWiseSideOrientation ? vF.d.CounterClockWiseSideOrientation : vF.d.ClockWiseSideOrientation)
            }
            if (WF._preBind(CF, gF), WF.needAlphaTestingForMesh(pF)) {
              const FF = WF.getAlphaTestTexture();
              FF && (qF.setTexture("diffuseSampler", FF), qF.setMatrix("diffuseMatrix", FF.getTextureMatrix()), qF.setFloat("alphaCutOff", WF.alphaCutOff ?? .4))
            }
            if ((WF.bumpTexture || WF.normalTexture || WF.geometryNormalTexture) && HF.Gl().getCaps().standardDerivatives && rF.b.BumpTextureEnabled) {
              const FF = WF.bumpTexture || WF.normalTexture || WF.geometryNormalTexture;
              qF.setFloat3("vBumpInfos", FF.coordinatesIndex, 1 / FF.level, WF.parallaxScaleBias), qF.setMatrix("bumpMatrix", FF.getTextureMatrix()), qF.setTexture("bumpSampler", FF), qF.setFloat2("vTangentSpaceParams", WF.invertNormalMapX ? -1 : 1, WF.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === WF.getClassName()) null !== WF.metallicRoughnessTexture && (qF.setTexture("reflectivitySampler", WF.metallicRoughnessTexture), qF.setMatrix("reflectivityMatrix", WF.metallicRoughnessTexture.getTextureMatrix())), null !== WF.metallic && qF.setFloat("metallic", WF.metallic), null !== WF.roughness && qF.setFloat("glossiness", 1 - WF.roughness), null !== WF.baseTexture && (qF.setTexture("albedoSampler", WF.baseTexture), qF.setMatrix("albedoMatrix", WF.baseTexture.getTextureMatrix())), null !== WF.baseColor && qF.setColor3("albedoColor", WF.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === WF.getClassName()) null !== WF.specularGlossinessTexture ? (qF.setTexture("reflectivitySampler", WF.specularGlossinessTexture), qF.setMatrix("reflectivityMatrix", WF.specularGlossinessTexture.getTextureMatrix())) : null !== WF.specularColor && qF.setColor3("reflectivityColor", WF.specularColor), null !== WF.glossiness && qF.setFloat("glossiness", WF.glossiness);
            else if ("PBRMaterial" === WF.getClassName()) null !== WF.metallicTexture && (qF.setTexture("reflectivitySampler", WF.metallicTexture), qF.setMatrix("reflectivityMatrix", WF.metallicTexture.getTextureMatrix())), null !== WF.metallic && qF.setFloat("metallic", WF.metallic), null !== WF.roughness && qF.setFloat("glossiness", 1 - WF.roughness), null !== WF.roughness || null !== WF.metallic || null !== WF.metallicTexture ? (null !== WF.albedoTexture && (qF.setTexture("albedoSampler", WF.albedoTexture), qF.setMatrix("albedoMatrix", WF.albedoTexture.getTextureMatrix())), null !== WF.albedoColor && qF.setColor3("albedoColor", WF.albedoColor)) : (null !== WF.reflectivityTexture ? (qF.setTexture("reflectivitySampler", WF.reflectivityTexture), qF.setMatrix("reflectivityMatrix", WF.reflectivityTexture.getTextureMatrix())) : null !== WF.reflectivityColor && qF.setColor3("reflectivityColor", WF.reflectivityColor), null !== WF.microSurface && qF.setFloat("glossiness", WF.microSurface));
            else if ("StandardMaterial" === WF.getClassName()) null !== WF.specularTexture && (qF.setTexture("reflectivitySampler", WF.specularTexture), qF.setMatrix("reflectivityMatrix", WF.specularTexture.getTextureMatrix())), null !== WF.specularColor && qF.setColor3("reflectivityColor", WF.specularColor);
            else if ("OpenPBRMaterial" === WF.getClassName()) {
              const FF = WF;
              FF._useRoughnessFromMetallicTextureGreen && FF.baseMetalnessTexture ? (qF.setTexture("reflectivitySampler", FF.baseMetalnessTexture), qF.setMatrix("reflectivityMatrix", FF.baseMetalnessTexture.getTextureMatrix())) : FF.baseMetalnessTexture ? (qF.setTexture("metallicSampler", FF.baseMetalnessTexture), qF.setMatrix("metallicMatrix", FF.baseMetalnessTexture.getTextureMatrix())) : FF.specularRoughnessTexture && (qF.setTexture("roughnessSampler", FF.specularRoughnessTexture), qF.setMatrix("roughnessMatrix", FF.specularRoughnessTexture.getTextureMatrix())), qF.setFloat("metallic", FF.baseMetalness), qF.setFloat("glossiness", 1 - FF.specularRoughness), null !== FF.baseColorTexture && (qF.setTexture("albedoSampler", FF.baseColorTexture), qF.setMatrix("albedoMatrix", FF.baseColorTexture.getTextureMatrix())), null !== FF.baseColor && qF.setColor3("albedoColor", FF.baseColor)
            }
            if (this._enableIrradiance && HF.environmentTexture) {
              const FF = HF.environmentTexture,
                jF = HF.postProcessRenderPipelineManager.supportedPipelines.find((FF => "IBLShadowsRenderPipeline" === FF.getClassName()));
              if (jF) {
                const FF = jF._getAccumulatedTexture();
                FF && (qF.setTexture("iblShadowSampler", FF), qF.setFloat2("shadowTextureSize", FF.getSize().width, FF.getSize().height))
              }
              if (qF.setMatrix("reflectionMatrix", FF.getReflectionTextureMatrix()), qF.setFloat2("vReflectionInfos", FF.level * HF.iblIntensity, 0), qF.setTexture("reflectionSampler", FF), FF.irradianceTexture && (qF.setTexture("irradianceSampler", FF.irradianceTexture), FF.irradianceTexture._dominantDirection && qF.setVector3("vReflectionDominantDirection", FF.irradianceTexture._dominantDirection)), FF.sphericalPolynomial) {
                const jF = FF.sphericalPolynomial;
                if (jF.preScaledHarmonics) {
                  const FF = jF.preScaledHarmonics;
                  qF.setVector3("vSphericalL00", FF.l00), qF.setVector3("vSphericalL1_1", FF.l1_1), qF.setVector3("vSphericalL10", FF.l10), qF.setVector3("vSphericalL11", FF.l11), qF.setVector3("vSphericalL2_2", FF.l2_2), qF.setVector3("vSphericalL2_1", FF.l2_1), qF.setVector3("vSphericalL20", FF.l20), qF.setVector3("vSphericalL21", FF.l21), qF.setVector3("vSphericalL22", FF.l22)
                } else qF.setFloat3("vSphericalX", jF.x.x, jF.x.y, jF.x.z), qF.setFloat3("vSphericalY", jF.y.x, jF.y.y, jF.y.z), qF.setFloat3("vSphericalZ", jF.z.x, jF.z.y, jF.z.z), qF.setFloat3("vSphericalXX_ZZ", jF.xx.x - jF.zz.x, jF.xx.y - jF.zz.y, jF.xx.z - jF.zz.z), qF.setFloat3("vSphericalYY_ZZ", jF.yy.x - jF.zz.x, jF.yy.y - jF.zz.y, jF.yy.z - jF.zz.z), qF.setFloat3("vSphericalZZ", jF.zz.x, jF.zz.y, jF.zz.z), qF.setFloat3("vSphericalXY", jF.xy.x, jF.xy.y, jF.xy.z), qF.setFloat3("vSphericalYZ", jF.yz.x, jF.yz.y, jF.yz.z), qF.setFloat3("vSphericalZX", jF.zx.x, jF.zx.y, jF.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === WF.getClassName()) {
                const FF = WF;
                qF.setFloat("vSubsurfaceWeight", FF.subsurfaceWeight), FF.subsurfaceWeightTexture && (qF.setTexture("subsurfaceWeightSampler", FF.subsurfaceWeightTexture), qF.setMatrix("subsurfaceWeightMatrix", FF.subsurfaceWeightTexture.getTextureMatrix())), qF.setFloat("vTransmissionWeight", FF.transmissionWeight), FF.transmissionWeightTexture && (qF.setTexture("transmissionWeightSampler", FF.transmissionWeightTexture), qF.setMatrix("transmissionWeightMatrix", FF.transmissionWeightTexture.getTextureMatrix())), qF.setFloat("vTransmissionScatterAnisotropy", FF.transmissionScatterAnisotropy), qF.setFloat("vSubsurfaceScatterAnisotropy", FF.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, Cj.g)(qF, WF, this._scene), jF.useBones && jF.computeBonesUsingShaders && jF.skeleton) {
              const FF = jF.skeleton;
              if (FF.isUsingTextureForMatrices && qF.getUniformIndex("boneTextureInfo") > -1) {
                const pF = FF.getTransformMatrixTexture(jF);
                qF.setTexture("boneSampler", pF), qF.setFloat2("boneTextureInfo", FF._textureWidth, FF._textureHeight)
              } else qF.setMatrices("mBones", jF.skeleton.getTransformMatrices(jF));
              (this._enableVelocity || this._enableVelocityLinear) && qF.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[jF.uniqueId])
            }
            if ((0, PF.s)(jF, qF), jF.morphTargetManager && jF.morphTargetManager.isUsingTextureForTargets && jF.morphTargetManager._bind(qF), (this._enableVelocity || this._enableVelocityLinear) && (qF.setMatrix("previousWorld", this._previousTransformationMatrices[pF.uniqueId].fq), qF.setMatrix("previousViewProjection", this._previousTransformationMatrices[pF.uniqueId].viewProjection)), this._enableObjectId) {
              let FF = jF.uniqueId;
              if (this.objectIdProvider) FF = (0, ij.i)(jF, this.objectIdProvider);
              else if (FF > 16777215) throw new Error(`Invalid geometry object ID ${FF} for mesh "${jF.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              qF.setFloat("objectId", FF)
            }
            if (this._enableMeshBlendTag) {
              const FF = this.meshBlendTagProvider ? (0, ij.f)(jF, this.meshBlendTagProvider) : jF.meshBlendingTag;
              qF.setInt("meshBlendTag", FF)
            }
            KF && jF.hasThinInstances && qF.setMatrix("world", zF), jF._processRendering(pF, FF, qF, WF.fillMode, tF, KF, ((FF, jF) => {
              FF || qF.setMatrix("world", jF)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[pF.uniqueId].fq = zF.clone(), this._previousTransformationMatrices[pF.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), jF.skeleton && this._copyBonesTransformationMatrices(jF.skeleton.getTransformMatrices(jF), this._previousBonesTransformationMatrices[pF.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (jF, pF, HF) => {
          if ((HF || 0 === pF) && jF.hY)
            for (let oF = 0; oF < jF.hY.length; ++oF) {
              const pF = jF.hY[oF],
                HF = pF.rl(),
                vF = pF.getRenderingMesh();
              if (!HF) continue;
              const WF = vF._getInstancesRenderList(pF._id, !!pF.getReplacementMesh()),
                tF = FF.getCaps().instancedArrays && (null !== WF.visibleInstances[pF._id] || vF.hasThinInstances);
              if (!this.isReady(pF, tF)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (jF, pF, HF, oF) => {
          let vF;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.Gl().bindAttachments(this._attachmentsFromPrePass)
          }
          if (oF.length) {
            for (FF.setColorWrite(!1), vF = 0; vF < oF.length; vF++) yF(oF.data[vF]);
            FF.setColorWrite(!0)
          }
          for (vF = 0; vF < jF.length; vF++) yF(jF.data[vF]);
          for (FF.setDepthWrite(!1), vF = 0; vF < pF.length; vF++) yF(pF.data[vF]);
          if (this.renderTransparentMeshes)
            for (vF = 0; vF < HF.length; vF++) yF(HF.data[vF]);
          FF.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const FF = this._scene.Gl();
        return {
          width: Math.max(1, Math.floor(FF.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(FF.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(FF, jF) {
        for (let pF = 0; pF < FF.length; pF++) jF[pF] = FF[pF];
        return jF
      }
    }
    Bj.ForceGLSL = !1, Bj.DEPTH_TEXTURE_TYPE = 0, Bj.NORMAL_TEXTURE_TYPE = 1, Bj.POSITION_TEXTURE_TYPE = 2, Bj.VELOCITY_TEXTURE_TYPE = 3, Bj.REFLECTIVITY_TEXTURE_TYPE = 4, Bj.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Bj.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Bj.IRRADIANCE_TEXTURE_TYPE = 7, Bj.OBJECT_ID_TEXTURE_TYPE = 8, Bj.MESH_BLEND_TAG_TEXTURE_TYPE = 9, Bj._SceneComponentInitialization = FF => {
      throw (0, yj.l)("GeometryBufferRendererSceneComponent")
    };
    var Aj = pF(39443);
    const Uj = {
      effect: null,
      subMesh: null
    };

    function ej(FF) {
      if ("number" === typeof FF) return 1;
      if (FF instanceof dF.o) return 2;
      if (FF instanceof dF.q || FF instanceof SF.e) return 3;
      if (FF instanceof dF.r || FF instanceof SF.h) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class Gj {
      populateVectorFromLinkedProperties(FF) {
        const jF = ej(FF);
        for (const pF in this.linkedProperties) {
          const FF = this.linkedProperties[pF],
            HF = FF.numComponents;
          if (jF < HF || FF.targetUniformComponentOffset > jF - HF) return void(1 == HF ? mF.e.Error(`Float property ${FF.name} has an offset that is too large.`) : mF.e.Error(`Vector${HF} property ${FF.name} won't fit in Vector${jF} or has an offset that is too large.`));
          "number" === typeof FF.value ? Gj._tmpArray[FF.targetUniformComponentOffset] = FF.value : FF.value.toArray(Gj._tmpArray, FF.targetUniformComponentOffset)
        }
        FF.vq(Gj._tmpArray)
      }
      constructor(FF, jF) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = FF, this.numComponents = jF
      }
    }
    Gj._tmpArray = [0, 0, 0, 0];
    class Sj {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = FF, this.targetUniformName = pF, this.defaultValue = jF, this.value = jF, this.targetUniformComponentNum = HF, this.targetUniformComponentOffset = oF, this.requiredDefine = vF
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : ej(this.defaultValue)
      }
    }
    class wj {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(FF, jF, pF) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = FF, this.samplerPrefix = jF, this.textureDefine = pF
      }
    }
    class cj extends((0, sj.c)((0, lj.e)(BF.d))) {}
    class uj extends(function(FF) {
      return class extends FF {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(cj)) {}
    class rj extends((0, wF.d)(uj)) {
      constructor(FF) {
        super(FF), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class kj extends((0, Zj.b)(uF.c)) {}
    let Pj = (() => {
        var FF, jF, HF, oF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, TF, LF, xF, fF, EF, BF, AF, UF, eF, wF, uF, NF, Fj, jj, pj, Hj, oj, vj, Wj, tj, Kj, zj, lj, sj, Zj, yj, Jj, Rj, Dj, hj, bj, Xj, Qj, mj, Ij, Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj, nj, Aj, ej, cj, uj, Pj, Nj, Fp, jp, pp, Hp, op, vp, Wp, tp, Kp, zp, Cp, qp, gp, ip, lp, sp, Zp, yp, Jp, Rp, Dp, hp, bp, Op, Yp, Xp, Qp, mp, Ip;
        let Mp, Tp, Lp, xp, fp, ap, Vp, Ep, dp, np, Bp, Ap, Up, ep, Gp, Sp, wp, cp, rp, kp, Pp, Np, FH, jH, pH, HH, oH, vH, WH, tH, KH, zH, CH, qH, gH, iH, lH, sH, ZH, yH, JH, RH, DH, hH, bH, OH, YH, XH, QH, mH, IH, MH, TH, LH, xH, fH, aH, VH, EH, dH, nH, BH, AH, UH, eH, GH, SH, wH, cH, uH, rH, kH, PH, NH, Fo, jo, po, Ho, oo, vo, Wo, to, Ko, zo, Co, qo, go, io, so, Zo, yo, Jo, Ro, Do, ho, bo, Oo, Yo, Xo, Qo, mo, Io, Mo, To, Lo, xo = kj,
          fo = [],
          ao = [],
          Vo = [],
          Eo = [],
          no = [],
          Bo = [],
          Ao = [],
          Uo = [],
          eo = [],
          Go = [],
          So = [],
          wo = [],
          co = [],
          uo = [],
          ro = [],
          ko = [],
          Po = [],
          No = [],
          Fv = [],
          jv = [],
          pv = [],
          Hv = [],
          ov = [],
          vv = [],
          Wv = [],
          tv = [],
          Kv = [],
          zv = [],
          Cv = [],
          qv = [],
          gv = [],
          iv = [],
          lv = [],
          sv = [],
          Zv = [],
          yv = [],
          Jv = [],
          Rv = [],
          Dv = [],
          hv = [],
          bv = [],
          Ov = [],
          Yv = [],
          Xv = [],
          Qv = [],
          mv = [],
          Iv = [],
          Mv = [],
          Tv = [],
          Lv = [],
          xv = [],
          fv = [],
          av = [],
          Vv = [],
          Ev = [],
          dv = [],
          nv = [],
          Bv = [],
          Av = [],
          Uv = [],
          ev = [],
          Gv = [],
          Sv = [],
          wv = [],
          cv = [],
          uv = [],
          rv = [],
          kv = [],
          Pv = [],
          Nv = [],
          FW = [],
          jW = [],
          pW = [],
          HW = [],
          oW = [],
          vW = [],
          WW = [],
          tW = [],
          KW = [],
          zW = [],
          CW = [],
          qW = [],
          gW = [],
          iW = [],
          lW = [],
          sW = [],
          ZW = [],
          yW = [],
          JW = [],
          RW = [],
          DW = [],
          hW = [],
          bW = [],
          OW = [],
          YW = [],
          XW = [],
          QW = [],
          mW = [],
          IW = [],
          MW = [],
          TW = [],
          LW = [],
          xW = [],
          fW = [],
          aW = [],
          VW = [],
          EW = [],
          dW = [],
          nW = [],
          BW = [],
          AW = [],
          UW = [],
          eW = [],
          GW = [],
          SW = [],
          wW = [],
          cW = [],
          uW = [],
          rW = [],
          kW = [],
          PW = [],
          NW = [],
          Ft = [],
          jt = [],
          pt = [],
          Ht = [],
          ot = [],
          vt = [],
          Wt = [],
          tt = [],
          Kt = [],
          zt = [],
          Ct = [],
          qt = [],
          gt = [],
          it = [],
          lt = [],
          st = [],
          Zt = [],
          yt = [],
          Jt = [],
          Rt = [],
          Dt = [],
          ht = [],
          bt = [],
          Ot = [],
          Yt = [],
          Xt = [],
          Qt = [],
          mt = [],
          It = [],
          Mt = [],
          Tt = [],
          Lt = [],
          xt = [],
          ft = [],
          Vt = [],
          Et = [],
          dt = [],
          nt = [],
          Bt = [],
          At = [],
          Ut = [],
          et = [],
          Gt = [],
          St = [],
          wt = [],
          ct = [],
          ut = [],
          rt = [],
          kt = [],
          Pt = [],
          Nt = [],
          FK = [],
          jK = [],
          pK = [],
          HK = [],
          oK = [],
          vK = [],
          WK = [],
          tK = [],
          KK = [],
          zK = [],
          CK = [],
          qK = [],
          gK = [],
          iK = [],
          lK = [],
          sK = [],
          ZK = [],
          yK = [],
          JK = [],
          RK = [],
          DK = [],
          hK = [],
          bK = [],
          OK = [],
          YK = [],
          XK = [],
          QK = [],
          mK = [],
          IK = [],
          MK = [],
          TK = [],
          LK = [];
        return FF = class extends xo {
          get baseWeight() {
            return (0, XF.b)(this, jF, "f")
          }
          set baseWeight(FF) {
            (0, XF.e)(this, jF, FF, "f")
          }
          get baseWeightTexture() {
            return (0, XF.b)(this, HF, "f")
          }
          set baseWeightTexture(FF) {
            (0, XF.e)(this, HF, FF, "f")
          }
          get baseColor() {
            return (0, XF.b)(this, oF, "f")
          }
          set baseColor(FF) {
            (0, XF.e)(this, oF, FF, "f")
          }
          get baseColorTexture() {
            return (0, XF.b)(this, WF, "f")
          }
          set baseColorTexture(FF) {
            (0, XF.e)(this, WF, FF, "f")
          }
          get baseDiffuseRoughness() {
            return (0, XF.b)(this, tF, "f")
          }
          set baseDiffuseRoughness(FF) {
            (0, XF.e)(this, tF, FF, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, XF.b)(this, KF, "f")
          }
          set baseDiffuseRoughnessTexture(FF) {
            (0, XF.e)(this, KF, FF, "f")
          }
          get baseMetalness() {
            return (0, XF.b)(this, zF, "f")
          }
          set baseMetalness(FF) {
            (0, XF.e)(this, zF, FF, "f")
          }
          get baseMetalnessTexture() {
            return (0, XF.b)(this, CF, "f")
          }
          set baseMetalnessTexture(FF) {
            (0, XF.e)(this, CF, FF, "f")
          }
          get specularWeight() {
            return (0, XF.b)(this, qF, "f")
          }
          set specularWeight(FF) {
            (0, XF.e)(this, qF, FF, "f")
          }
          get specularWeightTexture() {
            return (0, XF.b)(this, gF, "f")
          }
          set specularWeightTexture(FF) {
            (0, XF.e)(this, gF, FF, "f")
          }
          get specularColor() {
            return (0, XF.b)(this, iF, "f")
          }
          set specularColor(FF) {
            (0, XF.e)(this, iF, FF, "f")
          }
          get specularColorTexture() {
            return (0, XF.b)(this, lF, "f")
          }
          set specularColorTexture(FF) {
            (0, XF.e)(this, lF, FF, "f")
          }
          get specularRoughness() {
            return (0, XF.b)(this, sF, "f")
          }
          set specularRoughness(FF) {
            (0, XF.e)(this, sF, FF, "f")
          }
          get specularRoughnessTexture() {
            return (0, XF.b)(this, ZF, "f")
          }
          set specularRoughnessTexture(FF) {
            (0, XF.e)(this, ZF, FF, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, XF.b)(this, yF, "f")
          }
          set specularRoughnessAnisotropy(FF) {
            (0, XF.e)(this, yF, FF, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, XF.b)(this, JF, "f")
          }
          set specularRoughnessAnisotropyTexture(FF) {
            (0, XF.e)(this, JF, FF, "f")
          }
          get specularIor() {
            return (0, XF.b)(this, RF, "f")
          }
          set specularIor(FF) {
            (0, XF.e)(this, RF, FF, "f")
          }
          get transmissionWeight() {
            return (0, XF.b)(this, DF, "f")
          }
          set transmissionWeight(FF) {
            (0, XF.e)(this, DF, FF, "f")
          }
          get transmissionWeightTexture() {
            return (0, XF.b)(this, hF, "f")
          }
          set transmissionWeightTexture(FF) {
            (0, XF.e)(this, hF, FF, "f")
          }
          get transmissionColor() {
            return (0, XF.b)(this, bF, "f")
          }
          set transmissionColor(FF) {
            (0, XF.e)(this, bF, FF, "f")
          }
          get transmissionColorTexture() {
            return (0, XF.b)(this, OF, "f")
          }
          set transmissionColorTexture(FF) {
            (0, XF.e)(this, OF, FF, "f")
          }
          get transmissionDepth() {
            return (0, XF.b)(this, YF, "f")
          }
          set transmissionDepth(FF) {
            (0, XF.e)(this, YF, FF, "f")
          }
          get transmissionDepthTexture() {
            return (0, XF.b)(this, TF, "f")
          }
          set transmissionDepthTexture(FF) {
            (0, XF.e)(this, TF, FF, "f")
          }
          get transmissionScatter() {
            return (0, XF.b)(this, LF, "f")
          }
          set transmissionScatter(FF) {
            (0, XF.e)(this, LF, FF, "f")
          }
          get transmissionScatterTexture() {
            return (0, XF.b)(this, xF, "f")
          }
          set transmissionScatterTexture(FF) {
            (0, XF.e)(this, xF, FF, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, XF.b)(this, fF, "f")
          }
          set transmissionScatterAnisotropy(FF) {
            (0, XF.e)(this, fF, FF, "f")
          }
          get transmissionDispersionScale() {
            return (0, XF.b)(this, EF, "f")
          }
          set transmissionDispersionScale(FF) {
            (0, XF.e)(this, EF, FF, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, XF.b)(this, BF, "f")
          }
          set transmissionDispersionScaleTexture(FF) {
            (0, XF.e)(this, BF, FF, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, XF.b)(this, AF, "f")
          }
          set transmissionDispersionAbbeNumber(FF) {
            (0, XF.e)(this, AF, FF, "f")
          }
          get subsurfaceWeight() {
            return (0, XF.b)(this, UF, "f")
          }
          set subsurfaceWeight(FF) {
            (0, XF.e)(this, UF, FF, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, XF.b)(this, eF, "f")
          }
          set subsurfaceWeightTexture(FF) {
            (0, XF.e)(this, eF, FF, "f")
          }
          get subsurfaceColor() {
            return (0, XF.b)(this, wF, "f")
          }
          set subsurfaceColor(FF) {
            (0, XF.e)(this, wF, FF, "f")
          }
          get subsurfaceColorTexture() {
            return (0, XF.b)(this, uF, "f")
          }
          set subsurfaceColorTexture(FF) {
            (0, XF.e)(this, uF, FF, "f")
          }
          get subsurfaceRadius() {
            return (0, XF.b)(this, NF, "f")
          }
          set subsurfaceRadius(FF) {
            (0, XF.e)(this, NF, FF, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, XF.b)(this, Fj, "f")
          }
          set subsurfaceRadiusScale(FF) {
            (0, XF.e)(this, Fj, FF, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, XF.b)(this, jj, "f")
          }
          set subsurfaceRadiusScaleTexture(FF) {
            (0, XF.e)(this, jj, FF, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, XF.b)(this, pj, "f")
          }
          set subsurfaceScatterAnisotropy(FF) {
            (0, XF.e)(this, pj, FF, "f")
          }
          get coatWeight() {
            return (0, XF.b)(this, Hj, "f")
          }
          set coatWeight(FF) {
            (0, XF.e)(this, Hj, FF, "f")
          }
          get coatWeightTexture() {
            return (0, XF.b)(this, oj, "f")
          }
          set coatWeightTexture(FF) {
            (0, XF.e)(this, oj, FF, "f")
          }
          get coatColor() {
            return (0, XF.b)(this, vj, "f")
          }
          set coatColor(FF) {
            (0, XF.e)(this, vj, FF, "f")
          }
          get coatColorTexture() {
            return (0, XF.b)(this, Wj, "f")
          }
          set coatColorTexture(FF) {
            (0, XF.e)(this, Wj, FF, "f")
          }
          get coatRoughness() {
            return (0, XF.b)(this, tj, "f")
          }
          set coatRoughness(FF) {
            (0, XF.e)(this, tj, FF, "f")
          }
          get coatRoughnessTexture() {
            return (0, XF.b)(this, Kj, "f")
          }
          set coatRoughnessTexture(FF) {
            (0, XF.e)(this, Kj, FF, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, XF.b)(this, zj, "f")
          }
          set coatRoughnessAnisotropy(FF) {
            (0, XF.e)(this, zj, FF, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, XF.b)(this, lj, "f")
          }
          set coatRoughnessAnisotropyTexture(FF) {
            (0, XF.e)(this, lj, FF, "f")
          }
          get coatIor() {
            return (0, XF.b)(this, sj, "f")
          }
          set coatIor(FF) {
            (0, XF.e)(this, sj, FF, "f")
          }
          get coatDarkening() {
            return (0, XF.b)(this, Zj, "f")
          }
          set coatDarkening(FF) {
            (0, XF.e)(this, Zj, FF, "f")
          }
          get coatDarkeningTexture() {
            return (0, XF.b)(this, yj, "f")
          }
          set coatDarkeningTexture(FF) {
            (0, XF.e)(this, yj, FF, "f")
          }
          get fuzzWeight() {
            return (0, XF.b)(this, Jj, "f")
          }
          set fuzzWeight(FF) {
            (0, XF.e)(this, Jj, FF, "f")
          }
          get fuzzWeightTexture() {
            return (0, XF.b)(this, Rj, "f")
          }
          set fuzzWeightTexture(FF) {
            (0, XF.e)(this, Rj, FF, "f")
          }
          get fuzzColor() {
            return (0, XF.b)(this, Dj, "f")
          }
          set fuzzColor(FF) {
            (0, XF.e)(this, Dj, FF, "f")
          }
          get fuzzColorTexture() {
            return (0, XF.b)(this, hj, "f")
          }
          set fuzzColorTexture(FF) {
            (0, XF.e)(this, hj, FF, "f")
          }
          get fuzzRoughness() {
            return (0, XF.b)(this, bj, "f")
          }
          set fuzzRoughness(FF) {
            (0, XF.e)(this, bj, FF, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, XF.b)(this, Xj, "f")
          }
          set fuzzRoughnessTexture(FF) {
            (0, XF.e)(this, Xj, FF, "f")
          }
          get geometryThinWalled() {
            return (0, XF.b)(this, Qj, "f")
          }
          set geometryThinWalled(FF) {
            (0, XF.e)(this, Qj, FF, "f")
          }
          get geometryNormalTexture() {
            return (0, XF.b)(this, mj, "f")
          }
          set geometryNormalTexture(FF) {
            (0, XF.e)(this, mj, FF, "f")
          }
          get geometryTangent() {
            return (0, XF.b)(this, Ij, "f")
          }
          set geometryTangent(FF) {
            (0, XF.e)(this, Ij, FF, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(FF) {
            this.geometryTangent = new dF.o(Math.cos(FF), Math.sin(FF))
          }
          get geometryTangentTexture() {
            return (0, XF.b)(this, Mj, "f")
          }
          set geometryTangentTexture(FF) {
            (0, XF.e)(this, Mj, FF, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, XF.b)(this, Tj, "f")
          }
          set geometryCoatNormalTexture(FF) {
            (0, XF.e)(this, Tj, FF, "f")
          }
          get geometryCoatTangent() {
            return (0, XF.b)(this, Lj, "f")
          }
          set geometryCoatTangent(FF) {
            (0, XF.e)(this, Lj, FF, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(FF) {
            this.geometryCoatTangent = new dF.o(Math.cos(FF), Math.sin(FF))
          }
          get geometryCoatTangentTexture() {
            return (0, XF.b)(this, xj, "f")
          }
          set geometryCoatTangentTexture(FF) {
            (0, XF.e)(this, xj, FF, "f")
          }
          get geometryOpacity() {
            return (0, XF.b)(this, fj, "f")
          }
          set geometryOpacity(FF) {
            (0, XF.e)(this, fj, FF, "f")
          }
          get geometryOpacityTexture() {
            return (0, XF.b)(this, aj, "f")
          }
          set geometryOpacityTexture(FF) {
            (0, XF.e)(this, aj, FF, "f")
          }
          get geometryThickness() {
            return (0, XF.b)(this, Vj, "f")
          }
          set geometryThickness(FF) {
            (0, XF.e)(this, Vj, FF, "f")
          }
          get geometryThicknessTexture() {
            return (0, XF.b)(this, Ej, "f")
          }
          set geometryThicknessTexture(FF) {
            (0, XF.e)(this, Ej, FF, "f")
          }
          get emissionLuminance() {
            return (0, XF.b)(this, dj, "f")
          }
          set emissionLuminance(FF) {
            (0, XF.e)(this, dj, FF, "f")
          }
          get emissionColor() {
            return (0, XF.b)(this, nj, "f")
          }
          set emissionColor(FF) {
            (0, XF.e)(this, nj, FF, "f")
          }
          get emissionColorTexture() {
            return (0, XF.b)(this, Aj, "f")
          }
          set emissionColorTexture(FF) {
            (0, XF.e)(this, Aj, FF, "f")
          }
          get thinFilmWeight() {
            return (0, XF.b)(this, ej, "f")
          }
          set thinFilmWeight(FF) {
            (0, XF.e)(this, ej, FF, "f")
          }
          get thinFilmWeightTexture() {
            return (0, XF.b)(this, cj, "f")
          }
          set thinFilmWeightTexture(FF) {
            (0, XF.e)(this, cj, FF, "f")
          }
          get thinFilmThickness() {
            return (0, XF.b)(this, uj, "f")
          }
          set thinFilmThickness(FF) {
            (0, XF.e)(this, uj, FF, "f")
          }
          get thinFilmThicknessMin() {
            return (0, XF.b)(this, Pj, "f")
          }
          set thinFilmThicknessMin(FF) {
            (0, XF.e)(this, Pj, FF, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, XF.b)(this, Nj, "f")
          }
          set thinFilmThicknessTexture(FF) {
            (0, XF.e)(this, Nj, FF, "f")
          }
          get thinFilmIor() {
            return (0, XF.b)(this, Fp, "f")
          }
          set thinFilmIor(FF) {
            (0, XF.e)(this, Fp, FF, "f")
          }
          get ambientOcclusionTexture() {
            return (0, XF.b)(this, jp, "f")
          }
          set ambientOcclusionTexture(FF) {
            (0, XF.e)(this, jp, FF, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(FF) {
            this._sssQuality !== FF && (this._sssQuality = FF, this.AHF(1))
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
            return (0, XF.b)(this, pp, "f")
          }
          set directIntensity(FF) {
            (0, XF.e)(this, pp, FF, "f")
          }
          get environmentIntensity() {
            return (0, XF.b)(this, Hp, "f")
          }
          set environmentIntensity(FF) {
            (0, XF.e)(this, Hp, FF, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, XF.b)(this, op, "f")
          }
          set useSpecularWeightFromTextureAlpha(FF) {
            (0, XF.e)(this, op, FF, "f")
          }
          get forceAlphaTest() {
            return (0, XF.b)(this, vp, "f")
          }
          set forceAlphaTest(FF) {
            (0, XF.e)(this, vp, FF, "f")
          }
          get alphaCutOff() {
            return (0, XF.b)(this, Wp, "f")
          }
          set alphaCutOff(FF) {
            (0, XF.e)(this, Wp, FF, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, XF.b)(this, tp, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(FF) {
            (0, XF.e)(this, tp, FF, "f")
          }
          get useAmbientInGrayScale() {
            return (0, XF.b)(this, Kp, "f")
          }
          set useAmbientInGrayScale(FF) {
            (0, XF.e)(this, Kp, FF, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(SF.e.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === vF.d.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(FF) {
            FF !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? vF.d.LIGHTFALLOFF_PHYSICAL : vF.d.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === vF.d.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(FF) {
            FF !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? vF.d.LIGHTFALLOFF_GLTF : vF.d.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, XF.b)(this, zp, "f")
          }
          set useObjectSpaceNormalMap(FF) {
            (0, XF.e)(this, zp, FF, "f")
          }
          get useParallax() {
            return (0, XF.b)(this, Cp, "f")
          }
          set useParallax(FF) {
            (0, XF.e)(this, Cp, FF, "f")
          }
          get useParallaxOcclusion() {
            return (0, XF.b)(this, qp, "f")
          }
          set useParallaxOcclusion(FF) {
            (0, XF.e)(this, qp, FF, "f")
          }
          get parallaxScaleBias() {
            return (0, XF.b)(this, gp, "f")
          }
          set parallaxScaleBias(FF) {
            (0, XF.e)(this, gp, FF, "f")
          }
          get disableLighting() {
            return (0, XF.b)(this, ip, "f")
          }
          set disableLighting(FF) {
            (0, XF.e)(this, ip, FF, "f")
          }
          get forceIrradianceInFragment() {
            return (0, XF.b)(this, lp, "f")
          }
          set forceIrradianceInFragment(FF) {
            (0, XF.e)(this, lp, FF, "f")
          }
          get maxSimultaneousLights() {
            return (0, XF.b)(this, sp, "f")
          }
          set maxSimultaneousLights(FF) {
            (0, XF.e)(this, sp, FF, "f")
          }
          get invertNormalMapX() {
            return (0, XF.b)(this, Zp, "f")
          }
          set invertNormalMapX(FF) {
            (0, XF.e)(this, Zp, FF, "f")
          }
          get invertNormalMapY() {
            return (0, XF.b)(this, yp, "f")
          }
          set invertNormalMapY(FF) {
            (0, XF.e)(this, yp, FF, "f")
          }
          get twoSidedLighting() {
            return (0, XF.b)(this, Jp, "f")
          }
          set twoSidedLighting(FF) {
            (0, XF.e)(this, Jp, FF, "f")
          }
          get useAlphaFresnel() {
            return (0, XF.b)(this, Rp, "f")
          }
          set useAlphaFresnel(FF) {
            (0, XF.e)(this, Rp, FF, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, XF.b)(this, Dp, "f")
          }
          set useLinearAlphaFresnel(FF) {
            (0, XF.e)(this, Dp, FF, "f")
          }
          get environmentBRDFTexture() {
            return (0, XF.b)(this, hp, "f")
          }
          set environmentBRDFTexture(FF) {
            (0, XF.e)(this, hp, FF, "f")
          }
          get forceNormalForward() {
            return (0, XF.b)(this, bp, "f")
          }
          set forceNormalForward(FF) {
            (0, XF.e)(this, bp, FF, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, XF.b)(this, Op, "f")
          }
          set enableSpecularAntiAliasing(FF) {
            (0, XF.e)(this, Op, FF, "f")
          }
          get useHorizonOcclusion() {
            return (0, XF.b)(this, Yp, "f")
          }
          set useHorizonOcclusion(FF) {
            (0, XF.e)(this, Yp, FF, "f")
          }
          get useRadianceOcclusion() {
            return (0, XF.b)(this, Xp, "f")
          }
          set useRadianceOcclusion(FF) {
            (0, XF.e)(this, Xp, FF, "f")
          }
          get unlit() {
            return (0, XF.b)(this, Qp, "f")
          }
          set unlit(FF) {
            (0, XF.e)(this, Qp, FF, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, XF.b)(this, mp, "f")
          }
          set applyDecalMapAfterDetailMap(FF) {
            (0, XF.e)(this, mp, FF, "f")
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
            this._refractionHighQualityBlur !== FF && (this._refractionHighQualityBlur = FF, this.AHF(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(FF) {
            this._realTimeFiltering = FF, this.AHF(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(FF) {
            this._realTimeFilteringQuality = FF, this.AHF(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(FF) {
            this._fuzzSampleNumber = FF, this.AHF(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, XF.b)(this, Ip, "f")
          }
          set debugMode(FF) {
            (0, XF.e)(this, Ip, FF, "f")
          }
          constructor(pF, QF) {
            super(pF, QF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || FF.ForceGLSL), jF.set(this, ((0, XF.k)(this, fo), (0, XF.k)(this, ao, void 0))), this._baseWeight = ((0, XF.k)(this, Vo), new Sj("base_weight", 1, "vBaseWeight", 1)), HF.set(this, (0, XF.k)(this, Eo, void 0)), this._baseWeightTexture = ((0, XF.k)(this, no), new wj("base_weight", "baseWeight", "BASE_WEIGHT")), oF.set(this, (0, XF.k)(this, Bo, void 0)), this._baseColor = ((0, XF.k)(this, Ao), new Sj("base_color", SF.e.White(), "vBaseColor", 4)), WF.set(this, (0, XF.k)(this, Uo, void 0)), this._baseColorTexture = ((0, XF.k)(this, eo), new wj("base_color", "baseColor", "BASE_COLOR")), tF.set(this, (0, XF.k)(this, Go, void 0)), this._baseDiffuseRoughness = ((0, XF.k)(this, So), new Sj("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), KF.set(this, (0, XF.k)(this, wo, void 0)), this._baseDiffuseRoughnessTexture = ((0, XF.k)(this, co), new wj("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), zF.set(this, (0, XF.k)(this, uo, void 0)), this._baseMetalness = ((0, XF.k)(this, ro), new Sj("base_metalness", 0, "vReflectanceInfo", 4, 0)), CF.set(this, (0, XF.k)(this, ko, void 0)), this._baseMetalnessTexture = ((0, XF.k)(this, Po), new wj("base_metalness", "baseMetalness", "BASE_METALNESS")), qF.set(this, (0, XF.k)(this, No, void 0)), this._specularWeight = ((0, XF.k)(this, Fv), new Sj("specular_weight", 1, "vReflectanceInfo", 4, 3)), gF.set(this, (0, XF.k)(this, jv, void 0)), this._specularWeightTexture = ((0, XF.k)(this, pv), new wj("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), iF.set(this, (0, XF.k)(this, Hv, void 0)), this._specularColor = ((0, XF.k)(this, ov), new Sj("specular_color", SF.e.White(), "vSpecularColor", 4)), lF.set(this, (0, XF.k)(this, vv, void 0)), this._specularColorTexture = ((0, XF.k)(this, Wv), new wj("specular_color", "specularColor", "SPECULAR_COLOR")), sF.set(this, (0, XF.k)(this, tv, void 0)), this._specularRoughness = ((0, XF.k)(this, Kv), new Sj("specular_roughness", .3, "vReflectanceInfo", 4, 1)), ZF.set(this, (0, XF.k)(this, zv, void 0)), this._specularRoughnessTexture = ((0, XF.k)(this, Cv), new wj("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), yF.set(this, (0, XF.k)(this, qv, void 0)), this._specularRoughnessAnisotropy = ((0, XF.k)(this, gv), new Sj("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), JF.set(this, (0, XF.k)(this, iv, void 0)), this._specularRoughnessAnisotropyTexture = ((0, XF.k)(this, lv), new wj("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), RF.set(this, (0, XF.k)(this, sv, void 0)), this._specularIor = ((0, XF.k)(this, Zv), new Sj("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), DF.set(this, (0, XF.k)(this, yv, void 0)), this._transmissionWeight = ((0, XF.k)(this, Jv), new Sj("transmission_weight", 0, "vTransmissionWeight", 1)), hF.set(this, (0, XF.k)(this, Rv, void 0)), this._transmissionWeightTexture = ((0, XF.k)(this, Dv), new wj("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), bF.set(this, (0, XF.k)(this, hv, void 0)), this._transmissionColor = ((0, XF.k)(this, bv), new Sj("transmission_color", SF.e.White(), "vTransmissionColor", 3, 0)), OF.set(this, (0, XF.k)(this, Ov, void 0)), this._transmissionColorTexture = ((0, XF.k)(this, Yv), new wj("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), YF.set(this, (0, XF.k)(this, Xv, void 0)), this._transmissionDepth = ((0, XF.k)(this, Qv), new Sj("transmission_depth", 0, "vTransmissionDepth", 1, 0)), TF.set(this, (0, XF.k)(this, mv, void 0)), this._transmissionDepthTexture = ((0, XF.k)(this, Iv), new wj("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), LF.set(this, (0, XF.k)(this, Mv, void 0)), this._transmissionScatter = ((0, XF.k)(this, Tv), new Sj("transmission_scatter", SF.e.Black(), "vTransmissionScatter", 3, 0)), xF.set(this, (0, XF.k)(this, Lv, void 0)), this._transmissionScatterTexture = ((0, XF.k)(this, xv), new wj("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), fF.set(this, (0, XF.k)(this, fv, void 0)), this._transmissionScatterAnisotropy = ((0, XF.k)(this, av), new Sj("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), EF.set(this, (0, XF.k)(this, Vv, void 0)), this._transmissionDispersionScale = ((0, XF.k)(this, Ev), new Sj("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), BF.set(this, (0, XF.k)(this, dv, void 0)), this._transmissionDispersionScaleTexture = ((0, XF.k)(this, nv), new wj("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), AF.set(this, (0, XF.k)(this, Bv, void 0)), this._transmissionDispersionAbbeNumber = ((0, XF.k)(this, Av), new Sj("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), UF.set(this, (0, XF.k)(this, Uv, void 0)), this._subsurfaceWeight = ((0, XF.k)(this, ev), new Sj("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), eF.set(this, (0, XF.k)(this, Gv, void 0)), this._subsurfaceWeightTexture = ((0, XF.k)(this, Sv), new wj("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), wF.set(this, (0, XF.k)(this, wv, void 0)), this._subsurfaceColor = ((0, XF.k)(this, cv), new Sj("subsurface_color", new SF.e(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), uF.set(this, (0, XF.k)(this, uv, void 0)), this._subsurfaceColorTexture = ((0, XF.k)(this, rv), new wj("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), NF.set(this, (0, XF.k)(this, kv, void 0)), this._subsurfaceRadius = ((0, XF.k)(this, Pv), new Sj("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), Fj.set(this, (0, XF.k)(this, Nv, void 0)), this._subsurfaceRadiusScale = ((0, XF.k)(this, FW), new Sj("subsurface_radius_scale", new SF.e(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), jj.set(this, (0, XF.k)(this, jW, void 0)), this._subsurfaceRadiusScaleTexture = ((0, XF.k)(this, pW), new wj("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), pj.set(this, (0, XF.k)(this, HW, void 0)), this._subsurfaceScatterAnisotropy = ((0, XF.k)(this, oW), new Sj("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), Hj.set(this, (0, XF.k)(this, vW, void 0)), this._coatWeight = ((0, XF.k)(this, WW), new Sj("coat_weight", 0, "vCoatWeight", 1, 0)), oj.set(this, (0, XF.k)(this, tW, void 0)), this._coatWeightTexture = ((0, XF.k)(this, KW), new wj("coat_weight", "coatWeight", "COAT_WEIGHT")), vj.set(this, (0, XF.k)(this, zW, void 0)), this._coatColor = ((0, XF.k)(this, CW), new Sj("coat_color", SF.e.White(), "vCoatColor", 3, 0)), Wj.set(this, (0, XF.k)(this, qW, void 0)), this._coatColorTexture = ((0, XF.k)(this, gW), new wj("coat_color", "coatColor", "COAT_COLOR")), tj.set(this, (0, XF.k)(this, iW, void 0)), this._coatRoughness = ((0, XF.k)(this, lW), new Sj("coat_roughness", 0, "vCoatRoughness", 1, 0)), Kj.set(this, (0, XF.k)(this, sW, void 0)), this._coatRoughnessTexture = ((0, XF.k)(this, ZW), new wj("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), zj.set(this, (0, XF.k)(this, yW, void 0)), this._coatRoughnessAnisotropy = ((0, XF.k)(this, JW), new Sj("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), lj.set(this, (0, XF.k)(this, RW, void 0)), this._coatRoughnessAnisotropyTexture = ((0, XF.k)(this, DW), new wj("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), sj.set(this, (0, XF.k)(this, hW, void 0)), this._coatIor = ((0, XF.k)(this, bW), new Sj("coat_ior", 1.5, "vCoatIor", 1, 0)), Zj.set(this, (0, XF.k)(this, OW, void 0)), this._coatDarkening = ((0, XF.k)(this, YW), new Sj("coat_darkening", 1, "vCoatDarkening", 1, 0)), yj.set(this, (0, XF.k)(this, XW, void 0)), this._coatDarkeningTexture = ((0, XF.k)(this, QW), new wj("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, Jj.set(this, (0, XF.k)(this, mW, void 0)), this._fuzzWeight = ((0, XF.k)(this, IW), new Sj("fuzz_weight", 0, "vFuzzWeight", 1, 0)), Rj.set(this, (0, XF.k)(this, MW, void 0)), this._fuzzWeightTexture = ((0, XF.k)(this, TW), new wj("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), Dj.set(this, (0, XF.k)(this, LW, void 0)), this._fuzzColor = ((0, XF.k)(this, xW), new Sj("fuzz_color", SF.e.White(), "vFuzzColor", 3, 0)), hj.set(this, (0, XF.k)(this, fW, void 0)), this._fuzzColorTexture = ((0, XF.k)(this, aW), new wj("fuzz_color", "fuzzColor", "FUZZ_COLOR")), bj.set(this, (0, XF.k)(this, VW, void 0)), this._fuzzRoughness = ((0, XF.k)(this, EW), new Sj("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), Xj.set(this, (0, XF.k)(this, dW, void 0)), this._fuzzRoughnessTexture = ((0, XF.k)(this, nW), new wj("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), Qj.set(this, (0, XF.k)(this, BW, void 0)), this._geometryThinWalled = ((0, XF.k)(this, AW), new Sj("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), mj.set(this, (0, XF.k)(this, UW, void 0)), this._geometryNormalTexture = ((0, XF.k)(this, eW), new wj("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), Ij.set(this, (0, XF.k)(this, GW, void 0)), this._geometryTangent = ((0, XF.k)(this, SW), new Sj("geometry_tangent", new dF.o(1, 0), "vSpecularAnisotropy", 3, 0)), Mj.set(this, (0, XF.k)(this, wW, void 0)), this._geometryTangentTexture = ((0, XF.k)(this, cW), new wj("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), Tj.set(this, (0, XF.k)(this, uW, void 0)), this._geometryCoatNormalTexture = ((0, XF.k)(this, rW), new wj("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), Lj.set(this, (0, XF.k)(this, kW, void 0)), this._geometryCoatTangent = ((0, XF.k)(this, PW), new Sj("geometry_coat_tangent", new dF.o(1, 0), "vGeometryCoatTangent", 2, 0)), xj.set(this, (0, XF.k)(this, NW, void 0)), this._geometryCoatTangentTexture = ((0, XF.k)(this, Ft), new wj("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), fj.set(this, (0, XF.k)(this, jt, void 0)), this._geometryOpacity = ((0, XF.k)(this, pt), new Sj("geometry_opacity", 1, "vBaseColor", 4, 3)), aj.set(this, (0, XF.k)(this, Ht, void 0)), this._geometryOpacityTexture = ((0, XF.k)(this, ot), new wj("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), Vj.set(this, (0, XF.k)(this, vt, void 0)), this._geometryThickness = ((0, XF.k)(this, Wt), new Sj("geometry_thickness", 0, "vGeometryThickness", 1, 0)), Ej.set(this, (0, XF.k)(this, tt, void 0)), this._geometryThicknessTexture = ((0, XF.k)(this, Kt), new wj("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), dj.set(this, (0, XF.k)(this, zt, void 0)), this._emissionLuminance = ((0, XF.k)(this, Ct), new Sj("emission_luminance", 1, "vLightingIntensity", 4, 1)), nj.set(this, (0, XF.k)(this, qt, void 0)), this._emissionColor = ((0, XF.k)(this, gt), new Sj("emission_color", SF.e.Black(), "vEmissionColor", 3)), Aj.set(this, (0, XF.k)(this, it, void 0)), this._emissionColorTexture = ((0, XF.k)(this, lt), new wj("emission_color", "emissionColor", "EMISSION_COLOR")), ej.set(this, (0, XF.k)(this, st, void 0)), this._thinFilmWeight = ((0, XF.k)(this, Zt), new Sj("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), cj.set(this, (0, XF.k)(this, yt, void 0)), this._thinFilmWeightTexture = ((0, XF.k)(this, Jt), new wj("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), uj.set(this, (0, XF.k)(this, Rt, void 0)), this._thinFilmThickness = ((0, XF.k)(this, Dt), new Sj("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), Pj.set(this, (0, XF.k)(this, ht, void 0)), this._thinFilmThicknessMin = ((0, XF.k)(this, bt), new Sj("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), Nj.set(this, (0, XF.k)(this, Ot, void 0)), this._thinFilmThicknessTexture = ((0, XF.k)(this, Yt), new wj("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), Fp.set(this, (0, XF.k)(this, Xt, void 0)), this._thinFilmIor = ((0, XF.k)(this, Qt), new Sj("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), jp.set(this, (0, XF.k)(this, mt, void 0)), this._ambientOcclusionTexture = ((0, XF.k)(this, It), new wj("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = FF.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, pp.set(this, (0, XF.k)(this, Mt, 1)), Hp.set(this, ((0, XF.k)(this, Tt), (0, XF.k)(this, Lt, 1))), op.set(this, ((0, XF.k)(this, xt), (0, XF.k)(this, ft, !1))), vp.set(this, ((0, XF.k)(this, Vt), (0, XF.k)(this, Et, !1))), Wp.set(this, ((0, XF.k)(this, dt), (0, XF.k)(this, nt, .4))), tp.set(this, ((0, XF.k)(this, Bt), (0, XF.k)(this, At, !1))), Kp.set(this, ((0, XF.k)(this, Ut), (0, XF.k)(this, et, !1))), zp.set(this, ((0, XF.k)(this, Gt), (0, XF.k)(this, St, !1))), Cp.set(this, ((0, XF.k)(this, wt), (0, XF.k)(this, ct, !1))), qp.set(this, ((0, XF.k)(this, ut), (0, XF.k)(this, rt, !1))), gp.set(this, ((0, XF.k)(this, kt), (0, XF.k)(this, Pt, .05))), ip.set(this, ((0, XF.k)(this, Nt), (0, XF.k)(this, FK, !1))), lp.set(this, ((0, XF.k)(this, jK), (0, XF.k)(this, pK, !1))), sp.set(this, ((0, XF.k)(this, HK), (0, XF.k)(this, oK, 4))), Zp.set(this, ((0, XF.k)(this, vK), (0, XF.k)(this, WK, !1))), yp.set(this, ((0, XF.k)(this, tK), (0, XF.k)(this, KK, !1))), Jp.set(this, ((0, XF.k)(this, zK), (0, XF.k)(this, CK, !1))), Rp.set(this, ((0, XF.k)(this, qK), (0, XF.k)(this, gK, !1))), Dp.set(this, ((0, XF.k)(this, iK), (0, XF.k)(this, lK, !1))), hp.set(this, ((0, XF.k)(this, sK), (0, XF.k)(this, ZK, null))), bp.set(this, ((0, XF.k)(this, yK), (0, XF.k)(this, JK, !1))), Op.set(this, ((0, XF.k)(this, RK), (0, XF.k)(this, DK, !1))), Yp.set(this, ((0, XF.k)(this, hK), (0, XF.k)(this, bK, !0))), Xp.set(this, ((0, XF.k)(this, OK), (0, XF.k)(this, YK, !0))), Qp.set(this, ((0, XF.k)(this, XK), (0, XF.k)(this, QK, !1))), mp.set(this, ((0, XF.k)(this, mK), (0, XF.k)(this, IK, !1))), this._lightingInfos = ((0, XF.k)(this, MK), new dF.r(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = vF.d.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new IF.e(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Ip.set(this, (0, XF.k)(this, TK, 0)), this.debugLimit = ((0, XF.k)(this, LK), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = vF.d.MATERIAL_OPAQUE, this.TE() && !this.TE()?.Gl().isWebGPU && this.TE().Gl().Ys < 2 && mF.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), FF._noiseTextures[this.TE().uniqueId] || (FF._noiseTextures[this.TE().uniqueId] = new MF.g(Yj.l.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.TE(), !1, !0, 1), this.TE().aE.addOnce((() => {
              FF._noiseTextures[this.TE().uniqueId]?.dispose(), delete FF._noiseTextures[this.TE().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), rF.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), rF.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = VF(this.TE()), this._environmentFuzzBRDFTexture = aF(this.TE()), this.prePassConfiguration = new GF.d, this._propertyList = {};
            for (const FF of Object.getOwnPropertyNames(this)) {
              const jF = this[FF];
              jF instanceof Sj && (this._propertyList[FF] = jF)
            }
            Object.keys(this._propertyList).forEach((FF => {
              const jF = this._propertyList[FF];
              let pF = this._uniformsList[jF.targetUniformName];
              pF ? pF.numComponents !== jF.targetUniformComponentNum ? mF.e.Error(`Uniform ${jF.targetUniformName} already exists of size ${pF.numComponents}, but trying to set it to ${jF.targetUniformComponentNum}.`) : pF.requiredDefine !== jF.requiredDefine && (pF.requiredDefine = void 0) : (pF = new Gj(jF.targetUniformName, jF.targetUniformComponentNum), pF.requiredDefine = jF.requiredDefine, this._uniformsList[jF.targetUniformName] = pF), "" === pF.firstLinkedKey && (pF.firstLinkedKey = jF.name), pF.linkedProperties[jF.name] = jF
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const FF of Object.getOwnPropertyNames(this)) {
              const jF = this[FF];
              jF instanceof wj && (this._samplersList[FF] = jF)
            }
            for (const FF in this._samplersList) {
              const jF = this._samplersList[FF].textureDefine;
              this._samplerDefines[jF] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[jF + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[jF + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(rF.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(rF.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== vF.d.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(jF) {
            let pF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const oF = Oj.b.Clone((() => new FF(jF, this.TE())), this, {
              cloneTexturesOnlyOnce: pF
            });
            return oF.id = jF, oF.name = jF, this.stencil.copyTo(oF.stencil), this._clonePlugins(oF, HF), oF
          }
          serialize() {
            const FF = super.serialize();
            return FF.customType = "BABYLON.OpenPBRMaterial", FF
          }
          static Parse(jF, pF, HF) {
            const oF = Oj.b.Parse((() => new FF(jF.name, pF)), jF, pF, HF);
            return jF.stencil && oF.stencil.parse(jF.stencil, pF, HF), vF.d._ParsePlugins(jF, oF, pF, HF), oF
          }
          forceCompilation(FF, jF, pF) {
            const HF = {
              clipPlane: !1,
              useInstances: !1,
              ...pF
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const pF = new rj({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                oF = this._prepareEffect(FF, FF, pF, void 0, void 0, HF.useInstances, HF.clipPlane);
              this._onEffectCreatedObservable && (Uj.effect = oF, Uj.subMesh = null, this._onEffectCreatedObservable.notifyObservers(Uj)), oF.isReady() ? jF && jF(this) : oF.onCompileObservable.add((() => {
                jF && jF(this)
              }))
            })()
          }
          isReadyForSubMesh(jF, pF, HF) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const oF = pF._drawWrapper;
            if (oF.effect && this.isFrozen && oF._wasPreviouslyReady && oF._wasPreviouslyUsingInstances === HF) return !0;
            pF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), pF.materialDefines = new rj({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const vF = pF.materialDefines;
            if (this._isReadyForSubMesh(pF)) return !0;
            const WF = this.TE(),
              tF = WF.Gl();
            if (vF._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, WF.texturesEnabled)) {
              for (const FF in this._samplersList) {
                const jF = this._samplersList[FF];
                if (jF.value && !jF.value.isReadyOrNotBlocking()) return !1
              }
              const jF = this._getRadianceTexture();
              if (jF && rF.b.ReflectionTextureEnabled) {
                if (!jF.isReadyOrNotBlocking()) return !1;
                if (jF.irradianceTexture) {
                  if (!jF.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!jF.sphericalPolynomial && jF.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && rF.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && rF.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && rF.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (FF._noiseTextures[WF.uniqueId] && !FF._noiseTextures[WF.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = vF, this._eventInfo.subMesh = pF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (vF._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (vF.AREALIGHTUSED)
              for (let FF = 0; FF < jF.lightSources.length; FF++)
                if (!jF.lightSources[FF]._isReady()) return !1;
            if (tF.getCaps().standardDerivatives || jF.isVerticesDataPresent(nF.j.NormalKind) || (jF.createNormals(!0), mF.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + jF.name)), !(0, PF.c)(WF, jF, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const KF = pF.effect,
              zF = vF._areLightsDisposed,
              CF = this._prepareEffect(jF, pF.getRenderingMesh(), vF, this.onCompiled, this.onError, HF, null);
            let qF = !1;
            if (CF)
              if (this._onEffectCreatedObservable && (Uj.effect = CF, Uj.subMesh = pF, this._onEffectCreatedObservable.notifyObservers(Uj)), this.allowShaderHotSwapping && KF && !CF.isReady()) {
                if (vF.markAsUnprocessed(), qF = this.isFrozen, zF) return vF._areLightsDisposed = !0, !1
              } else WF.resetCachedMaterial(), pF.setEffect(CF, vF, this._materialContext);
            return !(!pF.effect || !pF.effect.isReady()) && (vF._renderId = WF.getRenderId(), oF._wasPreviouslyReady = !qF, oF._wasPreviouslyUsingInstances = !!HF, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const FF = this._uniformBuffer;
            FF.addUniform("vTangentSpaceParams", 2), FF.addUniform("vLightingIntensity", 4), FF.addUniform("pointSize", 1), FF.addUniform("vDebugMode", 2), FF.addUniform("renderTargetSize", 2), FF.addUniform("cameraInfo", 4), FF.addUniform("vTextureRepetitionHexTilingParams", 4), FF.addUniform("backgroundRefractionMatrix", 16), FF.addUniform("vBackgroundRefractionInfos", 3), (0, PF.eb)(FF, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((jF => {
              FF.addUniform(jF.name, jF.numComponents)
            })), Object.values(this._samplersList).forEach((jF => {
              FF.addUniform(jF.samplerInfoName, 2), FF.addUniform(jF.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(FF, jF, pF, HF) {
            if (0 === this.geometryThickness) FF.updateFloat("vGeometryThickness", 0);
            else {
              HF.getRenderingMesh().getWorldMatrix().decompose(dF.m.wl[0]);
              const jF = Math.max(Math.abs(dF.m.wl[0].x), Math.abs(dF.m.wl[0].y), Math.abs(dF.m.wl[0].z));
              FF.updateFloat("vGeometryThickness", this.geometryThickness * jF)
            }
          }
          bindForSubMesh(jF, pF, HF) {
            const oF = this.TE(),
              vF = HF.materialDefines;
            if (!vF) return;
            const WF = HF.effect;
            if (!WF) return;
            this._activeEffect = WF, pF.getMeshUniformBuffer().bindToEffect(WF, "Mesh"), pF.transferToEffect(jF);
            const tF = oF.Gl();
            this._uniformBuffer.bindToEffect(WF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, oF, pF, jF, this.isFrozen), ij.b.Bind(tF.currentRenderPassId, this._activeEffect, pF, jF, this);
            const KF = oF.activeCamera;
            KF ? this._uniformBuffer.updateFloat4("cameraInfo", KF.minZ, KF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const zF = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", zF[0], zF[1], zF[2], zF[3]), this._eventInfo.subMesh = HF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), vF.OBJECTSPACE_NORMALMAP && (jF.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const CF = this._mustRebind(oF, WF, HF, pF.visibility),
              qF = tF._features.needToAlwaysBindUniformBuffers;
            (0, PF.g)(pF, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, qj.e)(this._activeEffect, this._vertexPullingMetadata);
            const gF = this._uniformBuffer;
            if (CF) {
              this.bindViewProjection(WF);
              const jF = this._getRadianceTexture();
              if (!gF.useUbo || !this.isFrozen || !gF.isSync || HF._drawWrapper._forceRebindOnNextCall) {
                if (oF.texturesEnabled) {
                  for (const FF in this._samplersList) {
                    const jF = this._samplersList[FF];
                    jF.value && (gF.updateFloat2(jF.samplerInfoName, jF.value.coordinatesIndex, jF.value.level), (0, PF.z)(jF.value, gF, jF.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (oF._mirroredCameraPosition ? gF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : gF.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, PF.l)(oF, vF, gF, SF.e.White(), jF, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && gF.updateFloat("pointSize", this.pointSize);
                const FF = this._uniformsArray;
                for (let jF = 0, pF = FF.length; jF < pF; jF++) {
                  const pF = FF[jF];
                  (void 0 === pF.requiredDefine || vF[pF.requiredDefine]) && (4 === pF.numComponents ? (pF.populateVectorFromLinkedProperties(dF.m.Vector4[0]), gF.updateVector4(pF.name, dF.m.Vector4[0])) : 3 === pF.numComponents ? (pF.populateVectorFromLinkedProperties(dF.m.wl[0]), gF.updateVector3(pF.name, dF.m.wl[0])) : 2 === pF.numComponents ? (pF.populateVectorFromLinkedProperties(dF.m.Vector2[0]), gF.updateFloat2(pF.name, dF.m.Vector2[0].x, dF.m.Vector2[0].y)) : 1 === pF.numComponents && gF.updateFloat(pF.name, pF.linkedProperties[pF.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * oF.environmentIntensity, this._lightingInfos.w = 1, gF.updateVector4("vLightingIntensity", this._lightingInfos), gF.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (oF.texturesEnabled) {
                for (const FF in this._samplersList) {
                  const jF = this._samplersList[FF];
                  jF.value && gF.setTexture(jF.samplerName, jF.value)
                }
                if ((0, PF.n)(oF, vF, gF, jF, this.realTimeFiltering), vF.ENVIRONMENTBRDF && gF.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), vF.FUZZENVIRONMENTBRDF && gF.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), vF.REFRACTED_BACKGROUND && (gF.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), gF.djF("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), dF.m.wl[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), gF.updateVector3("vBackgroundRefractionInfos", dF.m.wl[1])), (vF.ANISOTROPIC || vF.FUZZ || vF.REFRACTED_BACKGROUND || vF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && gF.setTexture("blueNoiseSampler", FF._noiseTextures[this.TE().uniqueId]), vF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const FF = this.sssIrradianceTexture.getSize().width,
                    jF = this.sssIrradianceTexture.getSize().height;
                  gF.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), gF.setTexture("sceneDepthSampler", this.sssDepthTexture), gF.updateFloat2("renderTargetSize", FF, jF)
                }
              }
              this.TE().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(pF) && this.TE().depthPeelingRenderer.bind(WF), this._eventInfo.subMesh = HF, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Cj.g)(this._activeEffect, this, oF), this.bindEyePosition(WF)
            } else qF && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, oF, oF.Gl(), HF), !CF && this.isFrozen && !qF || !oF.lightsEnabled || this._disableLighting || (0, PF.p)(oF, pF, this._activeEffect, vF, this._maxSimultaneousLights), !CF && this.isFrozen || (this.bindView(WF), (0, PF.h)(oF, pF, this._activeEffect, !0), vF.NUM_MORPH_INFLUENCERS && (0, PF.s)(pF, this._activeEffect), vF.BAKED_VERTEX_ANIMATION_TEXTURE && pF.bakedVertexAnimationManager?.bind(WF, vF.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, PF.r)(vF, this._activeEffect, oF)), this._afterBind(pF, this._activeEffect, HF), gF.update()
          }
          getAnimatables() {
            const FF = super.getAnimatables();
            for (const jF in this._samplersList) {
              const pF = this._samplersList[jF];
              pF.value && pF.value.animations && pF.value.animations.length > 0 && FF.push(pF.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && FF.push(this._radianceTexture), FF
          }
          getActiveTextures() {
            const FF = super.getActiveTextures();
            for (const jF in this._samplersList) {
              const pF = this._samplersList[jF];
              pF.value && FF.push(pF.value)
            }
            return this._radianceTexture && FF.push(this._radianceTexture), FF
          }
          hasTexture(FF) {
            if (super.hasTexture(FF)) return !0;
            for (const jF in this._samplersList) {
              if (this._samplersList[jF].value === FF) return !0
            }
            return this._radianceTexture === FF
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(FF, jF) {
            if (this._breakShaderLoadedCheck = !0, jF) {
              this._environmentBRDFTexture && this.TE().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.TE().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const FF in this._samplersList) {
                const jF = this._samplersList[FF];
                jF.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(FF, jF)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.TE().environmentTexture
          }
          _prepareEffect(jF, pF, HF) {
            let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(jF, pF, HF, WF, tF), !HF.isDirty) return null;
            HF.markAsProcessed();
            const KF = this.TE().Gl(),
              zF = new kF.b;
            let CF = 0;
            HF.USESPHERICALINVERTEX && zF.addFallback(CF++, "USESPHERICALINVERTEX"), HF.FOG && zF.addFallback(CF, "FOG"), HF.SPECULARAA && zF.addFallback(CF, "SPECULARAA"), HF.POINTSIZE && zF.addFallback(CF, "POINTSIZE"), HF.LOGARITHMICDEPTH && zF.addFallback(CF, "LOGARITHMICDEPTH"), HF.PARALLAX && zF.addFallback(CF, "PARALLAX"), HF.PARALLAX_RHS && zF.addFallback(CF, "PARALLAX_RHS"), HF.PARALLAXOCCLUSION && zF.addFallback(CF++, "PARALLAXOCCLUSION"), HF.ENVIRONMENTBRDF && zF.addFallback(CF++, "ENVIRONMENTBRDF"), HF.TANGENT && zF.addFallback(CF++, "TANGENT"), CF = (0, PF.A)(HF, zF, this._maxSimultaneousLights, CF), HF.SPECULARTERM && zF.addFallback(CF++, "SPECULARTERM"), HF.USESPHERICALFROMREFLECTIONMAP && zF.addFallback(CF++, "USESPHERICALFROMREFLECTIONMAP"), HF.USEIRRADIANCEMAP && zF.addFallback(CF++, "USEIRRADIANCEMAP"), HF.NORMAL && zF.addFallback(CF++, "NORMAL"), HF.VERTEXCOLOR && zF.addFallback(CF++, "VERTEXCOLOR"), HF.MORPHTARGETS && zF.addFallback(CF++, "MORPHTARGETS"), HF.MULTIVIEW && zF.addFallback(0, "MULTIVIEW");
            const qF = [nF.j.PositionKind];
            HF.NORMAL && qF.push(nF.j.NormalKind), HF.TANGENT && qF.push(nF.j.TangentKind);
            for (let FF = 1; FF <= 6; ++FF) HF["UV" + FF] && qF.push(`uv${1===FF?"":FF}`);
            HF.VERTEXCOLOR && qF.push(nF.j.ColorKind), (0, PF.E)(qF, jF, HF, zF), (0, PF.G)(qF, HF), (0, PF.K)(qF, jF, HF), (0, PF.C)(qF, jF, HF);
            let gF = "openpbr";
            const iF = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const FF in this._uniformsList) iF.push(FF);
            const lF = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            HF.FUZZENVIRONMENTBRDF && lF.push("environmentFuzzBrdfSampler"), HF.REFRACTED_BACKGROUND && lF.push("backgroundRefractionSampler"), (HF.ANISOTROPIC || HF.FUZZ || HF.REFRACTED_BACKGROUND || HF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && lF.push("blueNoiseSampler"), HF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (lF.push("sceneIrradianceSampler"), lF.push("sceneDepthSampler"));
            for (const FF in this._samplersList) {
              const jF = this._samplersList[FF];
              lF.push(jF.samplerName), iF.push(jF.samplerInfoName), iF.push(jF.samplerMatrixName)
            }(0, PF.gb)(iF, lF, !0);
            const sF = ["Material", "Scene", "Mesh"],
              ZF = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: HF.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = zF, this._eventInfo.fallbackRank = CF, this._eventInfo.defines = HF, this._eventInfo.uniforms = iF, this._eventInfo.attributes = qF, this._eventInfo.samplers = lF, this._eventInfo.uniformBuffersNames = sF, this._eventInfo.customCode = void 0, this._eventInfo.mesh = jF, this._eventInfo.indexParameters = ZF, this._callbackPluginEventGeneric(128, this._eventInfo), ij.b.AddUniformsAndSamplers(iF, lF), GF.d.AddUniforms(iF), GF.d.AddSamplers(lF), (0, Cj.d)(iF), this._useVertexPulling) {
              const FF = pF?.geometry;
              FF && (this._vertexPullingMetadata = (0, qj.i)(FF), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((FF, jF) => {
                iF.push(`vp_${jF}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            cF.e && (cF.e.PrepareUniforms(iF, HF), cF.e.PrepareSamplers(lF, HF)), (0, PF.kb)({
              uniformsNames: iF,
              uniformBuffersNames: sF,
              samplers: lF,
              defines: HF,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const yF = {};
            this.customShaderNameResolve && (gF = this.customShaderNameResolve(gF, iF, sF, lF, HF, qF, yF));
            const JF = HF.toString(),
              RF = KF.createEffect(gF, {
                attributes: qF,
                uniformsNames: iF,
                uniformBuffersNames: sF,
                samplers: lF,
                defines: JF,
                fallbacks: zF,
                onCompiled: oF,
                onError: vF,
                indexParameters: ZF,
                processFinalCode: yF.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: HF.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, KF);
            return this._eventInfo.customCode = void 0, RF
          }
          _prepareDefines(jF, pF, HF) {
            let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              WF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const tF = pF.hasThinInstances,
              KF = this.TE(),
              zF = KF.Gl();
            (0, PF.W)(KF, jF, HF, !0, this._maxSimultaneousLights, this._disableLighting), HF._needNormals = !0, (0, PF.bb)(KF, HF);
            const CF = this.needAlphaBlendingForMesh(jF) && this.TE().useOrderIndependentTransparency;
            if ((0, PF.db)(KF, HF, this.canRenderToMRT && !CF), (0, PF.cb)(KF, HF, CF), ij.b.PrepareDefines(zF.currentRenderPassId, jF, HF), HF._areTexturesDirty) {
              HF._needUVs = !1;
              for (let FF = 1; FF <= 6; ++FF) HF["MAINUV" + FF] = !1;
              if (KF.texturesEnabled) {
                for (const pF in this._samplersList) {
                  const FF = this._samplersList[pF];
                  FF.value ? ((0, PF.X)(FF.value, HF, FF.textureDefine), HF[FF.textureDefine + "_GAMMA"] = FF.value.gammaSpace) : HF[FF.textureDefine] = !1
                }
                const FF = this._getRadianceTexture(),
                  jF = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || zF.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, PF.S)(KF, FF, HF, this.realTimeFiltering, this.realTimeFilteringQuality, !jF), this._baseMetalnessTexture && (HF.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), HF.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, HF.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, HF.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, HF.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, HF.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, HF.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, HF.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, HF.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, HF.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, HF.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, HF.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && rF.b.DiffuseTextureEnabled ? (HF.PARALLAX = !0, HF.PARALLAX_RHS = KF.useRightHandedSystem, HF.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : HF.PARALLAX = !1, HF.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (HF.PARALLAX = !1, HF.PARALLAX_RHS = !1, HF.PARALLAXOCCLUSION = !1, HF.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && rF.b.ReflectionTextureEnabled ? (HF.ENVIRONMENTBRDF = !0, HF.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (HF.ENVIRONMENTBRDF = !1, HF.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? HF.FUZZENVIRONMENTBRDF = !0 : HF.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  HF.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && rF.b.RefractionTextureEnabled, HF.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, HF.REFRACTED_LIGHTS = !0;
                  const FF = this._getRadianceTexture();
                  FF ? (HF.REFRACTED_ENVIRONMENT = rF.b.RefractionTextureEnabled, HF.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.TE().useRightHandedSystem ? !FF.invertZ : FF.invertZ, HF.REFRACTED_ENVIRONMENT_LOCAL_CUBE = FF.isCube && FF.boundingBoxSize) : HF.REFRACTED_ENVIRONMENT = !1
                } else HF.REFRACTED_BACKGROUND = !1, HF.REFRACTED_LIGHTS = !1, HF.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? HF.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : HF.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === vF.d.LIGHTFALLOFF_STANDARD ? (HF.USEPHYSICALLIGHTFALLOFF = !1, HF.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === vF.d.LIGHTFALLOFF_GLTF ? (HF.USEPHYSICALLIGHTFALLOFF = !1, HF.USEGLTFLIGHTFALLOFF = !0) : (HF.USEPHYSICALLIGHTFALLOFF = !0, HF.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? HF.TWOSIDEDLIGHTING = !0 : HF.TWOSIDEDLIGHTING = !1, HF.MIRRORED = !!KF._mirroredCameraPosition, HF.SPECULARAA = zF.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(HF._areTexturesDirty || HF._areMiscDirty) && (HF.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, HF.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, HF.ALPHABLEND = this.needAlphaBlendingForMesh(jF)), HF._areTexturesDirty && (HF.TEXTURE_REPETITION_MODE = zF.version > 1 || zF.isWebGPU ? this.textureRepetitionMode : 0), HF._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(HF), HF.FORCENORMALFORWARD = this._forceNormalForward, HF.RADIANCEOCCLUSION = this._useRadianceOcclusion, HF.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && FF._noiseTextures[KF.uniqueId] && rF.b.ReflectionTextureEnabled ? (HF.ANISOTROPIC = !0, jF.isVerticesDataPresent(nF.j.TangentKind) || (HF._needUVs = !0, HF.MAINUV1 = !0), this._useGltfStyleAnisotropy && (HF.USE_GLTF_STYLE_ANISOTROPY = !0), HF.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, HF.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (HF.ANISOTROPIC = !1, HF.USE_GLTF_STYLE_ANISOTROPY = !1, HF.ANISOTROPIC_BASE = !1, HF.ANISOTROPIC_COAT = !1), HF.THIN_FILM = this.thinFilmWeight > 0, HF.IRIDESCENCE = this.thinFilmWeight > 0, HF.DISPERSION = this.transmissionDispersionScale > 0, HF.SCATTERING = this.hasScattering;
            if (HF.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, HF.TRANSMISSION_SLAB = this.transmissionWeight > 0, HF.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, HF.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !HF.PREPASS && (HF.SUBSURFACE_SLAB || HF.TRANSMISSION_SLAB_VOLUME)) {
              let FF = !1;
              if (!this.sssIrradianceTexture && KF.geometryBufferRenderer) {
                const jF = KF.geometryBufferRenderer.getTextureIndex(Bj.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = KF.geometryBufferRenderer.getGBuffer().textures[jF], FF = !0
              }
              if (!this.sssDepthTexture && KF.geometryBufferRenderer) {
                const jF = KF.geometryBufferRenderer.getTextureIndex(Bj.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = KF.geometryBufferRenderer.getGBuffer().textures[jF], FF = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (HF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, FF && (HF.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            HF.FUZZ = this.fuzzWeight > 0 && rF.b.ReflectionTextureEnabled, HF.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, HF.FUZZ ? (jF.isVerticesDataPresent(nF.j.TangentKind) || (HF._needUVs = !0, HF.MAINUV1 = !0), this._environmentFuzzBRDFTexture = aF(this.TE()), HF.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, HF.FUZZENVIRONMENTBRDF = !1, HF.FUZZ_IBL_SAMPLES = 0), HF._areMiscDirty && ((0, PF.Z)(jF, KF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(jF), HF, this._applyDecalMapAfterDetailMap, this._useVertexPulling, pF, this._isVertexOutputInvariant), HF.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !jF.isVerticesDataPresent(nF.j.NormalKind), HF.DEBUGMODE = this._debugMode), (0, PF.Q)(KF, zF, this, HF, !!oF, WF, tF), this._eventInfo.defines = HF, this._eventInfo.mesh = jF, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, PF.P)(jF, HF, !0, !0, !0, this._transparencyMode !== vF.d.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, jF = new WeakMap, HF = new WeakMap, oF = new WeakMap, WF = new WeakMap, tF = new WeakMap, KF = new WeakMap, zF = new WeakMap, CF = new WeakMap, qF = new WeakMap, gF = new WeakMap, iF = new WeakMap, lF = new WeakMap, sF = new WeakMap, ZF = new WeakMap, yF = new WeakMap, JF = new WeakMap, RF = new WeakMap, DF = new WeakMap, hF = new WeakMap, bF = new WeakMap, OF = new WeakMap, YF = new WeakMap, TF = new WeakMap, LF = new WeakMap, xF = new WeakMap, fF = new WeakMap, EF = new WeakMap, BF = new WeakMap, AF = new WeakMap, UF = new WeakMap, eF = new WeakMap, wF = new WeakMap, uF = new WeakMap, NF = new WeakMap, Fj = new WeakMap, jj = new WeakMap, pj = new WeakMap, Hj = new WeakMap, oj = new WeakMap, vj = new WeakMap, Wj = new WeakMap, tj = new WeakMap, Kj = new WeakMap, zj = new WeakMap, lj = new WeakMap, sj = new WeakMap, Zj = new WeakMap, yj = new WeakMap, Jj = new WeakMap, Rj = new WeakMap, Dj = new WeakMap, hj = new WeakMap, bj = new WeakMap, Xj = new WeakMap, Qj = new WeakMap, mj = new WeakMap, Ij = new WeakMap, Mj = new WeakMap, Tj = new WeakMap, Lj = new WeakMap, xj = new WeakMap, fj = new WeakMap, aj = new WeakMap, Vj = new WeakMap, Ej = new WeakMap, dj = new WeakMap, nj = new WeakMap, Aj = new WeakMap, ej = new WeakMap, cj = new WeakMap, uj = new WeakMap, Pj = new WeakMap, Nj = new WeakMap, Fp = new WeakMap, jp = new WeakMap, pp = new WeakMap, Hp = new WeakMap, op = new WeakMap, vp = new WeakMap, Wp = new WeakMap, tp = new WeakMap, Kp = new WeakMap, zp = new WeakMap, Cp = new WeakMap, qp = new WeakMap, gp = new WeakMap, ip = new WeakMap, lp = new WeakMap, sp = new WeakMap, Zp = new WeakMap, yp = new WeakMap, Jp = new WeakMap, Rp = new WeakMap, Dp = new WeakMap, hp = new WeakMap, bp = new WeakMap, Op = new WeakMap, Yp = new WeakMap, Xp = new WeakMap, Qp = new WeakMap, mp = new WeakMap, Ip = new WeakMap, (() => {
          const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(xo[Symbol.metadata] ?? null) : void 0;
          Mp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Tp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Lp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], xp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], fp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], ap = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Ep = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], dp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], np = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Bp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Ap = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Up = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], ep = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Gp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Sp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], wp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], cp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], rp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], kp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Pp = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Np = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], FH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], jH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], pH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], HH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], oH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], vH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], WH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], tH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], KH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], zH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], CH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], qH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], gH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], iH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], lH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], sH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], ZH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], yH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], JH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], RH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], DH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], hH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], bH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], OH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], YH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], XH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], QH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], mH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], IH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], MH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], TH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], LH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], xH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], fH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], aH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], VH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], EH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], dH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], nH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], BH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], AH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], UH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], eH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], GH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], SH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], wH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], cH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], uH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], rH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], kH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], PH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], NH = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], Fo = [(0, QF.b)("_markAllSubMeshesAsTexturesDirty")], jo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], po = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ho = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], oo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], vo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Wo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], to = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ko = [(0, QF.I)()], zo = [(0, QF.I)()], Co = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], qo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], go = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], io = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], so = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsLightsDirty")], Zo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], yo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsLightsDirty")], Jo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ro = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Do = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], ho = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], bo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Oo = [(0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Yo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Xo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Qo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], mo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Io = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], Mo = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], To = [(0, QF.d)("_markAllSubMeshesAsMiscDirty")], Lo = [(0, QF.I)()], (0, XF.i)(FF, null, Mp, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseWeight" in FF,
              get: FF => FF.baseWeight,
              set: (FF, jF) => {
                FF.baseWeight = jF
              }
            },
            metadata: jF
          }, ao, Vo), (0, XF.i)(FF, null, Tp, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseWeightTexture" in FF,
              get: FF => FF.baseWeightTexture,
              set: (FF, jF) => {
                FF.baseWeightTexture = jF
              }
            },
            metadata: jF
          }, Eo, no), (0, XF.i)(FF, null, Lp, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseColor" in FF,
              get: FF => FF.baseColor,
              set: (FF, jF) => {
                FF.baseColor = jF
              }
            },
            metadata: jF
          }, Bo, Ao), (0, XF.i)(FF, null, xp, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseColorTexture" in FF,
              get: FF => FF.baseColorTexture,
              set: (FF, jF) => {
                FF.baseColorTexture = jF
              }
            },
            metadata: jF
          }, Uo, eo), (0, XF.i)(FF, null, fp, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseDiffuseRoughness" in FF,
              get: FF => FF.baseDiffuseRoughness,
              set: (FF, jF) => {
                FF.baseDiffuseRoughness = jF
              }
            },
            metadata: jF
          }, Go, So), (0, XF.i)(FF, null, ap, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseDiffuseRoughnessTexture" in FF,
              get: FF => FF.baseDiffuseRoughnessTexture,
              set: (FF, jF) => {
                FF.baseDiffuseRoughnessTexture = jF
              }
            },
            metadata: jF
          }, wo, co), (0, XF.i)(FF, null, Vp, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseMetalness" in FF,
              get: FF => FF.baseMetalness,
              set: (FF, jF) => {
                FF.baseMetalness = jF
              }
            },
            metadata: jF
          }, uo, ro), (0, XF.i)(FF, null, Ep, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "baseMetalnessTexture" in FF,
              get: FF => FF.baseMetalnessTexture,
              set: (FF, jF) => {
                FF.baseMetalnessTexture = jF
              }
            },
            metadata: jF
          }, ko, Po), (0, XF.i)(FF, null, dp, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularWeight" in FF,
              get: FF => FF.specularWeight,
              set: (FF, jF) => {
                FF.specularWeight = jF
              }
            },
            metadata: jF
          }, No, Fv), (0, XF.i)(FF, null, np, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularWeightTexture" in FF,
              get: FF => FF.specularWeightTexture,
              set: (FF, jF) => {
                FF.specularWeightTexture = jF
              }
            },
            metadata: jF
          }, jv, pv), (0, XF.i)(FF, null, Bp, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularColor" in FF,
              get: FF => FF.specularColor,
              set: (FF, jF) => {
                FF.specularColor = jF
              }
            },
            metadata: jF
          }, Hv, ov), (0, XF.i)(FF, null, Ap, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularColorTexture" in FF,
              get: FF => FF.specularColorTexture,
              set: (FF, jF) => {
                FF.specularColorTexture = jF
              }
            },
            metadata: jF
          }, vv, Wv), (0, XF.i)(FF, null, Up, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughness" in FF,
              get: FF => FF.specularRoughness,
              set: (FF, jF) => {
                FF.specularRoughness = jF
              }
            },
            metadata: jF
          }, tv, Kv), (0, XF.i)(FF, null, ep, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughnessTexture" in FF,
              get: FF => FF.specularRoughnessTexture,
              set: (FF, jF) => {
                FF.specularRoughnessTexture = jF
              }
            },
            metadata: jF
          }, zv, Cv), (0, XF.i)(FF, null, Gp, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughnessAnisotropy" in FF,
              get: FF => FF.specularRoughnessAnisotropy,
              set: (FF, jF) => {
                FF.specularRoughnessAnisotropy = jF
              }
            },
            metadata: jF
          }, qv, gv), (0, XF.i)(FF, null, Sp, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularRoughnessAnisotropyTexture" in FF,
              get: FF => FF.specularRoughnessAnisotropyTexture,
              set: (FF, jF) => {
                FF.specularRoughnessAnisotropyTexture = jF
              }
            },
            metadata: jF
          }, iv, lv), (0, XF.i)(FF, null, wp, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: FF => "specularIor" in FF,
              get: FF => FF.specularIor,
              set: (FF, jF) => {
                FF.specularIor = jF
              }
            },
            metadata: jF
          }, sv, Zv), (0, XF.i)(FF, null, cp, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionWeight" in FF,
              get: FF => FF.transmissionWeight,
              set: (FF, jF) => {
                FF.transmissionWeight = jF
              }
            },
            metadata: jF
          }, yv, Jv), (0, XF.i)(FF, null, rp, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionWeightTexture" in FF,
              get: FF => FF.transmissionWeightTexture,
              set: (FF, jF) => {
                FF.transmissionWeightTexture = jF
              }
            },
            metadata: jF
          }, Rv, Dv), (0, XF.i)(FF, null, kp, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionColor" in FF,
              get: FF => FF.transmissionColor,
              set: (FF, jF) => {
                FF.transmissionColor = jF
              }
            },
            metadata: jF
          }, hv, bv), (0, XF.i)(FF, null, Pp, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionColorTexture" in FF,
              get: FF => FF.transmissionColorTexture,
              set: (FF, jF) => {
                FF.transmissionColorTexture = jF
              }
            },
            metadata: jF
          }, Ov, Yv), (0, XF.i)(FF, null, Np, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDepth" in FF,
              get: FF => FF.transmissionDepth,
              set: (FF, jF) => {
                FF.transmissionDepth = jF
              }
            },
            metadata: jF
          }, Xv, Qv), (0, XF.i)(FF, null, FH, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDepthTexture" in FF,
              get: FF => FF.transmissionDepthTexture,
              set: (FF, jF) => {
                FF.transmissionDepthTexture = jF
              }
            },
            metadata: jF
          }, mv, Iv), (0, XF.i)(FF, null, jH, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionScatter" in FF,
              get: FF => FF.transmissionScatter,
              set: (FF, jF) => {
                FF.transmissionScatter = jF
              }
            },
            metadata: jF
          }, Mv, Tv), (0, XF.i)(FF, null, pH, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionScatterTexture" in FF,
              get: FF => FF.transmissionScatterTexture,
              set: (FF, jF) => {
                FF.transmissionScatterTexture = jF
              }
            },
            metadata: jF
          }, Lv, xv), (0, XF.i)(FF, null, HH, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionScatterAnisotropy" in FF,
              get: FF => FF.transmissionScatterAnisotropy,
              set: (FF, jF) => {
                FF.transmissionScatterAnisotropy = jF
              }
            },
            metadata: jF
          }, fv, av), (0, XF.i)(FF, null, oH, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDispersionScale" in FF,
              get: FF => FF.transmissionDispersionScale,
              set: (FF, jF) => {
                FF.transmissionDispersionScale = jF
              }
            },
            metadata: jF
          }, Vv, Ev), (0, XF.i)(FF, null, vH, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDispersionScaleTexture" in FF,
              get: FF => FF.transmissionDispersionScaleTexture,
              set: (FF, jF) => {
                FF.transmissionDispersionScaleTexture = jF
              }
            },
            metadata: jF
          }, dv, nv), (0, XF.i)(FF, null, WH, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: FF => "transmissionDispersionAbbeNumber" in FF,
              get: FF => FF.transmissionDispersionAbbeNumber,
              set: (FF, jF) => {
                FF.transmissionDispersionAbbeNumber = jF
              }
            },
            metadata: jF
          }, Bv, Av), (0, XF.i)(FF, null, tH, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceWeight" in FF,
              get: FF => FF.subsurfaceWeight,
              set: (FF, jF) => {
                FF.subsurfaceWeight = jF
              }
            },
            metadata: jF
          }, Uv, ev), (0, XF.i)(FF, null, KH, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceWeightTexture" in FF,
              get: FF => FF.subsurfaceWeightTexture,
              set: (FF, jF) => {
                FF.subsurfaceWeightTexture = jF
              }
            },
            metadata: jF
          }, Gv, Sv), (0, XF.i)(FF, null, zH, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceColor" in FF,
              get: FF => FF.subsurfaceColor,
              set: (FF, jF) => {
                FF.subsurfaceColor = jF
              }
            },
            metadata: jF
          }, wv, cv), (0, XF.i)(FF, null, CH, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceColorTexture" in FF,
              get: FF => FF.subsurfaceColorTexture,
              set: (FF, jF) => {
                FF.subsurfaceColorTexture = jF
              }
            },
            metadata: jF
          }, uv, rv), (0, XF.i)(FF, null, qH, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceRadius" in FF,
              get: FF => FF.subsurfaceRadius,
              set: (FF, jF) => {
                FF.subsurfaceRadius = jF
              }
            },
            metadata: jF
          }, kv, Pv), (0, XF.i)(FF, null, gH, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceRadiusScale" in FF,
              get: FF => FF.subsurfaceRadiusScale,
              set: (FF, jF) => {
                FF.subsurfaceRadiusScale = jF
              }
            },
            metadata: jF
          }, Nv, FW), (0, XF.i)(FF, null, iH, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceRadiusScaleTexture" in FF,
              get: FF => FF.subsurfaceRadiusScaleTexture,
              set: (FF, jF) => {
                FF.subsurfaceRadiusScaleTexture = jF
              }
            },
            metadata: jF
          }, jW, pW), (0, XF.i)(FF, null, lH, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "subsurfaceScatterAnisotropy" in FF,
              get: FF => FF.subsurfaceScatterAnisotropy,
              set: (FF, jF) => {
                FF.subsurfaceScatterAnisotropy = jF
              }
            },
            metadata: jF
          }, HW, oW), (0, XF.i)(FF, null, sH, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatWeight" in FF,
              get: FF => FF.coatWeight,
              set: (FF, jF) => {
                FF.coatWeight = jF
              }
            },
            metadata: jF
          }, vW, WW), (0, XF.i)(FF, null, ZH, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatWeightTexture" in FF,
              get: FF => FF.coatWeightTexture,
              set: (FF, jF) => {
                FF.coatWeightTexture = jF
              }
            },
            metadata: jF
          }, tW, KW), (0, XF.i)(FF, null, yH, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatColor" in FF,
              get: FF => FF.coatColor,
              set: (FF, jF) => {
                FF.coatColor = jF
              }
            },
            metadata: jF
          }, zW, CW), (0, XF.i)(FF, null, JH, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatColorTexture" in FF,
              get: FF => FF.coatColorTexture,
              set: (FF, jF) => {
                FF.coatColorTexture = jF
              }
            },
            metadata: jF
          }, qW, gW), (0, XF.i)(FF, null, RH, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughness" in FF,
              get: FF => FF.coatRoughness,
              set: (FF, jF) => {
                FF.coatRoughness = jF
              }
            },
            metadata: jF
          }, iW, lW), (0, XF.i)(FF, null, DH, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughnessTexture" in FF,
              get: FF => FF.coatRoughnessTexture,
              set: (FF, jF) => {
                FF.coatRoughnessTexture = jF
              }
            },
            metadata: jF
          }, sW, ZW), (0, XF.i)(FF, null, hH, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughnessAnisotropy" in FF,
              get: FF => FF.coatRoughnessAnisotropy,
              set: (FF, jF) => {
                FF.coatRoughnessAnisotropy = jF
              }
            },
            metadata: jF
          }, yW, JW), (0, XF.i)(FF, null, bH, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatRoughnessAnisotropyTexture" in FF,
              get: FF => FF.coatRoughnessAnisotropyTexture,
              set: (FF, jF) => {
                FF.coatRoughnessAnisotropyTexture = jF
              }
            },
            metadata: jF
          }, RW, DW), (0, XF.i)(FF, null, OH, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatIor" in FF,
              get: FF => FF.coatIor,
              set: (FF, jF) => {
                FF.coatIor = jF
              }
            },
            metadata: jF
          }, hW, bW), (0, XF.i)(FF, null, YH, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatDarkening" in FF,
              get: FF => FF.coatDarkening,
              set: (FF, jF) => {
                FF.coatDarkening = jF
              }
            },
            metadata: jF
          }, OW, YW), (0, XF.i)(FF, null, XH, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "coatDarkeningTexture" in FF,
              get: FF => FF.coatDarkeningTexture,
              set: (FF, jF) => {
                FF.coatDarkeningTexture = jF
              }
            },
            metadata: jF
          }, XW, QW), (0, XF.i)(FF, null, QH, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzWeight" in FF,
              get: FF => FF.fuzzWeight,
              set: (FF, jF) => {
                FF.fuzzWeight = jF
              }
            },
            metadata: jF
          }, mW, IW), (0, XF.i)(FF, null, mH, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzWeightTexture" in FF,
              get: FF => FF.fuzzWeightTexture,
              set: (FF, jF) => {
                FF.fuzzWeightTexture = jF
              }
            },
            metadata: jF
          }, MW, TW), (0, XF.i)(FF, null, IH, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzColor" in FF,
              get: FF => FF.fuzzColor,
              set: (FF, jF) => {
                FF.fuzzColor = jF
              }
            },
            metadata: jF
          }, LW, xW), (0, XF.i)(FF, null, MH, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzColorTexture" in FF,
              get: FF => FF.fuzzColorTexture,
              set: (FF, jF) => {
                FF.fuzzColorTexture = jF
              }
            },
            metadata: jF
          }, fW, aW), (0, XF.i)(FF, null, TH, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzRoughness" in FF,
              get: FF => FF.fuzzRoughness,
              set: (FF, jF) => {
                FF.fuzzRoughness = jF
              }
            },
            metadata: jF
          }, VW, EW), (0, XF.i)(FF, null, LH, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "fuzzRoughnessTexture" in FF,
              get: FF => FF.fuzzRoughnessTexture,
              set: (FF, jF) => {
                FF.fuzzRoughnessTexture = jF
              }
            },
            metadata: jF
          }, dW, nW), (0, XF.i)(FF, null, xH, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryThinWalled" in FF,
              get: FF => FF.geometryThinWalled,
              set: (FF, jF) => {
                FF.geometryThinWalled = jF
              }
            },
            metadata: jF
          }, BW, AW), (0, XF.i)(FF, null, fH, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryNormalTexture" in FF,
              get: FF => FF.geometryNormalTexture,
              set: (FF, jF) => {
                FF.geometryNormalTexture = jF
              }
            },
            metadata: jF
          }, UW, eW), (0, XF.i)(FF, null, aH, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryTangent" in FF,
              get: FF => FF.geometryTangent,
              set: (FF, jF) => {
                FF.geometryTangent = jF
              }
            },
            metadata: jF
          }, GW, SW), (0, XF.i)(FF, null, VH, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryTangentTexture" in FF,
              get: FF => FF.geometryTangentTexture,
              set: (FF, jF) => {
                FF.geometryTangentTexture = jF
              }
            },
            metadata: jF
          }, wW, cW), (0, XF.i)(FF, null, EH, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryCoatNormalTexture" in FF,
              get: FF => FF.geometryCoatNormalTexture,
              set: (FF, jF) => {
                FF.geometryCoatNormalTexture = jF
              }
            },
            metadata: jF
          }, uW, rW), (0, XF.i)(FF, null, dH, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryCoatTangent" in FF,
              get: FF => FF.geometryCoatTangent,
              set: (FF, jF) => {
                FF.geometryCoatTangent = jF
              }
            },
            metadata: jF
          }, kW, PW), (0, XF.i)(FF, null, nH, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryCoatTangentTexture" in FF,
              get: FF => FF.geometryCoatTangentTexture,
              set: (FF, jF) => {
                FF.geometryCoatTangentTexture = jF
              }
            },
            metadata: jF
          }, NW, Ft), (0, XF.i)(FF, null, BH, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryOpacity" in FF,
              get: FF => FF.geometryOpacity,
              set: (FF, jF) => {
                FF.geometryOpacity = jF
              }
            },
            metadata: jF
          }, jt, pt), (0, XF.i)(FF, null, AH, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryOpacityTexture" in FF,
              get: FF => FF.geometryOpacityTexture,
              set: (FF, jF) => {
                FF.geometryOpacityTexture = jF
              }
            },
            metadata: jF
          }, Ht, ot), (0, XF.i)(FF, null, UH, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryThickness" in FF,
              get: FF => FF.geometryThickness,
              set: (FF, jF) => {
                FF.geometryThickness = jF
              }
            },
            metadata: jF
          }, vt, Wt), (0, XF.i)(FF, null, eH, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "geometryThicknessTexture" in FF,
              get: FF => FF.geometryThicknessTexture,
              set: (FF, jF) => {
                FF.geometryThicknessTexture = jF
              }
            },
            metadata: jF
          }, tt, Kt), (0, XF.i)(FF, null, GH, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissionLuminance" in FF,
              get: FF => FF.emissionLuminance,
              set: (FF, jF) => {
                FF.emissionLuminance = jF
              }
            },
            metadata: jF
          }, zt, Ct), (0, XF.i)(FF, null, SH, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissionColor" in FF,
              get: FF => FF.emissionColor,
              set: (FF, jF) => {
                FF.emissionColor = jF
              }
            },
            metadata: jF
          }, qt, gt), (0, XF.i)(FF, null, wH, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "emissionColorTexture" in FF,
              get: FF => FF.emissionColorTexture,
              set: (FF, jF) => {
                FF.emissionColorTexture = jF
              }
            },
            metadata: jF
          }, it, lt), (0, XF.i)(FF, null, cH, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmWeight" in FF,
              get: FF => FF.thinFilmWeight,
              set: (FF, jF) => {
                FF.thinFilmWeight = jF
              }
            },
            metadata: jF
          }, st, Zt), (0, XF.i)(FF, null, uH, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmWeightTexture" in FF,
              get: FF => FF.thinFilmWeightTexture,
              set: (FF, jF) => {
                FF.thinFilmWeightTexture = jF
              }
            },
            metadata: jF
          }, yt, Jt), (0, XF.i)(FF, null, rH, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmThickness" in FF,
              get: FF => FF.thinFilmThickness,
              set: (FF, jF) => {
                FF.thinFilmThickness = jF
              }
            },
            metadata: jF
          }, Rt, Dt), (0, XF.i)(FF, null, kH, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmThicknessMin" in FF,
              get: FF => FF.thinFilmThicknessMin,
              set: (FF, jF) => {
                FF.thinFilmThicknessMin = jF
              }
            },
            metadata: jF
          }, ht, bt), (0, XF.i)(FF, null, PH, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmThicknessTexture" in FF,
              get: FF => FF.thinFilmThicknessTexture,
              set: (FF, jF) => {
                FF.thinFilmThicknessTexture = jF
              }
            },
            metadata: jF
          }, Ot, Yt), (0, XF.i)(FF, null, NH, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: FF => "thinFilmIor" in FF,
              get: FF => FF.thinFilmIor,
              set: (FF, jF) => {
                FF.thinFilmIor = jF
              }
            },
            metadata: jF
          }, Xt, Qt), (0, XF.i)(FF, null, Fo, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "ambientOcclusionTexture" in FF,
              get: FF => FF.ambientOcclusionTexture,
              set: (FF, jF) => {
                FF.ambientOcclusionTexture = jF
              }
            },
            metadata: jF
          }, mt, It), (0, XF.i)(FF, null, jo, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: FF => "directIntensity" in FF,
              get: FF => FF.directIntensity,
              set: (FF, jF) => {
                FF.directIntensity = jF
              }
            },
            metadata: jF
          }, Mt, Tt), (0, XF.i)(FF, null, po, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: FF => "environmentIntensity" in FF,
              get: FF => FF.environmentIntensity,
              set: (FF, jF) => {
                FF.environmentIntensity = jF
              }
            },
            metadata: jF
          }, Lt, xt), (0, XF.i)(FF, null, Ho, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: FF => "useSpecularWeightFromTextureAlpha" in FF,
              get: FF => FF.useSpecularWeightFromTextureAlpha,
              set: (FF, jF) => {
                FF.useSpecularWeightFromTextureAlpha = jF
              }
            },
            metadata: jF
          }, ft, Vt), (0, XF.i)(FF, null, oo, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceAlphaTest" in FF,
              get: FF => FF.forceAlphaTest,
              set: (FF, jF) => {
                FF.forceAlphaTest = jF
              }
            },
            metadata: jF
          }, Et, dt), (0, XF.i)(FF, null, vo, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: FF => "alphaCutOff" in FF,
              get: FF => FF.alphaCutOff,
              set: (FF, jF) => {
                FF.alphaCutOff = jF
              }
            },
            metadata: jF
          }, nt, Bt), (0, XF.i)(FF, null, Wo, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAmbientOcclusionFromMetallicTextureRed" in FF,
              get: FF => FF.useAmbientOcclusionFromMetallicTextureRed,
              set: (FF, jF) => {
                FF.useAmbientOcclusionFromMetallicTextureRed = jF
              }
            },
            metadata: jF
          }, At, Ut), (0, XF.i)(FF, null, to, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAmbientInGrayScale" in FF,
              get: FF => FF.useAmbientInGrayScale,
              set: (FF, jF) => {
                FF.useAmbientInGrayScale = jF
              }
            },
            metadata: jF
          }, et, Gt), (0, XF.i)(FF, null, Ko, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: FF => "usePhysicalLightFalloff" in FF,
              get: FF => FF.usePhysicalLightFalloff
            },
            metadata: jF
          }, null, fo), (0, XF.i)(FF, null, zo, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: FF => "useGLTFLightFalloff" in FF,
              get: FF => FF.useGLTFLightFalloff
            },
            metadata: jF
          }, null, fo), (0, XF.i)(FF, null, Co, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "useObjectSpaceNormalMap" in FF,
              get: FF => FF.useObjectSpaceNormalMap,
              set: (FF, jF) => {
                FF.useObjectSpaceNormalMap = jF
              }
            },
            metadata: jF
          }, St, wt), (0, XF.i)(FF, null, qo, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallax" in FF,
              get: FF => FF.useParallax,
              set: (FF, jF) => {
                FF.useParallax = jF
              }
            },
            metadata: jF
          }, ct, ut), (0, XF.i)(FF, null, go, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useParallaxOcclusion" in FF,
              get: FF => FF.useParallaxOcclusion,
              set: (FF, jF) => {
                FF.useParallaxOcclusion = jF
              }
            },
            metadata: jF
          }, rt, kt), (0, XF.i)(FF, null, io, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: FF => "parallaxScaleBias" in FF,
              get: FF => FF.parallaxScaleBias,
              set: (FF, jF) => {
                FF.parallaxScaleBias = jF
              }
            },
            metadata: jF
          }, Pt, Nt), (0, XF.i)(FF, null, so, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "disableLighting" in FF,
              get: FF => FF.disableLighting,
              set: (FF, jF) => {
                FF.disableLighting = jF
              }
            },
            metadata: jF
          }, FK, jK), (0, XF.i)(FF, null, Zo, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceIrradianceInFragment" in FF,
              get: FF => FF.forceIrradianceInFragment,
              set: (FF, jF) => {
                FF.forceIrradianceInFragment = jF
              }
            },
            metadata: jF
          }, pK, HK), (0, XF.i)(FF, null, yo, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: FF => "maxSimultaneousLights" in FF,
              get: FF => FF.maxSimultaneousLights,
              set: (FF, jF) => {
                FF.maxSimultaneousLights = jF
              }
            },
            metadata: jF
          }, oK, vK), (0, XF.i)(FF, null, Jo, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapX" in FF,
              get: FF => FF.invertNormalMapX,
              set: (FF, jF) => {
                FF.invertNormalMapX = jF
              }
            },
            metadata: jF
          }, WK, tK), (0, XF.i)(FF, null, Ro, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: FF => "invertNormalMapY" in FF,
              get: FF => FF.invertNormalMapY,
              set: (FF, jF) => {
                FF.invertNormalMapY = jF
              }
            },
            metadata: jF
          }, KK, zK), (0, XF.i)(FF, null, Do, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: FF => "twoSidedLighting" in FF,
              get: FF => FF.twoSidedLighting,
              set: (FF, jF) => {
                FF.twoSidedLighting = jF
              }
            },
            metadata: jF
          }, CK, qK), (0, XF.i)(FF, null, ho, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: FF => "useAlphaFresnel" in FF,
              get: FF => FF.useAlphaFresnel,
              set: (FF, jF) => {
                FF.useAlphaFresnel = jF
              }
            },
            metadata: jF
          }, gK, iK), (0, XF.i)(FF, null, bo, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: FF => "useLinearAlphaFresnel" in FF,
              get: FF => FF.useLinearAlphaFresnel,
              set: (FF, jF) => {
                FF.useLinearAlphaFresnel = jF
              }
            },
            metadata: jF
          }, lK, sK), (0, XF.i)(FF, null, Oo, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: FF => "environmentBRDFTexture" in FF,
              get: FF => FF.environmentBRDFTexture,
              set: (FF, jF) => {
                FF.environmentBRDFTexture = jF
              }
            },
            metadata: jF
          }, ZK, yK), (0, XF.i)(FF, null, Yo, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: FF => "forceNormalForward" in FF,
              get: FF => FF.forceNormalForward,
              set: (FF, jF) => {
                FF.forceNormalForward = jF
              }
            },
            metadata: jF
          }, JK, RK), (0, XF.i)(FF, null, Xo, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: FF => "enableSpecularAntiAliasing" in FF,
              get: FF => FF.enableSpecularAntiAliasing,
              set: (FF, jF) => {
                FF.enableSpecularAntiAliasing = jF
              }
            },
            metadata: jF
          }, DK, hK), (0, XF.i)(FF, null, Qo, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useHorizonOcclusion" in FF,
              get: FF => FF.useHorizonOcclusion,
              set: (FF, jF) => {
                FF.useHorizonOcclusion = jF
              }
            },
            metadata: jF
          }, bK, OK), (0, XF.i)(FF, null, mo, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: FF => "useRadianceOcclusion" in FF,
              get: FF => FF.useRadianceOcclusion,
              set: (FF, jF) => {
                FF.useRadianceOcclusion = jF
              }
            },
            metadata: jF
          }, YK, XK), (0, XF.i)(FF, null, Io, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: FF => "unlit" in FF,
              get: FF => FF.unlit,
              set: (FF, jF) => {
                FF.unlit = jF
              }
            },
            metadata: jF
          }, QK, mK), (0, XF.i)(FF, null, Mo, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: FF => "applyDecalMapAfterDetailMap" in FF,
              get: FF => FF.applyDecalMapAfterDetailMap,
              set: (FF, jF) => {
                FF.applyDecalMapAfterDetailMap = jF
              }
            },
            metadata: jF
          }, IK, MK), (0, XF.i)(FF, null, To, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "debugMode" in FF,
              get: FF => FF.debugMode,
              set: (FF, jF) => {
                FF.debugMode = jF
              }
            },
            metadata: jF
          }, TK, LK), (0, XF.i)(FF, null, Lo, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: FF => "transparencyMode" in FF,
              get: FF => FF.transparencyMode
            },
            metadata: jF
          }, null, fo), jF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: jF
          })
        })(), FF.SSS_QUALITY_LOW = 0, FF.SSS_QUALITY_MEDIUM = 1, FF.SSS_QUALITY_HIGH = 2, FF._noiseTextures = {}, FF.ForceGLSL = !1, FF._ShaderLoader = new gj.d((() => [Promise.all([pF.e(651), pF.e(714)]).then((() => pF(66193))), Promise.all([pF.e(656), pF.e(652), pF.e(713), pF.e(718)]).then((() => pF(66202)))]), (() => [Promise.all([pF.e(670), pF.e(672), pF.e(717)]).then((() => pF(66231))), Promise.all([pF.e(670), pF.e(673), pF.e(716), pF.e(719)]).then((() => pF(66235)))])), FF
      })(),
      Nj = !1;
    Nj || (Nj = !0, (0, cF.g)(), (0, Aj.d)("BABYLON.OpenPBRMaterial", Pj));
    var Fp = pF(39429);
    class jp {
      constructor(FF) {
        this.name = fj.e.NAME_PROCEDURALTEXTURE, this.CZ = FF
      }
      register() {
        this.CZ._beforeClearStage.registerStep(fj.e.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.CZ.proceduralTexturesEnabled) {
          Yj.l.StartPerformanceCounter("Procedural textures", this.CZ.proceduralTextures.length > 0);
          for (let FF = 0; FF < this.CZ.proceduralTextures.length; FF++) {
            const jF = this.CZ.proceduralTextures[FF];
            jF._shouldRender() && jF.render()
          }
          Yj.l.EndPerformanceCounter("Procedural textures", this.CZ.proceduralTextures.length > 0)
        }
      }
    }
    var pp = pF(43106);
    let Hp = (() => {
      var FF;
      let jF, HF, oF, WF, tF, KF = MF.g,
        zF = [],
        CF = [],
        qF = [],
        gF = [],
        iF = [],
        lF = [],
        ZF = [],
        yF = [],
        JF = [];
      return FF = class extends KF {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(FF, jF, pF, HF) {
          let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, HF, !vF), this.isEnabled = ((0, XF.k)(this, zF), (0, XF.k)(this, CF, !0)), this.autoClear = ((0, XF.k)(this, qF), (0, XF.k)(this, gF, !0)), this.onGenerated = (0, XF.k)(this, iF), this.onGeneratedObservable = new Fp.d, this.onBeforeGenerationObservable = new Fp.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, XF.k)(this, lF, void 0), this._drawWrapper = (0, XF.k)(this, ZF), this._textures = {}, this._size = (0, XF.k)(this, yF, void 0), this._textureType = (0, XF.k)(this, JF), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === oF || oF instanceof MF.g ? (this._options = {}, this._fallbackTexture = oF) : (this._options = oF, this._fallbackTexture = oF.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let KF = (HF = this.TE() || sF.e.LastCreatedScene)._getComponent(fj.e.NAME_PROCEDURALTEXTURE);
          KF || (KF = new jp(HF), HF.PoF(KF)), this._options.skipSceneRegistration || HF.proceduralTextures.push(this), this._fullEngine = HF.Gl(), this.name = FF, this.isRenderTarget = !0, this._size = jF, this._textureType = tF, this._generateMipMaps = vF, this._drawWrapper = new pp.b(this._fullEngine), this.setFragment(pF);
          const RF = this._createRtWrapper(WF, jF, vF, tF);
          this._texture = RF.texture;
          const DF = [];
          DF.push(1, 1), DF.push(-1, 1), DF.push(-1, -1), DF.push(1, -1), this._vertexBuffers[nF.j.PositionKind] = new nF.j(this._fullEngine, DF, nF.j.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(FF, jF, pF, HF) {
          return FF ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(jF, {
            generateMipMaps: pF,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: HF,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(jF, {
            generateMipMaps: pF,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: HF,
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
            jF = [];
          jF.push(0), jF.push(1), jF.push(2), jF.push(0), jF.push(2), jF.push(3), this._indexBuffer = FF.createIndexBuffer(jF)
        }
        _rebuild() {
          const FF = this._vertexBuffers[nF.j.PositionKind];
          FF && FF._rebuild(), this._createIndexBuffer(), this.refreshRate === Xj.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Xj.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(FF) {
          if (this.isReady()) return void FF(this);
          const jF = this.getEffect();
          jF && jF.executeWhenCompiled((() => {
            FF(this)
          }))
        }
        isReady() {
          const FF = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const jF = this._getDefines();
          if (this._drawWrapper.effect && jF === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const HF = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== jF && (this._cachedDefines = jF, this._drawWrapper.effect = FF.createEffect(HF, [nF.j.PositionKind], this._uniforms, this._samplers, jF, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([pF.e(722).then((() => pF(66305))), this._options.extraInitializationsAsync()]) : await Promise.all([pF.e(723).then((() => pF(66310))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await pF.e(722).then((() => pF(66305))) : await pF.e(723).then((() => pF(66310)))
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
        resize(FF, jF) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const pF = this._texture.isCube;
          this._rtWrapper.dispose();
          const HF = this._createRtWrapper(pF, FF, jF, this._textureType);
          this._texture = HF.texture, this._size = FF, this._generateMipMaps = jF
        }
        _checkUniform(FF) {
          -1 === this._uniforms.indexOf(FF) && this._uniforms.push(FF)
        }
        setTexture(FF, jF) {
          return -1 === this._samplers.indexOf(FF) && this._samplers.push(FF), this._textures[FF] = jF, this
        }
        setFloat(FF, jF) {
          return this._checkUniform(FF), this._floats[FF] = jF, this
        }
        setInt(FF, jF) {
          return this._checkUniform(FF), this._ints[FF] = jF, this
        }
        setFloats(FF, jF) {
          return this._checkUniform(FF), this._floatsArrays[FF] = jF, this
        }
        setColor3(FF, jF) {
          return this._checkUniform(FF), this._colors3[FF] = jF, this
        }
        setColor4(FF, jF) {
          return this._checkUniform(FF), this._colors4[FF] = jF, this
        }
        setVector2(FF, jF) {
          return this._checkUniform(FF), this._vectors2[FF] = jF, this
        }
        setVector3(FF, jF) {
          return this._checkUniform(FF), this._vectors3[FF] = jF, this
        }
        setVector4(FF, jF) {
          return this._checkUniform(FF), this._vectors4[FF] = jF, this
        }
        setMatrix(FF, jF) {
          return this._checkUniform(FF), this._matrices[FF] = jF, this
        }
        render(FF) {
          const jF = this.TE();
          if (!jF) return;
          const pF = this._fullEngine;
          if (pF.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), pF.setState(!1), !this.nodeMaterialSource) {
            for (const FF in this._textures) this._drawWrapper.effect.setTexture(FF, this._textures[FF]);
            for (const FF in this._ints) this._drawWrapper.effect.setInt(FF, this._ints[FF]);
            for (const FF in this._floats) this._drawWrapper.effect.setFloat(FF, this._floats[FF]);
            for (const FF in this._floatsArrays) this._drawWrapper.effect.setArray(FF, this._floatsArrays[FF]);
            for (const FF in this._colors3) this._drawWrapper.effect.setColor3(FF, this._colors3[FF]);
            for (const FF in this._colors4) {
              const jF = this._colors4[FF];
              this._drawWrapper.effect.setFloat4(FF, jF.r, jF.g, jF.b, jF.a)
            }
            for (const FF in this._vectors2) this._drawWrapper.effect.setVector2(FF, this._vectors2[FF]);
            for (const FF in this._vectors3) this._drawWrapper.effect.setVector3(FF, this._vectors3[FF]);
            for (const FF in this._vectors4) this._drawWrapper.effect.setVector4(FF, this._vectors4[FF]);
            for (const FF in this._matrices) this._drawWrapper.effect.setMatrix(FF, this._matrices[FF])
          }
          if (!this._texture || !this._rtWrapper) return;
          pF._enableGPUDebugMarkers && pF._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const HF = pF.currentViewport;
          if (this.isCube)
            for (let oF = 0; oF < 6; oF++) pF.bindFramebuffer(this._rtWrapper, oF, void 0, void 0, !0), pF.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", oF), this.autoClear && pF.clear(jF.clearColor, !0, !1, !1), pF.drawElementsType(vF.d.TriangleFillMode, 0, 6), pF.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let FF = 1;
            this._rtWrapper.is3D ? FF = this._rtWrapper.depth : this._rtWrapper.is2DArray && (FF = this._rtWrapper.layers);
            for (let HF = 0; HF < FF; HF++) {
              if (pF.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, HF), pF.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== FF ? HF / (FF - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", HF);
                for (const FF in this._textures) this._drawWrapper.effect.setTexture(FF, this._textures[FF])
              }
              this.autoClear && pF.clear(jF.clearColor, !0, !1, !1), pF.drawElementsType(vF.d.TriangleFillMode, 0, 6), pF.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          HF && pF.setViewport(HF), this.isCube && pF.generateMipMapsForCubemap(this._texture, !0), pF._enableGPUDebugMarkers && pF._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const jF = this.getSize(),
            pF = new FF(this.name, jF.width, this._fragment, this.TE(), this._fallbackTexture, this._generateMipMaps);
          return pF.hasAlpha = this.hasAlpha, pF.level = this.level, pF.coordinatesMode = this.coordinatesMode, pF
        }
        dispose() {
          const FF = this.TE();
          if (!FF) return;
          const jF = FF.proceduralTextures.indexOf(this);
          jF >= 0 && FF.proceduralTextures.splice(jF, 1);
          const pF = this._vertexBuffers[nF.j.PositionKind];
          pF && (pF.dispose(), this._vertexBuffers[nF.j.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const pF = "function" === typeof Symbol && Symbol.metadata ? Object.create(KF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, QF.I)()], HF = [(0, QF.I)()], oF = [(0, QF.I)()], WF = [(0, QF.I)()], tF = [(0, QF.I)()], (0, XF.i)(FF, null, tF, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: FF => "refreshRate" in FF,
            get: FF => FF.refreshRate
          },
          metadata: pF
        }, null, zF), (0, XF.i)(null, null, jF, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "isEnabled" in FF,
            get: FF => FF.isEnabled,
            set: (FF, jF) => {
              FF.isEnabled = jF
            }
          },
          metadata: pF
        }, CF, qF), (0, XF.i)(null, null, HF, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: FF => "autoClear" in FF,
            get: FF => FF.autoClear,
            set: (FF, jF) => {
              FF.autoClear = jF
            }
          },
          metadata: pF
        }, gF, iF), (0, XF.i)(null, null, oF, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: FF => "_generateMipMaps" in FF,
            get: FF => FF._generateMipMaps,
            set: (FF, jF) => {
              FF._generateMipMaps = jF
            }
          },
          metadata: pF
        }, lF, ZF), (0, XF.i)(null, null, WF, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: FF => "_size" in FF,
            get: FF => FF._size,
            set: (FF, jF) => {
              FF._size = jF
            }
          },
          metadata: pF
        }, yF, JF), pF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pF
        })
      })(), FF
    })();

    function op(FF) {
      return "texture" in FF
    }

    function vp(FF) {
      return "value" in FF
    }
    async function Wp(FF, jF, HF) {
      const oF = [jF.red, jF.green, jF.blue, jF.alpha],
        vF = [],
        WF = [];
      for (let pF = 0; pF < 4; pF++) {
        const FF = oF[pF];
        if (FF)
          if (op(FF)) {
            if (FF.sourceChannel < 0 || FF.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let jF = vF.indexOf(FF.texture); - 1 === jF && (jF = vF.length, vF.push(FF.texture)), WF[pF] = jF
          } else {
            if (!vp(FF)) throw new Error("Invalid channel input configuration");
            if (FF.value < 0 || FF.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            WF[pF] = -1
          }
        else WF[pF] = -1
      }
      let tF = jF.outputSize;
      if (!tF && vF.length > 0) {
        let FF = 0;
        for (const jF of vF) {
          const pF = jF.getSize(),
            HF = Math.max(pF.width, pF.height);
          HF > FF && (FF = HF, tF = pF.width === pF.height ? FF : pF)
        }
      }
      tF = tF || 512;
      const KF = [],
        zF = new Set;
      for (let pF = 0; pF < 4; pF++) {
        const FF = oF[pF],
          jF = ["RED", "GREEN", "BLUE", "ALPHA"][pF];
        if (FF && op(FF)) {
          KF.push(`${jF}_FROM_TEXTURE`);
          const FF = WF[pF];
          zF.add(FF)
        }
      }
      zF.forEach((FF => {
        KF.push(`USE_TEXTURE${FF}`)
      }));
      const CF = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: HF.Gl().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            HF.Gl().isWebGPU ? await Promise.all([pF.e(720).then((() => pF(66295)))]) : await Promise.all([pF.e(721).then((() => pF(66297)))])
          },
          skipSceneRegistration: !0
        },
        qF = new Hp(FF, tF, "textureMerger", HF, CF);
      qF.refreshRate = -1, qF.defines = KF.length > 0 ? "#define " + KF.join("\n#define ") + "\n" : "";
      for (let pF = 0; pF < vF.length; pF++) gF = vF[pF], (iF = qF).uOffset = gF.uOffset, iF.vOffset = gF.vOffset, iF.uScale = gF.uScale, iF.vScale = gF.vScale, iF.uAng = gF.uAng, iF.vAng = gF.vAng, iF.wAng = gF.wAng, iF.uRotationCenter = gF.uRotationCenter, iF.vRotationCenter = gF.vRotationCenter, qF.setTexture(`inputTexture${pF}`, vF[pF]);
      var gF, iF;
      for (let pF = 0; pF < 4; pF++) {
        const FF = oF[pF],
          jF = ["red", "green", "blue", "alpha"][pF];
        if (FF && op(FF)) {
          const HF = WF[pF];
          qF.setInt(`${jF}TextureIndex`, HF), qF.setInt(`${jF}SourceChannel`, FF.sourceChannel)
        } else {
          let HF;
          HF = FF && vp(FF) ? FF.value : 3 === pF ? 1 : 0, qF.setFloat(`${jF}ConstantValue`, HF)
        }
      }
      return await new Promise(((FF, jF) => {
        qF.executeWhenReady((() => {
          try {
            qF.render(), FF(qF)
          } catch (pF) {
            jF(pF instanceof Error ? pF : new Error(String(pF)))
          }
        }))
      }))
    }

    function tp(FF, jF) {
      return {
        texture: FF,
        sourceChannel: jF
      }
    }

    function Kp(FF) {
      return {
        value: FF
      }
    }

    function zp(FF, jF, pF, HF) {
      return {
        red: FF,
        green: jF,
        blue: pF,
        alpha: HF
      }
    }
    var Cp = pF(42635),
      qp = pF(42737),
      gp = pF(39424),
      ip = pF(42800),
      lp = pF(42727);
    class sp {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class Zp extends Cp.c {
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
        return !!this._options?.enableMultiview || this.Ys > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new sp;
        super(null), void 0 === FF.deterministicLockstep && (FF.deterministicLockstep = !1), void 0 !== FF.timeStep && (this._timeStep = FF.timeStep), void 0 === FF.lockstepMaxSteps && (FF.lockstepMaxSteps = 4), this._options = FF, gp.d.SetMatrixPrecision(!!FF.useHighPrecisionMatrix), this._caps = {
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
        }, FF.renderingCanvas && (this._renderingCanvas = FF.renderingCanvas), mF.e.Log(`Babylon.js v${Cp.c.Version} - Null engine`);
        const jF = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (jF.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (jF.Blob = function() {})
      }
      createVertexBuffer(FF) {
        const jF = new qp.b;
        return jF.references = 1, jF
      }
      createIndexBuffer(FF) {
        const jF = new qp.b;
        return jF.references = 1, jF
      }
      clear(FF, jF, pF) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(FF, jF, pF) {
        this._cachedViewport = FF
      }
      createUniformBuffer(FF) {
        const jF = new qp.b;
        return jF.references = 1, jF.Nq = FF instanceof Array ? FF.length * Float32Array.BYTES_PER_ELEMENT : FF.byteLength, jF
      }
      createDynamicUniformBuffer(FF) {
        return this.createUniformBuffer(FF)
      }
      updateUniformBuffer(FF, jF, pF, HF) {}
      bindUniformBufferBase(FF, jF, pF) {}
      bindUniformBlock(FF, jF, pF) {}
      createShaderProgram(FF, jF, pF, HF, oF) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(FF, jF) {
        return []
      }
      getAttributes(FF, jF) {
        return []
      }
      bindSamplers(FF) {
        this._currentEffect = null
      }
      enableEffect(FF) {
        FF = null !== FF && (0, lp.c)(FF) ? FF.effect : FF, this._currentEffect = FF, FF && (FF.onBind && FF.onBind(FF), FF._onBindObservable && FF._onBindObservable.notifyObservers(FF))
      }
      setStateCullFaceType(FF, jF) {}
      setState(FF) {}
      setIntArray(FF, jF) {
        return !0
      }
      setIntArray2(FF, jF) {
        return !0
      }
      setIntArray3(FF, jF) {
        return !0
      }
      setIntArray4(FF, jF) {
        return !0
      }
      setFloatArray(FF, jF) {
        return !0
      }
      setFloatArray2(FF, jF) {
        return !0
      }
      setFloatArray3(FF, jF) {
        return !0
      }
      setFloatArray4(FF, jF) {
        return !0
      }
      setArray(FF, jF) {
        return !0
      }
      setArray2(FF, jF) {
        return !0
      }
      setArray3(FF, jF) {
        return !0
      }
      setArray4(FF, jF) {
        return !0
      }
      setMatrices(FF, jF) {
        return !0
      }
      setMatrix3x3(FF, jF) {
        return !0
      }
      setMatrix2x2(FF, jF) {
        return !0
      }
      setFloat(FF, jF) {
        return !0
      }
      setFloat2(FF, jF, pF) {
        return !0
      }
      setFloat3(FF, jF, pF, HF) {
        return !0
      }
      setBool(FF, jF) {
        return !0
      }
      setFloat4(FF, jF, pF, HF, oF) {
        return !0
      }
      setAlphaMode(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[pF] !== FF && (this.alphaState.setAlphaBlend(0 !== FF, 0), jF || this.setDepthWrite(0 === FF), this._alphaMode[pF] = FF)
      }
      bindBuffers(FF, jF, pF) {}
      wipeCaches(FF) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, FF && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(FF, jF, pF, HF) {}
      drawElementsType(FF, jF, pF, HF) {}
      drawArraysType(FF, jF, pF, HF) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(FF) {}
      createTexture(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          WF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          tF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const KF = new Qj.d(this, 1),
          zF = String(FF);
        return KF.url = zF, KF.generateMipMaps = !jF, KF.samplingMode = oF, KF.invertY = pF, KF.baseWidth = this._options.textureSize, KF.baseHeight = this._options.textureSize, KF.width = this._options.textureSize, KF.height = this._options.textureSize, tF && (KF.format = tF), WF && (KF._buffer = WF), KF.isReady = !0, vF && setTimeout((() => {
          vF(KF)
        })), this._internalTexturesCache.push(KF), KF
      }
      _createHardwareRenderTargetWrapper(FF, jF, pF) {
        const HF = new ip.e(FF, jF, pF, this);
        return this._renderTargetWrapperCache.push(HF), HF
      }
      createRenderTargetTexture(FF, jF) {
        const pF = this._createHardwareRenderTargetWrapper(!1, !1, FF),
          HF = {};
        void 0 !== jF && "object" === typeof jF ? (HF.generateMipMaps = jF.generateMipMaps, HF.generateDepthBuffer = void 0 === jF.generateDepthBuffer || jF.generateDepthBuffer, HF.generateStencilBuffer = HF.generateDepthBuffer && jF.generateStencilBuffer, HF.type = void 0 === jF.type ? 0 : jF.type, HF.samplingMode = void 0 === jF.samplingMode ? 3 : jF.samplingMode) : (HF.generateMipMaps = jF, HF.generateDepthBuffer = !0, HF.generateStencilBuffer = !1, HF.type = 0, HF.samplingMode = 3);
        const oF = new Qj.d(this, 5);
        pF.setTexture(oF);
        const vF = FF.width || FF,
          WF = FF.height || FF;
        return pF._generateDepthBuffer = HF.generateDepthBuffer, pF._generateStencilBuffer = !!HF.generateStencilBuffer, oF.baseWidth = vF, oF.baseHeight = WF, oF.width = vF, oF.height = WF, oF.isReady = !0, oF.samples = 1, oF.generateMipMaps = !!HF.generateMipMaps, oF.samplingMode = HF.samplingMode, oF.type = HF.type, this._internalTexturesCache.push(oF), pF
      }
      createMultiviewRenderTargetTexture(FF, jF) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const pF = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: FF,
            height: jF
          }),
          HF = new Qj.d(this, 5, !0);
        return HF.baseWidth = FF, HF.baseHeight = jF, HF.width = FF, HF.height = jF, HF.isMultiview = !0, HF.isReady = !0, HF.format = 5, HF.samples = 1, pF.setTextures(HF), pF
      }
      bindMultiviewFramebuffer(FF) {
        this.bindFramebuffer(FF, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(FF, jF) {
        const pF = this._createHardwareRenderTargetWrapper(!1, !0, FF),
          HF = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...jF
          };
        HF.generateStencilBuffer = HF.generateDepthBuffer && HF.generateStencilBuffer, (1 !== HF.type || this._caps.textureFloatLinearFiltering) && (2 !== HF.type || this._caps.textureHalfFloatLinearFiltering) || (HF.samplingMode = 1), pF._generateDepthBuffer = HF.generateDepthBuffer, pF._generateStencilBuffer = !!HF.generateStencilBuffer;
        const oF = new Qj.d(this, 5);
        return oF.baseWidth = FF, oF.baseHeight = FF, oF.width = FF, oF.height = FF, oF.isReady = !0, oF.isCube = !0, oF.samples = 1, oF.generateMipMaps = !!HF.generateMipMaps, oF.samplingMode = HF.samplingMode, oF.type = HF.type, this._internalTexturesCache.push(oF), pF
      }
      updateTextureSamplingMode(FF, jF) {
        jF.samplingMode = FF
      }
      createRawTexture(FF, jF, pF, HF, oF, vF, WF) {
        let tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          zF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const CF = new Qj.d(this, 3);
        return CF.baseWidth = jF, CF.baseHeight = pF, CF.width = jF, CF.height = pF, CF.format = HF, CF.generateMipMaps = oF, CF.samplingMode = WF, CF.invertY = vF, CF._compression = tF, CF.type = KF, CF._useSRGBBuffer = zF, this._doNotHandleContextLost || (CF._bufferView = FF), CF
      }
      updateRawTexture(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        FF && (FF._bufferView = jF, FF.format = pF, FF.invertY = HF, FF._compression = oF, FF.type = vF, FF._useSRGBBuffer = WF)
      }
      bindFramebuffer(FF, jF, pF, HF, oF) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = FF, this._currentFramebuffer = null, this._cachedViewport && !oF && this.setViewport(this._cachedViewport, pF, HF)
      }
      unBindFramebuffer(FF) {
        let jF = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, jF && jF(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(FF) {
        const jF = new qp.b;
        return jF.references = 1, jF.Nq = 1, jF
      }
      updateDynamicTexture(FF, jF, pF) {}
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
      updateDynamicIndexBuffer(FF, jF) {}
      updateDynamicVertexBuffer(FF, jF, pF, HF) {}
      _bindTextureDirectly(FF, jF) {
        return this._boundTexturesCache[this._activeChannel] !== jF && (this._boundTexturesCache[this._activeChannel] = jF, !0)
      }
      _bindTexture(FF, jF) {
        FF < 0 || this._bindTextureDirectly(0, jF)
      }
      _deleteBuffer(FF) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(FF) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(FF, jF, pF, HF, oF) {}
      _uploadDataToTextureDirectly(FF, jF) {}
      _uploadArrayBufferViewToTexture(FF, jF) {}
      _uploadImageToTexture(FF, jF) {}
    }
    pF(42845), pF(42887), pF(42843);
    async function yp(FF) {
      const jF = FF.getInternalTexture();
      if (!jF || 1 !== jF.source) return null;
      if (jF.invertY) {
        const jF = FF.TE()?.Gl();
        if (!(jF instanceof Zp)) return null
      }
      const pF = jF._buffer;
      let HF, vF = FF.mimeType;
      try {
        pF ? ArrayBuffer.isView(pF) ? HF = pF.buffer.slice(pF.byteOffset, pF.byteOffset + pF.byteLength) : pF instanceof ArrayBuffer ? HF = pF : pF instanceof Blob ? (HF = await pF.arrayBuffer(), vF = pF.type || vF) : "string" === typeof pF ? (HF = await oF.Tools.LoadFileAsync(pF), vF = (0, KF.b)(pF) || vF) : "undefined" !== typeof HTMLImageElement && pF instanceof HTMLImageElement && (HF = await oF.Tools.LoadFileAsync(pF.src), vF = (0, KF.b)(pF.src) || vF) : (HF = await oF.Tools.LoadFileAsync(jF.url), vF = (0, KF.b)(jF.url) || vF)
      } catch {
        return null
      }
      if (HF && !vF && jF.url) {
        const FF = jF.url.match(/^data:([^;,]+)/);
        vF = FF ? FF[1] : (0, KF.b)(jF.url)
      }
      return HF && vF ? {
        data: HF,
        mimeType: vF
      } : null
    }
    const Jp = 1e-6,
      Rp = new ZF.Color3(.04, .04, .04),
      Dp = 1024,
      hp = ZF.Color3.White(),
      bp = ZF.Color3.BlackReadOnly;

    function Op(FF) {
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

    function Yp(FF, jF, pF) {
      if (jF < Rp.r) return 0;
      const HF = Rp.r,
        oF = FF * pF / (1 - Rp.r) + jF - 2 * Rp.r,
        vF = oF * oF - 4 * HF * (Rp.r - jF);
      return RF.Clamp((-oF + Math.sqrt(vF)) / (2 * HF), 0, 1)
    }

    function Xp(FF) {
      const jF = FF.diffuseColor.toLinearSpace(FF.TE().Gl().useExactSrgbConversions).scale(.5),
        pF = FF.alpha,
        HF = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new dF.o(0, 1),
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new dF.o(0, .1),
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new dF.o(0, .1),
            oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dF.o(1300, .1);
          return function(FF, jF, pF, HF, oF) {
            return (1 - FF) * (1 - FF) * (1 - FF) * jF + 3 * (1 - FF) * (1 - FF) * FF * pF + 3 * (1 - FF) * FF * FF * HF + FF * FF * FF * oF
          }(Math.pow(FF / oF.x, .333333), jF.y, pF.y, HF.y, oF.y)
        }(RF.Clamp(FF.specularPower, 0, Dp));
      return {
        baseColorFactor: [jF.r, jF.g, jF.b, pF],
        metallicFactor: 0,
        roughnessFactor: HF
      }
    }

    function Qp(FF, jF) {
      jF.needAlphaBlending() ? FF.alphaMode = "BLEND" : jF.needAlphaTesting() && (FF.alphaMode = "MASK", FF.alphaCutoff = jF.alphaCutOff)
    }

    function mp(FF, jF, pF) {
      const HF = new Uint8Array(FF * jF * 4);
      for (let oF = 0; oF < HF.length; oF += 4) HF[oF] = HF[oF + 1] = HF[oF + 2] = HF[oF + 3] = 255;
      return bF.b.CreateRGBATexture(HF, FF, jF, pF)
    }

    function Ip(FF) {
      if (FF instanceof Uint8Array) {
        const jF = FF.length,
          pF = new Float32Array(FF.length);
        for (let HF = 0; HF < jF; ++HF) pF[HF] = FF[HF] / 255;
        return pF
      }
      if (FF instanceof Float32Array) return FF;
      throw new Error("Unsupported pixel format!")
    }
    class Mp {
      constructor(FF) {
        this._exporter = FF, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(FF) {
        return FF ? this._textureMap.get(FF.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(FF, jF) {
        const pF = Xp(FF),
          HF = {
            name: FF.name
          };
        if (null == FF.backFaceCulling || FF.backFaceCulling || (FF.twoSidedLighting || oF.Tools.Warn(FF.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), HF.doubleSided = !0), jF) {
          const jF = [],
            oF = FF.diffuseTexture;
          oF && jF.push(this.exportTextureAsync(oF).then((FF => {
            FF && (pF.baseColorTexture = FF)
          })));
          const vF = FF.bumpTexture;
          vF && jF.push(this.exportTextureAsync(vF).then((FF => {
            FF && (HF.normalTexture = FF, 1 !== vF.level && (HF.normalTexture.scale = vF.level))
          })));
          const WF = FF.emissiveTexture;
          WF && (HF.emissiveFactor = [1, 1, 1], jF.push(this.exportTextureAsync(WF).then((FF => {
            FF && (HF.emissiveTexture = FF)
          }))));
          const tF = FF.ambientTexture;
          tF && jF.push(this.exportTextureAsync(tF).then((FF => {
            if (FF) {
              const jF = {
                index: FF.index
              };
              HF.occlusionTexture = jF
            }
          }))), jF.length > 0 && (this._exporter._materialNeedsUVsSet.add(FF), await Promise.all(jF))
        }(FF.alpha < 1 || FF.opacityTexture) && (FF.alphaMode === OF.c.ALPHA_COMBINE ? HF.alphaMode = "BLEND" : oF.Tools.Warn(FF.name + ": glTF 2.0 does not support alpha mode: " + FF.alphaMode.toString())), FF.emissiveColor && !FF.emissiveColor.equalsWithEpsilon(bp, Jp) && (HF.emissiveFactor = FF.emissiveColor.RvF()), HF.pbrMetallicRoughness = pF, Qp(HF, FF), await this._finishMaterialAsync(HF, FF);
        const vF = this._exporter._materials;
        return vF.push(HF), vF.length - 1
      }
      async _finishMaterialAsync(FF, jF) {
        const pF = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", FF, jF),
          HF = [];
        for (const oF of pF) HF.push(this.exportTextureAsync(oF));
        await Promise.all(HF), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", FF, jF)
      }
      _resizeTexturesToSameDimensions(FF, jF, pF) {
        const HF = FF ? FF.getSize() : {
            width: 0,
            height: 0
          },
          oF = jF ? jF.getSize() : {
            width: 0,
            height: 0
          };
        let vF, WF;
        return HF.width < oF.width ? (vF = FF && FF instanceof hF.c ? DF.h.CreateResizedCopy(FF, oF.width, oF.height, !0) : mp(oF.width, oF.height, pF), WF = jF) : HF.width > oF.width ? (WF = jF && jF instanceof hF.c ? DF.h.CreateResizedCopy(jF, HF.width, HF.height, !0) : mp(HF.width, HF.height, pF), vF = FF) : (vF = FF, WF = jF), {
          texture1: vF,
          texture2: WF
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(FF, jF, pF) {
        const HF = new Array;
        if (!FF && !jF) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const oF = FF ? FF.TE() : jF ? jF.TE() : null;
        if (oF) {
          const vF = this._resizeTexturesToSameDimensions(FF, jF, oF),
            WF = vF.texture1?.getSize();
          let tF, KF;
          const zF = WF.width,
            CF = WF.height,
            qF = await vF.texture1.readPixels(),
            gF = await vF.texture2.readPixels();
          if (!qF) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (tF = Ip(qF), !gF) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          KF = Ip(gF);
          const iF = KF.byteLength,
            lF = new Uint8Array(iF),
            sF = new Uint8Array(iF),
            yF = 4,
            JF = new ZF.Color3(0, 0, 0);
          let RF = 0,
            DF = 0;
          for (let FF = 0; FF < CF; ++FF)
            for (let jF = 0; jF < zF; ++jF) {
              const HF = (zF * FF + jF) * yF,
                WF = {
                  diffuseColor: new ZF.Color3(tF[HF], tF[HF + 1], tF[HF + 2]).toLinearSpace(oF.Gl().useExactSrgbConversions).multiply(pF.diffuseColor),
                  specularColor: new ZF.Color3(KF[HF], KF[HF + 1], KF[HF + 2]).toLinearSpace(oF.Gl().useExactSrgbConversions).multiply(pF.specularColor),
                  glossiness: KF[HF + 3] * pF.glossiness
                },
                CF = this._convertSpecularGlossinessToMetallicRoughness(WF);
              JF.r = Math.max(JF.r, CF.baseColor.r), JF.g = Math.max(JF.g, CF.baseColor.g), JF.b = Math.max(JF.b, CF.baseColor.b), RF = Math.max(RF, CF.metallic), DF = Math.max(DF, CF.roughness), sF[HF] = 255 * CF.baseColor.r, sF[HF + 1] = 255 * CF.baseColor.g, sF[HF + 2] = 255 * CF.baseColor.b, sF[HF + 3] = vF.texture1.hasAlpha ? 255 * tF[HF + 3] : 255, lF[HF] = 0, lF[HF + 1] = 255 * CF.roughness, lF[HF + 2] = 255 * CF.metallic, lF[HF + 3] = 255
            }
          const hF = {
            baseColor: JF,
            metallic: RF,
            roughness: DF
          };
          let bF = !1,
            OF = !1;
          for (let FF = 0; FF < CF; ++FF)
            for (let jF = 0; jF < zF; ++jF) {
              const pF = (zF * FF + jF) * yF;
              sF[pF] /= hF.baseColor.r > Jp ? hF.baseColor.r : 1, sF[pF + 1] /= hF.baseColor.g > Jp ? hF.baseColor.g : 1, sF[pF + 2] /= hF.baseColor.b > Jp ? hF.baseColor.b : 1;
              const HF = ZF.Color3.FromInts(sF[pF], sF[pF + 1], sF[pF + 2]).toGammaSpace(oF.Gl().useExactSrgbConversions);
              sF[pF] = 255 * HF.r, sF[pF + 1] = 255 * HF.g, sF[pF + 2] = 255 * HF.b, HF.equalsWithEpsilon(hp, Jp) || (OF = !0), lF[pF + 1] /= hF.roughness > Jp ? hF.roughness : 1, lF[pF + 2] /= hF.metallic > Jp ? hF.metallic : 1;
              ZF.Color3.FromInts(255, lF[pF + 1], lF[pF + 2]).equalsWithEpsilon(hp, Jp) || (bF = !0)
            }
          return bF && HF.push((0, YF.EncodeImageAsync)(lF, zF, CF).then((FF => {
            hF.metallicRoughnessTextureData = FF
          }))), OF && HF.push((0, YF.EncodeImageAsync)(sF, zF, CF).then((FF => {
            hF.baseColorTextureData = FF
          }))), await Promise.all(HF).then((() => hF))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(FF) {
        const jF = this._getPerceivedBrightness(FF.diffuseColor),
          pF = this._getPerceivedBrightness(FF.specularColor),
          HF = 1 - this._getMaxComponent(FF.specularColor),
          oF = Yp(jF, pF, HF),
          vF = FF.diffuseColor.scale(HF / (1 - Rp.r) / Math.max(1 - oF, Jp)),
          WF = FF.specularColor.subtract(Rp.scale(1 - oF)).scale(1 / Math.max(oF, Jp));
        let tF = ZF.Color3.Lerp(vF, WF, oF * oF);
        tF = tF.clampToRef(0, 1, tF);
        return {
          baseColor: tF,
          metallic: oF,
          roughness: 1 - FF.glossiness
        }
      }
      _getPerceivedBrightness(FF) {
        return Math.sqrt(.299 * FF.r * FF.r + .587 * FF.g * FF.g + .114 * FF.b * FF.b)
      }
      _getMaxComponent(FF) {
        return Math.max(FF.r, Math.max(FF.g, FF.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        const zF = [],
          CF = {
            baseColor: FF,
            metallic: jF,
            roughness: pF
          };
        if (KF)
          if (WF instanceof Pj) {
            if (WF.geometryOpacityTexture) {
              const FF = HF && HF.getInternalTexture() ? HF.getInternalTexture().uniqueId : 0,
                jF = WF.geometryOpacityTexture && WF.geometryOpacityTexture.getInternalTexture() ? WF.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                pF = Number(`${FF}${jF}`),
                oF = this._textureMap.get(pF);
              oF ? tF.baseColorTexture = oF : zF.push(Wp("baseColorOpacityTexture", zp(HF ? tp(HF, 0) : Kp(1), HF ? tp(HF, 1) : Kp(1), HF ? tp(HF, 2) : Kp(1), tp(WF.geometryOpacityTexture, 0)), WF.TE()).then((async FF => {
                const jF = await this.exportTextureAsync(FF, pF);
                jF && (tF.baseColorTexture = jF)
              })))
            } else HF && zF.push(this.exportTextureAsync(HF).then((FF => {
              FF && (tF.baseColorTexture = FF)
            })));
            if (WF._useMetallicFromMetallicTextureBlue && oF) zF.push(this.exportTextureAsync(oF).then((FF => {
              FF && (tF.metallicRoughnessTexture = FF)
            })));
            else if (vF || oF) {
              const FF = oF && oF.getInternalTexture() ? oF.getInternalTexture().uniqueId : 0,
                jF = vF && vF.getInternalTexture() ? vF.getInternalTexture().uniqueId : 0,
                pF = Number(`${FF}${jF}`),
                HF = this._textureMap.get(pF);
              HF ? tF.metallicRoughnessTexture = HF : zF.push(Wp("MetalRoughTexture", zp(WF.ambientOcclusionTexture ? tp(WF.ambientOcclusionTexture, 0) : Kp(1), vF ? tp(vF, 0) : Kp(1), oF ? tp(oF, 0) : Kp(1)), WF.TE()).then((async FF => {
                const jF = await this.exportTextureAsync(FF, pF);
                jF && (tF.metallicRoughnessTexture = jF)
              })))
            }
          } else HF && zF.push(this.exportTextureAsync(HF).then((FF => {
            FF && (tF.baseColorTexture = FF)
          }))), oF && zF.push(this.exportTextureAsync(oF).then((FF => {
            FF && (tF.metallicRoughnessTexture = FF)
          })));
        return zF.length > 0 && (this._exporter._materialNeedsUVsSet.add(WF), await Promise.all(zF)), CF
      }
      _getTextureSampler(FF) {
        const jF = {};
        if (!FF || !(FF instanceof hF.c)) return jF;
        const pF = this._getGLTFTextureWrapMode(FF.wrapU);
        10497 !== pF && (jF.wrapS = pF);
        const HF = this._getGLTFTextureWrapMode(FF.wrapV);
        switch (10497 !== HF && (jF.wrapT = HF), FF.samplingMode) {
          case hF.c.LINEAR_LINEAR:
            jF.magFilter = 9729, jF.minFilter = 9729;
            break;
          case hF.c.LINEAR_NEAREST:
            jF.magFilter = 9729, jF.minFilter = 9728;
            break;
          case hF.c.NEAREST_LINEAR:
            jF.magFilter = 9728, jF.minFilter = 9729;
            break;
          case hF.c.NEAREST_LINEAR_MIPLINEAR:
            jF.magFilter = 9728, jF.minFilter = 9987;
            break;
          case hF.c.NEAREST_NEAREST:
            jF.magFilter = 9728, jF.minFilter = 9728;
            break;
          case hF.c.NEAREST_LINEAR_MIPNEAREST:
            jF.magFilter = 9728, jF.minFilter = 9985;
            break;
          case hF.c.LINEAR_NEAREST_MIPNEAREST:
            jF.magFilter = 9729, jF.minFilter = 9984;
            break;
          case hF.c.LINEAR_NEAREST_MIPLINEAR:
            jF.magFilter = 9729, jF.minFilter = 9986;
            break;
          case hF.c.NEAREST_NEAREST_MIPLINEAR:
            jF.magFilter = 9728, jF.minFilter = 9986;
            break;
          case hF.c.LINEAR_LINEAR_MIPLINEAR:
            jF.magFilter = 9729, jF.minFilter = 9987;
            break;
          case hF.c.LINEAR_LINEAR_MIPNEAREST:
            jF.magFilter = 9729, jF.minFilter = 9985;
            break;
          case hF.c.NEAREST_NEAREST_MIPNEAREST:
            jF.magFilter = 9728, jF.minFilter = 9984
        }
        return jF
      }
      _getGLTFTextureWrapMode(FF) {
        switch (FF) {
          case hF.c.WRAP_ADDRESSMODE:
            return 10497;
          case hF.c.CLAMP_ADDRESSMODE:
            return 33071;
          case hF.c.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return oF.Tools.Error(`Unsupported Texture Wrap Mode ${FF}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(FF, jF, pF) {
        const HF = {
            diffuseColor: FF._albedoColor,
            specularColor: FF._reflectivityColor,
            glossiness: FF._microSurface
          },
          oF = FF._albedoTexture,
          vF = FF._reflectivityTexture,
          WF = FF._useMicroSurfaceFromReflectivityMapAlpha;
        if (vF && !WF) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((oF || vF) && pF) {
          this._exporter._materialNeedsUVsSet.add(FF);
          const pF = this._exportTextureSampler(oF || vF),
            WF = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(oF, vF, HF),
            tF = this._exporter._textures;
          if (WF.baseColorTextureData) {
            const FF = await this._exportImageAsync(`baseColor${tF.length}`, WF.baseColorTextureData);
            jF.baseColorTexture = this._exportTextureInfo(FF, pF, oF?.coordinatesIndex)
          }
          if (WF.metallicRoughnessTextureData) {
            const FF = await this._exportImageAsync(`metallicRoughness${tF.length}`, WF.metallicRoughnessTextureData);
            jF.metallicRoughnessTexture = this._exportTextureInfo(FF, pF, vF?.coordinatesIndex)
          }
          return WF
        }
        return this._convertSpecularGlossinessToMetallicRoughness(HF)
      }
      async exportPBRMaterialAsync(FF, jF) {
        const pF = {},
          HF = {
            name: FF.name
          },
          oF = FF.isMetallicWorkflow();
        if (oF) {
          const jF = FF._albedoColor,
            HF = FF.alpha;
          jF && (pF.baseColorFactor = [jF.r, jF.g, jF.b, HF])
        }
        const vF = oF ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(FF._albedoColor, FF._metallic, FF._roughness, FF._albedoTexture, FF._metallicTexture, FF._metallicTexture, FF, pF, jF) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(FF, pF, jF);
        await this._setMetallicRoughnessPbrMaterialAsync(vF, FF, HF, pF, jF), await this._finishMaterialAsync(HF, FF);
        const WF = this._exporter._materials;
        return WF.push(HF), WF.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(FF, jF, pF, HF, vF) {
        if (Qp(pF, jF), FF.baseColor.equalsWithEpsilon(hp, Jp) && RF.WithinEpsilon(jF.alpha, 1, Jp) || (HF.baseColorFactor = [FF.baseColor.r, FF.baseColor.g, FF.baseColor.b, jF.alpha]), null != FF.metallic && 1 !== FF.metallic && (HF.metallicFactor = FF.metallic), null != FF.roughness && 1 !== FF.roughness && (HF.roughnessFactor = FF.roughness), null == jF.backFaceCulling || jF.backFaceCulling || (jF._twoSidedLighting || oF.Tools.Warn(jF.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), pF.doubleSided = !0), vF) {
          const FF = [],
            oF = jF instanceof bj ? jF._bumpTexture : jF.geometryNormalTexture;
          oF && FF.push(this.exportTextureAsync(oF).then((FF => {
            FF && (pF.normalTexture = FF, 1 !== oF.level && (pF.normalTexture.scale = oF.level))
          })));
          const vF = jF instanceof bj ? jF._ambientTexture : jF.ambientOcclusionTexture;
          vF && FF.push(new Promise((async FF => {
            if (jF instanceof Pj && HF.metallicRoughnessTexture) {
              const jF = this._exportTextureSampler(vF),
                pF = this._exporter._textures[HF.metallicRoughnessTexture.index].source,
                oF = this._exportTextureInfo(pF, jF, vF.coordinatesIndex);
              return this._textureMap.set(vF.uniqueId, oF), this._exporter._extensionsPostExportTextures("exporter", oF, vF), FF(oF)
            }
            return FF(await this.exportTextureAsync(vF))
          })).then((async FF => {
            if (FF) {
              const HF = {
                index: FF.index,
                texCoord: FF.texCoord,
                extensions: FF.extensions
              };
              pF.occlusionTexture = HF, HF.strength = jF instanceof bj ? jF._ambientTextureStrength : jF.ambientOcclusionTexture.level
            }
          })));
          const WF = jF instanceof bj ? jF._emissiveTexture : jF.emissionColorTexture;
          WF && FF.push(this.exportTextureAsync(WF).then((FF => {
            FF && (pF.emissiveTexture = FF)
          }))), FF.length > 0 && (this._exporter._materialNeedsUVsSet.add(jF), await Promise.all(FF))
        }
        const WF = jF instanceof bj ? jF._emissiveColor : jF.emissionColor;
        WF.equalsWithEpsilon(bp, Jp) || (pF.emissiveFactor = WF.RvF()), pF.pbrMetallicRoughness = HF
      }
      async exportOpenPBRMaterialAsync(FF, jF) {
        const pF = {},
          HF = {
            name: FF.name
          },
          oF = FF.baseColor,
          vF = FF.geometryOpacity;
        oF && (pF.baseColorFactor = [oF.r, oF.g, oF.b, vF]);
        const WF = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(FF.baseColor, FF.baseMetalness, FF.specularRoughness, FF.baseColorTexture, FF.baseMetalnessTexture, FF.specularRoughnessTexture, FF, pF, jF);
        await this._setMetallicRoughnessPbrMaterialAsync(WF, FF, HF, pF, jF), await this._finishMaterialAsync(HF, FF);
        const tF = this._exporter._materials;
        return tF.push(HF), tF.length - 1
      }
      async exportTextureAsync(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = this._textureMap.get(jF ?? FF.uniqueId);
        if (pF) return pF;
        const HF = this._exportTextureSampler(FF),
          oF = await this._exportTextureImageAsync(FF);
        return pF = this._exportTextureInfo(oF, HF, FF.coordinatesIndex), this._textureMap.set(jF ?? FF.uniqueId, pF), this._exporter._extensionsPostExportTextures("exporter", pF, FF), pF
      }
      async _exportTextureImageAsync(FF) {
        const jF = FF.mimeType ?? "none",
          pF = this._internalTextureToImage,
          HF = FF.getInternalTexture().uniqueId;
        pF[HF] = pF[HF] || {};
        let vF = pF[HF][jF];
        return void 0 === vF && (vF = (async () => {
          const pF = await yp(FF);
          if (pF && Op(pF.mimeType) && ("none" === jF || pF.mimeType === jF)) return await this._exportImageAsync(FF.name, new Blob([pF.data], {
            type: pF.mimeType
          }));
          let HF = "image/png";
          "none" !== jF && (Op(jF) ? HF = jF : (HF = "image/png", oF.Tools.Warn(`Unsupported media type: ${jF}. Exporting texture as PNG.`)));
          const vF = FF.getSize(),
            WF = await (0, DF.e)(FF),
            tF = await (0, YF.EncodeImageAsync)(WF, vF.width, vF.height, HF);
          return await this._exportImageAsync(FF.name, tF)
        })(), pF[HF][jF] = vF), await vF
      }
      async _exportImageAsync(FF, jF) {
        const pF = this._exporter._images;
        let HF;
        if (this._exporter._shouldUseGlb) {
          HF = {
            name: FF,
            mimeType: jF.type,
            bufferView: void 0
          };
          const pF = await jF.arrayBuffer(),
            oF = this._exporter._bufferManager.createBufferView(new Uint8Array(pF));
          this._exporter._bufferManager.setBufferView(HF, oF)
        } else {
          const vF = FF.replace(/\.\/|\/|\.\\|\\/g, "_"),
            WF = function(FF) {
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
            }(jF.type);
          let tF = vF + WF;
          pF.some((FF => FF.uri === tF)) && (tF = `${vF}_${oF.Tools.RandomId()}${WF}`), HF = {
            name: FF,
            uri: tF
          }, this._exporter._imageData[tF] = jF
        }
        return pF.push(HF), pF.length - 1
      }
      _exportTextureInfo(FF, jF, pF) {
        const HF = this._exporter._textures;
        let oF = HF.findIndex((pF => pF.sampler == jF && pF.source === FF)); - 1 === oF && (oF = HF.length, HF.push({
          source: FF,
          sampler: jF
        }));
        const vF = {
          index: oF
        };
        return pF && (vF.texCoord = pF), vF
      }
      _exportTextureSampler(FF) {
        const jF = this._getTextureSampler(FF),
          pF = this._exporter._samplers,
          HF = pF.findIndex((FF => FF.minFilter === jF.minFilter && FF.magFilter === jF.magFilter && FF.wrapS === jF.wrapS && FF.wrapT === jF.wrapT));
        return -1 !== HF ? HF : (pF.push(jF), pF.length - 1)
      }
    }
    var Tp = pF(42878),
      Lp = pF(43010);
    (0, Lp.d)();
    var xp = pF(39416);
    const fp = HF.Matrix.Compose(new HF.wl(-1, 1, 1), HF.Quaternion.Identity(), HF.wl.Zero());

    function ap(FF, jF) {
      if (!(FF instanceof qF.b)) return !1;
      if (jF) {
        if (!FF.getWorldMatrix().equalsWithEpsilon(HF.Matrix.IdentityReadOnly, xp.b)) return !1
      } else {
        if (!FF.getWorldMatrix().multiplyToRef(fp, HF.TmpVectors.Matrix[0]).equalsWithEpsilon(HF.Matrix.IdentityReadOnly, xp.b)) return !1
      }
      return !(FF instanceof gF.d && FF.geometry)
    }
    const Vp = HF.wl.ZeroReadOnly,
      Ep = HF.Quaternion.Identity(),
      dp = HF.wl.OneReadOnly,
      np = new HF.wl(-1, 1, 1);

    function Bp(FF, jF) {
      const {
        byteOffset: pF,
        byteStride: HF,
        type: oF,
        normalized: vF
      } = FF, WF = FF.getSize(), tF = jF.reduce(((FF, jF) => jF.getTotalVertices() > FF ? jF.getTotalVertices() : FF), -Number.MAX_VALUE);
      return {
        byteOffset: pF,
        byteStride: HF,
        componentCount: WF,
        type: oF,
        count: tF * WF,
        normalized: vF,
        totalVertices: tF,
        kind: FF.getKind()
      }
    }

    function Ap(FF) {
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

    function Up(FF) {
      switch (FF) {
        case CF.f.PositionKind:
        case CF.f.NormalKind:
        case CF.f.TangentKind:
        case CF.f.ColorKind:
        case CF.f.MatricesIndicesKind:
        case CF.f.MatricesIndicesExtraKind:
        case CF.f.MatricesWeightsKind:
        case CF.f.MatricesWeightsExtraKind:
        case CF.f.UVKind:
        case CF.f.UV2Kind:
        case CF.f.UV3Kind:
        case CF.f.UV4Kind:
        case CF.f.UV5Kind:
        case CF.f.UV6Kind:
          return !0
      }
      return !1
    }

    function ep(FF) {
      const jF = Math.sqrt(FF.x * FF.x + FF.y * FF.y + FF.z * FF.z);
      jF > 0 && (FF.x /= jF, FF.y /= jF, FF.z /= jF)
    }

    function Gp(FF) {
      return FF.x *= -1, FF
    }

    function Sp(FF) {
      if (FF.x * FF.x + FF.y * FF.y > .5) {
        const jF = Math.abs(FF.x),
          pF = Math.abs(FF.y);
        if (jF > pF) {
          const pF = Math.sign(FF.x);
          FF.x = jF, FF.y *= -pF, FF.z *= -pF, FF.w *= pF
        } else {
          const jF = Math.sign(FF.y);
          FF.x *= -jF, FF.y = pF, FF.z *= jF, FF.w *= -jF
        }
      } else {
        const jF = Math.abs(FF.z),
          pF = Math.abs(FF.w);
        if (jF > pF) {
          const pF = Math.sign(FF.z);
          FF.x *= -pF, FF.y *= pF, FF.z = jF, FF.w *= -pF
        } else {
          const jF = Math.sign(FF.w);
          FF.x *= jF, FF.y *= -jF, FF.z *= -jF, FF.w = pF
        }
      }
      return FF
    }

    function wp(FF) {
      FF.FpF(-FF.z, FF.w, FF.x, -FF.y)
    }

    function cp(FF, jF) {
      const pF = HF.wl.FromArrayToRef(jF.translation || [0, 0, 0], 0, HF.TmpVectors.wl[0]),
        oF = HF.Quaternion.FromArrayToRef(jF.rotation || [0, 0, 0, 1], 0, HF.TmpVectors.Quaternion[0]),
        vF = HF.Matrix.ComposeToRef(dp, oF, pF, HF.TmpVectors.Matrix[0]),
        WF = HF.wl.FromArrayToRef(FF.translation || [0, 0, 0], 0, HF.TmpVectors.wl[2]),
        tF = HF.Quaternion.FromArrayToRef(FF.rotation || [0, 0, 0, 1], 0, HF.TmpVectors.Quaternion[1]),
        KF = HF.Matrix.ComposeToRef(dp, tF, WF, HF.TmpVectors.Matrix[1]);
      vF.multiplyToRef(KF, KF), KF.decompose(void 0, oF, pF), pF.equalsWithEpsilon(Vp, xp.b) ? delete jF.translation : jF.translation = pF.RvF(), oF.equalsWithEpsilon(Ep, xp.b) ? delete jF.rotation : jF.rotation = oF.RvF(), jF.scale && delete jF.scale
    }

    function rp(FF, jF) {
      if (!(jF instanceof qF.b)) return !1;
      if (!(1 === jF.getChildren().length && 0 === FF.getChildren().length && FF.parent === jF)) return !1;
      const pF = FF.TE(),
        HF = FF instanceof Lp.h && !pF.useRightHandedSystem ? np : dp;
      return !!jF.Xq.equalsWithEpsilon(HF, xp.b) || (mF.e.Warn(`Cannot collapse node ${FF.name} into parent node ${jF.name} with modified scaling.`), !1)
    }

    function kp(FF) {
      if (FF instanceof Array) {
        const jF = new Float32Array(FF);
        return new Uint8Array(jF.buffer, jF.byteOffset, jF.byteLength)
      }
      return ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF)
    }

    function Pp(FF, jF) {
      for (const [pF, HF] of Object.entries(FF)) {
        const oF = jF[pF];
        (Array.isArray(HF) && Array.isArray(oF) && Np(HF, oF) || HF === oF) && delete FF[pF]
      }
      return FF
    }

    function Np(FF, jF) {
      return FF.length === jF.length && FF.every(((FF, pF) => FF === jF[pF]))
    }
    const FH = new Map([
      [Int8Array, (FF, jF, pF) => FF.setInt8(jF, pF)],
      [Uint8Array, (FF, jF, pF) => FF.setUint8(jF, pF)],
      [Uint8ClampedArray, (FF, jF, pF) => FF.setUint8(jF, pF)],
      [Int16Array, (FF, jF, pF) => FF.setInt16(jF, pF, !0)],
      [Uint16Array, (FF, jF, pF) => FF.setUint16(jF, pF, !0)],
      [Int32Array, (FF, jF, pF) => FF.setInt32(jF, pF, !0)],
      [Uint32Array, (FF, jF, pF) => FF.setUint32(jF, pF, !0)],
      [Float32Array, (FF, jF, pF) => FF.setFloat32(jF, pF, !0)],
      [Float64Array, (FF, jF, pF) => FF.setFloat64(jF, pF, !0)]
    ]);
    class jH {
      writeTypedArray(FF) {
        this._checkGrowBuffer(FF.byteLength);
        const jF = FH.get(FF.constructor);
        for (let pF = 0; pF < FF.length; pF++) jF(this._dataView, this._byteOffset, FF[pF]), this._byteOffset += FF.BYTES_PER_ELEMENT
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
        const jF = this.byteOffset + FF;
        if (jF > this._data.byteLength) {
          const FF = new Uint8Array(2 * jF);
          FF.set(this._data), this._data = FF, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function pH(FF) {
      return FF % 4 === 0 ? 4 : FF % 2 === 0 ? 2 : 1
    }
    class HH {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(FF) {
        let jF = 0;
        this._bufferViewToData.forEach((FF => {
          jF += FF.byteLength
        }));
        const pF = new jH(jF),
          HF = Array.from(this._bufferViewToData.keys()).sort(((FF, jF) => pH(jF.byteLength) - pH(FF.byteLength)));
        for (const oF of HF) {
          oF.byteOffset = pF.byteOffset, FF.push(oF);
          const jF = FF.length - 1,
            HF = this.getPropertiesWithBufferView(oF);
          for (const FF of HF) FF.bufferView = jF;
          pF.writeTypedArray(this._bufferViewToData.get(oF)), this._bufferViewToData.delete(oF)
        }
        return pF.getOutputData()
      }
      createBufferView(FF, jF) {
        const pF = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: FF.byteLength,
          byteStride: jF
        };
        return this._bufferViewToData.set(pF, FF), pF
      }
      createAccessor(FF, jF, pF, HF, oF, vF, WF) {
        this._verifyBufferView(FF);
        const tF = {
          bufferView: void 0,
          componentType: pF,
          count: HF,
          type: jF,
          min: vF?.min,
          max: vF?.max,
          normalized: WF,
          byteOffset: oF
        };
        return this.setBufferView(tF, FF), this._accessorToBufferView.set(tF, FF), tF
      }
      setBufferView(FF, jF) {
        this._verifyBufferView(jF);
        this.getPropertiesWithBufferView(jF).push(FF)
      }
      removeBufferView(FF) {
        const jF = this.getPropertiesWithBufferView(FF);
        for (const pF of jF) void 0 !== pF.bufferView && delete pF.bufferView;
        this._bufferViewToData.delete(FF), this._bufferViewToProperties.delete(FF), this._accessorToBufferView.forEach(((jF, pF) => {
          jF === FF && (void 0 !== pF.byteOffset && delete pF.byteOffset, this._accessorToBufferView.delete(pF))
        }))
      }
      getBufferView(FF) {
        const jF = this._accessorToBufferView.get(FF);
        return this._verifyBufferView(jF), jF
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
    var oH = pF(43012);
    (0, oH.f)();
    var vH = pF(43224);
    (0, vH.e)();
    var WH = pF(43050),
      tH = pF(43701);
    (0, tH.f)();
    let KH = (() => {
      var FF;
      let jF, pF, HF = [],
        oF = [],
        vF = [],
        WF = [];
      return FF = class {
        get influence() {
          return this._influence
        }
        set influence(FF) {
          if (this._influence === FF) return;
          const jF = this._influence;
          this._influence = FF, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === jF || 0 === FF)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(FF) {
          this._animationPropertiesOverride = FF
        }
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = FF, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new Fp.d, this._onDataLayoutChanged = new Fp.d, this.id = (0, XF.k)(this, HF, void 0), this.morphTargetManager = ((0, XF.k)(this, oF), (0, XF.k)(this, vF, null)), this._animationPropertiesOverride = ((0, XF.k)(this, WF), null), this.id = FF, this.morphTargetManager = tF, this._scene = pF || sF.e.LastCreatedScene, this.influence = jF, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        SKF(FF) {
          const jF = this.hasPositions;
          this._positions = FF, jF !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(FF) {
          const jF = this.hasNormals;
          this._normals = FF, jF !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(FF) {
          const jF = this.hasTangents;
          this._tangents = FF, jF !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(FF) {
          const jF = this.hasUVs;
          this._uvs = FF, jF !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(FF) {
          const jF = this.hasUV2s;
          this._uv2s = FF, jF !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(FF) {
          const jF = this.hasColors;
          this._colors = FF, jF !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const jF = Oj.b.Clone((() => new FF(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return jF._positions = this._positions, jF._normals = this._normals, jF._tangents = this._tangents, jF._uvs = this._uvs, jF._uv2s = this._uv2s, jF._colors = this._colors, jF
        }
        serialize() {
          const FF = {};
          return FF.name = this.name, FF.influence = this.influence, null != this.id && (FF.id = this.id), FF.uniqueId = this.uniqueId, FF.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (FF.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (FF.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (FF.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (FF.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (FF.colors = Array.prototype.slice.call(this.getColors())), Oj.b.AppendSerializedAnimations(this, FF), FF
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(jF, pF) {
          let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const oF = new FF(jF.name, jF.influence, pF, HF);
          if (oF.SKF(jF.positions), null != jF.id && (oF.id = jF.id), jF.normals && oF.setNormals(jF.normals), jF.tangents && oF.setTangents(jF.tangents), jF.uvs && oF.setUVs(jF.uvs), jF.uv2s && oF.setUV2s(jF.uv2s), jF.colors && oF.setColors(jF.colors), jF.animations) {
            for (let FF = 0; FF < jF.animations.length; FF++) {
              const pF = jF.animations[FF],
                HF = (0, Aj.c)("BABYLON.Animation");
              HF && oF.animations.push(HF.Parse(pF))
            }
            jF.autoAnimate && pF && pF.beginAnimation(oF, jF.autoAnimateFrom, jF.autoAnimateTo, jF.autoAnimateLoop, jF.autoAnimateSpeed || 1)
          }
          return oF
        }
        static FromMesh(jF, pF, HF) {
          pF || (pF = jF.name);
          const oF = new FF(pF, HF, jF.TE(), jF.morphTargetManager);
          return oF.SKF(jF.getVerticesData(nF.j.PositionKind)), jF.isVerticesDataPresent(nF.j.NormalKind) && oF.setNormals(jF.getVerticesData(nF.j.NormalKind)), jF.isVerticesDataPresent(nF.j.TangentKind) && oF.setTangents(jF.getVerticesData(nF.j.TangentKind)), jF.isVerticesDataPresent(nF.j.UVKind) && oF.setUVs(jF.getVerticesData(nF.j.UVKind)), jF.isVerticesDataPresent(nF.j.UV2Kind) && oF.setUV2s(jF.getVerticesData(nF.j.UV2Kind)), jF.isVerticesDataPresent(nF.j.ColorKind) && oF.setColors(jF.getVerticesData(nF.j.ColorKind)), oF
        }
      }, (() => {
        const tF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [(0, QF.I)()], pF = [(0, QF.I)()], (0, XF.i)(null, null, jF, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: FF => "id" in FF,
            get: FF => FF.id,
            set: (FF, jF) => {
              FF.id = jF
            }
          },
          metadata: tF
        }, HF, oF), (0, XF.i)(null, null, pF, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: FF => "morphTargetManager" in FF,
            get: FF => FF.morphTargetManager,
            set: (FF, jF) => {
              FF.morphTargetManager = jF
            }
          },
          metadata: tF
        }, vF, WF), tF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: tF
        })
      })(), FF
    })();
    var zH, CH = pF(43766),
      qH = pF(43046);
    ! function(FF) {
      FF[FF.INTANGENT = 0] = "INTANGENT", FF[FF.OUTTANGENT = 1] = "OUTTANGENT"
    }(zH || (zH = {}));
    class gH {
      static _IsTransformable(FF) {
        return FF && (FF instanceof qF.b || FF instanceof oH.e || FF instanceof qH.d)
      }
      static _CreateNodeAnimation(FF, jF, pF, HF, vF) {
        if (this._IsTransformable(FF)) {
          const WF = [],
            tF = [],
            KF = jF.getKeys(),
            zF = gH._CalculateMinMaxKeyFrames(KF),
            CF = gH._DeduceInterpolation(KF, pF, HF),
            qF = CF.interpolationType,
            gF = CF.shouldBakeAnimation;
          if (gF ? gH._CreateBakedAnimation(FF, jF, pF, zF.min, zF.max, jF.framePerSecond, vF, WF, tF, zF, HF) : "LINEAR" === qF || "STEP" === qF ? gH._CreateLinearOrStepAnimation(FF, jF, pF, WF, tF, HF) : "CUBICSPLINE" === qF ? gH._CreateCubicSplineAnimation(FF, jF, pF, WF, tF, HF) : gH._CreateBakedAnimation(FF, jF, pF, zF.min, zF.max, jF.framePerSecond, vF, WF, tF, zF, HF), WF.length && tF.length) {
            return {
              inputs: WF,
              outputs: tF,
              samplerInterpolation: qF,
              inputsMin: gF ? zF.min : oF.Tools.FloatRound(zF.min / jF.framePerSecond),
              inputsMax: gF ? zF.max : oF.Tools.FloatRound(zF.max / jF.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(FF) {
        let jF = null,
          pF = "VEC3",
          HF = !1;
        const vF = FF.targetProperty.split(".");
        switch (vF[0]) {
          case "Xq":
            jF = "scale";
            break;
          case "position":
            jF = "translation";
            break;
          case "rotation":
            pF = "VEC4", jF = "rotation";
            break;
          case "rotationQuaternion":
            pF = "VEC4", HF = !0, jF = "rotation";
            break;
          case "influence":
            pF = "SCALAR", jF = "weights";
            break;
          default:
            oF.Tools.Error(`Unsupported animatable property ${vF[0]}`)
        }
        return jF ? {
          animationChannelTargetPath: jF,
          dataAccessorType: pF,
          useQuaternion: HF
        } : (oF.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        let qF;
        if (gH._IsTransformable(FF) && FF.animations)
          for (const gF of FF.animations) {
            if (CF && !CF(gF)) continue;
            const oF = gH._DeduceAnimationInfo(gF);
            oF && (qF = {
              name: gF.name,
              samplers: [],
              channels: []
            }, gH._AddAnimation(`${gF.name}`, gF.hasRunningRuntimeAnimations ? jF : qF, FF, gF, oF.dataAccessorType, oF.animationChannelTargetPath, HF, vF, WF, tF, oF.useQuaternion, KF, zF), qF.samplers.length && qF.channels.length && pF.push(qF))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        let qF;
        if (FF instanceof CH.b) {
          const oF = FF.morphTargetManager;
          if (oF)
            for (let gF = 0; gF < oF.numTargets; ++gF) {
              const iF = oF.getTarget(gF);
              for (const lF of iF.animations) {
                if (CF && !CF(lF)) continue;
                const iF = new tH.d(`${lF.name}`, "influence", lF.framePerSecond, lF.dataType, lF.kv, lF.enableBlending),
                  sF = [],
                  ZF = lF.getKeys();
                for (let FF = 0; FF < ZF.length; ++FF) {
                  const jF = ZF[FF];
                  for (let FF = 0; FF < oF.numTargets; ++FF) FF == gF ? sF.push(jF) : sF.push({
                    frame: jF.frame,
                    value: 0
                  })
                }
                iF.setKeys(sF, !0);
                const yF = gH._DeduceAnimationInfo(iF);
                yF && (qF = {
                  name: iF.name,
                  samplers: [],
                  channels: []
                }, gH._AddAnimation(lF.name, lF.hasRunningRuntimeAnimations ? jF : qF, FF, iF, yF.dataAccessorType, yF.animationChannelTargetPath, HF, vF, WF, tF, yF.useQuaternion, KF, zF, oF.numTargets), qF.samplers.length && qF.channels.length && pF.push(qF))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        let CF;
        if (FF.animationGroups) {
          const qF = FF.animationGroups;
          for (const gF of qF) {
            const qF = new Map,
              iF = new Map,
              lF = new Set,
              sF = gF.to - gF.from;
            CF = {
              name: gF.name,
              channels: [],
              samplers: []
            };
            for (let jF = 0; jF < gF.targetedAnimations.length; ++jF) {
              const zF = gF.targetedAnimations[jF],
                sF = zF.target,
                ZF = zF.animation;
              if (KF && !KF(ZF)) continue;
              const yF = tF.has(sF);
              if (this._IsTransformable(sF) || 1 === sF.length && this._IsTransformable(sF[0])) {
                const FF = gH._DeduceAnimationInfo(zF.animation);
                if (FF) {
                  const jF = this._IsTransformable(sF) ? sF : this._IsTransformable(sF[0]) ? sF[0] : null;
                  jF && gH._AddAnimation(`${ZF.name}`, CF, jF, ZF, FF.dataAccessorType, FF.animationChannelTargetPath, pF, HF, oF, vF, FF.useQuaternion, WF, yF)
                }
              } else if (sF instanceof KH || 1 === sF.length && sF[0] instanceof KH) {
                if (gH._DeduceAnimationInfo(zF.animation)) {
                  const jF = sF instanceof KH ? sF : sF[0];
                  if (jF) {
                    const pF = FF.morphTargetManagers.find((FF => {
                      for (let pF = 0; pF < FF.numTargets; ++pF)
                        if (FF.getTarget(pF) === jF) return !0;
                      return !1
                    }));
                    if (pF) {
                      const HF = FF.meshes.find((FF => FF.morphTargetManager === pF));
                      HF && (qF.has(HF) || qF.set(HF, new Map), qF.get(HF)?.set(jF, ZF), lF.add(HF), iF.set(HF, ZF))
                    }
                  }
                }
              }
            }
            lF.forEach((FF => {
              const jF = FF.morphTargetManager;
              let tF = null;
              const KF = [],
                zF = iF.get(FF).getKeys(),
                lF = zF.length;
              for (let pF = 0; pF < lF; ++pF)
                for (let HF = 0; HF < jF.numTargets; ++HF) {
                  const oF = jF.getTarget(HF),
                    vF = qF.get(FF);
                  if (vF) {
                    const jF = vF.get(oF);
                    jF ? (tF || (tF = new tH.d(`${gF.name}_${FF.name}_MorphWeightAnimation`, "influence", jF.framePerSecond, tH.d.ANIMATIONTYPE_FLOAT, jF.kv, jF.enableBlending)), KF.push(jF.getKeys()[pF])) : KF.push({
                      frame: gF.from + sF / lF * pF,
                      value: oF.influence,
                      inTangent: zF[0].inTangent ? 0 : void 0,
                      outTangent: zF[0].outTangent ? 0 : void 0
                    })
                  }
                }
              tF.setKeys(KF, !0);
              const ZF = gH._DeduceAnimationInfo(tF);
              ZF && gH._AddAnimation(`${gF.name}_${FF.name}_MorphWeightAnimation`, CF, FF, tF, ZF.dataAccessorType, ZF.animationChannelTargetPath, pF, HF, oF, vF, ZF.useQuaternion, WF, !1, jF?.numTargets)
            })), CF.channels.length && CF.samplers.length && (zF?.set(gF, jF.length), jF.push(CF))
          }
        }
      }
      static _AddAnimation(FF, jF, pF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF) {
        const sF = gH._CreateNodeAnimation(pF, oF, WF, qF, gF);
        let ZF, yF, JF, RF, DF, hF;
        if (sF) {
          if (lF) {
            let FF, jF = 0;
            const pF = [];
            for (; sF.inputs.length > 0;) FF = sF.inputs.shift(), jF % lF == 0 && pF.push(FF), jF++;
            sF.inputs = pF
          }
          const FF = tF.get(pF),
            oF = new Float32Array(sF.inputs);
          ZF = KF.createBufferView(oF), yF = KF.createAccessor(ZF, "SCALAR", 5126, sF.inputs.length, void 0, {
            min: [sF.inputsMin],
            max: [sF.inputsMax]
          }), CF.push(yF), JF = CF.length - 1;
          const zF = new HF.Quaternion,
            qF = new HF.wl,
            gF = new HF.wl,
            bF = pF instanceof oH.e,
            OF = Ap(vF),
            YF = new Float32Array(sF.outputs.length * OF);
          sF.outputs.forEach((function(FF, jF) {
            let pF = FF;
            switch (WF) {
              case "translation":
                iF && (HF.wl.FromArrayToRef(FF, 0, gF), Gp(gF), gF.toArray(pF));
                break;
              case "rotation":
                4 === FF.length ? HF.Quaternion.FromArrayToRef(FF, 0, zF) : (pF = new Array(4), HF.wl.FromArrayToRef(FF, 0, qF), HF.Quaternion.FromEulerVectorToRef(qF, zF)), iF && (Sp(zF), bF && wp(zF)), zF.toArray(pF)
            }
            YF.set(pF, jF * OF)
          })), ZF = KF.createBufferView(YF), yF = KF.createAccessor(ZF, vF, 5126, sF.outputs.length), CF.push(yF), RF = CF.length - 1, DF = {
            interpolation: sF.samplerInterpolation,
            input: JF,
            output: RF
          }, jF.samplers.push(DF), hF = {
            sampler: jF.samplers.length - 1,
            target: {
              node: FF,
              path: WF
            }
          }, jF.channels.push(hF)
        }
      }
      static _CreateBakedAnimation(FF, jF, pF, vF, WF, tF, KF, zF, CF, qF, gF) {
        let iF;
        const lF = HF.Quaternion.Identity();
        let sF, ZF, yF, JF, RF, DF = null,
          hF = null;
        qF.min = oF.Tools.FloatRound(vF / tF);
        const bF = jF.getKeys();
        for (let HF = 0, OF = bF.length; HF < OF; ++HF) {
          if (ZF = bF[HF], HF + 1 < OF)
            if (yF = bF[HF + 1], ZF.value.equals && ZF.value.equals(yF.value) || ZF.value === yF.value) {
              if (0 !== HF) continue;
              RF = ZF.frame
            } else RF = yF.frame;
          else {
            if (JF = bF[HF - 1], ZF.value.equals && ZF.value.equals(JF.value) || ZF.value === JF.value) continue;
            RF = WF
          }
          if (RF)
            for (let HF = ZF.frame; HF <= RF; HF += KF) {
              if (sF = oF.Tools.FloatRound(HF / tF), sF === DF) continue;
              DF = sF, hF = sF;
              const vF = {
                key: 0,
                repeatCount: 0,
                kv: jF.kv
              };
              iF = jF._interpolate(HF, vF), gH._SetInterpolatedValue(FF, iF, sF, jF, pF, lF, zF, CF, gF)
            }
        }
        hF && (qF.max = hF)
      }
      static _ConvertFactorToVector3OrQuaternion(FF, jF, pF, vF, WF) {
        const tF = gH._GetBasePositionRotationOrScale(jF, vF, WF),
          KF = pF.targetProperty.split("."),
          zF = KF ? KF[1] : "",
          CF = WF ? HF.Quaternion.FromArray(tF).normalize() : HF.wl.FromArray(tF);
        switch (zF) {
          case "x":
          case "y":
          case "z":
            CF[zF] = FF;
            break;
          case "w":
            CF.w = FF;
            break;
          default:
            oF.Tools.Error(`glTFAnimation: Unsupported component name "${zF}"!`)
        }
        return CF
      }
      static _SetInterpolatedValue(FF, jF, pF, oF, vF, WF, tF, KF, zF) {
        let CF;
        tF.push(pF), "weights" !== vF ? (oF.dataType === tH.d.ANIMATIONTYPE_FLOAT && (jF = this._ConvertFactorToVector3OrQuaternion(jF, FF, oF, vF, zF)), "rotation" === vF ? (zF ? WF = jF : (CF = jF, HF.Quaternion.RotationYawPitchRollToRef(CF.y, CF.x, CF.z, WF)), KF.push(WF.RvF())) : (CF = jF, KF.push(CF.RvF()))) : KF.push([jF])
      }
      static _CreateLinearOrStepAnimation(FF, jF, pF, HF, oF, vF) {
        for (const WF of jF.getKeys()) HF.push(WF.frame / jF.framePerSecond), gH._AddKeyframeValue(WF, jF, oF, pF, FF, vF)
      }
      static _CreateCubicSplineAnimation(FF, jF, pF, HF, oF, vF) {
        jF.getKeys().forEach((function(WF) {
          HF.push(WF.frame / jF.framePerSecond), gH._AddSplineTangent(zH.INTANGENT, oF, pF, "CUBICSPLINE", WF, vF), gH._AddKeyframeValue(WF, jF, oF, pF, FF, vF), gH._AddSplineTangent(zH.OUTTANGENT, oF, pF, "CUBICSPLINE", WF, vF)
        }))
      }
      static _GetBasePositionRotationOrScale(FF, jF, pF) {
        let oF;
        if ("rotation" === jF)
          if (pF) {
            oF = (FF.rotationQuaternion ?? HF.Quaternion.Identity()).RvF()
          } else {
            oF = (FF.rotation ?? HF.wl.Zero()).RvF()
          }
        else if ("translation" === jF) {
          oF = (FF.position ?? HF.wl.Zero()).RvF()
        } else {
          oF = (FF.Xq ?? HF.wl.One()).RvF()
        }
        return oF
      }
      static _AddKeyframeValue(FF, jF, pF, vF, WF, tF) {
        let KF;
        const zF = jF.dataType;
        if (zF === tH.d.ANIMATIONTYPE_VECTOR3) {
          let jF = FF.value.RvF();
          if ("rotation" === vF) {
            const FF = HF.wl.FromArray(jF);
            jF = HF.Quaternion.RotationYawPitchRoll(FF.y, FF.x, FF.z).RvF()
          }
          pF.push(jF)
        } else if (zF === tH.d.ANIMATIONTYPE_FLOAT) {
          if ("weights" === vF) pF.push([FF.value]);
          else if (KF = this._ConvertFactorToVector3OrQuaternion(FF.value, WF, jF, vF, tF), KF) {
            if ("rotation" === vF) {
              const FF = tF ? KF : HF.Quaternion.RotationYawPitchRoll(KF.y, KF.x, KF.z).normalize();
              pF.push(FF.RvF())
            }
            pF.push(KF.RvF())
          }
        } else zF === tH.d.ANIMATIONTYPE_QUATERNION ? pF.push(FF.value.normalize().RvF()) : oF.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(FF, jF, pF) {
        let HF, oF, vF = !1;
        if ("rotation" === jF && !pF) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let WF = 0, tF = FF.length; WF < tF; ++WF)
          if (oF = FF[WF], oF.inTangent || oF.outTangent)
            if (HF) {
              if ("CUBICSPLINE" !== HF) {
                HF = "LINEAR", vF = !0;
                break
              }
            } else HF = "CUBICSPLINE";
        else if (HF) {
          if ("CUBICSPLINE" === HF || oF.interpolation && 1 === oF.interpolation && "STEP" !== HF) {
            HF = "LINEAR", vF = !0;
            break
          }
        } else HF = oF.interpolation && 1 === oF.interpolation ? "STEP" : "LINEAR";
        return HF || (HF = "LINEAR"), {
          interpolationType: HF,
          shouldBakeAnimation: vF
        }
      }
      static _AddSplineTangent(FF, jF, pF, oF, vF, WF) {
        let tF;
        const KF = FF === zH.INTANGENT ? vF.inTangent : vF.outTangent;
        if ("CUBICSPLINE" === oF) {
          if ("rotation" === pF)
            if (KF)
              if (WF) tF = KF.RvF();
              else {
                const FF = KF;
                tF = HF.Quaternion.RotationYawPitchRoll(FF.y, FF.x, FF.z).RvF()
              }
          else tF = [0, 0, 0, 0];
          else tF = "weights" === pF ? KF ? [KF] : [0] : KF ? KF.RvF() : [0, 0, 0];
          jF.push(tF)
        }
      }
      static _CalculateMinMaxKeyFrames(FF) {
        let jF = 1 / 0,
          pF = -1 / 0;
        return FF.forEach((function(FF) {
          jF = Math.min(jF, FF.frame), pF = Math.max(pF, FF.frame)
        })), {
          min: jF,
          max: pF
        }
      }
    }

    function iH(FF, jF, pF, vF, WF, tF) {
      const KF = {
          attributes: {},
          influence: FF.influence,
          name: FF.name
        },
        zF = jF.geometry;
      if (!zF) return oF.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), KF;
      const qF = tF ? -1 : 1,
        gF = HF.wl.Zero();
      let iF, lF;
      if (FF.hasPositions) {
        const vF = FF.getPositions(),
          tF = zF.getVerticesData(CF.f.PositionKind);
        if (tF) {
          const FF = new Float32Array(tF.length),
            jF = [1 / 0, 1 / 0, 1 / 0],
            oF = [-1 / 0, -1 / 0, -1 / 0];
          lF = tF.length / 3, iF = 0;
          for (let pF = iF; pF < lF; ++pF) {
            const WF = HF.wl.FromArray(tF, 3 * pF);
            HF.wl.FromArray(vF, 3 * pF).subtractToRef(WF, gF), gF.x *= qF, jF[0] = Math.min(jF[0], gF.x), oF[0] = Math.max(oF[0], gF.x), jF[1] = Math.min(jF[1], gF.y), oF[1] = Math.max(oF[1], gF.y), jF[2] = Math.min(jF[2], gF.z), oF[2] = Math.max(oF[2], gF.z), FF[3 * pF] = gF.x, FF[3 * pF + 1] = gF.y, FF[3 * pF + 2] = gF.z
          }
          const zF = pF.createBufferView(FF, 12),
            CF = pF.createAccessor(zF, "VEC3", 5126, vF.length / 3, 0, {
              min: jF,
              max: oF
            });
          WF.push(CF), KF.attributes.POSITION = WF.length - 1
        } else oF.Tools.Warn(`Morph target positions for mesh ${jF.name} were not exported. Mesh does not have position vertex data`)
      }
      if (FF.hasNormals) {
        const vF = FF.getNormals(),
          tF = zF.getVerticesData(CF.f.NormalKind);
        if (tF) {
          const FF = new Float32Array(tF.length);
          lF = tF.length / 3, iF = 0;
          for (let pF = iF; pF < lF; ++pF) {
            const jF = HF.wl.FromArray(tF, 3 * pF).normalize();
            HF.wl.FromArray(vF, 3 * pF).normalize().subtractToRef(jF, gF), FF[3 * pF] = gF.x * qF, FF[3 * pF + 1] = gF.y, FF[3 * pF + 2] = gF.z
          }
          const jF = pF.createBufferView(FF, 12),
            oF = pF.createAccessor(jF, "VEC3", 5126, vF.length / 3, 0);
          WF.push(oF), KF.attributes.NORMAL = WF.length - 1
        } else oF.Tools.Warn(`Morph target normals for mesh ${jF.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (FF.hasTangents) {
        const vF = FF.getTangents(),
          tF = zF.getVerticesData(CF.f.TangentKind);
        if (tF) {
          lF = tF.length / 4;
          const FF = new Float32Array(3 * lF);
          iF = 0;
          for (let pF = iF; pF < lF; ++pF) {
            const jF = HF.wl.FromArray(tF, 4 * pF);
            ep(jF);
            const oF = HF.wl.FromArray(vF, 3 * pF);
            ep(oF), oF.subtractToRef(jF, gF), FF[3 * pF] = gF.x * qF, FF[3 * pF + 1] = gF.y, FF[3 * pF + 2] = gF.z
          }
          const jF = pF.createBufferView(FF, 12),
            oF = pF.createAccessor(jF, "VEC3", 5126, lF, 0);
          WF.push(oF), KF.attributes.TANGENT = WF.length - 1
        } else oF.Tools.Warn(`Morph target tangents for mesh ${jF.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (FF.hasColors) {
        const vF = FF.getColors(),
          tF = zF.getVerticesData(CF.f.ColorKind),
          qF = zF.getVertexBuffer(CF.f.ColorKind);
        if (tF && qF) {
          const FF = qF.getSize();
          lF = tF.length / FF;
          const jF = new Float32Array(lF * FF);
          iF = 0;
          for (let pF = iF; pF < lF; ++pF)
            if (3 === FF) {
              const oF = HF.wl.FromArray(tF, pF * FF);
              HF.wl.FromArray(vF, pF * FF).subtractToRef(oF, gF), jF[3 * pF] = gF.x, jF[3 * pF + 1] = gF.y, jF[3 * pF + 2] = gF.z
            } else if (4 === FF) {
            const oF = new HF.Vector4,
              WF = HF.Vector4.FromArray(tF, pF * FF);
            HF.Vector4.FromArray(vF, pF * FF).subtractToRef(WF, oF), jF[4 * pF] = oF.x, jF[4 * pF + 1] = oF.y, jF[4 * pF + 2] = oF.z, jF[4 * pF + 3] = oF.w
          } else oF.Tools.Warn(`Unsupported number of components for color attribute: ${FF}`);
          const zF = pF.createBufferView(jF, 4 * FF),
            CF = pF.createAccessor(zF, 3 === FF ? "VEC3" : "VEC4", 5126, lF, 0);
          WF.push(CF), KF.attributes.COLOR_0 = WF.length - 1
        } else oF.Tools.Warn(`Morph target colors for mesh ${jF.name} were not exported. Mesh does not have colors vertex data`)
      }
      return KF
    }
    var lH = pF(54971);
    class sH {}
    sH.DEFAULT_COLOR = SF.e.White(), sH.DEFAULT_WIDTH_ATTENUATED = 1, sH.DEFAULT_WIDTH = .1;
    var ZH = pF(43698);
    class yH {
      constructor(FF) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = FF
      }
      moveTo(FF, jF) {
        this._currentPath = new ZH.k(FF, jF), this._tempPaths.push(this._currentPath)
      }
      lineTo(FF, jF) {
        this._currentPath.addLineTo(FF, jF)
      }
      quadraticCurveTo(FF, jF, pF, HF) {
        this._currentPath.addQuadraticCurveTo(FF, jF, pF, HF, this._resolution)
      }
      bezierCurveTo(FF, jF, pF, HF, oF, vF) {
        this._currentPath.addBezierCurveTo(FF, jF, pF, HF, oF, vF, this._resolution)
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

    function JH(FF, jF, pF, HF, oF, vF) {
      const WF = vF.glyphs[FF] || vF.glyphs["?"];
      if (!WF) return null;
      const tF = new yH(oF);
      if (WF.o) {
        const FF = WF.o.split(" ");
        for (let oF = 0, vF = FF.length; oF < vF;) {
          switch (FF[oF++]) {
            case "m": {
              const vF = parseInt(FF[oF++]) * jF + pF,
                WF = parseInt(FF[oF++]) * jF + HF;
              tF.moveTo(vF, WF);
              break
            }
            case "l": {
              const vF = parseInt(FF[oF++]) * jF + pF,
                WF = parseInt(FF[oF++]) * jF + HF;
              tF.lineTo(vF, WF);
              break
            }
            case "q": {
              const vF = parseInt(FF[oF++]) * jF + pF,
                WF = parseInt(FF[oF++]) * jF + HF,
                KF = parseInt(FF[oF++]) * jF + pF,
                zF = parseInt(FF[oF++]) * jF + HF;
              tF.quadraticCurveTo(KF, zF, vF, WF);
              break
            }
            case "b": {
              const vF = parseInt(FF[oF++]) * jF + pF,
                WF = parseInt(FF[oF++]) * jF + HF,
                KF = parseInt(FF[oF++]) * jF + pF,
                zF = parseInt(FF[oF++]) * jF + HF,
                CF = parseInt(FF[oF++]) * jF + pF,
                qF = parseInt(FF[oF++]) * jF + HF;
              tF.bezierCurveTo(KF, zF, CF, qF, vF, WF);
              break
            }
          }
        }
      }
      return tF.extractHoles(), {
        offsetX: WF.ha * jF,
        shapePath: tF
      }
    }

    function RH(FF, jF, pF, HF) {
      const oF = Array.from(FF),
        vF = jF / HF.resolution,
        WF = (HF.boundingBox.yMax - HF.boundingBox.yMin + HF.underlineThickness) * vF,
        tF = [];
      let KF = 0,
        zF = 0;
      for (let CF = 0; CF < oF.length; CF++) {
        const FF = oF[CF];
        if ("\n" === FF) KF = 0, zF -= WF;
        else {
          const jF = JH(FF, vF, KF, zF, pF, HF);
          jF && (KF += jF.offsetX, tF.push(jF.shapePath))
        }
      }
      return tF
    }
    class DH {
      static ConvertPoints(FF, jF) {
        if (FF.length && Array.isArray(FF) && "number" === typeof FF[0]) return [FF];
        if (FF.length && Array.isArray(FF[0]) && "number" === typeof FF[0][0]) return FF;
        if (FF.length && !Array.isArray(FF[0]) && FF[0] instanceof dF.q) {
          const jF = [];
          for (let pF = 0; pF < FF.length; pF++) {
            const HF = FF[pF];
            jF.push(HF.x, HF.y, HF.z)
          }
          return [jF]
        }
        if (FF.length > 0 && Array.isArray(FF[0]) && FF[0].length > 0 && FF[0][0] instanceof dF.q) {
          const jF = [],
            pF = FF;
          for (const FF of pF) jF.push(FF.flatMap((FF => [FF.x, FF.y, FF.z])));
          return jF
        }
        if (FF instanceof Float32Array) {
          if (jF?.floatArrayStride) {
            const pF = [],
              HF = 3 * jF.floatArrayStride;
            for (let jF = 0; jF < FF.length; jF += HF) {
              const oF = new Array(HF);
              for (let pF = 0; pF < HF; pF++) oF[pF] = FF[jF + pF];
              pF.push(oF)
            }
            return pF
          }
          return [Array.from(FF)]
        }
        if (FF.length && FF[0] instanceof Float32Array) {
          const jF = [];
          for (const pF of FF) jF.push(Array.from(pF));
          return jF
        }
        return []
      }
      static OmitZeroLengthPredicate(FF, jF, pF) {
        const HF = [];
        return jF.subtract(FF).lengthSquared() > 0 && HF.push([FF, jF]), pF.subtract(jF).lengthSquared() > 0 && HF.push([jF, pF]), FF.subtract(pF).lengthSquared() > 0 && HF.push([pF, FF]), 0 === HF.length ? null : HF
      }
      static OmitDuplicatesPredicate(FF, jF, pF, HF) {
        const oF = [];
        return DH._SearchInPoints(FF, jF, HF) || oF.push([FF, jF]), DH._SearchInPoints(jF, pF, HF) || oF.push([jF, pF]), DH._SearchInPoints(pF, FF, HF) || oF.push([pF, FF]), 0 === oF.length ? null : oF
      }
      static _SearchInPoints(FF, jF, pF) {
        for (const HF of pF)
          for (let pF = 0; pF < HF.length; pF++)
            if (HF[pF]?.equals(FF) && (HF[pF + 1]?.equals(jF) || HF[pF - 1]?.equals(jF))) return !0;
        return !1
      }
      static MeshesToLines(FF, jF) {
        const pF = [];
        for (let HF = 0; HF < FF.length; HF++) {
          const oF = FF[HF],
            vF = oF.getVerticesData(nF.j.PositionKind),
            WF = oF.DvF();
          if (vF && WF)
            for (let FF = 0, tF = 0; FF < WF.length; FF++) {
              const KF = 3 * WF[tF++],
                zF = 3 * WF[tF++],
                CF = 3 * WF[tF++],
                qF = new dF.q(vF[KF], vF[KF + 1], vF[KF + 2]),
                gF = new dF.q(vF[zF], vF[zF + 1], vF[zF + 2]),
                iF = new dF.q(vF[CF], vF[CF + 1], vF[CF + 2]);
              if (jF) {
                const tF = jF(qF, gF, iF, pF, FF, KF, oF, HF, vF, WF);
                if (tF)
                  for (const FF of tF) pF.push(FF)
              } else pF.push([qF, gF], [gF, iF], [iF, qF])
            }
        }
        return pF
      }
      static ToVector3Array(FF) {
        if (Array.isArray(FF[0])) {
          const jF = [],
            pF = FF;
          for (const FF of pF) {
            const pF = [];
            for (let jF = 0; jF < FF.length; jF += 3) pF.push(new dF.q(FF[jF], FF[jF + 1], FF[jF + 2]));
            jF.push(pF)
          }
          return jF
        }
        const jF = FF,
          pF = [];
        for (let HF = 0; HF < jF.length; HF += 3) pF.push(new dF.q(jF[HF], jF[HF + 1], jF[HF + 2]));
        return pF
      }
      static ToNumberArray(FF) {
        return FF.flatMap((FF => [FF.x, FF.y, FF.z]))
      }
      static GetPointsCountInfo(FF) {
        const jF = new Array(FF.length);
        let pF = 0;
        for (let HF = FF.length; HF--;) jF[HF] = FF[HF].length / 3, pF += jF[HF];
        return {
          total: pF,
          counts: jF
        }
      }
      static GetLineLength(FF) {
        if (0 === FF.length) return 0;
        let jF;
        jF = "number" === typeof FF[0] ? DH.ToVector3Array(FF) : FF;
        const pF = dF.m.wl[0];
        let HF = 0;
        for (let oF = 0; oF < jF.length - 1; oF++) {
          const FF = jF[oF];
          HF += jF[oF + 1].subtractToRef(FF, pF).length()
        }
        return HF
      }
      static GetLineLengthArray(FF, jF) {
        const pF = jF ? new Float32Array(jF, 0, FF.length / 3) : new Float32Array(FF.length / 3);
        let HF = 0;
        for (let oF = 0, vF = FF.length / 3 - 1; oF < vF; oF++) {
          let jF = FF[3 * oF + 0],
            vF = FF[3 * oF + 1],
            WF = FF[3 * oF + 2];
          jF -= FF[3 * oF + 3], vF -= FF[3 * oF + 4], WF -= FF[3 * oF + 5];
          HF += Math.sqrt(jF * jF + vF * vF + WF * WF), pF[oF + 1] = HF
        }
        return pF
      }
      static SegmentizeSegmentByCount(FF, jF, pF) {
        const HF = [],
          oF = jF.subtract(FF),
          vF = dF.m.wl[0];
        vF.OjF(pF);
        const WF = dF.m.wl[1];
        oF.divideToRef(vF, WF);
        let tF = FF.clone();
        HF.push(tF);
        for (let KF = 0; KF < pF; KF++) tF = tF.clone(), HF.push(tF.addInPlace(WF));
        return HF
      }
      static SegmentizeLineBySegmentLength(FF, jF) {
        const pF = FF[0] instanceof dF.q ? DH.GetLineSegments(FF) : "number" === typeof FF[0] ? DH.GetLineSegments(DH.ToVector3Array(FF)) : FF,
          HF = [];
        for (const oF of pF)
          if (oF.length > jF) {
            const FF = DH.SegmentizeSegmentByCount(oF.point1, oF.point2, Math.ceil(oF.length / jF));
            for (const jF of FF) HF.push(jF)
          } else HF.push(oF.point1), HF.push(oF.point2);
        return HF
      }
      static SegmentizeLineBySegmentCount(FF, jF) {
        const pF = "number" === typeof FF[0] ? DH.ToVector3Array(FF) : FF,
          HF = DH.GetLineLength(pF) / jF;
        return DH.SegmentizeLineBySegmentLength(pF, HF)
      }
      static GetLineSegments(FF) {
        const jF = [];
        for (let pF = 0; pF < FF.length - 1; pF++) {
          const HF = FF[pF],
            oF = FF[pF + 1],
            vF = oF.subtract(HF).length();
          jF.push({
            point1: HF,
            point2: oF,
            length: vF
          })
        }
        return jF
      }
      static GetMinMaxSegmentLength(FF) {
        const jF = DH.GetLineSegments(FF).sort((FF => FF.length));
        return {
          min: jF[0].length,
          max: jF[jF.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const oF = jF * pF;
        let vF = 0,
          WF = 0;
        const tF = FF.length;
        for (let zF = 0; zF < tF; zF++) {
          if (oF <= vF + FF[zF].length) {
            WF = zF;
            break
          }
          vF += FF[zF].length
        }
        const KF = (oF - vF) / FF[WF].length;
        return FF[WF].point2.subtractToRef(FF[WF].point1, dF.m.wl[0]), dF.m.wl[0].scaleToRef(KF, dF.m.wl[1]), HF || dF.m.wl[1].addInPlace(FF[WF].point1), dF.m.wl[1].clone()
      }
      static GetCircleLinePoints(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / jF;
        const vF = [];
        for (let WF = 0; WF <= jF; WF++) vF.push(new dF.q(Math.cos(WF * oF) * FF, Math.sin(WF * oF) * HF, pF));
        return vF
      }
      static GetBezierLinePoints(FF, jF, pF, HF) {
        return ZH.g.CreateQuadraticBezier(FF, jF, pF, HF).getPoints().flatMap((FF => [FF.x, FF.y, FF.z]))
      }
      static GetArrowCap(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [FF.clone(), FF.add(jF.multiplyByFloats(pF, pF, pF))],
          widths: [HF, oF, vF, WF]
        }
      }
      static GetPointsFromText(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const WF = [],
          tF = RH(FF, jF, pF, HF);
        for (const KF of tF) {
          for (const FF of KF.paths) {
            const jF = [],
              pF = FF.getPoints();
            for (const FF of pF) jF.push(FF.x, FF.y, oF);
            WF.push(jF)
          }
          if (vF)
            for (const FF of KF.holes) {
              const jF = [],
                pF = FF.getPoints();
              for (const FF of pF) jF.push(FF.x, FF.y, oF);
              WF.push(jF)
            }
        }
        return WF
      }
      static Color3toRGBAUint8(FF) {
        const jF = new Uint8Array(4 * FF.length);
        for (let pF = 0, HF = 0; pF < FF.length; pF++) jF[HF++] = 255 * FF[pF].r, jF[HF++] = 255 * FF[pF].g, jF[HF++] = 255 * FF[pF].b, jF[HF++] = 255;
        return jF
      }
      static CreateColorsTexture(FF, jF, pF, HF) {
        const oF = HF.Gl().getCaps().maxTextureSize ?? 1,
          vF = jF.length > oF ? oF : jF.length,
          WF = Math.ceil(jF.length / oF);
        WF > 1 && (jF = [...jF, ...Array(vF * WF - jF.length).fill(jF[0])]);
        const tF = DH.Color3toRGBAUint8(jF),
          KF = new bF.b(tF, vF, WF, Cp.c.TEXTUREFORMAT_RGBA, HF, !1, !0, pF);
        return KF.name = FF, KF
      }
      static PrepareEmptyColorsTexture(FF) {
        if (!sH.EmptyColorsTexture) {
          const jF = new Uint8Array(4);
          sH.EmptyColorsTexture = new bF.b(jF, 1, 1, Cp.c.TEXTUREFORMAT_RGBA, FF, !1, !1, bF.b.NEAREST_NEAREST), sH.EmptyColorsTexture.name = "grlEmptyColorsTexture", sH.EmptyColorsTexture.aE.addOnce((() => {
            sH.EmptyColorsTexture = null
          }))
        }
        return sH.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        sH.EmptyColorsTexture?.dispose(), sH.EmptyColorsTexture = null
      }
      static BooleanToNumber(FF) {
        return FF ? 1 : 0
      }
    }
    class hH extends BF.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class bH extends AF.d {
      isCompatible(FF) {
        return !0
      }
      constructor(FF, jF, pF) {
        pF = pF || {
          color: sH.DEFAULT_COLOR
        };
        const HF = new hH;
        HF.GREASED_LINE_HAS_COLOR = !!pF.color && !pF.useColors, HF.GREASED_LINE_SIZE_ATTENUATION = pF.sizeAttenuation ?? !1, HF.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === pF.colorDistributionType, HF.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (jF ?? FF.TE()).useRightHandedSystem, HF.GREASED_LINE_CAMERA_FACING = pF.cameraFacing ?? !0, super(FF, bH.GREASED_LINE_MATERIAL_NAME, 200, HF, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = pF?.forceGLSL || bH.ForceGLSL, this._scene = jF ?? FF.TE(), this._engine = this._scene.Gl(), this._cameraFacing = pF.cameraFacing ?? !0, this.visibility = pF.visibility ?? 1, this.useDash = pF.useDash ?? !1, this.dashRatio = pF.dashRatio ?? .5, this.dashOffset = pF.dashOffset ?? 0, this.width = pF.width ? pF.width : pF.sizeAttenuation ? sH.DEFAULT_WIDTH_ATTENUATED : sH.DEFAULT_WIDTH, this._sizeAttenuation = pF.sizeAttenuation ?? !1, this.colorMode = pF.colorMode ?? 0, this._color = pF.color ?? null, this.useColors = pF.useColors ?? !1, this._colorsDistributionType = pF.colorDistributionType ?? 0, this.colorsSampling = pF.colorsSampling ?? bF.b.NEAREST_NEAREST, this._colors = pF.colors ?? null, this.dashCount = pF.dashCount ?? 1, this.resolution = pF.resolution ?? new dF.o(this._engine.getRenderWidth(), this._engine.getRenderHeight()), pF.colorsTexture ? this.colorsTexture = pF.colorsTexture : this._colors ? this.colorsTexture = DH.CreateColorsTexture(`${FF.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? sH.DEFAULT_COLOR, DH.PrepareEmptyColorsTexture(this._scene)), this._engine.aE.add((() => {
          DH.DisposeEmptyColorsTexture()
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
        const jF = [{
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
        return this._cameraFacing && jF.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === FF && jF.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: jF,
          vertex: this._cameraFacing && this._isGLSL(FF) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(FF) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(FF) {
        if (this._cameraFacing) {
          FF.djF("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || FF.djF("viewProjection", this._scene.getTransformMatrix());
          const jF = dF.m.Vector4[0];
          jF.x = this._aspect, jF.y = this._resolution.x, jF.z = this._resolution.y, jF.w = this.width, FF.updateVector4("grl_aspect_resolution_lineWidth", jF)
        }
        const jF = dF.m.Vector4[0];
        jF.x = DH.BooleanToNumber(this.useDash), jF.y = this._dashArray, jF.z = this.dashOffset, jF.w = this.dashRatio, FF.updateVector4("grl_dashOptions", jF);
        const pF = dF.m.Vector4[1];
        pF.x = this.colorMode, pF.y = this.visibility, pF.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, pF.w = DH.BooleanToNumber(this.useColors), FF.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", pF), this._color && FF.updateColor3("grl_singleColor", this._color);
        const HF = this.colorsTexture ?? sH.EmptyColorsTexture;
        FF.setTexture("grl_colors", HF), FF.updateFloat2("grl_textureSize", HF?.getSize().width ?? 1, HF?.getSize().height ?? 1)
      }
      prepareDefines(FF, jF, pF) {
        FF.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, FF.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, FF.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, FF.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = jF.useRightHandedSystem, FF.GREASED_LINE_CAMERA_FACING = this._cameraFacing, FF.GREASED_LINE_USE_OFFSETS = !!pF.offsets
      }
      getClassName() {
        return bH.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(jF) ? function(FF, jF) {
          if ("vertex" === FF) {
            const FF = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return jF && (FF["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), FF
          }
          return "fragment" === FF ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(FF, this._cameraFacing) : function(FF, jF) {
          if ("vertex" === FF) {
            const FF = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return jF && (FF["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), FF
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = this._colors?.length ?? 0;
        if (this._colors = FF, null !== FF && 0 !== FF.length) {
          if (!jF || pF)
            if (this.colorsTexture && HF === FF.length && !pF) {
              const jF = DH.Color3toRGBAUint8(FF);
              this.colorsTexture.update(jF)
            } else this.colorsTexture?.dispose(), this.colorsTexture = DH.CreateColorsTexture(`${this._material.name}-colors-texture`, FF, this.colorsSampling, this._scene)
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== FF || null !== this._color && null === FF ? (this._color = FF, jF || this.markAllDefinesAsDirty()) : this._color = FF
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
          jF = {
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
        return this._colors && (jF.colors = this._colors), this._color && (jF.color = this._color), FF.greasedLineMaterialOptions = jF, FF
      }
      parse(FF, jF, pF) {
        super.parse(FF, jF, pF);
        const HF = FF.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), HF.color && this.setColor(HF.color, !0), HF.colorDistributionType && (this.colorsDistributionType = HF.colorDistributionType), HF.colors && (this.colors = HF.colors), HF.colorsSampling && (this.colorsSampling = HF.colorsSampling), HF.colorMode && (this.colorMode = HF.colorMode), HF.useColors && (this.useColors = HF.useColors), HF.visibility && (this.visibility = HF.visibility), HF.useDash && (this.useDash = HF.useDash), HF.dashCount && (this.dashCount = HF.dashCount), HF.dashRatio && (this.dashRatio = HF.dashRatio), HF.dashOffset && (this.dashOffset = HF.dashOffset), HF.width && (this.width = HF.width), HF.sizeAttenuation && (this.sizeAttenuation = HF.sizeAttenuation), HF.resolution && (this.resolution = HF.resolution), this.colors ? this.colorsTexture = DH.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, jF) : DH.PrepareEmptyColorsTexture(jF), this.markAllDefinesAsDirty()
      }
      copyTo(FF) {
        const jF = FF;
        jF.colorsTexture?.dispose(), this._colors && (jF.colorsTexture = DH.CreateColorsTexture(`${jF._material.name}-colors-texture`, this._colors, jF.colorsSampling, this._scene)), jF.setColor(this.color, !0), jF.colorsDistributionType = this.colorsDistributionType, jF.colorsSampling = this.colorsSampling, jF.colorMode = this.colorMode, jF.useColors = this.useColors, jF.visibility = this.visibility, jF.useDash = this.useDash, jF.dashCount = this.dashCount, jF.dashRatio = this.dashRatio, jF.dashOffset = this.dashOffset, jF.width = this.width, jF.sizeAttenuation = this.sizeAttenuation, jF.resolution = this.resolution, jF.markAllDefinesAsDirty()
      }
      _isGLSL(FF) {
        return 0 === FF || this._forceGLSL
      }
    }
    bH.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", bH.ForceGLSL = !1;
    var OH = pF(43187),
      YH = pF(43197),
      XH = pF(41087),
      QH = pF(43242),
      mH = pF(42648);
    class IH extends QH.t {
      constructor(FF, jF, HF) {
        const oF = jF.Gl(),
          vF = oF.isWebGPU && !(HF.forceGLSL || IH.ForceGLSL),
          WF = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        jF.useRightHandedSystem && WF.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const tF = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        HF.cameraFacing ? (WF.push("GREASED_LINE_CAMERA_FACING"), tF.push("grl_previousAndSide", "grl_nextAndCounters")) : (tF.push("grl_slopes"), tF.push("grl_counters"));
        const KF = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (vF || KF.push("world", "viewProjection", "view", "projection"), super(FF, jF, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: vF ? ["Scene", "Mesh"] : void 0,
            attributes: tF,
            uniforms: KF,
            samplers: vF ? [] : ["grlColors"],
            defines: WF,
            extraInitializationsAsync: async () => {
              vF ? await Promise.all([pF.e(668).then((() => pF(66315))), pF.e(724).then((() => pF(66323)))]) : await Promise.all([pF.e(661).then((() => pF(66330))), pF.e(725).then((() => pF(66333)))])
            },
            shaderLanguage: vF ? 1 : 0
          }), this._color = SF.e.White(), this._colorsDistributionType = 0, this._colorsTexture = null, HF = HF || {
            color: sH.DEFAULT_COLOR
          }, this.visibility = HF.visibility ?? 1, this.useDash = HF.useDash ?? !1, this.dashRatio = HF.dashRatio ?? .5, this.dashOffset = HF.dashOffset ?? 0, this.dashCount = HF.dashCount ?? 1, this.width = HF.width ? HF.width : HF.sizeAttenuation && HF.cameraFacing ? sH.DEFAULT_WIDTH_ATTENUATED : sH.DEFAULT_WIDTH, this.sizeAttenuation = HF.sizeAttenuation ?? !1, this.color = HF.color ?? SF.e.White(), this.useColors = HF.useColors ?? !1, this.colorsDistributionType = HF.colorDistributionType ?? 0, this.colorsSampling = HF.colorsSampling ?? bF.b.NEAREST_NEAREST, this.colorMode = HF.colorMode ?? 0, this._colors = HF.colors ?? null, this._cameraFacing = HF.cameraFacing ?? !0, this.resolution = HF.resolution ?? new dF.o(oF.getRenderWidth(), oF.getRenderHeight()), HF.colorsTexture ? this.colorsTexture = HF.colorsTexture : this._colors ? this.colorsTexture = DH.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, jF) : (this._color = this._color ?? sH.DEFAULT_COLOR, this.colorsTexture = DH.PrepareEmptyColorsTexture(jF)), vF) {
          const FF = new mH.d;
          FF.setParameters(), FF.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", FF)
        }
        oF.aE.add((() => {
          DH.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== sH.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new dF.o(this._colorMode, this._colorsDistributionType))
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = this._colors?.length ?? 0;
        if (this._colors = FF, null !== FF && 0 !== FF.length) {
          if (!jF || pF)
            if (this._colorsTexture && HF === FF.length && !pF) {
              const jF = DH.Color3toRGBAUint8(FF);
              this._colorsTexture.update(jF)
            } else this._colorsTexture && this._colorsTexture !== sH.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = DH.CreateColorsTexture(`${this.name}-colors-texture`, FF, this.colorsSampling, this.TE())
        } else {
          this._colorsTexture && this._colorsTexture !== sH.EmptyColorsTexture && this._colorsTexture.dispose();
          const FF = this.TE();
          FF && (this.colorsTexture = DH.PrepareEmptyColorsTexture(FF))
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
        this._useColors = FF, this.setFloat("grlUseColors", DH.BooleanToNumber(FF))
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
        this._useDash = FF, this.setFloat("grlUseDash", DH.BooleanToNumber(FF))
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
        this._sizeAttenuation = FF, this.setFloat("grlSizeAttenuation", DH.BooleanToNumber(FF))
      }
      get color() {
        return this._color
      }
      set color(FF) {
        this.setColor(FF)
      }
      setColor(FF) {
        FF = FF ?? sH.DEFAULT_COLOR, this._color = FF, this.setColor3("grlColor", FF)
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
          jF = {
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
        return this._colors && (jF.colors = this._colors), FF.greasedLineMaterialOptions = jF, FF
      }
      parse(FF, jF, pF) {
        const HF = FF.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), HF.color && (this.color = HF.color), HF.colorDistributionType && (this.colorsDistributionType = HF.colorDistributionType), HF.colorsSampling && (this.colorsSampling = HF.colorsSampling), HF.colorMode && (this.colorMode = HF.colorMode), HF.useColors && (this.useColors = HF.useColors), HF.visibility && (this.visibility = HF.visibility), HF.useDash && (this.useDash = HF.useDash), HF.dashCount && (this.dashCount = HF.dashCount), HF.dashRatio && (this.dashRatio = HF.dashRatio), HF.dashOffset && (this.dashOffset = HF.dashOffset), HF.width && (this.width = HF.width), HF.sizeAttenuation && (this.sizeAttenuation = HF.sizeAttenuation), HF.resolution && (this.resolution = HF.resolution), HF.colors ? this.colorsTexture = DH.CreateColorsTexture(`${this.name}-colors-texture`, HF.colors, this.colorsSampling, this.TE()) : this.colorsTexture = DH.PrepareEmptyColorsTexture(jF), this._cameraFacing = HF.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var MH, TH, LH;
    IH.ForceGLSL = !1,
      function(FF) {
        FF[FF.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", FF[FF.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(MH || (MH = {})),
      function(FF) {
        FF[FF.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", FF[FF.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", FF[FF.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(TH || (TH = {})),
      function(FF) {
        FF[FF.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", FF[FF.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", FF[FF.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", FF[FF.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", FF[FF.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(LH || (LH = {}));
    class xH extends OH.b {
      constructor(FF, jF, pF) {
        super(FF, jF, null, null, !1, !1), this.name = FF, this._options = pF, this._lazy = !1, this._updatable = !1, this._engine = jF.Gl(), this._lazy = pF.lazy ?? !1, this._updatable = pF.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = pF.colorPointers ?? [], this._widths = pF.widths ?? new Array(pF.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(FF) {
        let jF = 0;
        for (const HF of this._points) jF += HF.length;
        const pF = jF / 3 * 2 - this._widths.length;
        for (let HF = 0; HF < pF; HF++) this._widths.push(FF)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.ul && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(FF, jF) {
        for (const pF of FF) this._points.push(pF);
        this._lazy || this.setPoints(this._points, jF)
      }
      dispose(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(FF, jF)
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
        this.material instanceof IH && this.material.setDefine("GREASED_LINE_USE_OFFSETS", FF?.length > 0), this._offsets = FF, this._offsetsBuffer ? this._offsetsBuffer.update(FF) : this._createOffsetsBuffer(FF)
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
        if (this.material && this.material instanceof IH) return this.material;
        const FF = this.material?.pluginManager?.getPlugin(bH.GREASED_LINE_MATERIAL_NAME);
        return FF || void 0
      }
      get points() {
        const FF = [];
        return XH.b.DeepCopy(this._points, FF), FF
      }
      setPoints(FF, jF) {
        this._points = DH.ConvertPoints(FF, jF?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), jF?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, jF)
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
        const jF = new YH.e;
        return jF.positions = this._vertexPositions, jF.indices = this._indices, jF.uvs = this._uvs, FF && (jF.normals = [], YH.e.ComputeNormals(this._vertexPositions, this._indices, jF.normals)), jF.applyToMesh(this, this._options.updatable), jF
      }
      _createOffsetsBuffer(FF) {
        const jF = this._scene.Gl(),
          pF = new nF.b(jF, FF, this._updatable, 3);
        this.setVerticesBuffer(pF.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = pF
      }
    }
    class fH {
      constructor(FF, jF) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = FF, this.wasAddedByNoopNode = jF
      }
      getIndicesAccessor(FF, jF, pF, HF, oF) {
        return this._indicesAccessorMap.get(FF)?.get(jF)?.get(pF)?.get(HF)?.get(oF)
      }
      setIndicesAccessor(FF, jF, pF, HF, oF, vF) {
        let WF = this._indicesAccessorMap.get(FF);
        WF || (WF = new Map, this._indicesAccessorMap.set(FF, WF));
        let tF = WF.get(jF);
        tF || (tF = new Map, WF.set(jF, tF));
        let KF = tF.get(pF);
        KF || (KF = new Map, tF.set(pF, KF));
        let zF = KF.get(HF);
        zF || (zF = new Map, KF.set(HF, zF)), zF.set(oF, vF)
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
      setVertexBufferView(FF, jF) {
        this._vertexBufferViewMap.set(FF, jF)
      }
      setRemappedBufferView(FF, jF, pF) {
        this._remappedBufferView.set(FF, new Map), this._remappedBufferView.get(FF).set(jF, pF)
      }
      getRemappedBufferView(FF, jF) {
        return this._remappedBufferView.get(FF)?.get(jF)
      }
      getVertexAccessor(FF, jF, pF) {
        return this._vertexAccessorMap.get(FF)?.get(jF)?.get(pF)
      }
      setVertexAccessor(FF, jF, pF, HF) {
        let oF = this._vertexAccessorMap.get(FF);
        oF || (oF = new Map, this._vertexAccessorMap.set(FF, oF));
        let vF = oF.get(jF);
        vF || (vF = new Map, oF.set(jF, vF)), vF.set(pF, HF)
      }
      hasVertexColorAlpha(FF) {
        return this._vertexMapColorAlpha.get(FF) || !1
      }
      setHasVertexColorAlpha(FF, jF) {
        return this._vertexMapColorAlpha.set(FF, jF)
      }
      getMesh(FF) {
        return this._meshMap.get(FF)
      }
      setMesh(FF, jF) {
        this._meshMap.set(FF, jF)
      }
      bindMorphDataToMesh(FF, jF) {
        const pF = this._meshMorphTargetMap.get(FF) || [];
        this._meshMorphTargetMap.set(FF, pF), -1 === pF.indexOf(jF) && pF.push(jF)
      }
      getMorphTargetsFromMesh(FF) {
        return this._meshMorphTargetMap.get(FF)
      }
    }
    class aH {
      _ApplyExtension(FF, jF, pF, HF) {
        if (pF >= jF.length) return Promise.resolve(FF);
        const oF = HF(jF[pF], FF);
        return oF ? oF.then((async FF => FF ? await this._ApplyExtension(FF, jF, pF + 1, HF) : null)) : this._ApplyExtension(FF, jF, pF + 1, HF)
      }
      _ApplyExtensions(FF, jF) {
        const pF = [];
        for (const HF of aH._ExtensionNames) pF.push(this._extensions[HF]);
        return this._ApplyExtension(FF, pF, 0, jF)
      }
      _extensionsPostExportNodeAsync(FF, jF, pF, HF, oF) {
        return this._ApplyExtensions(jF, ((jF, vF) => jF.postExportNodeAsync && jF.postExportNodeAsync(FF, vF, pF, HF, oF, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(FF, jF, pF) {
        return this._ApplyExtensions(jF, ((jF, HF) => jF.postExportMaterialAsync && jF.postExportMaterialAsync(FF, HF, pF)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        return await Promise.all(aH._ExtensionNames.map((async oF => {
          const vF = this._extensions[oF];
          if (vF.postExportMaterialAdditionalTexturesAsync) {
            const oF = await vF.postExportMaterialAdditionalTexturesAsync(FF, jF, pF);
            HF.push(...oF)
          }
        }))), HF
      }
      _extensionsPostExportTextures(FF, jF, pF) {
        for (const HF of aH._ExtensionNames) {
          const oF = this._extensions[HF];
          oF.postExportTexture && oF.postExportTexture(FF, jF, pF)
        }
      }
      _extensionsPostExportMeshPrimitive(FF) {
        for (const jF of aH._ExtensionNames) {
          const pF = this._extensions[jF];
          pF.postExportMeshPrimitive && pF.postExportMeshPrimitive(FF, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const FF of aH._ExtensionNames) {
          const jF = this._extensions[FF];
          jF.preGenerateBinaryAsync && await jF.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(FF) {
        for (const jF of aH._ExtensionNames) {
          const pF = this._extensions[jF];
          pF.enabled && FF(pF)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((FF => {
          var jF, pF, HF;
          FF.wasUsed && ((jF = this._glTF).extensionsUsed || (jF.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(FF.name) && this._glTF.extensionsUsed.push(FF.name), FF.required && ((pF = this._glTF).extensionsRequired || (pF.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(FF.name) && this._glTF.extensionsRequired.push(FF.name)), (HF = this._glTF).extensions || (HF.extensions = {}), FF.onExporting && FF.onExporting())
        }))
      }
      _loadExtensions() {
        for (const FF of aH._ExtensionNames) {
          const jF = aH._ExtensionFactories[FF](this);
          this._extensions[FF] = jF
        }
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF.e.LastCreatedScene,
          jF = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${lF.d.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Mp(this), this._extensions = {}, this._bufferManager = new HH, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !FF) throw new Error("No scene available to export");
        this._babylonScene = FF, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: FF => FF?.hV?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...jF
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
      static RegisterExtension(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        aH.UnregisterExtension(FF) && oF.Tools.Warn(`Extension with the name ${FF} already exists`), aH._ExtensionFactories[FF] = jF;
        const HF = pF ?? 0;
        aH._ExtensionOrders[FF] = HF;
        let vF = aH._ExtensionNames.length;
        for (let oF = 0; oF < aH._ExtensionNames.length; oF++) {
          const FF = aH._ExtensionNames[oF];
          if (HF < aH._ExtensionOrders[FF]) {
            vF = oF;
            break
          }
        }
        aH._ExtensionNames.splice(vF, 0, FF)
      }
      static UnregisterExtension(FF) {
        if (!aH._ExtensionFactories[FF]) return !1;
        delete aH._ExtensionFactories[FF], delete aH._ExtensionOrders[FF];
        const jF = aH._ExtensionNames.indexOf(FF);
        return -1 !== jF && aH._ExtensionNames.splice(jF, 1), !0
      }
      _generateJSON(FF, jF, pF) {
        const HF = {
          byteLength: FF
        };
        return HF.byteLength && (this._glTF.buffers = [HF]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.CZ = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (HF.uri = jF + ".bin"), pF ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(FF) {
        const jF = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const pF = this._generateJSON(jF.byteLength, FF, !0),
          HF = new Blob([jF], {
            type: "application/octet-stream"
          }),
          oF = FF + ".gltf",
          vF = FF + ".bin",
          WF = new zF;
        if (WF.files[oF] = pF, WF.files[vF] = HF, this._imageData)
          for (const tF in this._imageData) WF.files[tF] = this._imageData[tF];
        return WF
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(FF) {
        const jF = FF % 4;
        return 0 === jF ? jF : 4 - jF
      }
      async generateGLBAsync(FF) {
        this._shouldUseGlb = !0;
        const jF = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const pF = this._generateJSON(jF.byteLength),
          HF = FF + ".glb";
        let oF, vF = pF.length;
        if ("undefined" !== typeof TextEncoder) {
          oF = (new TextEncoder).encode(pF), vF = oF.length
        }
        const WF = this._getPadding(vF),
          tF = this._getPadding(jF.byteLength),
          KF = 28 + vF + WF + jF.byteLength + tF,
          CF = new jH(KF);
        if (CF.writeUInt32(1179937895), CF.writeUInt32(2), CF.writeUInt32(KF), CF.writeUInt32(vF + WF), CF.writeUInt32(1313821514), oF) CF.writeTypedArray(oF);
        else {
          const FF = "_".charCodeAt(0);
          for (let jF = 0; jF < vF; ++jF) {
            const HF = pF.charCodeAt(jF);
            HF != pF.codePointAt(jF) ? CF.writeUInt8(FF) : CF.writeUInt8(HF)
          }
        }
        for (let zF = 0; zF < WF; ++zF) CF.writeUInt8(32);
        CF.writeUInt32(jF.byteLength + tF), CF.writeUInt32(5130562), CF.writeTypedArray(jF);
        for (let zF = 0; zF < tF; ++zF) CF.writeUInt8(0);
        const qF = new zF;
        return qF.files[HF] = new Blob([CF.getOutputData()], {
          type: "application/octet-stream"
        }), qF
      }
      _setNodeTransformation(FF, jF, pF) {
        if (jF.getPivotPoint().equalsWithEpsilon(Vp, xp.b) || oF.Tools.Warn("Pivot points are not supported in the glTF serializer"), !jF.position.equalsWithEpsilon(Vp, xp.b)) {
          const oF = HF.TmpVectors.wl[0].wT(jF.position);
          pF && Gp(oF), FF.translation = oF.RvF()
        }
        jF.Xq.equalsWithEpsilon(dp, xp.b) || (FF.scale = jF.Xq.RvF());
        const vF = jF.rotationQuaternion?.clone() || HF.Quaternion.FromEulerAngles(jF.rotation.x, jF.rotation.y, jF.rotation.z);
        vF.equalsWithEpsilon(Ep, xp.b) || (pF && Sp(vF), FF.rotation = vF.normalize().RvF())
      }
      _setCameraTransformation(FF, jF, pF) {
        const oF = HF.TmpVectors.wl[0],
          vF = HF.TmpVectors.Quaternion[0],
          WF = jF.getWorldMatrix();
        if (jF.parent) {
          const FF = jF.parent.getWorldMatrix().invertToRef(HF.TmpVectors.Matrix[0]);
          WF.multiplyToRef(FF, HF.TmpVectors.Matrix[1]).decompose(void 0, vF, oF)
        } else WF.decompose(void 0, vF, oF);
        oF.equalsWithEpsilon(Vp, xp.b) || (pF && Gp(oF), FF.translation = oF.RvF()), pF && Sp(vF), this._babylonScene.useRightHandedSystem || wp(vF), vF.equalsWithEpsilon(Ep, xp.b) || (FF.rotation = vF.RvF())
      }
      _listAvailableCameras() {
        for (const FF of this._babylonScene.cameras) {
          const jF = {
            type: FF.mode === oH.e.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (FF.name && (jF.name = FF.name), "perspective" === jF.type) jF.perspective = {
            aspectRatio: FF.Gl().getAspectRatio(FF),
            yfov: FF.fovMode === oH.e.FOVMODE_VERTICAL_FIXED ? FF.fov : FF.fov * FF.Gl().getAspectRatio(FF),
            znear: FF.minZ,
            zfar: FF.maxZ
          };
          else if ("orthographic" === jF.type) {
            const pF = FF.orthoLeft && FF.orthoRight ? .5 * (FF.orthoRight - FF.orthoLeft) : .5 * FF.Gl().getRenderWidth(),
              HF = FF.orthoBottom && FF.orthoTop ? .5 * (FF.orthoTop - FF.orthoBottom) : .5 * FF.Gl().getRenderHeight();
            jF.orthographic = {
              xmag: pF,
              ymag: HF,
              znear: FF.minZ,
              zfar: FF.maxZ
            }
          }
          this._camerasMap.set(FF, jF)
        }
      }
      _exportAndAssignCameras() {
        const FF = Array.from(this._camerasMap.values());
        for (const jF of FF) {
          const FF = this._nodesCameraMap.get(jF);
          if (void 0 !== FF) {
            this._cameras.push(jF);
            for (const jF of FF) jF.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const FF of this._babylonScene.skeletons) {
          if (FF.bones.length <= 0) continue;
          const jF = {
            joints: []
          };
          this._skinMap.set(FF, jF)
        }
      }
      _exportAndAssignSkeletons(FF) {
        for (const pF of this._babylonScene.skeletons) {
          if (pF.bones.length <= 0) continue;
          const vF = this._skinMap.get(pF);
          if (void 0 == vF) continue;
          const WF = {};
          let tF = -1;
          for (let FF = 0; FF < pF.bones.length; ++FF) {
            const jF = pF.bones[FF],
              HF = jF.getIndex() ?? FF; - 1 !== HF && (WF[HF] = jF, HF > tF && (tF = HF))
          }
          const KF = [];
          for (let pF = 0; pF <= tF; ++pF) {
            const tF = WF[pF],
              zF = tF.getTransformNode(),
              CF = zF ? this._nodeMap.get(zF) : void 0;
            if (void 0 === CF) {
              oF.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            vF.joints.push(CF);
            const qF = tF.getAbsoluteInverseBindMatrix().clone();
            FF.has(zF) && (jF = qF, fp.invertToRef(HF.TmpVectors.Matrix[0]).multiplyToRef(jF, jF).multiplyToRef(fp, jF)), KF.push(qF)
          }
          const zF = this._nodesSkinMap.get(vF);
          if (vF.joints.length > 0 && void 0 !== zF) {
            const FF = new Float32Array(16 * KF.length);
            KF.forEach(((jF, pF) => {
              FF.set(jF.m, 16 * pF)
            }));
            const jF = this._bufferManager.createBufferView(FF);
            this._accessors.push(this._bufferManager.createAccessor(jF, "MAT4", 5126, KF.length)), vF.inverseBindMatrices = this._accessors.length - 1, this._skins.push(vF);
            const pF = this._skins.length - 1;
            for (const HF of zF) HF.skin = pF
          }
        }
        var jF
      }
      async _exportSceneAsync() {
        const FF = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const jF = this._options.metadataSelector(this._babylonScene.metadata);
          jF && (FF.extras = jF)
        }
        const jF = new Array,
          pF = new Array,
          HF = new Array,
          oF = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let vF;
        if (oF && !this._options.includeCoordinateSystemConversionNodes)
          for (const zF of this._babylonScene.animationGroups)
            for (const FF of zF.targetedAnimations) {
              const jF = FF.target;
              jF instanceof qF.b && !jF.parent && (vF ?? (vF = new Set)).add(jF)
            }
        for (const zF of this._babylonScene.rootNodes) {
          const FF = zF.animations,
            WF = !!FF && FF.length > 0 || vF?.has(zF);
          oF && !this._options.includeCoordinateSystemConversionNodes && ap(zF, this._babylonScene.useRightHandedSystem) && !WF ? HF.push(...zF.getChildren()) : this._babylonScene.useRightHandedSystem ? jF.push(zF) : pF.push(zF)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const WF = new fH(!0, !1);
        FF.nodes.push(...await this._exportNodesAsync(pF, WF));
        const tF = new fH(!1, !1);
        FF.nodes.push(...await this._exportNodesAsync(jF, tF));
        const KF = new fH(!1, !0);
        FF.nodes.push(...await this._exportNodesAsync(HF, KF)), FF.nodes.length && this._scenes.push(FF), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(WF.getNodesSet()), this._babylonScene.animationGroups.length && gH._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, WF.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(FF) {
        return this._nodeMap.get(FF)
      }
      _getAnimationIndex(FF) {
        return this._animationGroupMap.get(FF)
      }
      _getCameraIndex(FF) {
        const jF = this._camerasMap.get(FF);
        if (!jF) return;
        const pF = this._cameras.indexOf(jF);
        return pF >= 0 ? pF : void 0
      }
      _getMaterialIndex(FF) {
        return this._materialMap.get(FF)
      }
      _getRootIndex(FF, jF) {
        switch (FF) {
          case "nodes":
            return this._getNodeIndex(jF);
          case "animations":
            return this._getAnimationIndex(jF);
          case "cameras":
            return this._getCameraIndex(jF);
          case "materials":
            return this._getMaterialIndex(jF);
          case "meshes": {
            const FF = this._getNodeIndex(jF);
            return void 0 === FF ? void 0 : this._nodes[FF]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(jF)?.index;
          case "images": {
            const FF = this._materialExporter.getTextureInfo(jF)?.index;
            if (void 0 === FF) return;
            const pF = this._textures[FF];
            for (const jF of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const FF = pF?.extensions?.[jF]?.source;
              if ("number" === typeof FF) return FF
            }
            return pF?.source
          }
          case "samplers": {
            const FF = this._materialExporter.getTextureInfo(jF)?.index;
            return void 0 === FF ? void 0 : this._textures[FF]?.sampler
          }
          case "skins": {
            const FF = this._skinMap.get(jF),
              pF = FF ? this._skins.indexOf(FF) : -1;
            return pF >= 0 ? pF : void 0
          }
          case "scenes":
            return jF === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(FF, jF, pF) {
        const HF = this._nodes[FF];
        if (!HF) throw new Error(`Cannot write ${jF}: glTF node ${FF} does not exist.`);
        HF.extensions || (HF.extensions = {}), HF.extensions[jF] = pF
      }
      _shouldExportNode(FF) {
        let jF = this._shouldExportNodeMap.get(FF);
        return void 0 === jF && (jF = this._options.shouldExportNode(FF), this._shouldExportNodeMap.set(FF, jF)), jF
      }
      async _exportNodesAsync(FF, jF) {
        const pF = new Array;
        this._exportBuffers(FF, jF);
        for (const HF of FF) await this._exportNodeAsync(HF, pF, jF);
        return pF
      }
      _collectBuffers(FF, jF, pF, HF, oF) {
        if (this._shouldExportNode(FF) && FF instanceof gF.d && FF.geometry) {
          const vF = FF.geometry.getVertexBuffers();
          if (vF)
            for (const HF in vF) {
              if (!Up(HF)) continue;
              const WF = vF[HF];
              oF.setHasVertexColorAlpha(WF, FF.hasVertexAlpha);
              const tF = WF._buffer,
                KF = jF.get(tF) || [];
              jF.set(tF, KF), -1 === KF.indexOf(WF) && KF.push(WF);
              const zF = pF.get(WF) || [];
              pF.set(WF, zF), -1 === zF.indexOf(FF) && zF.push(FF)
            }
          const WF = FF.morphTargetManager;
          if (WF)
            for (let jF = 0; jF < WF.numTargets; jF++) {
              const pF = WF.getTarget(jF),
                oF = HF.get(pF) || [];
              HF.set(pF, oF), -1 === oF.indexOf(FF) && oF.push(FF)
            }
        }
        for (const vF of FF.getChildren()) this._collectBuffers(vF, jF, pF, HF, oF)
      }
      _exportBuffers(FF, jF) {
        const pF = new Map,
          HF = new Map,
          oF = new Map;
        for (const tF of FF) this._collectBuffers(tF, pF, HF, oF, jF);
        const vF = Array.from(pF.keys());
        for (const tF of vF) {
          const FF = tF.getData();
          if (!FF) throw new Error("Buffer data is not available");
          const oF = pF.get(tF);
          if (!oF) continue;
          const vF = oF[0].byteStride;
          if (oF.some((FF => FF.byteStride !== vF))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const WF = kp(FF).slice();
          for (const jF of oF) {
            const FF = HF.get(jF),
              {
                byteOffset: pF,
                byteStride: oF,
                componentCount: vF,
                type: tF,
                count: KF,
                normalized: zF,
                kind: qF
              } = Bp(jF, FF);
            switch (qF) {
              case CF.f.NormalKind:
              case CF.f.TangentKind:
                (0, Tp.f)(WF, pF, oF, vF, tF, KF, zF, (FF => {
                  const jF = Math.sqrt(FF[0] * FF[0] + FF[1] * FF[1] + FF[2] * FF[2]);
                  if (jF > 0) {
                    const pF = 1 / jF;
                    FF[0] *= pF, FF[1] *= pF, FF[2] *= pF
                  }
                }));
                break;
              case CF.f.ColorKind: {
                const jF = FF.filter((FF => FF.material instanceof WH.StandardMaterial || null == FF.material)).length;
                if (0 == jF) break;
                if (jF != FF.length) {
                  mF.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                tF == CF.f.UNSIGNED_BYTE && mF.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const HF = new ZF.Color3,
                  qF = new ZF.b,
                  gF = this._babylonScene.Gl().useExactSrgbConversions;
                (0, Tp.f)(WF, pF, oF, vF, tF, KF, zF, (FF => {
                  3 === FF.length ? (HF.vq(FF, 0), HF.toLinearSpaceToRef(HF, gF), HF.toArray(FF, 0)) : (qF.vq(FF, 0), qF.toLinearSpaceToRef(qF, gF), qF.toArray(FF, 0))
                }))
              }
            }
          }
          if (jF.convertToRightHanded) {
            for (const FF of oF) {
              const jF = HF.get(FF),
                {
                  byteOffset: pF,
                  byteStride: oF,
                  componentCount: vF,
                  type: tF,
                  count: KF,
                  normalized: zF,
                  kind: qF
                } = Bp(FF, jF);
              switch (qF) {
                case CF.f.PositionKind:
                case CF.f.NormalKind:
                case CF.f.TangentKind:
                  (0, Tp.f)(WF, pF, oF, vF, tF, KF, zF, (FF => {
                    FF[0] = -FF[0]
                  }))
              }
            }
            jF.convertedToRightHandedBuffers.set(tF, WF)
          }
          const KF = this._bufferManager.createBufferView(WF, vF);
          jF.setVertexBufferView(tF, KF);
          const zF = new Map;
          for (const jF of oF) {
            const FF = HF.get(jF),
              {
                kind: pF,
                totalVertices: oF
              } = Bp(jF, FF);
            switch (pF) {
              case CF.f.MatricesIndicesKind:
              case CF.f.MatricesIndicesExtraKind:
                if (jF.type == CF.f.FLOAT) {
                  const FF = jF.getFloatData(oF);
                  null !== FF && zF.set(jF, FF)
                }
            }
          }
          0 !== zF.size && mF.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const qF = Array.from(zF.keys());
          for (const pF of qF) {
            const FF = zF.get(pF);
            if (!FF) continue;
            const HF = FF.some((FF => FF >= 256)),
              oF = new(HF ? Uint16Array : Uint8Array)(FF.length);
            for (let jF = 0; jF < FF.length; jF++) oF[jF] = FF[jF];
            const vF = this._bufferManager.createBufferView(oF, 4 * (HF ? 2 : 1));
            jF.setRemappedBufferView(tF, pF, vF)
          }
        }
        const WF = Array.from(oF.keys());
        for (const tF of WF) {
          const FF = oF.get(tF);
          if (!FF) continue;
          const pF = iH(tF, FF[0], this._bufferManager, this._bufferViews, this._accessors, jF.convertToRightHanded);
          for (const HF of FF) jF.bindMorphDataToMesh(HF, pF)
        }
      }
      async _exportNodeAsync(FF, jF, pF) {
        let HF = this._nodeMap.get(FF);
        if (void 0 !== HF) return void(jF.includes(HF) || jF.push(HF));
        const oF = await this._createNodeAsync(FF, pF);
        if (oF) {
          HF = this._nodes.length, this._nodes.push(oF), this._nodeMap.set(FF, HF), pF.pushExportedNode(FF), jF.push(HF);
          const vF = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            WF = [];
          this._babylonScene.animationGroups.length || (gH._CreateMorphTargetAnimationFromMorphTargetAnimations(FF, vF, WF, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, pF.convertToRightHanded, this._options.shouldExportAnimation), FF.animations.length && gH._CreateNodeAnimationFromNodeAnimations(FF, vF, WF, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, pF.convertToRightHanded, this._options.shouldExportAnimation)), vF.channels.length && vF.samplers.length && this._animations.push(vF), WF.forEach((FF => {
            FF.channels.length && FF.samplers.length && this._animations.push(FF)
          }))
        }
        const vF = oF ? [] : jF;
        for (const WF of FF.getChildren()) await this._exportNodeAsync(WF, vF, pF);
        oF && vF.length && (oF.children = vF)
      }
      async _createNodeAsync(FF, jF) {
        if (!this._shouldExportNode(FF)) return null;
        const pF = {};
        if (FF.name && (pF.name = FF.name), FF.metadata) {
          const jF = this._options.metadataSelector(FF.metadata);
          jF && (pF.extras = jF)
        }
        if (FF instanceof qF.b && (this._setNodeTransformation(pF, FF, jF.convertToRightHanded), FF instanceof gF.d)) {
          const HF = FF instanceof iF.e ? FF.AKF : FF;
          if (HF.hY && HF.hY.length > 0 && (pF.mesh = await this._exportMeshAsync(HF, jF)), FF.skeleton) {
            const jF = this._skinMap.get(FF.skeleton);
            void 0 !== jF && (void 0 === this._nodesSkinMap.get(jF) && this._nodesSkinMap.set(jF, []), this._nodesSkinMap.get(jF)?.push(pF))
          }
        }
        if (FF instanceof Lp.h) {
          const HF = this._camerasMap.get(FF);
          if (HF) {
            void 0 === this._nodesCameraMap.get(HF) && this._nodesCameraMap.set(HF, []), this._setCameraTransformation(pF, FF, jF.convertToRightHanded);
            const oF = FF.parent;
            if (null !== oF && rp(FF, oF)) {
              const FF = this._nodeMap.get(oF);
              if (void 0 !== FF) {
                const jF = this._nodes[FF];
                return cp(pF, jF), this._nodesCameraMap.get(HF)?.push(jF), null
              }
            }
            this._nodesCameraMap.get(HF)?.push(pF)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", pF, FF, this._nodeMap, jF.convertToRightHanded) ? pF : (mF.e.Warn(`Not exporting node ${FF.name}`), null)
      }
      _exportIndices(FF, jF, pF, HF, oF, WF, tF, KF, zF) {
        let CF = null;
        zF.mode = function(FF) {
          switch (FF) {
            case vF.d.TriangleFillMode:
              return 4;
            case vF.d.TriangleStripDrawMode:
              return 5;
            case vF.d.TriangleFanDrawMode:
              return 6;
            case vF.d.PointListDrawMode:
            case vF.d.PointFillMode:
              return 0;
            case vF.d.LineLoopDrawMode:
              return 2;
            case vF.d.LineListDrawMode:
              return 1;
            case vF.d.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${FF}`)
        }(WF);
        const qF = tF !== vF.d.CounterClockWiseSideOrientation && function(FF) {
          switch (FF) {
            case vF.d.TriangleFillMode:
            case vF.d.TriangleStripDrawMode:
            case vF.d.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(WF);
        if (qF) {
          if (WF === vF.d.TriangleStripDrawMode || WF === vF.d.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const tF = jF ? new Uint32Array(HF) : new Uint16Array(HF);
          if (FF)
            for (let jF = 0; jF + 2 < HF; jF += 3) tF[jF] = FF[pF + jF] + oF, tF[jF + 1] = FF[pF + jF + 2] + oF, tF[jF + 2] = FF[pF + jF + 1] + oF;
          else
            for (let FF = 0; FF + 2 < HF; FF += 3) tF[FF] = FF, tF[FF + 1] = FF + 2, tF[FF + 2] = FF + 1;
          CF = tF
        } else if (FF && 0 !== oF) {
          const vF = jF ? new Uint32Array(HF) : new Uint16Array(HF);
          for (let jF = 0; jF < HF; jF++) vF[jF] = FF[pF + jF] + oF;
          CF = vF
        } else FF && (CF = function(FF, jF, pF, HF) {
          let oF = FF;
          return 0 === jF && pF === FF.length || (oF = Array.isArray(FF) ? FF.slice(jF, jF + pF) : FF.subarray(jF, jF + pF)), oF instanceof Int32Array ? new Uint32Array(oF.buffer, oF.byteOffset, oF.length) : Array.isArray(oF) ? HF ? new Uint32Array(oF) : new Uint16Array(oF) : oF
        }(FF, pF, HF, jF));
        if (CF) {
          let vF = KF.getIndicesAccessor(FF, pF, HF, oF, qF);
          if (void 0 === vF) {
            const WF = this._bufferManager.createBufferView(CF),
              tF = jF ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(WF, "SCALAR", tF, HF, 0)), vF = this._accessors.length - 1, KF.setIndicesAccessor(FF, pF, HF, oF, qF, vF)
          }
          zF.indices = vF
        }
      }
      _exportVertexBuffer(FF, jF, pF, HF, oF, vF) {
        const WF = FF.getKind();
        if (!Up(WF)) return;
        if (WF.startsWith("uv") && !this._options.exportUnusedUVs && (!jF || !this._materialNeedsUVsSet.has(jF))) return;
        let tF = oF.getVertexAccessor(FF, pF, HF);
        if (void 0 === tF) {
          const jF = oF.convertedToRightHandedBuffers.get(FF._buffer) || FF._buffer.getData(),
            vF = WF === CF.f.PositionKind ? function(FF, jF, pF, HF) {
              const {
                byteOffset: oF,
                byteStride: vF,
                type: WF,
                normalized: tF
              } = jF, KF = jF.getSize(), zF = new Array(KF).fill(1 / 0), CF = new Array(KF).fill(-1 / 0);
              return (0, Tp.f)(FF, oF + pF * vF, vF, KF, WF, HF * KF, tF, (FF => {
                for (let jF = 0; jF < KF; jF++) zF[jF] = Math.min(zF[jF], FF[jF]), CF[jF] = Math.max(CF[jF], FF[jF])
              })), {
                min: zF,
                max: CF
              }
            }(jF, FF, pF, HF) : void 0,
            KF = (WF === CF.f.MatricesIndicesKind || WF === CF.f.MatricesIndicesExtraKind) && FF.type === CF.f.FLOAT,
            zF = KF ? CF.f.UNSIGNED_BYTE : FF.type,
            qF = KF ? void 0 : FF.normalized,
            gF = KF ? oF.getRemappedBufferView(FF._buffer, FF) : oF.getVertexBufferView(FF._buffer),
            iF = FF.byteOffset + pF * FF.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(gF, function(FF, jF) {
            if (FF == CF.f.ColorKind) return jF ? "VEC4" : "VEC3";
            switch (FF) {
              case CF.f.PositionKind:
              case CF.f.NormalKind:
                return "VEC3";
              case CF.f.TangentKind:
              case CF.f.MatricesIndicesKind:
              case CF.f.MatricesIndicesExtraKind:
              case CF.f.MatricesWeightsKind:
              case CF.f.MatricesWeightsExtraKind:
                return "VEC4";
              case CF.f.UVKind:
              case CF.f.UV2Kind:
              case CF.f.UV3Kind:
              case CF.f.UV4Kind:
              case CF.f.UV5Kind:
              case CF.f.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${FF}`)
          }(WF, oF.hasVertexColorAlpha(FF)), zF, HF, iF, vF, qF)), tF = this._accessors.length - 1, oF.setVertexAccessor(FF, pF, HF, tF)
        }
        vF.attributes[function(FF) {
          switch (FF) {
            case CF.f.PositionKind:
              return "POSITION";
            case CF.f.NormalKind:
              return "NORMAL";
            case CF.f.TangentKind:
              return "TANGENT";
            case CF.f.ColorKind:
              return "COLOR_0";
            case CF.f.UVKind:
              return "TEXCOORD_0";
            case CF.f.UV2Kind:
              return "TEXCOORD_1";
            case CF.f.UV3Kind:
              return "TEXCOORD_2";
            case CF.f.UV4Kind:
              return "TEXCOORD_3";
            case CF.f.UV5Kind:
              return "TEXCOORD_4";
            case CF.f.UV6Kind:
              return "TEXCOORD_5";
            case CF.f.MatricesIndicesKind:
              return "JOINTS_0";
            case CF.f.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case CF.f.MatricesWeightsKind:
              return "WEIGHTS_0";
            case CF.f.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${FF}`)
        }(WF)] = tF
      }
      async _exportMaterialAsync(FF, jF, pF, HF) {
        let oF = this._materialMap.get(FF);
        if (void 0 === oF) {
          const HF = jF && Object.keys(jF).some((FF => FF.startsWith("uv")));
          if ((FF = FF instanceof vH.d ? FF.ujF[pF.materialIndex] : FF) instanceof bj) oF = await this._materialExporter.exportPBRMaterialAsync(FF, HF);
          else if (FF instanceof WH.StandardMaterial) oF = await this._materialExporter.exportStandardMaterialAsync(FF, HF);
          else {
            if (!(FF instanceof Pj)) return void mF.e.Warn(`Unsupported material '${FF.name}' with type ${FF.getClassName()}`);
            oF = await this._materialExporter.exportOpenPBRMaterialAsync(FF, HF)
          }
          this._materialMap.set(FF, oF)
        }
        HF.material = oF
      }
      async _exportMeshAsync(FF, jF) {
        let pF = jF.getMesh(FF);
        if (void 0 !== pF) return pF;
        const HF = {
          primitives: []
        };
        pF = this._meshes.length, this._meshes.push(HF), jF.setMesh(FF, pF);
        const oF = FF.isUnIndexed ? null : FF.DvF(),
          WF = FF.geometry?.getVertexBuffers(),
          tF = jF.getMorphTargetsFromMesh(FF),
          KF = FF instanceof lH.c,
          zF = FF instanceof xH,
          CF = FF.hY;
        if (WF && CF && CF.length > 0)
          for (const qF of CF) {
            const pF = {
                attributes: {}
              },
              CF = qF.rl() || this._babylonScene.defaultMaterial;
            if (zF) {
              const jF = {
                  name: CF.name
                },
                HF = FF,
                oF = ZF.Color3.White(),
                vF = HF.material?.alpha ?? 1,
                WF = HF.greasedLineMaterial?.color ?? oF;
              (!WF.equalsWithEpsilon(oF, xp.b) || vF < 1) && (jF.pbrMetallicRoughness = {
                baseColorFactor: [...WF.RvF(), vF]
              }), this._materials.push(jF), pF.material = this._materials.length - 1
            } else if (KF) {
              const jF = {
                  name: CF.name
                },
                HF = FF;
              (!HF.color.equalsWithEpsilon(ZF.Color3.White(), xp.b) || HF.alpha < 1) && (jF.pbrMetallicRoughness = {
                baseColorFactor: [...HF.color.RvF(), HF.alpha]
              }), this._materials.push(jF), pF.material = this._materials.length - 1
            } else await this._exportMaterialAsync(CF, WF, qF, pF);
            const gF = KF || zF ? vF.d.LineListDrawMode : FF.overrideRenderingFillMode ?? CF.fillMode;
            let iF = CF._getEffectiveOrientation(FF);
            jF.wasAddedByNoopNode && !FF.TE().useRightHandedSystem && (iF = iF === vF.d.ClockWiseSideOrientation ? vF.d.CounterClockWiseSideOrientation : vF.d.ClockWiseSideOrientation), this._exportIndices(oF, oF ? (0, Tp.d)(oF, qF.indexCount, qF.indexStart, qF.verticesStart) : qF.verticesCount > 65535, oF ? qF.indexStart : qF.verticesStart, oF ? qF.indexCount : qF.verticesCount, -qF.verticesStart, gF, iF, jF, pF);
            for (const FF of Object.values(WF)) this._exportVertexBuffer(FF, CF, qF.verticesStart, qF.verticesCount, jF, pF);
            if (tF) {
              pF.targets = [];
              for (const FF of tF) pF.targets.push(FF.attributes)
            }
            HF.primitives.push(pF), this._extensionsPostExportMeshPrimitive(pF)
          }
        if (tF) {
          HF.weights = [], HF.extras || (HF.extras = {}), HF.extras.targetNames = [];
          for (const FF of tF) HF.weights.push(FF.influence), HF.extras.targetNames.push(FF.name)
        }
        return pF
      }
    }
    aH._ExtensionNames = new Array, aH._ExtensionFactories = {}, aH._ExtensionOrders = {};
    class VH {
      static async GLTFAsync(FF, jF, pF) {
        pF && pF.exportWithoutWaitingForScene || await FF.whenReadyAsync();
        const HF = new aH(FF, pF),
          oF = await HF.generateGLTFAsync(jF.replace(/\.[^/.]+$/, ""));
        return HF.dispose(), oF
      }
      static async GLBAsync(FF, jF, pF) {
        pF && pF.exportWithoutWaitingForScene || await FF.whenReadyAsync();
        const HF = new aH(FF, pF),
          oF = await HF.generateGLBAsync(jF.replace(/\.[^/.]+$/, ""));
        return HF.dispose(), oF
      }
    }
    const EH = "EXT_mesh_gpu_instancing";

    function dH(FF, jF) {
      const pF = new Float32Array(3 * jF);
      for (let HF = 0; HF < jF; HF++) pF[3 * HF + 0] = FF[4 * HF + 0], pF[3 * HF + 1] = FF[4 * HF + 1], pF[3 * HF + 2] = FF[4 * HF + 2];
      return pF
    }
    class nH {
      constructor(FF) {
        this.name = EH, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(FF, jF, pF, HF, oF, vF) {
        return await new Promise((FF => {
          if (jF && pF instanceof OH.b && pF.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const FF = dF.q.Zero(),
              HF = dF.f.Identity(),
              WF = dF.q.One(),
              tF = pF.thinInstanceGetWorldMatrices(),
              KF = dF.m.wl[2],
              zF = dF.m.Quaternion[1],
              CF = dF.m.wl[3];
            let qF = !1,
              gF = !1,
              iF = !1;
            const lF = new Float32Array(3 * pF.TjF),
              sF = new Float32Array(4 * pF.TjF),
              ZF = new Float32Array(3 * pF.TjF);
            let yF = 0;
            for (const jF of tF) jF.decompose(CF, zF, KF), oF && (Gp(KF), Sp(zF)), lF.set(KF.RvF(), 3 * yF), sF.set(zF.normalize().RvF(), 4 * yF), ZF.set(CF.RvF(), 3 * yF), qF = qF || !KF.equalsWithEpsilon(FF), gF = gF || !zF.equalsWithEpsilon(HF), iF = iF || !CF.equalsWithEpsilon(WF), yF++;
            const JF = {
              attributes: {}
            };
            qF && (JF.attributes.TRANSLATION = this._buildAccessor(lF, "VEC3", pF.TjF, vF)), gF && (JF.attributes.ROTATION = this._buildAccessor(sF, "VEC4", pF.TjF, vF)), iF && (JF.attributes.SCALE = this._buildAccessor(ZF, "VEC3", pF.TjF, vF));
            let RF = pF._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (RF) {
              const FF = pF.TjF,
                jF = "VEC3";
              pF.hasVertexAlpha && RF.length === 4 * FF ? (this._instanceColorWarned || (mF.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), RF = dH(RF, FF)) : RF.length === 4 * FF && (RF = dH(RF, FF)), RF.length === 3 * FF && (JF.attributes._COLOR_0 = this._buildAccessor(RF, jF, FF, vF))
            }
            jF.extensions = jF.extensions || {}, jF.extensions[EH] = JF
          }
          FF(jF)
        }))
      }
      _buildAccessor(FF, jF, pF, HF) {
        const oF = HF.createBufferView(FF),
          vF = HF.createAccessor(oF, jF, 5126, pF);
        return this._exporter._accessors.push(vF), this._exporter._accessors.length - 1
      }
    }
    let BH = !1;

    function AH() {
      BH || (BH = !0, aH.RegisterExtension(EH, (FF => new nH(FF))))
    }
    pF(43255);
    AH();
    var UH = pF(55242);

    function eH(FF, jF, pF, HF) {
      const oF = FF;
      let vF = null,
        WF = null,
        tF = null,
        KF = null;
      const zF = {},
        CF = jF.find((FF => "POSITION" === FF.dracoName));
      if (!CF) throw new Error("Draco: Missing position attribute for encoding.");
      if (!pF) {
        const FF = CF.data.length / CF.size;
        pF = new(FF > 65535 ? Uint32Array : Uint16Array)(FF);
        for (let jF = 0; jF < FF; jF++) pF[jF] = jF
      }
      try {
        vF = new oF.Encoder, WF = new oF.MeshBuilder, tF = new oF.Mesh, WF.AddFacesToMesh(tF, pF.length / 3, pF);
        const FF = new Map([
          [Float32Array, (FF, jF, pF, HF, oF, vF) => FF.AddFloatAttribute(jF, pF, HF, oF, vF)],
          [Uint32Array, (FF, jF, pF, HF, oF, vF) => FF.AddUInt32Attribute(jF, pF, HF, oF, vF)],
          [Uint16Array, (FF, jF, pF, HF, oF, vF) => FF.AddUInt16Attribute(jF, pF, HF, oF, vF)],
          [Uint8Array, (FF, jF, pF, HF, oF, vF) => FF.AddUInt8Attribute(jF, pF, HF, oF, vF)],
          [Int32Array, (FF, jF, pF, HF, oF, vF) => FF.AddInt32Attribute(jF, pF, HF, oF, vF)],
          [Int16Array, (FF, jF, pF, HF, oF, vF) => FF.AddInt16Attribute(jF, pF, HF, oF, vF)],
          [Int8Array, (FF, jF, pF, HF, oF, vF) => FF.AddInt8Attribute(jF, pF, HF, oF, vF)]
        ]);
        for (const pF of jF) {
          pF.data instanceof Uint8ClampedArray && (pF.data = new Uint8Array(pF.data));
          const jF = FF.get(pF.data.constructor),
            KF = pF.data.length / pF.size;
          zF[pF.kind] = jF(WF, tF, oF[pF.dracoName], KF, pF.size, pF.data), HF.quantizationBits && HF.quantizationBits[pF.dracoName] && vF.SetAttributeQuantization(oF[pF.dracoName], HF.quantizationBits[pF.dracoName])
        }
        HF.method && vF.SetEncodingMethod(oF[HF.method]), void 0 !== HF.encodeSpeed && void 0 !== HF.decodeSpeed && vF.SetSpeedOptions(HF.encodeSpeed, HF.decodeSpeed), KF = new oF.DracoInt8Array;
        const CF = vF.EncodeMeshToDracoBuffer(tF, KF);
        if (CF <= 0) throw new Error("Draco: Failed to encode.");
        const qF = new Int8Array(CF);
        for (let jF = 0; jF < CF; jF++) qF[jF] = KF.GetValue(jF);
        return {
          data: qF,
          attributeIds: zF
        }
      } finally {
        tF && oF.destroy(tF), WF && oF.destroy(WF), vF && oF.destroy(vF), KF && oF.destroy(KF)
      }
    }

    function GH() {
      let FF;
      onmessage = jF => {
        const pF = jF.data;
        switch (pF.id) {
          case "init": {
            pF.url && importScripts(pF.url);
            const jF = pF.wasmBinary ? {
              wasmBinary: pF.wasmBinary
            } : {};
            FF = DracoEncoderModule(jF), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!FF) throw new Error("Draco: Encoder module is not available.");
            FF.then((FF => {
              const jF = eH(FF, pF.attributes, pF.indices, pF.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: jF
              }, jF ? [jF.data.buffer] : void 0)
            })).catch((FF => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: FF.message
              })
            }))
        }
      }
    }
    class SH {
      constructor(FF) {
        if (FF.workerPool) return void(this._workerPoolPromise = Promise.resolve(FF.workerPool));
        const jF = FF.wasmBinary,
          pF = FF.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          HF = pF && "function" === typeof Worker && "function" === typeof URL,
          oF = HF || !FF.jsModule,
          vF = FF.wasmUrl && FF.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: oF ? Yj.l.GetBabylonScriptURL(FF.wasmUrl, !0) : "",
            wasmBinaryPromise: jF ? Promise.resolve(jF) : Yj.l.LoadFileAsync(Yj.l.GetBabylonScriptURL(FF.wasmBinaryUrl, !0))
          } : {
            url: oF ? Yj.l.GetBabylonScriptURL(FF.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        HF ? this._workerPoolPromise = vF.wasmBinaryPromise.then((FF => {
          const jF = this._getWorkerContent(),
            HF = URL.createObjectURL(new Blob([jF], {
              type: "application/javascript"
            }));
          return new UH.e(pF, (() => async function(FF, jF, pF) {
            return await new Promise(((HF, oF) => {
              const vF = jF => {
                  FF.removeEventListener("error", vF), FF.removeEventListener("message", WF), oF(jF)
                },
                WF = jF => {
                  "initDone" === jF.data.id && (FF.removeEventListener("error", vF), FF.removeEventListener("message", WF), HF(FF))
                };
              if (FF.addEventListener("error", vF), FF.addEventListener("message", WF), jF) {
                const HF = jF.slice(0);
                FF.postMessage({
                  id: "init",
                  url: pF,
                  wasmBinary: HF
                }, [HF])
              } else FF.postMessage({
                id: "init",
                url: pF
              })
            }))
          }(new Worker(HF), FF, vF.url)))
        })) : this._modulePromise = vF.wasmBinaryPromise.then((async jF => {
          if (!this._isModuleAvailable() && !FF.jsModule) {
            if (!vF.url) throw new Error("Draco codec module is not available");
            await Yj.l.LoadBabylonScriptAsync(vF.url)
          }
          return await this._createModuleAsync(jF, FF.jsModule)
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

    function wH() {
      const FF = FF => !!FF && "object" === typeof FF;
      for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
      return pF.reduce(((jF, pF) => {
        const HF = Object.keys(pF);
        for (const oF of HF) {
          const HF = jF[oF],
            vF = pF[oF];
          Array.isArray(HF) && Array.isArray(vF) ? jF[oF] = HF.concat(vF) : FF(HF) && FF(vF) ? jF[oF] = wH(HF, vF) : jF[oF] = vF
        }
        return jF
      }), {})
    }

    function cH(FF) {
      return FF === nF.j.PositionKind ? "POSITION" : FF === nF.j.NormalKind ? "NORMAL" : FF === nF.j.ColorKind ? "COLOR" : FF.startsWith(nF.j.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const uH = {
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
    class rH extends SH {
      static get DefaultAvailable() {
        return !!((FF = rH.DefaultConfiguration).wasmUrl && (FF.wasmBinary || FF.wasmBinaryUrl) && "object" === typeof WebAssembly || FF.fallbackUrl);
        var FF
      }
      static get Default() {
        return rH._Default ?? (rH._Default = new rH), rH._Default
      }
      static ResetDefault(FF) {
        rH._Default && (FF || rH._Default.dispose(), rH._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(FF, jF) {
        return {
          module: await (jF || DracoEncoderModule)({
            wasmBinary: FF
          })
        }
      }
      _getWorkerContent() {
        return `${eH}(${GH})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rH.DefaultConfiguration)
      }
      async _encodeAsync(FF, jF, pF) {
        const HF = pF ? wH(uH, pF) : uH;
        if (this._workerPoolPromise) {
          const pF = await this._workerPoolPromise;
          return await new Promise(((oF, vF) => {
            pF.push(((pF, WF) => {
              const tF = FF => {
                  pF.removeEventListener("error", tF), pF.removeEventListener("message", KF), vF(FF), WF()
                },
                KF = FF => {
                  "encodeMeshSuccess" === FF.data.id ? (pF.removeEventListener("error", tF), pF.removeEventListener("message", KF), oF(FF.data.encodedMeshData), WF()) : "encodeMeshError" === FF.data.id && (pF.removeEventListener("error", tF), pF.removeEventListener("message", KF), vF(new Error(FF.data.errorMessage)), WF())
                };
              pF.addEventListener("error", tF), pF.addEventListener("message", KF);
              const zF = [];
              for (const jF of FF) zF.push(jF.data.buffer);
              jF && zF.push(jF.buffer), pF.postMessage({
                id: "encodeMesh",
                attributes: FF,
                indices: jF,
                options: HF
              }, zF)
            }))
          }))
        }
        if (this._modulePromise) {
          return eH((await this._modulePromise).module, FF, jF, HF)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(FF, jF) {
        if (0 == FF.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        FF instanceof OH.b && FF.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === jF?.method && (mF.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), jF.method = "MESH_SEQUENTIAL_ENCODING");
        const pF = function(FF) {
            let jF = FF.DvF(void 0, !0);
            return !jF || jF instanceof Uint32Array || jF instanceof Uint16Array || (jF = ((0, Tp.d)(jF, jF.length) ? Uint32Array : Uint16Array).from(jF)), jF
          }(FF),
          HF = function(FF, jF) {
            const pF = [];
            for (const HF of FF.getVerticesDataKinds()) {
              if (jF?.includes(HF)) {
                if (HF === nF.j.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const oF = FF.getVertexBuffer(HF),
                vF = oF.getSize(),
                WF = (0, Tp.s)(oF.getData(), vF, oF.type, oF.byteOffset, oF.byteStride, FF.getTotalVertices(), !0);
              pF.push({
                kind: HF,
                dracoName: cH(HF),
                size: vF,
                data: WF
              })
            }
            return pF
          }(FF, jF?.excludedAttributes);
        return await this._encodeAsync(HF, pF, jF)
      }
    }
    rH.DefaultConfiguration = {
      wasmUrl: `${Yj.l._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${Yj.l._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${Yj.l._DefaultCdnUrl}/draco_encoder.js`
    }, rH._Default = null;
    const kH = "KHR_draco_mesh_compression";
    class PH {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = kH, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === FF.options.meshCompressionMethod && rH.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(FF, jF, pF) {
        if (!this.enabled) return;
        if (4 !== FF.mode && 5 !== FF.mode) return void mF.e.Warn("Cannot compress primitive with mode " + FF.mode + ".");
        const HF = [],
          oF = [];
        let vF = null;
        if (void 0 !== FF.indices) {
          const WF = pF[FF.indices],
            tF = jF.getBufferView(WF);
          vF = jF.getData(tF).slice(), HF.push(tF), oF.push(WF)
        }
        const WF = [];
        for (const [CF, qF] of Object.entries(FF.attributes)) {
          const FF = pF[qF],
            vF = jF.getBufferView(FF),
            KF = Ap(FF.type),
            zF = (0, Tp.s)(jF.getData(vF), KF, FF.componentType, FF.byteOffset || 0, vF.byteStride || (0, Tp.o)(FF.componentType) * KF, FF.count, !0);
          WF.push({
            kind: CF,
            dracoName: (tF = CF, "POSITION" === tF ? "POSITION" : "NORMAL" === tF ? "NORMAL" : tF.startsWith("COLOR") ? "COLOR" : tF.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Ap(FF.type),
            data: zF
          }), HF.push(vF), oF.push(FF)
        }
        var tF;
        const KF = {
            method: FF.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          zF = rH.Default._encodeAsync(WF, vF, KF).then((pF => {
            const vF = {
                bufferView: -1,
                attributes: pF.attributeIds
              },
              WF = jF.createBufferView(pF.data);
            jF.setBufferView(vF, WF);
            for (const FF of HF) this._bufferViewsUsed.add(FF);
            for (const FF of oF) this._accessorsUsed.add(FF);
            FF.extensions || (FF.extensions = {}), FF.extensions[kH] = vF
          })).catch((FF => {
            mF.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + FF.message)
          }));
        this._encodePromises.push(zF), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(FF) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((jF => {
          FF.getPropertiesWithBufferView(jF).every((FF => this._accessorsUsed.has(FF))) && FF.removeBufferView(jF)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let NH = !1;

    function Fo() {
      NH || (NH = !0, aH.RegisterExtension(kH, (FF => new PH(FF))))
    }
    Fo();
    var jo = pF(54969);
    const po = "KHR_lights_punctual",
      Ho = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      oo = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      vo = dF.q.Backward();
    class Wo {
      constructor(FF) {
        this.name = po, this.enabled = !0, this.required = !1, this._exporter = FF
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[po] = this._lights
      }
      async postExportNodeAsync(FF, jF, pF, HF, oF) {
        return await new Promise((vF => {
          if (!(pF instanceof qH.d)) return void vF(jF);
          const WF = pF.getTypeID() == qH.d.LIGHTTYPEID_POINTLIGHT ? "point" : pF.getTypeID() == qH.d.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : pF.getTypeID() == qH.d.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!WF || !(pF instanceof jo.b)) return mF.e.Warn(`${FF}: Light ${pF.name} is not supported in ${po}`), void vF(jF);
          if (pF.falloffType !== qH.d.FALLOFF_GLTF && mF.e.Warn(`${FF}: Light falloff for ${pF.name} does not match the ${po} specification!`), !pF.position.wKF(0, 0, 0)) {
            const FF = dF.m.wl[0].wT(pF.position);
            oF && Gp(FF), jF.translation = FF.RvF()
          }
          if ("point" !== WF) {
            const FF = pF.direction.normalizeToRef(dF.m.wl[0]);
            oF && Gp(FF);
            const HF = dF.f.FromUnitVectorsToRef(vo, FF, dF.m.Quaternion[0]);
            dF.f.IsIdentity(HF) || (jF.rotation = HF.RvF())
          }
          const tF = {
            type: WF,
            name: pF.name,
            color: pF.diffuse.RvF(),
            intensity: pF.intensity,
            range: pF.range
          };
          if (Pp(tF, Ho), "spot" === WF) {
            const FF = pF;
            tF.spot = {
              innerConeAngle: FF.innerAngle / 2,
              outerConeAngle: FF.angle / 2
            }, Pp(tF.spot, oo)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(tF);
          const KF = {
              light: this._lights.lights.length - 1
            },
            zF = pF.parent;
          if (zF && rp(pF, zF)) {
            const FF = HF.get(zF);
            if (FF) {
              const pF = this._exporter._nodes[FF];
              return cp(jF, pF), pF.extensions || (pF.extensions = {}), pF.extensions[po] = KF, void vF(null)
            }
          }
          jF.extensions || (jF.extensions = {}), jF.extensions[po] = KF, vF(jF)
        }))
      }
    }
    let to = !1;

    function Ko() {
      to || (to = !0, aH.RegisterExtension(po, (FF => new Wo(FF))))
    }
    Ko();
    const zo = "KHR_interactivity";
    class Co {
      constructor(FF) {
        this._exporter = FF, this.name = zo, this.enabled = !!FF.options.khrInteractivity, this.required = FF.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var FF, jF, pF;
        const HF = this._exporter.options.khrInteractivity;
        if (!HF) return;
        const oF = HF.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: FF => this._exporter._getNodeIndex(FF),
          getAnimationIndex: FF => this._exporter._getAnimationIndex(FF),
          getCameraIndex: FF => this._exporter._getCameraIndex(FF),
          getMaterialIndex: FF => this._exporter._getMaterialIndex(FF),
          getRootIndex: (FF, jF) => this._exporter._getRootIndex(FF, jF),
          setNodeExtension: (FF, jF, pF) => this._exporter._setNodeExtension(FF, jF, pF)
        });
        this._exporter._glTF.extensions[zo] = oF;
        for (const vF of HF.additionalExtensionsUsed)(FF = this._exporter._glTF).extensionsUsed || (FF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(vF) && this._exporter._glTF.extensionsUsed.push(vF);
        for (const vF of HF.additionalExtensionsRequired)(jF = this._exporter._glTF).extensionsUsed || (jF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(vF) && this._exporter._glTF.extensionsUsed.push(vF), (pF = this._exporter._glTF).extensionsRequired || (pF.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(vF) && this._exporter._glTF.extensionsRequired.push(vF)
      }
    }
    let qo = !1;

    function go() {
      qo || (qo = !0, aH.RegisterExtension(zo, (FF => new Co(FF)), 200))
    }
    go();
    const io = "EXT_lights_area",
      so = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      Zo = {
        aspect: 1
      },
      yo = dF.q.Backward();
    class Jo {
      constructor(FF) {
        this.name = io, this.enabled = !0, this.required = !1, this._exporter = FF
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[io] = this._lights
      }
      async postExportNodeAsync(FF, jF, pF, HF, oF) {
        return await new Promise((vF => {
          if (!(pF instanceof qH.d)) return void vF(jF);
          const WF = pF.getTypeID() == qH.d.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!WF) return mF.e.Warn(`${FF}: Light ${pF.name} is not supported in ${io}`), void vF(jF);
          const tF = pF;
          if (tF.falloffType !== qH.d.FALLOFF_GLTF && mF.e.Warn(`${FF}: Light falloff for ${pF.name} does not match the ${io} specification!`), !tF.position.wKF(0, 0, 0)) {
            const FF = dF.m.wl[0].wT(tF.position);
            oF && Gp(FF), jF.translation = FF.RvF()
          }
          const KF = dF.q.Forward();
          oF && Gp(KF);
          const zF = dF.f.FromUnitVectorsToRef(yo, KF, dF.m.Quaternion[0]);
          dF.f.IsIdentity(zF) || (jF.rotation = zF.RvF());
          const CF = {
            type: WF,
            name: tF.name,
            color: tF.diffuse.RvF(),
            intensity: tF.intensity,
            size: tF.height,
            rect: {
              aspect: tF.width / tF.height
            }
          };
          Pp(CF, so), CF.rect && Pp(CF.rect, Zo), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(CF);
          const qF = {
              light: this._lights.lights.length - 1
            },
            gF = pF.parent;
          if (gF && rp(tF, gF)) {
            const FF = HF.get(gF);
            if (FF) {
              const pF = this._exporter._nodes[FF];
              return cp(jF, pF), pF.extensions || (pF.extensions = {}), pF.extensions[io] = qF, void vF(null)
            }
          }
          jF.extensions || (jF.extensions = {}), jF.extensions[io] = qF, vF(jF)
        }))
      }
    }
    let Ro = !1;

    function Do() {
      Ro || (Ro = !0, aH.RegisterExtension(io, (FF => new Jo(FF))))
    }
    Do();
    const ho = "KHR_materials_anisotropy";
    class bo {
      constructor(FF) {
        this.name = ho, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof bj) {
          if (pF.anisotropy.isEnabled && !pF.anisotropy.legacy) return pF.anisotropy.texture && HF.push(pF.anisotropy.texture), HF
        } else if (pF instanceof Pj && pF.specularRoughnessAnisotropy > 0) {
          const FF = function(FF) {
            const jF = FF.specularRoughnessAnisotropyTexture,
              pF = FF.geometryTangentTexture;
            return `${jF&&jF.getInternalTexture()?jF.getInternalTexture().uniqueId:"NoStrength"}_${pF&&pF.getInternalTexture()?pF.getInternalTexture().uniqueId:"NoTangent"}`
          }(pF);
          if (this._anisoTexturesMap[FF]) HF.push(this._anisoTexturesMap[FF]);
          else {
            const jF = await async function(FF) {
              const jF = FF.TE(),
                pF = FF.specularRoughnessAnisotropyTexture,
                HF = FF.geometryTangentTexture;
              return pF || HF ? await Wp("AnisotropyTexture", zp(HF ? tp(HF, 0) : Kp(1), HF ? tp(HF, 1) : Kp(0), pF ? tp(pF, 0) : Kp(1)), jF) : null
            }(pF);
            jF && (HF.push(jF), this._anisoTexturesMap[FF] = jF)
          }
          return HF
        }
        return []
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          var HF;
          if (pF instanceof bj) {
            if (!pF.anisotropy.isEnabled || pF.anisotropy.legacy) return void FF(jF);
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            const HF = this._exporter._materialExporter.getTextureInfo(pF.anisotropy.texture),
              oF = {
                anisotropyStrength: pF.anisotropy.intensity,
                anisotropyRotation: pF.anisotropy.angle,
                anisotropyTexture: HF ?? void 0
              };
            null !== oF.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[ho] = oF
          } else if (pF instanceof Pj && pF.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            let oF = pF.specularRoughnessTexture;
            pF._useRoughnessFromMetallicTextureGreen && (oF = pF.baseMetalnessTexture);
            const vF = this._anisoTexturesMap[pF.id];
            if (!oF && !vF) {
              let HF = pF.specularRoughness,
                oF = pF.specularRoughnessAnisotropy;
              if (!pF._useGltfStyleAnisotropy) {
                const FF = function(FF, jF) {
                  const pF = FF * FF,
                    HF = pF * Math.sqrt(2 / (1 + (1 - jF) * (1 - jF))),
                    oF = (1 - jF) * HF;
                  return {
                    newBaseRoughness: Math.sqrt(oF),
                    newAnisotropyStrength: Math.min(Math.sqrt((HF - pF) / Math.max(1 - pF, 1e-4)), 1)
                  }
                }(pF.specularRoughness, pF.specularRoughnessAnisotropy);
                HF = FF.newBaseRoughness, oF = FF.newAnisotropyStrength
              }
              jF.pbrMetallicRoughness && (jF.pbrMetallicRoughness.roughnessFactor = HF);
              const vF = {
                anisotropyStrength: oF,
                anisotropyRotation: pF.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return jF.extensions[ho] = vF, FF(jF)
            }
            const WF = vF ? this._exporter._materialExporter.getTextureInfo(vF) : null,
              tF = {
                anisotropyStrength: pF.specularRoughnessAnisotropy,
                anisotropyRotation: pF.geometryTangentAngle,
                anisotropyTexture: WF || void 0,
                extensions: {}
              };
            pF._useGltfStyleAnisotropy || (jF.extensions.KHR_materials_openpbr = {}, (HF = this._exporter._glTF).extensionsUsed || (HF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[ho] = tF
          }
          FF(jF)
        }))
      }
    }
    let Oo = !1;

    function Yo() {
      Oo || (Oo = !0, aH.RegisterExtension(ho, (FF => new bo(FF))))
    }
    Yo();
    const Xo = "KHR_materials_clearcoat";

    function Qo(FF, jF) {
      const pF = new MF.g(jF.name, jF.TE());
      return pF._texture = FF, pF.coordinatesIndex = jF.coordinatesIndex, jF instanceof MF.g && (pF.uOffset = jF.uOffset, pF.vOffset = jF.vOffset, pF.uScale = jF.uScale, pF.vScale = jF.vScale, pF.wAng = jF.wAng), pF.wrapU = jF.wrapU, pF.wrapV = jF.wrapV, pF
    }
    class mo {
      constructor(FF) {
        this.name = Xo, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = FF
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
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof bj) {
          if (pF.clearCoat.isEnabled) return pF.clearCoat.texture && HF.push(pF.clearCoat.texture), !pF.clearCoat.useRoughnessFromMainTexture && pF.clearCoat.textureRoughness && HF.push(pF.clearCoat.textureRoughness), pF.clearCoat.bumpTexture && HF.push(pF.clearCoat.bumpTexture), HF
        } else if (pF instanceof Pj && pF.coatWeight > 0) {
          let FF = !1;
          if (pF.coatWeightTexture ? pF.coatRoughnessTexture ? pF._useCoatRoughnessFromGreenChannel && pF.coatWeightTexture.getInternalTexture() === pF.coatRoughnessTexture.getInternalTexture() ? (HF.push(pF.coatWeightTexture), HF.push(pF.coatRoughnessTexture)) : FF = !0 : HF.push(pF.coatWeightTexture) : pF.coatRoughnessTexture && (pF._useCoatRoughnessFromGreenChannel ? HF.push(pF.coatRoughnessTexture) : FF = !0), FF) {
            const FF = function(FF) {
              const jF = FF.coatWeightTexture,
                pF = jF && jF.getInternalTexture() ? jF.getInternalTexture().uniqueId : "NoCoat",
                HF = FF.coatRoughnessTexture;
              return `${pF}_${HF&&HF.getInternalTexture()?HF.getInternalTexture().uniqueId:"NoRoughness"}`
            }(pF);
            if (!this._cachedInternalTexturesMap[FF]) {
              const jF = await async function(FF) {
                const jF = FF.TE(),
                  pF = FF.coatWeightTexture,
                  HF = FF.coatRoughnessTexture;
                return pF || HF ? (await Wp("CoatTexture", zp(pF ? tp(pF, 0) : Kp(1), HF ? tp(HF, FF._useCoatRoughnessFromGreenChannel ? 1 : 0) : Kp(1)), jF)).getInternalTexture() : null
              }(pF);
              jF && (this._cachedInternalTexturesMap[FF] = jF)
            }
            this._cachedInternalTexturesMap[FF] && (pF.coatWeightTexture && (this._mergedTexturesMap[pF.coatWeightTexture.uniqueId] = Qo(this._cachedInternalTexturesMap[FF], pF.coatWeightTexture), HF.push(this._mergedTexturesMap[pF.coatWeightTexture.uniqueId])), pF.coatRoughnessTexture && (this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId] = Qo(this._cachedInternalTexturesMap[FF], pF.coatRoughnessTexture), HF.push(this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId])))
          }
          return pF.geometryCoatNormalTexture && HF.push(pF.geometryCoatNormalTexture), HF
        }
        return []
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          if (pF instanceof bj) {
            if (!pF.clearCoat.isEnabled) return void FF(jF);
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            const HF = this._exporter._materialExporter.getTextureInfo(pF.clearCoat.texture);
            let oF;
            oF = pF.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(pF.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(pF.clearCoat.textureRoughness), pF.clearCoat.isTintEnabled && Yj.l.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${pF.name}`), pF.clearCoat.remapF0OnInterfaceChange && Yj.l.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${pF.name}`);
            const vF = this._exporter._materialExporter.getTextureInfo(pF.clearCoat.bumpTexture),
              WF = {
                clearcoatFactor: pF.clearCoat.intensity,
                clearcoatTexture: HF ?? void 0,
                clearcoatRoughnessFactor: pF.clearCoat.roughness,
                clearcoatRoughnessTexture: oF ?? void 0,
                clearcoatNormalTexture: vF ?? void 0
              };
            null === WF.clearcoatTexture && null === WF.clearcoatRoughnessTexture && null === WF.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[Xo] = WF
          } else if (pF instanceof Pj) {
            if (0 == pF.coatWeight) return void FF(jF);
            let HF, oF, vF, WF;
            this._wasUsed = !0, jF.extensions = jF.extensions || {}, pF.coatWeightTexture && (HF = this._mergedTexturesMap[pF.coatWeightTexture.uniqueId], oF = this._exporter._materialExporter.getTextureInfo(HF)), pF.coatRoughnessTexture && (vF = this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId], WF = this._exporter._materialExporter.getTextureInfo(vF)), pF.coatColorTexture && Yj.l.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${pF.name}`);
            const tF = this._exporter._materialExporter.getTextureInfo(pF.geometryCoatNormalTexture),
              KF = {
                clearcoatFactor: pF.coatWeight,
                clearcoatTexture: oF ?? void 0,
                clearcoatRoughnessFactor: pF.coatRoughness,
                clearcoatRoughnessTexture: WF ?? void 0,
                clearcoatNormalTexture: tF ?? void 0
              };
            null === KF.clearcoatTexture && null === KF.clearcoatRoughnessTexture && null === KF.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[Xo] = KF
          }
          FF(jF)
        }))
      }
    }
    let Io = !1;

    function Mo() {
      Io || (Io = !0, aH.RegisterExtension(Xo, (FF => new mo(FF))))
    }
    Mo();
    const To = "KHR_materials_coat";

    function Lo(FF) {
      const jF = FF.coatRoughnessAnisotropyTexture,
        pF = FF.geometryCoatTangentTexture;
      return `${jF&&jF.getInternalTexture()?jF.getInternalTexture().uniqueId:"NoStrength"}_${pF&&pF.getInternalTexture()?pF.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function xo(FF, jF) {
      const pF = new MF.g(jF.name, jF.TE());
      return pF._texture = FF, pF.coordinatesIndex = jF.coordinatesIndex, jF instanceof MF.g && (pF.uOffset = jF.uOffset, pF.vOffset = jF.vOffset, pF.uScale = jF.uScale, pF.vScale = jF.vScale, pF.wAng = jF.wAng), pF.wrapU = jF.wrapU, pF.wrapV = jF.wrapV, pF
    }
    class fo {
      constructor(FF) {
        this.name = To, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = FF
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
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof bj) {
          if (pF.clearCoat.isEnabled) return pF.clearCoat.texture && HF.push(pF.clearCoat.texture), !pF.clearCoat.useRoughnessFromMainTexture && pF.clearCoat.textureRoughness && HF.push(pF.clearCoat.textureRoughness), pF.clearCoat.bumpTexture && HF.push(pF.clearCoat.bumpTexture), pF.clearCoat.tintTexture && HF.push(pF.clearCoat.tintTexture), HF
        } else if (pF instanceof Pj && pF.coatWeight > 0) {
          let FF = !1;
          if (pF.coatWeightTexture ? pF.coatRoughnessTexture ? pF._useCoatRoughnessFromGreenChannel && pF.coatWeightTexture.getInternalTexture() === pF.coatRoughnessTexture.getInternalTexture() ? (HF.push(pF.coatWeightTexture), HF.push(pF.coatRoughnessTexture)) : FF = !0 : HF.push(pF.coatWeightTexture) : pF.coatRoughnessTexture && (pF._useCoatRoughnessFromGreenChannel ? HF.push(pF.coatRoughnessTexture) : FF = !0), FF) {
            const FF = function(FF) {
              const jF = FF.coatWeightTexture,
                pF = jF && jF.getInternalTexture() ? jF.getInternalTexture().uniqueId : "NoCoat",
                HF = FF.coatRoughnessTexture;
              return `${pF}_${HF&&HF.getInternalTexture()?HF.getInternalTexture().uniqueId:"NoRoughness"}`
            }(pF);
            if (!this._cachedInternalTexturesMap[FF]) {
              const jF = await async function(FF) {
                const jF = FF.TE(),
                  pF = FF.coatWeightTexture,
                  HF = FF.coatRoughnessTexture;
                return pF || HF ? (await Wp("CoatTexture", zp(pF ? tp(pF, 0) : Kp(1), HF ? tp(HF, FF._useCoatRoughnessFromGreenChannel ? 1 : 0) : Kp(1)), jF)).getInternalTexture() : null
              }(pF);
              jF && (this._cachedInternalTexturesMap[FF] = jF)
            }
            this._cachedInternalTexturesMap[FF] && (pF.coatWeightTexture && (this._mergedTexturesMap[pF.coatWeightTexture.uniqueId] = xo(this._cachedInternalTexturesMap[FF], pF.coatWeightTexture), HF.push(this._mergedTexturesMap[pF.coatWeightTexture.uniqueId])), pF.coatRoughnessTexture && (this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId] = xo(this._cachedInternalTexturesMap[FF], pF.coatRoughnessTexture), HF.push(this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId])))
          }
          if (pF.geometryCoatNormalTexture && HF.push(pF.geometryCoatNormalTexture), pF.coatColorTexture && HF.push(pF.coatColorTexture), pF.coatRoughnessAnisotropy > 0) {
            const FF = Lo(pF);
            if (this._mergedTexturesMap[FF]) HF.push(this._mergedTexturesMap[FF]);
            else {
              const jF = await async function(FF) {
                const jF = FF.TE(),
                  pF = FF.coatRoughnessAnisotropyTexture,
                  HF = FF.geometryCoatTangentTexture;
                return pF || HF ? await Wp("AnisotropyTexture", zp(HF ? tp(HF, 0) : Kp(1), HF ? tp(HF, 1) : Kp(0), pF ? tp(pF, 0) : Kp(1)), jF) : null
              }(pF);
              jF && (HF.push(jF), this._mergedTexturesMap[FF] = jF)
            }
            return HF
          }
          return HF
        }
        return []
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          var HF;
          if (pF instanceof bj) {
            if (!pF.clearCoat.isEnabled) return void FF(jF);
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            const HF = this._exporter._materialExporter.getTextureInfo(pF.clearCoat.texture);
            let oF, vF;
            oF = pF.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(pF.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(pF.clearCoat.textureRoughness), pF.clearCoat.isTintEnabled && (vF = this._exporter._materialExporter.getTextureInfo(pF.clearCoat.tintTexture));
            const WF = this._exporter._materialExporter.getTextureInfo(pF.clearCoat.bumpTexture),
              tF = pF.clearCoat.indexOfRefraction,
              KF = {
                coatFactor: pF.clearCoat.intensity,
                coatTexture: HF ?? void 0,
                coatRoughnessFactor: pF.clearCoat.roughness,
                coatRoughnessTexture: oF ?? void 0,
                coatNormalTexture: WF ?? void 0,
                coatColorFactor: pF.clearCoat.tintColor.RvF(),
                coatColorTexture: vF ?? void 0,
                coatIor: 1.5 !== tF ? tF : void 0
              };
            null === KF.coatTexture && null === KF.coatRoughnessTexture && null === KF.coatRoughnessTexture && null === KF.coatColorTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[To] = KF
          } else if (pF instanceof Pj) {
            if (0 == pF.coatWeight) return void FF(jF);
            let oF, vF, WF, tF;
            this._wasUsed = !0, jF.extensions = jF.extensions || {}, pF.coatWeightTexture && (oF = this._mergedTexturesMap[pF.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[pF.coatWeightTexture.uniqueId] : pF.coatWeightTexture, vF = this._exporter._materialExporter.getTextureInfo(oF)), pF.coatRoughnessTexture && (WF = this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[pF.coatRoughnessTexture.uniqueId] : pF.coatRoughnessTexture, tF = this._exporter._materialExporter.getTextureInfo(WF));
            const KF = this._exporter._materialExporter.getTextureInfo(pF.geometryCoatNormalTexture),
              zF = this._exporter._materialExporter.getTextureInfo(pF.coatColorTexture),
              CF = pF.coatIor,
              qF = pF.coatDarkening,
              gF = pF.coatRoughnessTexture,
              iF = Lo(pF),
              lF = this._mergedTexturesMap[iF];
            let sF, ZF = 0,
              yF = 0;
            if (pF.coatRoughnessAnisotropy > 0) {
              if (gF || lF) {
                const FF = lF ? this._exporter._materialExporter.getTextureInfo(lF) : null;
                ZF = pF.coatRoughnessAnisotropy, yF = pF.geometryCoatTangentAngle, sF = FF || void 0
              } else {
                let FF = pF.coatRoughness,
                  HF = pF.coatRoughnessAnisotropy;
                if (!pF._useGltfStyleAnisotropy) {
                  const jF = function(FF, jF) {
                    const pF = FF * FF,
                      HF = pF * Math.sqrt(2 / (1 + (1 - jF) * (1 - jF))),
                      oF = (1 - jF) * HF;
                    return {
                      newBaseRoughness: Math.sqrt(oF),
                      newAnisotropyStrength: Math.min(Math.sqrt((HF - pF) / Math.max(1 - pF, 1e-4)), 1)
                    }
                  }(pF.coatRoughness, pF.coatRoughnessAnisotropy);
                  FF = jF.newBaseRoughness, HF = jF.newAnisotropyStrength
                }
                jF.pbrMetallicRoughness && (jF.pbrMetallicRoughness.roughnessFactor = FF), ZF = HF, yF = pF.geometryCoatTangentAngle + .5 * Math.PI, sF = void 0
              }
              pF._useGltfStyleAnisotropy || (jF.extensions.KHR_materials_openpbr = {}, (HF = this._exporter._glTF).extensionsUsed || (HF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const JF = {
              coatFactor: pF.coatWeight,
              coatTexture: vF ?? void 0,
              coatRoughnessFactor: pF.coatRoughness,
              coatRoughnessTexture: tF ?? void 0,
              coatNormalTexture: KF ?? void 0,
              coatColorFactor: pF.coatColor.RvF(),
              coatColorTexture: zF ?? void 0,
              coatIor: 1.5 !== CF ? CF : void 0,
              coatDarkeningFactor: 1 !== qF ? qF : void 0,
              coatAnisotropyRotation: yF,
              coatAnisotropyStrength: ZF,
              coatAnisotropyTexture: sF
            };
            null === JF.coatTexture && null === JF.coatRoughnessTexture && null === JF.coatRoughnessTexture && null === JF.coatAnisotropyTexture && null === JF.coatColorTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[To] = JF
          }
          FF(jF)
        }))
      }
    }
    let ao = !1;

    function Vo() {
      ao || (ao = !0, aH.RegisterExtension(To, (FF => new fo(FF))))
    }
    Vo();
    let Eo = (() => {
      var FF, jF, pF, HF, oF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, mF, IF, MF, TF, LF, xF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, wF, cF, uF, rF, kF, PF, NF, Fj, jj, pj, Hj, oj, vj, Wj, tj, Kj, zj, Cj, qj, gj, ij, lj, sj, Zj, yj, Jj, Rj;
      let Dj, hj, Yj, Xj, Qj, mj, Ij, Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj, nj, Bj, Aj, Uj, ej, Gj, Sj, wj, cj, uj, rj, kj, Pj, Nj, Fp, jp, pp, Hp, op, vp, Wp, tp, Kp, zp, Cp, qp, gp, ip, lp, sp, Zp, yp, Jp, Rp, Dp, hp, bp, Op, Yp, Xp, Qp, mp, Ip, Mp, Tp, Lp, xp, fp, ap, Vp, Ep, dp, np = bj,
        Bp = [],
        Ap = [],
        Up = [],
        ep = [],
        Gp = [],
        Sp = [],
        wp = [],
        cp = [],
        rp = [],
        kp = [],
        Pp = [],
        Np = [],
        FH = [],
        jH = [],
        pH = [],
        HH = [],
        oH = [],
        vH = [],
        WH = [],
        tH = [],
        KH = [],
        zH = [],
        CH = [],
        qH = [],
        gH = [],
        iH = [],
        lH = [],
        sH = [],
        ZH = [],
        yH = [],
        JH = [],
        RH = [],
        DH = [],
        hH = [],
        bH = [],
        OH = [],
        YH = [],
        XH = [],
        QH = [],
        mH = [],
        IH = [],
        MH = [],
        TH = [],
        LH = [],
        xH = [],
        fH = [],
        aH = [],
        VH = [],
        EH = [],
        dH = [],
        nH = [],
        BH = [],
        AH = [],
        UH = [],
        eH = [],
        GH = [],
        SH = [],
        wH = [],
        cH = [],
        uH = [],
        rH = [],
        kH = [],
        PH = [],
        NH = [],
        Fo = [],
        jo = [],
        po = [],
        Ho = [],
        oo = [],
        vo = [],
        Wo = [],
        to = [],
        Ko = [],
        zo = [],
        Co = [],
        qo = [],
        go = [],
        io = [],
        so = [],
        Zo = [],
        yo = [],
        Jo = [],
        Ro = [],
        Do = [],
        ho = [],
        bo = [],
        Oo = [],
        Yo = [],
        Xo = [],
        Qo = [],
        mo = [],
        Io = [],
        Mo = [],
        To = [],
        Lo = [],
        xo = [],
        fo = [],
        ao = [],
        Vo = [],
        Eo = [],
        no = [],
        Bo = [],
        Ao = [],
        Uo = [],
        eo = [],
        Go = [],
        So = [],
        wo = [],
        co = [],
        uo = [],
        ro = [],
        ko = [],
        Po = [],
        No = [],
        Fv = [],
        jv = [],
        pv = [],
        Hv = [],
        ov = [],
        vv = [],
        Wv = [],
        tv = [],
        Kv = [],
        zv = [],
        Cv = [],
        qv = [],
        gv = [],
        iv = [],
        lv = [],
        sv = [],
        Zv = [],
        yv = [],
        Jv = [];
      return FF = class extends np {
        get directIntensity() {
          return (0, XF.b)(this, jF, "f")
        }
        set directIntensity(FF) {
          (0, XF.e)(this, jF, FF, "f")
        }
        get emissiveIntensity() {
          return (0, XF.b)(this, pF, "f")
        }
        set emissiveIntensity(FF) {
          (0, XF.e)(this, pF, FF, "f")
        }
        get environmentIntensity() {
          return (0, XF.b)(this, HF, "f")
        }
        set environmentIntensity(FF) {
          (0, XF.e)(this, HF, FF, "f")
        }
        get specularIntensity() {
          return (0, XF.b)(this, oF, "f")
        }
        set specularIntensity(FF) {
          (0, XF.e)(this, oF, FF, "f")
        }
        get disableBumpMap() {
          return (0, XF.b)(this, WF, "f")
        }
        set disableBumpMap(FF) {
          (0, XF.e)(this, WF, FF, "f")
        }
        get albedoTexture() {
          return (0, XF.b)(this, tF, "f")
        }
        set albedoTexture(FF) {
          (0, XF.e)(this, tF, FF, "f")
        }
        get baseWeightTexture() {
          return (0, XF.b)(this, KF, "f")
        }
        set baseWeightTexture(FF) {
          (0, XF.e)(this, KF, FF, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, XF.b)(this, zF, "f")
        }
        set baseDiffuseRoughnessTexture(FF) {
          (0, XF.e)(this, zF, FF, "f")
        }
        get ambientTexture() {
          return (0, XF.b)(this, CF, "f")
        }
        set ambientTexture(FF) {
          (0, XF.e)(this, CF, FF, "f")
        }
        get ambientTextureStrength() {
          return (0, XF.b)(this, qF, "f")
        }
        set ambientTextureStrength(FF) {
          (0, XF.e)(this, qF, FF, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, XF.b)(this, gF, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(FF) {
          (0, XF.e)(this, gF, FF, "f")
        }
        get opacityTexture() {
          return (0, XF.b)(this, iF, "f")
        }
        set opacityTexture(FF) {
          (0, XF.e)(this, iF, FF, "f")
        }
        get reflectionTexture() {
          return (0, XF.b)(this, lF, "f")
        }
        set reflectionTexture(FF) {
          (0, XF.e)(this, lF, FF, "f")
        }
        get emissiveTexture() {
          return (0, XF.b)(this, sF, "f")
        }
        set emissiveTexture(FF) {
          (0, XF.e)(this, sF, FF, "f")
        }
        get reflectivityTexture() {
          return (0, XF.b)(this, ZF, "f")
        }
        set reflectivityTexture(FF) {
          (0, XF.e)(this, ZF, FF, "f")
        }
        get metallicTexture() {
          return (0, XF.b)(this, yF, "f")
        }
        set metallicTexture(FF) {
          (0, XF.e)(this, yF, FF, "f")
        }
        get metallic() {
          return (0, XF.b)(this, JF, "f")
        }
        set metallic(FF) {
          (0, XF.e)(this, JF, FF, "f")
        }
        get roughness() {
          return (0, XF.b)(this, RF, "f")
        }
        set roughness(FF) {
          (0, XF.e)(this, RF, FF, "f")
        }
        get metallicF0Factor() {
          return (0, XF.b)(this, DF, "f")
        }
        set metallicF0Factor(FF) {
          (0, XF.e)(this, DF, FF, "f")
        }
        get metallicReflectanceColor() {
          return (0, XF.b)(this, hF, "f")
        }
        set metallicReflectanceColor(FF) {
          (0, XF.e)(this, hF, FF, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, XF.b)(this, bF, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(FF) {
          (0, XF.e)(this, bF, FF, "f")
        }
        get metallicReflectanceTexture() {
          return (0, XF.b)(this, OF, "f")
        }
        set metallicReflectanceTexture(FF) {
          (0, XF.e)(this, OF, FF, "f")
        }
        get reflectanceTexture() {
          return (0, XF.b)(this, YF, "f")
        }
        set reflectanceTexture(FF) {
          (0, XF.e)(this, YF, FF, "f")
        }
        get microSurfaceTexture() {
          return (0, XF.b)(this, mF, "f")
        }
        set microSurfaceTexture(FF) {
          (0, XF.e)(this, mF, FF, "f")
        }
        get bumpTexture() {
          return (0, XF.b)(this, IF, "f")
        }
        set bumpTexture(FF) {
          (0, XF.e)(this, IF, FF, "f")
        }
        get lightmapTexture() {
          return (0, XF.b)(this, MF, "f")
        }
        set lightmapTexture(FF) {
          (0, XF.e)(this, MF, FF, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(FF) {
          this.subSurface.refractionTexture = FF, FF ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, XF.b)(this, TF, "f")
        }
        set ambientColor(FF) {
          (0, XF.e)(this, TF, FF, "f")
        }
        get albedoColor() {
          return (0, XF.b)(this, LF, "f")
        }
        set albedoColor(FF) {
          (0, XF.e)(this, LF, FF, "f")
        }
        get baseWeight() {
          return (0, XF.b)(this, xF, "f")
        }
        set baseWeight(FF) {
          (0, XF.e)(this, xF, FF, "f")
        }
        get baseDiffuseRoughness() {
          return (0, XF.b)(this, aF, "f")
        }
        set baseDiffuseRoughness(FF) {
          (0, XF.e)(this, aF, FF, "f")
        }
        get reflectivityColor() {
          return (0, XF.b)(this, VF, "f")
        }
        set reflectivityColor(FF) {
          (0, XF.e)(this, VF, FF, "f")
        }
        get reflectionColor() {
          return (0, XF.b)(this, EF, "f")
        }
        set reflectionColor(FF) {
          (0, XF.e)(this, EF, FF, "f")
        }
        get emissiveColor() {
          return (0, XF.b)(this, dF, "f")
        }
        set emissiveColor(FF) {
          (0, XF.e)(this, dF, FF, "f")
        }
        get microSurface() {
          return (0, XF.b)(this, nF, "f")
        }
        set microSurface(FF) {
          (0, XF.e)(this, nF, FF, "f")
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
          return (0, XF.b)(this, BF, "f")
        }
        set useLightmapAsShadowmap(FF) {
          (0, XF.e)(this, BF, FF, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, XF.b)(this, AF, "f")
        }
        set useAlphaFromAlbedoTexture(FF) {
          (0, XF.e)(this, AF, FF, "f")
        }
        get forceAlphaTest() {
          return (0, XF.b)(this, UF, "f")
        }
        set forceAlphaTest(FF) {
          (0, XF.e)(this, UF, FF, "f")
        }
        get alphaCutOff() {
          return (0, XF.b)(this, eF, "f")
        }
        set alphaCutOff(FF) {
          (0, XF.e)(this, eF, FF, "f")
        }
        get useSpecularOverAlpha() {
          return (0, XF.b)(this, GF, "f")
        }
        set useSpecularOverAlpha(FF) {
          (0, XF.e)(this, GF, FF, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, XF.b)(this, wF, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(FF) {
          (0, XF.e)(this, wF, FF, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, XF.b)(this, cF, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(FF) {
          (0, XF.e)(this, cF, FF, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, XF.b)(this, uF, "f")
        }
        set useRoughnessFromMetallicTextureGreen(FF) {
          (0, XF.e)(this, uF, FF, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, XF.b)(this, rF, "f")
        }
        set useMetallnessFromMetallicTextureBlue(FF) {
          (0, XF.e)(this, rF, FF, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, XF.b)(this, kF, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(FF) {
          (0, XF.e)(this, kF, FF, "f")
        }
        get useAmbientInGrayScale() {
          return (0, XF.b)(this, PF, "f")
        }
        set useAmbientInGrayScale(FF) {
          (0, XF.e)(this, PF, FF, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, XF.b)(this, NF, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(FF) {
          (0, XF.e)(this, NF, FF, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === bj.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(FF) {
          FF !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? bj.LIGHTFALLOFF_PHYSICAL : bj.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === bj.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(FF) {
          FF !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = FF ? bj.LIGHTFALLOFF_GLTF : bj.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, XF.b)(this, Fj, "f")
        }
        set useRadianceOverAlpha(FF) {
          (0, XF.e)(this, Fj, FF, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, XF.b)(this, jj, "f")
        }
        set useObjectSpaceNormalMap(FF) {
          (0, XF.e)(this, jj, FF, "f")
        }
        get useParallax() {
          return (0, XF.b)(this, pj, "f")
        }
        set useParallax(FF) {
          (0, XF.e)(this, pj, FF, "f")
        }
        get useParallaxOcclusion() {
          return (0, XF.b)(this, Hj, "f")
        }
        set useParallaxOcclusion(FF) {
          (0, XF.e)(this, Hj, FF, "f")
        }
        get parallaxScaleBias() {
          return (0, XF.b)(this, oj, "f")
        }
        set parallaxScaleBias(FF) {
          (0, XF.e)(this, oj, FF, "f")
        }
        get disableLighting() {
          return (0, XF.b)(this, vj, "f")
        }
        set disableLighting(FF) {
          (0, XF.e)(this, vj, FF, "f")
        }
        get forceIrradianceInFragment() {
          return (0, XF.b)(this, Wj, "f")
        }
        set forceIrradianceInFragment(FF) {
          (0, XF.e)(this, Wj, FF, "f")
        }
        get maxSimultaneousLights() {
          return (0, XF.b)(this, tj, "f")
        }
        set maxSimultaneousLights(FF) {
          (0, XF.e)(this, tj, FF, "f")
        }
        get invertNormalMapX() {
          return (0, XF.b)(this, Kj, "f")
        }
        set invertNormalMapX(FF) {
          (0, XF.e)(this, Kj, FF, "f")
        }
        get invertNormalMapY() {
          return (0, XF.b)(this, zj, "f")
        }
        set invertNormalMapY(FF) {
          (0, XF.e)(this, zj, FF, "f")
        }
        get twoSidedLighting() {
          return (0, XF.b)(this, Cj, "f")
        }
        set twoSidedLighting(FF) {
          (0, XF.e)(this, Cj, FF, "f")
        }
        get useAlphaFresnel() {
          return (0, XF.b)(this, qj, "f")
        }
        set useAlphaFresnel(FF) {
          (0, XF.e)(this, qj, FF, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, XF.b)(this, gj, "f")
        }
        set useLinearAlphaFresnel(FF) {
          (0, XF.e)(this, gj, FF, "f")
        }
        get environmentBRDFTexture() {
          return (0, XF.b)(this, ij, "f")
        }
        set environmentBRDFTexture(FF) {
          (0, XF.e)(this, ij, FF, "f")
        }
        get forceNormalForward() {
          return (0, XF.b)(this, lj, "f")
        }
        set forceNormalForward(FF) {
          (0, XF.e)(this, lj, FF, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, XF.b)(this, sj, "f")
        }
        set enableSpecularAntiAliasing(FF) {
          (0, XF.e)(this, sj, FF, "f")
        }
        get useHorizonOcclusion() {
          return (0, XF.b)(this, Zj, "f")
        }
        set useHorizonOcclusion(FF) {
          (0, XF.e)(this, Zj, FF, "f")
        }
        get useRadianceOcclusion() {
          return (0, XF.b)(this, yj, "f")
        }
        set useRadianceOcclusion(FF) {
          (0, XF.e)(this, yj, FF, "f")
        }
        get unlit() {
          return (0, XF.b)(this, Jj, "f")
        }
        set unlit(FF) {
          (0, XF.e)(this, Jj, FF, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, XF.b)(this, Rj, "f")
        }
        set applyDecalMapAfterDetailMap(FF) {
          (0, XF.e)(this, Rj, FF, "f")
        }
        constructor(vF, QF) {
          super(vF, QF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), jF.set(this, ((0, XF.k)(this, Bp), (0, XF.k)(this, Ap, 1))), pF.set(this, ((0, XF.k)(this, Up), (0, XF.k)(this, ep, 1))), HF.set(this, ((0, XF.k)(this, Gp), (0, XF.k)(this, Sp, 1))), oF.set(this, ((0, XF.k)(this, wp), (0, XF.k)(this, cp, 1))), WF.set(this, ((0, XF.k)(this, rp), (0, XF.k)(this, kp, !1))), tF.set(this, ((0, XF.k)(this, Pp), (0, XF.k)(this, Np, void 0))), KF.set(this, ((0, XF.k)(this, FH), (0, XF.k)(this, jH, void 0))), zF.set(this, ((0, XF.k)(this, pH), (0, XF.k)(this, HH, void 0))), CF.set(this, ((0, XF.k)(this, oH), (0, XF.k)(this, vH, void 0))), qF.set(this, ((0, XF.k)(this, WH), (0, XF.k)(this, tH, 1))), gF.set(this, ((0, XF.k)(this, KH), (0, XF.k)(this, zH, FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), iF.set(this, ((0, XF.k)(this, CH), (0, XF.k)(this, qH, void 0))), lF.set(this, ((0, XF.k)(this, gH), (0, XF.k)(this, iH, void 0))), sF.set(this, ((0, XF.k)(this, lH), (0, XF.k)(this, sH, void 0))), ZF.set(this, ((0, XF.k)(this, ZH), (0, XF.k)(this, yH, void 0))), yF.set(this, ((0, XF.k)(this, JH), (0, XF.k)(this, RH, void 0))), JF.set(this, ((0, XF.k)(this, DH), (0, XF.k)(this, hH, void 0))), RF.set(this, ((0, XF.k)(this, bH), (0, XF.k)(this, OH, void 0))), DF.set(this, ((0, XF.k)(this, YH), (0, XF.k)(this, XH, 1))), hF.set(this, ((0, XF.k)(this, QH), (0, XF.k)(this, mH, SF.e.White()))), bF.set(this, ((0, XF.k)(this, IH), (0, XF.k)(this, MH, !1))), OF.set(this, ((0, XF.k)(this, TH), (0, XF.k)(this, LH, void 0))), YF.set(this, ((0, XF.k)(this, xH), (0, XF.k)(this, fH, void 0))), mF.set(this, ((0, XF.k)(this, aH), (0, XF.k)(this, VH, void 0))), IF.set(this, ((0, XF.k)(this, EH), (0, XF.k)(this, dH, void 0))), MF.set(this, ((0, XF.k)(this, nH), (0, XF.k)(this, BH, void 0))), TF.set(this, ((0, XF.k)(this, AH), (0, XF.k)(this, UH, new SF.e(0, 0, 0)))), LF.set(this, ((0, XF.k)(this, eH), (0, XF.k)(this, GH, new SF.e(1, 1, 1)))), xF.set(this, ((0, XF.k)(this, SH), (0, XF.k)(this, wH, 1))), aF.set(this, ((0, XF.k)(this, cH), (0, XF.k)(this, uH, void 0))), VF.set(this, ((0, XF.k)(this, rH), (0, XF.k)(this, kH, new SF.e(1, 1, 1)))), EF.set(this, ((0, XF.k)(this, PH), (0, XF.k)(this, NH, new SF.e(1, 1, 1)))), dF.set(this, ((0, XF.k)(this, Fo), (0, XF.k)(this, jo, new SF.e(0, 0, 0)))), nF.set(this, ((0, XF.k)(this, po), (0, XF.k)(this, Ho, 1))), BF.set(this, ((0, XF.k)(this, oo), (0, XF.k)(this, vo, !1))), AF.set(this, ((0, XF.k)(this, Wo), (0, XF.k)(this, to, !1))), UF.set(this, ((0, XF.k)(this, Ko), (0, XF.k)(this, zo, !1))), eF.set(this, ((0, XF.k)(this, Co), (0, XF.k)(this, qo, .4))), GF.set(this, ((0, XF.k)(this, go), (0, XF.k)(this, io, !0))), wF.set(this, ((0, XF.k)(this, so), (0, XF.k)(this, Zo, !1))), cF.set(this, ((0, XF.k)(this, yo), (0, XF.k)(this, Jo, !0))), uF.set(this, ((0, XF.k)(this, Ro), (0, XF.k)(this, Do, !1))), rF.set(this, ((0, XF.k)(this, ho), (0, XF.k)(this, bo, !1))), kF.set(this, ((0, XF.k)(this, Oo), (0, XF.k)(this, Yo, !1))), PF.set(this, ((0, XF.k)(this, Xo), (0, XF.k)(this, Qo, !1))), NF.set(this, ((0, XF.k)(this, mo), (0, XF.k)(this, Io, !1))), Fj.set(this, ((0, XF.k)(this, Mo), (0, XF.k)(this, To, !0))), jj.set(this, ((0, XF.k)(this, Lo), (0, XF.k)(this, xo, !1))), pj.set(this, ((0, XF.k)(this, fo), (0, XF.k)(this, ao, !1))), Hj.set(this, ((0, XF.k)(this, Vo), (0, XF.k)(this, Eo, !1))), oj.set(this, ((0, XF.k)(this, no), (0, XF.k)(this, Bo, .05))), vj.set(this, ((0, XF.k)(this, Ao), (0, XF.k)(this, Uo, !1))), Wj.set(this, ((0, XF.k)(this, eo), (0, XF.k)(this, Go, !1))), tj.set(this, ((0, XF.k)(this, So), (0, XF.k)(this, wo, 4))), Kj.set(this, ((0, XF.k)(this, co), (0, XF.k)(this, uo, !1))), zj.set(this, ((0, XF.k)(this, ro), (0, XF.k)(this, ko, !1))), Cj.set(this, ((0, XF.k)(this, Po), (0, XF.k)(this, No, !1))), qj.set(this, ((0, XF.k)(this, Fv), (0, XF.k)(this, jv, !1))), gj.set(this, ((0, XF.k)(this, pv), (0, XF.k)(this, Hv, !1))), ij.set(this, ((0, XF.k)(this, ov), (0, XF.k)(this, vv, null))), lj.set(this, ((0, XF.k)(this, Wv), (0, XF.k)(this, tv, !1))), sj.set(this, ((0, XF.k)(this, Kv), (0, XF.k)(this, zv, !1))), Zj.set(this, ((0, XF.k)(this, Cv), (0, XF.k)(this, qv, !0))), yj.set(this, ((0, XF.k)(this, gv), (0, XF.k)(this, iv, !0))), Jj.set(this, ((0, XF.k)(this, lv), (0, XF.k)(this, sv, !1))), Rj.set(this, ((0, XF.k)(this, Zv), (0, XF.k)(this, yv, !1))), (0, XF.k)(this, Jv), this._environmentBRDFTexture = fF(this.TE())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(jF) {
          let pF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const oF = Oj.b.Clone((() => new FF(jF, this.TE())), this, {
            cloneTexturesOnlyOnce: pF
          });
          return oF.id = jF, oF.name = jF, this.stencil.copyTo(oF.stencil), this._clonePlugins(oF, HF), oF
        }
        serialize() {
          const FF = super.serialize();
          return FF.customType = "BABYLON.PBRMaterial", FF
        }
        static Parse(jF, pF, HF) {
          const oF = Oj.b.Parse((() => new FF(jF.name, pF)), jF, pF, HF);
          return jF.stencil && oF.stencil.parse(jF.stencil, pF, HF), vF.d._ParsePlugins(jF, oF, pF, HF), jF.clearCoat && oF.clearCoat.parse(jF.clearCoat, pF, HF), jF.anisotropy && oF.anisotropy.parse(jF.anisotropy, pF, HF), jF.brdf && oF.brdf.parse(jF.brdf, pF, HF), jF.sheen && oF.sheen.parse(jF.sheen, pF, HF), jF.subSurface && oF.subSurface.parse(jF.subSurface, pF, HF), jF.iridescence && oF.iridescence.parse(jF.iridescence, pF, HF), oF
        }
      }, jF = new WeakMap, pF = new WeakMap, HF = new WeakMap, oF = new WeakMap, WF = new WeakMap, tF = new WeakMap, KF = new WeakMap, zF = new WeakMap, CF = new WeakMap, qF = new WeakMap, gF = new WeakMap, iF = new WeakMap, lF = new WeakMap, sF = new WeakMap, ZF = new WeakMap, yF = new WeakMap, JF = new WeakMap, RF = new WeakMap, DF = new WeakMap, hF = new WeakMap, bF = new WeakMap, OF = new WeakMap, YF = new WeakMap, mF = new WeakMap, IF = new WeakMap, MF = new WeakMap, TF = new WeakMap, LF = new WeakMap, xF = new WeakMap, aF = new WeakMap, VF = new WeakMap, EF = new WeakMap, dF = new WeakMap, nF = new WeakMap, BF = new WeakMap, AF = new WeakMap, UF = new WeakMap, eF = new WeakMap, GF = new WeakMap, wF = new WeakMap, cF = new WeakMap, uF = new WeakMap, rF = new WeakMap, kF = new WeakMap, PF = new WeakMap, NF = new WeakMap, Fj = new WeakMap, jj = new WeakMap, pj = new WeakMap, Hj = new WeakMap, oj = new WeakMap, vj = new WeakMap, Wj = new WeakMap, tj = new WeakMap, Kj = new WeakMap, zj = new WeakMap, Cj = new WeakMap, qj = new WeakMap, gj = new WeakMap, ij = new WeakMap, lj = new WeakMap, sj = new WeakMap, Zj = new WeakMap, yj = new WeakMap, Jj = new WeakMap, Rj = new WeakMap, (() => {
        const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(np[Symbol.metadata] ?? null) : void 0;
        Dj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], hj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Yj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Xj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Qj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], mj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ij = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Mj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Lj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], xj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], fj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], aj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Vj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ej = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], dj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], nj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Bj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Aj = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Uj = [(0, QF.h)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], ej = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Gj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Sj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], wj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], cj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], uj = [(0, QF.C)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty", null)], rj = [(0, QF.h)("ambient"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], kj = [(0, QF.h)("albedo"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Pj = [(0, QF.I)("baseWeight"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Nj = [(0, QF.I)("baseDiffuseRoughness"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Fp = [(0, QF.h)("reflectivity"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], jp = [(0, QF.h)("reflection"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], pp = [(0, QF.h)("emissive"), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Hp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], op = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], vp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Wp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], tp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Kp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], zp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Cp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], qp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], gp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], ip = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], lp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], sp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Zp = [(0, QF.I)()], yp = [(0, QF.I)()], Jp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Rp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Dp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], hp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], bp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Op = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsLightsDirty")], Yp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Xp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsLightsDirty")], Qp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], mp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ip = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Mp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Tp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Lp = [(0, QF.d)("_markAllSubMeshesAsTexturesDirty")], xp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], fp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], ap = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsTexturesDirty")], Ep = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], dp = [(0, QF.I)(), (0, QF.d)("_markAllSubMeshesAsMiscDirty")], (0, XF.i)(FF, null, Dj, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "directIntensity" in FF,
            get: FF => FF.directIntensity,
            set: (FF, jF) => {
              FF.directIntensity = jF
            }
          },
          metadata: jF
        }, Ap, Up), (0, XF.i)(FF, null, hj, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "emissiveIntensity" in FF,
            get: FF => FF.emissiveIntensity,
            set: (FF, jF) => {
              FF.emissiveIntensity = jF
            }
          },
          metadata: jF
        }, ep, Gp), (0, XF.i)(FF, null, Yj, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "environmentIntensity" in FF,
            get: FF => FF.environmentIntensity,
            set: (FF, jF) => {
              FF.environmentIntensity = jF
            }
          },
          metadata: jF
        }, Sp, wp), (0, XF.i)(FF, null, Xj, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: FF => "specularIntensity" in FF,
            get: FF => FF.specularIntensity,
            set: (FF, jF) => {
              FF.specularIntensity = jF
            }
          },
          metadata: jF
        }, cp, rp), (0, XF.i)(FF, null, Qj, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableBumpMap" in FF,
            get: FF => FF.disableBumpMap,
            set: (FF, jF) => {
              FF.disableBumpMap = jF
            }
          },
          metadata: jF
        }, kp, Pp), (0, XF.i)(FF, null, mj, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "albedoTexture" in FF,
            get: FF => FF.albedoTexture,
            set: (FF, jF) => {
              FF.albedoTexture = jF
            }
          },
          metadata: jF
        }, Np, FH), (0, XF.i)(FF, null, Ij, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseWeightTexture" in FF,
            get: FF => FF.baseWeightTexture,
            set: (FF, jF) => {
              FF.baseWeightTexture = jF
            }
          },
          metadata: jF
        }, jH, pH), (0, XF.i)(FF, null, Mj, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseDiffuseRoughnessTexture" in FF,
            get: FF => FF.baseDiffuseRoughnessTexture,
            set: (FF, jF) => {
              FF.baseDiffuseRoughnessTexture = jF
            }
          },
          metadata: jF
        }, HH, oH), (0, XF.i)(FF, null, Tj, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientTexture" in FF,
            get: FF => FF.ambientTexture,
            set: (FF, jF) => {
              FF.ambientTexture = jF
            }
          },
          metadata: jF
        }, vH, WH), (0, XF.i)(FF, null, Lj, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientTextureStrength" in FF,
            get: FF => FF.ambientTextureStrength,
            set: (FF, jF) => {
              FF.ambientTextureStrength = jF
            }
          },
          metadata: jF
        }, tH, KH), (0, XF.i)(FF, null, xj, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientTextureImpactOnAnalyticalLights" in FF,
            get: FF => FF.ambientTextureImpactOnAnalyticalLights,
            set: (FF, jF) => {
              FF.ambientTextureImpactOnAnalyticalLights = jF
            }
          },
          metadata: jF
        }, zH, CH), (0, XF.i)(FF, null, fj, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "opacityTexture" in FF,
            get: FF => FF.opacityTexture,
            set: (FF, jF) => {
              FF.opacityTexture = jF
            }
          },
          metadata: jF
        }, qH, gH), (0, XF.i)(FF, null, aj, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectionTexture" in FF,
            get: FF => FF.reflectionTexture,
            set: (FF, jF) => {
              FF.reflectionTexture = jF
            }
          },
          metadata: jF
        }, iH, lH), (0, XF.i)(FF, null, Vj, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "emissiveTexture" in FF,
            get: FF => FF.emissiveTexture,
            set: (FF, jF) => {
              FF.emissiveTexture = jF
            }
          },
          metadata: jF
        }, sH, ZH), (0, XF.i)(FF, null, Ej, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectivityTexture" in FF,
            get: FF => FF.reflectivityTexture,
            set: (FF, jF) => {
              FF.reflectivityTexture = jF
            }
          },
          metadata: jF
        }, yH, JH), (0, XF.i)(FF, null, dj, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicTexture" in FF,
            get: FF => FF.metallicTexture,
            set: (FF, jF) => {
              FF.metallicTexture = jF
            }
          },
          metadata: jF
        }, RH, DH), (0, XF.i)(FF, null, nj, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallic" in FF,
            get: FF => FF.metallic,
            set: (FF, jF) => {
              FF.metallic = jF
            }
          },
          metadata: jF
        }, hH, bH), (0, XF.i)(FF, null, Bj, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "roughness" in FF,
            get: FF => FF.roughness,
            set: (FF, jF) => {
              FF.roughness = jF
            }
          },
          metadata: jF
        }, OH, YH), (0, XF.i)(FF, null, Aj, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicF0Factor" in FF,
            get: FF => FF.metallicF0Factor,
            set: (FF, jF) => {
              FF.metallicF0Factor = jF
            }
          },
          metadata: jF
        }, XH, QH), (0, XF.i)(FF, null, Uj, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicReflectanceColor" in FF,
            get: FF => FF.metallicReflectanceColor,
            set: (FF, jF) => {
              FF.metallicReflectanceColor = jF
            }
          },
          metadata: jF
        }, mH, IH), (0, XF.i)(FF, null, ej, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useOnlyMetallicFromMetallicReflectanceTexture" in FF,
            get: FF => FF.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (FF, jF) => {
              FF.useOnlyMetallicFromMetallicReflectanceTexture = jF
            }
          },
          metadata: jF
        }, MH, TH), (0, XF.i)(FF, null, Gj, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "metallicReflectanceTexture" in FF,
            get: FF => FF.metallicReflectanceTexture,
            set: (FF, jF) => {
              FF.metallicReflectanceTexture = jF
            }
          },
          metadata: jF
        }, LH, xH), (0, XF.i)(FF, null, Sj, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectanceTexture" in FF,
            get: FF => FF.reflectanceTexture,
            set: (FF, jF) => {
              FF.reflectanceTexture = jF
            }
          },
          metadata: jF
        }, fH, aH), (0, XF.i)(FF, null, wj, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "microSurfaceTexture" in FF,
            get: FF => FF.microSurfaceTexture,
            set: (FF, jF) => {
              FF.microSurfaceTexture = jF
            }
          },
          metadata: jF
        }, VH, EH), (0, XF.i)(FF, null, cj, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "bumpTexture" in FF,
            get: FF => FF.bumpTexture,
            set: (FF, jF) => {
              FF.bumpTexture = jF
            }
          },
          metadata: jF
        }, dH, nH), (0, XF.i)(FF, null, uj, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "lightmapTexture" in FF,
            get: FF => FF.lightmapTexture,
            set: (FF, jF) => {
              FF.lightmapTexture = jF
            }
          },
          metadata: jF
        }, BH, AH), (0, XF.i)(FF, null, rj, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "ambientColor" in FF,
            get: FF => FF.ambientColor,
            set: (FF, jF) => {
              FF.ambientColor = jF
            }
          },
          metadata: jF
        }, UH, eH), (0, XF.i)(FF, null, kj, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "albedoColor" in FF,
            get: FF => FF.albedoColor,
            set: (FF, jF) => {
              FF.albedoColor = jF
            }
          },
          metadata: jF
        }, GH, SH), (0, XF.i)(FF, null, Pj, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseWeight" in FF,
            get: FF => FF.baseWeight,
            set: (FF, jF) => {
              FF.baseWeight = jF
            }
          },
          metadata: jF
        }, wH, cH), (0, XF.i)(FF, null, Nj, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: FF => "baseDiffuseRoughness" in FF,
            get: FF => FF.baseDiffuseRoughness,
            set: (FF, jF) => {
              FF.baseDiffuseRoughness = jF
            }
          },
          metadata: jF
        }, uH, rH), (0, XF.i)(FF, null, Fp, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectivityColor" in FF,
            get: FF => FF.reflectivityColor,
            set: (FF, jF) => {
              FF.reflectivityColor = jF
            }
          },
          metadata: jF
        }, kH, PH), (0, XF.i)(FF, null, jp, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "reflectionColor" in FF,
            get: FF => FF.reflectionColor,
            set: (FF, jF) => {
              FF.reflectionColor = jF
            }
          },
          metadata: jF
        }, NH, Fo), (0, XF.i)(FF, null, pp, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: FF => "emissiveColor" in FF,
            get: FF => FF.emissiveColor,
            set: (FF, jF) => {
              FF.emissiveColor = jF
            }
          },
          metadata: jF
        }, jo, po), (0, XF.i)(FF, null, Hp, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: FF => "microSurface" in FF,
            get: FF => FF.microSurface,
            set: (FF, jF) => {
              FF.microSurface = jF
            }
          },
          metadata: jF
        }, Ho, oo), (0, XF.i)(FF, null, op, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLightmapAsShadowmap" in FF,
            get: FF => FF.useLightmapAsShadowmap,
            set: (FF, jF) => {
              FF.useLightmapAsShadowmap = jF
            }
          },
          metadata: jF
        }, vo, Wo), (0, XF.i)(FF, null, vp, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlphaFromAlbedoTexture" in FF,
            get: FF => FF.useAlphaFromAlbedoTexture,
            set: (FF, jF) => {
              FF.useAlphaFromAlbedoTexture = jF
            }
          },
          metadata: jF
        }, to, Ko), (0, XF.i)(FF, null, Wp, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceAlphaTest" in FF,
            get: FF => FF.forceAlphaTest,
            set: (FF, jF) => {
              FF.forceAlphaTest = jF
            }
          },
          metadata: jF
        }, zo, Co), (0, XF.i)(FF, null, tp, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: FF => "alphaCutOff" in FF,
            get: FF => FF.alphaCutOff,
            set: (FF, jF) => {
              FF.alphaCutOff = jF
            }
          },
          metadata: jF
        }, qo, go), (0, XF.i)(FF, null, Kp, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSpecularOverAlpha" in FF,
            get: FF => FF.useSpecularOverAlpha,
            set: (FF, jF) => {
              FF.useSpecularOverAlpha = jF
            }
          },
          metadata: jF
        }, io, so), (0, XF.i)(FF, null, zp, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useMicroSurfaceFromReflectivityMapAlpha" in FF,
            get: FF => FF.useMicroSurfaceFromReflectivityMapAlpha,
            set: (FF, jF) => {
              FF.useMicroSurfaceFromReflectivityMapAlpha = jF
            }
          },
          metadata: jF
        }, Zo, yo), (0, XF.i)(FF, null, Cp, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMetallicTextureAlpha" in FF,
            get: FF => FF.useRoughnessFromMetallicTextureAlpha,
            set: (FF, jF) => {
              FF.useRoughnessFromMetallicTextureAlpha = jF
            }
          },
          metadata: jF
        }, Jo, Ro), (0, XF.i)(FF, null, qp, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRoughnessFromMetallicTextureGreen" in FF,
            get: FF => FF.useRoughnessFromMetallicTextureGreen,
            set: (FF, jF) => {
              FF.useRoughnessFromMetallicTextureGreen = jF
            }
          },
          metadata: jF
        }, Do, ho), (0, XF.i)(FF, null, gp, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: FF => "useMetallnessFromMetallicTextureBlue" in FF,
            get: FF => FF.useMetallnessFromMetallicTextureBlue,
            set: (FF, jF) => {
              FF.useMetallnessFromMetallicTextureBlue = jF
            }
          },
          metadata: jF
        }, bo, Oo), (0, XF.i)(FF, null, ip, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAmbientOcclusionFromMetallicTextureRed" in FF,
            get: FF => FF.useAmbientOcclusionFromMetallicTextureRed,
            set: (FF, jF) => {
              FF.useAmbientOcclusionFromMetallicTextureRed = jF
            }
          },
          metadata: jF
        }, Yo, Xo), (0, XF.i)(FF, null, lp, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAmbientInGrayScale" in FF,
            get: FF => FF.useAmbientInGrayScale,
            set: (FF, jF) => {
              FF.useAmbientInGrayScale = jF
            }
          },
          metadata: jF
        }, Qo, mo), (0, XF.i)(FF, null, sp, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAutoMicroSurfaceFromReflectivityMap" in FF,
            get: FF => FF.useAutoMicroSurfaceFromReflectivityMap,
            set: (FF, jF) => {
              FF.useAutoMicroSurfaceFromReflectivityMap = jF
            }
          },
          metadata: jF
        }, Io, Mo), (0, XF.i)(FF, null, Zp, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: FF => "usePhysicalLightFalloff" in FF,
            get: FF => FF.usePhysicalLightFalloff
          },
          metadata: jF
        }, null, Bp), (0, XF.i)(FF, null, yp, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: FF => "useGLTFLightFalloff" in FF,
            get: FF => FF.useGLTFLightFalloff
          },
          metadata: jF
        }, null, Bp), (0, XF.i)(FF, null, Jp, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRadianceOverAlpha" in FF,
            get: FF => FF.useRadianceOverAlpha,
            set: (FF, jF) => {
              FF.useRadianceOverAlpha = jF
            }
          },
          metadata: jF
        }, To, Lo), (0, XF.i)(FF, null, Rp, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "useObjectSpaceNormalMap" in FF,
            get: FF => FF.useObjectSpaceNormalMap,
            set: (FF, jF) => {
              FF.useObjectSpaceNormalMap = jF
            }
          },
          metadata: jF
        }, xo, fo), (0, XF.i)(FF, null, Dp, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: FF => "useParallax" in FF,
            get: FF => FF.useParallax,
            set: (FF, jF) => {
              FF.useParallax = jF
            }
          },
          metadata: jF
        }, ao, Vo), (0, XF.i)(FF, null, hp, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: FF => "useParallaxOcclusion" in FF,
            get: FF => FF.useParallaxOcclusion,
            set: (FF, jF) => {
              FF.useParallaxOcclusion = jF
            }
          },
          metadata: jF
        }, Eo, no), (0, XF.i)(FF, null, bp, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: FF => "parallaxScaleBias" in FF,
            get: FF => FF.parallaxScaleBias,
            set: (FF, jF) => {
              FF.parallaxScaleBias = jF
            }
          },
          metadata: jF
        }, Bo, Ao), (0, XF.i)(FF, null, Op, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableLighting" in FF,
            get: FF => FF.disableLighting,
            set: (FF, jF) => {
              FF.disableLighting = jF
            }
          },
          metadata: jF
        }, Uo, eo), (0, XF.i)(FF, null, Yp, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceIrradianceInFragment" in FF,
            get: FF => FF.forceIrradianceInFragment,
            set: (FF, jF) => {
              FF.forceIrradianceInFragment = jF
            }
          },
          metadata: jF
        }, Go, So), (0, XF.i)(FF, null, Xp, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: FF => "maxSimultaneousLights" in FF,
            get: FF => FF.maxSimultaneousLights,
            set: (FF, jF) => {
              FF.maxSimultaneousLights = jF
            }
          },
          metadata: jF
        }, wo, co), (0, XF.i)(FF, null, Qp, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertNormalMapX" in FF,
            get: FF => FF.invertNormalMapX,
            set: (FF, jF) => {
              FF.invertNormalMapX = jF
            }
          },
          metadata: jF
        }, uo, ro), (0, XF.i)(FF, null, mp, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: FF => "invertNormalMapY" in FF,
            get: FF => FF.invertNormalMapY,
            set: (FF, jF) => {
              FF.invertNormalMapY = jF
            }
          },
          metadata: jF
        }, ko, Po), (0, XF.i)(FF, null, Ip, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: FF => "twoSidedLighting" in FF,
            get: FF => FF.twoSidedLighting,
            set: (FF, jF) => {
              FF.twoSidedLighting = jF
            }
          },
          metadata: jF
        }, No, Fv), (0, XF.i)(FF, null, Mp, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: FF => "useAlphaFresnel" in FF,
            get: FF => FF.useAlphaFresnel,
            set: (FF, jF) => {
              FF.useAlphaFresnel = jF
            }
          },
          metadata: jF
        }, jv, pv), (0, XF.i)(FF, null, Tp, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLinearAlphaFresnel" in FF,
            get: FF => FF.useLinearAlphaFresnel,
            set: (FF, jF) => {
              FF.useLinearAlphaFresnel = jF
            }
          },
          metadata: jF
        }, Hv, ov), (0, XF.i)(FF, null, Lp, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: FF => "environmentBRDFTexture" in FF,
            get: FF => FF.environmentBRDFTexture,
            set: (FF, jF) => {
              FF.environmentBRDFTexture = jF
            }
          },
          metadata: jF
        }, vv, Wv), (0, XF.i)(FF, null, xp, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceNormalForward" in FF,
            get: FF => FF.forceNormalForward,
            set: (FF, jF) => {
              FF.forceNormalForward = jF
            }
          },
          metadata: jF
        }, tv, Kv), (0, XF.i)(FF, null, fp, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: FF => "enableSpecularAntiAliasing" in FF,
            get: FF => FF.enableSpecularAntiAliasing,
            set: (FF, jF) => {
              FF.enableSpecularAntiAliasing = jF
            }
          },
          metadata: jF
        }, zv, Cv), (0, XF.i)(FF, null, ap, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: FF => "useHorizonOcclusion" in FF,
            get: FF => FF.useHorizonOcclusion,
            set: (FF, jF) => {
              FF.useHorizonOcclusion = jF
            }
          },
          metadata: jF
        }, qv, gv), (0, XF.i)(FF, null, Vp, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: FF => "useRadianceOcclusion" in FF,
            get: FF => FF.useRadianceOcclusion,
            set: (FF, jF) => {
              FF.useRadianceOcclusion = jF
            }
          },
          metadata: jF
        }, iv, lv), (0, XF.i)(FF, null, Ep, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: FF => "unlit" in FF,
            get: FF => FF.unlit,
            set: (FF, jF) => {
              FF.unlit = jF
            }
          },
          metadata: jF
        }, sv, Zv), (0, XF.i)(FF, null, dp, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: FF => "applyDecalMapAfterDetailMap" in FF,
            get: FF => FF.applyDecalMapAfterDetailMap,
            set: (FF, jF) => {
              FF.applyDecalMapAfterDetailMap = jF
            }
          },
          metadata: jF
        }, yv, Jv), jF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jF
        })
      })(), FF.PBRMATERIAL_OPAQUE = bj.PBRMATERIAL_OPAQUE, FF.PBRMATERIAL_ALPHATEST = bj.PBRMATERIAL_ALPHATEST, FF.PBRMATERIAL_ALPHABLEND = bj.PBRMATERIAL_ALPHABLEND, FF.PBRMATERIAL_ALPHATESTANDBLEND = bj.PBRMATERIAL_ALPHATESTANDBLEND, FF.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = bj.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, FF
    })();
    const no = "KHR_materials_diffuse_transmission";

    function Bo(FF, jF) {
      const pF = jF.subSurface;
      let HF = null;
      return pF.translucencyIntensityTexture ? HF = pF.translucencyIntensityTexture : pF.thicknessTexture && pF.useMaskFromThicknessTexture && (HF = pF.thicknessTexture), HF && !pF.useGltfStyleTextures ? (mF.e.Warn(`${FF}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${jF.name}`, 1), null) : HF
    }
    class Ao {
      constructor(FF) {
        this.name = no, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof Eo && this._isExtensionEnabled(pF)) {
          const jF = Bo(FF, pF);
          return jF && HF.push(jF), pF.subSurface.translucencyColorTexture && HF.push(pF.subSurface.translucencyColorTexture), HF
        }
        return HF
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const jF = FF.subSurface;
        return !!jF.isTranslucencyEnabled && (!FF.unlit && !jF.useAlbedoToTintTranslucency && jF.useGltfStyleTextures && 1 === jF.volumeIndexOfRefraction && 0 === jF.minimumThickness && 0 === jF.maximumThickness)
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((HF => {
          if (pF instanceof Eo && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0;
            const HF = pF.subSurface,
              oF = Bo(FF, pF),
              vF = 0 == HF.translucencyIntensity ? void 0 : HF.translucencyIntensity,
              WF = this._exporter._materialExporter.getTextureInfo(oF) ?? void 0,
              tF = !HF.translucencyColor || HF.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : HF.translucencyColor.RvF(),
              KF = this._exporter._materialExporter.getTextureInfo(HF.translucencyColorTexture) ?? void 0,
              zF = {
                diffuseTransmissionFactor: vF,
                diffuseTransmissionTexture: WF,
                diffuseTransmissionColorFactor: tF,
                diffuseTransmissionColorTexture: KF
              };
            (WF || KF) && this._exporter._materialNeedsUVsSet.add(pF), jF.extensions = jF.extensions || {}, jF.extensions[no] = zF
          }
          HF(jF)
        }))
      }
    }
    let Uo = !1;

    function eo() {
      Uo || (Uo = !0, aH.RegisterExtension(no, (FF => new Ao(FF))))
    }
    eo();
    const Go = "KHR_materials_dispersion";
    class So {
      constructor() {
        this.name = Go, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const jF = FF.subSurface;
        return !(!jF.isRefractionEnabled && !jF.isDispersionEnabled)
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          if (pF instanceof Eo && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0;
            const FF = {
              dispersion: pF.subSurface.dispersion
            };
            jF.extensions = jF.extensions || {}, jF.extensions[Go] = FF
          }
          FF(jF)
        }))
      }
    }
    let wo = !1;

    function co() {
      wo || (wo = !0, aH.RegisterExtension(Go, (() => new So)))
    }
    co();
    const uo = "KHR_materials_emissive_strength";
    class ro {
      constructor() {
        this.name = uo, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(FF, jF, pF) {
        return await new Promise((FF => {
          if (!(pF instanceof Eo)) return FF(jF);
          const HF = pF.emissiveColor.scale(pF.emissiveIntensity),
            oF = Math.max(...HF.RvF());
          if (oF > 1) {
            jF.emissiveFactor = HF.scale(1 / oF).RvF(), this._wasUsed = !0;
            const FF = {
              emissiveStrength: oF
            };
            jF.extensions || (jF.extensions = {}), jF.extensions[uo] = FF
          } else jF.emissiveFactor = HF.RvF();
          return FF(jF)
        }))
      }
    }
    let ko = !1;

    function Po() {
      ko || (ko = !0, aH.RegisterExtension(uo, (() => new ro)))
    }
    Po();
    const No = "KHR_materials_ior";
    class Fv {
      constructor() {
        this.name = No, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(FF) {
        return !FF.unlit && (FF instanceof Pj ? 1.5 != FF.specularIor : FF instanceof Eo && (void 0 != FF.indexOfRefraction && 1.5 != FF.indexOfRefraction))
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          if (pF instanceof Eo && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0;
            const FF = {
              ior: pF.indexOfRefraction
            };
            jF.extensions = jF.extensions || {}, jF.extensions[No] = FF
          } else if (pF instanceof Pj && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0;
            const FF = {
              ior: pF.specularIor
            };
            jF.extensions = jF.extensions || {}, jF.extensions[No] = FF
          }
          FF(jF)
        }))
      }
    }
    let jv = !1;

    function pv() {
      jv || (jv = !0, aH.RegisterExtension(No, (() => new Fv)))
    }
    pv();
    const Hv = "KHR_materials_iridescence";
    class ov {
      constructor(FF) {
        this.name = Hv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof bj) {
          if (pF.iridescence.isEnabled) return pF.iridescence.texture && HF.push(pF.iridescence.texture), pF.iridescence.thicknessTexture && pF.iridescence.thicknessTexture !== pF.iridescence.texture && HF.push(pF.iridescence.thicknessTexture), HF
        } else if (pF instanceof Pj && pF.thinFilmWeight > 0) return pF.thinFilmWeightTexture && HF.push(pF.thinFilmWeightTexture), pF.thinFilmThicknessTexture && pF.thinFilmThicknessTexture !== pF.thinFilmWeightTexture && HF.push(pF.thinFilmThicknessTexture), HF;
        return []
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          if (pF instanceof bj) {
            if (!pF.iridescence.isEnabled) return void FF(jF);
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            const HF = this._exporter._materialExporter.getTextureInfo(pF.iridescence.texture),
              oF = this._exporter._materialExporter.getTextureInfo(pF.iridescence.thicknessTexture),
              vF = {
                iridescenceFactor: pF.iridescence.intensity,
                iridescenceIor: pF.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: pF.iridescence.minimumThickness,
                iridescenceThicknessMaximum: pF.iridescence.maximumThickness,
                iridescenceTexture: HF ?? void 0,
                iridescenceThicknessTexture: oF ?? void 0
              };
            null === vF.iridescenceTexture && null === vF.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[Hv] = vF
          } else if (pF instanceof Pj) {
            if (pF.thinFilmWeight <= 0) return void FF(jF);
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            const HF = this._exporter._materialExporter.getTextureInfo(pF.thinFilmWeightTexture),
              oF = this._exporter._materialExporter.getTextureInfo(pF.thinFilmThicknessTexture),
              vF = {
                iridescenceFactor: pF.thinFilmWeight,
                iridescenceIor: pF.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * pF.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * pF.thinFilmThickness,
                iridescenceTexture: HF ?? void 0,
                iridescenceThicknessTexture: oF ?? void 0
              };
            null === vF.iridescenceTexture && null === vF.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[Hv] = vF
          }
          FF(jF)
        }))
      }
    }
    let vv = !1;

    function Wv() {
      vv || (vv = !0, aH.RegisterExtension(Hv, (FF => new ov(FF))))
    }
    Wv();
    const tv = "KHR_materials_sheen";
    class Kv {
      constructor(FF) {
        this.name = tv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        return pF instanceof Eo && pF.sheen.isEnabled && pF.sheen.texture ? [pF.sheen.texture] : []
      }
      async postExportMaterialAsync(FF, jF, pF) {
        return await new Promise((FF => {
          if (pF instanceof Eo) {
            if (!pF.sheen.isEnabled) return void FF(jF);
            this._wasUsed = !0, null == jF.extensions && (jF.extensions = {});
            const HF = {
              sheenColorFactor: pF.sheen.color.RvF(),
              sheenRoughnessFactor: pF.sheen.roughness ?? 0
            };
            null === HF.sheenColorTexture && null === HF.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(pF), pF.sheen.texture && (HF.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(pF.sheen.texture) ?? void 0), pF.sheen.textureRoughness && !pF.sheen.useRoughnessFromMainTexture ? HF.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(pF.sheen.textureRoughness) ?? void 0 : pF.sheen.texture && pF.sheen.useRoughnessFromMainTexture && (HF.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(pF.sheen.texture) ?? void 0), jF.extensions[tv] = HF
          }
          FF(jF)
        }))
      }
    }
    let zv = !1;

    function Cv() {
      zv || (zv = !0, aH.RegisterExtension(tv, (FF => new Kv(FF))))
    }
    Cv();
    const qv = "KHR_materials_fuzz";

    function gv(FF, jF) {
      const pF = new MF.g(jF.name, jF.TE());
      return pF._texture = FF, pF.coordinatesIndex = jF.coordinatesIndex, jF instanceof MF.g && (pF.uOffset = jF.uOffset, pF.vOffset = jF.vOffset, pF.uScale = jF.uScale, pF.vScale = jF.vScale, pF.wAng = jF.wAng), pF.wrapU = jF.wrapU, pF.wrapV = jF.wrapV, pF
    }
    class iv {
      constructor(FF) {
        this.name = qv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = FF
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
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        if (pF instanceof Pj) {
          const FF = [];
          if (pF.fuzzWeight > 0) {
            pF.fuzzWeightTexture && FF.push(pF.fuzzWeightTexture);
            let jF = !1;
            if (pF.fuzzRoughnessTexture && (pF._useFuzzRoughnessFromTextureAlpha ? FF.push(pF.fuzzRoughnessTexture) : jF = !0), pF.fuzzColorTexture && !jF && FF.push(pF.fuzzColorTexture), jF) {
              const jF = function(FF) {
                const jF = FF.fuzzColorTexture,
                  pF = jF && jF.getInternalTexture() ? jF.getInternalTexture().uniqueId : "NoFuzzColor",
                  HF = FF.fuzzRoughnessTexture;
                return `FuzzColor_${pF}_FuzzRoughness_${HF&&HF.getInternalTexture()?HF.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(pF);
              if (!this._cachedInternalTexturesMap[jF]) {
                const FF = await async function(FF) {
                  const jF = FF.TE(),
                    pF = FF.fuzzColorTexture,
                    HF = FF.fuzzRoughnessTexture;
                  return pF || HF ? (await Wp("FuzzTexture", zp(pF ? tp(pF, 0) : Kp(1), pF ? tp(pF, 1) : Kp(1), pF ? tp(pF, 2) : Kp(1), HF ? tp(HF, FF._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : Kp(1)), jF)).getInternalTexture() : null
                }(pF);
                FF && (this._cachedInternalTexturesMap[jF] = FF)
              }
              this._cachedInternalTexturesMap[jF] && (pF.fuzzColorTexture && (this._mergedTexturesMap[pF.fuzzColorTexture.uniqueId] = gv(this._cachedInternalTexturesMap[jF], pF.fuzzColorTexture), FF.push(this._mergedTexturesMap[pF.fuzzColorTexture.uniqueId])), pF.fuzzRoughnessTexture && (this._mergedTexturesMap[pF.fuzzRoughnessTexture.uniqueId] = gv(this._cachedInternalTexturesMap[jF], pF.fuzzRoughnessTexture), FF.push(this._mergedTexturesMap[pF.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return FF
        }
        return []
      }
      async postExportMaterialAsync(FF, jF, pF) {
        return await new Promise((FF => {
          if (pF instanceof Pj) {
            if (0 == pF.fuzzWeight) return void FF(jF);
            this._wasUsed = !0, null == jF.extensions && (jF.extensions = {});
            const HF = {
              fuzzFactor: pF.fuzzWeight,
              fuzzColorFactor: pF.fuzzColor.RvF(),
              fuzzRoughnessFactor: pF.fuzzRoughness
            };
            let oF, vF;
            pF.fuzzWeightTexture && (HF.fuzzTexture = this._exporter._materialExporter.getTextureInfo(pF.fuzzWeightTexture) ?? void 0), pF.fuzzColorTexture && (oF = this._mergedTexturesMap[pF.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[pF.fuzzColorTexture.uniqueId] : pF.fuzzColorTexture, HF.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(oF) ?? void 0), pF.fuzzRoughnessTexture && (vF = this._mergedTexturesMap[pF.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[pF.fuzzRoughnessTexture.uniqueId] : pF.fuzzRoughnessTexture, HF.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(vF) ?? void 0), null === HF.fuzzColorTexture && null === HF.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[qv] = HF
          }
          FF(jF)
        }))
      }
    }
    let lv = !1;

    function sv() {
      lv || (lv = !0, aH.RegisterExtension(qv, (FF => new iv(FF))))
    }
    sv();
    const Zv = "KHR_materials_specular";
    class yv {
      constructor(FF) {
        this.name = Zv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        return pF instanceof Eo && this._isExtensionEnabled(pF) ? (pF.metallicReflectanceTexture && HF.push(pF.metallicReflectanceTexture), pF.reflectanceTexture && HF.push(pF.reflectanceTexture), HF) : HF
      }
      _isExtensionEnabled(FF) {
        return !FF.unlit && (void 0 != FF.metallicF0Factor && 1 != FF.metallicF0Factor || void 0 != FF.metallicReflectanceColor && !FF.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(FF))
      }
      _hasTexturesExtension(FF) {
        return null != FF.metallicReflectanceTexture || null != FF.reflectanceTexture
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          var HF;
          if (pF instanceof Eo && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0, jF.extensions = jF.extensions || {};
            const FF = this._exporter._materialExporter.getTextureInfo(pF.metallicReflectanceTexture) ?? void 0,
              HF = this._exporter._materialExporter.getTextureInfo(pF.reflectanceTexture) ?? void 0,
              oF = {
                specularFactor: 1 == pF.metallicF0Factor ? void 0 : pF.metallicF0Factor,
                specularTexture: FF,
                specularColorFactor: pF.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : pF.metallicReflectanceColor.RvF(),
                specularColorTexture: HF
              };
            this._hasTexturesExtension(pF) && this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[Zv] = oF
          } else if (pF instanceof Pj) {
            jF.extensions = jF.extensions || {};
            const oF = this._exporter._materialExporter.getTextureInfo(pF.specularWeightTexture) ?? void 0,
              vF = this._exporter._materialExporter.getTextureInfo(pF.specularColorTexture) ?? void 0,
              WF = 1 == pF.specularWeight ? void 0 : pF.specularWeight,
              tF = pF.specularColor.equalsFloats(1, 1, 1) ? void 0 : pF.specularColor.RvF();
            if (!vF && !oF && void 0 === WF && void 0 === tF) return FF(jF);
            this._wasUsed = !0;
            const KF = {
                specularEdgeColorEnabled: !0
              },
              zF = {
                specularFactor: WF,
                specularTexture: oF,
                specularColorFactor: tF,
                specularColorTexture: vF,
                extensions: {}
              };
            zF.extensions.EXT_materials_specular_edge_color = KF, (HF = this._exporter._glTF).extensionsUsed || (HF.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (oF || vF) && this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[Zv] = zF
          }
          FF(jF)
        }))
      }
    }
    let Jv = !1;

    function Rv() {
      Jv || (Jv = !0, aH.RegisterExtension(Zv, (FF => new yv(FF))))
    }
    Rv();
    const Dv = "KHR_materials_transmission";
    class hv {
      constructor(FF) {
        this.name = Dv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof Eo) {
          if (this._isExtensionEnabled(pF)) return pF.subSurface.refractionIntensityTexture && pF.subSurface.useGltfStyleTextures && HF.push(pF.subSurface.refractionIntensityTexture), HF
        } else pF instanceof Pj && (pF.transmissionWeight > 0 && pF.transmissionWeightTexture && (HF.push(pF.transmissionWeightTexture), pF.transmissionColorTexture && HF.push(pF.transmissionColorTexture)), pF.subsurfaceWeight > 0 && pF.subsurfaceWeightTexture && HF.push(pF.subsurfaceWeightTexture));
        return HF
      }
      _isExtensionEnabled(FF) {
        if (FF instanceof Pj && !FF.unlit) return FF.transmissionWeight > 0 || FF.subsurfaceWeight > 0;
        if (FF instanceof Eo && !FF.unlit) {
          const jF = FF.subSurface;
          return jF.isRefractionEnabled && void 0 != jF.refractionIntensity && 0 != jF.refractionIntensity || null != jF.refractionIntensityTexture && jF.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(FF, jF, pF) {
        if (!this._isExtensionEnabled(pF)) return jF;
        if (pF instanceof Eo) {
          this._wasUsed = !0;
          const HF = pF.subSurface,
            oF = {
              transmissionFactor: 0 === HF.refractionIntensity ? void 0 : HF.refractionIntensity
            };
          if (HF.refractionIntensityTexture)
            if (HF.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(pF);
              const FF = this._exporter._materialExporter.getTextureInfo(HF.refractionIntensityTexture);
              FF && (oF.transmissionTexture = FF)
            } else mF.e.Warn(`${FF}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          jF.extensions || (jF.extensions = {}), jF.extensions[Dv] = oF
        } else if (pF instanceof Pj) {
          this._wasUsed = !0;
          const FF = {
            transmissionFactor: (1 - pF.transmissionWeight) * pF.subsurfaceWeight + pF.transmissionWeight
          };
          if (pF.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(pF);
            const jF = this._exporter._materialExporter.getTextureInfo(pF.transmissionWeightTexture);
            jF && (FF.transmissionTexture = jF)
          } else if (pF.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(pF);
            const jF = this._exporter._materialExporter.getTextureInfo(pF.subsurfaceWeightTexture);
            jF && (FF.transmissionTexture = jF)
          }
          if (0 == pF.transmissionDepth && (!pF.transmissionColor.equals(SF.e.White()) || pF.transmissionColorTexture) && jF.pbrMetallicRoughness && (jF.pbrMetallicRoughness.baseColorFactor || (jF.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), jF.pbrMetallicRoughness.baseColorFactor[0] *= pF.transmissionColor.r, jF.pbrMetallicRoughness.baseColorFactor[1] *= pF.transmissionColor.g, jF.pbrMetallicRoughness.baseColorFactor[2] *= pF.transmissionColor.b, pF.transmissionColorTexture && !jF.pbrMetallicRoughness.baseColorTexture)) {
            const FF = this._exporter._materialExporter.getTextureInfo(pF.transmissionColorTexture);
            FF && (jF.pbrMetallicRoughness.baseColorTexture = FF, this._exporter._materialNeedsUVsSet.add(pF))
          }
          jF.extensions || (jF.extensions = {}), jF.extensions[Dv] = FF
        }
        return jF
      }
    }
    let bv = !1;

    function Ov() {
      bv || (bv = !0, aH.RegisterExtension(Dv, (FF => new hv(FF))))
    }
    Ov();
    var Yv = pF(43057);
    const Xv = "KHR_materials_unlit";
    class Qv {
      constructor() {
        this.name = Xv, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          let HF = !1;
          pF instanceof Eo ? HF = pF.unlit : pF instanceof Yv.h && (HF = pF.disableLighting), HF && (this._wasUsed = !0, null == jF.extensions && (jF.extensions = {}), jF.extensions[Xv] = {}), FF(jF)
        }))
      }
    }
    let mv = !1;

    function Iv() {
      mv || (mv = !0, aH.RegisterExtension(Xv, (() => new Qv)))
    }
    Iv();
    const Mv = "KHR_materials_volume";
    class Tv {
      constructor(FF) {
        this.name = Mv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof Eo) {
          if (this._isExtensionEnabled(pF)) return pF.subSurface.thicknessTexture && HF.push(pF.subSurface.thicknessTexture), HF
        } else pF instanceof Pj && (pF.transmissionWeight > 0 || pF.subsurfaceWeight > 0) && pF.geometryThicknessTexture && HF.push(pF.geometryThicknessTexture);
        return HF
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const jF = FF.subSurface;
        return !(!jF.isRefractionEnabled && !jF.isTranslucencyEnabled) && (void 0 != jF.maximumThickness && 0 != jF.maximumThickness || void 0 != jF.tintColorAtDistance && jF.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != jF.tintColor && jF.tintColor != SF.e.White() || this._hasTexturesExtension(FF))
      }
      _hasTexturesExtension(FF) {
        return null != FF.subSurface.thicknessTexture
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          if (pF instanceof Eo && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0;
            const FF = pF.subSurface,
              HF = {
                thicknessFactor: 0 == FF.maximumThickness ? void 0 : FF.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(FF.thicknessTexture) ?? void 0,
                attenuationDistance: FF.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : FF.tintColorAtDistance,
                attenuationColor: FF.tintColor.equalsFloats(1, 1, 1) ? void 0 : FF.tintColor.RvF()
              };
            this._hasTexturesExtension(pF) && this._exporter._materialNeedsUVsSet.add(pF), jF.extensions = jF.extensions || {}, jF.extensions[Mv] = HF
          } else if (pF instanceof Pj) {
            const FF = pF.transmissionWeight > 0 && !pF.geometryThinWalled,
              HF = pF.subsurfaceWeight > 0 && !pF.geometryThinWalled;
            if (FF || HF) {
              this._wasUsed = !0;
              const oF = pF.geometryThickness,
                vF = this._exporter._materialExporter.getTextureInfo(pF.geometryThicknessTexture) ?? void 0;
              let WF;
              vF && this._exporter._materialNeedsUVsSet.add(pF);
              const tF = SF.e.White().RvF();
              if (FF && pF.transmissionDepth > 0) {
                const FF = 1 / pF.transmissionDepth;
                let jF = new dF.q(-Math.log(pF.transmissionColor.r) * FF, -Math.log(pF.transmissionColor.g) * FF, -Math.log(pF.transmissionColor.b) * FF);
                const HF = new dF.q(pF.transmissionScatter.r * FF, pF.transmissionScatter.g * FF, pF.transmissionScatter.b * FF),
                  oF = jF.subtract(HF),
                  vF = Math.min(oF.x, oF.y, oF.z);
                vF < 0 && (oF.x = oF.x - vF, oF.y = oF.y - vF, oF.z = oF.z - vF), jF = oF.add(HF);
                WF = 1 / Math.max(jF.x, jF.y, jF.z), tF[0] = Math.exp(-jF.x * WF), tF[1] = Math.exp(-jF.y * WF), tF[2] = Math.exp(-jF.z * WF)
              } else WF = Number.MAX_VALUE, tF[0] = 1, tF[1] = 1, tF[2] = 1;
              let KF = 1;
              const zF = SF.e.White().RvF();
              if (HF) {
                const FF = pF.subsurfaceRadius,
                  jF = pF.subsurfaceRadiusScale,
                  HF = new dF.q(jF.r, jF.g, jF.b).multiplyByFloats(FF, FF, FF),
                  oF = new dF.q(1 / Math.max(HF.x, 1e-6), 1 / Math.max(HF.y, 1e-6), 1 / Math.max(HF.z, 1e-6));
                KF = 1 / Math.max(oF.x, oF.y, oF.z), zF[0] = Math.exp(-oF.x * KF), zF[1] = Math.exp(-oF.y * KF), zF[2] = Math.exp(-oF.z * KF)
              }
              const CF = (1 - pF.transmissionWeight) * pF.subsurfaceWeight,
                qF = CF + pF.transmissionWeight,
                gF = 1 / Math.max(qF, 1e-6),
                iF = pF.transmissionWeight * gF,
                lF = CF * gF,
                sF = tF.map(((FF, jF) => FF * iF + zF[jF] * lF)),
                ZF = {
                  thicknessFactor: oF,
                  thicknessTexture: vF,
                  attenuationDistance: WF * iF + KF * lF,
                  attenuationColor: sF
                };
              jF.extensions = jF.extensions || {}, jF.extensions[Mv] = ZF
            }
          }
          FF(jF)
        }))
      }
    }
    let Lv = !1;

    function xv() {
      Lv || (Lv = !0, aH.RegisterExtension(Mv, (FF => new Tv(FF))))
    }
    xv();
    const fv = "KHR_materials_volume_scatter";
    class av {
      constructor(FF) {
        this.name = fv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        return pF instanceof Pj && (pF.transmissionWeight > 0 && pF.transmissionScatterTexture && HF.push(pF.transmissionScatterTexture), pF.subsurfaceWeight > 0 && pF.subsurfaceColorTexture && HF.push(pF.subsurfaceColorTexture)), HF
      }
      _isExtensionEnabled(FF) {
        if (FF.unlit) return !1;
        const jF = FF.transmissionWeight > 0 && !FF.geometryThinWalled && FF.transmissionDepth > 0 && !FF.transmissionScatter.equals(SF.e.Black()),
          pF = FF.subsurfaceWeight > 0 && !FF.geometryThinWalled;
        return !(!jF && !pF)
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          if (pF instanceof Pj && this._isExtensionEnabled(pF)) {
            this._wasUsed = !0;
            let FF = dF.q.Zero(),
              HF = 0;
            if (pF.transmissionWeight > 0) {
              FF = function(FF) {
                const jF = new dF.q(Math.sqrt(1 - FF.x), Math.sqrt(1 - FF.y), Math.sqrt(1 - FF.z)),
                  pF = new dF.q(1, 1, 1),
                  HF = pF.subtract(jF),
                  oF = pF.subtract(new dF.q(.139, .139, .139).multiplyInPlace(jF)),
                  vF = pF.add(new dF.q(1.17, 1.17, 1.17).multiplyInPlace(jF));
                return HF.multiplyInPlace(oF).divideInPlace(vF)
              }(new dF.q(pF.transmissionScatter.r, pF.transmissionScatter.g, pF.transmissionScatter.b)), HF = pF.transmissionScatterAnisotropy
            }
            const oF = dF.q.Zero();
            let vF = 0;
            pF.subsurfaceWeight > 0 && (oF.set(pF.subsurfaceColor.r, pF.subsurfaceColor.g, pF.subsurfaceColor.b), vF = pF.subsurfaceScatterAnisotropy);
            const WF = (1 - pF.transmissionWeight) * pF.subsurfaceWeight,
              tF = WF + pF.transmissionWeight,
              KF = 1 / Math.max(tF, 1e-6),
              zF = pF.transmissionWeight * KF,
              CF = WF * KF,
              qF = {
                multiscatterColorFactor: FF.multiplyByFloats(zF, zF, zF).addInPlace(oF.multiplyByFloats(CF, CF, CF)).RvF(),
                scatterAnisotropy: HF * zF + vF * CF
              };
            if (pF.subsurfaceWeight > 0 && pF.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(pF);
              const FF = this._exporter._materialExporter.getTextureInfo(pF.subsurfaceColorTexture);
              FF && (qF.multiscatterColorTexture = FF)
            } else if (pF.transmissionWeight > 0 && pF.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(pF);
              const FF = this._exporter._materialExporter.getTextureInfo(pF.transmissionScatterTexture);
              FF && (qF.multiscatterColorTexture = FF)
            }
            jF.extensions = jF.extensions || {}, jF.extensions[fv] = qF
          }
          FF(jF)
        }))
      }
    }
    let Vv = !1;

    function Ev() {
      Vv || (Vv = !0, aH.RegisterExtension(fv, (FF => new av(FF)), 101))
    }
    Ev();
    const dv = "KHR_materials_diffuse_roughness";
    class nv {
      constructor(FF) {
        this.name = dv, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(FF, jF, pF) {
        const HF = [];
        if (pF instanceof bj) {
          if (pF._baseDiffuseRoughness) return pF._baseDiffuseRoughnessTexture && HF.push(pF._baseDiffuseRoughnessTexture), HF
        } else if (pF instanceof Pj && pF.baseDiffuseRoughness) return pF.baseDiffuseRoughnessTexture && HF.push(pF.baseDiffuseRoughnessTexture), HF;
        return []
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          let HF = null,
            oF = null;
          if (pF instanceof bj ? (HF = pF._baseDiffuseRoughness, oF = pF._baseDiffuseRoughnessTexture) : pF instanceof Pj && (HF = pF.baseDiffuseRoughness, oF = pF.baseDiffuseRoughnessTexture), !HF) return void FF(jF);
          this._wasUsed = !0, jF.extensions = jF.extensions || {};
          const vF = {
            diffuseRoughnessFactor: HF,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(oF) ?? void 0
          };
          null !== vF.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(pF), jF.extensions[dv] = vF, FF(jF)
        }))
      }
    }
    let Bv = !1;

    function Av() {
      Bv || (Bv = !0, aH.RegisterExtension(dv, (FF => new nv(FF))))
    }
    Av();
    const Uv = "KHR_materials_openpbr";
    class ev {
      constructor() {
        this.name = Uv, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(FF, jF, pF) {
        return new Promise((FF => {
          pF instanceof Pj && (this._wasUsed = !0, jF.extensions = jF.extensions || {}, jF.extensions[Uv] = {}), FF(jF)
        }))
      }
    }
    let Gv = !1;

    function Sv() {
      Gv || (Gv = !0, aH.RegisterExtension(Uv, (() => new ev)))
    }
    Sv();
    const wv = "KHR_texture_transform";
    class cv {
      constructor() {
        this.name = wv, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(FF, jF, pF) {
        if (pF.TE() || Yj.l.Warn(`${FF}: "scene" is not defined for Babylon texture ${pF.name}!`), (0 !== pF.uAng || 0 !== pF.vAng) && (Yj.l.Warn(`${FF}: Texture ${pF.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== pF.uRotationCenter || 0 !== pF.vRotationCenter)) return;
        const HF = {};
        let oF = !1;
        if (0 === pF.uOffset && 0 === pF.vOffset || (HF.offset = [pF.uOffset, pF.vOffset], oF = !0), 1 === pF.uScale && 1 === pF.vScale || (HF.scale = [pF.uScale, pF.vScale], oF = !0), 0 !== pF.wAng) {
          if (0 !== pF.uRotationCenter || 0 !== pF.vRotationCenter) {
            if (pF.homogeneousRotationInUVTransform && pF.uScale !== pF.vScale) return void Yj.l.Warn(`${FF}: Texture ${pF.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${wv}.`);
            Yj.l.Warn(`${FF}: Texture ${pF.name} with non-origin rotation center will be exported using an adjusted offset with ${wv}.`), HF.offset = function(FF) {
              const {
                uOffset: jF,
                vOffset: pF,
                uRotationCenter: HF,
                vRotationCenter: oF,
                uScale: vF,
                vScale: WF,
                wAng: tF
              } = FF, KF = Math.cos(tF), zF = Math.sin(tF), CF = HF * vF, qF = oF * WF;
              return [jF + (CF * (1 - KF) + qF * zF), pF + (qF * (1 - KF) - CF * zF)]
            }(pF)
          }
          HF.rotation = -pF.wAng, oF = !0
        }
        0 !== pF.coordinatesIndex && (HF.texCoord = pF.coordinatesIndex, oF = !0), oF && (this._wasUsed = !0, jF.extensions || (jF.extensions = {}), jF.extensions[wv] = HF)
      }
    }
    let uv = !1;

    function rv() {
      uv || (uv = !0, aH.RegisterExtension(wv, (() => new cv)))
    }
    rv();
    var kv = pF(42853);
    const Pv = "KHR_texture_basisu";
    class Nv {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = Pv, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      postExportTexture(FF, jF) {
        const pF = this._exporter._textures[jF.index],
          HF = pF.source;
        if (void 0 === HF) return;
        const oF = this._exporter._images[HF];
        "image/ktx2" === (oF.mimeType || (0, kv.j)(oF.uri)) && (pF.source = void 0, pF.extensions || (pF.extensions = {}), pF.extensions[Pv] = {
          source: HF
        }, this._wasUsed = !0)
      }
    }
    let FW = !1;

    function jW() {
      FW || (FW = !0, aH.RegisterExtension(Pv, (FF => new Nv(FF))))
    }
    jW();
    const pW = "EXT_texture_webp";
    class HW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = pW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      postExportTexture(FF, jF) {
        const pF = this._exporter._textures[jF.index],
          HF = pF.source;
        if (void 0 === HF) return;
        const oF = this._exporter._images[HF];
        "image/webp" === (oF.mimeType || (0, kv.j)(oF.uri)) && (pF.source = void 0, pF.extensions || (pF.extensions = {}), pF.extensions[pW] = {
          source: HF
        }, this._wasUsed = !0)
      }
    }
    let oW = !1;

    function vW() {
      oW || (oW = !0, aH.RegisterExtension(pW, (FF => new HW(FF))))
    }
    vW();
    const WW = "EXT_texture_avif";
    class tW {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(FF) {
        this.name = WW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
      }
      dispose() {}
      postExportTexture(FF, jF) {
        const pF = this._exporter._textures[jF.index],
          HF = pF.source;
        if (void 0 === HF) return;
        const oF = this._exporter._images[HF];
        "image/avif" === (oF.mimeType || (0, kv.j)(oF.uri)) && (pF.source = void 0, pF.extensions || (pF.extensions = {}), pF.extensions[WW] = {
          source: HF
        }, this._wasUsed = !0)
      }
    }
    let KW = !1;

    function zW() {
      KW || (KW = !0, aH.RegisterExtension(WW, (FF => new tW(FF))))
    }
    zW();
    class CW {
      static CreateSTL(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const zF = function(FF, jF, pF) {
            const oF = [3 * FF[pF], 3 * FF[pF + 1], 3 * FF[pF + 2]],
              vF = [new HF.wl(jF[oF[0]], jF[oF[0] + 2], jF[oF[0] + 1]), new HF.wl(jF[oF[1]], jF[oF[1] + 2], jF[oF[1] + 1]), new HF.wl(jF[oF[2]], jF[oF[2] + 2], jF[oF[2] + 1])],
              WF = vF[0].subtract(vF[1]),
              tF = vF[2].subtract(vF[1]);
            return {
              v: vF,
              n: HF.wl.Cross(tF, WF).normalize()
            }
          },
          qF = function(FF, jF, pF, HF) {
            return jF = gF(FF, jF, pF.x, HF), jF = gF(FF, jF, pF.y, HF), gF(FF, jF, pF.z, HF)
          },
          gF = function(FF, jF, pF, HF) {
            return FF.setFloat32(jF, pF, HF), jF + 4
          },
          lF = function(FF) {
            if (tF) {
              let jF = FF;
              FF instanceof iF.e && (jF = FF.AKF);
              const pF = jF.getVerticesData(CF.f.PositionKind, !0, !0);
              if (!pF) return [];
              const oF = HF.wl.Zero();
              let vF;
              for (vF = 0; vF < pF.length; vF += 3) HF.wl.TransformCoordinatesFromFloatsToRef(pF[vF], pF[vF + 1], pF[vF + 2], FF.computeWorldMatrix(!0), oF).toArray(pF, vF);
              return pF
            }
            return FF.getVerticesData(CF.f.PositionKind) || []
          };
        tF && (WF = !0);
        let sF = "",
          ZF = 0,
          yF = 0;
        if (oF) {
          for (let pF = 0; pF < FF.length; pF++) {
            const jF = FF[pF].DvF();
            ZF += jF ? jF.length / 3 : 0
          }
          const jF = new ArrayBuffer(84 + 50 * ZF);
          sF = new DataView(jF), yF += 80, sF.setUint32(yF, ZF, vF), yF += 4
        } else KF || (sF = "solid stlmesh\r\n");
        for (let HF = 0; HF < FF.length; HF++) {
          const jF = FF[HF];
          !oF && KF && (sF += "solid " + jF.name + "\r\n"), !WF && jF instanceof CH.b && jF.bakeCurrentTransformIntoVertices();
          const pF = lF(jF),
            tF = jF.DvF() || [];
          for (let FF = 0; FF < tF.length; FF += 3) {
            const jF = zF(tF, pF, FF);
            oF ? (yF = qF(sF, yF, jF.n, vF), yF = qF(sF, yF, jF.v[0], vF), yF = qF(sF, yF, jF.v[1], vF), yF = qF(sF, yF, jF.v[2], vF), yF += 2) : (sF += "\tfacet normal " + jF.n.x + " " + jF.n.y + " " + jF.n.z + "\r\n", sF += "\t\touter loop\r\n", sF += "\t\t\tvertex " + jF.v[0].x + " " + jF.v[0].y + " " + jF.v[0].z + "\r\n", sF += "\t\t\tvertex " + jF.v[1].x + " " + jF.v[1].y + " " + jF.v[1].z + "\r\n", sF += "\t\t\tvertex " + jF.v[2].x + " " + jF.v[2].y + " " + jF.v[2].z + "\r\n", sF += "\t\tendloop\r\n", sF += "\tendfacet\r\n")
          }!oF && KF && (sF += "endsolid " + name + "\r\n")
        }
        if (oF || KF || (sF += "endsolid stlmesh"), jF) {
          const FF = document.createElement("a"),
            jF = new Blob([sF], {
              type: "application/octet-stream"
            });
          FF.href = window.URL.createObjectURL(jF), FF.download = pF + ".stl", FF.click()
        }
        return sF
      }
    }

    function qW(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const oF = [];
      for (let vF = 0; vF < FF.length / pF; vF++) {
        const WF = FF[vF * pF] * (HF ? -1 : 1),
          tF = FF[vF * pF + 1],
          KF = FF[vF * pF + 2];
        oF.push(`(${WF.toPrecision(jF.precision)}, ${tF.toPrecision(jF.precision)}, ${KF.toPrecision(jF.precision)})`)
      }
      return oF.join(", ")
    }

    function gW(FF, jF) {
      const pF = [];
      for (let HF = 0; HF < FF.length / 2; HF++) {
        const oF = FF[2 * HF],
          vF = FF[2 * HF + 1];
        pF.push(`(${oF.toPrecision(jF.precision)}, ${(1-vF).toPrecision(jF.precision)})`)
      }
      return pF.join(", ")
    }

    function iW(FF, jF, pF, HF) {
      const oF = FF.getVerticesData(CF.f.PositionKind),
        vF = FF.getVerticesData(CF.f.NormalKind);
      if (oF && vF) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${pF}"\n\t\tint[] faceVertexCounts = [${function(FF){const jF=FF.DvF()?.length?FF.getTotalIndices():FF.getTotalVertices();return Array(jF/3).fill(3).join(", ")}(FF)}]\n\t\tint[] faceVertexIndices = [${function(FF){const jF=FF.DvF(),pF=jF?.length??FF.getTotalVertices(),HF=[];if(null!==jF)for(let oF=0;oF<pF;oF++)HF.push(jF[oF]);else for(let oF=0;oF<pF;oF++)HF.push(oF);return HF.join(", ")}(FF)}]\n\t\tnormal3f[] normals = [${qW(vF,jF,void 0,HF)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${qW(oF,jF,void 0,HF)}]\n        ${function(FF,jF){let pF="";for(let oF=0;oF<4;oF++){const HF=oF>0?oF:"",vF=FF.getVerticesData(CF.f.UVKind+(HF?HF+1:""));vF&&(pF+=`\n\t\ttexCoord2f[] primvars:st${HF} = [${gW(vF,jF)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const HF=FF.getVerticesData(CF.f.ColorKind);return HF&&(pF+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        qW(HF, jF, HF.length / FF.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),pF}(FF,jF)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function lW(FF, jF, pF, HF) {
      return `\n        def "Geometry"\n        {\n        ${iW(FF,jF,pF,HF)}\n        }\n        `
    }

    function sW(FF) {
      let jF = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return jF += FF, fflate.strToU8(jF)
    }

    function ZW(FF) {
      const jF = FF.m;
      return `( ${yW(jF,0)}, ${yW(jF,4)}, ${yW(jF,8)}, ${yW(jF,12)} )`
    }

    function yW(FF, jF) {
      return `(${FF[jF+0]}, ${FF[jF+1]}, ${FF[jF+2]}, ${FF[jF+3]})`
    }

    function JW(FF, jF) {
      const pF = "Object_" + FF.uniqueId,
        HF = ZW(jF);
      return `def Xform "${pF}" (\n\tprepend references = @./geometries/Geometry_${FF.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${HF}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${FF.material.uniqueId}>\n}\n\n`
    }

    function RW(FF) {
      switch (FF) {
        case OF.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case OF.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case OF.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function DW(FF) {
      return `(${FF.x}, ${FF.y})`
    }

    function hW(FF) {
      return `(${FF.r}, ${FF.g}, ${FF.b})`
    }

    function bW(FF) {
      return "image/jpeg" === FF || "image/png" === FF
    }

    function OW(FF, jF, pF, oF, vF, WF) {
      const tF = FF.getInternalTexture().uniqueId + "_" + FF.invertY,
        zF = FF.mimeType || (0, KF.b)(FF.getInternalTexture()?.url ?? ""),
        CF = bW(zF) ? zF : "image/png",
        qF = "image/jpeg" === CF ? "jpg" : "png";
      vF[tF] = {
        texture: FF,
        mimeType: CF,
        ext: qF
      };
      const gF = FF.coordinatesIndex > 0 ? "st" + FF.coordinatesIndex : "st",
        iF = new HF.Vector2(FF.uScale, FF.vScale),
        lF = new HF.Vector2(FF.uOffset, FF.vOffset),
        sF = FF.wAng,
        ZF = Math.sin(sF),
        yF = Math.cos(sF);
      return lF.y = 1 - lF.y - iF.y, lF.x += ZF * iF.x, lF.y += (1 - yF) * iF.y, `\n    def Shader "PrimvarReader_${pF}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${gF}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${pF}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${jF.uniqueId}/PrimvarReader_${pF}.outputs:result>\n        float inputs:rotation = ${(sF*(180/Math.PI)).toFixed(WF.precision)}\n        float2 inputs:scale = ${DW(iF)}\n        float2 inputs:translation = ${DW(lF)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${FF.uniqueId}_${pF}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${tF}.${qF}@\n        float2 inputs:st.connect = </Root/Materials/Material_${jF.uniqueId}/Transform2d_${pF}.outputs:result>\n        ${oF?"float4 inputs:scale = "+function(FF){return`(${FF.r}, ${FF.g}, ${FF.b}, 1.0)`}(oF):""}\n        token inputs:sourceColorSpace = "${FF.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${RW(FF.wrapU)}"\n        token inputs:wrapT = "${RW(FF.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${jF.needAlphaBlending()||jF.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function YW(FF, jF, pF) {
      const HF = "\t\t\t",
        oF = [],
        vF = [],
        {
          diffuseMap: WF,
          diffuse: tF,
          alphaCutOff: KF,
          emissiveMap: zF,
          emissive: CF,
          normalMap: qF,
          roughnessMap: gF,
          roughnessChannel: iF,
          roughness: lF,
          metalnessMap: sF,
          metalnessChannel: yF,
          metalness: JF,
          aoMap: RF,
          aoMapChannel: DF,
          aoMapIntensity: hF,
          alphaMap: bF,
          ior: OF,
          clearCoatEnabled: YF,
          clearCoat: XF,
          clearCoatMap: QF,
          clearCoatRoughness: mF,
          clearCoatRoughnessMap: IF
        } = function(FF) {
          const jF = {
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
          return FF instanceof WH.StandardMaterial ? {
            ...jF,
            diffuseMap: FF.diffuseTexture,
            diffuse: FF.diffuseColor,
            alphaCutOff: FF.alphaCutOff,
            emissiveMap: FF.emissiveTexture,
            emissive: FF.emissiveColor,
            roughness: 1,
            alphaMap: FF.opacityTexture
          } : FF instanceof bj ? {
            ...jF,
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
          } : jF
        }(FF);
      return null !== WF ? (oF.push(`${HF}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${WF.uniqueId}_diffuse.outputs:rgb>`), FF.needAlphaBlending() ? oF.push(`${HF}float inputs:opacity.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${WF.uniqueId}_diffuse.outputs:a>`) : FF.needAlphaTesting() && (oF.push(`${HF}float inputs:opacity.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${WF.uniqueId}_diffuse.outputs:a>`), oF.push(`${HF}float inputs:opacityThreshold = ${KF}`)), vF.push(OW(WF, FF, "diffuse", tF, jF, pF))) : oF.push(`${HF}color3f inputs:diffuseColor = ${hW(tF||ZF.Color3.White())}`), null !== zF ? (oF.push(`${HF}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${zF.uniqueId}_emissive.outputs:rgb>`), vF.push(OW(zF, FF, "emissive", CF, jF, pF))) : CF && CF.toLuminance() > 0 && oF.push(`${HF}color3f inputs:emissiveColor = ${hW(CF)}`), null !== qF && (oF.push(`${HF}normal3f inputs:normal.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${qF.uniqueId}_normal.outputs:rgb>`), vF.push(OW(qF, FF, "normal", null, jF, pF))), null !== RF && (oF.push(`${HF}float inputs:occlusion.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${RF.uniqueId}_occlusion.outputs:${DF}>`), vF.push(OW(RF, FF, "occlusion", new ZF.Color3(hF, hF, hF), jF, pF))), null !== gF ? (oF.push(`${HF}float inputs:roughness.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${gF.uniqueId}_roughness.outputs:${iF}>`), vF.push(OW(gF, FF, "roughness", new ZF.Color3(lF, lF, lF), jF, pF))) : oF.push(`${HF}float inputs:roughness = ${lF}`), null !== sF ? (oF.push(`${HF}float inputs:metallic.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${sF.uniqueId}_metallic.outputs:${yF}>`), vF.push(OW(sF, FF, "metallic", new ZF.Color3(JF, JF, JF), jF, pF))) : oF.push(`${HF}float inputs:metallic = ${JF}`), null !== bF ? (oF.push(`${HF}float inputs:opacity.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${bF.uniqueId}_opacity.outputs:r>`), oF.push(`${HF}float inputs:opacityThreshold = 0.0001`), vF.push(OW(bF, FF, "opacity", null, jF, pF))) : oF.push(`${HF}float inputs:opacity = ${FF.alpha}`), YF && (null !== QF ? (oF.push(`${HF}float inputs:clearcoat.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${QF.uniqueId}_clearcoat.outputs:r>`), vF.push(OW(QF, FF, "clearcoat", new ZF.Color3(XF, XF, XF), jF, pF))) : oF.push(`${HF}float inputs:clearcoat = ${XF}`), null !== IF ? (oF.push(`${HF}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${FF.uniqueId}/Texture_${IF.uniqueId}_clearcoatRoughness.outputs:g>`), vF.push(OW(IF, FF, "clearcoatRoughness", new ZF.Color3(mF, mF, mF), jF, pF))) : oF.push(`${HF}float inputs:clearcoatRoughness = ${mF}`)), oF.push(`${HF}float inputs:ior = ${OF}`), `\n\tdef Material "Material_${FF.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${oF.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${FF.uniqueId}/PreviewSurface.outputs:surface>\n\n${vF.join("\n")}\n\n\t}\n`
    }

    function XW(FF) {
      FF.computeWorldMatrix(!0);
      const jF = FF.getWorldMatrix().clone(),
        pF = FF.TE().useRightHandedSystem;
      let HF = FF.material?._getEffectiveOrientation(FF) ?? FF.sideOrientation,
        WF = !pF,
        tF = FF.parent;
      for (; tF;) {
        if (ap(tF, pF) && null === tF.parent) {
          pF || (jF.multiplyToRef(tF.getWorldMatrix().invert(), jF), HF = HF === vF.d.ClockWiseSideOrientation ? vF.d.CounterClockWiseSideOrientation : vF.d.ClockWiseSideOrientation), WF = !1;
          break
        }
        tF = tF.parent
      }
      return jF.determinant() < 0 && oF.Tools.Warn(`Mesh ${FF.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: jF,
        windingOrder: HF === vF.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: WF
      }
    }
    async function QW(FF, jF, pF) {
      const vF = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...jF
      };
      "undefined" === typeof fflate && await oF.Tools.LoadScriptAsync(vF.fflateUrl);
      const WF = {};
      WF[vF.modelFileName] = null;
      let tF = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      tF += function(FF) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===FF.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${FF.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${FF.planeAnchoringAlignment}"`:""}\n            `
      }(vF);
      const KF = {};
      for (const HF of FF.meshes) {
        if (0 === HF.getTotalVertices()) continue;
        const FF = HF,
          jF = FF.geometry,
          zF = FF.material;
        if (!zF || !jF || pF && !pF(FF)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(zF.getClassName())) {
          const pF = "geometries/Geometry_" + jF.uniqueId + ".usda",
            {
              matrix: HF,
              windingOrder: oF,
              convertToRightHanded: CF
            } = XW(FF);
          if (!(pF in WF)) {
            const FF = lW(jF, vF, oF, CF);
            WF[pF] = sW(FF)
          }
          zF.uniqueId in KF || (KF[zF.uniqueId] = zF), tF += JW(FF, HF)
        } else oF.Tools.Warn("USDZExportAsync does not support this material type: " + zF.getClassName())
      }
      FF.activeCamera && vF.exportCamera && (tF += function(FF, jF) {
        const pF = "Camera_" + FF.uniqueId,
          oF = ZW(HF.Matrix.RotationY(Math.PI).multiply(FF.getWorldMatrix()));
        if (FF.mode === OF.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${pF}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${oF}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${FF.minZ.toPrecision(jF.precision)}, ${FF.maxZ.toPrecision(jF.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(FF.orthoLeft||1)+Math.abs(FF.orthoRight||1))).toPrecision(jF.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(FF.orthoTop||1)+Math.abs(FF.orthoBottom||1))).toPrecision(jF.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const HF = FF.Gl().getAspectRatio(FF),
            vF = jF.cameraSensorWidth || 35;
          return `def Camera "${pF}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${oF}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${FF.minZ.toPrecision(jF.precision)}, ${FF.maxZ.toPrecision(jF.precision)})\n\t\t\tfloat focalLength = ${(vF/(2*Math.tan(.5*FF.fov))).toPrecision(jF.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(vF*HF).toPrecision(jF.precision)}\n\t\t\tfloat verticalAperture = ${(vF/HF).toPrecision(jF.precision)}            \n\t\t}\n\t\n\t`
        }
      }(FF.activeCamera, vF)), tF += "\n            }\n        }";
      const zF = {};
      tF += function(FF, jF, pF) {
        const HF = [];
        for (const oF in FF) {
          const vF = FF[oF];
          HF.push(YW(vF, jF, pF))
        }
        return `\n    def "Materials"\n{\n${HF.join("")}\n}\n\n`
      }(KF, zF, vF), tF += "\n    }", WF[vF.modelFileName] = fflate.strToU8(tF);
      for (const HF in zF) {
        const {
          texture: FF,
          ext: jF,
          mimeType: pF
        } = zF[HF], oF = await yp(FF);
        if (oF && bW(oF.mimeType) && oF.mimeType === pF) WF[`textures/Texture_${HF}.${jF}`] = new Uint8Array(oF.data);
        else {
          const oF = FF.getSize(),
            vF = await (0, DF.e)(FF),
            tF = await YF.DumpTools.DumpDataAsync(oF.width, oF.height, vF, pF, void 0, !1, !0);
          WF[`textures/Texture_${HF}.${jF}`] = new Uint8Array(tF).slice()
        }
      }
      let CF = 0;
      for (const HF in WF) {
        const FF = WF[HF];
        if (!FF) continue;
        CF += 34 + HF.length;
        const jF = 63 & CF;
        if (4 !== jF) {
          const pF = new Uint8Array(64 - jF);
          WF[HF] = [FF, {
            extra: {
              12345: pF
            }
          }]
        }
        CF = FF.length
      }
      return fflate.zipSync(WF, {
        level: 0
      })
    }
    var mW = pF(43704);
    class IW {
      static Export(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (!FF || 0 === FF.bones.length) throw new Error("Invalid or empty skeleton provided");
        let HF = jF;
        jF && 0 !== jF.length || (HF = FF.animations.map((FF => FF.name)));
        let oF = null;
        for (const zF of HF) {
          const jF = FF.getAnimationRange(zF);
          jF && (oF = oF ? new mW.d("animation-range", Math.min(oF.from, jF.from), Math.max(oF.to, jF.to)) : jF)
        }
        if (!oF && (FF.animations.length > 0 && (oF = FF.getAnimationRange(FF.animations[0].name)), !oF)) throw new Error("No animation range found in skeleton");
        const vF = pF || 1 / (FF.animations[0]?.framePerSecond || 30),
          WF = this._BuildBoneHierarchy(FF, HF);
        let tF = 0;
        for (const zF of WF) zF.positionKeys.length > 0 && (tF = Math.max(tF, zF.positionKeys.length)), zF.rotationKeys.length > 0 && (tF = Math.max(tF, zF.rotationKeys.length));
        0 === tF && (tF = Math.floor((oF.to - oF.from) / vF) + 1);
        let KF = "";
        return KF += "HIERARCHY\n", KF += this._ExportHierarchy(WF, 0), KF += "MOTION\n", KF += `Frames: ${tF}\n`, KF += `Frame Time: ${vF.toFixed(6)}\n`, KF += this._ExportMotionData(WF, tF, 0, HF), KF
      }
      static _BuildBoneHierarchy(FF, jF) {
        const pF = new Map,
          HF = [];
        for (const oF of FF.bones) {
          const FF = {
            bone: oF,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          pF.set(oF, FF)
        }
        for (const oF of FF.bones) {
          const FF = pF.get(oF);
          if (oF.animations.length > 0)
            for (const pF of oF.animations) jF.includes(pF.name) && ("position" === pF.targetProperty ? (FF.hasPositionChannels = !0, FF.positionKeys.push(...pF.getKeys())) : "rotationQuaternion" === pF.targetProperty && (FF.hasRotationChannels = !0, FF.rotationKeys.push(...pF.getKeys())));
          if (oF.getParent()) {
            const jF = pF.get(oF.getParent());
            jF && jF.children.push(FF)
          } else HF.push(FF)
        }
        return HF
      }
      static _ExportHierarchy(FF, jF) {
        let pF = "";
        const HF = "    ".repeat(jF);
        for (const oF of FF) {
          const FF = oF.bone;
          if (this._IsEndSite(oF)) {
            pF += `${HF}End Site\n`, pF += `${HF}{\n`;
            const jF = this._GetBoneOffset(FF);
            pF += `${HF}    OFFSET ${jF.x.toFixed(6)} ${jF.y.toFixed(6)} ${jF.z.toFixed(6)}\n`, pF += `${HF}}\n`
          } else {
            pF += `${0===jF?"ROOT":`${HF}JOINT`} ${FF.name}\n`, pF += `${HF}{\n`;
            const vF = this._GetBoneOffset(FF);
            pF += `${HF}    OFFSET ${vF.x.toFixed(6)} ${vF.y.toFixed(6)} ${vF.z.toFixed(6)}\n`;
            const WF = [];
            oF.hasPositionChannels && WF.push("Xposition", "Yposition", "Zposition"), oF.hasRotationChannels && WF.push("Zrotation", "Xrotation", "Yrotation"), WF.length > 0 && (pF += `${HF}    CHANNELS ${WF.length} ${WF.join(" ")}\n`), oF.children.length > 0 && (pF += this._ExportHierarchy(oF.children, jF + 1)), pF += `${HF}}\n`
          }
        }
        return pF
      }
      static _IsEndSite(FF) {
        return 0 === FF.children.length
      }
      static _GetBoneOffset(FF) {
        try {
          if (!FF.getParent()) return FF.getRestMatrix().getTranslation();
          return FF.getLocalMatrix().getTranslation()
        } catch (jF) {
          return HF.wl.Zero()
        }
      }
      static _ExportMotionData(FF, jF, pF, HF) {
        let oF = "";
        for (let vF = 0; vF < jF; vF++) {
          const jF = [];
          this._CollectFrameValues(FF, vF + pF, jF, HF), oF += jF.map((FF => FF.toFixed(6))).join(" ") + "\n"
        }
        return oF
      }
      static _CollectFrameValues(FF, jF, pF, HF) {
        for (const oF of FF)
          if (!this._IsEndSite(oF)) {
            if (oF.hasPositionChannels) {
              const FF = this._GetPositionAtFrameIndex(oF.positionKeys, jF);
              pF.push(FF.x, FF.y, FF.z)
            }
            if (oF.hasRotationChannels) {
              const FF = this._GetRotationAtFrameIndex(oF.rotationKeys, jF),
                HF = this._QuaternionToEuler(FF);
              pF.push(HF.z, HF.x, HF.y)
            }
            oF.children.length > 0 && this._CollectFrameValues(oF.children, jF, pF, HF)
          }
      }
      static _GetPositionAtFrameIndex(FF, jF) {
        if (0 === FF.length) return HF.wl.Zero();
        return FF[Math.max(0, Math.min(jF, FF.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(FF, jF) {
        if (0 === FF.length) return HF.Quaternion.Identity();
        return FF[Math.max(0, Math.min(jF, FF.length - 1))].value.clone()
      }
      static _QuaternionToEuler(FF) {
        const jF = new HF.Matrix;
        FF.toRotationMatrix(jF);
        const pF = jF.m;
        let vF, WF, tF;
        const KF = Math.sqrt(pF[0] * pF[0] + pF[1] * pF[1]);
        return KF > xp.b ? (vF = Math.atan2(pF[6], pF[10]), WF = Math.atan2(-pF[2], KF), tF = Math.atan2(pF[1], pF[0])) : (vF = Math.atan2(-pF[9], pF[5]), WF = Math.atan2(-pF[2], KF), tF = 0), new HF.wl(oF.Tools.ToDegrees(vF), oF.Tools.ToDegrees(WF), oF.Tools.ToDegrees(tF))
      }
    }

    function MW(FF) {
      return "string" === typeof FF?.name
    }
    const TW = Symbol("__xml:meta$__"),
      LW = Symbol("__xml:name$__");

    function xW(FF, jF) {
      Object.prototype.hasOwnProperty.call(FF.metadata, TW) || (FF.metadata[TW] = []), FF.metadata[TW].push(jF)
    }

    function fW(FF) {
      return (jF, pF) => {
        jF[LW] = FF
      }
    }

    function aW() {
      return (FF, jF) => xW(jF, {
        kind: "none",
        prop: String(jF.name),
        ignore: !0
      })
    }

    function VW(FF) {
      return (jF, pF) => xW(pF, {
        kind: "attr",
        prop: String(pF.name),
        ...FF
      })
    }

    function EW(FF) {
      return (jF, pF) => xW(pF, {
        kind: "elem",
        prop: String(pF.name),
        ...FF
      })
    }

    function dW(FF) {
      const jF = "function" === typeof FF ? FF : FF?.constructor,
        pF = jF?.[Symbol.metadata];
      if (!pF) return [];
      const HF = [];
      let oF = pF;
      for (; oF;) Object.prototype.hasOwnProperty.call(oF, TW) && HF.push(...oF[TW]), oF = Object.getPrototypeOf(oF);
      return HF
    }

    function nW(FF) {
      const jF = FF?.constructor?.[LW];
      return jF || void 0
    }

    function BW(FF) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(FF)
    }

    function AW(FF) {
      if (MW(FF)) return FF;
      const jF = (FF ?? "").trim();
      if (!jF) return {
        name: ""
      };
      const pF = jF.indexOf(":");
      if (-1 === pF) return {
        name: jF
      };
      if (-1 !== jF.indexOf(":", pF + 1)) return {
        name: jF
      };
      const HF = jF.slice(0, pF),
        oF = jF.slice(pF + 1);
      return BW(HF) && BW(oF) ? {
        ns: HF,
        name: oF
      } : {
        name: jF
      }
    }

    function UW(FF, jF) {
      return jF ? `${jF}:${FF}` : FF
    }
    const eW = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      GW = Object.freeze({
        number: eW
      });

    function SW(FF) {
      const jF = FF?.eps ?? eW.eps;
      return {
        eps: jF,
        maxDecimalsCap: FF?.maxDecimalsCap ?? eW.maxDecimalsCap,
        trimTrailingZeros: FF?.trimTrailingZeros ?? eW.trimTrailingZeros,
        fixedDecimals: FF?.fixedDecimals,
        allowScientific: FF?.allowScientific ?? eW.allowScientific,
        snapNearZero: FF?.snapNearZero ?? eW.snapNearZero,
        zeroThreshold: FF?.zeroThreshold ?? jF,
        perAttributeEps: FF?.perAttributeEps
      }
    }

    function wW(FF) {
      return {
        number: SW(FF?.number)
      }
    }
    class cW {
      constructor(FF) {
        if (this.o = FF, this._o = FF.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(FF) {
        if (!Number.isFinite(FF)) throw new Error(`Cannot format non-finite number: ${FF}`);
        const jF = this._o,
          pF = this._clampInt(jF.maxDecimalsCap ?? 15, 0, 20),
          HF = jF.trimTrailingZeros ?? !0,
          oF = jF.snapNearZero ?? !0,
          vF = jF.zeroThreshold ?? jF.eps,
          WF = 1 / jF.eps;
        let tF, KF = Math.round(FF * WF) / WF;
        if (Object.is(KF, -0) && (KF = 0), oF && Math.abs(KF) <= vF && (KF = 0), tF = void 0 !== jF.fixedDecimals ? this._clampInt(jF.fixedDecimals, 0, pF) : this._clampInt(Math.ceil(-Math.log10(jF.eps)), 0, pF), jF.allowScientific, 0 === tF) return String(Math.trunc(KF));
        let zF = KF.toFixed(tF);
        if (HF && void 0 === jF.fixedDecimals && (zF = zF.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(zF)) throw new Error(`Scientific notation not allowed in XML output: ${zF}`);
        return zF
      }
      _clampInt(FF, jF, pF) {
        return Number.isFinite(FF) ? (FF = Math.trunc(FF), Math.max(jF, Math.min(pF, FF))) : jF
      }
    }

    function uW(FF) {
      return FF instanceof Date
    }

    function rW(FF) {
      return "string" === typeof FF
    }

    function kW(FF) {
      return "string" === typeof FF || "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || uW(FF)
    }

    function PW(FF) {
      return "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || uW(FF)
    }
    class NW {
      constructor(FF, jF) {
        this._ns = new Map, this._prefixCount = 0, this._builder = FF, this._format = wW(jF), this._nFmt = new cW(this._format)
      }
      withNamespace() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        for (const HF of jF) this._assignNamespace(HF);
        return this
      }
      serialize(FF, jF) {
        if (!(jF = jF ?? nW(FF))) throw new Error("can not find name for given object");
        const pF = AW(jF);
        pF.ns && this._assignNamespace(pF.ns, "xmlns"), this._gatherNamespaces(FF, new WeakSet);
        const HF = this._builder.ele(null, pF.name);
        for (const [oF, vF] of Array.from(this._ns.entries())) HF.att("xmlns", vF, oF);
        this._writeObjectContent(HF, FF, (new WeakSet).add(FF)), this._builder.end()
      }
      _writeObject(FF, jF, pF) {
        if (pF.has(jF)) return;
        if (pF.add(jF), Array.isArray(jF)) {
          for (const HF of jF) PW(HF) || (rW(HF) ? this._builder.text(HF) : this._writeObject(FF, HF, pF));
          return
        }
        const HF = nW(jF);
        if (!HF) return;
        const oF = AW(HF),
          vF = this._getPrefix(oF),
          WF = UW(oF.name, vF);
        FF.ele(null, WF), this._writeObjectContent(FF, jF, pF), this._builder.end()
      }
      _getPrefix(FF) {
        if (FF.ns) {
          const jF = this._ns.get(FF.ns.toLowerCase());
          if ("xmlns" !== jF) return jF
        }
      }
      _writeObjectContent(FF, jF, pF) {
        const HF = dW(jF) ?? [],
          oF = new Map;
        for (const WF of HF) {
          const FF = oF.get(WF.prop) ?? [];
          FF.push(WF), oF.set(WF.prop, FF)
        }
        const vF = Object.keys(jF).sort(((FF, jF) => {
          const pF = (oF.get(FF) ?? []).some((FF => "attr" === FF.kind));
          return pF === (oF.get(jF) ?? []).some((FF => "attr" === FF.kind)) ? 0 : pF ? -1 : 1
        }));
        for (const WF of vF) {
          const HF = jF[WF];
          if (null === HF || void 0 === HF) continue;
          const vF = oF.get(WF);
          if (vF) {
            if (vF.some((FF => !0 === FF.ignore || "none" === FF.kind))) continue;
            for (const jF of vF) {
              const pF = jF.name ?? jF.prop.toLowerCase();
              if (pF) switch (jF.kind) {
                case "attr": {
                  let oF = null;
                  if ("number" === typeof HF && this._nFmt && (oF = this._nFmt.toString(HF)), jF.formatter) {
                    oF = new jF.formatter(this._format).toString(HF)
                  }
                  if (oF = oF ?? HF.toString(), oF) {
                    const jF = AW(pF),
                      HF = this._getPrefix(jF),
                      vF = UW(jF.name, HF);
                    FF.att(null, vF, oF)
                  }
                  break
                }
              }
            }
          } else PW(HF) || (rW(HF) ? this._builder.text(HF) : this._writeObject(FF, HF, pF))
        }
      }
      _gatherNamespaces(FF, jF) {
        if (jF.has(FF)) return;
        if (jF.add(FF), Array.isArray(FF)) {
          for (const pF of FF) kW(pF) || this._gatherNamespaces(pF, jF);
          return
        }
        const pF = nW(FF);
        pF && this._assignNamespace(pF);
        const HF = dW(FF) ?? [],
          oF = new Map;
        for (const WF of HF) {
          const FF = oF.get(WF.prop) ?? [];
          FF.push(WF), oF.set(WF.prop, FF)
        }
        const vF = [];
        for (const WF of Object.keys(FF)) {
          const jF = FF[WF];
          if (null === jF || void 0 === jF) continue;
          const pF = oF.get(WF);
          if (pF) {
            if (pF.some((FF => !0 === FF.ignore || "none" === FF.kind))) continue;
            for (const FF of pF) FF.name && this._assignNamespace(FF.name)
          }
          vF.push(jF)
        }
        for (const WF of vF) kW(WF) || this._gatherNamespaces(WF, jF)
      }
      _assignNamespace(FF, jF) {
        const pF = AW(FF);
        if (pF?.ns) {
          const FF = pF.ns.toLowerCase();
          this._ns.get(FF) || this._ns.set(FF, jF ?? this._buildNsPrefix(FF))
        } else if ("xmlns" === jF) {
          const FF = pF.name.toLowerCase();
          this._ns.get(FF) || this._ns.set(FF, jF ?? this._buildNsPrefix(FF))
        }
      }
      _buildNsPrefix(FF) {
        let jF, pF = !1;
        do {
          jF = "ns" + this._prefixCount++;
          for (const FF of Array.from(this._ns.values()))
            if (FF === jF) {
              pF = !0;
              break
            }
        } while (pF);
        return jF
      }
    }
    class Ft {}
    var jt;
    Ft.OpenTag = "<", Ft.CloseTag = ">", Ft.Slash = "/", Ft.Question = "?", Ft.Quote = '"', Ft.Equal = "=", Ft.Space = " ", Ft.Semicolon = ":", Ft.Dec = "<?xml", Ft.Xml = "xml", Ft.Xmlns = "xmlns", Ft.Xsi = "xsi", Ft.VersionKeyword = "version", Ft.EncodingKeyword = "encoding", Ft.StandaloneKeyword = "standalone",
      function(FF) {
        FF[FF.Declaration = 0] = "Declaration", FF[FF.Tag = 1] = "Tag", FF[FF.Attribute = 2] = "Attribute", FF[FF.Text = 3] = "Text"
      }(jt || (jt = {}));
    class pt {
      constructor(FF) {
        this._ctxStack = [], this._d = 0, this._w = FF
      }
      dec(FF, jF, pF) {
        return this._w.write(Ft.Dec), this._writeAttStr(Ft.VersionKeyword, FF), jF && this._writeAttStr(Ft.EncodingKeyword, jF), void 0 !== pF && this._writeAttStr(Ft.StandaloneKeyword, pF ? "yes" : "no"), this._w.write(Ft.Question, Ft.CloseTag), this
      }
      att(FF, jF, pF) {
        const HF = this._peekContext();
        if (!HF) throw new Error("att() without open element");
        if (HF.closed) throw new Error(`att() after start tag closed for <${HF.name}>`);
        if (this._isXmlnsDecl(FF, jF)) {
          if (jF === Ft.Xmlns) HF.defaultNs = pF, this._registerNamespace(HF, "", pF), this._writeAttStr(Ft.Xmlns, pF);
          else if (FF) this._registerNamespace(HF, jF, pF), this._writeAttStr(`${FF}:${jF}`, pF);
          else {
            const FF = jF.slice(6);
            this._registerNamespace(HF, FF, pF), this._writeAttStr(jF, pF)
          }
          return HF.lastToken = jt.Attribute, this
        }
        let oF = jF;
        if (FF) {
          oF = `${this._ensurePrefixDeclared(HF,FF)}:${jF}`
        }
        return HF.lastToken = jt.Attribute, this._writeAttStr(oF, pF), this
      }
      ele(FF, jF) {
        const pF = this._peekContext();
        pF && this._closeOpenTagIfNeeded(pF);
        let HF = jF;
        if (FF) {
          HF = `${this._lookupPrefix(FF)??FF}:${jF}`
        }
        return this._pushContext(HF, ++this._d), this._w.write(Ft.OpenTag, HF), this
      }
      text(FF) {
        const jF = this._peekContext();
        if (!jF) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(jF), jF.lastToken = jt.Text, this._w.write(this._escText(FF)), this
      }
      end() {
        const FF = this._popContext();
        return FF && (this._d--, FF.closed ? this._w.write(Ft.OpenTag, Ft.Slash, FF.name, Ft.CloseTag) : this._w.write(Ft.Slash, Ft.CloseTag)), this
      }
      _pushContext(FF, jF) {
        const pF = new pt.Context(FF, jF);
        return this._ctxStack.push(pF), pF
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
      _writeAttStr(FF, jF) {
        this._w.write(Ft.Space, FF, Ft.Equal, Ft.Quote, this._escAttr(jF), Ft.Quote)
      }
      _lookupPrefix(FF) {
        let jF = this._ctxStack.length - 1;
        if (jF >= 0)
          do {
            const pF = this._ctxStack[jF--],
              HF = pF.ns2prefix?.get(FF);
            if (HF) return HF
          } while (jF >= 0)
      }
      _escText(FF) {
        return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(FF) {
        return this._escText(FF).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(FF, jF) {
        if (FF) return FF === Ft.Xmlns;
        const pF = jF.length,
          HF = Ft.Xmlns.length;
        return pF >= HF && (jF.startsWith(Ft.Xmlns) && (jF.length == HF || jF[HF] == Ft.Semicolon))
      }
      _registerNamespace(FF, jF, pF) {
        if (jF === Ft.Xml || jF === Ft.Xmlns) throw new Error(`reserved prefix '${jF}'`);
        const HF = FF.prefix2ns.get(jF);
        if (HF && HF !== pF) throw new Error(`prefix '${jF}' already bound to a different namespace`);
        FF.ns2prefix.get(pF) || FF.ns2prefix.set(pF, jF), FF.prefix2ns.set(jF, pF)
      }
      _allocPrefix(FF) {
        let jF = 1;
        for (;;) {
          const pF = "ns" + jF++;
          if (!FF.prefix2ns.has(pF)) return pF
        }
      }
      _ensurePrefixDeclared(FF, jF) {
        const pF = this._lookupPrefix(jF);
        if (pF) return pF;
        if (FF.closed) throw new Error(`can not declare namespace after start tag closed for <${FF.name}>`);
        const HF = this._allocPrefix(FF);
        return this._writeAttStr(`${Ft.Xmlns}:${HF}`, jF), this._registerNamespace(FF, HF, jF), HF
      }
      _closeOpenTagIfNeeded(FF) {
        FF.closed || (this._w.write(Ft.CloseTag), FF.closed = !0)
      }
    }
    pt.Context = class {
      constructor(FF, jF) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = FF, this.depth = jF
      }
    };
    class Ht {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        if (0 === jF.length) return this;
        const HF = jF.join("");
        return this._chunks.push(HF), this.count += HF.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class ot {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = FF, this._opts = jF, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        if (0 === jF.length) return this;
        const HF = jF.join("");
        if (0 === HF.length) return this;
        this._pending += HF, this._pendingChars += HF.length;
        const oF = this._opts.flushChars ?? 65536;
        return this._pendingChars >= oF && this.flush(), this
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
    const vt = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Wt = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var tt, Kt;
    ! function(FF) {
      FF.micron = "micron", FF.millimeter = "millimeter", FF.centimeter = "centimeter", FF.inch = "inch", FF.foot = "foot", FF.meter = "meter"
    }(tt || (tt = {})),
    function(FF) {
      FF.model = "model", FF.solidsupport = "solidsupport", FF.support = "support", FF.surface = "surface", FF.other = "other"
    }(Kt || (Kt = {}));
    const zt = "http://schemas.openxmlformats.org/package/2006/content-types",
      Ct = "http://schemas.openxmlformats.org/package/2006/relationships";
    var qt;
    ! function(FF) {
      FF.Relationships = "application/vnd.openxmlformats-package.relationships+xml", FF.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", FF.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", FF.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", FF.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", FF.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", FF.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", FF.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", FF.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", FF.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", FF.Png = "image/png", FF.Jpeg = "image/jpeg", FF.Tiff = "image/tiff", FF.Xml = "application/xml"
    }(qt || (qt = {}));
    const gt = "_rels/",
      it = "3D/",
      lt = "3dmodel.model",
      st = ".rels",
      Zt = "[Content_Types].xml";
    class yt {
      static IsKnown(FF) {
        return yt.Known.has(FF)
      }
      static IsThreeDimModel(FF) {
        return FF === yt.ThreeDimModel
      }
    }
    yt.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", yt.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", yt.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", yt.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", yt.Known = new Set([yt.ThreeDimModel, yt.Thumbnail, yt.PrintTicket, yt.MustPreserve]);
    let Jt = (() => {
        let FF, jF, pF = [fW({
            ns: zt,
            name: "Types"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.items = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfContentTypes"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      Rt = (() => {
        let FF, jF, pF, HF, oF = [fW({
            ns: zt,
            name: "Default"
          })],
          vF = [],
          WF = [],
          tF = [],
          KF = [],
          zF = [];
        jF = class {
          constructor(FF, jF) {
            this.ext = (0, XF.k)(this, WF, void 0), this.ct = ((0, XF.k)(this, tF), (0, XF.k)(this, KF, void 0)), (0, XF.k)(this, zF), this.ext = FF, this.ct = jF
          }
        };
        return (0, XF.o)(jF, "ThreeMfContentType"), (() => {
          const CF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: {
              ns: zt,
              name: "Extension"
            }
          })], HF = [VW({
            name: {
              ns: zt,
              name: "ContentType"
            }
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: FF => "ext" in FF,
              get: FF => FF.ext,
              set: (FF, jF) => {
                FF.ext = jF
              }
            },
            metadata: CF
          }, WF, tF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: FF => "ct" in FF,
              get: FF => FF.ct,
              set: (FF, jF) => {
                FF.ct = jF
              }
            },
            metadata: CF
          }, KF, zF), (0, XF.i)(null, FF = {
            value: jF
          }, oF, {
            kind: "class",
            name: jF.name,
            metadata: CF
          }, null, vF), jF = FF.value, CF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: CF
          }), (0, XF.k)(jF, vF)
        })(), jF
      })(),
      Dt = (() => {
        let FF, jF, pF = [fW({
            ns: Ct,
            name: "Relationships"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.items = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfRelationships"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      ht = (() => {
        let FF, jF, pF, HF, oF, vF = [fW({
            ns: Ct,
            name: "Relationship"
          })],
          WF = [],
          tF = [],
          KF = [],
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        jF = class {
          constructor(FF, jF, pF) {
            this.id = (0, XF.k)(this, tF, void 0), this.type = ((0, XF.k)(this, KF), (0, XF.k)(this, zF, void 0)), this.target = ((0, XF.k)(this, CF), (0, XF.k)(this, qF, void 0)), (0, XF.k)(this, gF), this.id = FF, this.type = jF, this.target = pF
          }
        };
        return (0, XF.o)(jF, "ThreeMfRelationship"), (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "Id"
          })], HF = [VW({
            name: "Type"
          })], oF = [VW({
            name: "Target"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: FF => "id" in FF,
              get: FF => FF.id,
              set: (FF, jF) => {
                FF.id = jF
              }
            },
            metadata: iF
          }, tF, KF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: FF => "type" in FF,
              get: FF => FF.type,
              set: (FF, jF) => {
                FF.type = jF
              }
            },
            metadata: iF
          }, zF, CF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: FF => "target" in FF,
              get: FF => FF.target,
              set: (FF, jF) => {
                FF.target = jF
              }
            },
            metadata: iF
          }, qF, gF), (0, XF.i)(null, FF = {
            value: jF
          }, vF, {
            kind: "class",
            name: jF.name,
            metadata: iF
          }, null, WF), jF = FF.value, iF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          }), (0, XF.k)(jF, WF)
        })(), jF
      })();
    class bt {
      constructor(FF, jF, pF) {
        this.contentTypes = FF, this.relationships = jF, this.model = pF
      }
    }
    class Ot {
      static Zero() {
        return new Ot([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(FF) {
        this.values = FF
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class Yt {
      constructor(FF) {
        this.o = FF, this._f = new cW(FF)
      }
      toString(FF) {
        return FF.values.map((FF => this._f.toString(FF))).join(" ")
      }
    }
    let Xt = (() => {
        let FF, jF, pF, HF, oF, vF = [fW({
            ns: vt,
            name: "model"
          })],
          WF = [],
          tF = [],
          KF = [],
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        jF = class {
          constructor() {
            this.unit = (0, XF.k)(this, tF, tt.millimeter), this.requiredextensions = ((0, XF.k)(this, KF), (0, XF.k)(this, zF, void 0)), this.recommendedextensions = ((0, XF.k)(this, CF), (0, XF.k)(this, qF, void 0)), this.metadata = (0, XF.k)(this, gF)
          }
        };
        return (0, XF.o)(jF, "ThreeMfModel"), (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "unit"
          })], HF = [VW({
            name: "requiredextensions"
          })], oF = [VW({
            name: "recommendedextensions"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: FF => "unit" in FF,
              get: FF => FF.unit,
              set: (FF, jF) => {
                FF.unit = jF
              }
            },
            metadata: iF
          }, tF, KF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: FF => "requiredextensions" in FF,
              get: FF => FF.requiredextensions,
              set: (FF, jF) => {
                FF.requiredextensions = jF
              }
            },
            metadata: iF
          }, zF, CF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: FF => "recommendedextensions" in FF,
              get: FF => FF.recommendedextensions,
              set: (FF, jF) => {
                FF.recommendedextensions = jF
              }
            },
            metadata: iF
          }, qF, gF), (0, XF.i)(null, FF = {
            value: jF
          }, vF, {
            kind: "class",
            name: jF.name,
            metadata: iF
          }, null, WF), jF = FF.value, iF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          })
        })(), jF.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, XF.k)(jF, WF), jF
      })(),
      Qt = (() => {
        let FF, jF, pF, HF, oF, vF = [fW({
            ns: vt,
            name: "meta"
          })],
          WF = [],
          tF = [],
          KF = [],
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        jF = class {
          constructor(FF, jF, pF, HF) {
            this.name = (0, XF.k)(this, tF, void 0), this.preserve = ((0, XF.k)(this, KF), (0, XF.k)(this, zF, void 0)), this.type = ((0, XF.k)(this, CF), (0, XF.k)(this, qF, void 0)), this.value = (0, XF.k)(this, gF), this.name = FF, this.value = jF, this.preserve = pF, this.type = HF
          }
        };
        return (0, XF.o)(jF, "ThreeMfMeta"), (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "name"
          })], HF = [VW({
            name: "preserve"
          })], oF = [VW({
            name: "type"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, jF) => {
                FF.name = jF
              }
            },
            metadata: iF
          }, tF, KF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: FF => "preserve" in FF,
              get: FF => FF.preserve,
              set: (FF, jF) => {
                FF.preserve = jF
              }
            },
            metadata: iF
          }, zF, CF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: FF => "type" in FF,
              get: FF => FF.type,
              set: (FF, jF) => {
                FF.type = jF
              }
            },
            metadata: iF
          }, qF, gF), (0, XF.i)(null, FF = {
            value: jF
          }, vF, {
            kind: "class",
            name: jF.name,
            metadata: iF
          }, null, WF), jF = FF.value, iF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          }), (0, XF.k)(jF, WF)
        })(), jF
      })(),
      mt = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "metadatagroup"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfMetadataGroup"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      It = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "resources"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.object = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfResources"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      Mt = (() => {
        let FF, jF, pF, HF, oF, vF, WF, tF, KF, zF = [fW({
            ns: vt,
            name: "object"
          })],
          CF = [],
          qF = [],
          gF = [],
          iF = [],
          lF = [],
          sF = [],
          ZF = [],
          yF = [],
          JF = [],
          RF = [],
          DF = [],
          hF = [],
          bF = [],
          OF = [],
          YF = [];
        jF = class {
          constructor(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt.model;
            this.id = (0, XF.k)(this, qF, void 0), this.type = ((0, XF.k)(this, gF), (0, XF.k)(this, iF, void 0)), this.thumbnail = ((0, XF.k)(this, lF), (0, XF.k)(this, sF, void 0)), this.partnumber = ((0, XF.k)(this, ZF), (0, XF.k)(this, yF, void 0)), this.name = ((0, XF.k)(this, JF), (0, XF.k)(this, RF, void 0)), this.pid = ((0, XF.k)(this, DF), (0, XF.k)(this, hF, void 0)), this.pindex = ((0, XF.k)(this, bF), (0, XF.k)(this, OF, void 0)), this.metadatagroup = (0, XF.k)(this, YF), this.id = FF, this.type = jF
          }
        };
        return (0, XF.o)(jF, "ThreeMfObject"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "id"
          })], HF = [VW({
            name: "type"
          })], oF = [VW({
            name: "thumbnail"
          })], vF = [VW({
            name: "partnumber"
          })], WF = [VW({
            name: "name"
          })], tF = [VW({
            name: "pid"
          })], KF = [VW({
            name: "pindex"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: FF => "id" in FF,
              get: FF => FF.id,
              set: (FF, jF) => {
                FF.id = jF
              }
            },
            metadata: QF
          }, qF, gF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: FF => "type" in FF,
              get: FF => FF.type,
              set: (FF, jF) => {
                FF.type = jF
              }
            },
            metadata: QF
          }, iF, lF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: FF => "thumbnail" in FF,
              get: FF => FF.thumbnail,
              set: (FF, jF) => {
                FF.thumbnail = jF
              }
            },
            metadata: QF
          }, sF, ZF), (0, XF.i)(null, null, vF, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: FF => "partnumber" in FF,
              get: FF => FF.partnumber,
              set: (FF, jF) => {
                FF.partnumber = jF
              }
            },
            metadata: QF
          }, yF, JF), (0, XF.i)(null, null, WF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, jF) => {
                FF.name = jF
              }
            },
            metadata: QF
          }, RF, DF), (0, XF.i)(null, null, tF, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: FF => "pid" in FF,
              get: FF => FF.pid,
              set: (FF, jF) => {
                FF.pid = jF
              }
            },
            metadata: QF
          }, hF, bF), (0, XF.i)(null, null, KF, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: FF => "pindex" in FF,
              get: FF => FF.pindex,
              set: (FF, jF) => {
                FF.pindex = jF
              }
            },
            metadata: QF
          }, OF, YF), (0, XF.i)(null, FF = {
            value: jF
          }, zF, {
            kind: "class",
            name: jF.name,
            metadata: QF
          }, null, CF), jF = FF.value, QF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          }), (0, XF.k)(jF, CF)
        })(), jF
      })(),
      Tt = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "mesh"
          })],
          HF = [];
        jF = class {
          constructor(FF, jF) {
            this.vertices = FF ?? new Lt, this.triangles = jF ?? new ft
          }
        };
        return (0, XF.o)(jF, "ThreeMfMesh"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      Lt = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "vertices"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfVertices"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      xt = (() => {
        let FF, jF, pF, HF, oF, vF = [fW({
            ns: vt,
            name: "vertex"
          })],
          WF = [],
          tF = [],
          KF = [],
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        jF = class {
          constructor() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, XF.k)(this, tF, void 0), this.y = ((0, XF.k)(this, KF), (0, XF.k)(this, zF, void 0)), this.z = ((0, XF.k)(this, CF), (0, XF.k)(this, qF, void 0)), (0, XF.k)(this, gF), this.x = FF, this.y = jF, this.z = pF
          }
        };
        return (0, XF.o)(jF, "ThreeMfVertex"), (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "x"
          })], HF = [VW({
            name: "y"
          })], oF = [VW({
            name: "z"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: FF => "x" in FF,
              get: FF => FF.x,
              set: (FF, jF) => {
                FF.x = jF
              }
            },
            metadata: iF
          }, tF, KF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: FF => "y" in FF,
              get: FF => FF.y,
              set: (FF, jF) => {
                FF.y = jF
              }
            },
            metadata: iF
          }, zF, CF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: FF => "z" in FF,
              get: FF => FF.z,
              set: (FF, jF) => {
                FF.z = jF
              }
            },
            metadata: iF
          }, qF, gF), (0, XF.i)(null, FF = {
            value: jF
          }, vF, {
            kind: "class",
            name: jF.name,
            metadata: iF
          }, null, WF), jF = FF.value, iF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          }), (0, XF.k)(jF, WF)
        })(), jF
      })(),
      ft = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "triangles"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfTriangles"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      Vt = (() => {
        let FF, jF, pF, HF, oF, vF, WF, tF, KF, zF = [fW({
            ns: vt,
            name: "triangle"
          })],
          CF = [],
          qF = [],
          gF = [],
          iF = [],
          lF = [],
          sF = [],
          ZF = [],
          yF = [],
          JF = [],
          RF = [],
          DF = [],
          hF = [],
          bF = [],
          OF = [],
          YF = [];
        jF = class {
          constructor(FF, jF, pF) {
            this.v1 = (0, XF.k)(this, qF, void 0), this.v2 = ((0, XF.k)(this, gF), (0, XF.k)(this, iF, void 0)), this.v3 = ((0, XF.k)(this, lF), (0, XF.k)(this, sF, void 0)), this.p1 = ((0, XF.k)(this, ZF), (0, XF.k)(this, yF, void 0)), this.p2 = ((0, XF.k)(this, JF), (0, XF.k)(this, RF, void 0)), this.p3 = ((0, XF.k)(this, DF), (0, XF.k)(this, hF, void 0)), this.pid = ((0, XF.k)(this, bF), (0, XF.k)(this, OF, void 0)), (0, XF.k)(this, YF), this.v1 = FF, this.v2 = jF, this.v3 = pF
          }
        };
        return (0, XF.o)(jF, "ThreeMfTriangle"), (() => {
          const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "v1"
          })], HF = [VW({
            name: "v2"
          })], oF = [VW({
            name: "v3"
          })], vF = [VW({
            name: "p1"
          })], WF = [VW({
            name: "p2"
          })], tF = [VW({
            name: "p3"
          })], KF = [VW({
            name: "pid"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: FF => "v1" in FF,
              get: FF => FF.v1,
              set: (FF, jF) => {
                FF.v1 = jF
              }
            },
            metadata: QF
          }, qF, gF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: FF => "v2" in FF,
              get: FF => FF.v2,
              set: (FF, jF) => {
                FF.v2 = jF
              }
            },
            metadata: QF
          }, iF, lF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: FF => "v3" in FF,
              get: FF => FF.v3,
              set: (FF, jF) => {
                FF.v3 = jF
              }
            },
            metadata: QF
          }, sF, ZF), (0, XF.i)(null, null, vF, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: FF => "p1" in FF,
              get: FF => FF.p1,
              set: (FF, jF) => {
                FF.p1 = jF
              }
            },
            metadata: QF
          }, yF, JF), (0, XF.i)(null, null, WF, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: FF => "p2" in FF,
              get: FF => FF.p2,
              set: (FF, jF) => {
                FF.p2 = jF
              }
            },
            metadata: QF
          }, RF, DF), (0, XF.i)(null, null, tF, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: FF => "p3" in FF,
              get: FF => FF.p3,
              set: (FF, jF) => {
                FF.p3 = jF
              }
            },
            metadata: QF
          }, hF, bF), (0, XF.i)(null, null, KF, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: FF => "pid" in FF,
              get: FF => FF.pid,
              set: (FF, jF) => {
                FF.pid = jF
              }
            },
            metadata: QF
          }, OF, YF), (0, XF.i)(null, FF = {
            value: jF
          }, zF, {
            kind: "class",
            name: jF.name,
            metadata: QF
          }, null, CF), jF = FF.value, QF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: QF
          }), (0, XF.k)(jF, CF)
        })(), jF
      })(),
      Et = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "components"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.component = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfComponents"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      dt = (() => {
        let FF, jF, pF, HF, oF = [fW({
            ns: vt,
            name: "component"
          })],
          vF = [],
          WF = [],
          tF = [],
          KF = [],
          zF = [];
        jF = class {
          constructor(FF, jF) {
            this.objectid = (0, XF.k)(this, WF, void 0), this.transform = ((0, XF.k)(this, tF), (0, XF.k)(this, KF, void 0)), (0, XF.k)(this, zF), this.objectid = FF, this.transform = jF
          }
        };
        return (0, XF.o)(jF, "ThreeMfComponent"), (() => {
          const CF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "objectid"
          })], HF = [VW({
            name: "transform",
            formatter: Yt
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: FF => "objectid" in FF,
              get: FF => FF.objectid,
              set: (FF, jF) => {
                FF.objectid = jF
              }
            },
            metadata: CF
          }, WF, tF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: FF => "transform" in FF,
              get: FF => FF.transform,
              set: (FF, jF) => {
                FF.transform = jF
              }
            },
            metadata: CF
          }, KF, zF), (0, XF.i)(null, FF = {
            value: jF
          }, oF, {
            kind: "class",
            name: jF.name,
            metadata: CF
          }, null, vF), jF = FF.value, CF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: CF
          }), (0, XF.k)(jF, vF)
        })(), jF
      })(),
      nt = (() => {
        let FF, jF, pF, HF = [fW({
            ns: vt,
            name: "basematerials"
          })],
          oF = [],
          vF = [],
          WF = [];
        jF = class {
          constructor(FF) {
            this.id = (0, XF.k)(this, vF, void 0), this.base = ((0, XF.k)(this, WF), []), this.id = FF
          }
        };
        return (0, XF.o)(jF, "ThreeMfBaseMaterials"), (() => {
          const tF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "id"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: FF => "id" in FF,
              get: FF => FF.id,
              set: (FF, jF) => {
                FF.id = jF
              }
            },
            metadata: tF
          }, vF, WF), (0, XF.i)(null, FF = {
            value: jF
          }, HF, {
            kind: "class",
            name: jF.name,
            metadata: tF
          }, null, oF), jF = FF.value, tF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: tF
          }), (0, XF.k)(jF, oF)
        })(), jF
      })(),
      Bt = (() => {
        let FF, jF, pF, HF, oF = [fW({
            ns: vt,
            name: "base"
          })],
          vF = [],
          WF = [],
          tF = [],
          KF = [],
          zF = [];
        jF = class {
          constructor(FF, jF) {
            this.name = (0, XF.k)(this, WF, void 0), this.displaycolor = ((0, XF.k)(this, tF), (0, XF.k)(this, KF, void 0)), (0, XF.k)(this, zF), this.name = FF, this.displaycolor = jF
          }
        };
        return (0, XF.o)(jF, "ThreeMfBase"), (() => {
          const CF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "name"
          })], HF = [VW({
            name: "displaycolor"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: FF => "name" in FF,
              get: FF => FF.name,
              set: (FF, jF) => {
                FF.name = jF
              }
            },
            metadata: CF
          }, WF, tF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: FF => "displaycolor" in FF,
              get: FF => FF.displaycolor,
              set: (FF, jF) => {
                FF.displaycolor = jF
              }
            },
            metadata: CF
          }, KF, zF), (0, XF.i)(null, FF = {
            value: jF
          }, oF, {
            kind: "class",
            name: jF.name,
            metadata: CF
          }, null, vF), jF = FF.value, CF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: CF
          }), (0, XF.k)(jF, vF)
        })(), jF
      })(),
      At = (() => {
        let FF, jF, pF = [fW({
            ns: vt,
            name: "build"
          })],
          HF = [];
        jF = class {
          constructor() {
            this.item = []
          }
        };
        return (0, XF.o)(jF, "ThreeMfBuild"), (() => {
          const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, XF.i)(null, FF = {
            value: jF
          }, pF, {
            kind: "class",
            name: jF.name,
            metadata: oF
          }, null, HF), jF = FF.value, oF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oF
          }), (0, XF.k)(jF, HF)
        })(), jF
      })(),
      Ut = (() => {
        let FF, jF, pF, HF, oF, vF = [fW({
            ns: vt,
            name: "item"
          })],
          WF = [],
          tF = [],
          KF = [],
          zF = [],
          CF = [],
          qF = [],
          gF = [];
        jF = class {
          constructor(FF, jF, pF) {
            this.objectid = (0, XF.k)(this, tF, void 0), this.transform = ((0, XF.k)(this, KF), (0, XF.k)(this, zF, void 0)), this.partnumber = ((0, XF.k)(this, CF), (0, XF.k)(this, qF, void 0)), this.metadatagroup = (0, XF.k)(this, gF), this.objectid = FF, this.transform = jF, this.partnumber = pF
          }
        };
        return (0, XF.o)(jF, "ThreeMfItem"), (() => {
          const iF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          pF = [VW({
            name: "objectid"
          })], HF = [VW({
            name: "transform",
            formatter: Yt
          })], oF = [VW({
            name: "partnumber"
          })], (0, XF.i)(null, null, pF, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: FF => "objectid" in FF,
              get: FF => FF.objectid,
              set: (FF, jF) => {
                FF.objectid = jF
              }
            },
            metadata: iF
          }, tF, KF), (0, XF.i)(null, null, HF, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: FF => "transform" in FF,
              get: FF => FF.transform,
              set: (FF, jF) => {
                FF.transform = jF
              }
            },
            metadata: iF
          }, zF, CF), (0, XF.i)(null, null, oF, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: FF => "partnumber" in FF,
              get: FF => FF.partnumber,
              set: (FF, jF) => {
                FF.partnumber = jF
              }
            },
            metadata: iF
          }, qF, gF), (0, XF.i)(null, FF = {
            value: jF
          }, vF, {
            kind: "class",
            name: jF.name,
            metadata: iF
          }, null, WF), jF = FF.value, iF && Object.defineProperty(jF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iF
          }), (0, XF.k)(jF, WF)
        })(), jF
      })();
    class et {
      constructor(FF, jF) {
        this._object = new Mt(FF, jF)
      }
      withName(FF) {
        return this._object.name = FF, this
      }
      withThumbnail(FF) {
        return this._object.thumbnail = FF, this
      }
      withProperty(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = FF, this._object.id = jF, this
      }
      build() {
        return this._object
      }
      reset(FF, jF) {
        this._object = new Mt(FF, jF)
      }
    }
    class Gt extends et {
      constructor(FF) {
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt.model), this._object.content = new Et
      }
      withComponent(FF, jF) {
        return this._object.content.component.push(new dt(FF, jF)), this
      }
    }
    class St extends et {
      constructor(FF) {
        super(FF, Kt.model)
      }
      withPostProcessHandlers(FF, jF) {
        return this._vh = FF, this._th = jF, this
      }
      withData(FF) {
        return this._object.content = this._buildMesh(FF), this
      }
      withMaterial(FF, jF) {
        return this._object.pid = FF, this._object.pindex = jF, this
      }
      _buildMesh(FF) {
        const jF = this._buildVertices(FF.positions),
          pF = this._buildTriangle(FF.indices);
        return new Tt(jF, pF)
      }
      _buildVertices(FF) {
        const jF = new Lt;
        if (FF)
          for (let pF = 0; pF < FF.length;) {
            const HF = FF[pF++],
              oF = FF[pF++],
              vF = FF[pF++];
            let WF = new xt(HF, oF, vF);
            this._vh && (WF = this._vh(WF)), jF.vertex.push(WF)
          }
        return jF
      }
      _buildTriangle(FF) {
        const jF = new ft;
        if (FF)
          for (let pF = 0; pF < FF.length;) {
            const HF = FF[pF++],
              oF = FF[pF++],
              vF = FF[pF++];
            let WF = new Vt(HF, oF, vF);
            this._th && (WF = this._th(WF)), jF.triangle.push(WF)
          }
        return jF
      }
    }
    class wt {
      constructor(FF) {
        this._m = new nt(FF)
      }
      withColor(FF, jF) {
        this._m.base = this._m.base ?? [];
        let pF = this._m.base.find((jF => jF.name.toLowerCase() === FF.toLowerCase()));
        return pF ? (pF.displaycolor = this._rgbaToHex(jF), this) : (pF = new Bt(FF, this._rgbaToHex(jF)), this._m.base.push(pF), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(FF) {
        const jF = FF => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(FF, 1 / 2.2)))),
          pF = jF(FF.r).toString(16).padStart(2, "0").toUpperCase(),
          HF = jF(FF.g).toString(16).padStart(2, "0").toUpperCase(),
          oF = jF(FF.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof FF.a) {
          return `#${pF}${HF}${oF}${Math.round(Math.min(255,Math.max(0,255*FF.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${pF}${HF}${oF}`
      }
    }
    class ct {
      constructor() {
        this._model = new Xt, this._objects = new Map
      }
      withMetaData(FF, jF, pF, HF) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Qt(FF, jF, pF, HF)), this
      }
      withMaterial(FF) {
        return FF instanceof wt && (FF = FF.build()), FF && (this._model.resources = this._model.resources ?? new It, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(FF)), this
      }
      withMesh(FF) {
        return FF instanceof St && (FF = FF.build()), this._model.resources = this._model.resources ?? new It, this._model.resources.object.push(FF), this
      }
      withComponents(FF) {
        return FF instanceof Gt && (FF = FF.build()), this._model.resources = this._model.resources ?? new It, this._model.resources.object.push(FF), this
      }
      withBuild(FF, jF, pF) {
        return this._model.build = this._model.build ?? new At, this._model.build.item?.push(new Ut(FF, jF, pF)), this
      }
      withUnit(FF) {
        return this._model.unit = FF, this
      }
      reset() {
        return this._model = new Xt, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    ct.KnownMetaSet = new Set(Xt.KnownMeta.map((FF => FF.toLowerCase())));
    class ut {
      withContentType(FF) {
        this._cts || (this._cts = new Jt);
        const jF = this._cts.items;
        return jF.some((jF => jF.ext === FF.ext && jF.ct === FF.ct)) || jF.push(FF), this
      }
      withRelationship(FF) {
        this._rs || (this._rs = new Dt);
        const jF = this._rs.items;
        return jF.some((jF => jF.id === FF.id)) || jF.push(FF), this.withContentType(new Rt("rels", qt.Relationships)), this
      }
      withModel(FF) {
        return FF instanceof ct && (FF = FF.build()), this._m = FF, this.withContentType(new Rt("model", qt.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const FF = `${it}${lt}`;
        if (!this._rs) {
          const jF = `/${FF}`;
          this.withRelationship(new ht("rel0", yt.ThreeDimModel, jF))
        }
        return new bt(this._cts, this._rs, this._m)
      }
    }
    class rt {
      constructor(FF) {
        this._o = FF
      }
      get options() {
        return this._o
      }
      async serializeAsync(FF) {
        const jF = await this.ensureZipLibReadyAsync();
        if (!jF) return;
        const pF = jF.Zip,
          HF = jF.ZipDeflate;
        if (!pF || !HF) throw new Error("fflate Zip / ZipDeflate not available");
        const oF = function(FF, jF, pF) {
          const oF = new HF(jF, {
            level: 6
          });
          FF.add(oF);
          const vF = function(FF) {
              return {
                push: (jF, pF) => FF.push(jF, pF)
              }
            }(oF),
            WF = new ot(vF),
            tF = new pt(WF).dec("1.0", "UTF-8");
          new NW(tF).serialize(pF), WF.finish()
        };
        for (var vF = arguments.length, WF = new Array(vF > 1 ? vF - 1 : 0), tF = 1; tF < vF; tF++) WF[tF - 1] = arguments[tF];
        const KF = this.toDocument(...WF);
        if (!KF) return;
        const zF = new pF(FF);
        oF(zF, Zt, KF.contentTypes), oF(zF, `${gt}${st}`, KF.relationships), oF(zF, `${it}${lt}`, KF.model), zF.end()
      }
      toDocument() {
        const FF = (new ct).withUnit(this._o?.unit ?? tt.millimeter);
        if (this.options.metadata)
          for (const oF in this.options.metadata) FF.withMetaData(oF, this.options.metadata[oF]);
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return (new ut).withModel(this.toModel(FF, ...pF)).build()
      }
    }
    class kt {
      static async SerializeToMemoryAsync(FF) {
        const jF = new Array;
        let pF = 0;
        for (var HF = arguments.length, oF = new Array(HF > 1 ? HF - 1 : 0), vF = 1; vF < HF; vF++) oF[vF - 1] = arguments[vF];
        if (await FF.serializeAsync((function(FF, HF, oF) {
            jF.push(HF), pF += HF.length
          }), ...oF), !pF) return;
        const WF = new Uint8Array(pF);
        let tF = 0;
        for (const KF of jF) WF.set(KF, tF), tF += KF.length;
        return WF
      }
    }
    class Pt {}
    Pt.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Nt {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = FF, this._to = jF, this._step = pF, this._i = FF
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
    class FK extends rt {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...FK.DefaultOptions,
          ...FF
        })
      }
      toModel(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        pF = pF.filter((FF => FF instanceof CH.b || FF instanceof iF.e));
        const oF = new Nt,
          vF = FF,
          WF = new Map,
          tF = this.options.exportInstances ? [] : null;
        for (let KF = 0; KF < pF.length; KF++) {
          const FF = pF[KF];
          if (FF instanceof iF.e) {
            tF?.push(FF);
            continue
          }
          const jF = FF.name || `mesh${KF}`,
            HF = FF.getWorldMatrix(),
            zF = this._handleBabylonTo3mfMatrixTransformToRef(HF, Ot.Zero()),
            CF = FF.hY;
          if (void 0 === CF) continue;
          const qF = 1 == CF.length;
          for (let pF = 0; pF < CF.length; pF++) {
            const HF = CF[pF],
              tF = this._extractSubMesh(FF, HF);
            if (tF) {
              const FF = qF ? `${jF}` : `${jF}_${pF}`,
                KF = new St(oF.next()).withData(tF).withName(FF).build();
              vF.withMesh(KF), vF.withBuild(KF.id, zF), WF.set(HF, KF)
            }
          }
        }
        if (tF && tF.length) {
          const FF = this._groupBy(tF, (FF => FF.AKF));
          for (const [jF, pF] of Array.from(FF.entries()))
            if (pF && pF.length)
              for (let FF = 0; FF < pF.length; FF++) {
                const HF = pF[FF].getWorldMatrix(),
                  oF = jF.hY;
                for (let FF = 0; FF < oF.length; FF++) {
                  const jF = oF[FF],
                    pF = WF.get(jF);
                  pF && vF.withBuild(pF.id, this._handleBabylonTo3mfMatrixTransformToRef(HF, Ot.Zero()))
                }
              }
        }
        return vF.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const FF = globalThis;
          return FF.fflate || await oF.Tools.LoadScriptAsync(Pt.FFLATEUrl), FF.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(FF, jF) {
        const pF = FF.DvF();
        if (!pF) return;
        const HF = FF.getVerticesData(FK._PositionKind);
        if (!HF) return;
        if (0 == jF.indexStart && jF.indexCount == pF.length) return {
          positions: HF,
          indices: pF
        };
        const oF = jF.indexStart,
          vF = new Map,
          WF = [],
          tF = new Uint32Array(jF.indexCount);
        for (let KF = 0; KF < jF.indexCount; KF++) {
          const FF = pF[oF + KF];
          let jF = vF.get(FF);
          if (void 0 === jF) {
            jF = vF.size, vF.set(FF, jF);
            const pF = 3 * FF;
            WF.push(HF[pF], HF[pF + 1], HF[pF + 2])
          }
          tF[KF] = jF
        }
        return {
          positions: new Float32Array(WF),
          indices: tF
        }
      }
      _groupBy(FF, jF) {
        const pF = new Map;
        for (const HF of FF) {
          const FF = jF(HF),
            oF = pF.get(FF);
          oF ? oF.push(HF) : pF.set(FF, [HF])
        }
        return pF
      }
      _handleBabylonTo3mfMatrixTransformToRef(FF, jF) {
        const pF = FF.multiplyToRef(FK._R_BJS_TO_3MF, dF.e.Zero()).m;
        return jF.values = [pF[0], pF[1], pF[2], pF[4], pF[5], pF[6], pF[8], pF[9], pF[10], pF[12], pF[13], pF[14]], jF
      }
    }
    FK.DefaultOptions = {
      unit: tt.meter,
      exportInstances: !1
    }, FK._PositionKind = "position", FK._R_BJS_TO_3MF = dF.e.RotationX(Math.PI / 2).multiply(dF.e.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);