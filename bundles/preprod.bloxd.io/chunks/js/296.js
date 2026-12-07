export const id = 296;
export const ids = [296, 301];
export const modules = {
  57452: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(57397),
      Vb = Qb(44180);
    let Hb = !1;

    function Sb() {
      Hb || (Hb = !0, Vb.e.prototype._sphericalPolynomialTargetSize = 0, Vb.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Vb.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Yb.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((bb => {
              this._texture._sphericalPolynomial = bb, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(bb) {
          this._texture && (this._texture._sphericalPolynomial = bb)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  40741: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      Color3: () => Yb.c,
      c: () => Yb.e
    });
    var Yb = Qb(40749);
    (0, Yb.h)()
  },
  41345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(41349);
    class Vb {
      static GetPlanes(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
        return Vb.GetPlanesToRef(bb, Lb), Lb
      }
      static GetNearPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
      }
      static GetFarPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
      }
      static GetLeftPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
      }
      static GetRightPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
      }
      static GetTopPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
      }
      static GetBottomPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
      }
      static GetPlanesToRef(bb, Lb) {
        Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
      }
      static IsPointInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; Qb++)
          if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
        return !0
      }
    }
  },
  41349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(40628);
    class Vb {
      constructor(bb, Lb, Qb, Vb) {
        this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
      }
      hrb() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let bb = this.normal.getHashCode();
        return bb = 397 * bb ^ this.d, bb
      }
      normalize() {
        const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lb = 0;
        return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
      }
      transform(bb) {
        const Lb = Vb._TmpMatrix;
        bb.invertToRef(Lb);
        const Qb = Lb.m,
          Yb = this.normal.x,
          Hb = this.normal.y,
          Sb = this.normal.z,
          rb = this.d,
          fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
          mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
          Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
          Fb = Yb * Qb[12] + Hb * Qb[13] + Sb * Qb[14] + rb * Qb[15];
        return new Vb(fb, mb, Ab, Fb)
      }
      dotCoordinate(bb) {
        return this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z + this.d
      }
      copyFromPoints(bb, Lb, Qb) {
        const Yb = Lb.x - bb.x,
          Vb = Lb.y - bb.y,
          Hb = Lb.z - bb.z,
          Sb = Qb.x - bb.x,
          rb = Qb.y - bb.y,
          fb = Qb.z - bb.z,
          mb = Vb * fb - Hb * rb,
          Ab = Hb * Sb - Yb * fb,
          Fb = Yb * rb - Vb * Sb,
          wb = Math.sqrt(mb * mb + Ab * Ab + Fb * Fb);
        let Xb;
        return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
      }
      isFrontFacingTo(bb, Lb) {
        return Yb.l.Dot(this.normal, bb) <= Lb
      }
      signedDistanceTo(bb) {
        return Yb.l.Dot(bb, this.normal) + this.d
      }
      static FromArray(bb) {
        return new Vb(bb[0], bb[1], bb[2], bb[3])
      }
      static FromPoints(bb, Lb, Qb) {
        const Yb = new Vb(0, 0, 0, 0);
        return Yb.copyFromPoints(bb, Lb, Qb), Yb
      }
      static FromPositionAndNormal(bb, Lb) {
        const Qb = new Vb(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(bb, Lb, Qb)
      }
      static FromPositionAndNormalToRef(bb, Lb, Qb) {
        return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
      }
      static SignedDistanceToPlaneFromPositionAndNormal(bb, Lb, Qb) {
        const Vb = -(Lb.x * bb.x + Lb.y * bb.y + Lb.z * bb.z);
        return Yb.l.Dot(Qb, Lb) + Vb
      }
    }
    Vb._TmpMatrix = Yb.c.Identity()
  },
  40620: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Matrix: () => Yb.c,
      Quaternion: () => Yb.d,
      RegisterMathVector: () => Yb.g,
      TmpVectors: () => Yb.h,
      Vector2: () => Yb.i,
      jG: () => Yb.l,
      Vector4: () => Yb.m
    });
    var Yb = Qb(40628);
    (0, Yb.g)()
  },
  41678: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb, Yb) {
        this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
      }
      toGlobal(bb, Lb) {
        return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
      }
      toGlobalToRef(bb, Lb, Qb) {
        return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
      }
      clone() {
        return new Yb(this.x, this.y, this.width, this.height)
      }
    }
  },
  57397: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(44178),
      Sb = Qb(40630),
      rb = Qb(40749);
    class fb {
      constructor(bb, Lb, Qb, Yb) {
        this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
      }
    }
    class mb {
      static _NearestPow2Floor(bb) {
        return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(bb) {
        if (!bb.isCube) return null;
        bb.N_()?.MG().flushFramebuffer();
        const Lb = bb.getSize().width,
          Qb = bb._sphericalPolynomialTargetSize,
          Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
          Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
          Hb = Yb > 0 && Yb < Lb && Vb,
          Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
          rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
          fb = bb.readPixels(0, Sb, void 0, !1),
          mb = bb.readPixels(1, Sb, void 0, !1);
        let Ab, Fb;
        bb.isRenderTarget ? (Ab = bb.readPixels(3, Sb, void 0, !1), Fb = bb.readPixels(2, Sb, void 0, !1)) : (Ab = bb.readPixels(2, Sb, void 0, !1), Fb = bb.readPixels(3, Sb, void 0, !1));
        const wb = bb.readPixels(4, Sb, void 0, !1),
          Xb = bb.readPixels(5, Sb, void 0, !1),
          Gb = bb.gammaSpace,
          Tb = Yb > 0 && Yb < Lb && !Hb;
        return new Promise((bb => {
          Promise.all([mb, fb, Ab, Fb, wb, Xb]).then((Qb => {
            let [Vb, Hb, Sb, fb, mb, Ab] = Qb, Fb = rb;
            if (Tb) {
              const bb = 4;
              Vb = this._DownsampleFace(Vb, Lb, Yb, bb), Hb = this._DownsampleFace(Hb, Lb, Yb, bb), Sb = this._DownsampleFace(Sb, Lb, Yb, bb), fb = this._DownsampleFace(fb, Lb, Yb, bb), mb = this._DownsampleFace(mb, Lb, Yb, bb), Ab = this._DownsampleFace(Ab, Lb, Yb, bb), Fb = Yb
            }
            const wb = {
              size: Fb,
              right: Hb,
              left: Vb,
              up: Sb,
              down: fb,
              front: mb,
              back: Ab,
              format: 5,
              type: Vb instanceof Float32Array ? 1 : 0,
              gammaSpace: Gb
            };
            bb(this.ConvertCubeMapToSphericalPolynomial(wb))
          }))
        }))
      }
      static _AreaElement(bb, Lb) {
        return Math.atan2(bb * Lb, Math.sqrt(bb * bb + Lb * Lb + 1))
      }
      static _DownsampleFace(bb, Lb, Qb, Yb) {
        const Vb = bb instanceof Float32Array ? bb : Float32Array.from(bb),
          Hb = Qb * Qb * Yb,
          Sb = new Float32Array(Hb),
          rb = Lb / Qb,
          fb = 1 / (rb * rb);
        for (let Ab = 0; Ab < Qb; Ab++) {
          const bb = Math.floor(Ab * rb),
            Hb = Math.floor((Ab + 1) * rb);
          for (let mb = 0; mb < Qb; mb++) {
            const Fb = Math.floor(mb * rb),
              wb = Math.floor((mb + 1) * rb),
              Xb = (Ab * Qb + mb) * Yb;
            for (let Qb = 0; Qb < Yb; Qb++) {
              let rb = 0;
              for (let Sb = bb; Sb < Hb; Sb++)
                for (let bb = Fb; bb < wb; bb++) rb += Vb[(Sb * Lb + bb) * Yb + Qb];
              Sb[Xb + Qb] = rb * fb
            }
          }
        }
        if (bb instanceof Float32Array) return Sb;
        const mb = new(0, bb.constructor)(Hb);
        for (let Ab = 0; Ab < Hb; Ab++) mb[Ab] = Sb[Ab] + .5 | 0;
        return mb
      }
      static ConvertCubeMapToSphericalPolynomial(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = Lb > 0 ? this._NearestPow2Floor(Lb) : 0;
        if (Qb > 0 && bb.size > Qb) {
          const Lb = 5 === bb.format ? 4 : 3,
            Yb = ["right", "left", "up", "down", "front", "back"],
            Vb = {};
          for (const Hb of Yb) Vb[Hb] = this._DownsampleFace(bb[Hb], bb.size, Qb, Lb);
          bb = {
            ...bb,
            ...Vb,
            size: Qb
          }
        }
        const Yb = new Hb.e;
        let fb = 0;
        const mb = 2 / bb.size,
          Ab = mb,
          Fb = .5 * mb,
          wb = Fb - 1;
        for (let Hb = 0; Hb < 6; Hb++) {
          const Lb = this._FileFaces[Hb],
            Qb = bb[Lb.name];
          let Xb = wb;
          const Gb = 5 === bb.format ? 4 : 3;
          for (let Hb = 0; Hb < bb.size; Hb++) {
            let Tb = wb;
            for (let Ab = 0; Ab < bb.size; Ab++) {
              const wb = Lb.worldAxisForFileX.scale(Tb).add(Lb.worldAxisForFileY.scale(Xb)).add(Lb.worldAxisForNormal);
              wb.normalize();
              const kb = this._AreaElement(Tb - Fb, Xb - Fb) - this._AreaElement(Tb - Fb, Xb + Fb) - this._AreaElement(Tb + Fb, Xb - Fb) + this._AreaElement(Tb + Fb, Xb + Fb);
              let ib = Qb[Hb * bb.size * Gb + Ab * Gb + 0],
                ab = Qb[Hb * bb.size * Gb + Ab * Gb + 1],
                lb = Qb[Hb * bb.size * Gb + Ab * Gb + 2];
              isNaN(ib) && (ib = 0), isNaN(ab) && (ab = 0), isNaN(lb) && (lb = 0), 0 === bb.type && (ib /= 255, ab /= 255, lb /= 255), bb.gammaSpace && (ib = Math.pow((0, Vb.Clamp)(ib), Sb.i), ab = Math.pow((0, Vb.Clamp)(ab), Sb.i), lb = Math.pow((0, Vb.Clamp)(lb), Sb.i));
              const Nb = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const bb = Math.max(ib, ab, lb);
                if (bb > Nb) {
                  const Lb = Nb / bb;
                  ib *= Lb, ab *= Lb, lb *= Lb
                }
              } else ib = (0, Vb.Clamp)(ib, 0, Nb), ab = (0, Vb.Clamp)(ab, 0, Nb), lb = (0, Vb.Clamp)(lb, 0, Nb);
              const sb = new rb.c(ib, ab, lb);
              Yb.addLight(wb, sb, kb), fb += kb, Tb += mb
            }
            Xb += Ab
          }
        }
        const Xb = 6 * (4 * Math.PI) / 6 / fb;
        return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
      }
    }
    mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, -1)), new fb("front", new Yb.l(0, 0, 1), new Yb.l(1, 0, 0), new Yb.l(0, -1, 0)), new fb("back", new Yb.l(0, 0, -1), new Yb.l(-1, 0, 0), new Yb.l(0, -1, 0))], mb.MAX_HDRI_VALUE = 4096, mb.PRESERVE_CLAMPED_COLORS = !1
  },
  57268: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.f,
      e: () => Yb.n
    });
    var Yb = Qb(44226);
    (0, Yb.p)()
  },
  41507: (bb, Lb, Qb) => {
    function Yb() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
        const Lb = 16 * Math.random() | 0;
        return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  57424: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(57417),
      Vb = Qb(57427);
    class Hb {
      static ExpandRGBDTexture(bb) {
        const Lb = bb._texture;
        if (!Lb || !bb.isRGBD) return;
        const Vb = Lb.MG(),
          Hb = Vb.getCaps(),
          Sb = Lb.isReady;
        let rb = !1;
        Hb.textureHalfFloatRender && Hb.textureHalfFloatLinearFiltering ? (rb = !0, Lb.type = 2) : Hb.textureFloatRender && Hb.textureFloatLinearFiltering && (rb = !0, Lb.type = 1), rb && (Lb.isReady = !1, Lb._isRGBD = !1, Lb.invertY = !1);
        const fb = async () => {
          const Hb = Vb.isWebGPU,
            Sb = Hb ? 1 : 0;
          Lb.isReady = !1, Hb ? await Qb.e(702).then((() => Qb(68174))) : await Qb.e(684).then((() => Qb(68183)));
          const rb = new Yb.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Vb, !1, void 0, Lb.type, void 0, null, !1, void 0, Sb);
          rb.externalTextureSamplerBinding = !0;
          const fb = Vb.createRenderTargetTexture(Lb.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Lb.samplingMode,
            type: Lb.type,
            format: 5
          });
          rb.onEffectCreatedObservable.addOnce((Qb => {
            Qb.executeWhenCompiled((() => {
              rb.onApply = bb => {
                bb._bindTexture("textureSampler", Lb), bb.setFloat2("scale", 1, 1)
              }, bb.N_()?.postProcessManager.directRender([rb], fb, !0), Vb.restoreDefaultFramebuffer(), Vb._releaseTexture(Lb), rb && rb.dispose(), fb._swapAndDie(Lb), Lb.isReady = !0
            }))
          }))
        };
        rb && (Sb ? fb() : bb.onLoadObservable.addOnce(fb))
      }
      static async EncodeTextureToRGBD(bb, Lb) {
        let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Lb.MG().isWebGPU ? await Qb.e(703).then((() => Qb(68202))) : await Qb.e(685).then((() => Qb(68197))), await (0, Vb.d)("rgbdEncode", bb, Lb, Yb, 1, 5)
      }
    }
  },
  68019: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AsyncLoop: () => Yb.e,
      RegisterTools: () => Yb.f,
      Tools: () => Yb.g,
      className: () => Yb.k
    });
    var Yb = Qb(44290);
    (0, Yb.f)()
  },
  57466: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    class Yb {
      constructor(bb) {
        this._pendingActions = new Array, this._workerInfos = bb.map((bb => ({
          workerPromise: Promise.resolve(bb),
          idle: !0
        })))
      }
      dispose() {
        for (const bb of this._workerInfos) bb.workerPromise.then((bb => {
          bb.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(bb) {
        this._executeOnIdleWorker(bb) || this._pendingActions.push(bb)
      }
      _executeOnIdleWorker(bb) {
        for (const Lb of this._workerInfos)
          if (Lb.idle) return this._execute(Lb, bb), !0;
        return !1
      }
      _execute(bb, Lb) {
        bb.idle = !1, bb.workerPromise.then((Qb => {
          Lb(Qb, (() => {
            const Lb = this._pendingActions.shift();
            Lb ? this._execute(bb, Lb) : bb.idle = !0
          }))
        }))
      }
    }
    class Vb extends Yb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.DefaultOptions;
        super([]), this._maxWorkers = bb, this._createWorkerAsync = Lb, this._options = Qb
      }
      push(bb) {
        if (!this._executeOnIdleWorker(bb))
          if (this._workerInfos.length < this._maxWorkers) {
            const Lb = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Lb), this._execute(Lb, bb)
          } else this._pendingActions.push(bb)
      }
      _execute(bb, Lb) {
        bb.timeoutId && (clearTimeout(bb.timeoutId), delete bb.timeoutId), super._execute(bb, ((Qb, Yb) => {
          Lb(Qb, (() => {
            Yb(), bb.idle && (bb.timeoutId = setTimeout((() => {
              bb.workerPromise.then((bb => {
                bb.terminate()
              }));
              const Lb = this._workerInfos.indexOf(bb); - 1 !== Lb && this._workerInfos.splice(Lb, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Vb.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  68045: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AbstractThreeMfSerializer: () => Wr,
      BVHExporter: () => gS,
      ContentTypeFileName: () => Xr,
      DefaultXmlSerializerFormatOptions: () => qS,
      DefaultXmlSerializerNumberOptions: () => CS,
      EXT_lights_area: () => kV,
      EXT_mesh_gpu_instancing: () => hY,
      EXT_texture_avif: () => VS,
      EXT_texture_webp: () => bS,
      GLTF2Export: () => EY,
      GLTFData: () => mb,
      GetXmlFieldMeta: () => ES,
      GetXmlName: () => OS,
      IsQualifiedName: () => JS,
      KHR_draco_mesh_compression: () => vY,
      KHR_interactivity: () => mV,
      KHR_lights_punctual: () => HV,
      KHR_materials_anisotropy: () => NV,
      KHR_materials_clearcoat: () => gV,
      KHR_materials_coat: () => oV,
      KHR_materials_diffuse_roughness: () => OH,
      KHR_materials_diffuse_transmission: () => hV,
      KHR_materials_dispersion: () => uV,
      KHR_materials_emissive_strength: () => DV,
      KHR_materials_fuzz: () => AH,
      KHR_materials_ior: () => vV,
      KHR_materials_iridescence: () => LH,
      KHR_materials_openpbr: () => CH,
      KHR_materials_sheen: () => HH,
      KHR_materials_specular: () => GH,
      KHR_materials_transmission: () => aH,
      KHR_materials_unlit: () => zH,
      KHR_materials_volume: () => eH,
      KHR_materials_volume_scatter: () => oH,
      KHR_texture_basisu: () => nH,
      KHR_texture_transform: () => yH,
      Known3mfRelationshipTypes: () => Gr,
      KnownI3mfContentType: () => fr,
      Matrix3d: () => Nr,
      MatrixFormatter: () => sr,
      ModelFileName: () => Fr,
      NumberFormatter: () => yS,
      OBJExport: () => Sb,
      Object3dDirName: () => Ar,
      OpenXmlContentTypesNamespace: () => Sr,
      OpenXmlRelationshipsNamespace: () => rr,
      RegisterEXT_lights_area: () => aV,
      RegisterEXT_mesh_gpu_instancing: () => CY,
      RegisterEXT_texture_avif: () => SS,
      RegisterEXT_texture_webp: () => QS,
      RegisterKHR_draco_mesh_compression: () => dY,
      RegisterKHR_interactivity: () => FV,
      RegisterKHR_lights_punctual: () => rV,
      RegisterKHR_materials_anisotropy: () => xV,
      RegisterKHR_materials_clearcoat: () => eV,
      RegisterKHR_materials_coat: () => IV,
      RegisterKHR_materials_diffuse_roughness: () => hH,
      RegisterKHR_materials_diffuse_transmission: () => CV,
      RegisterKHR_materials_dispersion: () => yV,
      RegisterKHR_materials_emissive_strength: () => ZV,
      RegisterKHR_materials_fuzz: () => wH,
      RegisterKHR_materials_ior: () => dV,
      RegisterKHR_materials_iridescence: () => YH,
      RegisterKHR_materials_openpbr: () => uH,
      RegisterKHR_materials_sheen: () => rH,
      RegisterKHR_materials_specular: () => kH,
      RegisterKHR_materials_transmission: () => NH,
      RegisterKHR_materials_unlit: () => gH,
      RegisterKHR_materials_volume: () => pH,
      RegisterKHR_materials_volume_scatter: () => IH,
      RegisterKHR_texture_basisu: () => RH,
      RegisterKHR_texture_transform: () => DH,
      RelationshipDirName: () => mr,
      RelationshipFileName: () => wr,
      ResolveFormatOptions: () => cS,
      ResolveNumberOptions: () => uS,
      STLExport: () => rS,
      ST_ObjectType: () => Hr,
      ST_Unit: () => Vr,
      StringXmlWriter: () => br,
      ThreeDimModelNamespace: () => Qr,
      ThreeMf: () => Dr,
      ThreeMfBase: () => Or,
      ThreeMfBaseMaterials: () => Er,
      ThreeMfBuild: () => Br,
      ThreeMfComponent: () => Ir,
      ThreeMfComponents: () => jr,
      ThreeMfComponentsBuilder: () => Cr,
      ThreeMfContentType: () => kr,
      ThreeMfContentTypes: () => Tr,
      ThreeMfDocument: () => lr,
      ThreeMfDocumentBuilder: () => yr,
      ThreeMfItem: () => hr,
      ThreeMfMaterialBuilder: () => ur,
      ThreeMfMesh: () => er,
      ThreeMfMeshBuilder: () => qr,
      ThreeMfMeta: () => zr,
      ThreeMfMetadataGroup: () => Pr,
      ThreeMfModel: () => xr,
      ThreeMfModelBuilder: () => cr,
      ThreeMfObject: () => Jr,
      ThreeMfObjectBuilder: () => tr,
      ThreeMfRelationship: () => ar,
      ThreeMfRelationships: () => ir,
      ThreeMfResources: () => gr,
      ThreeMfSerializer: () => nr,
      ThreeMfSerializerGlobalConfiguration: () => Ur,
      ThreeMfTriangle: () => or,
      ThreeMfTriangles: () => Mr,
      ThreeMfVertex: () => pr,
      ThreeMfVertices: () => Kr,
      ToQualifiedString: () => tS,
      TokenType: () => RS,
      TriangleSetsNamespace: () => Yr,
      USDZExportAsync: () => zS,
      Utf8XmlWriterToBytes: () => Lr,
      XmlAttr: () => jS,
      XmlBuilder: () => dS,
      XmlElem: () => IS,
      XmlIgnore: () => oS,
      XmlName: () => MS,
      XmlNameToParts: () => hS,
      XmlSerializer: () => nS,
      _ConvertToGLTFPBRMetallicRoughness: () => gQ,
      _SolveMetallic: () => PQ,
      __IGLTFExporterExtension: () => rb
    });
    var Yb = Qb(40620),
      Vb = Qb(68019),
      Hb = Qb(44475);
    class Sb {
      static OBJ(bb, Lb, Qb, Sb) {
        const rb = [];
        let fb = 1,
          mb = 1;
        Lb && (Qb || (Qb = "mat"), rb.push("mtllib " + Qb + ".mtl"));
        for (let Ab = 0; Ab < bb.length; Ab++) {
          const Qb = bb[Ab],
            Fb = Qb.name || `mesh${Ab}}`;
          rb.push(`o ${Fb}`);
          let wb = null;
          if (Sb) {
            const bb = Qb.computeWorldMatrix(!0);
            wb = new Yb.Matrix, bb.invertToRef(wb), Qb.bakeTransformIntoVertices(bb)
          }
          if (Lb) {
            const bb = Qb.material;
            bb && rb.push("usemtl " + bb.id)
          }
          const Xb = Qb.geometry;
          if (!Xb) {
            Vb.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Gb = Xb.getVerticesData("position"),
            Tb = Xb.getVerticesData("normal"),
            kb = Xb.getVerticesData("uv"),
            ib = Xb.trb();
          let ab = 0,
            lb = 0;
          if (!Gb || !ib) {
            Vb.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const Nb = bb[0].N_().useRightHandedSystem ? 1 : -1;
          for (let bb = 0; bb < Gb.length; bb += 3) rb.push("v " + Gb[bb] * Nb + " " + Gb[bb + 1] + " " + Gb[bb + 2]), ab++;
          if (null != Tb)
            for (let bb = 0; bb < Tb.length; bb += 3) rb.push("vn " + Tb[bb] * Nb + " " + Tb[bb + 1] + " " + Tb[bb + 2]);
          if (null != kb)
            for (let bb = 0; bb < kb.length; bb += 2) rb.push("vt " + kb[bb] + " " + kb[bb + 1]), lb++;
          const sb = ["", "", ""],
            xb = (Qb.material || Qb.N_().defaultMaterial)._getEffectiveOrientation(Qb),
            [zb, Pb] = xb === Hb.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let bb = 0; bb < ib.length; bb += 3) {
            const Lb = [String(ib[bb] + fb), String(ib[bb + zb] + fb), String(ib[bb + Pb] + fb)],
              Qb = [String(ib[bb] + mb), String(ib[bb + zb] + mb), String(ib[bb + Pb] + mb)],
              Yb = Lb,
              Vb = null != kb ? Qb : sb,
              Hb = null != Tb ? Lb : sb;
            rb.push("f " + Yb[0] + "/" + Vb[0] + "/" + Hb[0] + " " + Yb[1] + "/" + Vb[1] + "/" + Hb[1] + " " + Yb[2] + "/" + Vb[2] + "/" + Hb[2])
          }
          Sb && wb && Qb.bakeTransformIntoVertices(wb), fb += ab, mb += lb
        }
        return rb.join("\n")
      }
      static MTL(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const Qb = [],
          Yb = bb.material;
        Qb.push("newmtl " + Lb), Qb.push("  Ns " + Yb.specularPower.toFixed(4)), Qb.push("  Ni 1.5000"), Qb.push("  d " + Yb.alpha.toFixed(4)), Qb.push("  Tr 0.0000"), Qb.push("  Tf 1.0000 1.0000 1.0000"), Qb.push("  illum 2"), Qb.push("  Ka " + Yb.ambientColor.r.toFixed(4) + " " + Yb.ambientColor.g.toFixed(4) + " " + Yb.ambientColor.b.toFixed(4)), Qb.push("  Kd " + Yb.diffuseColor.r.toFixed(4) + " " + Yb.diffuseColor.g.toFixed(4) + " " + Yb.diffuseColor.b.toFixed(4)), Qb.push("  Ks " + Yb.specularColor.r.toFixed(4) + " " + Yb.specularColor.g.toFixed(4) + " " + Yb.specularColor.b.toFixed(4)), Qb.push("  Ke " + Yb.emissiveColor.r.toFixed(4) + " " + Yb.emissiveColor.g.toFixed(4) + " " + Yb.emissiveColor.b.toFixed(4));
        Yb.ambientTexture && Qb.push("  map_Ka " + Yb.ambientTexture.name), Yb.diffuseTexture && Qb.push("  map_Kd " + Yb.diffuseTexture.name), Yb.specularTexture && Qb.push("  map_Ks " + Yb.specularTexture.name), Yb.bumpTexture && Qb.push("  map_bump -imfchan z " + Yb.bumpTexture.name), Yb.opacityTexture && Qb.push("  map_d " + Yb.opacityTexture.name);
        return Qb.join("\n")
      }
    }
    var rb = 0,
      fb = Qb(57268);
    class mb {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const bb in this.files) {
          const Lb = this.files[bb],
            Qb = new Blob([Lb], {
              type: (0, fb.c)(bb)
            });
          Vb.Tools.Download(Qb, bb)
        }
      }
    }
    var Ab = Qb(45270),
      Fb = Qb(45212),
      wb = Qb(57256),
      Xb = Qb(45222),
      Gb = Qb(43994),
      Tb = Qb(40647),
      kb = Qb(40741),
      ib = Qb(40659);
    const ab = ib.HighestCommonFactor,
      lb = {
        ...ib,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: ab
      };
    var Nb = Qb(57427),
      sb = Qb(45242),
      xb = Qb(57213),
      zb = Qb(57216),
      Pb = Qb(57446);
    (0, Pb.RegisterDumpTools)();
    var gb = Qb(44185),
      Jb = Qb(44189),
      eb = Qb(42366),
      Kb = Qb(44306),
      pb = Qb(44671),
      Mb = Qb(57424);
    let ob = 0;
    const jb = (bb, Lb, Qb, Yb) => {
        if (!bb[Qb]) {
          const Vb = bb.useDelayedTextureLoading;
          bb.useDelayedTextureLoading = !1;
          const Hb = bb._blockEntityCollection;
          bb._blockEntityCollection = !1;
          const Sb = pb.f.CreateFromBase64String(Lb, Yb + ob++, bb, !0, !1, pb.f.BILINEAR_SAMPLINGMODE);
          bb._blockEntityCollection = Hb;
          const rb = bb.MG().getLoadedTexturesCache(),
            fb = rb.indexOf(Sb.getInternalTexture()); - 1 !== fb && rb.splice(fb, 1), Sb.isRGBD = !0, Sb.wrapU = pb.f.CLAMP_ADDRESSMODE, Sb.wrapV = pb.f.CLAMP_ADDRESSMODE, bb[Qb] = Sb, bb.useDelayedTextureLoading = Vb, Mb.e.ExpandRGBDTexture(Sb);
          const mb = bb.MG().pG.add((() => {
            Sb.isRGBD = !0;
            const Lb = bb.onBeforeRenderObservable.add((() => {
              Sb.isReady() && (bb.onBeforeRenderObservable.remove(Lb), Mb.e.ExpandRGBDTexture(Sb))
            }))
          }));
          bb.x_.add((() => {
            bb.MG().pG.remove(mb)
          }))
        }
        return bb[Qb]
      },
      Ib = bb => jb(bb, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Eb = bb => jb(bb, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Ob = bb => jb(bb, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var Bb = Qb(44283),
      hb = Qb(40628),
      tb = Qb(44337),
      Cb = Qb(44473),
      qb = Qb(44556);
    class ub extends Cb.d {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let cb = (() => {
      var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
      let Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb = qb.c,
        Nb = [],
        sb = [],
        xb = [],
        zb = [],
        Pb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [];
      return bb = class extends lb {
        get useEnergyConservation() {
          return (0, gb.e)(this, Lb, "f")
        }
        set useEnergyConservation(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, gb.e)(this, Qb, "f")
        }
        set useSmithVisibilityHeightCorrelated(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get useSphericalHarmonics() {
          return (0, gb.e)(this, Yb, "f")
        }
        set useSphericalHarmonics(bb) {
          (0, gb.g)(this, Yb, bb, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, gb.e)(this, Vb, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(bb) {
          (0, gb.g)(this, Vb, bb, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, gb.e)(this, Hb, "f")
        }
        set mixIblRadianceWithIrradiance(bb) {
          (0, gb.g)(this, Hb, bb, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, gb.e)(this, Sb, "f")
        }
        set useLegacySpecularEnergyConservation(bb) {
          (0, gb.g)(this, Sb, bb, "f")
        }
        get baseDiffuseModel() {
          return (0, gb.e)(this, rb, "f")
        }
        set baseDiffuseModel(bb) {
          (0, gb.g)(this, rb, bb, "f")
        }
        get dielectricSpecularModel() {
          return (0, gb.e)(this, fb, "f")
        }
        set dielectricSpecularModel(bb) {
          (0, gb.g)(this, fb, bb, "f")
        }
        get conductorSpecularModel() {
          return (0, gb.e)(this, mb, "f")
        }
        set conductorSpecularModel(bb) {
          (0, gb.g)(this, mb, bb, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Ab) {
          let Fb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ab, "PBRBRDF", 90, new ub, Fb), this._useEnergyConservation = bb.DEFAULT_USE_ENERGY_CONSERVATION, Lb.set(this, (0, gb.l)(this, Nb, bb.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, gb.l)(this, sb), bb.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), Qb.set(this, (0, gb.l)(this, xb, bb.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, gb.l)(this, zb), bb.DEFAULT_USE_SPHERICAL_HARMONICS), Yb.set(this, (0, gb.l)(this, Pb, bb.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, gb.l)(this, eb), bb.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), Vb.set(this, (0, gb.l)(this, Kb, bb.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, gb.l)(this, pb), bb.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Hb.set(this, (0, gb.l)(this, Mb, bb.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, gb.l)(this, ob), bb.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Sb.set(this, (0, gb.l)(this, jb, bb.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, gb.l)(this, Ib), bb.DEFAULT_DIFFUSE_MODEL), rb.set(this, (0, gb.l)(this, Eb, bb.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, gb.l)(this, Ob), bb.DEFAULT_DIELECTRIC_SPECULAR_MODEL), fb.set(this, (0, gb.l)(this, Bb, bb.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, gb.l)(this, hb), bb.DEFAULT_CONDUCTOR_SPECULAR_MODEL), mb.set(this, (0, gb.l)(this, tb, bb.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, gb.l)(this, Cb), this._internalMarkAllSubMeshesAsMiscDirty = Ab._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(bb) {
          bb.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, bb.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, bb.SPHERICAL_HARMONICS = this._useSphericalHarmonics, bb.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, bb.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, bb.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, bb.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, bb.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, bb.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, Vb = new WeakMap, Hb = new WeakMap, Sb = new WeakMap, rb = new WeakMap, fb = new WeakMap, mb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(lb[Symbol.metadata] ?? null) : void 0;
        Ab = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], Fb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], wb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], Xb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], Gb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], Tb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], kb = [(0, Jb.E)("baseDiffuseModel"), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], ib = [(0, Jb.E)("dielectricSpecularModel"), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], ab = [(0, Jb.E)("conductorSpecularModel"), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], (0, gb.i)(bb, null, Ab, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: bb => "useEnergyConservation" in bb,
            get: bb => bb.useEnergyConservation,
            set: (bb, Lb) => {
              bb.useEnergyConservation = Lb
            }
          },
          metadata: Lb
        }, Nb, sb), (0, gb.i)(bb, null, Fb, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: bb => "useSmithVisibilityHeightCorrelated" in bb,
            get: bb => bb.useSmithVisibilityHeightCorrelated,
            set: (bb, Lb) => {
              bb.useSmithVisibilityHeightCorrelated = Lb
            }
          },
          metadata: Lb
        }, xb, zb), (0, gb.i)(bb, null, wb, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: bb => "useSphericalHarmonics" in bb,
            get: bb => bb.useSphericalHarmonics,
            set: (bb, Lb) => {
              bb.useSphericalHarmonics = Lb
            }
          },
          metadata: Lb
        }, Pb, eb), (0, gb.i)(bb, null, Xb, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: bb => "useSpecularGlossinessInputEnergyConservation" in bb,
            get: bb => bb.useSpecularGlossinessInputEnergyConservation,
            set: (bb, Lb) => {
              bb.useSpecularGlossinessInputEnergyConservation = Lb
            }
          },
          metadata: Lb
        }, Kb, pb), (0, gb.i)(bb, null, Gb, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: bb => "mixIblRadianceWithIrradiance" in bb,
            get: bb => bb.mixIblRadianceWithIrradiance,
            set: (bb, Lb) => {
              bb.mixIblRadianceWithIrradiance = Lb
            }
          },
          metadata: Lb
        }, Mb, ob), (0, gb.i)(bb, null, Tb, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: bb => "useLegacySpecularEnergyConservation" in bb,
            get: bb => bb.useLegacySpecularEnergyConservation,
            set: (bb, Lb) => {
              bb.useLegacySpecularEnergyConservation = Lb
            }
          },
          metadata: Lb
        }, jb, Ib), (0, gb.i)(bb, null, kb, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: bb => "baseDiffuseModel" in bb,
            get: bb => bb.baseDiffuseModel,
            set: (bb, Lb) => {
              bb.baseDiffuseModel = Lb
            }
          },
          metadata: Lb
        }, Eb, Ob), (0, gb.i)(bb, null, ib, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: bb => "dielectricSpecularModel" in bb,
            get: bb => bb.dielectricSpecularModel,
            set: (bb, Lb) => {
              bb.dielectricSpecularModel = Lb
            }
          },
          metadata: Lb
        }, Bb, hb), (0, gb.i)(bb, null, ab, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: bb => "conductorSpecularModel" in bb,
            get: bb => bb.conductorSpecularModel,
            set: (bb, Lb) => {
              bb.conductorSpecularModel = Lb
            }
          },
          metadata: Lb
        }, tb, Cb), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb.DEFAULT_USE_ENERGY_CONSERVATION = !0, bb.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, bb.DEFAULT_USE_SPHERICAL_HARMONICS = !0, bb.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, bb.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, bb.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, bb.DEFAULT_DIFFUSE_MODEL = 0, bb.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, bb.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, bb
    })();
    var yb = Qb(44463),
      Wb = Qb(40749),
      Db = Qb(44465),
      Ub = Qb(44312),
      Zb = Qb(44542),
      nb = Qb(44538),
      vb = Qb(44547),
      Rb = Qb(44526);
    class db extends Cb.d {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let bL = (() => {
      var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
      let Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb = qb.c,
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [],
        ub = [],
        cb = [],
        yb = [],
        Db = [],
        Ub = [],
        Zb = [],
        vb = [],
        bL = [],
        LL = [],
        QL = [],
        YL = [],
        VL = [],
        HL = [],
        SL = [],
        rL = [];
      return bb = class extends Pb {
        get isEnabled() {
          return (0, gb.e)(this, Lb, "f")
        }
        set isEnabled(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        get indexOfRefraction() {
          return (0, gb.e)(this, Qb, "f")
        }
        set indexOfRefraction(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get texture() {
          return (0, gb.e)(this, Yb, "f")
        }
        set texture(bb) {
          (0, gb.g)(this, Yb, bb, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, gb.e)(this, Vb, "f")
        }
        set useRoughnessFromMainTexture(bb) {
          (0, gb.g)(this, Vb, bb, "f")
        }
        get textureRoughness() {
          return (0, gb.e)(this, Hb, "f")
        }
        set textureRoughness(bb) {
          (0, gb.g)(this, Hb, bb, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, gb.e)(this, Sb, "f")
        }
        set remapF0OnInterfaceChange(bb) {
          (0, gb.g)(this, Sb, bb, "f")
        }
        get bumpTexture() {
          return (0, gb.e)(this, rb, "f")
        }
        set bumpTexture(bb) {
          (0, gb.g)(this, rb, bb, "f")
        }
        get isTintEnabled() {
          return (0, gb.e)(this, fb, "f")
        }
        set isTintEnabled(bb) {
          (0, gb.g)(this, fb, bb, "f")
        }
        get tintTexture() {
          return (0, gb.e)(this, mb, "f")
        }
        set tintTexture(bb) {
          (0, gb.g)(this, mb, bb, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Ab) {
          let Fb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ab, "PBRClearCoat", 100, new db, Fb), this._isEnabled = !1, Lb.set(this, (0, gb.l)(this, eb, !1)), this.intensity = ((0, gb.l)(this, Kb), (0, gb.l)(this, pb, 1)), this.roughness = ((0, gb.l)(this, Mb), (0, gb.l)(this, ob, 0)), this._indexOfRefraction = ((0, gb.l)(this, jb), bb._DefaultIndexOfRefraction), Qb.set(this, (0, gb.l)(this, Ib, bb._DefaultIndexOfRefraction)), this._texture = ((0, gb.l)(this, Eb), null), Yb.set(this, (0, gb.l)(this, Ob, null)), this._useRoughnessFromMainTexture = ((0, gb.l)(this, Bb), !0), Vb.set(this, (0, gb.l)(this, hb, !0)), this._textureRoughness = ((0, gb.l)(this, tb), null), Hb.set(this, (0, gb.l)(this, Cb, null)), this._remapF0OnInterfaceChange = ((0, gb.l)(this, ub), !0), Sb.set(this, (0, gb.l)(this, cb, !0)), this._bumpTexture = ((0, gb.l)(this, yb), null), rb.set(this, (0, gb.l)(this, Db, null)), this._isTintEnabled = ((0, gb.l)(this, Ub), !1), fb.set(this, (0, gb.l)(this, Zb, !1)), this.tintColor = ((0, gb.l)(this, vb), (0, gb.l)(this, bL, Wb.c.White())), this.tintColorAtDistance = ((0, gb.l)(this, LL), (0, gb.l)(this, QL, 1)), this.tintThickness = ((0, gb.l)(this, YL), (0, gb.l)(this, VL, 1)), this._tintTexture = ((0, gb.l)(this, HL), null), mb.set(this, (0, gb.l)(this, SL, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, gb.l)(this, rL), this._internalMarkAllSubMeshesAsTexturesDirty = Ab._dirtyCallbacks[1]
        }
        isReadyForSubMesh(bb, Lb, Qb) {
          if (!this._isEnabled) return !0;
          const Yb = this._material._disableBumpMap;
          if (bb._areTexturesDirty && Lb.texturesEnabled) {
            if (this._texture && nb.c.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && nb.c.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (Qb.getCaps().standardDerivatives && this._bumpTexture && nb.c.ClearCoatBumpTextureEnabled && !Yb && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && nb.c.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Lb, Qb) {
          this._isEnabled ? (Lb.CLEARCOAT = !0, Lb.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Lb.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Lb._areTexturesDirty && Qb.texturesEnabled && (this._texture && nb.c.ClearCoatTextureEnabled ? (0, Rb.db)(this._texture, Lb, "CLEARCOAT_TEXTURE") : Lb.CLEARCOAT_TEXTURE = !1, this._textureRoughness && nb.c.ClearCoatTextureEnabled ? (0, Rb.db)(this._textureRoughness, Lb, "CLEARCOAT_TEXTURE_ROUGHNESS") : Lb.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && nb.c.ClearCoatBumpTextureEnabled ? (0, Rb.db)(this._bumpTexture, Lb, "CLEARCOAT_BUMP") : Lb.CLEARCOAT_BUMP = !1, Lb.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === bb._DefaultIndexOfRefraction, this._isTintEnabled ? (Lb.CLEARCOAT_TINT = !0, this._tintTexture && nb.c.ClearCoatTintTextureEnabled ? ((0, Rb.db)(this._tintTexture, Lb, "CLEARCOAT_TINT_TEXTURE"), Lb.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Lb.CLEARCOAT_TINT_TEXTURE = !1) : (Lb.CLEARCOAT_TINT = !1, Lb.CLEARCOAT_TINT_TEXTURE = !1))) : (Lb.CLEARCOAT = !1, Lb.CLEARCOAT_TEXTURE = !1, Lb.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Lb.CLEARCOAT_BUMP = !1, Lb.CLEARCOAT_TINT = !1, Lb.CLEARCOAT_TINT_TEXTURE = !1, Lb.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Lb.CLEARCOAT_DEFAULTIOR = !1, Lb.CLEARCOAT_TEXTUREDIRECTUV = 0, Lb.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Lb.CLEARCOAT_BUMPDIRECTUV = 0, Lb.CLEARCOAT_REMAP_F0 = !1, Lb.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Lb.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(bb, Lb, Qb, Yb) {
          if (!this._isEnabled) return;
          const Vb = Yb.materialDefines,
            Hb = this._material.isFrozen,
            Sb = this._material._disableBumpMap,
            rb = this._material._invertNormalMapX,
            fb = this._material._invertNormalMapY;
          if (!bb.useUbo || !Hb || !bb.isSync) {
            (this._texture || this._textureRoughness) && nb.c.ClearCoatTextureEnabled && (bb.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Rb.B)(this._texture, bb, "clearCoat"), this._textureRoughness && !Vb.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Rb.B)(this._textureRoughness, bb, "clearCoatRoughness")), this._bumpTexture && Qb.getCaps().standardDerivatives && nb.c.ClearCoatTextureEnabled && !Sb && (bb.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, Rb.B)(this._bumpTexture, bb, "clearCoatBump"), Lb._mirroredCameraPosition ? bb.updateFloat2("vClearCoatTangentSpaceParams", rb ? 1 : -1, fb ? 1 : -1) : bb.updateFloat2("vClearCoatTangentSpaceParams", rb ? -1 : 1, fb ? -1 : 1)), this._tintTexture && nb.c.ClearCoatTintTextureEnabled && (bb.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, Rb.B)(this._tintTexture, bb, "clearCoatTint")), bb.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const Yb = 1 - this._indexOfRefraction,
              Hb = 1 + this._indexOfRefraction,
              mb = Math.pow(-Yb / Hb, 2),
              Ab = 1 / this._indexOfRefraction;
            bb.updateFloat4("vClearCoatRefractionParams", mb, Ab, Yb, Hb), this._isTintEnabled && (bb.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), bb.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Lb.texturesEnabled && (this._texture && nb.c.ClearCoatTextureEnabled && bb.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !Vb.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && nb.c.ClearCoatTextureEnabled && bb.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && Qb.getCaps().standardDerivatives && nb.c.ClearCoatBumpTextureEnabled && !Sb && bb.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && nb.c.ClearCoatTintTextureEnabled && bb.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(bb) {
          return this._texture === bb || (this._textureRoughness === bb || (this._bumpTexture === bb || this._tintTexture === bb))
        }
        getActiveTextures(bb) {
          this._texture && bb.push(this._texture), this._textureRoughness && bb.push(this._textureRoughness), this._bumpTexture && bb.push(this._bumpTexture), this._tintTexture && bb.push(this._tintTexture)
        }
        getAnimatables(bb) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && bb.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && bb.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && bb.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && bb.push(this._tintTexture)
        }
        dispose(bb) {
          bb && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(bb, Lb, Qb) {
          return bb.CLEARCOAT_BUMP && Lb.addFallback(Qb++, "CLEARCOAT_BUMP"), bb.CLEARCOAT_TINT && Lb.addFallback(Qb++, "CLEARCOAT_TINT"), bb.CLEARCOAT && Lb.addFallback(Qb++, "CLEARCOAT"), Qb
        }
        getSamplers(bb) {
          bb.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, Vb = new WeakMap, Hb = new WeakMap, Sb = new WeakMap, rb = new WeakMap, fb = new WeakMap, mb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pb[Symbol.metadata] ?? null) : void 0;
        Ab = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Fb = [(0, Jb.E)()], wb = [(0, Jb.E)()], Xb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Gb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Tb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], kb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], ib = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], ab = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], lb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Nb = [(0, Jb.k)()], sb = [(0, Jb.E)()], xb = [(0, Jb.E)()], zb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], (0, gb.i)(bb, null, Ab, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isEnabled" in bb,
            get: bb => bb.isEnabled,
            set: (bb, Lb) => {
              bb.isEnabled = Lb
            }
          },
          metadata: Lb
        }, eb, Kb), (0, gb.i)(bb, null, Xb, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: bb => "indexOfRefraction" in bb,
            get: bb => bb.indexOfRefraction,
            set: (bb, Lb) => {
              bb.indexOfRefraction = Lb
            }
          },
          metadata: Lb
        }, Ib, Eb), (0, gb.i)(bb, null, Gb, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: bb => "texture" in bb,
            get: bb => bb.texture,
            set: (bb, Lb) => {
              bb.texture = Lb
            }
          },
          metadata: Lb
        }, Ob, Bb), (0, gb.i)(bb, null, Tb, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "useRoughnessFromMainTexture" in bb,
            get: bb => bb.useRoughnessFromMainTexture,
            set: (bb, Lb) => {
              bb.useRoughnessFromMainTexture = Lb
            }
          },
          metadata: Lb
        }, hb, tb), (0, gb.i)(bb, null, kb, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: bb => "textureRoughness" in bb,
            get: bb => bb.textureRoughness,
            set: (bb, Lb) => {
              bb.textureRoughness = Lb
            }
          },
          metadata: Lb
        }, Cb, ub), (0, gb.i)(bb, null, ib, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: bb => "remapF0OnInterfaceChange" in bb,
            get: bb => bb.remapF0OnInterfaceChange,
            set: (bb, Lb) => {
              bb.remapF0OnInterfaceChange = Lb
            }
          },
          metadata: Lb
        }, cb, yb), (0, gb.i)(bb, null, ab, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "bumpTexture" in bb,
            get: bb => bb.bumpTexture,
            set: (bb, Lb) => {
              bb.bumpTexture = Lb
            }
          },
          metadata: Lb
        }, Db, Ub), (0, gb.i)(bb, null, lb, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isTintEnabled" in bb,
            get: bb => bb.isTintEnabled,
            set: (bb, Lb) => {
              bb.isTintEnabled = Lb
            }
          },
          metadata: Lb
        }, Zb, vb), (0, gb.i)(bb, null, zb, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "tintTexture" in bb,
            get: bb => bb.tintTexture,
            set: (bb, Lb) => {
              bb.tintTexture = Lb
            }
          },
          metadata: Lb
        }, SL, rL), (0, gb.i)(null, null, Fb, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "intensity" in bb,
            get: bb => bb.intensity,
            set: (bb, Lb) => {
              bb.intensity = Lb
            }
          },
          metadata: Lb
        }, pb, Mb), (0, gb.i)(null, null, wb, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: bb => "roughness" in bb,
            get: bb => bb.roughness,
            set: (bb, Lb) => {
              bb.roughness = Lb
            }
          },
          metadata: Lb
        }, ob, jb), (0, gb.i)(null, null, Nb, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "tintColor" in bb,
            get: bb => bb.tintColor,
            set: (bb, Lb) => {
              bb.tintColor = Lb
            }
          },
          metadata: Lb
        }, bL, LL), (0, gb.i)(null, null, sb, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: bb => "tintColorAtDistance" in bb,
            get: bb => bb.tintColorAtDistance,
            set: (bb, Lb) => {
              bb.tintColorAtDistance = Lb
            }
          },
          metadata: Lb
        }, QL, YL), (0, gb.i)(null, null, xb, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: bb => "tintThickness" in bb,
            get: bb => bb.tintThickness,
            set: (bb, Lb) => {
              bb.tintThickness = Lb
            }
          },
          metadata: Lb
        }, VL, HL), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb._DefaultIndexOfRefraction = 1.5, bb
    })();
    class LL extends Cb.d {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let QL = (() => {
      var bb, Lb, Qb, Yb;
      let Vb, Hb, Sb, rb, fb, mb, Ab, Fb = qb.c,
        wb = [],
        Xb = [],
        Gb = [],
        Tb = [],
        kb = [],
        ib = [],
        ab = [],
        lb = [],
        Nb = [],
        sb = [],
        xb = [],
        zb = [],
        Pb = [],
        eb = [];
      return bb = class extends Fb {
        get isEnabled() {
          return (0, gb.e)(this, Lb, "f")
        }
        set isEnabled(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        get texture() {
          return (0, gb.e)(this, Qb, "f")
        }
        set texture(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get thicknessTexture() {
          return (0, gb.e)(this, Yb, "f")
        }
        set thicknessTexture(bb) {
          (0, gb.g)(this, Yb, bb, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Vb) {
          let Hb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Vb, "PBRIridescence", 110, new LL, Hb), this._isEnabled = !1, Lb.set(this, (0, gb.l)(this, wb, !1)), this.intensity = ((0, gb.l)(this, Xb), (0, gb.l)(this, Gb, 1)), this.minimumThickness = ((0, gb.l)(this, Tb), (0, gb.l)(this, kb, bb._DefaultMinimumThickness)), this.maximumThickness = ((0, gb.l)(this, ib), (0, gb.l)(this, ab, bb._DefaultMaximumThickness)), this.indexOfRefraction = ((0, gb.l)(this, lb), (0, gb.l)(this, Nb, bb._DefaultIndexOfRefraction)), this._texture = ((0, gb.l)(this, sb), null), Qb.set(this, (0, gb.l)(this, xb, null)), this._thicknessTexture = ((0, gb.l)(this, zb), null), Yb.set(this, (0, gb.l)(this, Pb, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, gb.l)(this, eb), this._internalMarkAllSubMeshesAsTexturesDirty = Vb._dirtyCallbacks[1]
        }
        isReadyForSubMesh(bb, Lb) {
          if (!this._isEnabled) return !0;
          if (bb._areTexturesDirty && Lb.texturesEnabled) {
            if (this._texture && nb.c.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && nb.c.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(bb, Lb) {
          this._isEnabled ? (bb.IRIDESCENCE = !0, bb._areTexturesDirty && Lb.texturesEnabled && (this._texture && nb.c.IridescenceTextureEnabled ? (0, Rb.db)(this._texture, bb, "IRIDESCENCE_TEXTURE") : bb.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && nb.c.IridescenceTextureEnabled ? (0, Rb.db)(this._thicknessTexture, bb, "IRIDESCENCE_THICKNESS_TEXTURE") : bb.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (bb.IRIDESCENCE = !1, bb.IRIDESCENCE_TEXTURE = !1, bb.IRIDESCENCE_THICKNESS_TEXTURE = !1, bb.IRIDESCENCE_TEXTUREDIRECTUV = 0, bb.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(bb, Lb) {
          if (!this._isEnabled) return;
          const Qb = this._material.isFrozen;
          bb.useUbo && Qb && bb.isSync || ((this._texture || this._thicknessTexture) && nb.c.IridescenceTextureEnabled && (bb.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, Rb.B)(this._texture, bb, "iridescence"), this._thicknessTexture && (0, Rb.B)(this._thicknessTexture, bb, "iridescenceThickness")), bb.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Lb.texturesEnabled && (this._texture && nb.c.IridescenceTextureEnabled && bb.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && nb.c.IridescenceTextureEnabled && bb.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(bb) {
          return this._texture === bb || this._thicknessTexture === bb
        }
        getActiveTextures(bb) {
          this._texture && bb.push(this._texture), this._thicknessTexture && bb.push(this._thicknessTexture)
        }
        getAnimatables(bb) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && bb.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && bb.push(this._thicknessTexture)
        }
        dispose(bb) {
          bb && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(bb, Lb, Qb) {
          return bb.IRIDESCENCE && Lb.addFallback(Qb++, "IRIDESCENCE"), Qb
        }
        getSamplers(bb) {
          bb.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fb[Symbol.metadata] ?? null) : void 0;
        Vb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Hb = [(0, Jb.E)()], Sb = [(0, Jb.E)()], rb = [(0, Jb.E)()], fb = [(0, Jb.E)()], mb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Ab = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], (0, gb.i)(bb, null, Vb, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isEnabled" in bb,
            get: bb => bb.isEnabled,
            set: (bb, Lb) => {
              bb.isEnabled = Lb
            }
          },
          metadata: Lb
        }, wb, Xb), (0, gb.i)(bb, null, mb, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: bb => "texture" in bb,
            get: bb => bb.texture,
            set: (bb, Lb) => {
              bb.texture = Lb
            }
          },
          metadata: Lb
        }, xb, zb), (0, gb.i)(bb, null, Ab, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "thicknessTexture" in bb,
            get: bb => bb.thicknessTexture,
            set: (bb, Lb) => {
              bb.thicknessTexture = Lb
            }
          },
          metadata: Lb
        }, Pb, eb), (0, gb.i)(null, null, Hb, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "intensity" in bb,
            get: bb => bb.intensity,
            set: (bb, Lb) => {
              bb.intensity = Lb
            }
          },
          metadata: Lb
        }, Gb, Tb), (0, gb.i)(null, null, Sb, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: bb => "minimumThickness" in bb,
            get: bb => bb.minimumThickness,
            set: (bb, Lb) => {
              bb.minimumThickness = Lb
            }
          },
          metadata: Lb
        }, kb, ib), (0, gb.i)(null, null, rb, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: bb => "maximumThickness" in bb,
            get: bb => bb.maximumThickness,
            set: (bb, Lb) => {
              bb.maximumThickness = Lb
            }
          },
          metadata: Lb
        }, ab, lb), (0, gb.i)(null, null, fb, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: bb => "indexOfRefraction" in bb,
            get: bb => bb.indexOfRefraction,
            set: (bb, Lb) => {
              bb.indexOfRefraction = Lb
            }
          },
          metadata: Lb
        }, Nb, sb), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb._DefaultMinimumThickness = 100, bb._DefaultMaximumThickness = 400, bb._DefaultIndexOfRefraction = 1.3, bb
    })();
    class YL extends Cb.d {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let VL = (() => {
      var bb, Lb, Qb, Yb;
      let Vb, Hb, Sb, rb, fb, mb = qb.c,
        Ab = [],
        Fb = [],
        wb = [],
        Xb = [],
        Gb = [],
        Tb = [],
        kb = [],
        ib = [],
        ab = [],
        lb = [];
      return bb = class extends mb {
        get isEnabled() {
          return (0, gb.e)(this, Lb, "f")
        }
        set isEnabled(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        set angle(bb) {
          this.direction.x = Math.cos(bb), this.direction.y = Math.sin(bb)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, gb.e)(this, Qb, "f")
        }
        set texture(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get legacy() {
          return (0, gb.e)(this, Yb, "f")
        }
        set legacy(bb) {
          (0, gb.g)(this, Yb, bb, "f")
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
        constructor(bb) {
          let Vb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bb, "PBRAnisotropic", 110, new YL, Vb), this._isEnabled = !1, Lb.set(this, (0, gb.l)(this, Ab, !1)), this.intensity = ((0, gb.l)(this, Fb), (0, gb.l)(this, wb, 1)), this.direction = ((0, gb.l)(this, Xb), (0, gb.l)(this, Gb, new hb.i(1, 0))), this._texture = ((0, gb.l)(this, Tb), null), Qb.set(this, (0, gb.l)(this, kb, null)), this._legacy = ((0, gb.l)(this, ib), !1), Yb.set(this, (0, gb.l)(this, ab, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, gb.l)(this, lb), this._internalMarkAllSubMeshesAsTexturesDirty = bb._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = bb._dirtyCallbacks[16]
        }
        isReadyForSubMesh(bb, Lb) {
          return !this._isEnabled || !(bb._areTexturesDirty && Lb.texturesEnabled && this._texture && nb.c.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(bb, Lb, Qb) {
          this._isEnabled ? (bb.ANISOTROPIC = this._isEnabled, this._isEnabled && !Qb.isVerticesDataPresent(tb.j.TangentKind) && (bb._needUVs = !0, bb.MAINUV1 = !0), bb._areTexturesDirty && Lb.texturesEnabled && (this._texture && nb.c.AnisotropicTextureEnabled ? (0, Rb.db)(this._texture, bb, "ANISOTROPIC_TEXTURE") : bb.ANISOTROPIC_TEXTURE = !1), bb._areMiscDirty && (bb.ANISOTROPIC_LEGACY = this._legacy)) : (bb.ANISOTROPIC = !1, bb.ANISOTROPIC_TEXTURE = !1, bb.ANISOTROPIC_TEXTUREDIRECTUV = 0, bb.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(bb, Lb) {
          if (!this._isEnabled) return;
          const Qb = this._material.isFrozen;
          bb.useUbo && Qb && bb.isSync || (this._texture && nb.c.AnisotropicTextureEnabled && (bb.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, Rb.B)(this._texture, bb, "anisotropy")), bb.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Lb.texturesEnabled && this._texture && nb.c.AnisotropicTextureEnabled && bb.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(bb) {
          return this._texture === bb
        }
        getActiveTextures(bb) {
          this._texture && bb.push(this._texture)
        }
        getAnimatables(bb) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && bb.push(this._texture)
        }
        dispose(bb) {
          bb && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(bb, Lb, Qb) {
          return bb.ANISOTROPIC && Lb.addFallback(Qb++, "ANISOTROPIC"), Qb
        }
        getSamplers(bb) {
          bb.push("anisotropySampler")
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
        parse(bb, Lb, Qb) {
          super.parse(bb, Lb, Qb), void 0 === bb.legacy && (this.legacy = !0)
        }
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(mb[Symbol.metadata] ?? null) : void 0;
        Vb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Hb = [(0, Jb.E)()], Sb = [(0, Jb.y)()], rb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], fb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], (0, gb.i)(bb, null, Vb, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isEnabled" in bb,
            get: bb => bb.isEnabled,
            set: (bb, Lb) => {
              bb.isEnabled = Lb
            }
          },
          metadata: Lb
        }, Ab, Fb), (0, gb.i)(bb, null, rb, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: bb => "texture" in bb,
            get: bb => bb.texture,
            set: (bb, Lb) => {
              bb.texture = Lb
            }
          },
          metadata: Lb
        }, kb, ib), (0, gb.i)(bb, null, fb, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: bb => "legacy" in bb,
            get: bb => bb.legacy,
            set: (bb, Lb) => {
              bb.legacy = Lb
            }
          },
          metadata: Lb
        }, ab, lb), (0, gb.i)(null, null, Hb, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "intensity" in bb,
            get: bb => bb.intensity,
            set: (bb, Lb) => {
              bb.intensity = Lb
            }
          },
          metadata: Lb
        }, wb, Xb), (0, gb.i)(null, null, Sb, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: bb => "direction" in bb,
            get: bb => bb.direction,
            set: (bb, Lb) => {
              bb.direction = Lb
            }
          },
          metadata: Lb
        }, Gb, Tb), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb
    })();
    class HL extends Cb.d {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let SL = (() => {
      var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb;
      let fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib = qb.c,
        ab = [],
        lb = [],
        Nb = [],
        sb = [],
        xb = [],
        zb = [],
        Pb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [];
      return bb = class extends ib {
        get isEnabled() {
          return (0, gb.e)(this, Lb, "f")
        }
        set isEnabled(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, gb.e)(this, Qb, "f")
        }
        set linkSheenWithAlbedo(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get texture() {
          return (0, gb.e)(this, Yb, "f")
        }
        set texture(bb) {
          (0, gb.g)(this, Yb, bb, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, gb.e)(this, Vb, "f")
        }
        set useRoughnessFromMainTexture(bb) {
          (0, gb.g)(this, Vb, bb, "f")
        }
        get roughness() {
          return (0, gb.e)(this, Hb, "f")
        }
        set roughness(bb) {
          (0, gb.g)(this, Hb, bb, "f")
        }
        get textureRoughness() {
          return (0, gb.e)(this, Sb, "f")
        }
        set textureRoughness(bb) {
          (0, gb.g)(this, Sb, bb, "f")
        }
        get albedoScaling() {
          return (0, gb.e)(this, rb, "f")
        }
        set albedoScaling(bb) {
          (0, gb.g)(this, rb, bb, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(bb) {
          let fb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bb, "Sheen", 120, new HL, fb), this._isEnabled = !1, Lb.set(this, (0, gb.l)(this, ab, !1)), this._linkSheenWithAlbedo = ((0, gb.l)(this, lb), !1), Qb.set(this, (0, gb.l)(this, Nb, !1)), this.intensity = ((0, gb.l)(this, sb), (0, gb.l)(this, xb, 1)), this.color = ((0, gb.l)(this, zb), (0, gb.l)(this, Pb, Wb.c.White())), this._texture = ((0, gb.l)(this, eb), null), Yb.set(this, (0, gb.l)(this, Kb, null)), this._useRoughnessFromMainTexture = ((0, gb.l)(this, pb), !0), Vb.set(this, (0, gb.l)(this, Mb, !0)), this._roughness = ((0, gb.l)(this, ob), null), Hb.set(this, (0, gb.l)(this, jb, null)), this._textureRoughness = ((0, gb.l)(this, Ib), null), Sb.set(this, (0, gb.l)(this, Eb, null)), this._albedoScaling = ((0, gb.l)(this, Ob), !1), rb.set(this, (0, gb.l)(this, Bb, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, gb.l)(this, hb), this._internalMarkAllSubMeshesAsTexturesDirty = bb._dirtyCallbacks[1]
        }
        isReadyForSubMesh(bb, Lb) {
          if (!this._isEnabled) return !0;
          if (bb._areTexturesDirty && Lb.texturesEnabled) {
            if (this._texture && nb.c.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && nb.c.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(bb, Lb) {
          this._isEnabled ? (bb.SHEEN = !0, bb.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, bb.SHEEN_ROUGHNESS = null !== this._roughness, bb.SHEEN_ALBEDOSCALING = this._albedoScaling, bb.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, bb._areTexturesDirty && Lb.texturesEnabled && (this._texture && nb.c.SheenTextureEnabled ? ((0, Rb.db)(this._texture, bb, "SHEEN_TEXTURE"), bb.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : bb.SHEEN_TEXTURE = !1, this._textureRoughness && nb.c.SheenTextureEnabled ? (0, Rb.db)(this._textureRoughness, bb, "SHEEN_TEXTURE_ROUGHNESS") : bb.SHEEN_TEXTURE_ROUGHNESS = !1)) : (bb.SHEEN = !1, bb.SHEEN_TEXTURE = !1, bb.SHEEN_TEXTURE_ROUGHNESS = !1, bb.SHEEN_LINKWITHALBEDO = !1, bb.SHEEN_ROUGHNESS = !1, bb.SHEEN_ALBEDOSCALING = !1, bb.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, bb.SHEEN_GAMMATEXTURE = !1, bb.SHEEN_TEXTUREDIRECTUV = 0, bb.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(bb, Lb, Qb, Yb) {
          if (!this._isEnabled) return;
          const Vb = Yb.materialDefines,
            Hb = this._material.isFrozen;
          bb.useUbo && Hb && bb.isSync || ((this._texture || this._textureRoughness) && nb.c.SheenTextureEnabled && (bb.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Rb.B)(this._texture, bb, "sheen"), this._textureRoughness && !Vb.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Rb.B)(this._textureRoughness, bb, "sheenRoughness")), bb.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && bb.updateFloat("vSheenRoughness", this._roughness)), Lb.texturesEnabled && (this._texture && nb.c.SheenTextureEnabled && bb.setTexture("sheenSampler", this._texture), this._textureRoughness && !Vb.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && nb.c.SheenTextureEnabled && bb.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(bb) {
          return this._texture === bb || this._textureRoughness === bb
        }
        getActiveTextures(bb) {
          this._texture && bb.push(this._texture), this._textureRoughness && bb.push(this._textureRoughness)
        }
        getAnimatables(bb) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && bb.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && bb.push(this._textureRoughness)
        }
        dispose(bb) {
          bb && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(bb, Lb, Qb) {
          return bb.SHEEN && Lb.addFallback(Qb++, "SHEEN"), Qb
        }
        getSamplers(bb) {
          bb.push("sheenSampler", "sheenRoughnessSampler")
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
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, Vb = new WeakMap, Hb = new WeakMap, Sb = new WeakMap, rb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(ib[Symbol.metadata] ?? null) : void 0;
        fb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], mb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Ab = [(0, Jb.E)()], Fb = [(0, Jb.k)()], wb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Xb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Gb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Tb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], kb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], (0, gb.i)(bb, null, fb, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isEnabled" in bb,
            get: bb => bb.isEnabled,
            set: (bb, Lb) => {
              bb.isEnabled = Lb
            }
          },
          metadata: Lb
        }, ab, lb), (0, gb.i)(bb, null, mb, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: bb => "linkSheenWithAlbedo" in bb,
            get: bb => bb.linkSheenWithAlbedo,
            set: (bb, Lb) => {
              bb.linkSheenWithAlbedo = Lb
            }
          },
          metadata: Lb
        }, Nb, sb), (0, gb.i)(bb, null, wb, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: bb => "texture" in bb,
            get: bb => bb.texture,
            set: (bb, Lb) => {
              bb.texture = Lb
            }
          },
          metadata: Lb
        }, Kb, pb), (0, gb.i)(bb, null, Xb, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "useRoughnessFromMainTexture" in bb,
            get: bb => bb.useRoughnessFromMainTexture,
            set: (bb, Lb) => {
              bb.useRoughnessFromMainTexture = Lb
            }
          },
          metadata: Lb
        }, Mb, ob), (0, gb.i)(bb, null, Gb, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: bb => "roughness" in bb,
            get: bb => bb.roughness,
            set: (bb, Lb) => {
              bb.roughness = Lb
            }
          },
          metadata: Lb
        }, jb, Ib), (0, gb.i)(bb, null, Tb, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: bb => "textureRoughness" in bb,
            get: bb => bb.textureRoughness,
            set: (bb, Lb) => {
              bb.textureRoughness = Lb
            }
          },
          metadata: Lb
        }, Eb, Ob), (0, gb.i)(bb, null, kb, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: bb => "albedoScaling" in bb,
            get: bb => bb.albedoScaling,
            set: (bb, Lb) => {
              bb.albedoScaling = Lb
            }
          },
          metadata: Lb
        }, Bb, hb), (0, gb.i)(null, null, Ab, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "intensity" in bb,
            get: bb => bb.intensity,
            set: (bb, Lb) => {
              bb.intensity = Lb
            }
          },
          metadata: Lb
        }, xb, zb), (0, gb.i)(null, null, Fb, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: bb => "color" in bb,
            get: bb => bb.color,
            set: (bb, Lb) => {
              bb.color = Lb
            }
          },
          metadata: Lb
        }, Pb, eb), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb
    })();
    class rL extends Cb.d {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let fL = (() => {
      var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb;
      let ib, ab, lb, Nb, sb, xb, zb, Pb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, tb, Cb, ub, cb, yb, Db, Ub, Zb, vb, db, bL, LL, QL = qb.c,
        YL = [],
        VL = [],
        HL = [],
        SL = [],
        fL = [],
        mL = [],
        AL = [],
        FL = [],
        wL = [],
        XL = [],
        GL = [],
        TL = [],
        kL = [],
        iL = [],
        aL = [],
        lL = [],
        NL = [],
        sL = [],
        xL = [],
        zL = [],
        PL = [],
        gL = [],
        JL = [],
        eL = [],
        KL = [],
        pL = [],
        ML = [],
        oL = [],
        jL = [],
        IL = [],
        EL = [],
        OL = [],
        BL = [],
        hL = [],
        tL = [],
        CL = [],
        qL = [],
        uL = [],
        cL = [],
        yL = [],
        WL = [],
        DL = [],
        UL = [],
        ZL = [],
        nL = [],
        vL = [],
        RL = [],
        dL = [],
        bQ = [],
        LQ = [],
        QQ = [],
        YQ = [],
        VQ = [],
        HQ = [],
        SQ = [],
        rQ = [],
        fQ = [],
        mQ = [],
        AQ = [],
        FQ = [];
      return bb = class extends QL {
        get isRefractionEnabled() {
          return (0, gb.e)(this, Lb, "f")
        }
        set isRefractionEnabled(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        get isTranslucencyEnabled() {
          return (0, gb.e)(this, Qb, "f")
        }
        set isTranslucencyEnabled(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get isDispersionEnabled() {
          return (0, gb.e)(this, Yb, "f")
        }
        set isDispersionEnabled(bb) {
          (0, gb.g)(this, Yb, bb, "f")
        }
        get isScatteringEnabled() {
          return (0, gb.e)(this, Vb, "f")
        }
        set isScatteringEnabled(bb) {
          (0, gb.g)(this, Vb, bb, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(bb) {
          this._scene.enableSubSurfaceForPrePass() && bb && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(bb))
        }
        get useAlbedoToTintRefraction() {
          return (0, gb.e)(this, Hb, "f")
        }
        set useAlbedoToTintRefraction(bb) {
          (0, gb.g)(this, Hb, bb, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, gb.e)(this, Sb, "f")
        }
        set useAlbedoToTintTranslucency(bb) {
          (0, gb.g)(this, Sb, bb, "f")
        }
        get thicknessTexture() {
          return (0, gb.e)(this, rb, "f")
        }
        set thicknessTexture(bb) {
          (0, gb.g)(this, rb, bb, "f")
        }
        get refractionTexture() {
          return (0, gb.e)(this, fb, "f")
        }
        set refractionTexture(bb) {
          (0, gb.g)(this, fb, bb, "f")
        }
        get indexOfRefraction() {
          return (0, gb.e)(this, mb, "f")
        }
        set indexOfRefraction(bb) {
          (0, gb.g)(this, mb, bb, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(bb) {
          const Lb = bb >= 1 ? bb : -1;
          this._volumeIndexOfRefraction !== Lb && (this._volumeIndexOfRefraction = Lb, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, gb.e)(this, Ab, "f")
        }
        set invertRefractionY(bb) {
          (0, gb.g)(this, Ab, bb, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, gb.e)(this, Fb, "f")
        }
        set linkRefractionWithTransparency(bb) {
          (0, gb.g)(this, Fb, bb, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, gb.e)(this, wb, "f")
        }
        set useMaskFromThicknessTexture(bb) {
          (0, gb.g)(this, wb, bb, "f")
        }
        get refractionIntensityTexture() {
          return (0, gb.e)(this, Xb, "f")
        }
        set refractionIntensityTexture(bb) {
          (0, gb.g)(this, Xb, bb, "f")
        }
        get translucencyIntensityTexture() {
          return (0, gb.e)(this, Gb, "f")
        }
        set translucencyIntensityTexture(bb) {
          (0, gb.g)(this, Gb, bb, "f")
        }
        get translucencyColorTexture() {
          return (0, gb.e)(this, Tb, "f")
        }
        set translucencyColorTexture(bb) {
          (0, gb.g)(this, Tb, bb, "f")
        }
        get useGltfStyleTextures() {
          return (0, gb.e)(this, kb, "f")
        }
        set useGltfStyleTextures(bb) {
          (0, gb.g)(this, kb, bb, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(bb) {
          this.legacyTranslucency = bb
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
        constructor(ib) {
          let ab = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ib, "PBRSubSurface", 130, new rL, ab), this._isRefractionEnabled = !1, Lb.set(this, (0, gb.l)(this, YL, !1)), this._isTranslucencyEnabled = ((0, gb.l)(this, VL), !1), Qb.set(this, (0, gb.l)(this, HL, !1)), this._isDispersionEnabled = ((0, gb.l)(this, SL), !1), Yb.set(this, (0, gb.l)(this, fL, !1)), this._isScatteringEnabled = ((0, gb.l)(this, mL), !1), Vb.set(this, (0, gb.l)(this, AL, !1)), this._scatteringDiffusionProfileIndex = ((0, gb.l)(this, FL), (0, gb.l)(this, wL, 0)), this.refractionIntensity = ((0, gb.l)(this, XL), (0, gb.l)(this, GL, 1)), this.translucencyIntensity = ((0, gb.l)(this, TL), (0, gb.l)(this, kL, 1)), this._useAlbedoToTintRefraction = ((0, gb.l)(this, iL), !1), Hb.set(this, (0, gb.l)(this, aL, !1)), this._useAlbedoToTintTranslucency = ((0, gb.l)(this, lL), !1), Sb.set(this, (0, gb.l)(this, NL, !1)), this._thicknessTexture = ((0, gb.l)(this, sL), null), rb.set(this, (0, gb.l)(this, xL, null)), this._refractionTexture = ((0, gb.l)(this, zL), null), fb.set(this, (0, gb.l)(this, PL, null)), this._indexOfRefraction = ((0, gb.l)(this, gL), 1.5), mb.set(this, (0, gb.l)(this, JL, 1.5)), this._volumeIndexOfRefraction = ((0, gb.l)(this, eL), (0, gb.l)(this, KL, -1)), this._invertRefractionY = ((0, gb.l)(this, pL), !1), Ab.set(this, (0, gb.l)(this, ML, !1)), this._linkRefractionWithTransparency = ((0, gb.l)(this, oL), !1), Fb.set(this, (0, gb.l)(this, jL, !1)), this.minimumThickness = ((0, gb.l)(this, IL), (0, gb.l)(this, EL, 0)), this.maximumThickness = ((0, gb.l)(this, OL), (0, gb.l)(this, BL, 1)), this.useThicknessAsDepth = ((0, gb.l)(this, hL), (0, gb.l)(this, tL, !1)), this.tintColor = ((0, gb.l)(this, CL), (0, gb.l)(this, qL, Wb.c.White())), this.tintColorAtDistance = ((0, gb.l)(this, uL), (0, gb.l)(this, cL, 1)), this.dispersion = ((0, gb.l)(this, yL), (0, gb.l)(this, WL, 0)), this.diffusionDistance = ((0, gb.l)(this, DL), (0, gb.l)(this, UL, Wb.c.White())), this._useMaskFromThicknessTexture = ((0, gb.l)(this, ZL), !1), wb.set(this, (0, gb.l)(this, nL, !1)), this._refractionIntensityTexture = ((0, gb.l)(this, vL), null), Xb.set(this, (0, gb.l)(this, RL, null)), this._translucencyIntensityTexture = ((0, gb.l)(this, dL), null), Gb.set(this, (0, gb.l)(this, bQ, null)), this.translucencyColor = ((0, gb.l)(this, LQ), (0, gb.l)(this, QQ, null)), this._translucencyColorTexture = ((0, gb.l)(this, YQ), null), Tb.set(this, (0, gb.l)(this, VQ, null)), this._useGltfStyleTextures = ((0, gb.l)(this, HQ), !0), kb.set(this, (0, gb.l)(this, SQ, !0)), this.applyAlbedoAfterSubSurface = ((0, gb.l)(this, rQ), (0, gb.l)(this, fQ, bb.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, gb.l)(this, mQ), (0, gb.l)(this, AQ, bb.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, gb.l)(this, FQ), this._scene = ib.N_(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = ib._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = ib._dirtyCallbacks[32]
        }
        isReadyForSubMesh(bb, Lb) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (bb._areTexturesDirty && Lb.texturesEnabled) {
            if (this._thicknessTexture && nb.c.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && nb.c.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && nb.c.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && nb.c.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const bb = this._getRefractionTexture(Lb);
            if (bb && nb.c.RefractionTextureEnabled && !bb.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(bb, Lb) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return bb.SUBSURFACE = !1, bb.SS_DISPERSION = !1, bb.SS_TRANSLUCENCY = !1, bb.SS_SCATTERING = !1, bb.SS_REFRACTION = !1, bb.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, bb.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, bb.SS_THICKNESSANDMASK_TEXTURE = !1, bb.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, bb.SS_HAS_THICKNESS = !1, bb.SS_REFRACTIONINTENSITY_TEXTURE = !1, bb.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, bb.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, bb.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, bb.SS_REFRACTIONMAP_3D = !1, bb.SS_REFRACTIONMAP_OPPOSITEZ = !1, bb.SS_LODINREFRACTIONALPHA = !1, bb.SS_GAMMAREFRACTION = !1, bb.SS_RGBDREFRACTION = !1, bb.SS_LINEARSPECULARREFRACTION = !1, bb.SS_LINKREFRACTIONTOTRANSPARENCY = !1, bb.SS_ALBEDOFORREFRACTIONTINT = !1, bb.SS_ALBEDOFORTRANSLUCENCYTINT = !1, bb.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, bb.SS_USE_THICKNESS_AS_DEPTH = !1, bb.SS_USE_GLTF_TEXTURES = !1, bb.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, bb.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, bb.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(bb.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (bb._areTexturesDirty) {
            if (bb.SUBSURFACE = !0, bb.SS_DISPERSION = this._isDispersionEnabled, bb.SS_TRANSLUCENCY = this._isTranslucencyEnabled, bb.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, bb.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, bb.SS_SCATTERING = this._isScatteringEnabled, bb.SS_THICKNESSANDMASK_TEXTURE = !1, bb.SS_REFRACTIONINTENSITY_TEXTURE = !1, bb.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, bb.SS_HAS_THICKNESS = !1, bb.SS_USE_GLTF_TEXTURES = !1, bb.SS_REFRACTION = !1, bb.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, bb.SS_REFRACTIONMAP_3D = !1, bb.SS_GAMMAREFRACTION = !1, bb.SS_RGBDREFRACTION = !1, bb.SS_LINEARSPECULARREFRACTION = !1, bb.SS_REFRACTIONMAP_OPPOSITEZ = !1, bb.SS_LODINREFRACTIONALPHA = !1, bb.SS_LINKREFRACTIONTOTRANSPARENCY = !1, bb.SS_ALBEDOFORREFRACTIONTINT = !1, bb.SS_ALBEDOFORTRANSLUCENCYTINT = !1, bb.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, bb.SS_USE_THICKNESS_AS_DEPTH = !1, bb.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, bb.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, bb._areTexturesDirty && Lb.texturesEnabled && (this._thicknessTexture && nb.c.ThicknessTextureEnabled && (0, Rb.db)(this._thicknessTexture, bb, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && nb.c.RefractionIntensityTextureEnabled && (0, Rb.db)(this._refractionIntensityTexture, bb, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && nb.c.TranslucencyIntensityTextureEnabled && (0, Rb.db)(this._translucencyIntensityTexture, bb, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && nb.c.TranslucencyColorTextureEnabled && ((0, Rb.db)(this._translucencyColorTexture, bb, "SS_TRANSLUCENCYCOLOR_TEXTURE"), bb.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), bb.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, bb.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, bb.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, bb.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Lb.texturesEnabled) {
              const Qb = this._getRefractionTexture(Lb);
              Qb && nb.c.RefractionTextureEnabled && (bb.SS_REFRACTION = !0, bb.SS_REFRACTIONMAP_3D = Qb.isCube, bb.SS_GAMMAREFRACTION = Qb.gammaSpace, bb.SS_RGBDREFRACTION = Qb.isRGBD, bb.SS_LINEARSPECULARREFRACTION = Qb.linearSpecularLOD, bb.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && Qb.isCube ? !Qb.invertZ : Qb.invertZ, bb.SS_LODINREFRACTIONALPHA = Qb.lodLevelInAlpha, bb.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, bb.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, bb.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = Qb.isCube && Qb.boundingBoxSize, bb.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (bb.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(bb, Lb, Qb, Yb) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) bb.updateFloat2("vThicknessParam", 0, 0);
            else {
              Yb.getRenderingMesh().getWorldMatrix().decompose(hb.h.jG[0]);
              const Lb = Math.max(Math.abs(hb.h.jG[0].x), Math.abs(hb.h.jG[0].y), Math.abs(hb.h.jG[0].z));
              bb.updateFloat2("vThicknessParam", this.minimumThickness * Lb, (this.maximumThickness - this.minimumThickness) * Lb)
            }
        }
        bindForSubMesh(bb, Lb, Qb, Yb) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const Vb = Yb.materialDefines,
            Hb = this._material.isFrozen,
            Sb = this._material.realTimeFiltering,
            rb = Vb.LODBASEDMICROSFURACE,
            fb = this._getRefractionTexture(Lb);
          if (!bb.useUbo || !Hb || !bb.isSync) {
            if (this._thicknessTexture && nb.c.ThicknessTextureEnabled && (bb.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, Rb.B)(this._thicknessTexture, bb, "thickness")), this._refractionIntensityTexture && nb.c.RefractionIntensityTextureEnabled && Vb.SS_REFRACTIONINTENSITY_TEXTURE && (bb.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, Rb.B)(this._refractionIntensityTexture, bb, "refractionIntensity")), this._translucencyColorTexture && nb.c.TranslucencyColorTextureEnabled && Vb.SS_TRANSLUCENCYCOLOR_TEXTURE && (bb.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, Rb.B)(this._translucencyColorTexture, bb, "translucencyColor")), this._translucencyIntensityTexture && nb.c.TranslucencyIntensityTextureEnabled && Vb.SS_TRANSLUCENCYINTENSITY_TEXTURE && (bb.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, Rb.B)(this._translucencyIntensityTexture, bb, "translucencyIntensity")), fb && nb.c.RefractionTextureEnabled) {
              bb.OYb("refractionMatrix", fb.getRefractionTextureMatrix());
              let Lb = 1;
              fb.isCube || fb.depth && (Lb = fb.depth);
              const Qb = fb.getSize().width,
                Yb = this.volumeIndexOfRefraction;
              if (bb.updateFloat4("vRefractionInfos", fb.level, 1 / Yb, Lb, this._invertRefractionY ? -1 : 1), bb.updateFloat4("vRefractionMicrosurfaceInfos", Qb, fb.lodGenerationScale, fb.lodGenerationOffset, 1 / this.indexOfRefraction), Sb && bb.updateFloat2("vRefractionFilteringInfo", Qb, Math.log2(Qb)), fb.boundingBoxSize) {
                const Lb = fb;
                bb.updateVector3("vRefractionPosition", Lb.boundingBoxPosition), bb.updateVector3("vRefractionSize", Lb.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && bb.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), bb.updateColor3("vDiffusionDistance", this.diffusionDistance), bb.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), bb.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), bb.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), bb.updateFloat("dispersion", this.dispersion)
          }
          Lb.texturesEnabled && (this._thicknessTexture && nb.c.ThicknessTextureEnabled && bb.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && nb.c.RefractionIntensityTextureEnabled && Vb.SS_REFRACTIONINTENSITY_TEXTURE && bb.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && nb.c.TranslucencyIntensityTextureEnabled && Vb.SS_TRANSLUCENCYINTENSITY_TEXTURE && bb.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && nb.c.TranslucencyColorTextureEnabled && Vb.SS_TRANSLUCENCYCOLOR_TEXTURE && bb.setTexture("translucencyColorSampler", this._translucencyColorTexture), fb && nb.c.RefractionTextureEnabled && (rb ? bb.setTexture("refractionSampler", fb) : (bb.setTexture("refractionSampler", fb._lodTextureMid || fb), bb.setTexture("refractionSamplerLow", fb._lodTextureLow || fb), bb.setTexture("refractionSamplerHigh", fb._lodTextureHigh || fb))))
        }
        _getRefractionTexture(bb) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? bb.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(bb) {
          nb.c.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && bb.push(this._refractionTexture)
        }
        hasTexture(bb) {
          return this._thicknessTexture === bb || (this._refractionTexture === bb || (this._refractionIntensityTexture === bb || (this._translucencyIntensityTexture === bb || this._translucencyColorTexture === bb)))
        }
        hasRenderTargetTextures() {
          return !!(nb.c.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(bb) {
          this._thicknessTexture && bb.push(this._thicknessTexture), this._refractionTexture && bb.push(this._refractionTexture), this._refractionIntensityTexture && bb.push(this._refractionIntensityTexture), this._translucencyColorTexture && bb.push(this._translucencyColorTexture), this._translucencyIntensityTexture && bb.push(this._translucencyIntensityTexture)
        }
        getAnimatables(bb) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && bb.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && bb.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && bb.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && bb.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && bb.push(this._translucencyIntensityTexture)
        }
        dispose(bb) {
          bb && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(bb, Lb, Qb) {
          return bb.SS_SCATTERING && Lb.addFallback(Qb++, "SS_SCATTERING"), bb.SS_TRANSLUCENCY && Lb.addFallback(Qb++, "SS_TRANSLUCENCY"), Qb
        }
        getSamplers(bb) {
          bb.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, Vb = new WeakMap, Hb = new WeakMap, Sb = new WeakMap, rb = new WeakMap, fb = new WeakMap, mb = new WeakMap, Ab = new WeakMap, Fb = new WeakMap, wb = new WeakMap, Xb = new WeakMap, Gb = new WeakMap, Tb = new WeakMap, kb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(QL[Symbol.metadata] ?? null) : void 0;
        ib = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], ab = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], lb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Nb = [(0, Jb.E)(), (0, Jb.d)("_markScenePrePassDirty")], sb = [(0, Jb.E)()], xb = [(0, Jb.E)()], zb = [(0, Jb.E)()], Pb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], eb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Kb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], pb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Mb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], ob = [(0, Jb.E)()], jb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Ib = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Eb = [(0, Jb.E)()], Ob = [(0, Jb.E)()], Bb = [(0, Jb.E)()], tb = [(0, Jb.k)()], Cb = [(0, Jb.E)()], ub = [(0, Jb.E)()], cb = [(0, Jb.k)()], yb = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Db = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Ub = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], Zb = [(0, Jb.k)()], vb = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], db = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], bL = [(0, Jb.E)()], LL = [(0, Jb.E)()], (0, gb.i)(bb, null, ib, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isRefractionEnabled" in bb,
            get: bb => bb.isRefractionEnabled,
            set: (bb, Lb) => {
              bb.isRefractionEnabled = Lb
            }
          },
          metadata: Lb
        }, YL, VL), (0, gb.i)(bb, null, ab, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isTranslucencyEnabled" in bb,
            get: bb => bb.isTranslucencyEnabled,
            set: (bb, Lb) => {
              bb.isTranslucencyEnabled = Lb
            }
          },
          metadata: Lb
        }, HL, SL), (0, gb.i)(bb, null, lb, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isDispersionEnabled" in bb,
            get: bb => bb.isDispersionEnabled,
            set: (bb, Lb) => {
              bb.isDispersionEnabled = Lb
            }
          },
          metadata: Lb
        }, fL, mL), (0, gb.i)(bb, null, Nb, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isScatteringEnabled" in bb,
            get: bb => bb.isScatteringEnabled,
            set: (bb, Lb) => {
              bb.isScatteringEnabled = Lb
            }
          },
          metadata: Lb
        }, AL, FL), (0, gb.i)(bb, null, Pb, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAlbedoToTintRefraction" in bb,
            get: bb => bb.useAlbedoToTintRefraction,
            set: (bb, Lb) => {
              bb.useAlbedoToTintRefraction = Lb
            }
          },
          metadata: Lb
        }, aL, lL), (0, gb.i)(bb, null, eb, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAlbedoToTintTranslucency" in bb,
            get: bb => bb.useAlbedoToTintTranslucency,
            set: (bb, Lb) => {
              bb.useAlbedoToTintTranslucency = Lb
            }
          },
          metadata: Lb
        }, NL, sL), (0, gb.i)(bb, null, Kb, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "thicknessTexture" in bb,
            get: bb => bb.thicknessTexture,
            set: (bb, Lb) => {
              bb.thicknessTexture = Lb
            }
          },
          metadata: Lb
        }, xL, zL), (0, gb.i)(bb, null, pb, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "refractionTexture" in bb,
            get: bb => bb.refractionTexture,
            set: (bb, Lb) => {
              bb.refractionTexture = Lb
            }
          },
          metadata: Lb
        }, PL, gL), (0, gb.i)(bb, null, Mb, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: bb => "indexOfRefraction" in bb,
            get: bb => bb.indexOfRefraction,
            set: (bb, Lb) => {
              bb.indexOfRefraction = Lb
            }
          },
          metadata: Lb
        }, JL, eL), (0, gb.i)(bb, null, jb, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: bb => "invertRefractionY" in bb,
            get: bb => bb.invertRefractionY,
            set: (bb, Lb) => {
              bb.invertRefractionY = Lb
            }
          },
          metadata: Lb
        }, ML, oL), (0, gb.i)(bb, null, Ib, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: bb => "linkRefractionWithTransparency" in bb,
            get: bb => bb.linkRefractionWithTransparency,
            set: (bb, Lb) => {
              bb.linkRefractionWithTransparency = Lb
            }
          },
          metadata: Lb
        }, jL, IL), (0, gb.i)(bb, null, yb, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "useMaskFromThicknessTexture" in bb,
            get: bb => bb.useMaskFromThicknessTexture,
            set: (bb, Lb) => {
              bb.useMaskFromThicknessTexture = Lb
            }
          },
          metadata: Lb
        }, nL, vL), (0, gb.i)(bb, null, Db, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "refractionIntensityTexture" in bb,
            get: bb => bb.refractionIntensityTexture,
            set: (bb, Lb) => {
              bb.refractionIntensityTexture = Lb
            }
          },
          metadata: Lb
        }, RL, dL), (0, gb.i)(bb, null, Ub, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "translucencyIntensityTexture" in bb,
            get: bb => bb.translucencyIntensityTexture,
            set: (bb, Lb) => {
              bb.translucencyIntensityTexture = Lb
            }
          },
          metadata: Lb
        }, bQ, LQ), (0, gb.i)(bb, null, vb, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "translucencyColorTexture" in bb,
            get: bb => bb.translucencyColorTexture,
            set: (bb, Lb) => {
              bb.translucencyColorTexture = Lb
            }
          },
          metadata: Lb
        }, VQ, HQ), (0, gb.i)(bb, null, db, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: bb => "useGltfStyleTextures" in bb,
            get: bb => bb.useGltfStyleTextures,
            set: (bb, Lb) => {
              bb.useGltfStyleTextures = Lb
            }
          },
          metadata: Lb
        }, SQ, rQ), (0, gb.i)(null, null, sb, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: bb => "_scatteringDiffusionProfileIndex" in bb,
            get: bb => bb._scatteringDiffusionProfileIndex,
            set: (bb, Lb) => {
              bb._scatteringDiffusionProfileIndex = Lb
            }
          },
          metadata: Lb
        }, wL, XL), (0, gb.i)(null, null, xb, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "refractionIntensity" in bb,
            get: bb => bb.refractionIntensity,
            set: (bb, Lb) => {
              bb.refractionIntensity = Lb
            }
          },
          metadata: Lb
        }, GL, TL), (0, gb.i)(null, null, zb, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "translucencyIntensity" in bb,
            get: bb => bb.translucencyIntensity,
            set: (bb, Lb) => {
              bb.translucencyIntensity = Lb
            }
          },
          metadata: Lb
        }, kL, iL), (0, gb.i)(null, null, ob, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: bb => "_volumeIndexOfRefraction" in bb,
            get: bb => bb._volumeIndexOfRefraction,
            set: (bb, Lb) => {
              bb._volumeIndexOfRefraction = Lb
            }
          },
          metadata: Lb
        }, KL, pL), (0, gb.i)(null, null, Eb, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: bb => "minimumThickness" in bb,
            get: bb => bb.minimumThickness,
            set: (bb, Lb) => {
              bb.minimumThickness = Lb
            }
          },
          metadata: Lb
        }, EL, OL), (0, gb.i)(null, null, Ob, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: bb => "maximumThickness" in bb,
            get: bb => bb.maximumThickness,
            set: (bb, Lb) => {
              bb.maximumThickness = Lb
            }
          },
          metadata: Lb
        }, BL, hL), (0, gb.i)(null, null, Bb, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: bb => "useThicknessAsDepth" in bb,
            get: bb => bb.useThicknessAsDepth,
            set: (bb, Lb) => {
              bb.useThicknessAsDepth = Lb
            }
          },
          metadata: Lb
        }, tL, CL), (0, gb.i)(null, null, tb, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "tintColor" in bb,
            get: bb => bb.tintColor,
            set: (bb, Lb) => {
              bb.tintColor = Lb
            }
          },
          metadata: Lb
        }, qL, uL), (0, gb.i)(null, null, Cb, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: bb => "tintColorAtDistance" in bb,
            get: bb => bb.tintColorAtDistance,
            set: (bb, Lb) => {
              bb.tintColorAtDistance = Lb
            }
          },
          metadata: Lb
        }, cL, yL), (0, gb.i)(null, null, ub, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: bb => "dispersion" in bb,
            get: bb => bb.dispersion,
            set: (bb, Lb) => {
              bb.dispersion = Lb
            }
          },
          metadata: Lb
        }, WL, DL), (0, gb.i)(null, null, cb, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: bb => "diffusionDistance" in bb,
            get: bb => bb.diffusionDistance,
            set: (bb, Lb) => {
              bb.diffusionDistance = Lb
            }
          },
          metadata: Lb
        }, UL, ZL), (0, gb.i)(null, null, Zb, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "translucencyColor" in bb,
            get: bb => bb.translucencyColor,
            set: (bb, Lb) => {
              bb.translucencyColor = Lb
            }
          },
          metadata: Lb
        }, QQ, YQ), (0, gb.i)(null, null, bL, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: bb => "applyAlbedoAfterSubSurface" in bb,
            get: bb => bb.applyAlbedoAfterSubSurface,
            set: (bb, Lb) => {
              bb.applyAlbedoAfterSubSurface = Lb
            }
          },
          metadata: Lb
        }, fQ, mQ), (0, gb.i)(null, null, LL, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: bb => "legacyTranslucency" in bb,
            get: bb => bb.legacyTranslucency,
            set: (bb, Lb) => {
              bb.legacyTranslucency = Lb
            }
          },
          metadata: Lb
        }, AQ, FQ), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, bb.DEFAULT_LEGACY_TRANSLUCENCY = !1, bb
    })();
    var mL = Qb(44554),
      AL = Qb(44534),
      FL = Qb(44563),
      wL = Qb(44568),
      XL = Qb(44576),
      GL = Qb(44585),
      TL = Qb(44590),
      kL = Qb(44592),
      iL = Qb(44066);
    const aL = {
      effect: null,
      subMesh: null
    };
    class lL extends((0, TL.c)((0, GL.e)(Cb.d))) {}
    class NL extends((0, Db.g)(lL)) {
      constructor(bb) {
        super(bb), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class sL extends((0, kL.c)(Zb.d)) {}
    let xL = (() => {
      var bb, Lb;
      let Yb, Vb = sL,
        Sb = [],
        rb = [];
      return bb = class extends Vb {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(bb) {
          this._realTimeFiltering = bb, this.qHb(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(bb) {
          this._realTimeFilteringQuality = bb, this.qHb(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, gb.e)(this, Lb, "f")
        }
        set debugMode(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        constructor(Qb, Yb) {
          super(Qb, Yb, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || bb.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new hb.m(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = bb.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Wb.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Wb.c(0, 0, 0), this._albedoColor = new Wb.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Wb.c(1, 1, 1), this._reflectionColor = new Wb.c(1, 1, 1), this._emissiveColor = new Wb.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = bb.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Kb.f(16), this._globalAmbientColor = new Wb.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Lb.set(this, (0, gb.l)(this, Sb, 0)), this.debugLimit = ((0, gb.l)(this, rb), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new cb(this), this.clearCoat = new bL(this), this.iridescence = new QL(this), this.anisotropy = new VL(this), this.sheen = new SL(this), this.subSurface = new fL(this), this.detailMap = new mL.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), nb.c.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Ib(this.N_()), this.prePassConfiguration = new yb.d
        }
        get hasRenderTargetTextures() {
          return !!(nb.c.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === bb.PBRMATERIAL_OPAQUE || this._transparencyMode === bb.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === bb.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== bb.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(bb, Lb, Qb) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const Yb = Lb._drawWrapper;
          if (Yb.effect && this.isFrozen && Yb._wasPreviouslyReady && Yb._wasPreviouslyUsingInstances === Qb) return !0;
          Lb.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Lb.materialDefines = new NL(this._eventInfo.defineNames));
          const Vb = Lb.materialDefines;
          if (this._isReadyForSubMesh(Lb)) return !0;
          const Hb = this.N_(),
            Sb = Hb.MG();
          if (Vb._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Hb.texturesEnabled)) {
            if (this._albedoTexture && nb.c.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && nb.c.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && nb.c.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && nb.c.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && nb.c.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const bb = this._getReflectionTexture();
            if (bb && nb.c.ReflectionTextureEnabled) {
              if (!bb.isReadyOrNotBlocking()) return !1;
              if (bb.irradianceTexture) {
                if (!bb.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!bb.sphericalPolynomial && bb.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && nb.c.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && nb.c.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (nb.c.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Sb.getCaps().standardDerivatives && this._bumpTexture && nb.c.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && nb.c.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Vb, this._eventInfo.subMesh = Lb, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (Vb._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (Vb.AREALIGHTUSED || Vb.CLUSTLIGHT_BATCH)
            for (let Fb = 0; Fb < bb.lightSources.length; Fb++)
              if (!bb.lightSources[Fb]._isReady()) return !1;
          if (Sb.getCaps().standardDerivatives || bb.isVerticesDataPresent(tb.j.NormalKind) || (bb.createNormals(!0), eb.d.Warn("PBRMaterial: Normals have been created for the mesh: " + bb.name)), !(0, Rb.c)(Hb, bb, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const rb = Lb.effect,
            fb = Vb._areLightsDisposed,
            mb = this._prepareEffect(bb, Lb.getRenderingMesh(), Vb, this.onCompiled, this.onError, Qb, null);
          let Ab = !1;
          if (mb)
            if (this._onEffectCreatedObservable && (aL.effect = mb, aL.subMesh = Lb, this._onEffectCreatedObservable.notifyObservers(aL)), this.allowShaderHotSwapping && rb && !mb.isReady()) {
              if (Vb.markAsUnprocessed(), Ab = this.isFrozen, fb) return Vb._areLightsDisposed = !0, !1
            } else Hb.resetCachedMaterial(), Lb.setEffect(mb, Vb, this._materialContext);
          return !(!Lb.effect || !Lb.effect.isReady()) && (Vb._renderId = Hb.getRenderId(), Yb._wasPreviouslyReady = !Ab, Yb._wasPreviouslyUsingInstances = !!Qb, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Lb, Qb, Yb) {
          let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Lb, Qb, Yb, Sb, rb), !Yb.isDirty) return null;
          Yb.markAsProcessed();
          const fb = this.N_().MG(),
            mb = new vb.b;
          let Ab = 0;
          Yb.USESPHERICALINVERTEX && mb.addFallback(Ab++, "USESPHERICALINVERTEX"), Yb.FOG && mb.addFallback(Ab, "FOG"), Yb.SPECULARAA && mb.addFallback(Ab, "SPECULARAA"), Yb.POINTSIZE && mb.addFallback(Ab, "POINTSIZE"), Yb.LOGARITHMICDEPTH && mb.addFallback(Ab, "LOGARITHMICDEPTH"), Yb.PARALLAX && mb.addFallback(Ab, "PARALLAX"), Yb.PARALLAX_RHS && mb.addFallback(Ab, "PARALLAX_RHS"), Yb.PARALLAXOCCLUSION && mb.addFallback(Ab++, "PARALLAXOCCLUSION"), Yb.ENVIRONMENTBRDF && mb.addFallback(Ab++, "ENVIRONMENTBRDF"), Yb.TANGENT && mb.addFallback(Ab++, "TANGENT"), Yb.BUMP && mb.addFallback(Ab++, "BUMP"), Ab = (0, Rb.D)(Yb, mb, this._maxSimultaneousLights, Ab), Yb.SPECULARTERM && mb.addFallback(Ab++, "SPECULARTERM"), Yb.USESPHERICALFROMREFLECTIONMAP && mb.addFallback(Ab++, "USESPHERICALFROMREFLECTIONMAP"), Yb.USEIRRADIANCEMAP && mb.addFallback(Ab++, "USEIRRADIANCEMAP"), Yb.LIGHTMAP && mb.addFallback(Ab++, "LIGHTMAP"), Yb.NORMAL && mb.addFallback(Ab++, "NORMAL"), Yb.AMBIENT && mb.addFallback(Ab++, "AMBIENT"), Yb.EMISSIVE && mb.addFallback(Ab++, "EMISSIVE"), Yb.VERTEXCOLOR && mb.addFallback(Ab++, "VERTEXCOLOR"), Yb.MORPHTARGETS && mb.addFallback(Ab++, "MORPHTARGETS"), Yb.MULTIVIEW && mb.addFallback(0, "MULTIVIEW");
          const Fb = [tb.j.PositionKind];
          Yb.NORMAL && Fb.push(tb.j.NormalKind), Yb.TANGENT && Fb.push(tb.j.TangentKind);
          for (let bb = 1; bb <= 6; ++bb) Yb["UV" + bb] && Fb.push(`uv${1===bb?"":bb}`);
          Yb.VERTEXCOLOR && Fb.push(tb.j.ColorKind), (0, Rb.K)(Fb, Lb, Yb, mb), (0, Rb.N)(Fb, Yb), (0, Rb.R)(Fb, Lb, Yb), (0, Rb.G)(Fb, Lb, Yb);
          let wb = "pbr";
          const Xb = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Gb = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, Rb.sb)(Xb, Gb, !0);
          const Tb = ["Material", "Scene", "Mesh"],
            kb = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: Yb.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = mb, this._eventInfo.fallbackRank = Ab, this._eventInfo.defines = Yb, this._eventInfo.uniforms = Xb, this._eventInfo.attributes = Fb, this._eventInfo.samplers = Gb, this._eventInfo.uniformBuffersNames = Tb, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Lb, this._eventInfo.indexParameters = kb, this._callbackPluginEventGeneric(128, this._eventInfo), XL.e.AddUniformsAndSamplers(Xb, Gb), yb.d.AddUniforms(Xb), yb.d.AddSamplers(Gb), (0, AL.b)(Xb), this._useVertexPulling) {
            const bb = Qb?.geometry;
            bb && (this._vertexPullingMetadata = (0, FL.i)(bb), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((bb, Lb) => {
              Xb.push(`vp_${Lb}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          Ub.c && (Ub.c.PrepareUniforms(Xb, Yb), Ub.c.PrepareSamplers(Gb, Yb)), (0, Rb.vb)({
            uniformsNames: Xb,
            uniformBuffersNames: Tb,
            samplers: Gb,
            defines: Yb,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const ib = {};
          this.customShaderNameResolve && (wb = this.customShaderNameResolve(wb, Xb, Tb, Gb, Yb, Fb, ib));
          const ab = Yb.toString(),
            lb = fb.createEffect(wb, {
              attributes: Fb,
              uniformsNames: Xb,
              uniformBuffersNames: Tb,
              samplers: Gb,
              defines: ab,
              fallbacks: mb,
              onCompiled: Vb,
              onError: Hb,
              indexParameters: kb,
              processFinalCode: ib.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: Yb.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: bb._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, fb);
          return this._eventInfo.customCode = void 0, lb
        }
        _prepareDefines(Lb, Qb, Yb) {
          let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Sb = Qb.hasThinInstances,
            rb = this.N_(),
            fb = rb.MG();
          (0, Rb.ab)(rb, Lb, Yb, !0, this._maxSimultaneousLights, this._disableLighting), Yb._needNormals = !0, (0, Rb.hb)(rb, Yb);
          const mb = this.needAlphaBlendingForMesh(Lb) && this.N_().useOrderIndependentTransparency;
          if ((0, Rb.ob)(rb, Yb, this.canRenderToMRT && !mb), (0, Rb.kb)(rb, Yb, mb), XL.e.PrepareDefines(fb.currentRenderPassId, Lb, Yb), Yb.METALLICWORKFLOW = this.isMetallicWorkflow(), Yb._areTexturesDirty) {
            Yb._needUVs = !1;
            for (let bb = 1; bb <= 6; ++bb) Yb["MAINUV" + bb] = !1;
            if (rb.texturesEnabled) {
              Yb.ALBEDODIRECTUV = 0, Yb.BASE_WEIGHTDIRECTUV = 0, Yb.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, Yb.AMBIENTDIRECTUV = 0, Yb.OPACITYDIRECTUV = 0, Yb.EMISSIVEDIRECTUV = 0, Yb.REFLECTIVITYDIRECTUV = 0, Yb.MICROSURFACEMAPDIRECTUV = 0, Yb.METALLIC_REFLECTANCEDIRECTUV = 0, Yb.REFLECTANCEDIRECTUV = 0, Yb.BUMPDIRECTUV = 0, Yb.LIGHTMAPDIRECTUV = 0, fb.getCaps().textureLOD && (Yb.LODBASEDMICROSFURACE = !0), this._albedoTexture && nb.c.DiffuseTextureEnabled ? ((0, Rb.db)(this._albedoTexture, Yb, "ALBEDO"), Yb.GAMMAALBEDO = this._albedoTexture.gammaSpace) : Yb.ALBEDO = !1, this._baseWeightTexture && nb.c.BaseWeightTextureEnabled ? (0, Rb.db)(this._baseWeightTexture, Yb, "BASE_WEIGHT") : Yb.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && nb.c.BaseDiffuseRoughnessTextureEnabled ? (0, Rb.db)(this._baseDiffuseRoughnessTexture, Yb, "BASE_DIFFUSE_ROUGHNESS") : Yb.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && nb.c.AmbientTextureEnabled ? ((0, Rb.db)(this._ambientTexture, Yb, "AMBIENT"), Yb.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : Yb.AMBIENT = !1, this._opacityTexture && nb.c.OpacityTextureEnabled ? ((0, Rb.db)(this._opacityTexture, Yb, "OPACITY"), Yb.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : Yb.OPACITY = !1;
              const bb = this._getReflectionTexture(),
                Lb = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || fb.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, Rb.$)(rb, bb, Yb, this.realTimeFiltering, this.realTimeFilteringQuality, !Lb), this._lightmapTexture && nb.c.LightmapTextureEnabled ? ((0, Rb.db)(this._lightmapTexture, Yb, "LIGHTMAP"), Yb.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Yb.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, Yb.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : Yb.LIGHTMAP = !1, this._emissiveTexture && nb.c.EmissiveTextureEnabled ? ((0, Rb.db)(this._emissiveTexture, Yb, "EMISSIVE"), Yb.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : Yb.EMISSIVE = !1, nb.c.SpecularTextureEnabled ? (this._metallicTexture ? ((0, Rb.db)(this._metallicTexture, Yb, "REFLECTIVITY"), Yb.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, Yb.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, Yb.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, Yb.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, Yb.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, Rb.db)(this._reflectivityTexture, Yb, "REFLECTIVITY"), Yb.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, Yb.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, Yb.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : Yb.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (Yb.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, Rb.db)(this._metallicReflectanceTexture, Yb, "METALLIC_REFLECTANCE"), Yb.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : Yb.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, Rb.db)(this._reflectanceTexture, Yb, "REFLECTANCE"), Yb.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : Yb.REFLECTANCE = !1) : (Yb.METALLIC_REFLECTANCE = !1, Yb.REFLECTANCE = !1), this._microSurfaceTexture ? (0, Rb.db)(this._microSurfaceTexture, Yb, "MICROSURFACEMAP") : Yb.MICROSURFACEMAP = !1) : (Yb.REFLECTIVITY = !1, Yb.MICROSURFACEMAP = !1), fb.getCaps().standardDerivatives && this._bumpTexture && nb.c.BumpTextureEnabled && !this._disableBumpMap ? ((0, Rb.db)(this._bumpTexture, Yb, "BUMP"), this._useParallax && this._albedoTexture && nb.c.DiffuseTextureEnabled ? (Yb.PARALLAX = !0, Yb.PARALLAX_RHS = rb.useRightHandedSystem, Yb.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Yb.PARALLAX = !1, Yb.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Yb.BUMP = !1, Yb.PARALLAX = !1, Yb.PARALLAX_RHS = !1, Yb.PARALLAXOCCLUSION = !1, Yb.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && nb.c.ReflectionTextureEnabled ? (Yb.ENVIRONMENTBRDF = !0, Yb.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Yb.ENVIRONMENTBRDF = !1, Yb.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? Yb.ALPHAFROMALBEDO = !0 : Yb.ALPHAFROMALBEDO = !1
            }
            Yb.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === bb.LIGHTFALLOFF_STANDARD ? (Yb.USEPHYSICALLIGHTFALLOFF = !1, Yb.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === bb.LIGHTFALLOFF_GLTF ? (Yb.USEPHYSICALLIGHTFALLOFF = !1, Yb.USEGLTFLIGHTFALLOFF = !0) : (Yb.USEPHYSICALLIGHTFALLOFF = !0, Yb.USEGLTFLIGHTFALLOFF = !1), Yb.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? Yb.TWOSIDEDLIGHTING = !0 : Yb.TWOSIDEDLIGHTING = !1, Yb.MIRRORED = !!rb._mirroredCameraPosition, Yb.SPECULARAA = fb.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(Yb._areTexturesDirty || Yb._areMiscDirty) && (Yb.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Yb.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Yb.ALPHABLEND = this.needAlphaBlendingForMesh(Lb), Yb.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, Yb.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), Yb._areTexturesDirty && (Yb.TEXTURE_REPETITION_MODE = fb.version > 1 || fb.isWebGPU ? this.textureRepetitionMode : 0), Yb._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Yb), Yb.FORCENORMALFORWARD = this._forceNormalForward, Yb.RADIANCEOCCLUSION = this._useRadianceOcclusion, Yb.HORIZONOCCLUSION = this._useHorizonOcclusion, Yb._areMiscDirty && ((0, Rb.fb)(Lb, rb, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lb), Yb, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Qb, this._isVertexOutputInvariant), Yb.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Lb.isVerticesDataPresent(tb.j.NormalKind), Yb.DEBUGMODE = this._debugMode), (0, Rb._)(rb, fb, this, Yb, !!Vb, Hb, Sb), this._eventInfo.defines = Yb, this._eventInfo.mesh = Lb, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Rb.W)(Lb, Yb, !0, !0, !0, this._transparencyMode !== bb.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(bb, Lb, Qb) {
          const Yb = {
            clipPlane: !1,
            useInstances: !1,
            ...Qb
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const Qb = new NL(this._eventInfo.defineNames),
              Vb = this._prepareEffect(bb, bb, Qb, void 0, void 0, Yb.useInstances, Yb.clipPlane);
            this._onEffectCreatedObservable && (aL.effect = Vb, aL.subMesh = null, this._onEffectCreatedObservable.notifyObservers(aL)), Vb.isReady() ? Lb && Lb(this) : Vb.onCompileObservable.add((() => {
              Lb && Lb(this)
            }))
          })()
        }
        buildUniformLayout() {
          const bb = this._uniformBuffer;
          bb.addUniform("vAlbedoInfos", 2), bb.addUniform("vBaseWeightInfos", 2), bb.addUniform("vBaseDiffuseRoughnessInfos", 2), bb.addUniform("vAmbientInfos", 4), bb.addUniform("vOpacityInfos", 2), bb.addUniform("vEmissiveInfos", 2), bb.addUniform("vLightmapInfos", 2), bb.addUniform("vReflectivityInfos", 3), bb.addUniform("vMicroSurfaceSamplerInfos", 2), bb.addUniform("vBumpInfos", 3), bb.addUniform("albedoMatrix", 16), bb.addUniform("baseWeightMatrix", 16), bb.addUniform("baseDiffuseRoughnessMatrix", 16), bb.addUniform("ambientMatrix", 16), bb.addUniform("opacityMatrix", 16), bb.addUniform("emissiveMatrix", 16), bb.addUniform("lightmapMatrix", 16), bb.addUniform("reflectivityMatrix", 16), bb.addUniform("microSurfaceSamplerMatrix", 16), bb.addUniform("bumpMatrix", 16), bb.addUniform("vTangentSpaceParams", 2), bb.addUniform("vAlbedoColor", 4), bb.addUniform("baseWeight", 1), bb.addUniform("baseDiffuseRoughness", 1), bb.addUniform("vLightingIntensity", 4), bb.addUniform("pointSize", 1), bb.addUniform("vReflectivityColor", 4), bb.addUniform("vEmissiveColor", 3), bb.addUniform("vAmbientColor", 3), bb.addUniform("vDebugMode", 2), bb.addUniform("vMetallicReflectanceFactors", 4), bb.addUniform("vMetallicReflectanceInfos", 2), bb.addUniform("metallicReflectanceMatrix", 16), bb.addUniform("vReflectanceInfos", 2), bb.addUniform("reflectanceMatrix", 16), bb.addUniform("cameraInfo", 4), bb.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Rb.qb)(bb, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(bb, Lb, Qb) {
          const Yb = this.N_(),
            Vb = Qb.materialDefines;
          if (!Vb) return;
          const Hb = Qb.effect;
          if (!Hb) return;
          this._activeEffect = Hb, Lb.getMeshUniformBuffer().bindToEffect(Hb, "Mesh"), Lb.transferToEffect(bb);
          const Sb = Yb.MG();
          this._uniformBuffer.bindToEffect(Hb, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Yb, Lb, bb, this.isFrozen), XL.e.Bind(Sb.currentRenderPassId, this._activeEffect, Lb, bb, this);
          const rb = Yb.activeCamera;
          rb ? this._uniformBuffer.updateFloat4("cameraInfo", rb.minZ, rb.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const fb = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", fb[0], fb[1], fb[2], fb[3]), this._eventInfo.subMesh = Qb, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Vb.OBJECTSPACE_NORMALMAP && (bb.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const mb = this._mustRebind(Yb, Hb, Qb, Lb.visibility),
            Ab = Sb._features.needToAlwaysBindUniformBuffers;
          (0, Rb.g)(Lb, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, FL.e)(this._activeEffect, this._vertexPullingMetadata);
          let Fb = null;
          const wb = this._uniformBuffer;
          if (mb) {
            if (this.bindViewProjection(Hb), Fb = this._getReflectionTexture(), !wb.useUbo || !this.isFrozen || !wb.isSync || Qb._drawWrapper._forceRebindOnNextCall) {
              if (Yb.texturesEnabled && (this._albedoTexture && nb.c.DiffuseTextureEnabled && (wb.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, Rb.B)(this._albedoTexture, wb, "albedo")), this._baseWeightTexture && nb.c.BaseWeightTextureEnabled && (wb.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, Rb.B)(this._baseWeightTexture, wb, "baseWeight")), this._baseDiffuseRoughnessTexture && nb.c.BaseDiffuseRoughnessTextureEnabled && (wb.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, Rb.B)(this._baseDiffuseRoughnessTexture, wb, "baseDiffuseRoughness")), this._ambientTexture && nb.c.AmbientTextureEnabled && (wb.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, Rb.B)(this._ambientTexture, wb, "ambient")), this._opacityTexture && nb.c.OpacityTextureEnabled && (wb.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Rb.B)(this._opacityTexture, wb, "opacity")), this._emissiveTexture && nb.c.EmissiveTextureEnabled && (wb.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Rb.B)(this._emissiveTexture, wb, "emissive")), this._lightmapTexture && nb.c.LightmapTextureEnabled && (wb.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Rb.B)(this._lightmapTexture, wb, "lightmap")), nb.c.SpecularTextureEnabled && (this._metallicTexture ? (wb.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, Rb.B)(this._metallicTexture, wb, "reflectivity")) : this._reflectivityTexture && (wb.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, Rb.B)(this._reflectivityTexture, wb, "reflectivity")), this._metallicReflectanceTexture && (wb.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, Rb.B)(this._metallicReflectanceTexture, wb, "metallicReflectance")), this._reflectanceTexture && Vb.REFLECTANCE && (wb.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, Rb.B)(this._reflectanceTexture, wb, "reflectance")), this._microSurfaceTexture && (wb.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, Rb.B)(this._microSurfaceTexture, wb, "microSurfaceSampler"))), this._bumpTexture && Sb.getCaps().standardDerivatives && nb.c.BumpTextureEnabled && !this._disableBumpMap && (wb.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, Rb.B)(this._bumpTexture, wb, "bump"), Yb._mirroredCameraPosition ? wb.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : wb.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Rb.n)(Yb, Vb, wb, this._reflectionColor, Fb, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && wb.updateFloat("pointSize", this.pointSize), Vb.METALLICWORKFLOW) {
                Wb.l.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Wb.l.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const bb = this.subSurface?._indexOfRefraction ?? 1.5,
                  Lb = 1;
                Wb.l.Color4[0].b = bb;
                const Qb = Math.pow((bb - Lb) / (bb + Lb), 2);
                Wb.l.Color4[0].a = Qb, wb.updateDirectColor4("vReflectivityColor", Wb.l.Color4[0]), wb.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else wb.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              wb.updateColor3("vEmissiveColor", nb.c.EmissiveTextureEnabled ? this._emissiveColor : Wb.c.BlackReadOnly), !Vb.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? wb.updateColor4("vAlbedoColor", this._albedoColor, 1) : wb.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), wb.updateFloat("baseWeight", this._baseWeight), wb.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * Yb.environmentIntensity, this._lightingInfos.w = this._specularIntensity, wb.updateVector4("vLightingIntensity", this._lightingInfos), Yb.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), wb.updateColor3("vAmbientColor", this._globalAmbientColor), wb.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            Yb.texturesEnabled && (this._albedoTexture && nb.c.DiffuseTextureEnabled && wb.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && nb.c.BaseWeightTextureEnabled && wb.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && nb.c.BaseDiffuseRoughnessTextureEnabled && wb.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && nb.c.AmbientTextureEnabled && wb.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && nb.c.OpacityTextureEnabled && wb.setTexture("opacitySampler", this._opacityTexture), (0, Rb.p)(Yb, Vb, wb, Fb, this.realTimeFiltering), Vb.ENVIRONMENTBRDF && wb.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && nb.c.EmissiveTextureEnabled && wb.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && nb.c.LightmapTextureEnabled && wb.setTexture("lightmapSampler", this._lightmapTexture), nb.c.SpecularTextureEnabled && (this._metallicTexture ? wb.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && wb.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && wb.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && Vb.REFLECTANCE && wb.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && wb.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Sb.getCaps().standardDerivatives && nb.c.BumpTextureEnabled && !this._disableBumpMap && wb.setTexture("bumpSampler", this._bumpTexture)), this.N_().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Lb) && this.N_().depthPeelingRenderer.bind(Hb), this._eventInfo.subMesh = Qb, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, AL.e)(this._activeEffect, this, Yb), this.bindEyePosition(Hb)
          } else Ab && (this._needToBindSceneUbo = !0);
          !mb && this.isFrozen && !Ab || !Yb.lightsEnabled || this._disableLighting || (0, Rb.q)(Yb, Lb, this._activeEffect, Vb, this._maxSimultaneousLights), !mb && this.isFrozen || ((Yb.fogEnabled && Lb.applyFog && Yb.fogMode !== Bb.g.FOGMODE_NONE || Fb || this.subSurface.refractionTexture || Lb.receiveShadows || Vb.PREPASS || Vb.CLUSTLIGHT_BATCH) && this.bindView(Hb), (0, Rb.k)(Yb, Lb, this._activeEffect, !0), Vb.NUM_MORPH_INFLUENCERS && (0, Rb.u)(Lb, this._activeEffect), Vb.BAKED_VERTEX_ANIMATION_TEXTURE && Lb.bakedVertexAnimationManager?.bind(Hb, Vb.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Rb.r)(Vb, this._activeEffect, Yb)), this._afterBind(Lb, this._activeEffect, Qb), wb.update()
        }
        getAnimatables() {
          const bb = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && bb.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && bb.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && bb.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && bb.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && bb.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && bb.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && bb.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? bb.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && bb.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && bb.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && bb.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && bb.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && bb.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && bb.push(this._microSurfaceTexture), bb
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.N_().environmentTexture
        }
        getActiveTextures() {
          const bb = super.getActiveTextures();
          return this._albedoTexture && bb.push(this._albedoTexture), this._baseWeightTexture && bb.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && bb.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && bb.push(this._ambientTexture), this._opacityTexture && bb.push(this._opacityTexture), this._reflectionTexture && bb.push(this._reflectionTexture), this._emissiveTexture && bb.push(this._emissiveTexture), this._reflectivityTexture && bb.push(this._reflectivityTexture), this._metallicTexture && bb.push(this._metallicTexture), this._metallicReflectanceTexture && bb.push(this._metallicReflectanceTexture), this._reflectanceTexture && bb.push(this._reflectanceTexture), this._microSurfaceTexture && bb.push(this._microSurfaceTexture), this._bumpTexture && bb.push(this._bumpTexture), this._lightmapTexture && bb.push(this._lightmapTexture), bb
        }
        hasTexture(bb) {
          return !!super.hasTexture(bb) || (this._albedoTexture === bb || (this._baseWeightTexture === bb || (this._baseDiffuseRoughnessTexture === bb || (this._ambientTexture === bb || (this._opacityTexture === bb || (this._reflectionTexture === bb || (this._emissiveTexture === bb || (this._reflectivityTexture === bb || (this._metallicTexture === bb || (this._metallicReflectanceTexture === bb || (this._reflectanceTexture === bb || (this._microSurfaceTexture === bb || (this._bumpTexture === bb || this._lightmapTexture === bb)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const bb = this.N_().enableSubSurfaceForPrePass();
          return bb && (bb.enabled = !0), !0
        }
        dispose(bb, Lb) {
          this._breakShaderLoadedCheck = !0, Lb && (this._environmentBRDFTexture && this.N_().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(bb, Lb)
        }
      }, Lb = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Vb[Symbol.metadata] ?? null) : void 0;
        Yb = [(0, Jb.d)("_markAllSubMeshesAsMiscDirty")], (0, gb.i)(bb, null, Yb, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "debugMode" in bb,
            get: bb => bb.debugMode,
            set: (bb, Lb) => {
              bb.debugMode = Lb
            }
          },
          metadata: Lb
        }, Sb, rb), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb.PBRMATERIAL_OPAQUE = Hb.c.MATERIAL_OPAQUE, bb.PBRMATERIAL_ALPHATEST = Hb.c.MATERIAL_ALPHATEST, bb.PBRMATERIAL_ALPHABLEND = Hb.c.MATERIAL_ALPHABLEND, bb.PBRMATERIAL_ALPHATESTANDBLEND = Hb.c.MATERIAL_ALPHATESTANDBLEND, bb.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, bb.LIGHTFALLOFF_PHYSICAL = 0, bb.LIGHTFALLOFF_GLTF = 1, bb.LIGHTFALLOFF_STANDARD = 2, bb.ForceGLSL = !1, bb._ShaderLoader = new wL.d((() => [Promise.all([Qb.e(677), Qb.e(688)]).then((() => Qb(68289))), Promise.all([Qb.e(682), Qb.e(678), Qb.e(740), Qb.e(691), Qb.e(739)]).then((() => Qb(68310)))]), (() => [Promise.all([Qb.e(696), Qb.e(698), Qb.e(705)]).then((() => Qb(68395))), Promise.all([Qb.e(696), Qb.e(699), Qb.e(743), Qb.e(709), Qb.e(742)]).then((() => Qb(68424)))])), bb
    })();
    Object.getOwnPropertyDescriptor(xL.prototype, "decalMap") || Object.defineProperty(xL.prototype, "decalMap", (0, iL.d)("PBRBaseMaterial", "decalMap")), (0, Qb(57452).e)();
    var zL = Qb(44202);
    var PL = Qb(44290),
      gL = Qb(57432),
      JL = Qb(44007),
      eL = Qb(44018),
      KL = Qb(44132);
    let pL = !1;
    const ML = new Wb.e,
      oL = new Wb.e;
    class jL extends gL.b {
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
      set wrapU(bb) {
        if (this._textures)
          for (let Lb = 0; Lb < this._textures.length; Lb++) this._textures[Lb].wrapU = bb
      }
      set wrapV(bb) {
        if (this._textures)
          for (let Lb = 0; Lb < this._textures.length; Lb++) this._textures[Lb].wrapV = bb
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = !(!Vb || !Vb.generateMipMaps) && Vb.generateMipMaps,
          rb = !(!Vb || !Vb.generateDepthTexture) && Vb.generateDepthTexture,
          fb = Vb && Vb.depthTextureFormat ? Vb.depthTextureFormat : 15,
          mb = !Vb || void 0 === Vb.doNotChangeAspectRatio || Vb.doNotChangeAspectRatio,
          Ab = !(!Vb || !Vb.drawOnlyOnFirstAttachmentByDefault) && Vb.drawOnlyOnFirstAttachmentByDefault;
        if (super(bb, Lb, Yb, Sb, mb, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), pL || (pL = !0, eL.ThinEngine.prototype.restoreSingleAttachment = function() {
            const bb = this._gl;
            this.bindAttachments([bb.BACK])
          }, eL.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const bb = this._gl;
            this.bindAttachments([bb.COLOR_ATTACHMENT0])
          }, eL.ThinEngine.prototype.buildTextureLayout = function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Qb = this._gl,
              Yb = [];
            if (Lb) Yb.push(Qb.BACK);
            else
              for (let Vb = 0; Vb < bb.length; Vb++) bb[Vb] ? Yb.push(Qb["COLOR_ATTACHMENT" + Vb]) : Yb.push(Qb.NONE);
            return Yb
          }, eL.ThinEngine.prototype.bindAttachments = function(bb) {
            const Lb = this._gl,
              Qb = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, Qb)
              for (let Yb = 0; Yb < bb.length; Yb++) bb[Yb] !== Lb.NONE && Qb[Yb] && (0, KL.l)(Qb[Yb].format) && (this._integerMRTAttachmentsMask |= 1 << Yb);
            Lb.drawBuffers(bb)
          }, eL.ThinEngine.prototype.clearAttachments = function(bb, Lb, Qb, Yb) {
            let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Sb = this._currentRenderTarget?.textures;
            let rb = !1;
            if (Qb && bb && Sb)
              for (let fb = 0; fb < Lb.length; fb++) {
                const bb = Sb[fb];
                if (Lb[fb] !== this._gl.NONE && bb && (0, KL.l)(bb.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  rb = !0;
                  break
                }
              }
            if (!rb || !bb || !Sb) return this.bindAttachments(Lb), void this.clear(bb, Qb, Yb, Vb, Hb);
            this.bindAttachments(Lb), this._applyColorWriteState();
            for (let fb = 0; fb < Lb.length; fb++) {
              const Qb = Sb[fb];
              if (Lb[fb] !== this._gl.NONE && Qb) {
                let Lb = bb;
                if ((0, KL.l)(Qb.format)) {
                  const Yb = (0, KL.m)(Qb.type);
                  Lb = Yb ? ML : oL;
                  const Vb = Yb ? 255 : 1;
                  Lb.r = Math.round(bb.r * Vb), Lb.g = Math.round(bb.g * Vb), Lb.b = Math.round(bb.b * Vb), Lb.a = Math.round(bb.a * Vb)
                }
                this._clearColorAttachment(fb, Lb, Qb.format, Qb.type)
              }
            }
            if (Yb || Vb) {
              const bb = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, Yb, Vb, Hb)
              } finally {
                this._integerMRTAttachmentsMask = bb
              }
            }
          }, eL.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qb = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, bb.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(bb), Lb || this.generateMipMapsMultiFramebuffer(bb), Qb && (bb._MSAAFramebuffer && this._bindUnboundFramebuffer(bb._framebuffer), Qb()), this._bindUnboundFramebuffer(null)
          }, eL.ThinEngine.prototype.createMultipleRenderTarget = function(bb, Lb) {
            let Qb, Yb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Vb = !1,
              Hb = !0,
              Sb = !1,
              rb = !1,
              fb = 1,
              mb = 1,
              Ab = [],
              Fb = [],
              wb = [],
              Xb = [],
              Gb = [],
              Tb = [],
              kb = [],
              ib = [],
              ab = [],
              lb = !1;
            const Nb = this._createHardwareRenderTargetWrapper(!0, !1, bb);
            void 0 !== Lb && (Vb = void 0 !== Lb.generateMipMaps && Lb.generateMipMaps, Hb = void 0 === Lb.generateDepthBuffer || Lb.generateDepthBuffer, Sb = void 0 !== Lb.generateStencilBuffer && Lb.generateStencilBuffer, rb = void 0 !== Lb.generateDepthTexture && Lb.generateDepthTexture, fb = Lb.AFb ?? 1, mb = Lb.samples ?? mb, Ab = Lb.types || Ab, Fb = Lb.samplingModes || Fb, wb = Lb.useSRGBBuffers || wb, Xb = Lb.formats || Xb, Gb = Lb.targetTypes || Gb, Tb = Lb.faceIndex || Tb, kb = Lb.layerIndex || kb, ib = Lb.layerCounts || ib, ab = Lb.labels || ab, lb = Lb.dontCreateTextures ?? !1, this.ST > 1 && (13 === Lb.depthTextureFormat || 17 === Lb.depthTextureFormat || 16 === Lb.depthTextureFormat || 14 === Lb.depthTextureFormat || 18 === Lb.depthTextureFormat) && (Qb = Lb.depthTextureFormat)), void 0 === Qb && (Qb = Sb ? 13 : 14);
            const sb = this._gl,
              xb = this._currentFramebuffer,
              zb = sb.createFramebuffer();
            this._bindUnboundFramebuffer(zb);
            const Pb = bb.width ?? bb,
              gb = bb.height ?? bb,
              Jb = [],
              Kb = [],
              pb = this.ST > 1 && (13 === Qb || 17 === Qb || 18 === Qb);
            Nb.label = Lb?.label ?? "MultiRenderTargetWrapper", Nb._framebuffer = zb, Nb._generateDepthBuffer = rb || Hb, Nb._generateStencilBuffer = rb ? pb : Sb, Nb._depthStencilBuffer = this._setupFramebufferDepthAttachments(Nb._generateStencilBuffer, Nb._generateDepthBuffer, Pb, gb, 1, Qb), Nb._attachments = Kb;
            for (let Mb = 0; Mb < fb; Mb++) {
              let bb = Fb[Mb] || 3,
                Lb = Ab[Mb] || 0,
                Qb = wb[Mb] || !1;
              const Yb = Xb[Mb] || 5,
                Hb = Gb[Mb] || 3553,
                Sb = ib[Mb] ?? 1;
              (1 !== Lb || this._caps.textureFloatLinearFiltering) && (2 !== Lb || this._caps.textureHalfFloatLinearFiltering) || (bb = 1);
              const rb = this._getSamplingParameters(bb, Vb);
              1 !== Lb || this._caps.textureFloat || (Lb = 0, eb.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), Qb = Qb && this._caps.supportSRGBBuffers && (this.ST > 1 || this.isWebGPU);
              const fb = this.ST > 1,
                mb = sb[fb ? "COLOR_ATTACHMENT" + Mb : "COLOR_ATTACHMENT" + Mb + "_WEBGL"];
              if (Kb.push(mb), -1 === Hb || lb) continue;
              const Tb = new JL.e(this, 6);
              Jb[Mb] = Tb, sb.activeTexture(sb["TEXTURE" + Mb]), sb.bindTexture(Hb, Tb._hardwareTexture.underlyingResource), sb.texParameteri(Hb, sb.TEXTURE_MAG_FILTER, rb.mag), sb.texParameteri(Hb, sb.TEXTURE_MIN_FILTER, rb.min), sb.texParameteri(Hb, sb.TEXTURE_WRAP_S, sb.CLAMP_TO_EDGE), sb.texParameteri(Hb, sb.TEXTURE_WRAP_T, sb.CLAMP_TO_EDGE);
              const kb = this._getRGBABufferInternalSizedFormat(Lb, Yb, Qb),
                xb = this._getInternalFormat(Yb),
                zb = this._getWebGLTextureType(Lb);
              if (!fb || 35866 !== Hb && 32879 !== Hb)
                if (34067 === Hb) {
                  for (let bb = 0; bb < 6; bb++) sb.texImage2D(sb.TEXTURE_CUBE_MAP_POSITIVE_X + bb, 0, kb, Pb, gb, 0, xb, zb, null);
                  Tb.isCube = !0
                } else sb.texImage2D(sb.TEXTURE_2D, 0, kb, Pb, gb, 0, xb, zb, null);
              else 35866 === Hb ? Tb.is2DArray = !0 : Tb.is3D = !0, Tb.baseDepth = Tb.depth = Sb, sb.texImage3D(Hb, 0, kb, Pb, gb, Sb, 0, xb, zb, null);
              Vb && sb.generateMipmap(Hb), this._bindTextureDirectly(Hb, null), Tb.baseWidth = Pb, Tb.baseHeight = gb, Tb.width = Pb, Tb.height = gb, Tb.isReady = !0, Tb.samples = 1, Tb.generateMipMaps = Vb, Tb.samplingMode = bb, Tb.type = Lb, Tb._useSRGBBuffer = Qb, Tb.format = Yb, Tb.label = ab[Mb] ?? Nb.label + "-Texture" + Mb, this._internalTexturesCache.push(Tb)
            }
            if (rb && this._caps.depthTextureExtension && !lb) {
              const bb = new JL.e(this, 14);
              let Lb = 5,
                Yb = sb.DEPTH_COMPONENT16,
                Hb = sb.DEPTH_COMPONENT,
                Sb = sb.UNSIGNED_SHORT,
                rb = sb.DEPTH_ATTACHMENT;
              this.ST < 2 ? Yb = sb.DEPTH_COMPONENT : 14 === Qb ? (Lb = 1, Sb = sb.FLOAT, Yb = sb.DEPTH_COMPONENT32F) : 18 === Qb ? (Lb = 0, Sb = sb.FLOAT_32_UNSIGNED_INT_24_8_REV, Yb = sb.DEPTH32F_STENCIL8, Hb = sb.DEPTH_STENCIL, rb = sb.DEPTH_STENCIL_ATTACHMENT) : 16 === Qb ? (Lb = 0, Sb = sb.UNSIGNED_INT, Yb = sb.DEPTH_COMPONENT24, rb = sb.DEPTH_ATTACHMENT) : 13 !== Qb && 17 !== Qb || (Lb = 12, Sb = sb.UNSIGNED_INT_24_8, Yb = sb.DEPTH24_STENCIL8, Hb = sb.DEPTH_STENCIL, rb = sb.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(sb.TEXTURE_2D, bb, !0), sb.texParameteri(sb.TEXTURE_2D, sb.TEXTURE_MAG_FILTER, sb.NEAREST), sb.texParameteri(sb.TEXTURE_2D, sb.TEXTURE_MIN_FILTER, sb.NEAREST), sb.texParameteri(sb.TEXTURE_2D, sb.TEXTURE_WRAP_S, sb.CLAMP_TO_EDGE), sb.texParameteri(sb.TEXTURE_2D, sb.TEXTURE_WRAP_T, sb.CLAMP_TO_EDGE), sb.texImage2D(sb.TEXTURE_2D, 0, Yb, Pb, gb, 0, Hb, Sb, null), sb.framebufferTexture2D(sb.FRAMEBUFFER, rb, sb.TEXTURE_2D, bb._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(sb.TEXTURE_2D, null), Nb._depthStencilTexture = bb, Nb._depthStencilTextureWithStencil = pb, bb.baseWidth = Pb, bb.baseHeight = gb, bb.width = Pb, bb.height = gb, bb.isReady = !0, bb.samples = 1, bb.generateMipMaps = Vb, bb.samplingMode = 1, bb.format = Qb, bb.type = Lb, bb.label = Nb.label + "-DepthStencil", Jb[fb] = bb, this._internalTexturesCache.push(bb)
            }
            if (Nb.setTextures(Jb), Yb && sb.drawBuffers(Kb), this._bindUnboundFramebuffer(xb), Nb.setLayerAndFaceIndices(kb, Tb), this.resetTextureCache(), lb) {
              if (mb > 1) {
                const bb = sb.createFramebuffer();
                if (!bb) throw new Error("Unable to create multi sampled framebuffer");
                Nb._samples = mb, Nb._MSAAFramebuffer = bb, fb > 0 && Yb && (this._bindUnboundFramebuffer(bb), sb.drawBuffers(Kb), this._bindUnboundFramebuffer(xb))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(Nb, mb, Yb);
            return Nb
          }, eL.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(bb, Lb) {
            let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.ST < 2 || !bb) return 1;
            if (bb.samples === Lb) return Lb;
            const Yb = this._gl;
            Lb = Math.min(Lb, this.getCaps().maxMSAASamples), bb._depthStencilBuffer && (Yb.deleteRenderbuffer(bb._depthStencilBuffer), bb._depthStencilBuffer = null), bb._MSAAFramebuffer && (Yb.deleteFramebuffer(bb._MSAAFramebuffer), bb._MSAAFramebuffer = null);
            const Vb = bb._attachments.length;
            for (let Sb = 0; Sb < Vb; Sb++) {
              const Lb = bb.textures[Sb]._hardwareTexture;
              Lb?.releaseMSAARenderBuffers()
            }
            if (Lb > 1 && "function" === typeof Yb.renderbufferStorageMultisample) {
              const Hb = Yb.createFramebuffer();
              if (!Hb) throw new Error("Unable to create multi sampled framebuffer");
              bb._MSAAFramebuffer = Hb, this._bindUnboundFramebuffer(Hb);
              const Sb = [];
              for (let Qb = 0; Qb < Vb; Qb++) {
                const Vb = bb.textures[Qb],
                  Hb = Vb._hardwareTexture,
                  rb = Yb[this.ST > 1 ? "COLOR_ATTACHMENT" + Qb : "COLOR_ATTACHMENT" + Qb + "_WEBGL"],
                  fb = this._createRenderBuffer(Vb.width, Vb.height, Lb, -1, this._getRGBABufferInternalSizedFormat(Vb.type, Vb.format, Vb._useSRGBBuffer), rb);
                if (!fb) throw new Error("Unable to create multi sampled framebuffer");
                Hb.addMSAARenderBuffer(fb), Vb.samples = Lb, Sb.push(rb)
              }
              Qb && Yb.drawBuffers(Sb)
            } else this._bindUnboundFramebuffer(bb._framebuffer);
            const Hb = bb._depthStencilTexture ? bb._depthStencilTexture.format : void 0;
            return bb._depthStencilBuffer = this._setupFramebufferDepthAttachments(bb._generateStencilBuffer, bb._generateDepthBuffer, bb.width, bb.height, Lb, Hb), this._bindUnboundFramebuffer(null), bb._samples = Lb, Lb
          }, eL.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(bb) {
            const Lb = bb,
              Qb = this._gl;
            if (Lb.isMulti)
              for (let Yb = 0; Yb < Lb._attachments.length; Yb++) {
                const bb = Lb.textures[Yb];
                !bb?.generateMipMaps || bb?.isCube || bb?.is3D || (this._bindTextureDirectly(Qb.TEXTURE_2D, bb, !0), Qb.generateMipmap(Qb.TEXTURE_2D), this._bindTextureDirectly(Qb.TEXTURE_2D, null))
              }
          }, eL.ThinEngine.prototype.resolveMultiFramebuffer = function(bb) {
            const Lb = bb,
              Qb = this._gl;
            if (!Lb._MSAAFramebuffer || !Lb.isMulti) return;
            let Yb = Lb.resolveMSAAColors ? Qb.COLOR_BUFFER_BIT : 0;
            Yb |= Lb._generateDepthBuffer && Lb.resolveMSAADepth ? Qb.DEPTH_BUFFER_BIT : 0, Yb |= Lb._generateStencilBuffer && Lb.resolveMSAAStencil ? Qb.STENCIL_BUFFER_BIT : 0;
            const Vb = Lb._attachments,
              Hb = Vb.length;
            Qb.bindFramebuffer(Qb.READ_FRAMEBUFFER, Lb._MSAAFramebuffer), Qb.bindFramebuffer(Qb.DRAW_FRAMEBUFFER, Lb._framebuffer);
            for (let Sb = 0; Sb < Hb; Sb++) {
              const bb = Lb.textures[Sb];
              for (let Lb = 0; Lb < Hb; Lb++) Vb[Lb] = Qb.NONE;
              Vb[Sb] = Qb[this.ST > 1 ? "COLOR_ATTACHMENT" + Sb : "COLOR_ATTACHMENT" + Sb + "_WEBGL"], Qb.readBuffer(Vb[Sb]), Qb.drawBuffers(Vb), Qb.blitFramebuffer(0, 0, bb.width, bb.height, 0, 0, bb.width, bb.height, Yb, Qb.NEAREST)
            }
            for (let Sb = 0; Sb < Hb; Sb++) Vb[Sb] = Qb[this.ST > 1 ? "COLOR_ATTACHMENT" + Sb : "COLOR_ATTACHMENT" + Sb + "_WEBGL"];
            Qb.drawBuffers(Vb), Qb.bindFramebuffer(this._gl.FRAMEBUFFER, Lb._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Hb;
        const Fb = [],
          wb = [],
          Xb = [],
          Gb = [],
          Tb = [],
          kb = [],
          ib = [],
          ab = [];
        this._initTypes(Qb, Fb, wb, Xb, Gb, Tb, kb, ib, ab, Vb);
        const lb = !Vb || void 0 === Vb.generateDepthBuffer || Vb.generateDepthBuffer,
          Nb = !(!Vb || void 0 === Vb.generateStencilBuffer) && Vb.generateStencilBuffer,
          sb = Vb && Vb.samples ? Vb.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: wb,
          generateMipMaps: Sb,
          generateDepthBuffer: lb,
          generateStencilBuffer: Nb,
          generateDepthTexture: rb,
          depthTextureFormat: fb,
          types: Fb,
          AFb: Qb,
          useSRGBBuffers: Xb,
          samples: sb,
          formats: Gb,
          targetTypes: Tb,
          faceIndex: kb,
          layerIndex: ib,
          layerCounts: ab,
          labels: Hb,
          label: bb
        }, this._count = Qb, this._drawOnlyOnFirstAttachmentByDefault = Ab, Qb > 0 && (this._createInternalTextures(), this._createTextures(Hb))
      }
      _initTypes(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        for (let Ab = 0; Ab < bb; Ab++) mb && mb.types && void 0 !== mb.types[Ab] ? Lb.push(mb.types[Ab]) : Lb.push(mb && mb.defaultType ? mb.defaultType : 0), mb && mb.samplingModes && void 0 !== mb.samplingModes[Ab] ? Qb.push(mb.samplingModes[Ab]) : Qb.push(pb.f.BILINEAR_SAMPLINGMODE), mb && mb.useSRGBBuffers && void 0 !== mb.useSRGBBuffers[Ab] ? Yb.push(mb.useSRGBBuffers[Ab]) : Yb.push(!1), mb && mb.formats && void 0 !== mb.formats[Ab] ? Vb.push(mb.formats[Ab]) : Vb.push(5), mb && mb.targetTypes && void 0 !== mb.targetTypes[Ab] ? Hb.push(mb.targetTypes[Ab]) : Hb.push(3553), mb && mb.faceIndex && void 0 !== mb.faceIndex[Ab] ? Sb.push(mb.faceIndex[Ab]) : Sb.push(0), mb && mb.layerIndex && void 0 !== mb.layerIndex[Ab] ? rb.push(mb.layerIndex[Ab]) : rb.push(0), mb && mb.layerCounts && void 0 !== mb.layerCounts[Ab] ? fb.push(mb.layerCounts[Ab]) : fb.push(1)
      }
      _createInternaTextureIndexMapping() {
        const bb = {},
          Lb = [];
        if (!this._renderTarget) return Lb;
        const Qb = this._renderTarget.textures;
        for (let Yb = 0; Yb < Qb.length; Yb++) {
          const Vb = Qb[Yb];
          if (!Vb) continue;
          const Hb = bb[Vb.uniqueId];
          void 0 !== Hb ? Lb[Yb] = Hb : bb[Vb.uniqueId] = Yb
        }
        return Lb
      }
      _rebuild() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || bb) return;
        const Yb = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Lb && (this._releaseTextures(), this._createTextures(Qb));
        const Vb = this._renderTarget.textures;
        for (let Hb = 0; Hb < Vb.length; Hb++) {
          const bb = this._textures[Hb];
          void 0 !== Yb[Hb] && this._renderTarget.setTexture(Vb[Yb[Hb]], Hb), bb._texture = Vb[Hb], bb._texture && (bb._noMipmap = !bb._texture.useMipMaps, bb._useSRGBBuffer = bb._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let bb = 0; bb < this._textures.length; bb++) this._textures[bb]._texture = null, this._textures[bb].dispose()
      }
      _createTextures(bb) {
        const Lb = this._renderTarget.textures;
        this._textures = [];
        for (let Qb = 0; Qb < Lb.length; Qb++) {
          const Yb = new pb.f(null, this.N_());
          bb?.[Qb] && (Yb.name = bb[Qb]), Yb._texture = Lb[Qb], Yb._texture && (Yb._noMipmap = !Yb._texture.useMipMaps, Yb._useSRGBBuffer = Yb._texture._useSRGBBuffer), this._textures.push(Yb)
        }
      }
      setInternalTexture(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Lb && (this._texture = bb), this.renderTarget.setTexture(bb, Lb, Qb), this.textures[Lb] || (this.textures[Lb] = new pb.f(null, this.N_()), this.textures[Lb].name = this._textureNames?.[Lb] ?? this.textures[Lb].name), this.textures[Lb]._texture = bb, this.textures[Lb]._noMipmap = !bb.useMipMaps, this.textures[Lb]._useSRGBBuffer = bb._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Lb] = bb.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Lb] = bb.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Lb] = bb._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Lb])) {
          let Qb;
          Qb = bb.is2DArray ? 35866 : bb.isCube ? 34067 : bb.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Lb] = Qb
        }
      }
      setLayerAndFaceIndex(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[bb] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[bb] = Lb), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[bb] = Qb), this.renderTarget.setLayerAndFaceIndex(bb, Lb, Qb))
      }
      setLayerAndFaceIndices(bb, Lb) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = bb, this._multiRenderTargetOptions.faceIndex = Lb, this.renderTarget.setLayerAndFaceIndices(bb, Lb))
      }
      get samples() {
        return this._samples
      }
      set samples(bb) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(bb) : this._samples = bb
      }
      resize(bb) {
        this._processSizeParameter(bb), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(bb, Lb, Qb) {
        this._multiRenderTargetOptions.AFb = bb, this._count = bb;
        const Yb = [],
          Vb = [],
          Hb = [],
          Sb = [],
          rb = [],
          fb = [],
          mb = [],
          Ab = [];
        this._textureNames = Qb, this._initTypes(bb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Lb), this._multiRenderTargetOptions.types = Yb, this._multiRenderTargetOptions.samplingModes = Vb, this._multiRenderTargetOptions.useSRGBBuffers = Hb, this._multiRenderTargetOptions.formats = Sb, this._multiRenderTargetOptions.targetTypes = rb, this._multiRenderTargetOptions.faceIndex = fb, this._multiRenderTargetOptions.layerIndex = mb, this._multiRenderTargetOptions.layerCounts = Ab, this._multiRenderTargetOptions.labels = Qb, this._rebuild(!1, !0, Qb)
      }
      _unbindFrameBuffer(bb, Lb) {
        this._renderTarget && bb.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Lb)
        }))
      }
      dispose() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), bb ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const bb = this._renderTarget?.textures;
        if (bb) {
          for (let Lb = bb.length - 1; Lb >= 0; Lb--) this._textures[Lb]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var IL = Qb(44373);
    class EL {
      constructor(bb) {
        this.name = IL.b.NAME_GEOMETRYBUFFERRENDERER, this.hT = bb
      }
      register() {
        this.hT._gatherRenderTargetsStage.registerStep(IL.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(bb) {
        this.hT._geometryBufferRenderer && bb.push(this.hT._geometryBufferRenderer.getGBuffer())
      }
    }
    let OL = !1;
    var BL;
    ! function(bb) {
      bb[bb.Small = 0] = "Small", bb[bb.Medium = 1] = "Medium", bb[bb.Large = 2] = "Large", bb[bb.ExtraLarge = 3] = "ExtraLarge"
    }(BL || (BL = {}));
    const hL = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      tL = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class CL {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(bb) {
        if (bb && this._enableMeshBlendTag && !this._scene.MG().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = bb
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(bb) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = bb, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(bb, Lb) {
        bb === CL.POSITION_TEXTURE_TYPE ? (this._positionIndex = Lb, this._enablePosition = !0) : bb === CL.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Lb, this._enableVelocity = !0) : bb === CL.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Lb, this._enableVelocityLinear = !0) : bb === CL.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Lb, this._enableReflectivity = !0) : bb === CL.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Lb, this._enableDepth = !0) : bb === CL.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Lb, this._enableNormal = !0) : bb === CL.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Lb, this._enableScreenspaceDepth = !0) : bb === CL.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Lb, this._enableIrradiance = !0) : bb === CL.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Lb, this._enableObjectId = !0) : bb === CL.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Lb, this._enableMeshBlendTag = !0)
      }
      _setAttachments(bb) {
        this._attachmentsFromPrePass = bb
      }
      _linkInternalTexture(bb) {
        this._multiRenderTarget.setInternalTexture(bb, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(bb) {
        this._multiRenderTarget.renderList = bb
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(bb) {
        switch (bb) {
          case CL.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case CL.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case CL.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case CL.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case CL.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case CL.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case CL.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case CL.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case CL.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case CL.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(bb) {
        this._enableDepth = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(bb) {
        this._enableNormal = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(bb) {
        this._enablePosition = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(bb) {
        this._enableVelocity = bb, bb || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = bb
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(bb) {
        this._enableVelocityLinear = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(bb) {
        this._enableReflectivity = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(bb) {
        this._enableScreenspaceDepth = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(bb) {
        this._enableIrradiance = bb, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(bb) {
        if (bb && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (bb && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (bb && !this._enableObjectId && !this._linkedWithPrePass) {
          const bb = this._scene.MG(),
            Lb = Math.min(bb.getCaps().maxDrawBuffers ?? 1, 8),
            Qb = this._assignRenderTargetIndices()[0] + 1;
          if (bb.getCaps().drawBuffersExtension && Qb > Lb) throw new Error(`GeometryBufferRenderer: ${Qb} color attachments were requested, but this engine supports at most ${Lb}`)
        }
        this._enableObjectId = bb, bb || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(bb) {
        if (this._enableMeshBlendTag !== bb) {
          if (bb) {
            const bb = this._scene.MG();
            if (! function(bb) {
                return "NATIVE" !== bb.shaderPlatformName && (bb.isWebGPU || 2 === bb.ST)
              }(bb)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !bb.isWebGPU && !bb.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Lb = Math.min(bb.getCaps().maxDrawBuffers ?? 1, 8),
                Qb = this._assignRenderTargetIndices()[0] + 1;
              if (bb.getCaps().drawBuffersExtension && Qb > Lb) throw new Error(`GeometryBufferRenderer: ${Qb} color attachments were requested, but this engine supports at most ${Lb}`)
            }
          }
          this._enableMeshBlendTag = bb, bb || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get hT() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        var Vb;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Wb.e(0, 0, 0, 0), this._clearDepthColor = new Wb.e(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = bb, this._ratioOrDimensions = Lb, this._useUbo = bb.MG().supportsUniformBuffers, this._depthFormat = Qb, this._textureTypesAndFormats = Yb || {}, this._initShaderSourceAsync(), Vb = CL, OL || (OL = !0, Object.defineProperty(Bb.g.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(bb) {
            bb && bb.isSupported && (this._geometryBufferRenderer = bb)
          },
          enumerable: !0,
          configurable: !0
        }), Bb.g.prototype.enableGeometryBufferRenderer = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new Vb(this, bb, Lb, Qb), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, Bb.g.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, Vb._SceneComponentInitialization = bb => {
          let Lb = bb._getComponent(IL.b.NAME_GEOMETRYBUFFERRENDERER);
          Lb || (Lb = new EL(bb), bb.Hrb(Lb))
        }), CL._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.MG().isWebGPU && !CL.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Qb.e(697).then((() => Qb(68610))), Promise.all([Qb.e(696), Qb.e(708)]).then((() => Qb(68619)))])) : await Promise.all([Qb.e(680).then((() => Qb(68628))), Qb.e(679).then((() => Qb(68631)))]), this._shadersLoaded = !0
      }
      isReady(bb, Lb) {
        if (!this._shadersLoaded) return !1;
        const Qb = bb.OG();
        if (Qb && Qb.disableDepthWrite) return !1;
        if (function(bb) {
            return bb._isGaussianSplatting || "GaussianSplattingMesh" === (Lb = bb.getClassName()) || "GaussianSplattingStream" === Lb;
            var Lb
          }(bb.getMesh())) return !1;
        const Yb = [],
          Vb = [tb.j.PositionKind],
          Hb = bb.getMesh();
        Hb.isVerticesDataPresent(tb.j.NormalKind) && (Yb.push("#define HAS_NORMAL_ATTRIBUTE"), Vb.push(tb.j.NormalKind));
        let Sb = !1,
          rb = !1;
        if (Qb) {
          let bb = !1;
          if (Qb.needAlphaTestingForMesh(Hb) && Qb.getAlphaTestTexture() && (Yb.push("#define ALPHATEST"), Yb.push(`#define ALPHATEST_UV${Qb.getAlphaTestTexture().coordinatesIndex+1}`), bb = !0), (Qb.bumpTexture || Qb.normalTexture || Qb.geometryNormalTexture) && nb.c.BumpTextureEnabled) {
            const Lb = Qb.bumpTexture || Qb.normalTexture || Qb.geometryNormalTexture;
            Yb.push("#define BUMP"), Yb.push(`#define BUMP_UV${Lb.coordinatesIndex+1}`), bb = !0
          }
          if (this._enableReflectivity) {
            let Lb = !1;
            if ("PBRMetallicRoughnessMaterial" === Qb.getClassName()) Qb.metallicRoughnessTexture && (Yb.push("#define ORMTEXTURE"), Yb.push(`#define REFLECTIVITY_UV${Qb.metallicRoughnessTexture.coordinatesIndex+1}`), Yb.push("#define METALLICWORKFLOW"), bb = !0, Lb = !0), null != Qb.metallic && (Yb.push("#define METALLIC"), Yb.push("#define METALLICWORKFLOW"), Lb = !0), null != Qb.roughness && (Yb.push("#define ROUGHNESS"), Yb.push("#define METALLICWORKFLOW"), Lb = !0), Lb && (Qb.baseTexture && (Yb.push("#define ALBEDOTEXTURE"), Yb.push(`#define ALBEDO_UV${Qb.baseTexture.coordinatesIndex+1}`), Qb.baseTexture.gammaSpace && Yb.push("#define GAMMAALBEDO"), bb = !0), Qb.baseColor && Yb.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === Qb.getClassName()) Qb.specularGlossinessTexture ? (Yb.push("#define SPECULARGLOSSINESSTEXTURE"), Yb.push(`#define REFLECTIVITY_UV${Qb.specularGlossinessTexture.coordinatesIndex+1}`), bb = !0, Qb.specularGlossinessTexture.gammaSpace && Yb.push("#define GAMMAREFLECTIVITYTEXTURE")) : Qb.specularColor && Yb.push("#define REFLECTIVITYCOLOR"), null != Qb.glossiness && Yb.push("#define GLOSSINESS");
            else if ("PBRMaterial" === Qb.getClassName()) Qb.metallicTexture && (Yb.push("#define ORMTEXTURE"), Yb.push(`#define REFLECTIVITY_UV${Qb.metallicTexture.coordinatesIndex+1}`), Yb.push("#define METALLICWORKFLOW"), bb = !0, Lb = !0), null != Qb.metallic && (Yb.push("#define METALLIC"), Yb.push("#define METALLICWORKFLOW"), Lb = !0), null != Qb.roughness && (Yb.push("#define ROUGHNESS"), Yb.push("#define METALLICWORKFLOW"), Lb = !0), Lb ? (Qb.albedoTexture && (Yb.push("#define ALBEDOTEXTURE"), Yb.push(`#define ALBEDO_UV${Qb.albedoTexture.coordinatesIndex+1}`), Qb.albedoTexture.gammaSpace && Yb.push("#define GAMMAALBEDO"), bb = !0), Qb.albedoColor && Yb.push("#define ALBEDOCOLOR")) : (Qb.reflectivityTexture ? (Yb.push("#define SPECULARGLOSSINESSTEXTURE"), Yb.push(`#define REFLECTIVITY_UV${Qb.reflectivityTexture.coordinatesIndex+1}`), Qb.reflectivityTexture.gammaSpace && Yb.push("#define GAMMAREFLECTIVITYTEXTURE"), bb = !0) : Qb.reflectivityColor && Yb.push("#define REFLECTIVITYCOLOR"), null != Qb.microSurface && Yb.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === Qb.getClassName()) Qb.specularTexture && (Yb.push("#define REFLECTIVITYTEXTURE"), Yb.push(`#define REFLECTIVITY_UV${Qb.specularTexture.coordinatesIndex+1}`), Qb.specularTexture.gammaSpace && Yb.push("#define GAMMAREFLECTIVITYTEXTURE"), bb = !0), Qb.specularColor && Yb.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === Qb.getClassName()) {
              const Lb = Qb;
              Yb.push("#define METALLIC"), Yb.push("#define ROUGHNESS"), Lb._useRoughnessFromMetallicTextureGreen && Lb.baseMetalnessTexture ? (Yb.push("#define ORMTEXTURE"), Yb.push(`#define REFLECTIVITY_UV${Lb.baseMetalnessTexture.coordinatesIndex+1}`), bb = !0) : Lb.baseMetalnessTexture ? (Yb.push("#define METALLIC_TEXTURE"), Yb.push(`#define METALLIC_UV${Lb.baseMetalnessTexture.coordinatesIndex+1}`), bb = !0) : Lb.specularRoughnessTexture && (Yb.push("#define ROUGHNESS_TEXTURE"), Yb.push(`#define ROUGHNESS_UV${Lb.specularRoughnessTexture.coordinatesIndex+1}`), bb = !0), Lb.baseColorTexture && (Yb.push("#define ALBEDOTEXTURE"), Yb.push(`#define ALBEDO_UV${Lb.baseColorTexture.coordinatesIndex+1}`), Lb.baseColorTexture.gammaSpace && Yb.push("#define GAMMAALBEDO"), bb = !0), Lb.baseColor && Yb.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (Yb.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === Qb.getClassName())) {
            const Lb = Qb;
            Lb.subsurfaceWeight > 0 && Lb.subsurfaceWeightTexture && (Yb.push("#define SUBSURFACE_WEIGHT"), Yb.push(`#define SUBSURFACEWEIGHT_UV${Lb.subsurfaceWeightTexture.coordinatesIndex+1}`), bb = !0), Lb.transmissionWeight > 0 && Lb.transmissionWeightTexture && (Yb.push("#define TRANSMISSION_WEIGHT"), Yb.push(`#define TRANSMISSIONWEIGHT_UV${Lb.transmissionWeightTexture.coordinatesIndex+1}`), bb = !0)
          }
          bb && (Yb.push("#define NEED_UV"), Hb.isVerticesDataPresent(tb.j.UVKind) && (Vb.push(tb.j.UVKind), Yb.push("#define UV1"), Sb = !0), Hb.isVerticesDataPresent(tb.j.UV2Kind) && (Vb.push(tb.j.UV2Kind), Yb.push("#define UV2"), rb = !0))
        }
        if (this._enableDepth && (Yb.push("#define DEPTH"), Yb.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (Yb.push("#define NORMAL"), Yb.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (Yb.push("#define POSITION"), Yb.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (Yb.push("#define VELOCITY"), Yb.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Hb) && Yb.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (Yb.push("#define VELOCITY_LINEAR"), Yb.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Hb) && Yb.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (Yb.push("#define REFLECTIVITY"), Yb.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (Yb.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), Yb.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          Yb.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), Yb.push("#define IRRADIANCE");
          const bb = this._scene;
          if (bb.environmentTexture) {
            const Lb = {};
            let Vb = !1,
              Hb = 0;
            "OpenPBRMaterial" !== Qb.getClassName() && "StandardMaterial" !== Qb.getClassName() && "PBRMetallicRoughnessMaterial" !== Qb.getClassName() && "PBRSpecularGlossinessMaterial" !== Qb.getClassName() && "PBRMaterial" !== Qb.getClassName() || (Vb = !!Qb.realtimeFiltering, Hb = Qb.realtimeFilteringQuality || 0), (0, Rb.$)(bb, bb.environmentTexture, Lb, Vb, Hb, !0);
            for (const bb in Lb) Lb[bb] && Yb.push("#define " + bb);
            Lb.USEIRRADIANCEMAP || Yb.push("#define SPHERICAL_HARMONICS");
            const Sb = bb.postProcessRenderPipelineManager.supportedPipelines.find((bb => "IBLShadowsRenderPipeline" === bb.getClassName()));
            if (Sb) {
              const bb = Sb;
              bb._getAccumulatedTexture() && (Yb.push("#define IBL_SHADOW_TEXTURE"), bb.coloredShadows && Yb.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (Yb.push("#define OBJECT_ID"), Yb.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (Yb.push("#define MESH_BLEND_TAG"), Yb.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && Yb.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && Yb.push("#define ENCODE_NORMAL"), Hb.useBones && Hb.computeBonesUsingShaders && Hb.skeleton ? (Vb.push(tb.j.MatricesIndicesKind), Vb.push(tb.j.MatricesWeightsKind), Hb.numBoneInfluencers > 4 && (Vb.push(tb.j.MatricesIndicesExtraKind), Vb.push(tb.j.MatricesWeightsExtraKind)), Yb.push("#define NUM_BONE_INFLUENCERS " + Hb.numBoneInfluencers), Yb.push("#define BONETEXTURE " + Hb.skeleton.isUsingTextureForMatrices), Yb.push("#define BonesPerMesh " + (Hb.skeleton.bones.length + 1))) : (Yb.push("#define NUM_BONE_INFLUENCERS 0"), Yb.push("#define BONETEXTURE false"), Yb.push("#define BonesPerMesh 0"));
        const fb = Hb.morphTargetManager ? (0, Rb.U)(Hb.morphTargetManager, Yb, Vb, Hb, !0, !0, !1, Sb, rb, !1) : 0;
        Lb && (Yb.push("#define INSTANCES"), (0, Rb.zb)(Vb, this._enableVelocity || this._enableVelocityLinear), bb.getRenderingMesh().hasThinInstances && Yb.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? Yb.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : Yb.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, AL.h)(Qb, this._scene, Yb);
        const mb = this._scene.MG(),
          Ab = bb._getDrawWrapper(void 0, !0),
          Fb = Ab.defines,
          wb = Yb.join("\n");
        return Fb !== wb && Ab.setEffect(mb.createEffect("geometry", {
          attributes: Vb,
          uniformsNames: tL,
          samplers: hL,
          defines: wb,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: fb
          },
          shaderLanguage: this.shaderLanguage
        }, mb), wb), Ab.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(bb) {
        if (this._enableObjectId && 1 !== bb) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== bb) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = bb
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.MG().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.hT.MG()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.hT.MG().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const bb = [],
          Lb = [];
        let Qb = 0;
        return this._enableDepth && (this._depthIndex = Qb, Qb++, bb.push("gBuffer_Depth"), Lb.push(this._textureTypesAndFormats[CL.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = Qb, Qb++, bb.push("gBuffer_Normal"), Lb.push(this._textureTypesAndFormats[CL.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = Qb, Qb++, bb.push("gBuffer_Position"), Lb.push(this._textureTypesAndFormats[CL.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = Qb, Qb++, bb.push("gBuffer_Velocity"), Lb.push(this._textureTypesAndFormats[CL.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = Qb, Qb++, bb.push("gBuffer_VelocityLinear"), Lb.push(this._textureTypesAndFormats[CL.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = Qb, Qb++, bb.push("gBuffer_Reflectivity"), Lb.push(this._textureTypesAndFormats[CL.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = Qb, Qb++, bb.push("gBuffer_ScreenspaceDepth"), Lb.push(this._textureTypesAndFormats[CL.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = Qb, Qb++, bb.push("gBuffer_Irradiance"), Lb.push(this._textureTypesAndFormats[CL.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = Qb, Qb++, bb.push("gBuffer_ObjectId"), Lb.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = Qb, Qb++, bb.push("gBuffer_MeshBlendTag"), Lb.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [Qb, bb, Lb]
      }
      _createRenderTargets() {
        const bb = this._scene.MG(),
          [Lb, Qb, Yb] = this._assignRenderTargetIndices(),
          Vb = Math.min(bb.getCaps().maxDrawBuffers ?? 1, 8);
        if (bb.getCaps().drawBuffersExtension && Lb > Vb) throw new Error(`GeometryBufferRenderer: ${Lb} color attachments were requested, but this engine supports at most ${Vb}`);
        let Sb = 0;
        bb._caps.textureFloat && bb._caps.textureFloatLinearFiltering ? Sb = 1 : bb._caps.textureHalfFloat && bb._caps.textureHalfFloatLinearFiltering && (Sb = 2);
        const rb = this._getRenderTargetDimensions(),
          fb = [],
          mb = [],
          Ab = [];
        for (const Hb of Yb) Hb ? (fb.push(Hb.textureType), mb.push(Hb.textureFormat), Ab.push(Hb.samplingMode ?? 2)) : (fb.push(Sb), mb.push(5), Ab.push(2));
        if (this._normalsAreUnsigned = 11 === fb[CL.NORMAL_TEXTURE_TYPE] || 13 === fb[CL.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new jL("gBuffer", rb, Lb, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: fb,
            formats: mb,
            samplingModes: Ab,
            depthTextureFormat: this._depthFormat
          }, Qb.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = pb.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = pb.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Fb = [!0],
          wb = [!1],
          Xb = [!0];
        for (let Hb = 1; Hb < Lb; ++Hb) Fb.push(!0), Xb.push(!1), wb.push(!0);
        const Gb = bb.buildTextureLayout(Fb),
          Tb = bb.buildTextureLayout(wb),
          kb = bb.buildTextureLayout(Xb);
        this._multiRenderTarget.onClearObservable.add((bb => {
          const Lb = this.useSpecificClearForDepthTexture ? Tb : Gb;
          bb.clearAttachments(this._clearColor, Lb, !0, !0, !0), this.useSpecificClearForDepthTexture && bb.clearAttachments(this._clearDepthColor, kb, !0, !1, !1), bb.bindAttachments(Gb)
        })), this._resizeObserver = bb.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const ib = bb => {
          const Lb = bb.getRenderingMesh(),
            Qb = bb.getEffectiveMesh(),
            Yb = this._scene,
            Vb = Yb.MG(),
            Sb = bb.OG();
          if (!Sb) return;
          if (Qb._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[Qb.uniqueId] && (this._previousTransformationMatrices[Qb.uniqueId] = {
              IF: hb.c.Identity(),
              viewProjection: Yb.getTransformMatrix()
            }, Lb.skeleton)) {
            const bb = Lb.skeleton.getTransformMatrices(Lb);
            this._previousBonesTransformationMatrices[Lb.uniqueId] = this._copyBonesTransformationMatrices(bb, new Float32Array(bb.length))
          }
          const rb = Lb._getInstancesRenderList(bb._id, !!bb.getReplacementMesh());
          if (rb.mustReturn) return;
          const fb = Vb.getCaps().instancedArrays && (null !== rb.visibleInstances[bb._id] || Lb.hasThinInstances),
            mb = Qb.getWorldMatrix();
          if (this.isReady(bb, fb)) {
            const Ab = bb._getDrawWrapper();
            if (!Ab) return;
            const Fb = Ab.effect;
            let wb;
            Vb.enableEffect(Ab), fb || Lb._bind(bb, Fb, Sb.fillMode), this._useUbo ? ((0, Rb.x)(Fb, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Fb.setMatrix("viewProjection", Yb.getTransformMatrix()), Fb.setMatrix("view", Yb.getViewMatrix()), this._scene.bindEyePosition(Fb, "vEyePosition"));
            if (Lb._instanceDataStorage.isFrozen || !Sb.backFaceCulling && null === Sb.sideOrientation) wb = Lb._effectiveSideOrientation;
            else {
              const bb = Qb._getWorldMatrixDeterminant();
              wb = Sb._getEffectiveOrientation(Lb), bb < 0 && (wb = wb === Hb.c.ClockWiseSideOrientation ? Hb.c.CounterClockWiseSideOrientation : Hb.c.ClockWiseSideOrientation)
            }
            if (Sb._preBind(Ab, wb), Sb.needAlphaTestingForMesh(Qb)) {
              const bb = Sb.getAlphaTestTexture();
              bb && (Fb.setTexture("diffuseSampler", bb), Fb.setMatrix("diffuseMatrix", bb.getTextureMatrix()), Fb.setFloat("alphaCutOff", Sb.alphaCutOff ?? .4))
            }
            if ((Sb.bumpTexture || Sb.normalTexture || Sb.geometryNormalTexture) && Yb.MG().getCaps().standardDerivatives && nb.c.BumpTextureEnabled) {
              const bb = Sb.bumpTexture || Sb.normalTexture || Sb.geometryNormalTexture;
              Fb.setFloat3("vBumpInfos", bb.coordinatesIndex, 1 / bb.level, Sb.parallaxScaleBias), Fb.setMatrix("bumpMatrix", bb.getTextureMatrix()), Fb.setTexture("bumpSampler", bb), Fb.setFloat2("vTangentSpaceParams", Sb.invertNormalMapX ? -1 : 1, Sb.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Sb.getClassName()) null !== Sb.metallicRoughnessTexture && (Fb.setTexture("reflectivitySampler", Sb.metallicRoughnessTexture), Fb.setMatrix("reflectivityMatrix", Sb.metallicRoughnessTexture.getTextureMatrix())), null !== Sb.metallic && Fb.setFloat("metallic", Sb.metallic), null !== Sb.roughness && Fb.setFloat("glossiness", 1 - Sb.roughness), null !== Sb.baseTexture && (Fb.setTexture("albedoSampler", Sb.baseTexture), Fb.setMatrix("albedoMatrix", Sb.baseTexture.getTextureMatrix())), null !== Sb.baseColor && Fb.setColor3("albedoColor", Sb.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Sb.getClassName()) null !== Sb.specularGlossinessTexture ? (Fb.setTexture("reflectivitySampler", Sb.specularGlossinessTexture), Fb.setMatrix("reflectivityMatrix", Sb.specularGlossinessTexture.getTextureMatrix())) : null !== Sb.specularColor && Fb.setColor3("reflectivityColor", Sb.specularColor), null !== Sb.glossiness && Fb.setFloat("glossiness", Sb.glossiness);
            else if ("PBRMaterial" === Sb.getClassName()) null !== Sb.metallicTexture && (Fb.setTexture("reflectivitySampler", Sb.metallicTexture), Fb.setMatrix("reflectivityMatrix", Sb.metallicTexture.getTextureMatrix())), null !== Sb.metallic && Fb.setFloat("metallic", Sb.metallic), null !== Sb.roughness && Fb.setFloat("glossiness", 1 - Sb.roughness), null !== Sb.roughness || null !== Sb.metallic || null !== Sb.metallicTexture ? (null !== Sb.albedoTexture && (Fb.setTexture("albedoSampler", Sb.albedoTexture), Fb.setMatrix("albedoMatrix", Sb.albedoTexture.getTextureMatrix())), null !== Sb.albedoColor && Fb.setColor3("albedoColor", Sb.albedoColor)) : (null !== Sb.reflectivityTexture ? (Fb.setTexture("reflectivitySampler", Sb.reflectivityTexture), Fb.setMatrix("reflectivityMatrix", Sb.reflectivityTexture.getTextureMatrix())) : null !== Sb.reflectivityColor && Fb.setColor3("reflectivityColor", Sb.reflectivityColor), null !== Sb.microSurface && Fb.setFloat("glossiness", Sb.microSurface));
            else if ("StandardMaterial" === Sb.getClassName()) null !== Sb.specularTexture && (Fb.setTexture("reflectivitySampler", Sb.specularTexture), Fb.setMatrix("reflectivityMatrix", Sb.specularTexture.getTextureMatrix())), null !== Sb.specularColor && Fb.setColor3("reflectivityColor", Sb.specularColor);
            else if ("OpenPBRMaterial" === Sb.getClassName()) {
              const bb = Sb;
              bb._useRoughnessFromMetallicTextureGreen && bb.baseMetalnessTexture ? (Fb.setTexture("reflectivitySampler", bb.baseMetalnessTexture), Fb.setMatrix("reflectivityMatrix", bb.baseMetalnessTexture.getTextureMatrix())) : bb.baseMetalnessTexture ? (Fb.setTexture("metallicSampler", bb.baseMetalnessTexture), Fb.setMatrix("metallicMatrix", bb.baseMetalnessTexture.getTextureMatrix())) : bb.specularRoughnessTexture && (Fb.setTexture("roughnessSampler", bb.specularRoughnessTexture), Fb.setMatrix("roughnessMatrix", bb.specularRoughnessTexture.getTextureMatrix())), Fb.setFloat("metallic", bb.baseMetalness), Fb.setFloat("glossiness", 1 - bb.specularRoughness), null !== bb.baseColorTexture && (Fb.setTexture("albedoSampler", bb.baseColorTexture), Fb.setMatrix("albedoMatrix", bb.baseColorTexture.getTextureMatrix())), null !== bb.baseColor && Fb.setColor3("albedoColor", bb.baseColor)
            }
            if (this._enableIrradiance && Yb.environmentTexture) {
              const bb = Yb.environmentTexture,
                Lb = Yb.postProcessRenderPipelineManager.supportedPipelines.find((bb => "IBLShadowsRenderPipeline" === bb.getClassName()));
              if (Lb) {
                const bb = Lb._getAccumulatedTexture();
                bb && (Fb.setTexture("iblShadowSampler", bb), Fb.setFloat2("shadowTextureSize", bb.getSize().width, bb.getSize().height))
              }
              if (Fb.setMatrix("reflectionMatrix", bb.getReflectionTextureMatrix()), Fb.setFloat2("vReflectionInfos", bb.level * Yb.iblIntensity, 0), Fb.setTexture("reflectionSampler", bb), bb.irradianceTexture && (Fb.setTexture("irradianceSampler", bb.irradianceTexture), bb.irradianceTexture._dominantDirection && Fb.setVector3("vReflectionDominantDirection", bb.irradianceTexture._dominantDirection)), bb.sphericalPolynomial) {
                const Lb = bb.sphericalPolynomial;
                if (Lb.preScaledHarmonics) {
                  const bb = Lb.preScaledHarmonics;
                  Fb.setVector3("vSphericalL00", bb.l00), Fb.setVector3("vSphericalL1_1", bb.l1_1), Fb.setVector3("vSphericalL10", bb.l10), Fb.setVector3("vSphericalL11", bb.l11), Fb.setVector3("vSphericalL2_2", bb.l2_2), Fb.setVector3("vSphericalL2_1", bb.l2_1), Fb.setVector3("vSphericalL20", bb.l20), Fb.setVector3("vSphericalL21", bb.l21), Fb.setVector3("vSphericalL22", bb.l22)
                } else Fb.setFloat3("vSphericalX", Lb.x.x, Lb.x.y, Lb.x.z), Fb.setFloat3("vSphericalY", Lb.y.x, Lb.y.y, Lb.y.z), Fb.setFloat3("vSphericalZ", Lb.z.x, Lb.z.y, Lb.z.z), Fb.setFloat3("vSphericalXX_ZZ", Lb.xx.x - Lb.zz.x, Lb.xx.y - Lb.zz.y, Lb.xx.z - Lb.zz.z), Fb.setFloat3("vSphericalYY_ZZ", Lb.yy.x - Lb.zz.x, Lb.yy.y - Lb.zz.y, Lb.yy.z - Lb.zz.z), Fb.setFloat3("vSphericalZZ", Lb.zz.x, Lb.zz.y, Lb.zz.z), Fb.setFloat3("vSphericalXY", Lb.xy.x, Lb.xy.y, Lb.xy.z), Fb.setFloat3("vSphericalYZ", Lb.yz.x, Lb.yz.y, Lb.yz.z), Fb.setFloat3("vSphericalZX", Lb.zx.x, Lb.zx.y, Lb.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Sb.getClassName()) {
                const bb = Sb;
                Fb.setFloat("vSubsurfaceWeight", bb.subsurfaceWeight), bb.subsurfaceWeightTexture && (Fb.setTexture("subsurfaceWeightSampler", bb.subsurfaceWeightTexture), Fb.setMatrix("subsurfaceWeightMatrix", bb.subsurfaceWeightTexture.getTextureMatrix())), Fb.setFloat("vTransmissionWeight", bb.transmissionWeight), bb.transmissionWeightTexture && (Fb.setTexture("transmissionWeightSampler", bb.transmissionWeightTexture), Fb.setMatrix("transmissionWeightMatrix", bb.transmissionWeightTexture.getTextureMatrix())), Fb.setFloat("vTransmissionScatterAnisotropy", bb.transmissionScatterAnisotropy), Fb.setFloat("vSubsurfaceScatterAnisotropy", bb.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, AL.e)(Fb, Sb, this._scene), Lb.useBones && Lb.computeBonesUsingShaders && Lb.skeleton) {
              const bb = Lb.skeleton;
              if (bb.isUsingTextureForMatrices && Fb.getUniformIndex("boneTextureInfo") > -1) {
                const Qb = bb.getTransformMatrixTexture(Lb);
                Fb.setTexture("boneSampler", Qb), Fb.setFloat2("boneTextureInfo", bb._textureWidth, bb._textureHeight)
              } else Fb.setMatrices("mBones", Lb.skeleton.getTransformMatrices(Lb));
              (this._enableVelocity || this._enableVelocityLinear) && Fb.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Lb.uniqueId])
            }
            if ((0, Rb.u)(Lb, Fb), Lb.morphTargetManager && Lb.morphTargetManager.isUsingTextureForTargets && Lb.morphTargetManager._bind(Fb), (this._enableVelocity || this._enableVelocityLinear) && (Fb.setMatrix("previousWorld", this._previousTransformationMatrices[Qb.uniqueId].IF), Fb.setMatrix("previousViewProjection", this._previousTransformationMatrices[Qb.uniqueId].viewProjection)), this._enableObjectId) {
              let bb = Lb.uniqueId;
              if (this.objectIdProvider) bb = (0, XL.j)(Lb, this.objectIdProvider);
              else if (bb > 16777215) throw new Error(`Invalid geometry object ID ${bb} for mesh "${Lb.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Fb.setFloat("objectId", bb)
            }
            if (this._enableMeshBlendTag) {
              const bb = this.meshBlendTagProvider ? (0, XL.g)(Lb, this.meshBlendTagProvider) : Lb.meshBlendingTag;
              Fb.setInt("meshBlendTag", bb)
            }
            fb && Lb.hasThinInstances && Fb.setMatrix("world", mb), Lb._processRendering(Qb, bb, Fb, Sb.fillMode, rb, fb, ((bb, Lb) => {
              bb || Fb.setMatrix("world", Lb)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[Qb.uniqueId].IF = mb.clone(), this._previousTransformationMatrices[Qb.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Lb.skeleton && this._copyBonesTransformationMatrices(Lb.skeleton.getTransformMatrices(Lb), this._previousBonesTransformationMatrices[Qb.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Lb, Qb, Yb) => {
          if ((Yb || 0 === Qb) && Lb.bC)
            for (let Vb = 0; Vb < Lb.bC.length; ++Vb) {
              const Qb = Lb.bC[Vb],
                Yb = Qb.OG(),
                Hb = Qb.getRenderingMesh();
              if (!Yb) continue;
              const Sb = Hb._getInstancesRenderList(Qb._id, !!Qb.getReplacementMesh()),
                rb = bb.getCaps().instancedArrays && (null !== Sb.visibleInstances[Qb._id] || Hb.hasThinInstances);
              if (!this.isReady(Qb, rb)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Lb, Qb, Yb, Vb) => {
          let Hb;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.MG().bindAttachments(this._attachmentsFromPrePass)
          }
          if (Vb.length) {
            for (bb.setColorWrite(!1), Hb = 0; Hb < Vb.length; Hb++) ib(Vb.data[Hb]);
            bb.setColorWrite(!0)
          }
          for (Hb = 0; Hb < Lb.length; Hb++) ib(Lb.data[Hb]);
          for (bb.setDepthWrite(!1), Hb = 0; Hb < Qb.length; Hb++) ib(Qb.data[Hb]);
          if (this.renderTransparentMeshes)
            for (Hb = 0; Hb < Yb.length; Hb++) ib(Yb.data[Hb]);
          bb.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const bb = this._scene.MG();
        return {
          width: Math.max(1, Math.floor(bb.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(bb.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(bb, Lb) {
        for (let Qb = 0; Qb < bb.length; Qb++) Lb[Qb] = bb[Qb];
        return Lb
      }
    }
    CL.ForceGLSL = !1, CL.DEPTH_TEXTURE_TYPE = 0, CL.NORMAL_TEXTURE_TYPE = 1, CL.POSITION_TEXTURE_TYPE = 2, CL.VELOCITY_TEXTURE_TYPE = 3, CL.REFLECTIVITY_TEXTURE_TYPE = 4, CL.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, CL.VELOCITY_LINEAR_TEXTURE_TYPE = 6, CL.IRRADIANCE_TEXTURE_TYPE = 7, CL.OBJECT_ID_TEXTURE_TYPE = 8, CL.MESH_BLEND_TAG_TEXTURE_TYPE = 9, CL._SceneComponentInitialization = bb => {
      throw (0, iL.h)("GeometryBufferRendererSceneComponent")
    };
    var qL = Qb(40674);
    const uL = {
      effect: null,
      subMesh: null
    };

    function cL(bb) {
      if ("number" === typeof bb) return 1;
      if (bb instanceof hb.i) return 2;
      if (bb instanceof hb.l || bb instanceof Wb.c) return 3;
      if (bb instanceof hb.m || bb instanceof Wb.e) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class yL {
      populateVectorFromLinkedProperties(bb) {
        const Lb = cL(bb);
        for (const Qb in this.linkedProperties) {
          const bb = this.linkedProperties[Qb],
            Yb = bb.numComponents;
          if (Lb < Yb || bb.targetUniformComponentOffset > Lb - Yb) return void(1 == Yb ? eb.d.Error(`Float property ${bb.name} has an offset that is too large.`) : eb.d.Error(`Vector${Yb} property ${bb.name} won't fit in Vector${Lb} or has an offset that is too large.`));
          "number" === typeof bb.value ? yL._tmpArray[bb.targetUniformComponentOffset] = bb.value : bb.value.toArray(yL._tmpArray, bb.targetUniformComponentOffset)
        }
        bb.HF(yL._tmpArray)
      }
      constructor(bb, Lb) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = bb, this.numComponents = Lb
      }
    }
    yL._tmpArray = [0, 0, 0, 0];
    class WL {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = bb, this.targetUniformName = Qb, this.defaultValue = Lb, this.value = Lb, this.targetUniformComponentNum = Yb, this.targetUniformComponentOffset = Vb, this.requiredDefine = Hb
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : cL(this.defaultValue)
      }
    }
    class DL {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(bb, Lb, Qb) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = bb, this.samplerPrefix = Lb, this.textureDefine = Qb
      }
    }
    class UL extends((0, TL.c)((0, GL.e)(Cb.d))) {}
    class ZL extends(function(bb) {
      return class extends bb {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(UL)) {}
    class nL extends((0, Db.g)(ZL)) {
      constructor(bb) {
        super(bb), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class vL extends((0, kL.c)(Zb.d)) {}
    let RL = (() => {
        var bb, Lb, Yb, Vb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, Mb, ob, jb, Ib, Bb, Cb, qb, ub, cb, Db, Zb, db, bL, LL, QL, YL, VL, HL, SL, rL, fL, mL, GL, TL, kL, iL, aL, lL, NL, sL, xL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, qL, cL, UL, ZL, RL, dL, bQ, LQ, QQ, YQ, VQ, HQ, SQ, rQ, fQ, mQ, AQ, FQ, wQ, XQ, GQ, TQ, kQ, iQ, aQ, lQ, NQ, sQ, xQ, zQ, PQ, gQ, JQ, eQ, KQ;
        let pQ, MQ, oQ, jQ, IQ, EQ, OQ, BQ, hQ, tQ, CQ, qQ, uQ, cQ, yQ, WQ, DQ, UQ, ZQ, nQ, vQ, RQ, dQ, bY, LY, QY, YY, VY, HY, SY, rY, fY, mY, AY, FY, wY, XY, GY, TY, kY, iY, aY, lY, NY, sY, xY, zY, PY, gY, JY, eY, KY, pY, MY, oY, jY, IY, EY, OY, BY, hY, tY, CY, qY, uY, cY, yY, WY, DY, UY, ZY, nY, vY, RY, dY, bV, LV, QV, YV, VV, HV, SV, rV, fV, mV, AV, FV, wV, XV, GV, TV, kV, iV, aV, lV, NV, sV, xV, zV, PV, gV, JV, eV, KV, pV, MV = vL,
          oV = [],
          jV = [],
          IV = [],
          EV = [],
          OV = [],
          BV = [],
          hV = [],
          tV = [],
          CV = [],
          qV = [],
          uV = [],
          cV = [],
          yV = [],
          WV = [],
          DV = [],
          UV = [],
          ZV = [],
          nV = [],
          vV = [],
          RV = [],
          dV = [],
          bH = [],
          LH = [],
          QH = [],
          YH = [],
          VH = [],
          HH = [],
          SH = [],
          rH = [],
          fH = [],
          mH = [],
          AH = [],
          FH = [],
          wH = [],
          XH = [],
          GH = [],
          TH = [],
          kH = [],
          iH = [],
          aH = [],
          lH = [],
          NH = [],
          sH = [],
          xH = [],
          zH = [],
          PH = [],
          gH = [],
          JH = [],
          eH = [],
          KH = [],
          pH = [],
          MH = [],
          oH = [],
          jH = [],
          IH = [],
          EH = [],
          OH = [],
          BH = [],
          hH = [],
          tH = [],
          CH = [],
          qH = [],
          uH = [],
          cH = [],
          yH = [],
          WH = [],
          DH = [],
          UH = [],
          ZH = [],
          nH = [],
          vH = [],
          RH = [],
          dH = [],
          bS = [],
          LS = [],
          QS = [],
          YS = [],
          VS = [],
          HS = [],
          SS = [],
          rS = [],
          fS = [],
          mS = [],
          AS = [],
          FS = [],
          wS = [],
          XS = [],
          GS = [],
          TS = [],
          kS = [],
          iS = [],
          aS = [],
          lS = [],
          NS = [],
          sS = [],
          xS = [],
          zS = [],
          PS = [],
          gS = [],
          JS = [],
          eS = [],
          KS = [],
          pS = [],
          MS = [],
          oS = [],
          jS = [],
          IS = [],
          ES = [],
          OS = [],
          BS = [],
          hS = [],
          tS = [],
          CS = [],
          qS = [],
          uS = [],
          cS = [],
          yS = [],
          WS = [],
          DS = [],
          US = [],
          ZS = [],
          nS = [],
          vS = [],
          RS = [],
          dS = [],
          br = [],
          Lr = [],
          Qr = [],
          Yr = [],
          Vr = [],
          Hr = [],
          Sr = [],
          rr = [],
          fr = [],
          mr = [],
          Ar = [],
          Fr = [],
          wr = [],
          Xr = [],
          Gr = [],
          Tr = [],
          kr = [],
          ir = [],
          ar = [],
          lr = [],
          Nr = [],
          sr = [],
          xr = [],
          zr = [],
          Pr = [],
          gr = [],
          Jr = [],
          er = [],
          Kr = [],
          pr = [],
          Mr = [],
          or = [],
          jr = [],
          Ir = [],
          Er = [],
          Or = [],
          Br = [],
          hr = [],
          tr = [],
          Cr = [],
          qr = [],
          ur = [],
          cr = [],
          yr = [],
          Wr = [],
          Dr = [],
          Ur = [],
          Zr = [],
          nr = [],
          vr = [],
          Rr = [],
          dr = [],
          bf = [],
          Lf = [],
          Qf = [],
          Yf = [],
          Vf = [],
          Hf = [],
          Sf = [],
          rf = [],
          ff = [],
          mf = [],
          Af = [],
          Ff = [],
          wf = [],
          Xf = [],
          Gf = [],
          Tf = [],
          kf = [],
          af = [],
          lf = [],
          Nf = [],
          sf = [],
          xf = [],
          zf = [],
          Pf = [],
          gf = [],
          Jf = [],
          ef = [],
          Kf = [];
        return bb = class extends MV {
          get baseWeight() {
            return (0, gb.e)(this, Lb, "f")
          }
          set baseWeight(bb) {
            (0, gb.g)(this, Lb, bb, "f")
          }
          get baseWeightTexture() {
            return (0, gb.e)(this, Yb, "f")
          }
          set baseWeightTexture(bb) {
            (0, gb.g)(this, Yb, bb, "f")
          }
          get baseColor() {
            return (0, gb.e)(this, Vb, "f")
          }
          set baseColor(bb) {
            (0, gb.g)(this, Vb, bb, "f")
          }
          get baseColorTexture() {
            return (0, gb.e)(this, Sb, "f")
          }
          set baseColorTexture(bb) {
            (0, gb.g)(this, Sb, bb, "f")
          }
          get baseDiffuseRoughness() {
            return (0, gb.e)(this, rb, "f")
          }
          set baseDiffuseRoughness(bb) {
            (0, gb.g)(this, rb, bb, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, gb.e)(this, fb, "f")
          }
          set baseDiffuseRoughnessTexture(bb) {
            (0, gb.g)(this, fb, bb, "f")
          }
          get baseMetalness() {
            return (0, gb.e)(this, mb, "f")
          }
          set baseMetalness(bb) {
            (0, gb.g)(this, mb, bb, "f")
          }
          get baseMetalnessTexture() {
            return (0, gb.e)(this, Ab, "f")
          }
          set baseMetalnessTexture(bb) {
            (0, gb.g)(this, Ab, bb, "f")
          }
          get specularWeight() {
            return (0, gb.e)(this, Fb, "f")
          }
          set specularWeight(bb) {
            (0, gb.g)(this, Fb, bb, "f")
          }
          get specularWeightTexture() {
            return (0, gb.e)(this, wb, "f")
          }
          set specularWeightTexture(bb) {
            (0, gb.g)(this, wb, bb, "f")
          }
          get specularColor() {
            return (0, gb.e)(this, Xb, "f")
          }
          set specularColor(bb) {
            (0, gb.g)(this, Xb, bb, "f")
          }
          get specularColorTexture() {
            return (0, gb.e)(this, Gb, "f")
          }
          set specularColorTexture(bb) {
            (0, gb.g)(this, Gb, bb, "f")
          }
          get specularRoughness() {
            return (0, gb.e)(this, Tb, "f")
          }
          set specularRoughness(bb) {
            (0, gb.g)(this, Tb, bb, "f")
          }
          get specularRoughnessTexture() {
            return (0, gb.e)(this, kb, "f")
          }
          set specularRoughnessTexture(bb) {
            (0, gb.g)(this, kb, bb, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, gb.e)(this, ib, "f")
          }
          set specularRoughnessAnisotropy(bb) {
            (0, gb.g)(this, ib, bb, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, gb.e)(this, ab, "f")
          }
          set specularRoughnessAnisotropyTexture(bb) {
            (0, gb.g)(this, ab, bb, "f")
          }
          get specularIor() {
            return (0, gb.e)(this, lb, "f")
          }
          set specularIor(bb) {
            (0, gb.g)(this, lb, bb, "f")
          }
          get transmissionWeight() {
            return (0, gb.e)(this, Nb, "f")
          }
          set transmissionWeight(bb) {
            (0, gb.g)(this, Nb, bb, "f")
          }
          get transmissionWeightTexture() {
            return (0, gb.e)(this, sb, "f")
          }
          set transmissionWeightTexture(bb) {
            (0, gb.g)(this, sb, bb, "f")
          }
          get transmissionColor() {
            return (0, gb.e)(this, xb, "f")
          }
          set transmissionColor(bb) {
            (0, gb.g)(this, xb, bb, "f")
          }
          get transmissionColorTexture() {
            return (0, gb.e)(this, zb, "f")
          }
          set transmissionColorTexture(bb) {
            (0, gb.g)(this, zb, bb, "f")
          }
          get transmissionDepth() {
            return (0, gb.e)(this, Pb, "f")
          }
          set transmissionDepth(bb) {
            (0, gb.g)(this, Pb, bb, "f")
          }
          get transmissionDepthTexture() {
            return (0, gb.e)(this, Mb, "f")
          }
          set transmissionDepthTexture(bb) {
            (0, gb.g)(this, Mb, bb, "f")
          }
          get transmissionScatter() {
            return (0, gb.e)(this, ob, "f")
          }
          set transmissionScatter(bb) {
            (0, gb.g)(this, ob, bb, "f")
          }
          get transmissionScatterTexture() {
            return (0, gb.e)(this, jb, "f")
          }
          set transmissionScatterTexture(bb) {
            (0, gb.g)(this, jb, bb, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, gb.e)(this, Ib, "f")
          }
          set transmissionScatterAnisotropy(bb) {
            (0, gb.g)(this, Ib, bb, "f")
          }
          get transmissionDispersionScale() {
            return (0, gb.e)(this, Bb, "f")
          }
          set transmissionDispersionScale(bb) {
            (0, gb.g)(this, Bb, bb, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, gb.e)(this, Cb, "f")
          }
          set transmissionDispersionScaleTexture(bb) {
            (0, gb.g)(this, Cb, bb, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, gb.e)(this, qb, "f")
          }
          set transmissionDispersionAbbeNumber(bb) {
            (0, gb.g)(this, qb, bb, "f")
          }
          get subsurfaceWeight() {
            return (0, gb.e)(this, ub, "f")
          }
          set subsurfaceWeight(bb) {
            (0, gb.g)(this, ub, bb, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, gb.e)(this, cb, "f")
          }
          set subsurfaceWeightTexture(bb) {
            (0, gb.g)(this, cb, bb, "f")
          }
          get subsurfaceColor() {
            return (0, gb.e)(this, Db, "f")
          }
          set subsurfaceColor(bb) {
            (0, gb.g)(this, Db, bb, "f")
          }
          get subsurfaceColorTexture() {
            return (0, gb.e)(this, Zb, "f")
          }
          set subsurfaceColorTexture(bb) {
            (0, gb.g)(this, Zb, bb, "f")
          }
          get subsurfaceRadius() {
            return (0, gb.e)(this, db, "f")
          }
          set subsurfaceRadius(bb) {
            (0, gb.g)(this, db, bb, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, gb.e)(this, bL, "f")
          }
          set subsurfaceRadiusScale(bb) {
            (0, gb.g)(this, bL, bb, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, gb.e)(this, LL, "f")
          }
          set subsurfaceRadiusScaleTexture(bb) {
            (0, gb.g)(this, LL, bb, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, gb.e)(this, QL, "f")
          }
          set subsurfaceScatterAnisotropy(bb) {
            (0, gb.g)(this, QL, bb, "f")
          }
          get coatWeight() {
            return (0, gb.e)(this, YL, "f")
          }
          set coatWeight(bb) {
            (0, gb.g)(this, YL, bb, "f")
          }
          get coatWeightTexture() {
            return (0, gb.e)(this, VL, "f")
          }
          set coatWeightTexture(bb) {
            (0, gb.g)(this, VL, bb, "f")
          }
          get coatColor() {
            return (0, gb.e)(this, HL, "f")
          }
          set coatColor(bb) {
            (0, gb.g)(this, HL, bb, "f")
          }
          get coatColorTexture() {
            return (0, gb.e)(this, SL, "f")
          }
          set coatColorTexture(bb) {
            (0, gb.g)(this, SL, bb, "f")
          }
          get coatRoughness() {
            return (0, gb.e)(this, rL, "f")
          }
          set coatRoughness(bb) {
            (0, gb.g)(this, rL, bb, "f")
          }
          get coatRoughnessTexture() {
            return (0, gb.e)(this, fL, "f")
          }
          set coatRoughnessTexture(bb) {
            (0, gb.g)(this, fL, bb, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, gb.e)(this, mL, "f")
          }
          set coatRoughnessAnisotropy(bb) {
            (0, gb.g)(this, mL, bb, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, gb.e)(this, GL, "f")
          }
          set coatRoughnessAnisotropyTexture(bb) {
            (0, gb.g)(this, GL, bb, "f")
          }
          get coatIor() {
            return (0, gb.e)(this, TL, "f")
          }
          set coatIor(bb) {
            (0, gb.g)(this, TL, bb, "f")
          }
          get coatDarkening() {
            return (0, gb.e)(this, kL, "f")
          }
          set coatDarkening(bb) {
            (0, gb.g)(this, kL, bb, "f")
          }
          get coatDarkeningTexture() {
            return (0, gb.e)(this, iL, "f")
          }
          set coatDarkeningTexture(bb) {
            (0, gb.g)(this, iL, bb, "f")
          }
          get fuzzWeight() {
            return (0, gb.e)(this, aL, "f")
          }
          set fuzzWeight(bb) {
            (0, gb.g)(this, aL, bb, "f")
          }
          get fuzzWeightTexture() {
            return (0, gb.e)(this, lL, "f")
          }
          set fuzzWeightTexture(bb) {
            (0, gb.g)(this, lL, bb, "f")
          }
          get fuzzColor() {
            return (0, gb.e)(this, NL, "f")
          }
          set fuzzColor(bb) {
            (0, gb.g)(this, NL, bb, "f")
          }
          get fuzzColorTexture() {
            return (0, gb.e)(this, sL, "f")
          }
          set fuzzColorTexture(bb) {
            (0, gb.g)(this, sL, bb, "f")
          }
          get fuzzRoughness() {
            return (0, gb.e)(this, xL, "f")
          }
          set fuzzRoughness(bb) {
            (0, gb.g)(this, xL, bb, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, gb.e)(this, gL, "f")
          }
          set fuzzRoughnessTexture(bb) {
            (0, gb.g)(this, gL, bb, "f")
          }
          get geometryThinWalled() {
            return (0, gb.e)(this, JL, "f")
          }
          set geometryThinWalled(bb) {
            (0, gb.g)(this, JL, bb, "f")
          }
          get geometryNormalTexture() {
            return (0, gb.e)(this, eL, "f")
          }
          set geometryNormalTexture(bb) {
            (0, gb.g)(this, eL, bb, "f")
          }
          get geometryTangent() {
            return (0, gb.e)(this, KL, "f")
          }
          set geometryTangent(bb) {
            (0, gb.g)(this, KL, bb, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(bb) {
            this.geometryTangent = new hb.i(Math.cos(bb), Math.sin(bb))
          }
          get geometryTangentTexture() {
            return (0, gb.e)(this, pL, "f")
          }
          set geometryTangentTexture(bb) {
            (0, gb.g)(this, pL, bb, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, gb.e)(this, ML, "f")
          }
          set geometryCoatNormalTexture(bb) {
            (0, gb.g)(this, ML, bb, "f")
          }
          get geometryCoatTangent() {
            return (0, gb.e)(this, oL, "f")
          }
          set geometryCoatTangent(bb) {
            (0, gb.g)(this, oL, bb, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(bb) {
            this.geometryCoatTangent = new hb.i(Math.cos(bb), Math.sin(bb))
          }
          get geometryCoatTangentTexture() {
            return (0, gb.e)(this, jL, "f")
          }
          set geometryCoatTangentTexture(bb) {
            (0, gb.g)(this, jL, bb, "f")
          }
          get geometryOpacity() {
            return (0, gb.e)(this, IL, "f")
          }
          set geometryOpacity(bb) {
            (0, gb.g)(this, IL, bb, "f")
          }
          get geometryOpacityTexture() {
            return (0, gb.e)(this, EL, "f")
          }
          set geometryOpacityTexture(bb) {
            (0, gb.g)(this, EL, bb, "f")
          }
          get geometryThickness() {
            return (0, gb.e)(this, OL, "f")
          }
          set geometryThickness(bb) {
            (0, gb.g)(this, OL, bb, "f")
          }
          get geometryThicknessTexture() {
            return (0, gb.e)(this, BL, "f")
          }
          set geometryThicknessTexture(bb) {
            (0, gb.g)(this, BL, bb, "f")
          }
          get emissionLuminance() {
            return (0, gb.e)(this, hL, "f")
          }
          set emissionLuminance(bb) {
            (0, gb.g)(this, hL, bb, "f")
          }
          get emissionColor() {
            return (0, gb.e)(this, tL, "f")
          }
          set emissionColor(bb) {
            (0, gb.g)(this, tL, bb, "f")
          }
          get emissionColorTexture() {
            return (0, gb.e)(this, qL, "f")
          }
          set emissionColorTexture(bb) {
            (0, gb.g)(this, qL, bb, "f")
          }
          get thinFilmWeight() {
            return (0, gb.e)(this, cL, "f")
          }
          set thinFilmWeight(bb) {
            (0, gb.g)(this, cL, bb, "f")
          }
          get thinFilmWeightTexture() {
            return (0, gb.e)(this, UL, "f")
          }
          set thinFilmWeightTexture(bb) {
            (0, gb.g)(this, UL, bb, "f")
          }
          get thinFilmThickness() {
            return (0, gb.e)(this, ZL, "f")
          }
          set thinFilmThickness(bb) {
            (0, gb.g)(this, ZL, bb, "f")
          }
          get thinFilmThicknessMin() {
            return (0, gb.e)(this, RL, "f")
          }
          set thinFilmThicknessMin(bb) {
            (0, gb.g)(this, RL, bb, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, gb.e)(this, dL, "f")
          }
          set thinFilmThicknessTexture(bb) {
            (0, gb.g)(this, dL, bb, "f")
          }
          get thinFilmIor() {
            return (0, gb.e)(this, bQ, "f")
          }
          set thinFilmIor(bb) {
            (0, gb.g)(this, bQ, bb, "f")
          }
          get ambientOcclusionTexture() {
            return (0, gb.e)(this, LQ, "f")
          }
          set ambientOcclusionTexture(bb) {
            (0, gb.g)(this, LQ, bb, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(bb) {
            this._sssQuality !== bb && (this._sssQuality = bb, this.qHb(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(bb) {
            this._sssIrradianceTexture !== bb && (this._sssIrradianceTexture = bb, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(bb) {
            this._sssDepthTexture !== bb && (this._sssDepthTexture = bb, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, gb.e)(this, QQ, "f")
          }
          set directIntensity(bb) {
            (0, gb.g)(this, QQ, bb, "f")
          }
          get environmentIntensity() {
            return (0, gb.e)(this, YQ, "f")
          }
          set environmentIntensity(bb) {
            (0, gb.g)(this, YQ, bb, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, gb.e)(this, VQ, "f")
          }
          set useSpecularWeightFromTextureAlpha(bb) {
            (0, gb.g)(this, VQ, bb, "f")
          }
          get forceAlphaTest() {
            return (0, gb.e)(this, HQ, "f")
          }
          set forceAlphaTest(bb) {
            (0, gb.g)(this, HQ, bb, "f")
          }
          get alphaCutOff() {
            return (0, gb.e)(this, SQ, "f")
          }
          set alphaCutOff(bb) {
            (0, gb.g)(this, SQ, bb, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, gb.e)(this, rQ, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(bb) {
            (0, gb.g)(this, rQ, bb, "f")
          }
          get useAmbientInGrayScale() {
            return (0, gb.e)(this, fQ, "f")
          }
          set useAmbientInGrayScale(bb) {
            (0, gb.g)(this, fQ, bb, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Wb.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Hb.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(bb) {
            bb !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = bb ? Hb.c.LIGHTFALLOFF_PHYSICAL : Hb.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Hb.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(bb) {
            bb !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = bb ? Hb.c.LIGHTFALLOFF_GLTF : Hb.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, gb.e)(this, mQ, "f")
          }
          set useObjectSpaceNormalMap(bb) {
            (0, gb.g)(this, mQ, bb, "f")
          }
          get useParallax() {
            return (0, gb.e)(this, AQ, "f")
          }
          set useParallax(bb) {
            (0, gb.g)(this, AQ, bb, "f")
          }
          get useParallaxOcclusion() {
            return (0, gb.e)(this, FQ, "f")
          }
          set useParallaxOcclusion(bb) {
            (0, gb.g)(this, FQ, bb, "f")
          }
          get parallaxScaleBias() {
            return (0, gb.e)(this, wQ, "f")
          }
          set parallaxScaleBias(bb) {
            (0, gb.g)(this, wQ, bb, "f")
          }
          get disableLighting() {
            return (0, gb.e)(this, XQ, "f")
          }
          set disableLighting(bb) {
            (0, gb.g)(this, XQ, bb, "f")
          }
          get forceIrradianceInFragment() {
            return (0, gb.e)(this, GQ, "f")
          }
          set forceIrradianceInFragment(bb) {
            (0, gb.g)(this, GQ, bb, "f")
          }
          get maxSimultaneousLights() {
            return (0, gb.e)(this, TQ, "f")
          }
          set maxSimultaneousLights(bb) {
            (0, gb.g)(this, TQ, bb, "f")
          }
          get invertNormalMapX() {
            return (0, gb.e)(this, kQ, "f")
          }
          set invertNormalMapX(bb) {
            (0, gb.g)(this, kQ, bb, "f")
          }
          get invertNormalMapY() {
            return (0, gb.e)(this, iQ, "f")
          }
          set invertNormalMapY(bb) {
            (0, gb.g)(this, iQ, bb, "f")
          }
          get twoSidedLighting() {
            return (0, gb.e)(this, aQ, "f")
          }
          set twoSidedLighting(bb) {
            (0, gb.g)(this, aQ, bb, "f")
          }
          get useAlphaFresnel() {
            return (0, gb.e)(this, lQ, "f")
          }
          set useAlphaFresnel(bb) {
            (0, gb.g)(this, lQ, bb, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, gb.e)(this, NQ, "f")
          }
          set useLinearAlphaFresnel(bb) {
            (0, gb.g)(this, NQ, bb, "f")
          }
          get environmentBRDFTexture() {
            return (0, gb.e)(this, sQ, "f")
          }
          set environmentBRDFTexture(bb) {
            (0, gb.g)(this, sQ, bb, "f")
          }
          get forceNormalForward() {
            return (0, gb.e)(this, xQ, "f")
          }
          set forceNormalForward(bb) {
            (0, gb.g)(this, xQ, bb, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, gb.e)(this, zQ, "f")
          }
          set enableSpecularAntiAliasing(bb) {
            (0, gb.g)(this, zQ, bb, "f")
          }
          get useHorizonOcclusion() {
            return (0, gb.e)(this, PQ, "f")
          }
          set useHorizonOcclusion(bb) {
            (0, gb.g)(this, PQ, bb, "f")
          }
          get useRadianceOcclusion() {
            return (0, gb.e)(this, gQ, "f")
          }
          set useRadianceOcclusion(bb) {
            (0, gb.g)(this, gQ, bb, "f")
          }
          get unlit() {
            return (0, gb.e)(this, JQ, "f")
          }
          set unlit(bb) {
            (0, gb.g)(this, JQ, bb, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, gb.e)(this, eQ, "f")
          }
          set applyDecalMapAfterDetailMap(bb) {
            (0, gb.g)(this, eQ, bb, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(bb) {
            this._backgroundRefractionTexture = bb, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(bb) {
            this._refractionHighQualityBlur !== bb && (this._refractionHighQualityBlur = bb, this.qHb(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(bb) {
            this._realTimeFiltering = bb, this.qHb(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(bb) {
            this._realTimeFilteringQuality = bb, this.qHb(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(bb) {
            this._fuzzSampleNumber = bb, this.qHb(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, gb.e)(this, KQ, "f")
          }
          set debugMode(bb) {
            (0, gb.g)(this, KQ, bb, "f")
          }
          constructor(Qb, Jb) {
            super(Qb, Jb, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || bb.ForceGLSL), Lb.set(this, ((0, gb.l)(this, oV), (0, gb.l)(this, jV, void 0))), this._baseWeight = ((0, gb.l)(this, IV), new WL("base_weight", 1, "vBaseWeight", 1)), Yb.set(this, (0, gb.l)(this, EV, void 0)), this._baseWeightTexture = ((0, gb.l)(this, OV), new DL("base_weight", "baseWeight", "BASE_WEIGHT")), Vb.set(this, (0, gb.l)(this, BV, void 0)), this._baseColor = ((0, gb.l)(this, hV), new WL("base_color", Wb.c.White(), "vBaseColor", 4)), Sb.set(this, (0, gb.l)(this, tV, void 0)), this._baseColorTexture = ((0, gb.l)(this, CV), new DL("base_color", "baseColor", "BASE_COLOR")), rb.set(this, (0, gb.l)(this, qV, void 0)), this._baseDiffuseRoughness = ((0, gb.l)(this, uV), new WL("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), fb.set(this, (0, gb.l)(this, cV, void 0)), this._baseDiffuseRoughnessTexture = ((0, gb.l)(this, yV), new DL("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), mb.set(this, (0, gb.l)(this, WV, void 0)), this._baseMetalness = ((0, gb.l)(this, DV), new WL("base_metalness", 0, "vReflectanceInfo", 4, 0)), Ab.set(this, (0, gb.l)(this, UV, void 0)), this._baseMetalnessTexture = ((0, gb.l)(this, ZV), new DL("base_metalness", "baseMetalness", "BASE_METALNESS")), Fb.set(this, (0, gb.l)(this, nV, void 0)), this._specularWeight = ((0, gb.l)(this, vV), new WL("specular_weight", 1, "vReflectanceInfo", 4, 3)), wb.set(this, (0, gb.l)(this, RV, void 0)), this._specularWeightTexture = ((0, gb.l)(this, dV), new DL("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), Xb.set(this, (0, gb.l)(this, bH, void 0)), this._specularColor = ((0, gb.l)(this, LH), new WL("specular_color", Wb.c.White(), "vSpecularColor", 4)), Gb.set(this, (0, gb.l)(this, QH, void 0)), this._specularColorTexture = ((0, gb.l)(this, YH), new DL("specular_color", "specularColor", "SPECULAR_COLOR")), Tb.set(this, (0, gb.l)(this, VH, void 0)), this._specularRoughness = ((0, gb.l)(this, HH), new WL("specular_roughness", .3, "vReflectanceInfo", 4, 1)), kb.set(this, (0, gb.l)(this, SH, void 0)), this._specularRoughnessTexture = ((0, gb.l)(this, rH), new DL("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), ib.set(this, (0, gb.l)(this, fH, void 0)), this._specularRoughnessAnisotropy = ((0, gb.l)(this, mH), new WL("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), ab.set(this, (0, gb.l)(this, AH, void 0)), this._specularRoughnessAnisotropyTexture = ((0, gb.l)(this, FH), new DL("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), lb.set(this, (0, gb.l)(this, wH, void 0)), this._specularIor = ((0, gb.l)(this, XH), new WL("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), Nb.set(this, (0, gb.l)(this, GH, void 0)), this._transmissionWeight = ((0, gb.l)(this, TH), new WL("transmission_weight", 0, "vTransmissionWeight", 1)), sb.set(this, (0, gb.l)(this, kH, void 0)), this._transmissionWeightTexture = ((0, gb.l)(this, iH), new DL("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), xb.set(this, (0, gb.l)(this, aH, void 0)), this._transmissionColor = ((0, gb.l)(this, lH), new WL("transmission_color", Wb.c.White(), "vTransmissionColor", 3, 0)), zb.set(this, (0, gb.l)(this, NH, void 0)), this._transmissionColorTexture = ((0, gb.l)(this, sH), new DL("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Pb.set(this, (0, gb.l)(this, xH, void 0)), this._transmissionDepth = ((0, gb.l)(this, zH), new WL("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Mb.set(this, (0, gb.l)(this, PH, void 0)), this._transmissionDepthTexture = ((0, gb.l)(this, gH), new DL("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), ob.set(this, (0, gb.l)(this, JH, void 0)), this._transmissionScatter = ((0, gb.l)(this, eH), new WL("transmission_scatter", Wb.c.Black(), "vTransmissionScatter", 3, 0)), jb.set(this, (0, gb.l)(this, KH, void 0)), this._transmissionScatterTexture = ((0, gb.l)(this, pH), new DL("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), Ib.set(this, (0, gb.l)(this, MH, void 0)), this._transmissionScatterAnisotropy = ((0, gb.l)(this, oH), new WL("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), Bb.set(this, (0, gb.l)(this, jH, void 0)), this._transmissionDispersionScale = ((0, gb.l)(this, IH), new WL("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Cb.set(this, (0, gb.l)(this, EH, void 0)), this._transmissionDispersionScaleTexture = ((0, gb.l)(this, OH), new DL("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), qb.set(this, (0, gb.l)(this, BH, void 0)), this._transmissionDispersionAbbeNumber = ((0, gb.l)(this, hH), new WL("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), ub.set(this, (0, gb.l)(this, tH, void 0)), this._subsurfaceWeight = ((0, gb.l)(this, CH), new WL("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), cb.set(this, (0, gb.l)(this, qH, void 0)), this._subsurfaceWeightTexture = ((0, gb.l)(this, uH), new DL("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Db.set(this, (0, gb.l)(this, cH, void 0)), this._subsurfaceColor = ((0, gb.l)(this, yH), new WL("subsurface_color", new Wb.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), Zb.set(this, (0, gb.l)(this, WH, void 0)), this._subsurfaceColorTexture = ((0, gb.l)(this, DH), new DL("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), db.set(this, (0, gb.l)(this, UH, void 0)), this._subsurfaceRadius = ((0, gb.l)(this, ZH), new WL("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), bL.set(this, (0, gb.l)(this, nH, void 0)), this._subsurfaceRadiusScale = ((0, gb.l)(this, vH), new WL("subsurface_radius_scale", new Wb.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), LL.set(this, (0, gb.l)(this, RH, void 0)), this._subsurfaceRadiusScaleTexture = ((0, gb.l)(this, dH), new DL("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), QL.set(this, (0, gb.l)(this, bS, void 0)), this._subsurfaceScatterAnisotropy = ((0, gb.l)(this, LS), new WL("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), YL.set(this, (0, gb.l)(this, QS, void 0)), this._coatWeight = ((0, gb.l)(this, YS), new WL("coat_weight", 0, "vCoatWeight", 1, 0)), VL.set(this, (0, gb.l)(this, VS, void 0)), this._coatWeightTexture = ((0, gb.l)(this, HS), new DL("coat_weight", "coatWeight", "COAT_WEIGHT")), HL.set(this, (0, gb.l)(this, SS, void 0)), this._coatColor = ((0, gb.l)(this, rS), new WL("coat_color", Wb.c.White(), "vCoatColor", 3, 0)), SL.set(this, (0, gb.l)(this, fS, void 0)), this._coatColorTexture = ((0, gb.l)(this, mS), new DL("coat_color", "coatColor", "COAT_COLOR")), rL.set(this, (0, gb.l)(this, AS, void 0)), this._coatRoughness = ((0, gb.l)(this, FS), new WL("coat_roughness", 0, "vCoatRoughness", 1, 0)), fL.set(this, (0, gb.l)(this, wS, void 0)), this._coatRoughnessTexture = ((0, gb.l)(this, XS), new DL("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), mL.set(this, (0, gb.l)(this, GS, void 0)), this._coatRoughnessAnisotropy = ((0, gb.l)(this, TS), new WL("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), GL.set(this, (0, gb.l)(this, kS, void 0)), this._coatRoughnessAnisotropyTexture = ((0, gb.l)(this, iS), new DL("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), TL.set(this, (0, gb.l)(this, aS, void 0)), this._coatIor = ((0, gb.l)(this, lS), new WL("coat_ior", 1.5, "vCoatIor", 1, 0)), kL.set(this, (0, gb.l)(this, NS, void 0)), this._coatDarkening = ((0, gb.l)(this, sS), new WL("coat_darkening", 1, "vCoatDarkening", 1, 0)), iL.set(this, (0, gb.l)(this, xS, void 0)), this._coatDarkeningTexture = ((0, gb.l)(this, zS), new DL("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, aL.set(this, (0, gb.l)(this, PS, void 0)), this._fuzzWeight = ((0, gb.l)(this, gS), new WL("fuzz_weight", 0, "vFuzzWeight", 1, 0)), lL.set(this, (0, gb.l)(this, JS, void 0)), this._fuzzWeightTexture = ((0, gb.l)(this, eS), new DL("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), NL.set(this, (0, gb.l)(this, KS, void 0)), this._fuzzColor = ((0, gb.l)(this, pS), new WL("fuzz_color", Wb.c.White(), "vFuzzColor", 3, 0)), sL.set(this, (0, gb.l)(this, MS, void 0)), this._fuzzColorTexture = ((0, gb.l)(this, oS), new DL("fuzz_color", "fuzzColor", "FUZZ_COLOR")), xL.set(this, (0, gb.l)(this, jS, void 0)), this._fuzzRoughness = ((0, gb.l)(this, IS), new WL("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), gL.set(this, (0, gb.l)(this, ES, void 0)), this._fuzzRoughnessTexture = ((0, gb.l)(this, OS), new DL("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), JL.set(this, (0, gb.l)(this, BS, void 0)), this._geometryThinWalled = ((0, gb.l)(this, hS), new WL("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), eL.set(this, (0, gb.l)(this, tS, void 0)), this._geometryNormalTexture = ((0, gb.l)(this, CS), new DL("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), KL.set(this, (0, gb.l)(this, qS, void 0)), this._geometryTangent = ((0, gb.l)(this, uS), new WL("geometry_tangent", new hb.i(1, 0), "vSpecularAnisotropy", 3, 0)), pL.set(this, (0, gb.l)(this, cS, void 0)), this._geometryTangentTexture = ((0, gb.l)(this, yS), new DL("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), ML.set(this, (0, gb.l)(this, WS, void 0)), this._geometryCoatNormalTexture = ((0, gb.l)(this, DS), new DL("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), oL.set(this, (0, gb.l)(this, US, void 0)), this._geometryCoatTangent = ((0, gb.l)(this, ZS), new WL("geometry_coat_tangent", new hb.i(1, 0), "vGeometryCoatTangent", 2, 0)), jL.set(this, (0, gb.l)(this, nS, void 0)), this._geometryCoatTangentTexture = ((0, gb.l)(this, vS), new DL("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), IL.set(this, (0, gb.l)(this, RS, void 0)), this._geometryOpacity = ((0, gb.l)(this, dS), new WL("geometry_opacity", 1, "vBaseColor", 4, 3)), EL.set(this, (0, gb.l)(this, br, void 0)), this._geometryOpacityTexture = ((0, gb.l)(this, Lr), new DL("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), OL.set(this, (0, gb.l)(this, Qr, void 0)), this._geometryThickness = ((0, gb.l)(this, Yr), new WL("geometry_thickness", 0, "vGeometryThickness", 1, 0)), BL.set(this, (0, gb.l)(this, Vr, void 0)), this._geometryThicknessTexture = ((0, gb.l)(this, Hr), new DL("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), hL.set(this, (0, gb.l)(this, Sr, void 0)), this._emissionLuminance = ((0, gb.l)(this, rr), new WL("emission_luminance", 1, "vLightingIntensity", 4, 1)), tL.set(this, (0, gb.l)(this, fr, void 0)), this._emissionColor = ((0, gb.l)(this, mr), new WL("emission_color", Wb.c.Black(), "vEmissionColor", 3)), qL.set(this, (0, gb.l)(this, Ar, void 0)), this._emissionColorTexture = ((0, gb.l)(this, Fr), new DL("emission_color", "emissionColor", "EMISSION_COLOR")), cL.set(this, (0, gb.l)(this, wr, void 0)), this._thinFilmWeight = ((0, gb.l)(this, Xr), new WL("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), UL.set(this, (0, gb.l)(this, Gr, void 0)), this._thinFilmWeightTexture = ((0, gb.l)(this, Tr), new DL("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), ZL.set(this, (0, gb.l)(this, kr, void 0)), this._thinFilmThickness = ((0, gb.l)(this, ir), new WL("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), RL.set(this, (0, gb.l)(this, ar, void 0)), this._thinFilmThicknessMin = ((0, gb.l)(this, lr), new WL("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), dL.set(this, (0, gb.l)(this, Nr, void 0)), this._thinFilmThicknessTexture = ((0, gb.l)(this, sr), new DL("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), bQ.set(this, (0, gb.l)(this, xr, void 0)), this._thinFilmIor = ((0, gb.l)(this, zr), new WL("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), LQ.set(this, (0, gb.l)(this, Pr, void 0)), this._ambientOcclusionTexture = ((0, gb.l)(this, gr), new DL("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = bb.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, QQ.set(this, (0, gb.l)(this, Jr, 1)), YQ.set(this, ((0, gb.l)(this, er), (0, gb.l)(this, Kr, 1))), VQ.set(this, ((0, gb.l)(this, pr), (0, gb.l)(this, Mr, !1))), HQ.set(this, ((0, gb.l)(this, or), (0, gb.l)(this, jr, !1))), SQ.set(this, ((0, gb.l)(this, Ir), (0, gb.l)(this, Er, .4))), rQ.set(this, ((0, gb.l)(this, Or), (0, gb.l)(this, Br, !1))), fQ.set(this, ((0, gb.l)(this, hr), (0, gb.l)(this, tr, !1))), mQ.set(this, ((0, gb.l)(this, Cr), (0, gb.l)(this, qr, !1))), AQ.set(this, ((0, gb.l)(this, ur), (0, gb.l)(this, cr, !1))), FQ.set(this, ((0, gb.l)(this, yr), (0, gb.l)(this, Wr, !1))), wQ.set(this, ((0, gb.l)(this, Dr), (0, gb.l)(this, Ur, .05))), XQ.set(this, ((0, gb.l)(this, Zr), (0, gb.l)(this, nr, !1))), GQ.set(this, ((0, gb.l)(this, vr), (0, gb.l)(this, Rr, !1))), TQ.set(this, ((0, gb.l)(this, dr), (0, gb.l)(this, bf, 4))), kQ.set(this, ((0, gb.l)(this, Lf), (0, gb.l)(this, Qf, !1))), iQ.set(this, ((0, gb.l)(this, Yf), (0, gb.l)(this, Vf, !1))), aQ.set(this, ((0, gb.l)(this, Hf), (0, gb.l)(this, Sf, !1))), lQ.set(this, ((0, gb.l)(this, rf), (0, gb.l)(this, ff, !1))), NQ.set(this, ((0, gb.l)(this, mf), (0, gb.l)(this, Af, !1))), sQ.set(this, ((0, gb.l)(this, Ff), (0, gb.l)(this, wf, null))), xQ.set(this, ((0, gb.l)(this, Xf), (0, gb.l)(this, Gf, !1))), zQ.set(this, ((0, gb.l)(this, Tf), (0, gb.l)(this, kf, !1))), PQ.set(this, ((0, gb.l)(this, af), (0, gb.l)(this, lf, !0))), gQ.set(this, ((0, gb.l)(this, Nf), (0, gb.l)(this, sf, !0))), JQ.set(this, ((0, gb.l)(this, xf), (0, gb.l)(this, zf, !1))), eQ.set(this, ((0, gb.l)(this, Pf), (0, gb.l)(this, gf, !1))), this._lightingInfos = ((0, gb.l)(this, Jf), new hb.m(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Hb.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Kb.f(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, KQ.set(this, (0, gb.l)(this, ef, 0)), this.debugLimit = ((0, gb.l)(this, Kf), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Hb.c.MATERIAL_OPAQUE, this.N_() && !this.N_()?.MG().isWebGPU && this.N_().MG().ST < 2 && eb.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), bb._noiseTextures[this.N_().uniqueId] || (bb._noiseTextures[this.N_().uniqueId] = new pb.f(PL.g.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.N_(), !1, !0, 1), this.N_().x_.addOnce((() => {
              bb._noiseTextures[this.N_().uniqueId]?.dispose(), delete bb._noiseTextures[this.N_().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), nb.c.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), nb.c.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Ob(this.N_()), this._environmentFuzzBRDFTexture = Eb(this.N_()), this.prePassConfiguration = new yb.d, this._propertyList = {};
            for (const bb of Object.getOwnPropertyNames(this)) {
              const Lb = this[bb];
              Lb instanceof WL && (this._propertyList[bb] = Lb)
            }
            Object.keys(this._propertyList).forEach((bb => {
              const Lb = this._propertyList[bb];
              let Qb = this._uniformsList[Lb.targetUniformName];
              Qb ? Qb.numComponents !== Lb.targetUniformComponentNum ? eb.d.Error(`Uniform ${Lb.targetUniformName} already exists of size ${Qb.numComponents}, but trying to set it to ${Lb.targetUniformComponentNum}.`) : Qb.requiredDefine !== Lb.requiredDefine && (Qb.requiredDefine = void 0) : (Qb = new yL(Lb.targetUniformName, Lb.targetUniformComponentNum), Qb.requiredDefine = Lb.requiredDefine, this._uniformsList[Lb.targetUniformName] = Qb), "" === Qb.firstLinkedKey && (Qb.firstLinkedKey = Lb.name), Qb.linkedProperties[Lb.name] = Lb
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const bb of Object.getOwnPropertyNames(this)) {
              const Lb = this[bb];
              Lb instanceof DL && (this._samplersList[bb] = Lb)
            }
            for (const bb in this._samplersList) {
              const Lb = this._samplersList[bb].textureDefine;
              this._samplerDefines[Lb] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Lb + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Lb + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(nb.c.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(nb.c.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(bb) {
            this._transparencyMode !== bb && (this._transparencyMode = bb, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== Hb.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(bb) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(bb)
          }
          clone(Lb) {
            let Qb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Vb = zL.b.Clone((() => new bb(Lb, this.N_())), this, {
              cloneTexturesOnlyOnce: Qb
            });
            return Vb.id = Lb, Vb.name = Lb, this.stencil.copyTo(Vb.stencil), this._clonePlugins(Vb, Yb), Vb
          }
          serialize() {
            const bb = super.serialize();
            return bb.customType = "BABYLON.OpenPBRMaterial", bb
          }
          static Parse(Lb, Qb, Yb) {
            const Vb = zL.b.Parse((() => new bb(Lb.name, Qb)), Lb, Qb, Yb);
            return Lb.stencil && Vb.stencil.parse(Lb.stencil, Qb, Yb), Hb.c._ParsePlugins(Lb, Vb, Qb, Yb), Vb
          }
          forceCompilation(bb, Lb, Qb) {
            const Yb = {
              clipPlane: !1,
              useInstances: !1,
              ...Qb
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const Qb = new nL({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                Vb = this._prepareEffect(bb, bb, Qb, void 0, void 0, Yb.useInstances, Yb.clipPlane);
              this._onEffectCreatedObservable && (uL.effect = Vb, uL.subMesh = null, this._onEffectCreatedObservable.notifyObservers(uL)), Vb.isReady() ? Lb && Lb(this) : Vb.onCompileObservable.add((() => {
                Lb && Lb(this)
              }))
            })()
          }
          isReadyForSubMesh(Lb, Qb, Yb) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Vb = Qb._drawWrapper;
            if (Vb.effect && this.isFrozen && Vb._wasPreviouslyReady && Vb._wasPreviouslyUsingInstances === Yb) return !0;
            Qb.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Qb.materialDefines = new nL({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Hb = Qb.materialDefines;
            if (this._isReadyForSubMesh(Qb)) return !0;
            const Sb = this.N_(),
              rb = Sb.MG();
            if (Hb._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Sb.texturesEnabled)) {
              for (const bb in this._samplersList) {
                const Lb = this._samplersList[bb];
                if (Lb.value && !Lb.value.isReadyOrNotBlocking()) return !1
              }
              const Lb = this._getRadianceTexture();
              if (Lb && nb.c.ReflectionTextureEnabled) {
                if (!Lb.isReadyOrNotBlocking()) return !1;
                if (Lb.irradianceTexture) {
                  if (!Lb.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Lb.sphericalPolynomial && Lb.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && nb.c.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && nb.c.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && nb.c.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (bb._noiseTextures[Sb.uniqueId] && !bb._noiseTextures[Sb.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Hb, this._eventInfo.subMesh = Qb, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Hb._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Hb.AREALIGHTUSED)
              for (let bb = 0; bb < Lb.lightSources.length; bb++)
                if (!Lb.lightSources[bb]._isReady()) return !1;
            if (rb.getCaps().standardDerivatives || Lb.isVerticesDataPresent(tb.j.NormalKind) || (Lb.createNormals(!0), eb.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Lb.name)), !(0, Rb.c)(Sb, Lb, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const fb = Qb.effect,
              mb = Hb._areLightsDisposed,
              Ab = this._prepareEffect(Lb, Qb.getRenderingMesh(), Hb, this.onCompiled, this.onError, Yb, null);
            let Fb = !1;
            if (Ab)
              if (this._onEffectCreatedObservable && (uL.effect = Ab, uL.subMesh = Qb, this._onEffectCreatedObservable.notifyObservers(uL)), this.allowShaderHotSwapping && fb && !Ab.isReady()) {
                if (Hb.markAsUnprocessed(), Fb = this.isFrozen, mb) return Hb._areLightsDisposed = !0, !1
              } else Sb.resetCachedMaterial(), Qb.setEffect(Ab, Hb, this._materialContext);
            return !(!Qb.effect || !Qb.effect.isReady()) && (Hb._renderId = Sb.getRenderId(), Vb._wasPreviouslyReady = !Fb, Vb._wasPreviouslyUsingInstances = !!Yb, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const bb = this._uniformBuffer;
            bb.addUniform("vTangentSpaceParams", 2), bb.addUniform("vLightingIntensity", 4), bb.addUniform("pointSize", 1), bb.addUniform("vDebugMode", 2), bb.addUniform("renderTargetSize", 2), bb.addUniform("cameraInfo", 4), bb.addUniform("vTextureRepetitionHexTilingParams", 4), bb.addUniform("backgroundRefractionMatrix", 16), bb.addUniform("vBackgroundRefractionInfos", 3), (0, Rb.qb)(bb, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Lb => {
              bb.addUniform(Lb.name, Lb.numComponents)
            })), Object.values(this._samplersList).forEach((Lb => {
              bb.addUniform(Lb.samplerInfoName, 2), bb.addUniform(Lb.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(bb, Lb, Qb, Yb) {
            if (0 === this.geometryThickness) bb.updateFloat("vGeometryThickness", 0);
            else {
              Yb.getRenderingMesh().getWorldMatrix().decompose(hb.h.jG[0]);
              const Lb = Math.max(Math.abs(hb.h.jG[0].x), Math.abs(hb.h.jG[0].y), Math.abs(hb.h.jG[0].z));
              bb.updateFloat("vGeometryThickness", this.geometryThickness * Lb)
            }
          }
          bindForSubMesh(Lb, Qb, Yb) {
            const Vb = this.N_(),
              Hb = Yb.materialDefines;
            if (!Hb) return;
            const Sb = Yb.effect;
            if (!Sb) return;
            this._activeEffect = Sb, Qb.getMeshUniformBuffer().bindToEffect(Sb, "Mesh"), Qb.transferToEffect(Lb);
            const rb = Vb.MG();
            this._uniformBuffer.bindToEffect(Sb, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Vb, Qb, Lb, this.isFrozen), XL.e.Bind(rb.currentRenderPassId, this._activeEffect, Qb, Lb, this);
            const fb = Vb.activeCamera;
            fb ? this._uniformBuffer.updateFloat4("cameraInfo", fb.minZ, fb.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const mb = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", mb[0], mb[1], mb[2], mb[3]), this._eventInfo.subMesh = Yb, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Hb.OBJECTSPACE_NORMALMAP && (Lb.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Ab = this._mustRebind(Vb, Sb, Yb, Qb.visibility),
              Fb = rb._features.needToAlwaysBindUniformBuffers;
            (0, Rb.g)(Qb, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, FL.e)(this._activeEffect, this._vertexPullingMetadata);
            const wb = this._uniformBuffer;
            if (Ab) {
              this.bindViewProjection(Sb);
              const Lb = this._getRadianceTexture();
              if (!wb.useUbo || !this.isFrozen || !wb.isSync || Yb._drawWrapper._forceRebindOnNextCall) {
                if (Vb.texturesEnabled) {
                  for (const bb in this._samplersList) {
                    const Lb = this._samplersList[bb];
                    Lb.value && (wb.updateFloat2(Lb.samplerInfoName, Lb.value.coordinatesIndex, Lb.value.level), (0, Rb.B)(Lb.value, wb, Lb.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (Vb._mirroredCameraPosition ? wb.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : wb.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Rb.n)(Vb, Hb, wb, Wb.c.White(), Lb, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && wb.updateFloat("pointSize", this.pointSize);
                const bb = this._uniformsArray;
                for (let Lb = 0, Qb = bb.length; Lb < Qb; Lb++) {
                  const Qb = bb[Lb];
                  (void 0 === Qb.requiredDefine || Hb[Qb.requiredDefine]) && (4 === Qb.numComponents ? (Qb.populateVectorFromLinkedProperties(hb.h.Vector4[0]), wb.updateVector4(Qb.name, hb.h.Vector4[0])) : 3 === Qb.numComponents ? (Qb.populateVectorFromLinkedProperties(hb.h.jG[0]), wb.updateVector3(Qb.name, hb.h.jG[0])) : 2 === Qb.numComponents ? (Qb.populateVectorFromLinkedProperties(hb.h.Vector2[0]), wb.updateFloat2(Qb.name, hb.h.Vector2[0].x, hb.h.Vector2[0].y)) : 1 === Qb.numComponents && wb.updateFloat(Qb.name, Qb.linkedProperties[Qb.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * Vb.environmentIntensity, this._lightingInfos.w = 1, wb.updateVector4("vLightingIntensity", this._lightingInfos), wb.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (Vb.texturesEnabled) {
                for (const bb in this._samplersList) {
                  const Lb = this._samplersList[bb];
                  Lb.value && wb.setTexture(Lb.samplerName, Lb.value)
                }
                if ((0, Rb.p)(Vb, Hb, wb, Lb, this.realTimeFiltering), Hb.ENVIRONMENTBRDF && wb.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Hb.FUZZENVIRONMENTBRDF && wb.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Hb.REFRACTED_BACKGROUND && (wb.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), wb.OYb("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), hb.h.jG[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), wb.updateVector3("vBackgroundRefractionInfos", hb.h.jG[1])), (Hb.ANISOTROPIC || Hb.FUZZ || Hb.REFRACTED_BACKGROUND || Hb.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && wb.setTexture("blueNoiseSampler", bb._noiseTextures[this.N_().uniqueId]), Hb.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const bb = this.sssIrradianceTexture.getSize().width,
                    Lb = this.sssIrradianceTexture.getSize().height;
                  wb.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), wb.setTexture("sceneDepthSampler", this.sssDepthTexture), wb.updateFloat2("renderTargetSize", bb, Lb)
                }
              }
              this.N_().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Qb) && this.N_().depthPeelingRenderer.bind(Sb), this._eventInfo.subMesh = Yb, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, AL.e)(this._activeEffect, this, Vb), this.bindEyePosition(Sb)
            } else Fb && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, Vb, Vb.MG(), Yb), !Ab && this.isFrozen && !Fb || !Vb.lightsEnabled || this._disableLighting || (0, Rb.q)(Vb, Qb, this._activeEffect, Hb, this._maxSimultaneousLights), !Ab && this.isFrozen || (this.bindView(Sb), (0, Rb.k)(Vb, Qb, this._activeEffect, !0), Hb.NUM_MORPH_INFLUENCERS && (0, Rb.u)(Qb, this._activeEffect), Hb.BAKED_VERTEX_ANIMATION_TEXTURE && Qb.bakedVertexAnimationManager?.bind(Sb, Hb.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Rb.r)(Hb, this._activeEffect, Vb)), this._afterBind(Qb, this._activeEffect, Yb), wb.update()
          }
          getAnimatables() {
            const bb = super.getAnimatables();
            for (const Lb in this._samplersList) {
              const Qb = this._samplersList[Lb];
              Qb.value && Qb.value.animations && Qb.value.animations.length > 0 && bb.push(Qb.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && bb.push(this._radianceTexture), bb
          }
          getActiveTextures() {
            const bb = super.getActiveTextures();
            for (const Lb in this._samplersList) {
              const Qb = this._samplersList[Lb];
              Qb.value && bb.push(Qb.value)
            }
            return this._radianceTexture && bb.push(this._radianceTexture), bb
          }
          hasTexture(bb) {
            if (super.hasTexture(bb)) return !0;
            for (const Lb in this._samplersList) {
              if (this._samplersList[Lb].value === bb) return !0
            }
            return this._radianceTexture === bb
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(bb, Lb) {
            if (this._breakShaderLoadedCheck = !0, Lb) {
              this._environmentBRDFTexture && this.N_().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.N_().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const bb in this._samplersList) {
                const Lb = this._samplersList[bb];
                Lb.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(bb, Lb)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.N_().environmentTexture
          }
          _prepareEffect(Lb, Qb, Yb) {
            let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Lb, Qb, Yb, Sb, rb), !Yb.isDirty) return null;
            Yb.markAsProcessed();
            const fb = this.N_().MG(),
              mb = new vb.b;
            let Ab = 0;
            Yb.USESPHERICALINVERTEX && mb.addFallback(Ab++, "USESPHERICALINVERTEX"), Yb.FOG && mb.addFallback(Ab, "FOG"), Yb.SPECULARAA && mb.addFallback(Ab, "SPECULARAA"), Yb.POINTSIZE && mb.addFallback(Ab, "POINTSIZE"), Yb.LOGARITHMICDEPTH && mb.addFallback(Ab, "LOGARITHMICDEPTH"), Yb.PARALLAX && mb.addFallback(Ab, "PARALLAX"), Yb.PARALLAX_RHS && mb.addFallback(Ab, "PARALLAX_RHS"), Yb.PARALLAXOCCLUSION && mb.addFallback(Ab++, "PARALLAXOCCLUSION"), Yb.ENVIRONMENTBRDF && mb.addFallback(Ab++, "ENVIRONMENTBRDF"), Yb.TANGENT && mb.addFallback(Ab++, "TANGENT"), Ab = (0, Rb.D)(Yb, mb, this._maxSimultaneousLights, Ab), Yb.SPECULARTERM && mb.addFallback(Ab++, "SPECULARTERM"), Yb.USESPHERICALFROMREFLECTIONMAP && mb.addFallback(Ab++, "USESPHERICALFROMREFLECTIONMAP"), Yb.USEIRRADIANCEMAP && mb.addFallback(Ab++, "USEIRRADIANCEMAP"), Yb.NORMAL && mb.addFallback(Ab++, "NORMAL"), Yb.VERTEXCOLOR && mb.addFallback(Ab++, "VERTEXCOLOR"), Yb.MORPHTARGETS && mb.addFallback(Ab++, "MORPHTARGETS"), Yb.MULTIVIEW && mb.addFallback(0, "MULTIVIEW");
            const Fb = [tb.j.PositionKind];
            Yb.NORMAL && Fb.push(tb.j.NormalKind), Yb.TANGENT && Fb.push(tb.j.TangentKind);
            for (let bb = 1; bb <= 6; ++bb) Yb["UV" + bb] && Fb.push(`uv${1===bb?"":bb}`);
            Yb.VERTEXCOLOR && Fb.push(tb.j.ColorKind), (0, Rb.K)(Fb, Lb, Yb, mb), (0, Rb.N)(Fb, Yb), (0, Rb.R)(Fb, Lb, Yb), (0, Rb.G)(Fb, Lb, Yb);
            let wb = "openpbr";
            const Xb = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const bb in this._uniformsList) Xb.push(bb);
            const Gb = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            Yb.FUZZENVIRONMENTBRDF && Gb.push("environmentFuzzBrdfSampler"), Yb.REFRACTED_BACKGROUND && Gb.push("backgroundRefractionSampler"), (Yb.ANISOTROPIC || Yb.FUZZ || Yb.REFRACTED_BACKGROUND || Yb.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Gb.push("blueNoiseSampler"), Yb.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Gb.push("sceneIrradianceSampler"), Gb.push("sceneDepthSampler"));
            for (const bb in this._samplersList) {
              const Lb = this._samplersList[bb];
              Gb.push(Lb.samplerName), Xb.push(Lb.samplerInfoName), Xb.push(Lb.samplerMatrixName)
            }(0, Rb.sb)(Xb, Gb, !0);
            const Tb = ["Material", "Scene", "Mesh"],
              kb = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: Yb.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = mb, this._eventInfo.fallbackRank = Ab, this._eventInfo.defines = Yb, this._eventInfo.uniforms = Xb, this._eventInfo.attributes = Fb, this._eventInfo.samplers = Gb, this._eventInfo.uniformBuffersNames = Tb, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Lb, this._eventInfo.indexParameters = kb, this._callbackPluginEventGeneric(128, this._eventInfo), XL.e.AddUniformsAndSamplers(Xb, Gb), yb.d.AddUniforms(Xb), yb.d.AddSamplers(Gb), (0, AL.b)(Xb), this._useVertexPulling) {
              const bb = Qb?.geometry;
              bb && (this._vertexPullingMetadata = (0, FL.i)(bb), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((bb, Lb) => {
                Xb.push(`vp_${Lb}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            Ub.c && (Ub.c.PrepareUniforms(Xb, Yb), Ub.c.PrepareSamplers(Gb, Yb)), (0, Rb.vb)({
              uniformsNames: Xb,
              uniformBuffersNames: Tb,
              samplers: Gb,
              defines: Yb,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const ib = {};
            this.customShaderNameResolve && (wb = this.customShaderNameResolve(wb, Xb, Tb, Gb, Yb, Fb, ib));
            const ab = Yb.toString(),
              lb = fb.createEffect(wb, {
                attributes: Fb,
                uniformsNames: Xb,
                uniformBuffersNames: Tb,
                samplers: Gb,
                defines: ab,
                fallbacks: mb,
                onCompiled: Vb,
                onError: Hb,
                indexParameters: kb,
                processFinalCode: ib.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: Yb.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: bb._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, fb);
            return this._eventInfo.customCode = void 0, lb
          }
          _prepareDefines(Lb, Qb, Yb) {
            let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Sb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const rb = Qb.hasThinInstances,
              fb = this.N_(),
              mb = fb.MG();
            (0, Rb.ab)(fb, Lb, Yb, !0, this._maxSimultaneousLights, this._disableLighting), Yb._needNormals = !0, (0, Rb.hb)(fb, Yb);
            const Ab = this.needAlphaBlendingForMesh(Lb) && this.N_().useOrderIndependentTransparency;
            if ((0, Rb.ob)(fb, Yb, this.canRenderToMRT && !Ab), (0, Rb.kb)(fb, Yb, Ab), XL.e.PrepareDefines(mb.currentRenderPassId, Lb, Yb), Yb._areTexturesDirty) {
              Yb._needUVs = !1;
              for (let bb = 1; bb <= 6; ++bb) Yb["MAINUV" + bb] = !1;
              if (fb.texturesEnabled) {
                for (const Qb in this._samplersList) {
                  const bb = this._samplersList[Qb];
                  bb.value ? ((0, Rb.db)(bb.value, Yb, bb.textureDefine), Yb[bb.textureDefine + "_GAMMA"] = bb.value.gammaSpace) : Yb[bb.textureDefine] = !1
                }
                const bb = this._getRadianceTexture(),
                  Lb = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || mb.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, Rb.$)(fb, bb, Yb, this.realTimeFiltering, this.realTimeFilteringQuality, !Lb), this._baseMetalnessTexture && (Yb.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), Yb.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, Yb.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, Yb.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, Yb.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, Yb.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, Yb.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, Yb.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, Yb.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, Yb.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, Yb.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, Yb.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && nb.c.DiffuseTextureEnabled ? (Yb.PARALLAX = !0, Yb.PARALLAX_RHS = fb.useRightHandedSystem, Yb.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Yb.PARALLAX = !1, Yb.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Yb.PARALLAX = !1, Yb.PARALLAX_RHS = !1, Yb.PARALLAXOCCLUSION = !1, Yb.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && nb.c.ReflectionTextureEnabled ? (Yb.ENVIRONMENTBRDF = !0, Yb.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Yb.ENVIRONMENTBRDF = !1, Yb.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? Yb.FUZZENVIRONMENTBRDF = !0 : Yb.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  Yb.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && nb.c.RefractionTextureEnabled, Yb.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, Yb.REFRACTED_LIGHTS = !0;
                  const bb = this._getRadianceTexture();
                  bb ? (Yb.REFRACTED_ENVIRONMENT = nb.c.RefractionTextureEnabled, Yb.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.N_().useRightHandedSystem ? !bb.invertZ : bb.invertZ, Yb.REFRACTED_ENVIRONMENT_LOCAL_CUBE = bb.isCube && bb.boundingBoxSize) : Yb.REFRACTED_ENVIRONMENT = !1
                } else Yb.REFRACTED_BACKGROUND = !1, Yb.REFRACTED_LIGHTS = !1, Yb.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? Yb.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : Yb.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Hb.c.LIGHTFALLOFF_STANDARD ? (Yb.USEPHYSICALLIGHTFALLOFF = !1, Yb.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Hb.c.LIGHTFALLOFF_GLTF ? (Yb.USEPHYSICALLIGHTFALLOFF = !1, Yb.USEGLTFLIGHTFALLOFF = !0) : (Yb.USEPHYSICALLIGHTFALLOFF = !0, Yb.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? Yb.TWOSIDEDLIGHTING = !0 : Yb.TWOSIDEDLIGHTING = !1, Yb.MIRRORED = !!fb._mirroredCameraPosition, Yb.SPECULARAA = mb.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(Yb._areTexturesDirty || Yb._areMiscDirty) && (Yb.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Yb.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Yb.ALPHABLEND = this.needAlphaBlendingForMesh(Lb)), Yb._areTexturesDirty && (Yb.TEXTURE_REPETITION_MODE = mb.version > 1 || mb.isWebGPU ? this.textureRepetitionMode : 0), Yb._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Yb), Yb.FORCENORMALFORWARD = this._forceNormalForward, Yb.RADIANCEOCCLUSION = this._useRadianceOcclusion, Yb.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && bb._noiseTextures[fb.uniqueId] && nb.c.ReflectionTextureEnabled ? (Yb.ANISOTROPIC = !0, Lb.isVerticesDataPresent(tb.j.TangentKind) || (Yb._needUVs = !0, Yb.MAINUV1 = !0), this._useGltfStyleAnisotropy && (Yb.USE_GLTF_STYLE_ANISOTROPY = !0), Yb.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, Yb.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (Yb.ANISOTROPIC = !1, Yb.USE_GLTF_STYLE_ANISOTROPY = !1, Yb.ANISOTROPIC_BASE = !1, Yb.ANISOTROPIC_COAT = !1), Yb.THIN_FILM = this.thinFilmWeight > 0, Yb.IRIDESCENCE = this.thinFilmWeight > 0, Yb.DISPERSION = this.transmissionDispersionScale > 0, Yb.SCATTERING = this.hasScattering;
            if (Yb.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, Yb.TRANSMISSION_SLAB = this.transmissionWeight > 0, Yb.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, Yb.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !Yb.PREPASS && (Yb.SUBSURFACE_SLAB || Yb.TRANSMISSION_SLAB_VOLUME)) {
              let bb = !1;
              if (!this.sssIrradianceTexture && fb.geometryBufferRenderer) {
                const Lb = fb.geometryBufferRenderer.getTextureIndex(CL.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = fb.geometryBufferRenderer.getGBuffer().textures[Lb], bb = !0
              }
              if (!this.sssDepthTexture && fb.geometryBufferRenderer) {
                const Lb = fb.geometryBufferRenderer.getTextureIndex(CL.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = fb.geometryBufferRenderer.getGBuffer().textures[Lb], bb = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (Yb.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, bb && (Yb.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            Yb.FUZZ = this.fuzzWeight > 0 && nb.c.ReflectionTextureEnabled, Yb.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, Yb.FUZZ ? (Lb.isVerticesDataPresent(tb.j.TangentKind) || (Yb._needUVs = !0, Yb.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Eb(this.N_()), Yb.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, Yb.FUZZENVIRONMENTBRDF = !1, Yb.FUZZ_IBL_SAMPLES = 0), Yb._areMiscDirty && ((0, Rb.fb)(Lb, fb, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lb), Yb, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Qb, this._isVertexOutputInvariant), Yb.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Lb.isVerticesDataPresent(tb.j.NormalKind), Yb.DEBUGMODE = this._debugMode), (0, Rb._)(fb, mb, this, Yb, !!Vb, Sb, rb), this._eventInfo.defines = Yb, this._eventInfo.mesh = Lb, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Rb.W)(Lb, Yb, !0, !0, !0, this._transparencyMode !== Hb.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Lb = new WeakMap, Yb = new WeakMap, Vb = new WeakMap, Sb = new WeakMap, rb = new WeakMap, fb = new WeakMap, mb = new WeakMap, Ab = new WeakMap, Fb = new WeakMap, wb = new WeakMap, Xb = new WeakMap, Gb = new WeakMap, Tb = new WeakMap, kb = new WeakMap, ib = new WeakMap, ab = new WeakMap, lb = new WeakMap, Nb = new WeakMap, sb = new WeakMap, xb = new WeakMap, zb = new WeakMap, Pb = new WeakMap, Mb = new WeakMap, ob = new WeakMap, jb = new WeakMap, Ib = new WeakMap, Bb = new WeakMap, Cb = new WeakMap, qb = new WeakMap, ub = new WeakMap, cb = new WeakMap, Db = new WeakMap, Zb = new WeakMap, db = new WeakMap, bL = new WeakMap, LL = new WeakMap, QL = new WeakMap, YL = new WeakMap, VL = new WeakMap, HL = new WeakMap, SL = new WeakMap, rL = new WeakMap, fL = new WeakMap, mL = new WeakMap, GL = new WeakMap, TL = new WeakMap, kL = new WeakMap, iL = new WeakMap, aL = new WeakMap, lL = new WeakMap, NL = new WeakMap, sL = new WeakMap, xL = new WeakMap, gL = new WeakMap, JL = new WeakMap, eL = new WeakMap, KL = new WeakMap, pL = new WeakMap, ML = new WeakMap, oL = new WeakMap, jL = new WeakMap, IL = new WeakMap, EL = new WeakMap, OL = new WeakMap, BL = new WeakMap, hL = new WeakMap, tL = new WeakMap, qL = new WeakMap, cL = new WeakMap, UL = new WeakMap, ZL = new WeakMap, RL = new WeakMap, dL = new WeakMap, bQ = new WeakMap, LQ = new WeakMap, QQ = new WeakMap, YQ = new WeakMap, VQ = new WeakMap, HQ = new WeakMap, SQ = new WeakMap, rQ = new WeakMap, fQ = new WeakMap, mQ = new WeakMap, AQ = new WeakMap, FQ = new WeakMap, wQ = new WeakMap, XQ = new WeakMap, GQ = new WeakMap, TQ = new WeakMap, kQ = new WeakMap, iQ = new WeakMap, aQ = new WeakMap, lQ = new WeakMap, NQ = new WeakMap, sQ = new WeakMap, xQ = new WeakMap, zQ = new WeakMap, PQ = new WeakMap, gQ = new WeakMap, JQ = new WeakMap, eQ = new WeakMap, KQ = new WeakMap, (() => {
          const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(MV[Symbol.metadata] ?? null) : void 0;
          pQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], MQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], oQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], jQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], IQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], EQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], OQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], BQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], hQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], tQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], CQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], qQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], uQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], cQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], yQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], WQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], DQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], UQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], ZQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], nQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], vQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], RQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], dQ = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], bY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], LY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], QY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], YY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], VY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], HY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], SY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], rY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], fY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], mY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], AY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], FY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], wY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], XY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], GY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], TY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], kY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], iY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], aY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], lY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], NY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], sY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], xY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], zY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], PY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], gY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], JY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], eY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], KY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], pY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], MY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], oY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], jY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], IY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], EY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], OY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], BY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], hY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], tY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], CY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], qY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], uY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], cY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], yY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], WY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], DY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], UY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], ZY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], nY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], vY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], RY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], dY = [(0, Jb.c)("_markAllSubMeshesAsTexturesDirty")], bV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], LV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], QV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], YV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], VV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], HV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], SV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], rV = [(0, Jb.E)()], fV = [(0, Jb.E)()], mV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], AV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], FV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], wV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], XV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsLightsDirty")], GV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], TV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsLightsDirty")], kV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], iV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], aV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], lV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], NV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], sV = [(0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], xV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], zV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], PV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], gV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], JV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], eV = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], KV = [(0, Jb.d)("_markAllSubMeshesAsMiscDirty")], pV = [(0, Jb.E)()], (0, gb.i)(bb, null, pQ, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseWeight" in bb,
              get: bb => bb.baseWeight,
              set: (bb, Lb) => {
                bb.baseWeight = Lb
              }
            },
            metadata: Lb
          }, jV, IV), (0, gb.i)(bb, null, MQ, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseWeightTexture" in bb,
              get: bb => bb.baseWeightTexture,
              set: (bb, Lb) => {
                bb.baseWeightTexture = Lb
              }
            },
            metadata: Lb
          }, EV, OV), (0, gb.i)(bb, null, oQ, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseColor" in bb,
              get: bb => bb.baseColor,
              set: (bb, Lb) => {
                bb.baseColor = Lb
              }
            },
            metadata: Lb
          }, BV, hV), (0, gb.i)(bb, null, jQ, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseColorTexture" in bb,
              get: bb => bb.baseColorTexture,
              set: (bb, Lb) => {
                bb.baseColorTexture = Lb
              }
            },
            metadata: Lb
          }, tV, CV), (0, gb.i)(bb, null, IQ, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseDiffuseRoughness" in bb,
              get: bb => bb.baseDiffuseRoughness,
              set: (bb, Lb) => {
                bb.baseDiffuseRoughness = Lb
              }
            },
            metadata: Lb
          }, qV, uV), (0, gb.i)(bb, null, EQ, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseDiffuseRoughnessTexture" in bb,
              get: bb => bb.baseDiffuseRoughnessTexture,
              set: (bb, Lb) => {
                bb.baseDiffuseRoughnessTexture = Lb
              }
            },
            metadata: Lb
          }, cV, yV), (0, gb.i)(bb, null, OQ, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseMetalness" in bb,
              get: bb => bb.baseMetalness,
              set: (bb, Lb) => {
                bb.baseMetalness = Lb
              }
            },
            metadata: Lb
          }, WV, DV), (0, gb.i)(bb, null, BQ, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "baseMetalnessTexture" in bb,
              get: bb => bb.baseMetalnessTexture,
              set: (bb, Lb) => {
                bb.baseMetalnessTexture = Lb
              }
            },
            metadata: Lb
          }, UV, ZV), (0, gb.i)(bb, null, hQ, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularWeight" in bb,
              get: bb => bb.specularWeight,
              set: (bb, Lb) => {
                bb.specularWeight = Lb
              }
            },
            metadata: Lb
          }, nV, vV), (0, gb.i)(bb, null, tQ, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularWeightTexture" in bb,
              get: bb => bb.specularWeightTexture,
              set: (bb, Lb) => {
                bb.specularWeightTexture = Lb
              }
            },
            metadata: Lb
          }, RV, dV), (0, gb.i)(bb, null, CQ, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularColor" in bb,
              get: bb => bb.specularColor,
              set: (bb, Lb) => {
                bb.specularColor = Lb
              }
            },
            metadata: Lb
          }, bH, LH), (0, gb.i)(bb, null, qQ, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularColorTexture" in bb,
              get: bb => bb.specularColorTexture,
              set: (bb, Lb) => {
                bb.specularColorTexture = Lb
              }
            },
            metadata: Lb
          }, QH, YH), (0, gb.i)(bb, null, uQ, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularRoughness" in bb,
              get: bb => bb.specularRoughness,
              set: (bb, Lb) => {
                bb.specularRoughness = Lb
              }
            },
            metadata: Lb
          }, VH, HH), (0, gb.i)(bb, null, cQ, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularRoughnessTexture" in bb,
              get: bb => bb.specularRoughnessTexture,
              set: (bb, Lb) => {
                bb.specularRoughnessTexture = Lb
              }
            },
            metadata: Lb
          }, SH, rH), (0, gb.i)(bb, null, yQ, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularRoughnessAnisotropy" in bb,
              get: bb => bb.specularRoughnessAnisotropy,
              set: (bb, Lb) => {
                bb.specularRoughnessAnisotropy = Lb
              }
            },
            metadata: Lb
          }, fH, mH), (0, gb.i)(bb, null, WQ, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularRoughnessAnisotropyTexture" in bb,
              get: bb => bb.specularRoughnessAnisotropyTexture,
              set: (bb, Lb) => {
                bb.specularRoughnessAnisotropyTexture = Lb
              }
            },
            metadata: Lb
          }, AH, FH), (0, gb.i)(bb, null, DQ, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: bb => "specularIor" in bb,
              get: bb => bb.specularIor,
              set: (bb, Lb) => {
                bb.specularIor = Lb
              }
            },
            metadata: Lb
          }, wH, XH), (0, gb.i)(bb, null, UQ, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionWeight" in bb,
              get: bb => bb.transmissionWeight,
              set: (bb, Lb) => {
                bb.transmissionWeight = Lb
              }
            },
            metadata: Lb
          }, GH, TH), (0, gb.i)(bb, null, ZQ, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionWeightTexture" in bb,
              get: bb => bb.transmissionWeightTexture,
              set: (bb, Lb) => {
                bb.transmissionWeightTexture = Lb
              }
            },
            metadata: Lb
          }, kH, iH), (0, gb.i)(bb, null, nQ, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionColor" in bb,
              get: bb => bb.transmissionColor,
              set: (bb, Lb) => {
                bb.transmissionColor = Lb
              }
            },
            metadata: Lb
          }, aH, lH), (0, gb.i)(bb, null, vQ, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionColorTexture" in bb,
              get: bb => bb.transmissionColorTexture,
              set: (bb, Lb) => {
                bb.transmissionColorTexture = Lb
              }
            },
            metadata: Lb
          }, NH, sH), (0, gb.i)(bb, null, RQ, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionDepth" in bb,
              get: bb => bb.transmissionDepth,
              set: (bb, Lb) => {
                bb.transmissionDepth = Lb
              }
            },
            metadata: Lb
          }, xH, zH), (0, gb.i)(bb, null, dQ, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionDepthTexture" in bb,
              get: bb => bb.transmissionDepthTexture,
              set: (bb, Lb) => {
                bb.transmissionDepthTexture = Lb
              }
            },
            metadata: Lb
          }, PH, gH), (0, gb.i)(bb, null, bY, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionScatter" in bb,
              get: bb => bb.transmissionScatter,
              set: (bb, Lb) => {
                bb.transmissionScatter = Lb
              }
            },
            metadata: Lb
          }, JH, eH), (0, gb.i)(bb, null, LY, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionScatterTexture" in bb,
              get: bb => bb.transmissionScatterTexture,
              set: (bb, Lb) => {
                bb.transmissionScatterTexture = Lb
              }
            },
            metadata: Lb
          }, KH, pH), (0, gb.i)(bb, null, QY, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionScatterAnisotropy" in bb,
              get: bb => bb.transmissionScatterAnisotropy,
              set: (bb, Lb) => {
                bb.transmissionScatterAnisotropy = Lb
              }
            },
            metadata: Lb
          }, MH, oH), (0, gb.i)(bb, null, YY, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionDispersionScale" in bb,
              get: bb => bb.transmissionDispersionScale,
              set: (bb, Lb) => {
                bb.transmissionDispersionScale = Lb
              }
            },
            metadata: Lb
          }, jH, IH), (0, gb.i)(bb, null, VY, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionDispersionScaleTexture" in bb,
              get: bb => bb.transmissionDispersionScaleTexture,
              set: (bb, Lb) => {
                bb.transmissionDispersionScaleTexture = Lb
              }
            },
            metadata: Lb
          }, EH, OH), (0, gb.i)(bb, null, HY, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: bb => "transmissionDispersionAbbeNumber" in bb,
              get: bb => bb.transmissionDispersionAbbeNumber,
              set: (bb, Lb) => {
                bb.transmissionDispersionAbbeNumber = Lb
              }
            },
            metadata: Lb
          }, BH, hH), (0, gb.i)(bb, null, SY, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceWeight" in bb,
              get: bb => bb.subsurfaceWeight,
              set: (bb, Lb) => {
                bb.subsurfaceWeight = Lb
              }
            },
            metadata: Lb
          }, tH, CH), (0, gb.i)(bb, null, rY, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceWeightTexture" in bb,
              get: bb => bb.subsurfaceWeightTexture,
              set: (bb, Lb) => {
                bb.subsurfaceWeightTexture = Lb
              }
            },
            metadata: Lb
          }, qH, uH), (0, gb.i)(bb, null, fY, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceColor" in bb,
              get: bb => bb.subsurfaceColor,
              set: (bb, Lb) => {
                bb.subsurfaceColor = Lb
              }
            },
            metadata: Lb
          }, cH, yH), (0, gb.i)(bb, null, mY, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceColorTexture" in bb,
              get: bb => bb.subsurfaceColorTexture,
              set: (bb, Lb) => {
                bb.subsurfaceColorTexture = Lb
              }
            },
            metadata: Lb
          }, WH, DH), (0, gb.i)(bb, null, AY, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceRadius" in bb,
              get: bb => bb.subsurfaceRadius,
              set: (bb, Lb) => {
                bb.subsurfaceRadius = Lb
              }
            },
            metadata: Lb
          }, UH, ZH), (0, gb.i)(bb, null, FY, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceRadiusScale" in bb,
              get: bb => bb.subsurfaceRadiusScale,
              set: (bb, Lb) => {
                bb.subsurfaceRadiusScale = Lb
              }
            },
            metadata: Lb
          }, nH, vH), (0, gb.i)(bb, null, wY, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceRadiusScaleTexture" in bb,
              get: bb => bb.subsurfaceRadiusScaleTexture,
              set: (bb, Lb) => {
                bb.subsurfaceRadiusScaleTexture = Lb
              }
            },
            metadata: Lb
          }, RH, dH), (0, gb.i)(bb, null, XY, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: bb => "subsurfaceScatterAnisotropy" in bb,
              get: bb => bb.subsurfaceScatterAnisotropy,
              set: (bb, Lb) => {
                bb.subsurfaceScatterAnisotropy = Lb
              }
            },
            metadata: Lb
          }, bS, LS), (0, gb.i)(bb, null, GY, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatWeight" in bb,
              get: bb => bb.coatWeight,
              set: (bb, Lb) => {
                bb.coatWeight = Lb
              }
            },
            metadata: Lb
          }, QS, YS), (0, gb.i)(bb, null, TY, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatWeightTexture" in bb,
              get: bb => bb.coatWeightTexture,
              set: (bb, Lb) => {
                bb.coatWeightTexture = Lb
              }
            },
            metadata: Lb
          }, VS, HS), (0, gb.i)(bb, null, kY, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatColor" in bb,
              get: bb => bb.coatColor,
              set: (bb, Lb) => {
                bb.coatColor = Lb
              }
            },
            metadata: Lb
          }, SS, rS), (0, gb.i)(bb, null, iY, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatColorTexture" in bb,
              get: bb => bb.coatColorTexture,
              set: (bb, Lb) => {
                bb.coatColorTexture = Lb
              }
            },
            metadata: Lb
          }, fS, mS), (0, gb.i)(bb, null, aY, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatRoughness" in bb,
              get: bb => bb.coatRoughness,
              set: (bb, Lb) => {
                bb.coatRoughness = Lb
              }
            },
            metadata: Lb
          }, AS, FS), (0, gb.i)(bb, null, lY, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatRoughnessTexture" in bb,
              get: bb => bb.coatRoughnessTexture,
              set: (bb, Lb) => {
                bb.coatRoughnessTexture = Lb
              }
            },
            metadata: Lb
          }, wS, XS), (0, gb.i)(bb, null, NY, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatRoughnessAnisotropy" in bb,
              get: bb => bb.coatRoughnessAnisotropy,
              set: (bb, Lb) => {
                bb.coatRoughnessAnisotropy = Lb
              }
            },
            metadata: Lb
          }, GS, TS), (0, gb.i)(bb, null, sY, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatRoughnessAnisotropyTexture" in bb,
              get: bb => bb.coatRoughnessAnisotropyTexture,
              set: (bb, Lb) => {
                bb.coatRoughnessAnisotropyTexture = Lb
              }
            },
            metadata: Lb
          }, kS, iS), (0, gb.i)(bb, null, xY, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatIor" in bb,
              get: bb => bb.coatIor,
              set: (bb, Lb) => {
                bb.coatIor = Lb
              }
            },
            metadata: Lb
          }, aS, lS), (0, gb.i)(bb, null, zY, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatDarkening" in bb,
              get: bb => bb.coatDarkening,
              set: (bb, Lb) => {
                bb.coatDarkening = Lb
              }
            },
            metadata: Lb
          }, NS, sS), (0, gb.i)(bb, null, PY, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "coatDarkeningTexture" in bb,
              get: bb => bb.coatDarkeningTexture,
              set: (bb, Lb) => {
                bb.coatDarkeningTexture = Lb
              }
            },
            metadata: Lb
          }, xS, zS), (0, gb.i)(bb, null, gY, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "fuzzWeight" in bb,
              get: bb => bb.fuzzWeight,
              set: (bb, Lb) => {
                bb.fuzzWeight = Lb
              }
            },
            metadata: Lb
          }, PS, gS), (0, gb.i)(bb, null, JY, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "fuzzWeightTexture" in bb,
              get: bb => bb.fuzzWeightTexture,
              set: (bb, Lb) => {
                bb.fuzzWeightTexture = Lb
              }
            },
            metadata: Lb
          }, JS, eS), (0, gb.i)(bb, null, eY, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "fuzzColor" in bb,
              get: bb => bb.fuzzColor,
              set: (bb, Lb) => {
                bb.fuzzColor = Lb
              }
            },
            metadata: Lb
          }, KS, pS), (0, gb.i)(bb, null, KY, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "fuzzColorTexture" in bb,
              get: bb => bb.fuzzColorTexture,
              set: (bb, Lb) => {
                bb.fuzzColorTexture = Lb
              }
            },
            metadata: Lb
          }, MS, oS), (0, gb.i)(bb, null, pY, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: bb => "fuzzRoughness" in bb,
              get: bb => bb.fuzzRoughness,
              set: (bb, Lb) => {
                bb.fuzzRoughness = Lb
              }
            },
            metadata: Lb
          }, jS, IS), (0, gb.i)(bb, null, MY, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "fuzzRoughnessTexture" in bb,
              get: bb => bb.fuzzRoughnessTexture,
              set: (bb, Lb) => {
                bb.fuzzRoughnessTexture = Lb
              }
            },
            metadata: Lb
          }, ES, OS), (0, gb.i)(bb, null, oY, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryThinWalled" in bb,
              get: bb => bb.geometryThinWalled,
              set: (bb, Lb) => {
                bb.geometryThinWalled = Lb
              }
            },
            metadata: Lb
          }, BS, hS), (0, gb.i)(bb, null, jY, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryNormalTexture" in bb,
              get: bb => bb.geometryNormalTexture,
              set: (bb, Lb) => {
                bb.geometryNormalTexture = Lb
              }
            },
            metadata: Lb
          }, tS, CS), (0, gb.i)(bb, null, IY, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryTangent" in bb,
              get: bb => bb.geometryTangent,
              set: (bb, Lb) => {
                bb.geometryTangent = Lb
              }
            },
            metadata: Lb
          }, qS, uS), (0, gb.i)(bb, null, EY, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryTangentTexture" in bb,
              get: bb => bb.geometryTangentTexture,
              set: (bb, Lb) => {
                bb.geometryTangentTexture = Lb
              }
            },
            metadata: Lb
          }, cS, yS), (0, gb.i)(bb, null, OY, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryCoatNormalTexture" in bb,
              get: bb => bb.geometryCoatNormalTexture,
              set: (bb, Lb) => {
                bb.geometryCoatNormalTexture = Lb
              }
            },
            metadata: Lb
          }, WS, DS), (0, gb.i)(bb, null, BY, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryCoatTangent" in bb,
              get: bb => bb.geometryCoatTangent,
              set: (bb, Lb) => {
                bb.geometryCoatTangent = Lb
              }
            },
            metadata: Lb
          }, US, ZS), (0, gb.i)(bb, null, hY, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryCoatTangentTexture" in bb,
              get: bb => bb.geometryCoatTangentTexture,
              set: (bb, Lb) => {
                bb.geometryCoatTangentTexture = Lb
              }
            },
            metadata: Lb
          }, nS, vS), (0, gb.i)(bb, null, tY, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryOpacity" in bb,
              get: bb => bb.geometryOpacity,
              set: (bb, Lb) => {
                bb.geometryOpacity = Lb
              }
            },
            metadata: Lb
          }, RS, dS), (0, gb.i)(bb, null, CY, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryOpacityTexture" in bb,
              get: bb => bb.geometryOpacityTexture,
              set: (bb, Lb) => {
                bb.geometryOpacityTexture = Lb
              }
            },
            metadata: Lb
          }, br, Lr), (0, gb.i)(bb, null, qY, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryThickness" in bb,
              get: bb => bb.geometryThickness,
              set: (bb, Lb) => {
                bb.geometryThickness = Lb
              }
            },
            metadata: Lb
          }, Qr, Yr), (0, gb.i)(bb, null, uY, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "geometryThicknessTexture" in bb,
              get: bb => bb.geometryThicknessTexture,
              set: (bb, Lb) => {
                bb.geometryThicknessTexture = Lb
              }
            },
            metadata: Lb
          }, Vr, Hr), (0, gb.i)(bb, null, cY, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: bb => "emissionLuminance" in bb,
              get: bb => bb.emissionLuminance,
              set: (bb, Lb) => {
                bb.emissionLuminance = Lb
              }
            },
            metadata: Lb
          }, Sr, rr), (0, gb.i)(bb, null, yY, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "emissionColor" in bb,
              get: bb => bb.emissionColor,
              set: (bb, Lb) => {
                bb.emissionColor = Lb
              }
            },
            metadata: Lb
          }, fr, mr), (0, gb.i)(bb, null, WY, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "emissionColorTexture" in bb,
              get: bb => bb.emissionColorTexture,
              set: (bb, Lb) => {
                bb.emissionColorTexture = Lb
              }
            },
            metadata: Lb
          }, Ar, Fr), (0, gb.i)(bb, null, DY, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: bb => "thinFilmWeight" in bb,
              get: bb => bb.thinFilmWeight,
              set: (bb, Lb) => {
                bb.thinFilmWeight = Lb
              }
            },
            metadata: Lb
          }, wr, Xr), (0, gb.i)(bb, null, UY, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "thinFilmWeightTexture" in bb,
              get: bb => bb.thinFilmWeightTexture,
              set: (bb, Lb) => {
                bb.thinFilmWeightTexture = Lb
              }
            },
            metadata: Lb
          }, Gr, Tr), (0, gb.i)(bb, null, ZY, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: bb => "thinFilmThickness" in bb,
              get: bb => bb.thinFilmThickness,
              set: (bb, Lb) => {
                bb.thinFilmThickness = Lb
              }
            },
            metadata: Lb
          }, kr, ir), (0, gb.i)(bb, null, nY, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: bb => "thinFilmThicknessMin" in bb,
              get: bb => bb.thinFilmThicknessMin,
              set: (bb, Lb) => {
                bb.thinFilmThicknessMin = Lb
              }
            },
            metadata: Lb
          }, ar, lr), (0, gb.i)(bb, null, vY, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "thinFilmThicknessTexture" in bb,
              get: bb => bb.thinFilmThicknessTexture,
              set: (bb, Lb) => {
                bb.thinFilmThicknessTexture = Lb
              }
            },
            metadata: Lb
          }, Nr, sr), (0, gb.i)(bb, null, RY, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: bb => "thinFilmIor" in bb,
              get: bb => bb.thinFilmIor,
              set: (bb, Lb) => {
                bb.thinFilmIor = Lb
              }
            },
            metadata: Lb
          }, xr, zr), (0, gb.i)(bb, null, dY, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "ambientOcclusionTexture" in bb,
              get: bb => bb.ambientOcclusionTexture,
              set: (bb, Lb) => {
                bb.ambientOcclusionTexture = Lb
              }
            },
            metadata: Lb
          }, Pr, gr), (0, gb.i)(bb, null, bV, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: bb => "directIntensity" in bb,
              get: bb => bb.directIntensity,
              set: (bb, Lb) => {
                bb.directIntensity = Lb
              }
            },
            metadata: Lb
          }, Jr, er), (0, gb.i)(bb, null, LV, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: bb => "environmentIntensity" in bb,
              get: bb => bb.environmentIntensity,
              set: (bb, Lb) => {
                bb.environmentIntensity = Lb
              }
            },
            metadata: Lb
          }, Kr, pr), (0, gb.i)(bb, null, QV, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: bb => "useSpecularWeightFromTextureAlpha" in bb,
              get: bb => bb.useSpecularWeightFromTextureAlpha,
              set: (bb, Lb) => {
                bb.useSpecularWeightFromTextureAlpha = Lb
              }
            },
            metadata: Lb
          }, Mr, or), (0, gb.i)(bb, null, YV, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: bb => "forceAlphaTest" in bb,
              get: bb => bb.forceAlphaTest,
              set: (bb, Lb) => {
                bb.forceAlphaTest = Lb
              }
            },
            metadata: Lb
          }, jr, Ir), (0, gb.i)(bb, null, VV, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: bb => "alphaCutOff" in bb,
              get: bb => bb.alphaCutOff,
              set: (bb, Lb) => {
                bb.alphaCutOff = Lb
              }
            },
            metadata: Lb
          }, Er, Or), (0, gb.i)(bb, null, HV, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: bb => "useAmbientOcclusionFromMetallicTextureRed" in bb,
              get: bb => bb.useAmbientOcclusionFromMetallicTextureRed,
              set: (bb, Lb) => {
                bb.useAmbientOcclusionFromMetallicTextureRed = Lb
              }
            },
            metadata: Lb
          }, Br, hr), (0, gb.i)(bb, null, SV, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: bb => "useAmbientInGrayScale" in bb,
              get: bb => bb.useAmbientInGrayScale,
              set: (bb, Lb) => {
                bb.useAmbientInGrayScale = Lb
              }
            },
            metadata: Lb
          }, tr, Cr), (0, gb.i)(bb, null, rV, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: bb => "usePhysicalLightFalloff" in bb,
              get: bb => bb.usePhysicalLightFalloff
            },
            metadata: Lb
          }, null, oV), (0, gb.i)(bb, null, fV, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: bb => "useGLTFLightFalloff" in bb,
              get: bb => bb.useGLTFLightFalloff
            },
            metadata: Lb
          }, null, oV), (0, gb.i)(bb, null, mV, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: bb => "useObjectSpaceNormalMap" in bb,
              get: bb => bb.useObjectSpaceNormalMap,
              set: (bb, Lb) => {
                bb.useObjectSpaceNormalMap = Lb
              }
            },
            metadata: Lb
          }, qr, ur), (0, gb.i)(bb, null, AV, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: bb => "useParallax" in bb,
              get: bb => bb.useParallax,
              set: (bb, Lb) => {
                bb.useParallax = Lb
              }
            },
            metadata: Lb
          }, cr, yr), (0, gb.i)(bb, null, FV, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: bb => "useParallaxOcclusion" in bb,
              get: bb => bb.useParallaxOcclusion,
              set: (bb, Lb) => {
                bb.useParallaxOcclusion = Lb
              }
            },
            metadata: Lb
          }, Wr, Dr), (0, gb.i)(bb, null, wV, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: bb => "parallaxScaleBias" in bb,
              get: bb => bb.parallaxScaleBias,
              set: (bb, Lb) => {
                bb.parallaxScaleBias = Lb
              }
            },
            metadata: Lb
          }, Ur, Zr), (0, gb.i)(bb, null, XV, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: bb => "disableLighting" in bb,
              get: bb => bb.disableLighting,
              set: (bb, Lb) => {
                bb.disableLighting = Lb
              }
            },
            metadata: Lb
          }, nr, vr), (0, gb.i)(bb, null, GV, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: bb => "forceIrradianceInFragment" in bb,
              get: bb => bb.forceIrradianceInFragment,
              set: (bb, Lb) => {
                bb.forceIrradianceInFragment = Lb
              }
            },
            metadata: Lb
          }, Rr, dr), (0, gb.i)(bb, null, TV, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: bb => "maxSimultaneousLights" in bb,
              get: bb => bb.maxSimultaneousLights,
              set: (bb, Lb) => {
                bb.maxSimultaneousLights = Lb
              }
            },
            metadata: Lb
          }, bf, Lf), (0, gb.i)(bb, null, kV, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: bb => "invertNormalMapX" in bb,
              get: bb => bb.invertNormalMapX,
              set: (bb, Lb) => {
                bb.invertNormalMapX = Lb
              }
            },
            metadata: Lb
          }, Qf, Yf), (0, gb.i)(bb, null, iV, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: bb => "invertNormalMapY" in bb,
              get: bb => bb.invertNormalMapY,
              set: (bb, Lb) => {
                bb.invertNormalMapY = Lb
              }
            },
            metadata: Lb
          }, Vf, Hf), (0, gb.i)(bb, null, aV, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: bb => "twoSidedLighting" in bb,
              get: bb => bb.twoSidedLighting,
              set: (bb, Lb) => {
                bb.twoSidedLighting = Lb
              }
            },
            metadata: Lb
          }, Sf, rf), (0, gb.i)(bb, null, lV, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: bb => "useAlphaFresnel" in bb,
              get: bb => bb.useAlphaFresnel,
              set: (bb, Lb) => {
                bb.useAlphaFresnel = Lb
              }
            },
            metadata: Lb
          }, ff, mf), (0, gb.i)(bb, null, NV, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: bb => "useLinearAlphaFresnel" in bb,
              get: bb => bb.useLinearAlphaFresnel,
              set: (bb, Lb) => {
                bb.useLinearAlphaFresnel = Lb
              }
            },
            metadata: Lb
          }, Af, Ff), (0, gb.i)(bb, null, sV, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: bb => "environmentBRDFTexture" in bb,
              get: bb => bb.environmentBRDFTexture,
              set: (bb, Lb) => {
                bb.environmentBRDFTexture = Lb
              }
            },
            metadata: Lb
          }, wf, Xf), (0, gb.i)(bb, null, xV, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: bb => "forceNormalForward" in bb,
              get: bb => bb.forceNormalForward,
              set: (bb, Lb) => {
                bb.forceNormalForward = Lb
              }
            },
            metadata: Lb
          }, Gf, Tf), (0, gb.i)(bb, null, zV, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: bb => "enableSpecularAntiAliasing" in bb,
              get: bb => bb.enableSpecularAntiAliasing,
              set: (bb, Lb) => {
                bb.enableSpecularAntiAliasing = Lb
              }
            },
            metadata: Lb
          }, kf, af), (0, gb.i)(bb, null, PV, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: bb => "useHorizonOcclusion" in bb,
              get: bb => bb.useHorizonOcclusion,
              set: (bb, Lb) => {
                bb.useHorizonOcclusion = Lb
              }
            },
            metadata: Lb
          }, lf, Nf), (0, gb.i)(bb, null, gV, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: bb => "useRadianceOcclusion" in bb,
              get: bb => bb.useRadianceOcclusion,
              set: (bb, Lb) => {
                bb.useRadianceOcclusion = Lb
              }
            },
            metadata: Lb
          }, sf, xf), (0, gb.i)(bb, null, JV, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: bb => "unlit" in bb,
              get: bb => bb.unlit,
              set: (bb, Lb) => {
                bb.unlit = Lb
              }
            },
            metadata: Lb
          }, zf, Pf), (0, gb.i)(bb, null, eV, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: bb => "applyDecalMapAfterDetailMap" in bb,
              get: bb => bb.applyDecalMapAfterDetailMap,
              set: (bb, Lb) => {
                bb.applyDecalMapAfterDetailMap = Lb
              }
            },
            metadata: Lb
          }, gf, Jf), (0, gb.i)(bb, null, KV, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "debugMode" in bb,
              get: bb => bb.debugMode,
              set: (bb, Lb) => {
                bb.debugMode = Lb
              }
            },
            metadata: Lb
          }, ef, Kf), (0, gb.i)(bb, null, pV, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: bb => "transparencyMode" in bb,
              get: bb => bb.transparencyMode
            },
            metadata: Lb
          }, null, oV), Lb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lb
          })
        })(), bb.SSS_QUALITY_LOW = 0, bb.SSS_QUALITY_MEDIUM = 1, bb.SSS_QUALITY_HIGH = 2, bb._noiseTextures = {}, bb.ForceGLSL = !1, bb._ShaderLoader = new wL.d((() => [Promise.all([Qb.e(677), Qb.e(741)]).then((() => Qb(68514))), Promise.all([Qb.e(682), Qb.e(678), Qb.e(740), Qb.e(745)]).then((() => Qb(68524)))]), (() => [Promise.all([Qb.e(696), Qb.e(698), Qb.e(744)]).then((() => Qb(68565))), Promise.all([Qb.e(696), Qb.e(699), Qb.e(743), Qb.e(746)]).then((() => Qb(68574)))])), bb
      })(),
      dL = !1;
    dL || (dL = !0, (0, Ub.g)(), (0, qL.e)("BABYLON.OpenPBRMaterial", RL));
    var bQ = Qb(40655);
    class LQ {
      constructor(bb) {
        this.name = IL.b.NAME_PROCEDURALTEXTURE, this.hT = bb
      }
      register() {
        this.hT._beforeClearStage.registerStep(IL.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.hT.proceduralTexturesEnabled) {
          PL.g.StartPerformanceCounter("Procedural textures", this.hT.proceduralTextures.length > 0);
          for (let bb = 0; bb < this.hT.proceduralTextures.length; bb++) {
            const Lb = this.hT.proceduralTextures[bb];
            Lb._shouldRender() && Lb.render()
          }
          PL.g.EndPerformanceCounter("Procedural textures", this.hT.proceduralTextures.length > 0)
        }
      }
    }
    var QQ = Qb(44517);
    let YQ = (() => {
      var bb;
      let Lb, Yb, Vb, Sb, rb, fb = pb.f,
        mb = [],
        Ab = [],
        Fb = [],
        wb = [],
        Xb = [],
        Gb = [],
        kb = [],
        ib = [],
        ab = [];
      return bb = class extends fb {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(bb, Lb, Qb, Yb) {
          let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, Yb, !Hb), this.isEnabled = ((0, gb.l)(this, mb), (0, gb.l)(this, Ab, !0)), this.autoClear = ((0, gb.l)(this, Fb), (0, gb.l)(this, wb, !0)), this.onGenerated = (0, gb.l)(this, Xb), this.onGeneratedObservable = new bQ.c, this.onBeforeGenerationObservable = new bQ.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, gb.l)(this, Gb, void 0), this._drawWrapper = (0, gb.l)(this, kb), this._textures = {}, this._size = (0, gb.l)(this, ib, void 0), this._textureType = (0, gb.l)(this, ab), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === Vb || Vb instanceof pb.f ? (this._options = {}, this._fallbackTexture = Vb) : (this._options = Vb, this._fallbackTexture = Vb.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let fb = (Yb = this.N_() || Tb.e.LastCreatedScene)._getComponent(IL.b.NAME_PROCEDURALTEXTURE);
          fb || (fb = new LQ(Yb), Yb.Hrb(fb)), this._options.skipSceneRegistration || Yb.proceduralTextures.push(this), this._fullEngine = Yb.MG(), this.name = bb, this.isRenderTarget = !0, this._size = Lb, this._textureType = rb, this._generateMipMaps = Hb, this._drawWrapper = new QQ.e(this._fullEngine), this.setFragment(Qb);
          const lb = this._createRtWrapper(Sb, Lb, Hb, rb);
          this._texture = lb.texture;
          const Nb = [];
          Nb.push(1, 1), Nb.push(-1, 1), Nb.push(-1, -1), Nb.push(1, -1), this._vertexBuffers[tb.j.PositionKind] = new tb.j(this._fullEngine, Nb, tb.j.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(bb, Lb, Qb, Yb) {
          return bb ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Lb, {
            generateMipMaps: Qb,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Yb,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Lb, {
            generateMipMaps: Qb,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Yb,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(bb) {
          this._drawWrapper.effect = bb
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((bb => {
            this._contentData = this.readPixels(0, 0, bb), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const bb = this._fullEngine,
            Lb = [];
          Lb.push(0), Lb.push(1), Lb.push(2), Lb.push(0), Lb.push(2), Lb.push(3), this._indexBuffer = bb.createIndexBuffer(Lb)
        }
        _rebuild() {
          const bb = this._vertexBuffers[tb.j.PositionKind];
          bb && bb._rebuild(), this._createIndexBuffer(), this.refreshRate === gL.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = gL.b.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(bb) {
          if (this.isReady()) return void bb(this);
          const Lb = this.getEffect();
          Lb && Lb.executeWhenCompiled((() => {
            bb(this)
          }))
        }
        isReady() {
          const bb = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Lb = this._getDefines();
          if (this._drawWrapper.effect && Lb === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const Yb = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Lb && (this._cachedDefines = Lb, this._drawWrapper.effect = bb.createEffect(Yb, [tb.j.PositionKind], this._uniforms, this._samplers, Lb, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([Qb.e(749).then((() => Qb(68649))), this._options.extraInitializationsAsync()]) : await Promise.all([Qb.e(750).then((() => Qb(68654))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await Qb.e(749).then((() => Qb(68649))) : await Qb.e(750).then((() => Qb(68654)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(bb) {
          this._fragment = bb
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(bb) {
          this._refreshRate = bb, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(bb, Lb) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const Qb = this._texture.isCube;
          this._rtWrapper.dispose();
          const Yb = this._createRtWrapper(Qb, bb, Lb, this._textureType);
          this._texture = Yb.texture, this._size = bb, this._generateMipMaps = Lb
        }
        _checkUniform(bb) {
          -1 === this._uniforms.indexOf(bb) && this._uniforms.push(bb)
        }
        setTexture(bb, Lb) {
          return -1 === this._samplers.indexOf(bb) && this._samplers.push(bb), this._textures[bb] = Lb, this
        }
        setFloat(bb, Lb) {
          return this._checkUniform(bb), this._floats[bb] = Lb, this
        }
        setInt(bb, Lb) {
          return this._checkUniform(bb), this._ints[bb] = Lb, this
        }
        setFloats(bb, Lb) {
          return this._checkUniform(bb), this._floatsArrays[bb] = Lb, this
        }
        setColor3(bb, Lb) {
          return this._checkUniform(bb), this._colors3[bb] = Lb, this
        }
        setColor4(bb, Lb) {
          return this._checkUniform(bb), this._colors4[bb] = Lb, this
        }
        setVector2(bb, Lb) {
          return this._checkUniform(bb), this._vectors2[bb] = Lb, this
        }
        setVector3(bb, Lb) {
          return this._checkUniform(bb), this._vectors3[bb] = Lb, this
        }
        setVector4(bb, Lb) {
          return this._checkUniform(bb), this._vectors4[bb] = Lb, this
        }
        setMatrix(bb, Lb) {
          return this._checkUniform(bb), this._matrices[bb] = Lb, this
        }
        render(bb) {
          const Lb = this.N_();
          if (!Lb) return;
          const Qb = this._fullEngine;
          if (Qb.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), Qb.setState(!1), !this.nodeMaterialSource) {
            for (const bb in this._textures) this._drawWrapper.effect.setTexture(bb, this._textures[bb]);
            for (const bb in this._ints) this._drawWrapper.effect.setInt(bb, this._ints[bb]);
            for (const bb in this._floats) this._drawWrapper.effect.setFloat(bb, this._floats[bb]);
            for (const bb in this._floatsArrays) this._drawWrapper.effect.setArray(bb, this._floatsArrays[bb]);
            for (const bb in this._colors3) this._drawWrapper.effect.setColor3(bb, this._colors3[bb]);
            for (const bb in this._colors4) {
              const Lb = this._colors4[bb];
              this._drawWrapper.effect.setFloat4(bb, Lb.r, Lb.g, Lb.b, Lb.a)
            }
            for (const bb in this._vectors2) this._drawWrapper.effect.setVector2(bb, this._vectors2[bb]);
            for (const bb in this._vectors3) this._drawWrapper.effect.setVector3(bb, this._vectors3[bb]);
            for (const bb in this._vectors4) this._drawWrapper.effect.setVector4(bb, this._vectors4[bb]);
            for (const bb in this._matrices) this._drawWrapper.effect.setMatrix(bb, this._matrices[bb])
          }
          if (!this._texture || !this._rtWrapper) return;
          Qb._enableGPUDebugMarkers && Qb._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const Yb = Qb.currentViewport;
          if (this.isCube)
            for (let Vb = 0; Vb < 6; Vb++) Qb.bindFramebuffer(this._rtWrapper, Vb, void 0, void 0, !0), Qb.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", Vb), this.autoClear && Qb.clear(Lb.clearColor, !0, !1, !1), Qb.drawElementsType(Hb.c.TriangleFillMode, 0, 6), Qb.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let bb = 1;
            this._rtWrapper.is3D ? bb = this._rtWrapper.depth : this._rtWrapper.is2DArray && (bb = this._rtWrapper.layers);
            for (let Yb = 0; Yb < bb; Yb++) {
              if (Qb.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, Yb), Qb.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== bb ? Yb / (bb - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", Yb);
                for (const bb in this._textures) this._drawWrapper.effect.setTexture(bb, this._textures[bb])
              }
              this.autoClear && Qb.clear(Lb.clearColor, !0, !1, !1), Qb.drawElementsType(Hb.c.TriangleFillMode, 0, 6), Qb.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          Yb && Qb.setViewport(Yb), this.isCube && Qb.generateMipMapsForCubemap(this._texture, !0), Qb._enableGPUDebugMarkers && Qb._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Lb = this.getSize(),
            Qb = new bb(this.name, Lb.width, this._fragment, this.N_(), this._fallbackTexture, this._generateMipMaps);
          return Qb.hasAlpha = this.hasAlpha, Qb.level = this.level, Qb.coordinatesMode = this.coordinatesMode, Qb
        }
        dispose() {
          const bb = this.N_();
          if (!bb) return;
          const Lb = bb.proceduralTextures.indexOf(this);
          Lb >= 0 && bb.proceduralTextures.splice(Lb, 1);
          const Qb = this._vertexBuffers[tb.j.PositionKind];
          Qb && (Qb.dispose(), this._vertexBuffers[tb.j.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const Qb = "function" === typeof Symbol && Symbol.metadata ? Object.create(fb[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, Jb.E)()], Yb = [(0, Jb.E)()], Vb = [(0, Jb.E)()], Sb = [(0, Jb.E)()], rb = [(0, Jb.E)()], (0, gb.i)(bb, null, rb, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: bb => "refreshRate" in bb,
            get: bb => bb.refreshRate
          },
          metadata: Qb
        }, null, mb), (0, gb.i)(null, null, Lb, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "isEnabled" in bb,
            get: bb => bb.isEnabled,
            set: (bb, Lb) => {
              bb.isEnabled = Lb
            }
          },
          metadata: Qb
        }, Ab, Fb), (0, gb.i)(null, null, Yb, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: bb => "autoClear" in bb,
            get: bb => bb.autoClear,
            set: (bb, Lb) => {
              bb.autoClear = Lb
            }
          },
          metadata: Qb
        }, wb, Xb), (0, gb.i)(null, null, Vb, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: bb => "_generateMipMaps" in bb,
            get: bb => bb._generateMipMaps,
            set: (bb, Lb) => {
              bb._generateMipMaps = Lb
            }
          },
          metadata: Qb
        }, Gb, kb), (0, gb.i)(null, null, Sb, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: bb => "_size" in bb,
            get: bb => bb._size,
            set: (bb, Lb) => {
              bb._size = Lb
            }
          },
          metadata: Qb
        }, ib, ab), Qb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qb
        })
      })(), bb
    })();

    function VQ(bb) {
      return "texture" in bb
    }

    function HQ(bb) {
      return "value" in bb
    }
    async function SQ(bb, Lb, Yb) {
      const Vb = [Lb.red, Lb.green, Lb.blue, Lb.alpha],
        Hb = [],
        Sb = [];
      for (let Qb = 0; Qb < 4; Qb++) {
        const bb = Vb[Qb];
        if (bb)
          if (VQ(bb)) {
            if (bb.sourceChannel < 0 || bb.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Lb = Hb.indexOf(bb.texture); - 1 === Lb && (Lb = Hb.length, Hb.push(bb.texture)), Sb[Qb] = Lb
          } else {
            if (!HQ(bb)) throw new Error("Invalid channel input configuration");
            if (bb.value < 0 || bb.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Sb[Qb] = -1
          }
        else Sb[Qb] = -1
      }
      let rb = Lb.outputSize;
      if (!rb && Hb.length > 0) {
        let bb = 0;
        for (const Lb of Hb) {
          const Qb = Lb.getSize(),
            Yb = Math.max(Qb.width, Qb.height);
          Yb > bb && (bb = Yb, rb = Qb.width === Qb.height ? bb : Qb)
        }
      }
      rb = rb || 512;
      const fb = [],
        mb = new Set;
      for (let Qb = 0; Qb < 4; Qb++) {
        const bb = Vb[Qb],
          Lb = ["RED", "GREEN", "BLUE", "ALPHA"][Qb];
        if (bb && VQ(bb)) {
          fb.push(`${Lb}_FROM_TEXTURE`);
          const bb = Sb[Qb];
          mb.add(bb)
        }
      }
      mb.forEach((bb => {
        fb.push(`USE_TEXTURE${bb}`)
      }));
      const Ab = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: Yb.MG().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            Yb.MG().isWebGPU ? await Promise.all([Qb.e(747).then((() => Qb(68639)))]) : await Promise.all([Qb.e(748).then((() => Qb(68641)))])
          },
          skipSceneRegistration: !0
        },
        Fb = new YQ(bb, rb, "textureMerger", Yb, Ab);
      Fb.refreshRate = -1, Fb.defines = fb.length > 0 ? "#define " + fb.join("\n#define ") + "\n" : "";
      for (let Qb = 0; Qb < Hb.length; Qb++) wb = Hb[Qb], (Xb = Fb).uOffset = wb.uOffset, Xb.vOffset = wb.vOffset, Xb.uScale = wb.uScale, Xb.vScale = wb.vScale, Xb.uAng = wb.uAng, Xb.vAng = wb.vAng, Xb.wAng = wb.wAng, Xb.uRotationCenter = wb.uRotationCenter, Xb.vRotationCenter = wb.vRotationCenter, Fb.setTexture(`inputTexture${Qb}`, Hb[Qb]);
      var wb, Xb;
      for (let Qb = 0; Qb < 4; Qb++) {
        const bb = Vb[Qb],
          Lb = ["red", "green", "blue", "alpha"][Qb];
        if (bb && VQ(bb)) {
          const Yb = Sb[Qb];
          Fb.setInt(`${Lb}TextureIndex`, Yb), Fb.setInt(`${Lb}SourceChannel`, bb.sourceChannel)
        } else {
          let Yb;
          Yb = bb && HQ(bb) ? bb.value : 3 === Qb ? 1 : 0, Fb.setFloat(`${Lb}ConstantValue`, Yb)
        }
      }
      return await new Promise(((bb, Lb) => {
        Fb.executeWhenReady((() => {
          try {
            Fb.render(), bb(Fb)
          } catch (Qb) {
            Lb(Qb instanceof Error ? Qb : new Error(String(Qb)))
          }
        }))
      }))
    }

    function rQ(bb, Lb) {
      return {
        texture: bb,
        sourceChannel: Lb
      }
    }

    function fQ(bb) {
      return {
        value: bb
      }
    }

    function mQ(bb, Lb, Qb, Yb) {
      return {
        red: bb,
        green: Lb,
        blue: Qb,
        alpha: Yb
      }
    }
    var AQ = Qb(44001),
      FQ = Qb(44109),
      wQ = Qb(40642),
      XQ = Qb(44169),
      GQ = Qb(44101);
    class TQ {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class kQ extends AQ.e {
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
        return !!this._options?.enableMultiview || this.ST > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new TQ;
        super(null), void 0 === bb.deterministicLockstep && (bb.deterministicLockstep = !1), void 0 !== bb.timeStep && (this._timeStep = bb.timeStep), void 0 === bb.lockstepMaxSteps && (bb.lockstepMaxSteps = 4), this._options = bb, wQ.d.SetMatrixPrecision(!!bb.useHighPrecisionMatrix), this._caps = {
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
        }, bb.enableMultiview && (this._caps.multiview = {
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
        }, bb.renderingCanvas && (this._renderingCanvas = bb.renderingCanvas), eb.d.Log(`Babylon.js v${AQ.e.Version} - Null engine`);
        const Lb = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Lb.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Lb.Blob = function() {})
      }
      createVertexBuffer(bb) {
        const Lb = new FQ.e;
        return Lb.references = 1, Lb
      }
      createIndexBuffer(bb) {
        const Lb = new FQ.e;
        return Lb.references = 1, Lb
      }
      clear(bb, Lb, Qb) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(bb, Lb, Qb) {
        this._cachedViewport = bb
      }
      createUniformBuffer(bb) {
        const Lb = new FQ.e;
        return Lb.references = 1, Lb.capacity = bb instanceof Array ? bb.length * Float32Array.BYTES_PER_ELEMENT : bb.byteLength, Lb
      }
      createDynamicUniformBuffer(bb) {
        return this.createUniformBuffer(bb)
      }
      updateUniformBuffer(bb, Lb, Qb, Yb) {}
      bindUniformBufferBase(bb, Lb, Qb) {}
      bindUniformBlock(bb, Lb, Qb) {}
      createShaderProgram(bb, Lb, Qb, Yb, Vb) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(bb, Lb) {
        return []
      }
      getAttributes(bb, Lb) {
        return []
      }
      bindSamplers(bb) {
        this._currentEffect = null
      }
      enableEffect(bb) {
        bb = null !== bb && (0, GQ.c)(bb) ? bb.effect : bb, this._currentEffect = bb, bb && (bb.onBind && bb.onBind(bb), bb._onBindObservable && bb._onBindObservable.notifyObservers(bb))
      }
      setStateCullFaceType(bb, Lb) {}
      setState(bb) {}
      setIntArray(bb, Lb) {
        return !0
      }
      setIntArray2(bb, Lb) {
        return !0
      }
      setIntArray3(bb, Lb) {
        return !0
      }
      setIntArray4(bb, Lb) {
        return !0
      }
      setFloatArray(bb, Lb) {
        return !0
      }
      setFloatArray2(bb, Lb) {
        return !0
      }
      setFloatArray3(bb, Lb) {
        return !0
      }
      setFloatArray4(bb, Lb) {
        return !0
      }
      setArray(bb, Lb) {
        return !0
      }
      setArray2(bb, Lb) {
        return !0
      }
      setArray3(bb, Lb) {
        return !0
      }
      setArray4(bb, Lb) {
        return !0
      }
      setMatrices(bb, Lb) {
        return !0
      }
      setMatrix3x3(bb, Lb) {
        return !0
      }
      setMatrix2x2(bb, Lb) {
        return !0
      }
      setFloat(bb, Lb) {
        return !0
      }
      setFloat2(bb, Lb, Qb) {
        return !0
      }
      setFloat3(bb, Lb, Qb, Yb) {
        return !0
      }
      setBool(bb, Lb) {
        return !0
      }
      setFloat4(bb, Lb, Qb, Yb, Vb) {
        return !0
      }
      setAlphaMode(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[Qb] !== bb && (this.alphaState.setAlphaBlend(0 !== bb, 0), Lb || this.setDepthWrite(0 === bb), this._alphaMode[Qb] = bb)
      }
      bindBuffers(bb, Lb, Qb) {}
      wipeCaches(bb) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, bb && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(bb, Lb, Qb, Yb) {}
      drawElementsType(bb, Lb, Qb, Yb) {}
      drawArraysType(bb, Lb, Qb, Yb) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(bb) {}
      createTexture(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Sb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          rb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const fb = new JL.e(this, 1),
          mb = String(bb);
        return fb.url = mb, fb.generateMipMaps = !Lb, fb.samplingMode = Vb, fb.invertY = Qb, fb.baseWidth = this._options.textureSize, fb.baseHeight = this._options.textureSize, fb.width = this._options.textureSize, fb.height = this._options.textureSize, rb && (fb.format = rb), Sb && (fb._buffer = Sb), fb.isReady = !0, Hb && setTimeout((() => {
          Hb(fb)
        })), this._internalTexturesCache.push(fb), fb
      }
      _createHardwareRenderTargetWrapper(bb, Lb, Qb) {
        const Yb = new XQ.c(bb, Lb, Qb, this);
        return this._renderTargetWrapperCache.push(Yb), Yb
      }
      createRenderTargetTexture(bb, Lb) {
        const Qb = this._createHardwareRenderTargetWrapper(!1, !1, bb),
          Yb = {};
        void 0 !== Lb && "object" === typeof Lb ? (Yb.generateMipMaps = Lb.generateMipMaps, Yb.generateDepthBuffer = void 0 === Lb.generateDepthBuffer || Lb.generateDepthBuffer, Yb.generateStencilBuffer = Yb.generateDepthBuffer && Lb.generateStencilBuffer, Yb.type = void 0 === Lb.type ? 0 : Lb.type, Yb.samplingMode = void 0 === Lb.samplingMode ? 3 : Lb.samplingMode) : (Yb.generateMipMaps = Lb, Yb.generateDepthBuffer = !0, Yb.generateStencilBuffer = !1, Yb.type = 0, Yb.samplingMode = 3);
        const Vb = new JL.e(this, 5);
        Qb.setTexture(Vb);
        const Hb = bb.width || bb,
          Sb = bb.height || bb;
        return Qb._generateDepthBuffer = Yb.generateDepthBuffer, Qb._generateStencilBuffer = !!Yb.generateStencilBuffer, Vb.baseWidth = Hb, Vb.baseHeight = Sb, Vb.width = Hb, Vb.height = Sb, Vb.isReady = !0, Vb.samples = 1, Vb.generateMipMaps = !!Yb.generateMipMaps, Vb.samplingMode = Yb.samplingMode, Vb.type = Yb.type, this._internalTexturesCache.push(Vb), Qb
      }
      createMultiviewRenderTargetTexture(bb, Lb) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const Qb = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: bb,
            height: Lb
          }),
          Yb = new JL.e(this, 5, !0);
        return Yb.baseWidth = bb, Yb.baseHeight = Lb, Yb.width = bb, Yb.height = Lb, Yb.isMultiview = !0, Yb.isReady = !0, Yb.format = 5, Yb.samples = 1, Qb.setTextures(Yb), Qb
      }
      bindMultiviewFramebuffer(bb) {
        this.bindFramebuffer(bb, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(bb, Lb) {
        const Qb = this._createHardwareRenderTargetWrapper(!1, !0, bb),
          Yb = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Lb
          };
        Yb.generateStencilBuffer = Yb.generateDepthBuffer && Yb.generateStencilBuffer, (1 !== Yb.type || this._caps.textureFloatLinearFiltering) && (2 !== Yb.type || this._caps.textureHalfFloatLinearFiltering) || (Yb.samplingMode = 1), Qb._generateDepthBuffer = Yb.generateDepthBuffer, Qb._generateStencilBuffer = !!Yb.generateStencilBuffer;
        const Vb = new JL.e(this, 5);
        return Vb.baseWidth = bb, Vb.baseHeight = bb, Vb.width = bb, Vb.height = bb, Vb.isReady = !0, Vb.isCube = !0, Vb.samples = 1, Vb.generateMipMaps = !!Yb.generateMipMaps, Vb.samplingMode = Yb.samplingMode, Vb.type = Yb.type, this._internalTexturesCache.push(Vb), Qb
      }
      updateTextureSamplingMode(bb, Lb) {
        Lb.samplingMode = bb
      }
      createRawTexture(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        let rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          mb = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ab = new JL.e(this, 3);
        return Ab.baseWidth = Lb, Ab.baseHeight = Qb, Ab.width = Lb, Ab.height = Qb, Ab.format = Yb, Ab.generateMipMaps = Vb, Ab.samplingMode = Sb, Ab.invertY = Hb, Ab._compression = rb, Ab.type = fb, Ab._useSRGBBuffer = mb, this._doNotHandleContextLost || (Ab._bufferView = bb), Ab
      }
      updateRawTexture(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        bb && (bb._bufferView = Lb, bb.format = Qb, bb.invertY = Yb, bb._compression = Vb, bb.type = Hb, bb._useSRGBBuffer = Sb)
      }
      bindFramebuffer(bb, Lb, Qb, Yb, Vb) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = bb, this._currentFramebuffer = null, this._cachedViewport && !Vb && this.setViewport(this._cachedViewport, Qb, Yb)
      }
      unBindFramebuffer(bb) {
        let Lb = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Lb && Lb(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(bb) {
        const Lb = new FQ.e;
        return Lb.references = 1, Lb.capacity = 1, Lb
      }
      updateDynamicTexture(bb, Lb, Qb) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(bb) {}
      updateDynamicIndexBuffer(bb, Lb) {}
      updateDynamicVertexBuffer(bb, Lb, Qb, Yb) {}
      _bindTextureDirectly(bb, Lb) {
        return this._boundTexturesCache[this._activeChannel] !== Lb && (this._boundTexturesCache[this._activeChannel] = Lb, !0)
      }
      _bindTexture(bb, Lb) {
        bb < 0 || this._bindTextureDirectly(0, Lb)
      }
      _deleteBuffer(bb) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(bb) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(bb, Lb, Qb, Yb, Vb) {}
      _uploadDataToTextureDirectly(bb, Lb) {}
      _uploadArrayBufferViewToTexture(bb, Lb) {}
      _uploadImageToTexture(bb, Lb) {}
    }
    Qb(44220), Qb(44262), Qb(44217);
    async function iQ(bb) {
      const Lb = bb.getInternalTexture();
      if (!Lb || 1 !== Lb.source) return null;
      if (Lb.invertY) {
        const Lb = bb.N_()?.MG();
        if (!(Lb instanceof kQ)) return null
      }
      const Qb = Lb._buffer;
      let Yb, Hb = bb.mimeType;
      try {
        Qb ? ArrayBuffer.isView(Qb) ? Yb = Qb.buffer.slice(Qb.byteOffset, Qb.byteOffset + Qb.byteLength) : Qb instanceof ArrayBuffer ? Yb = Qb : Qb instanceof Blob ? (Yb = await Qb.arrayBuffer(), Hb = Qb.type || Hb) : "string" === typeof Qb ? (Yb = await Vb.Tools.LoadFileAsync(Qb), Hb = (0, fb.c)(Qb) || Hb) : "undefined" !== typeof HTMLImageElement && Qb instanceof HTMLImageElement && (Yb = await Vb.Tools.LoadFileAsync(Qb.src), Hb = (0, fb.c)(Qb.src) || Hb) : (Yb = await Vb.Tools.LoadFileAsync(Lb.url), Hb = (0, fb.c)(Lb.url) || Hb)
      } catch {
        return null
      }
      if (Yb && !Hb && Lb.url) {
        const bb = Lb.url.match(/^data:([^;,]+)/);
        Hb = bb ? bb[1] : (0, fb.c)(Lb.url)
      }
      return Yb && Hb ? {
        data: Yb,
        mimeType: Hb
      } : null
    }
    const aQ = 1e-6,
      lQ = new kb.Color3(.04, .04, .04),
      NQ = 1024,
      sQ = kb.Color3.White(),
      xQ = kb.Color3.BlackReadOnly;

    function zQ(bb) {
      switch (bb) {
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

    function PQ(bb, Lb, Qb) {
      if (Lb < lQ.r) return 0;
      const Yb = lQ.r,
        Vb = bb * Qb / (1 - lQ.r) + Lb - 2 * lQ.r,
        Hb = Vb * Vb - 4 * Yb * (lQ.r - Lb);
      return lb.Clamp((-Vb + Math.sqrt(Hb)) / (2 * Yb), 0, 1)
    }

    function gQ(bb) {
      const Lb = bb.diffuseColor.toLinearSpace(bb.N_().MG().useExactSrgbConversions).scale(.5),
        Qb = bb.alpha,
        Yb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hb.i(0, 1),
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hb.i(0, .1),
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hb.i(0, .1),
            Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new hb.i(1300, .1);
          return function(bb, Lb, Qb, Yb, Vb) {
            return (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * (1 - bb) * (1 - bb) * bb * Qb + 3 * (1 - bb) * bb * bb * Yb + bb * bb * bb * Vb
          }(Math.pow(bb / Vb.x, .333333), Lb.y, Qb.y, Yb.y, Vb.y)
        }(lb.Clamp(bb.specularPower, 0, NQ));
      return {
        baseColorFactor: [Lb.r, Lb.g, Lb.b, Qb],
        metallicFactor: 0,
        roughnessFactor: Yb
      }
    }

    function JQ(bb, Lb) {
      Lb.needAlphaBlending() ? bb.alphaMode = "BLEND" : Lb.needAlphaTesting() && (bb.alphaMode = "MASK", bb.alphaCutoff = Lb.alphaCutOff)
    }

    function eQ(bb, Lb, Qb) {
      const Yb = new Uint8Array(bb * Lb * 4);
      for (let Vb = 0; Vb < Yb.length; Vb += 4) Yb[Vb] = Yb[Vb + 1] = Yb[Vb + 2] = Yb[Vb + 3] = 255;
      return xb.b.CreateRGBATexture(Yb, bb, Lb, Qb)
    }

    function KQ(bb) {
      if (bb instanceof Uint8Array) {
        const Lb = bb.length,
          Qb = new Float32Array(bb.length);
        for (let Yb = 0; Yb < Lb; ++Yb) Qb[Yb] = bb[Yb] / 255;
        return Qb
      }
      if (bb instanceof Float32Array) return bb;
      throw new Error("Unsupported pixel format!")
    }
    class pQ {
      constructor(bb) {
        this._exporter = bb, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(bb) {
        return bb ? this._textureMap.get(bb.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(bb, Lb) {
        const Qb = gQ(bb),
          Yb = {
            name: bb.name
          };
        if (null == bb.backFaceCulling || bb.backFaceCulling || (bb.twoSidedLighting || Vb.Tools.Warn(bb.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Yb.doubleSided = !0), Lb) {
          const Lb = [],
            Vb = bb.diffuseTexture;
          Vb && Lb.push(this.exportTextureAsync(Vb).then((bb => {
            bb && (Qb.baseColorTexture = bb)
          })));
          const Hb = bb.bumpTexture;
          Hb && Lb.push(this.exportTextureAsync(Hb).then((bb => {
            bb && (Yb.normalTexture = bb, 1 !== Hb.level && (Yb.normalTexture.scale = Hb.level))
          })));
          const Sb = bb.emissiveTexture;
          Sb && (Yb.emissiveFactor = [1, 1, 1], Lb.push(this.exportTextureAsync(Sb).then((bb => {
            bb && (Yb.emissiveTexture = bb)
          }))));
          const rb = bb.ambientTexture;
          rb && Lb.push(this.exportTextureAsync(rb).then((bb => {
            if (bb) {
              const Lb = {
                index: bb.index
              };
              Yb.occlusionTexture = Lb
            }
          }))), Lb.length > 0 && (this._exporter._materialNeedsUVsSet.add(bb), await Promise.all(Lb))
        }(bb.alpha < 1 || bb.opacityTexture) && (bb.alphaMode === zb.c.ALPHA_COMBINE ? Yb.alphaMode = "BLEND" : Vb.Tools.Warn(bb.name + ": glTF 2.0 does not support alpha mode: " + bb.alphaMode.toString())), bb.emissiveColor && !bb.emissiveColor.equalsWithEpsilon(xQ, aQ) && (Yb.emissiveFactor = bb.emissiveColor.hrb()), Yb.pbrMetallicRoughness = Qb, JQ(Yb, bb), await this._finishMaterialAsync(Yb, bb);
        const Hb = this._exporter._materials;
        return Hb.push(Yb), Hb.length - 1
      }
      async _finishMaterialAsync(bb, Lb) {
        const Qb = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", bb, Lb),
          Yb = [];
        for (const Vb of Qb) Yb.push(this.exportTextureAsync(Vb));
        await Promise.all(Yb), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", bb, Lb)
      }
      _resizeTexturesToSameDimensions(bb, Lb, Qb) {
        const Yb = bb ? bb.getSize() : {
            width: 0,
            height: 0
          },
          Vb = Lb ? Lb.getSize() : {
            width: 0,
            height: 0
          };
        let Hb, Sb;
        return Yb.width < Vb.width ? (Hb = bb && bb instanceof sb.c ? Nb.i.CreateResizedCopy(bb, Vb.width, Vb.height, !0) : eQ(Vb.width, Vb.height, Qb), Sb = Lb) : Yb.width > Vb.width ? (Sb = Lb && Lb instanceof sb.c ? Nb.i.CreateResizedCopy(Lb, Yb.width, Yb.height, !0) : eQ(Yb.width, Yb.height, Qb), Hb = bb) : (Hb = bb, Sb = Lb), {
          texture1: Hb,
          texture2: Sb
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(bb, Lb, Qb) {
        const Yb = new Array;
        if (!bb && !Lb) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const Vb = bb ? bb.N_() : Lb ? Lb.N_() : null;
        if (Vb) {
          const Hb = this._resizeTexturesToSameDimensions(bb, Lb, Vb),
            Sb = Hb.texture1?.getSize();
          let rb, fb;
          const mb = Sb.width,
            Ab = Sb.height,
            Fb = await Hb.texture1.readPixels(),
            wb = await Hb.texture2.readPixels();
          if (!Fb) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (rb = KQ(Fb), !wb) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          fb = KQ(wb);
          const Xb = fb.byteLength,
            Gb = new Uint8Array(Xb),
            Tb = new Uint8Array(Xb),
            ib = 4,
            ab = new kb.Color3(0, 0, 0);
          let lb = 0,
            Nb = 0;
          for (let bb = 0; bb < Ab; ++bb)
            for (let Lb = 0; Lb < mb; ++Lb) {
              const Yb = (mb * bb + Lb) * ib,
                Sb = {
                  diffuseColor: new kb.Color3(rb[Yb], rb[Yb + 1], rb[Yb + 2]).toLinearSpace(Vb.MG().useExactSrgbConversions).multiply(Qb.diffuseColor),
                  specularColor: new kb.Color3(fb[Yb], fb[Yb + 1], fb[Yb + 2]).toLinearSpace(Vb.MG().useExactSrgbConversions).multiply(Qb.specularColor),
                  glossiness: fb[Yb + 3] * Qb.glossiness
                },
                Ab = this._convertSpecularGlossinessToMetallicRoughness(Sb);
              ab.r = Math.max(ab.r, Ab.baseColor.r), ab.g = Math.max(ab.g, Ab.baseColor.g), ab.b = Math.max(ab.b, Ab.baseColor.b), lb = Math.max(lb, Ab.metallic), Nb = Math.max(Nb, Ab.roughness), Tb[Yb] = 255 * Ab.baseColor.r, Tb[Yb + 1] = 255 * Ab.baseColor.g, Tb[Yb + 2] = 255 * Ab.baseColor.b, Tb[Yb + 3] = Hb.texture1.hasAlpha ? 255 * rb[Yb + 3] : 255, Gb[Yb] = 0, Gb[Yb + 1] = 255 * Ab.roughness, Gb[Yb + 2] = 255 * Ab.metallic, Gb[Yb + 3] = 255
            }
          const sb = {
            baseColor: ab,
            metallic: lb,
            roughness: Nb
          };
          let xb = !1,
            zb = !1;
          for (let bb = 0; bb < Ab; ++bb)
            for (let Lb = 0; Lb < mb; ++Lb) {
              const Qb = (mb * bb + Lb) * ib;
              Tb[Qb] /= sb.baseColor.r > aQ ? sb.baseColor.r : 1, Tb[Qb + 1] /= sb.baseColor.g > aQ ? sb.baseColor.g : 1, Tb[Qb + 2] /= sb.baseColor.b > aQ ? sb.baseColor.b : 1;
              const Yb = kb.Color3.FromInts(Tb[Qb], Tb[Qb + 1], Tb[Qb + 2]).toGammaSpace(Vb.MG().useExactSrgbConversions);
              Tb[Qb] = 255 * Yb.r, Tb[Qb + 1] = 255 * Yb.g, Tb[Qb + 2] = 255 * Yb.b, Yb.equalsWithEpsilon(sQ, aQ) || (zb = !0), Gb[Qb + 1] /= sb.roughness > aQ ? sb.roughness : 1, Gb[Qb + 2] /= sb.metallic > aQ ? sb.metallic : 1;
              kb.Color3.FromInts(255, Gb[Qb + 1], Gb[Qb + 2]).equalsWithEpsilon(sQ, aQ) || (xb = !0)
            }
          return xb && Yb.push((0, Pb.EncodeImageAsync)(Gb, mb, Ab).then((bb => {
            sb.metallicRoughnessTextureData = bb
          }))), zb && Yb.push((0, Pb.EncodeImageAsync)(Tb, mb, Ab).then((bb => {
            sb.baseColorTextureData = bb
          }))), await Promise.all(Yb).then((() => sb))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(bb) {
        const Lb = this._getPerceivedBrightness(bb.diffuseColor),
          Qb = this._getPerceivedBrightness(bb.specularColor),
          Yb = 1 - this._getMaxComponent(bb.specularColor),
          Vb = PQ(Lb, Qb, Yb),
          Hb = bb.diffuseColor.scale(Yb / (1 - lQ.r) / Math.max(1 - Vb, aQ)),
          Sb = bb.specularColor.subtract(lQ.scale(1 - Vb)).scale(1 / Math.max(Vb, aQ));
        let rb = kb.Color3.Lerp(Hb, Sb, Vb * Vb);
        rb = rb.clampToRef(0, 1, rb);
        return {
          baseColor: rb,
          metallic: Vb,
          roughness: 1 - bb.glossiness
        }
      }
      _getPerceivedBrightness(bb) {
        return Math.sqrt(.299 * bb.r * bb.r + .587 * bb.g * bb.g + .114 * bb.b * bb.b)
      }
      _getMaxComponent(bb) {
        return Math.max(bb.r, Math.max(bb.g, bb.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = [],
          Ab = {
            baseColor: bb,
            metallic: Lb,
            roughness: Qb
          };
        if (fb)
          if (Sb instanceof RL) {
            if (Sb.geometryOpacityTexture) {
              const bb = Yb && Yb.getInternalTexture() ? Yb.getInternalTexture().uniqueId : 0,
                Lb = Sb.geometryOpacityTexture && Sb.geometryOpacityTexture.getInternalTexture() ? Sb.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                Qb = Number(`${bb}${Lb}`),
                Vb = this._textureMap.get(Qb);
              Vb ? rb.baseColorTexture = Vb : mb.push(SQ("baseColorOpacityTexture", mQ(Yb ? rQ(Yb, 0) : fQ(1), Yb ? rQ(Yb, 1) : fQ(1), Yb ? rQ(Yb, 2) : fQ(1), rQ(Sb.geometryOpacityTexture, 0)), Sb.N_()).then((async bb => {
                const Lb = await this.exportTextureAsync(bb, Qb);
                Lb && (rb.baseColorTexture = Lb)
              })))
            } else Yb && mb.push(this.exportTextureAsync(Yb).then((bb => {
              bb && (rb.baseColorTexture = bb)
            })));
            if (Sb._useMetallicFromMetallicTextureBlue && Vb) mb.push(this.exportTextureAsync(Vb).then((bb => {
              bb && (rb.metallicRoughnessTexture = bb)
            })));
            else if (Hb || Vb) {
              const bb = Vb && Vb.getInternalTexture() ? Vb.getInternalTexture().uniqueId : 0,
                Lb = Hb && Hb.getInternalTexture() ? Hb.getInternalTexture().uniqueId : 0,
                Qb = Number(`${bb}${Lb}`),
                Yb = this._textureMap.get(Qb);
              Yb ? rb.metallicRoughnessTexture = Yb : mb.push(SQ("MetalRoughTexture", mQ(Sb.ambientOcclusionTexture ? rQ(Sb.ambientOcclusionTexture, 0) : fQ(1), Hb ? rQ(Hb, 0) : fQ(1), Vb ? rQ(Vb, 0) : fQ(1)), Sb.N_()).then((async bb => {
                const Lb = await this.exportTextureAsync(bb, Qb);
                Lb && (rb.metallicRoughnessTexture = Lb)
              })))
            }
          } else Yb && mb.push(this.exportTextureAsync(Yb).then((bb => {
            bb && (rb.baseColorTexture = bb)
          }))), Vb && mb.push(this.exportTextureAsync(Vb).then((bb => {
            bb && (rb.metallicRoughnessTexture = bb)
          })));
        return mb.length > 0 && (this._exporter._materialNeedsUVsSet.add(Sb), await Promise.all(mb)), Ab
      }
      _getTextureSampler(bb) {
        const Lb = {};
        if (!bb || !(bb instanceof sb.c)) return Lb;
        const Qb = this._getGLTFTextureWrapMode(bb.wrapU);
        10497 !== Qb && (Lb.wrapS = Qb);
        const Yb = this._getGLTFTextureWrapMode(bb.wrapV);
        switch (10497 !== Yb && (Lb.wrapT = Yb), bb.samplingMode) {
          case sb.c.LINEAR_LINEAR:
            Lb.magFilter = 9729, Lb.minFilter = 9729;
            break;
          case sb.c.LINEAR_NEAREST:
            Lb.magFilter = 9729, Lb.minFilter = 9728;
            break;
          case sb.c.NEAREST_LINEAR:
            Lb.magFilter = 9728, Lb.minFilter = 9729;
            break;
          case sb.c.NEAREST_LINEAR_MIPLINEAR:
            Lb.magFilter = 9728, Lb.minFilter = 9987;
            break;
          case sb.c.NEAREST_NEAREST:
            Lb.magFilter = 9728, Lb.minFilter = 9728;
            break;
          case sb.c.NEAREST_LINEAR_MIPNEAREST:
            Lb.magFilter = 9728, Lb.minFilter = 9985;
            break;
          case sb.c.LINEAR_NEAREST_MIPNEAREST:
            Lb.magFilter = 9729, Lb.minFilter = 9984;
            break;
          case sb.c.LINEAR_NEAREST_MIPLINEAR:
            Lb.magFilter = 9729, Lb.minFilter = 9986;
            break;
          case sb.c.NEAREST_NEAREST_MIPLINEAR:
            Lb.magFilter = 9728, Lb.minFilter = 9986;
            break;
          case sb.c.LINEAR_LINEAR_MIPLINEAR:
            Lb.magFilter = 9729, Lb.minFilter = 9987;
            break;
          case sb.c.LINEAR_LINEAR_MIPNEAREST:
            Lb.magFilter = 9729, Lb.minFilter = 9985;
            break;
          case sb.c.NEAREST_NEAREST_MIPNEAREST:
            Lb.magFilter = 9728, Lb.minFilter = 9984
        }
        return Lb
      }
      _getGLTFTextureWrapMode(bb) {
        switch (bb) {
          case sb.c.WRAP_ADDRESSMODE:
            return 10497;
          case sb.c.CLAMP_ADDRESSMODE:
            return 33071;
          case sb.c.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return Vb.Tools.Error(`Unsupported Texture Wrap Mode ${bb}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(bb, Lb, Qb) {
        const Yb = {
            diffuseColor: bb._albedoColor,
            specularColor: bb._reflectivityColor,
            glossiness: bb._microSurface
          },
          Vb = bb._albedoTexture,
          Hb = bb._reflectivityTexture,
          Sb = bb._useMicroSurfaceFromReflectivityMapAlpha;
        if (Hb && !Sb) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((Vb || Hb) && Qb) {
          this._exporter._materialNeedsUVsSet.add(bb);
          const Qb = this._exportTextureSampler(Vb || Hb),
            Sb = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(Vb, Hb, Yb),
            rb = this._exporter._textures;
          if (Sb.baseColorTextureData) {
            const bb = await this._exportImageAsync(`baseColor${rb.length}`, Sb.baseColorTextureData);
            Lb.baseColorTexture = this._exportTextureInfo(bb, Qb, Vb?.coordinatesIndex)
          }
          if (Sb.metallicRoughnessTextureData) {
            const bb = await this._exportImageAsync(`metallicRoughness${rb.length}`, Sb.metallicRoughnessTextureData);
            Lb.metallicRoughnessTexture = this._exportTextureInfo(bb, Qb, Hb?.coordinatesIndex)
          }
          return Sb
        }
        return this._convertSpecularGlossinessToMetallicRoughness(Yb)
      }
      async exportPBRMaterialAsync(bb, Lb) {
        const Qb = {},
          Yb = {
            name: bb.name
          },
          Vb = bb.isMetallicWorkflow();
        if (Vb) {
          const Lb = bb._albedoColor,
            Yb = bb.alpha;
          Lb && (Qb.baseColorFactor = [Lb.r, Lb.g, Lb.b, Yb])
        }
        const Hb = Vb ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(bb._albedoColor, bb._metallic, bb._roughness, bb._albedoTexture, bb._metallicTexture, bb._metallicTexture, bb, Qb, Lb) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(bb, Qb, Lb);
        await this._setMetallicRoughnessPbrMaterialAsync(Hb, bb, Yb, Qb, Lb), await this._finishMaterialAsync(Yb, bb);
        const Sb = this._exporter._materials;
        return Sb.push(Yb), Sb.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(bb, Lb, Qb, Yb, Hb) {
        if (JQ(Qb, Lb), bb.baseColor.equalsWithEpsilon(sQ, aQ) && lb.WithinEpsilon(Lb.alpha, 1, aQ) || (Yb.baseColorFactor = [bb.baseColor.r, bb.baseColor.g, bb.baseColor.b, Lb.alpha]), null != bb.metallic && 1 !== bb.metallic && (Yb.metallicFactor = bb.metallic), null != bb.roughness && 1 !== bb.roughness && (Yb.roughnessFactor = bb.roughness), null == Lb.backFaceCulling || Lb.backFaceCulling || (Lb._twoSidedLighting || Vb.Tools.Warn(Lb.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Qb.doubleSided = !0), Hb) {
          const bb = [],
            Vb = Lb instanceof xL ? Lb._bumpTexture : Lb.geometryNormalTexture;
          Vb && bb.push(this.exportTextureAsync(Vb).then((bb => {
            bb && (Qb.normalTexture = bb, 1 !== Vb.level && (Qb.normalTexture.scale = Vb.level))
          })));
          const Hb = Lb instanceof xL ? Lb._ambientTexture : Lb.ambientOcclusionTexture;
          Hb && bb.push(new Promise((async bb => {
            if (Lb instanceof RL && Yb.metallicRoughnessTexture) {
              const Lb = this._exportTextureSampler(Hb),
                Qb = this._exporter._textures[Yb.metallicRoughnessTexture.index].source,
                Vb = this._exportTextureInfo(Qb, Lb, Hb.coordinatesIndex);
              return this._textureMap.set(Hb.uniqueId, Vb), this._exporter._extensionsPostExportTextures("exporter", Vb, Hb), bb(Vb)
            }
            return bb(await this.exportTextureAsync(Hb))
          })).then((async bb => {
            if (bb) {
              const Yb = {
                index: bb.index,
                texCoord: bb.texCoord,
                extensions: bb.extensions
              };
              Qb.occlusionTexture = Yb, Yb.strength = Lb instanceof xL ? Lb._ambientTextureStrength : Lb.ambientOcclusionTexture.level
            }
          })));
          const Sb = Lb instanceof xL ? Lb._emissiveTexture : Lb.emissionColorTexture;
          Sb && bb.push(this.exportTextureAsync(Sb).then((bb => {
            bb && (Qb.emissiveTexture = bb)
          }))), bb.length > 0 && (this._exporter._materialNeedsUVsSet.add(Lb), await Promise.all(bb))
        }
        const Sb = Lb instanceof xL ? Lb._emissiveColor : Lb.emissionColor;
        Sb.equalsWithEpsilon(xQ, aQ) || (Qb.emissiveFactor = Sb.hrb()), Qb.pbrMetallicRoughness = Yb
      }
      async exportOpenPBRMaterialAsync(bb, Lb) {
        const Qb = {},
          Yb = {
            name: bb.name
          },
          Vb = bb.baseColor,
          Hb = bb.geometryOpacity;
        Vb && (Qb.baseColorFactor = [Vb.r, Vb.g, Vb.b, Hb]);
        const Sb = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(bb.baseColor, bb.baseMetalness, bb.specularRoughness, bb.baseColorTexture, bb.baseMetalnessTexture, bb.specularRoughnessTexture, bb, Qb, Lb);
        await this._setMetallicRoughnessPbrMaterialAsync(Sb, bb, Yb, Qb, Lb), await this._finishMaterialAsync(Yb, bb);
        const rb = this._exporter._materials;
        return rb.push(Yb), rb.length - 1
      }
      async exportTextureAsync(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = this._textureMap.get(Lb ?? bb.uniqueId);
        if (Qb) return Qb;
        const Yb = this._exportTextureSampler(bb),
          Vb = await this._exportTextureImageAsync(bb);
        return Qb = this._exportTextureInfo(Vb, Yb, bb.coordinatesIndex), this._textureMap.set(Lb ?? bb.uniqueId, Qb), this._exporter._extensionsPostExportTextures("exporter", Qb, bb), Qb
      }
      async _exportTextureImageAsync(bb) {
        const Lb = bb.mimeType ?? "none",
          Qb = this._internalTextureToImage,
          Yb = bb.getInternalTexture().uniqueId;
        Qb[Yb] = Qb[Yb] || {};
        let Hb = Qb[Yb][Lb];
        return void 0 === Hb && (Hb = (async () => {
          const Qb = await iQ(bb);
          if (Qb && zQ(Qb.mimeType) && ("none" === Lb || Qb.mimeType === Lb)) return await this._exportImageAsync(bb.name, new Blob([Qb.data], {
            type: Qb.mimeType
          }));
          let Yb = "image/png";
          "none" !== Lb && (zQ(Lb) ? Yb = Lb : (Yb = "image/png", Vb.Tools.Warn(`Unsupported media type: ${Lb}. Exporting texture as PNG.`)));
          const Hb = bb.getSize(),
            Sb = await (0, Nb.f)(bb),
            rb = await (0, Pb.EncodeImageAsync)(Sb, Hb.width, Hb.height, Yb);
          return await this._exportImageAsync(bb.name, rb)
        })(), Qb[Yb][Lb] = Hb), await Hb
      }
      async _exportImageAsync(bb, Lb) {
        const Qb = this._exporter._images;
        let Yb;
        if (this._exporter._shouldUseGlb) {
          Yb = {
            name: bb,
            mimeType: Lb.type,
            bufferView: void 0
          };
          const Qb = await Lb.arrayBuffer(),
            Vb = this._exporter._bufferManager.createBufferView(new Uint8Array(Qb));
          this._exporter._bufferManager.setBufferView(Yb, Vb)
        } else {
          const Hb = bb.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Sb = function(bb) {
              switch (bb) {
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
            }(Lb.type);
          let rb = Hb + Sb;
          Qb.some((bb => bb.uri === rb)) && (rb = `${Hb}_${Vb.Tools.RandomId()}${Sb}`), Yb = {
            name: bb,
            uri: rb
          }, this._exporter._imageData[rb] = Lb
        }
        return Qb.push(Yb), Qb.length - 1
      }
      _exportTextureInfo(bb, Lb, Qb) {
        const Yb = this._exporter._textures;
        let Vb = Yb.findIndex((Qb => Qb.sampler == Lb && Qb.source === bb)); - 1 === Vb && (Vb = Yb.length, Yb.push({
          source: bb,
          sampler: Lb
        }));
        const Hb = {
          index: Vb
        };
        return Qb && (Hb.texCoord = Qb), Hb
      }
      _exportTextureSampler(bb) {
        const Lb = this._getTextureSampler(bb),
          Qb = this._exporter._samplers,
          Yb = Qb.findIndex((bb => bb.minFilter === Lb.minFilter && bb.magFilter === Lb.magFilter && bb.wrapS === Lb.wrapS && bb.wrapT === Lb.wrapT));
        return -1 !== Yb ? Yb : (Qb.push(Lb), Qb.length - 1)
      }
    }
    var MQ = Qb(44258),
      oQ = Qb(44404);
    (0, oQ.c)();
    var jQ = Qb(40630);
    const IQ = Yb.Matrix.Compose(new Yb.jG(-1, 1, 1), Yb.Quaternion.Identity(), Yb.jG.Zero());

    function EQ(bb, Lb) {
      if (!(bb instanceof Fb.b)) return !1;
      if (Lb) {
        if (!bb.getWorldMatrix().equalsWithEpsilon(Yb.Matrix.IdentityReadOnly, jQ.b)) return !1
      } else {
        if (!bb.getWorldMatrix().multiplyToRef(IQ, Yb.TmpVectors.Matrix[0]).equalsWithEpsilon(Yb.Matrix.IdentityReadOnly, jQ.b)) return !1
      }
      return !(bb instanceof wb.c && bb.geometry)
    }
    const OQ = Yb.jG.ZeroReadOnly,
      BQ = Yb.Quaternion.Identity(),
      hQ = Yb.jG.OneReadOnly,
      tQ = new Yb.jG(-1, 1, 1);

    function CQ(bb, Lb) {
      const {
        byteOffset: Qb,
        byteStride: Yb,
        type: Vb,
        normalized: Hb
      } = bb, Sb = bb.getSize(), rb = Lb.reduce(((bb, Lb) => Lb.getTotalVertices() > bb ? Lb.getTotalVertices() : bb), -Number.MAX_VALUE);
      return {
        byteOffset: Qb,
        byteStride: Yb,
        componentCount: Sb,
        type: Vb,
        count: rb * Sb,
        normalized: Hb,
        totalVertices: rb,
        kind: bb.getKind()
      }
    }

    function qQ(bb) {
      switch (bb) {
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

    function uQ(bb) {
      switch (bb) {
        case Ab.h.PositionKind:
        case Ab.h.NormalKind:
        case Ab.h.TangentKind:
        case Ab.h.ColorKind:
        case Ab.h.MatricesIndicesKind:
        case Ab.h.MatricesIndicesExtraKind:
        case Ab.h.MatricesWeightsKind:
        case Ab.h.MatricesWeightsExtraKind:
        case Ab.h.UVKind:
        case Ab.h.UV2Kind:
        case Ab.h.UV3Kind:
        case Ab.h.UV4Kind:
        case Ab.h.UV5Kind:
        case Ab.h.UV6Kind:
          return !0
      }
      return !1
    }

    function cQ(bb) {
      const Lb = Math.sqrt(bb.x * bb.x + bb.y * bb.y + bb.z * bb.z);
      Lb > 0 && (bb.x /= Lb, bb.y /= Lb, bb.z /= Lb)
    }

    function yQ(bb) {
      return bb.x *= -1, bb
    }

    function WQ(bb) {
      if (bb.x * bb.x + bb.y * bb.y > .5) {
        const Lb = Math.abs(bb.x),
          Qb = Math.abs(bb.y);
        if (Lb > Qb) {
          const Qb = Math.sign(bb.x);
          bb.x = Lb, bb.y *= -Qb, bb.z *= -Qb, bb.w *= Qb
        } else {
          const Lb = Math.sign(bb.y);
          bb.x *= -Lb, bb.y = Qb, bb.z *= Lb, bb.w *= -Lb
        }
      } else {
        const Lb = Math.abs(bb.z),
          Qb = Math.abs(bb.w);
        if (Lb > Qb) {
          const Qb = Math.sign(bb.z);
          bb.x *= -Qb, bb.y *= Qb, bb.z = Lb, bb.w *= -Qb
        } else {
          const Lb = Math.sign(bb.w);
          bb.x *= Lb, bb.y *= -Lb, bb.z *= -Lb, bb.w = Qb
        }
      }
      return bb
    }

    function DQ(bb) {
      bb.vYb(-bb.z, bb.w, bb.x, -bb.y)
    }

    function UQ(bb, Lb) {
      const Qb = Yb.jG.FromArrayToRef(Lb.translation || [0, 0, 0], 0, Yb.TmpVectors.jG[0]),
        Vb = Yb.Quaternion.FromArrayToRef(Lb.rotation || [0, 0, 0, 1], 0, Yb.TmpVectors.Quaternion[0]),
        Hb = Yb.Matrix.ComposeToRef(hQ, Vb, Qb, Yb.TmpVectors.Matrix[0]),
        Sb = Yb.jG.FromArrayToRef(bb.translation || [0, 0, 0], 0, Yb.TmpVectors.jG[2]),
        rb = Yb.Quaternion.FromArrayToRef(bb.rotation || [0, 0, 0, 1], 0, Yb.TmpVectors.Quaternion[1]),
        fb = Yb.Matrix.ComposeToRef(hQ, rb, Sb, Yb.TmpVectors.Matrix[1]);
      Hb.multiplyToRef(fb, fb), fb.decompose(void 0, Vb, Qb), Qb.equalsWithEpsilon(OQ, jQ.b) ? delete Lb.translation : Lb.translation = Qb.hrb(), Vb.equalsWithEpsilon(BQ, jQ.b) ? delete Lb.rotation : Lb.rotation = Vb.hrb(), Lb.scale && delete Lb.scale
    }

    function ZQ(bb, Lb) {
      if (!(Lb instanceof Fb.b)) return !1;
      if (!(1 === Lb.getChildren().length && 0 === bb.getChildren().length && bb.parent === Lb)) return !1;
      const Qb = bb.N_(),
        Yb = bb instanceof oQ.d && !Qb.useRightHandedSystem ? tQ : hQ;
      return !!Lb.gF.equalsWithEpsilon(Yb, jQ.b) || (eb.d.Warn(`Cannot collapse node ${bb.name} into parent node ${Lb.name} with modified scaling.`), !1)
    }

    function nQ(bb) {
      if (bb instanceof Array) {
        const Lb = new Float32Array(bb);
        return new Uint8Array(Lb.buffer, Lb.byteOffset, Lb.byteLength)
      }
      return ArrayBuffer.isView(bb) ? new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength) : new Uint8Array(bb)
    }

    function vQ(bb, Lb) {
      for (const [Qb, Yb] of Object.entries(bb)) {
        const Vb = Lb[Qb];
        (Array.isArray(Yb) && Array.isArray(Vb) && RQ(Yb, Vb) || Yb === Vb) && delete bb[Qb]
      }
      return bb
    }

    function RQ(bb, Lb) {
      return bb.length === Lb.length && bb.every(((bb, Qb) => bb === Lb[Qb]))
    }
    const dQ = new Map([
      [Int8Array, (bb, Lb, Qb) => bb.setInt8(Lb, Qb)],
      [Uint8Array, (bb, Lb, Qb) => bb.setUint8(Lb, Qb)],
      [Uint8ClampedArray, (bb, Lb, Qb) => bb.setUint8(Lb, Qb)],
      [Int16Array, (bb, Lb, Qb) => bb.setInt16(Lb, Qb, !0)],
      [Uint16Array, (bb, Lb, Qb) => bb.setUint16(Lb, Qb, !0)],
      [Int32Array, (bb, Lb, Qb) => bb.setInt32(Lb, Qb, !0)],
      [Uint32Array, (bb, Lb, Qb) => bb.setUint32(Lb, Qb, !0)],
      [Float32Array, (bb, Lb, Qb) => bb.setFloat32(Lb, Qb, !0)],
      [Float64Array, (bb, Lb, Qb) => bb.setFloat64(Lb, Qb, !0)]
    ]);
    class bY {
      writeTypedArray(bb) {
        this._checkGrowBuffer(bb.byteLength);
        const Lb = dQ.get(bb.constructor);
        for (let Qb = 0; Qb < bb.length; Qb++) Lb(this._dataView, this._byteOffset, bb[Qb]), this._byteOffset += bb.BYTES_PER_ELEMENT
      }
      constructor(bb) {
        this._data = new Uint8Array(bb), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(bb) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, bb), this._byteOffset++
      }
      writeInt8(bb) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, bb), this._byteOffset++
      }
      writeInt16(bb) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, bb, !0), this._byteOffset += 2
      }
      writeUInt16(bb) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, bb, !0), this._byteOffset += 2
      }
      writeInt32(bb) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, bb, !0), this._byteOffset += 4
      }
      writeUInt32(bb) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, bb, !0), this._byteOffset += 4
      }
      writeFloat32(bb) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, bb, !0), this._byteOffset += 4
      }
      writeFloat64(bb) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, bb, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(bb) {
        const Lb = this.byteOffset + bb;
        if (Lb > this._data.byteLength) {
          const bb = new Uint8Array(2 * Lb);
          bb.set(this._data), this._data = bb, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function LY(bb) {
      return bb % 4 === 0 ? 4 : bb % 2 === 0 ? 2 : 1
    }
    class QY {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(bb) {
        let Lb = 0;
        this._bufferViewToData.forEach((bb => {
          Lb += bb.byteLength
        }));
        const Qb = new bY(Lb),
          Yb = Array.from(this._bufferViewToData.keys()).sort(((bb, Lb) => LY(Lb.byteLength) - LY(bb.byteLength)));
        for (const Vb of Yb) {
          Vb.byteOffset = Qb.byteOffset, bb.push(Vb);
          const Lb = bb.length - 1,
            Yb = this.getPropertiesWithBufferView(Vb);
          for (const bb of Yb) bb.bufferView = Lb;
          Qb.writeTypedArray(this._bufferViewToData.get(Vb)), this._bufferViewToData.delete(Vb)
        }
        return Qb.getOutputData()
      }
      createBufferView(bb, Lb) {
        const Qb = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: bb.byteLength,
          byteStride: Lb
        };
        return this._bufferViewToData.set(Qb, bb), Qb
      }
      createAccessor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        this._verifyBufferView(bb);
        const rb = {
          bufferView: void 0,
          componentType: Qb,
          count: Yb,
          type: Lb,
          min: Hb?.min,
          max: Hb?.max,
          normalized: Sb,
          byteOffset: Vb
        };
        return this.setBufferView(rb, bb), this._accessorToBufferView.set(rb, bb), rb
      }
      setBufferView(bb, Lb) {
        this._verifyBufferView(Lb);
        this.getPropertiesWithBufferView(Lb).push(bb)
      }
      removeBufferView(bb) {
        const Lb = this.getPropertiesWithBufferView(bb);
        for (const Qb of Lb) void 0 !== Qb.bufferView && delete Qb.bufferView;
        this._bufferViewToData.delete(bb), this._bufferViewToProperties.delete(bb), this._accessorToBufferView.forEach(((Lb, Qb) => {
          Lb === bb && (void 0 !== Qb.byteOffset && delete Qb.byteOffset, this._accessorToBufferView.delete(Qb))
        }))
      }
      getBufferView(bb) {
        const Lb = this._accessorToBufferView.get(bb);
        return this._verifyBufferView(Lb), Lb
      }
      getPropertiesWithBufferView(bb) {
        return this._verifyBufferView(bb), this._bufferViewToProperties.set(bb, this._bufferViewToProperties.get(bb) ?? []), this._bufferViewToProperties.get(bb)
      }
      getData(bb) {
        return this._verifyBufferView(bb), this._bufferViewToData.get(bb)
      }
      _verifyBufferView(bb) {
        if (void 0 === bb || !this._bufferViewToData.has(bb)) throw new Error(`BufferView ${bb} not found in BufferManager.`)
      }
    }
    var YY = Qb(44413);
    (0, YY.f)();
    var VY = Qb(44648);
    (0, VY.h)();
    var HY = Qb(44453),
      SY = Qb(45199);
    (0, SY.h)();
    let rY = (() => {
      var bb;
      let Lb, Qb, Yb = [],
        Vb = [],
        Hb = [],
        Sb = [];
      return bb = class {
        get influence() {
          return this._influence
        }
        set influence(bb) {
          if (this._influence === bb) return;
          const Lb = this._influence;
          this._influence = bb, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Lb || 0 === bb)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(bb) {
          this._animationPropertiesOverride = bb
        }
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = bb, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new bQ.c, this._onDataLayoutChanged = new bQ.c, this.id = (0, gb.l)(this, Yb, void 0), this.morphTargetManager = ((0, gb.l)(this, Vb), (0, gb.l)(this, Hb, null)), this._animationPropertiesOverride = ((0, gb.l)(this, Sb), null), this.id = bb, this.morphTargetManager = rb, this._scene = Qb || Tb.e.LastCreatedScene, this.influence = Lb, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        FFb(bb) {
          const Lb = this.hasPositions;
          this._positions = bb, Lb !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(bb) {
          const Lb = this.hasNormals;
          this._normals = bb, Lb !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(bb) {
          const Lb = this.hasTangents;
          this._tangents = bb, Lb !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(bb) {
          const Lb = this.hasUVs;
          this._uvs = bb, Lb !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(bb) {
          const Lb = this.hasUV2s;
          this._uv2s = bb, Lb !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(bb) {
          const Lb = this.hasColors;
          this._colors = bb, Lb !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Lb = zL.b.Clone((() => new bb(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Lb._positions = this._positions, Lb._normals = this._normals, Lb._tangents = this._tangents, Lb._uvs = this._uvs, Lb._uv2s = this._uv2s, Lb._colors = this._colors, Lb
        }
        serialize() {
          const bb = {};
          return bb.name = this.name, bb.influence = this.influence, null != this.id && (bb.id = this.id), bb.uniqueId = this.uniqueId, bb.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (bb.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (bb.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (bb.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (bb.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (bb.colors = Array.prototype.slice.call(this.getColors())), zL.b.AppendSerializedAnimations(this, bb), bb
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Lb, Qb) {
          let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const Vb = new bb(Lb.name, Lb.influence, Qb, Yb);
          if (Vb.FFb(Lb.positions), null != Lb.id && (Vb.id = Lb.id), Lb.normals && Vb.setNormals(Lb.normals), Lb.tangents && Vb.setTangents(Lb.tangents), Lb.uvs && Vb.setUVs(Lb.uvs), Lb.uv2s && Vb.setUV2s(Lb.uv2s), Lb.colors && Vb.setColors(Lb.colors), Lb.animations) {
            for (let bb = 0; bb < Lb.animations.length; bb++) {
              const Qb = Lb.animations[bb],
                Yb = (0, qL.c)("BABYLON.Animation");
              Yb && Vb.animations.push(Yb.Parse(Qb))
            }
            Lb.autoAnimate && Qb && Qb.beginAnimation(Vb, Lb.autoAnimateFrom, Lb.autoAnimateTo, Lb.autoAnimateLoop, Lb.autoAnimateSpeed || 1)
          }
          return Vb
        }
        static FromMesh(Lb, Qb, Yb) {
          Qb || (Qb = Lb.name);
          const Vb = new bb(Qb, Yb, Lb.N_(), Lb.morphTargetManager);
          return Vb.FFb(Lb.getVerticesData(tb.j.PositionKind)), Lb.isVerticesDataPresent(tb.j.NormalKind) && Vb.setNormals(Lb.getVerticesData(tb.j.NormalKind)), Lb.isVerticesDataPresent(tb.j.TangentKind) && Vb.setTangents(Lb.getVerticesData(tb.j.TangentKind)), Lb.isVerticesDataPresent(tb.j.UVKind) && Vb.setUVs(Lb.getVerticesData(tb.j.UVKind)), Lb.isVerticesDataPresent(tb.j.UV2Kind) && Vb.setUV2s(Lb.getVerticesData(tb.j.UV2Kind)), Lb.isVerticesDataPresent(tb.j.ColorKind) && Vb.setColors(Lb.getVerticesData(tb.j.ColorKind)), Vb
        }
      }, (() => {
        const rb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Jb.E)()], Qb = [(0, Jb.E)()], (0, gb.i)(null, null, Lb, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: bb => "id" in bb,
            get: bb => bb.id,
            set: (bb, Lb) => {
              bb.id = Lb
            }
          },
          metadata: rb
        }, Yb, Vb), (0, gb.i)(null, null, Qb, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: bb => "morphTargetManager" in bb,
            get: bb => bb.morphTargetManager,
            set: (bb, Lb) => {
              bb.morphTargetManager = Lb
            }
          },
          metadata: rb
        }, Hb, Sb), rb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rb
        })
      })(), bb
    })();
    var fY, mY = Qb(45277),
      AY = Qb(44450);
    ! function(bb) {
      bb[bb.INTANGENT = 0] = "INTANGENT", bb[bb.OUTTANGENT = 1] = "OUTTANGENT"
    }(fY || (fY = {}));
    class FY {
      static _IsTransformable(bb) {
        return bb && (bb instanceof Fb.b || bb instanceof YY.d || bb instanceof AY.e)
      }
      static _CreateNodeAnimation(bb, Lb, Qb, Yb, Hb) {
        if (this._IsTransformable(bb)) {
          const Sb = [],
            rb = [],
            fb = Lb.getKeys(),
            mb = FY._CalculateMinMaxKeyFrames(fb),
            Ab = FY._DeduceInterpolation(fb, Qb, Yb),
            Fb = Ab.interpolationType,
            wb = Ab.shouldBakeAnimation;
          if (wb ? FY._CreateBakedAnimation(bb, Lb, Qb, mb.min, mb.max, Lb.framePerSecond, Hb, Sb, rb, mb, Yb) : "LINEAR" === Fb || "STEP" === Fb ? FY._CreateLinearOrStepAnimation(bb, Lb, Qb, Sb, rb, Yb) : "CUBICSPLINE" === Fb ? FY._CreateCubicSplineAnimation(bb, Lb, Qb, Sb, rb, Yb) : FY._CreateBakedAnimation(bb, Lb, Qb, mb.min, mb.max, Lb.framePerSecond, Hb, Sb, rb, mb, Yb), Sb.length && rb.length) {
            return {
              inputs: Sb,
              outputs: rb,
              samplerInterpolation: Fb,
              inputsMin: wb ? mb.min : Vb.Tools.FloatRound(mb.min / Lb.framePerSecond),
              inputsMax: wb ? mb.max : Vb.Tools.FloatRound(mb.max / Lb.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(bb) {
        let Lb = null,
          Qb = "VEC3",
          Yb = !1;
        const Hb = bb.targetProperty.split(".");
        switch (Hb[0]) {
          case "gF":
            Lb = "scale";
            break;
          case "position":
            Lb = "translation";
            break;
          case "rotation":
            Qb = "VEC4", Lb = "rotation";
            break;
          case "rotationQuaternion":
            Qb = "VEC4", Yb = !0, Lb = "rotation";
            break;
          case "influence":
            Qb = "SCALAR", Lb = "weights";
            break;
          default:
            Vb.Tools.Error(`Unsupported animatable property ${Hb[0]}`)
        }
        return Lb ? {
          animationChannelTargetPath: Lb,
          dataAccessorType: Qb,
          useQuaternion: Yb
        } : (Vb.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        let Fb;
        if (FY._IsTransformable(bb) && bb.animations)
          for (const wb of bb.animations) {
            if (Ab && !Ab(wb)) continue;
            const Vb = FY._DeduceAnimationInfo(wb);
            Vb && (Fb = {
              name: wb.name,
              samplers: [],
              channels: []
            }, FY._AddAnimation(`${wb.name}`, wb.hasRunningRuntimeAnimations ? Lb : Fb, bb, wb, Vb.dataAccessorType, Vb.animationChannelTargetPath, Yb, Hb, Sb, rb, Vb.useQuaternion, fb, mb), Fb.samplers.length && Fb.channels.length && Qb.push(Fb))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        let Fb;
        if (bb instanceof mY.d) {
          const Vb = bb.morphTargetManager;
          if (Vb)
            for (let wb = 0; wb < Vb.numTargets; ++wb) {
              const Xb = Vb.getTarget(wb);
              for (const Gb of Xb.animations) {
                if (Ab && !Ab(Gb)) continue;
                const Xb = new SY.d(`${Gb.name}`, "influence", Gb.framePerSecond, Gb.dataType, Gb.SV, Gb.enableBlending),
                  Tb = [],
                  kb = Gb.getKeys();
                for (let bb = 0; bb < kb.length; ++bb) {
                  const Lb = kb[bb];
                  for (let bb = 0; bb < Vb.numTargets; ++bb) bb == wb ? Tb.push(Lb) : Tb.push({
                    frame: Lb.frame,
                    value: 0
                  })
                }
                Xb.setKeys(Tb, !0);
                const ib = FY._DeduceAnimationInfo(Xb);
                ib && (Fb = {
                  name: Xb.name,
                  samplers: [],
                  channels: []
                }, FY._AddAnimation(Gb.name, Gb.hasRunningRuntimeAnimations ? Lb : Fb, bb, Xb, ib.dataAccessorType, ib.animationChannelTargetPath, Yb, Hb, Sb, rb, ib.useQuaternion, fb, mb, Vb.numTargets), Fb.samplers.length && Fb.channels.length && Qb.push(Fb))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        let Ab;
        if (bb.animationGroups) {
          const Fb = bb.animationGroups;
          for (const wb of Fb) {
            const Fb = new Map,
              Xb = new Map,
              Gb = new Set,
              Tb = wb.to - wb.from;
            Ab = {
              name: wb.name,
              channels: [],
              samplers: []
            };
            for (let Lb = 0; Lb < wb.targetedAnimations.length; ++Lb) {
              const mb = wb.targetedAnimations[Lb],
                Tb = mb.target,
                kb = mb.animation;
              if (fb && !fb(kb)) continue;
              const ib = rb.has(Tb);
              if (this._IsTransformable(Tb) || 1 === Tb.length && this._IsTransformable(Tb[0])) {
                const bb = FY._DeduceAnimationInfo(mb.animation);
                if (bb) {
                  const Lb = this._IsTransformable(Tb) ? Tb : this._IsTransformable(Tb[0]) ? Tb[0] : null;
                  Lb && FY._AddAnimation(`${kb.name}`, Ab, Lb, kb, bb.dataAccessorType, bb.animationChannelTargetPath, Qb, Yb, Vb, Hb, bb.useQuaternion, Sb, ib)
                }
              } else if (Tb instanceof rY || 1 === Tb.length && Tb[0] instanceof rY) {
                if (FY._DeduceAnimationInfo(mb.animation)) {
                  const Lb = Tb instanceof rY ? Tb : Tb[0];
                  if (Lb) {
                    const Qb = bb.morphTargetManagers.find((bb => {
                      for (let Qb = 0; Qb < bb.numTargets; ++Qb)
                        if (bb.getTarget(Qb) === Lb) return !0;
                      return !1
                    }));
                    if (Qb) {
                      const Yb = bb.meshes.find((bb => bb.morphTargetManager === Qb));
                      Yb && (Fb.has(Yb) || Fb.set(Yb, new Map), Fb.get(Yb)?.set(Lb, kb), Gb.add(Yb), Xb.set(Yb, kb))
                    }
                  }
                }
              }
            }
            Gb.forEach((bb => {
              const Lb = bb.morphTargetManager;
              let rb = null;
              const fb = [],
                mb = Xb.get(bb).getKeys(),
                Gb = mb.length;
              for (let Qb = 0; Qb < Gb; ++Qb)
                for (let Yb = 0; Yb < Lb.numTargets; ++Yb) {
                  const Vb = Lb.getTarget(Yb),
                    Hb = Fb.get(bb);
                  if (Hb) {
                    const Lb = Hb.get(Vb);
                    Lb ? (rb || (rb = new SY.d(`${wb.name}_${bb.name}_MorphWeightAnimation`, "influence", Lb.framePerSecond, SY.d.ANIMATIONTYPE_FLOAT, Lb.SV, Lb.enableBlending)), fb.push(Lb.getKeys()[Qb])) : fb.push({
                      frame: wb.from + Tb / Gb * Qb,
                      value: Vb.influence,
                      inTangent: mb[0].inTangent ? 0 : void 0,
                      outTangent: mb[0].outTangent ? 0 : void 0
                    })
                  }
                }
              rb.setKeys(fb, !0);
              const kb = FY._DeduceAnimationInfo(rb);
              kb && FY._AddAnimation(`${wb.name}_${bb.name}_MorphWeightAnimation`, Ab, bb, rb, kb.dataAccessorType, kb.animationChannelTargetPath, Qb, Yb, Vb, Hb, kb.useQuaternion, Sb, !1, Lb?.numTargets)
            })), Ab.channels.length && Ab.samplers.length && (mb?.set(wb, Lb.length), Lb.push(Ab))
          }
        }
      }
      static _AddAnimation(bb, Lb, Qb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb) {
        const Tb = FY._CreateNodeAnimation(Qb, Vb, Sb, Fb, wb);
        let kb, ib, ab, lb, Nb, sb;
        if (Tb) {
          if (Gb) {
            let bb, Lb = 0;
            const Qb = [];
            for (; Tb.inputs.length > 0;) bb = Tb.inputs.shift(), Lb % Gb == 0 && Qb.push(bb), Lb++;
            Tb.inputs = Qb
          }
          const bb = rb.get(Qb),
            Vb = new Float32Array(Tb.inputs);
          kb = fb.createBufferView(Vb), ib = fb.createAccessor(kb, "SCALAR", 5126, Tb.inputs.length, void 0, {
            min: [Tb.inputsMin],
            max: [Tb.inputsMax]
          }), Ab.push(ib), ab = Ab.length - 1;
          const mb = new Yb.Quaternion,
            Fb = new Yb.jG,
            wb = new Yb.jG,
            xb = Qb instanceof YY.d,
            zb = qQ(Hb),
            Pb = new Float32Array(Tb.outputs.length * zb);
          Tb.outputs.forEach((function(bb, Lb) {
            let Qb = bb;
            switch (Sb) {
              case "translation":
                Xb && (Yb.jG.FromArrayToRef(bb, 0, wb), yQ(wb), wb.toArray(Qb));
                break;
              case "rotation":
                4 === bb.length ? Yb.Quaternion.FromArrayToRef(bb, 0, mb) : (Qb = new Array(4), Yb.jG.FromArrayToRef(bb, 0, Fb), Yb.Quaternion.FromEulerVectorToRef(Fb, mb)), Xb && (WQ(mb), xb && DQ(mb)), mb.toArray(Qb)
            }
            Pb.set(Qb, Lb * zb)
          })), kb = fb.createBufferView(Pb), ib = fb.createAccessor(kb, Hb, 5126, Tb.outputs.length), Ab.push(ib), lb = Ab.length - 1, Nb = {
            interpolation: Tb.samplerInterpolation,
            input: ab,
            output: lb
          }, Lb.samplers.push(Nb), sb = {
            sampler: Lb.samplers.length - 1,
            target: {
              node: bb,
              path: Sb
            }
          }, Lb.channels.push(sb)
        }
      }
      static _CreateBakedAnimation(bb, Lb, Qb, Hb, Sb, rb, fb, mb, Ab, Fb, wb) {
        let Xb;
        const Gb = Yb.Quaternion.Identity();
        let Tb, kb, ib, ab, lb, Nb = null,
          sb = null;
        Fb.min = Vb.Tools.FloatRound(Hb / rb);
        const xb = Lb.getKeys();
        for (let Yb = 0, zb = xb.length; Yb < zb; ++Yb) {
          if (kb = xb[Yb], Yb + 1 < zb)
            if (ib = xb[Yb + 1], kb.value.equals && kb.value.equals(ib.value) || kb.value === ib.value) {
              if (0 !== Yb) continue;
              lb = kb.frame
            } else lb = ib.frame;
          else {
            if (ab = xb[Yb - 1], kb.value.equals && kb.value.equals(ab.value) || kb.value === ab.value) continue;
            lb = Sb
          }
          if (lb)
            for (let Yb = kb.frame; Yb <= lb; Yb += fb) {
              if (Tb = Vb.Tools.FloatRound(Yb / rb), Tb === Nb) continue;
              Nb = Tb, sb = Tb;
              const Hb = {
                key: 0,
                repeatCount: 0,
                SV: Lb.SV
              };
              Xb = Lb._interpolate(Yb, Hb), FY._SetInterpolatedValue(bb, Xb, Tb, Lb, Qb, Gb, mb, Ab, wb)
            }
        }
        sb && (Fb.max = sb)
      }
      static _ConvertFactorToVector3OrQuaternion(bb, Lb, Qb, Hb, Sb) {
        const rb = FY._GetBasePositionRotationOrScale(Lb, Hb, Sb),
          fb = Qb.targetProperty.split("."),
          mb = fb ? fb[1] : "",
          Ab = Sb ? Yb.Quaternion.FromArray(rb).normalize() : Yb.jG.FromArray(rb);
        switch (mb) {
          case "x":
          case "y":
          case "z":
            Ab[mb] = bb;
            break;
          case "w":
            Ab.w = bb;
            break;
          default:
            Vb.Tools.Error(`glTFAnimation: Unsupported component name "${mb}"!`)
        }
        return Ab
      }
      static _SetInterpolatedValue(bb, Lb, Qb, Vb, Hb, Sb, rb, fb, mb) {
        let Ab;
        rb.push(Qb), "weights" !== Hb ? (Vb.dataType === SY.d.ANIMATIONTYPE_FLOAT && (Lb = this._ConvertFactorToVector3OrQuaternion(Lb, bb, Vb, Hb, mb)), "rotation" === Hb ? (mb ? Sb = Lb : (Ab = Lb, Yb.Quaternion.RotationYawPitchRollToRef(Ab.y, Ab.x, Ab.z, Sb)), fb.push(Sb.hrb())) : (Ab = Lb, fb.push(Ab.hrb()))) : fb.push([Lb])
      }
      static _CreateLinearOrStepAnimation(bb, Lb, Qb, Yb, Vb, Hb) {
        for (const Sb of Lb.getKeys()) Yb.push(Sb.frame / Lb.framePerSecond), FY._AddKeyframeValue(Sb, Lb, Vb, Qb, bb, Hb)
      }
      static _CreateCubicSplineAnimation(bb, Lb, Qb, Yb, Vb, Hb) {
        Lb.getKeys().forEach((function(Sb) {
          Yb.push(Sb.frame / Lb.framePerSecond), FY._AddSplineTangent(fY.INTANGENT, Vb, Qb, "CUBICSPLINE", Sb, Hb), FY._AddKeyframeValue(Sb, Lb, Vb, Qb, bb, Hb), FY._AddSplineTangent(fY.OUTTANGENT, Vb, Qb, "CUBICSPLINE", Sb, Hb)
        }))
      }
      static _GetBasePositionRotationOrScale(bb, Lb, Qb) {
        let Vb;
        if ("rotation" === Lb)
          if (Qb) {
            Vb = (bb.rotationQuaternion ?? Yb.Quaternion.Identity()).hrb()
          } else {
            Vb = (bb.rotation ?? Yb.jG.Zero()).hrb()
          }
        else if ("translation" === Lb) {
          Vb = (bb.position ?? Yb.jG.Zero()).hrb()
        } else {
          Vb = (bb.gF ?? Yb.jG.One()).hrb()
        }
        return Vb
      }
      static _AddKeyframeValue(bb, Lb, Qb, Hb, Sb, rb) {
        let fb;
        const mb = Lb.dataType;
        if (mb === SY.d.ANIMATIONTYPE_VECTOR3) {
          let Lb = bb.value.hrb();
          if ("rotation" === Hb) {
            const bb = Yb.jG.FromArray(Lb);
            Lb = Yb.Quaternion.RotationYawPitchRoll(bb.y, bb.x, bb.z).hrb()
          }
          Qb.push(Lb)
        } else if (mb === SY.d.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Hb) Qb.push([bb.value]);
          else if (fb = this._ConvertFactorToVector3OrQuaternion(bb.value, Sb, Lb, Hb, rb), fb) {
            if ("rotation" === Hb) {
              const bb = rb ? fb : Yb.Quaternion.RotationYawPitchRoll(fb.y, fb.x, fb.z).normalize();
              Qb.push(bb.hrb())
            }
            Qb.push(fb.hrb())
          }
        } else mb === SY.d.ANIMATIONTYPE_QUATERNION ? Qb.push(bb.value.normalize().hrb()) : Vb.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(bb, Lb, Qb) {
        let Yb, Vb, Hb = !1;
        if ("rotation" === Lb && !Qb) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Sb = 0, rb = bb.length; Sb < rb; ++Sb)
          if (Vb = bb[Sb], Vb.inTangent || Vb.outTangent)
            if (Yb) {
              if ("CUBICSPLINE" !== Yb) {
                Yb = "LINEAR", Hb = !0;
                break
              }
            } else Yb = "CUBICSPLINE";
        else if (Yb) {
          if ("CUBICSPLINE" === Yb || Vb.interpolation && 1 === Vb.interpolation && "STEP" !== Yb) {
            Yb = "LINEAR", Hb = !0;
            break
          }
        } else Yb = Vb.interpolation && 1 === Vb.interpolation ? "STEP" : "LINEAR";
        return Yb || (Yb = "LINEAR"), {
          interpolationType: Yb,
          shouldBakeAnimation: Hb
        }
      }
      static _AddSplineTangent(bb, Lb, Qb, Vb, Hb, Sb) {
        let rb;
        const fb = bb === fY.INTANGENT ? Hb.inTangent : Hb.outTangent;
        if ("CUBICSPLINE" === Vb) {
          if ("rotation" === Qb)
            if (fb)
              if (Sb) rb = fb.hrb();
              else {
                const bb = fb;
                rb = Yb.Quaternion.RotationYawPitchRoll(bb.y, bb.x, bb.z).hrb()
              }
          else rb = [0, 0, 0, 0];
          else rb = "weights" === Qb ? fb ? [fb] : [0] : fb ? fb.hrb() : [0, 0, 0];
          Lb.push(rb)
        }
      }
      static _CalculateMinMaxKeyFrames(bb) {
        let Lb = 1 / 0,
          Qb = -1 / 0;
        return bb.forEach((function(bb) {
          Lb = Math.min(Lb, bb.frame), Qb = Math.max(Qb, bb.frame)
        })), {
          min: Lb,
          max: Qb
        }
      }
    }

    function wY(bb, Lb, Qb, Hb, Sb, rb) {
      const fb = {
          attributes: {},
          influence: bb.influence,
          name: bb.name
        },
        mb = Lb.geometry;
      if (!mb) return Vb.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), fb;
      const Fb = rb ? -1 : 1,
        wb = Yb.jG.Zero();
      let Xb, Gb;
      if (bb.hasPositions) {
        const Hb = bb.getPositions(),
          rb = mb.getVerticesData(Ab.h.PositionKind);
        if (rb) {
          const bb = new Float32Array(rb.length),
            Lb = [1 / 0, 1 / 0, 1 / 0],
            Vb = [-1 / 0, -1 / 0, -1 / 0];
          Gb = rb.length / 3, Xb = 0;
          for (let Qb = Xb; Qb < Gb; ++Qb) {
            const Sb = Yb.jG.FromArray(rb, 3 * Qb);
            Yb.jG.FromArray(Hb, 3 * Qb).subtractToRef(Sb, wb), wb.x *= Fb, Lb[0] = Math.min(Lb[0], wb.x), Vb[0] = Math.max(Vb[0], wb.x), Lb[1] = Math.min(Lb[1], wb.y), Vb[1] = Math.max(Vb[1], wb.y), Lb[2] = Math.min(Lb[2], wb.z), Vb[2] = Math.max(Vb[2], wb.z), bb[3 * Qb] = wb.x, bb[3 * Qb + 1] = wb.y, bb[3 * Qb + 2] = wb.z
          }
          const mb = Qb.createBufferView(bb, 12),
            Ab = Qb.createAccessor(mb, "VEC3", 5126, Hb.length / 3, 0, {
              min: Lb,
              max: Vb
            });
          Sb.push(Ab), fb.attributes.POSITION = Sb.length - 1
        } else Vb.Tools.Warn(`Morph target positions for mesh ${Lb.name} were not exported. Mesh does not have position vertex data`)
      }
      if (bb.hasNormals) {
        const Hb = bb.getNormals(),
          rb = mb.getVerticesData(Ab.h.NormalKind);
        if (rb) {
          const bb = new Float32Array(rb.length);
          Gb = rb.length / 3, Xb = 0;
          for (let Qb = Xb; Qb < Gb; ++Qb) {
            const Lb = Yb.jG.FromArray(rb, 3 * Qb).normalize();
            Yb.jG.FromArray(Hb, 3 * Qb).normalize().subtractToRef(Lb, wb), bb[3 * Qb] = wb.x * Fb, bb[3 * Qb + 1] = wb.y, bb[3 * Qb + 2] = wb.z
          }
          const Lb = Qb.createBufferView(bb, 12),
            Vb = Qb.createAccessor(Lb, "VEC3", 5126, Hb.length / 3, 0);
          Sb.push(Vb), fb.attributes.NORMAL = Sb.length - 1
        } else Vb.Tools.Warn(`Morph target normals for mesh ${Lb.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (bb.hasTangents) {
        const Hb = bb.getTangents(),
          rb = mb.getVerticesData(Ab.h.TangentKind);
        if (rb) {
          Gb = rb.length / 4;
          const bb = new Float32Array(3 * Gb);
          Xb = 0;
          for (let Qb = Xb; Qb < Gb; ++Qb) {
            const Lb = Yb.jG.FromArray(rb, 4 * Qb);
            cQ(Lb);
            const Vb = Yb.jG.FromArray(Hb, 3 * Qb);
            cQ(Vb), Vb.subtractToRef(Lb, wb), bb[3 * Qb] = wb.x * Fb, bb[3 * Qb + 1] = wb.y, bb[3 * Qb + 2] = wb.z
          }
          const Lb = Qb.createBufferView(bb, 12),
            Vb = Qb.createAccessor(Lb, "VEC3", 5126, Gb, 0);
          Sb.push(Vb), fb.attributes.TANGENT = Sb.length - 1
        } else Vb.Tools.Warn(`Morph target tangents for mesh ${Lb.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (bb.hasColors) {
        const Hb = bb.getColors(),
          rb = mb.getVerticesData(Ab.h.ColorKind),
          Fb = mb.getVertexBuffer(Ab.h.ColorKind);
        if (rb && Fb) {
          const bb = Fb.getSize();
          Gb = rb.length / bb;
          const Lb = new Float32Array(Gb * bb);
          Xb = 0;
          for (let Qb = Xb; Qb < Gb; ++Qb)
            if (3 === bb) {
              const Vb = Yb.jG.FromArray(rb, Qb * bb);
              Yb.jG.FromArray(Hb, Qb * bb).subtractToRef(Vb, wb), Lb[3 * Qb] = wb.x, Lb[3 * Qb + 1] = wb.y, Lb[3 * Qb + 2] = wb.z
            } else if (4 === bb) {
            const Vb = new Yb.Vector4,
              Sb = Yb.Vector4.FromArray(rb, Qb * bb);
            Yb.Vector4.FromArray(Hb, Qb * bb).subtractToRef(Sb, Vb), Lb[4 * Qb] = Vb.x, Lb[4 * Qb + 1] = Vb.y, Lb[4 * Qb + 2] = Vb.z, Lb[4 * Qb + 3] = Vb.w
          } else Vb.Tools.Warn(`Unsupported number of components for color attribute: ${bb}`);
          const mb = Qb.createBufferView(Lb, 4 * bb),
            Ab = Qb.createAccessor(mb, 3 === bb ? "VEC3" : "VEC4", 5126, Gb, 0);
          Sb.push(Ab), fb.attributes.COLOR_0 = Sb.length - 1
        } else Vb.Tools.Warn(`Morph target colors for mesh ${Lb.name} were not exported. Mesh does not have colors vertex data`)
      }
      return fb
    }
    var XY = Qb(57208);
    class GY {}
    GY.DEFAULT_COLOR = Wb.c.White(), GY.DEFAULT_WIDTH_ATTENUATED = 1, GY.DEFAULT_WIDTH = .1;
    var TY = Qb(45192);
    class kY {
      constructor(bb) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = bb
      }
      moveTo(bb, Lb) {
        this._currentPath = new TY.j(bb, Lb), this._tempPaths.push(this._currentPath)
      }
      lineTo(bb, Lb) {
        this._currentPath.addLineTo(bb, Lb)
      }
      quadraticCurveTo(bb, Lb, Qb, Yb) {
        this._currentPath.addQuadraticCurveTo(bb, Lb, Qb, Yb, this._resolution)
      }
      bezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
        this._currentPath.addBezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb, this._resolution)
      }
      extractHoles() {
        for (const bb of this._tempPaths) bb.area() > 0 ? this._holes.push(bb) : this._paths.push(bb);
        if (!this._paths.length && this._holes.length) {
          const bb = this._holes;
          this._holes = this._paths, this._paths = bb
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

    function iY(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = Hb.glyphs[bb] || Hb.glyphs["?"];
      if (!Sb) return null;
      const rb = new kY(Vb);
      if (Sb.o) {
        const bb = Sb.o.split(" ");
        for (let Vb = 0, Hb = bb.length; Vb < Hb;) {
          switch (bb[Vb++]) {
            case "m": {
              const Hb = parseInt(bb[Vb++]) * Lb + Qb,
                Sb = parseInt(bb[Vb++]) * Lb + Yb;
              rb.moveTo(Hb, Sb);
              break
            }
            case "l": {
              const Hb = parseInt(bb[Vb++]) * Lb + Qb,
                Sb = parseInt(bb[Vb++]) * Lb + Yb;
              rb.lineTo(Hb, Sb);
              break
            }
            case "q": {
              const Hb = parseInt(bb[Vb++]) * Lb + Qb,
                Sb = parseInt(bb[Vb++]) * Lb + Yb,
                fb = parseInt(bb[Vb++]) * Lb + Qb,
                mb = parseInt(bb[Vb++]) * Lb + Yb;
              rb.quadraticCurveTo(fb, mb, Hb, Sb);
              break
            }
            case "b": {
              const Hb = parseInt(bb[Vb++]) * Lb + Qb,
                Sb = parseInt(bb[Vb++]) * Lb + Yb,
                fb = parseInt(bb[Vb++]) * Lb + Qb,
                mb = parseInt(bb[Vb++]) * Lb + Yb,
                Ab = parseInt(bb[Vb++]) * Lb + Qb,
                Fb = parseInt(bb[Vb++]) * Lb + Yb;
              rb.bezierCurveTo(fb, mb, Ab, Fb, Hb, Sb);
              break
            }
          }
        }
      }
      return rb.extractHoles(), {
        offsetX: Sb.ha * Lb,
        shapePath: rb
      }
    }

    function aY(bb, Lb, Qb, Yb) {
      const Vb = Array.from(bb),
        Hb = Lb / Yb.resolution,
        Sb = (Yb.boundingBox.yMax - Yb.boundingBox.yMin + Yb.underlineThickness) * Hb,
        rb = [];
      let fb = 0,
        mb = 0;
      for (let Ab = 0; Ab < Vb.length; Ab++) {
        const bb = Vb[Ab];
        if ("\n" === bb) fb = 0, mb -= Sb;
        else {
          const Lb = iY(bb, Hb, fb, mb, Qb, Yb);
          Lb && (fb += Lb.offsetX, rb.push(Lb.shapePath))
        }
      }
      return rb
    }
    class lY {
      static ConvertPoints(bb, Lb) {
        if (bb.length && Array.isArray(bb) && "number" === typeof bb[0]) return [bb];
        if (bb.length && Array.isArray(bb[0]) && "number" === typeof bb[0][0]) return bb;
        if (bb.length && !Array.isArray(bb[0]) && bb[0] instanceof hb.l) {
          const Lb = [];
          for (let Qb = 0; Qb < bb.length; Qb++) {
            const Yb = bb[Qb];
            Lb.push(Yb.x, Yb.y, Yb.z)
          }
          return [Lb]
        }
        if (bb.length > 0 && Array.isArray(bb[0]) && bb[0].length > 0 && bb[0][0] instanceof hb.l) {
          const Lb = [],
            Qb = bb;
          for (const bb of Qb) Lb.push(bb.flatMap((bb => [bb.x, bb.y, bb.z])));
          return Lb
        }
        if (bb instanceof Float32Array) {
          if (Lb?.floatArrayStride) {
            const Qb = [],
              Yb = 3 * Lb.floatArrayStride;
            for (let Lb = 0; Lb < bb.length; Lb += Yb) {
              const Vb = new Array(Yb);
              for (let Qb = 0; Qb < Yb; Qb++) Vb[Qb] = bb[Lb + Qb];
              Qb.push(Vb)
            }
            return Qb
          }
          return [Array.from(bb)]
        }
        if (bb.length && bb[0] instanceof Float32Array) {
          const Lb = [];
          for (const Qb of bb) Lb.push(Array.from(Qb));
          return Lb
        }
        return []
      }
      static OmitZeroLengthPredicate(bb, Lb, Qb) {
        const Yb = [];
        return Lb.subtract(bb).lengthSquared() > 0 && Yb.push([bb, Lb]), Qb.subtract(Lb).lengthSquared() > 0 && Yb.push([Lb, Qb]), bb.subtract(Qb).lengthSquared() > 0 && Yb.push([Qb, bb]), 0 === Yb.length ? null : Yb
      }
      static OmitDuplicatesPredicate(bb, Lb, Qb, Yb) {
        const Vb = [];
        return lY._SearchInPoints(bb, Lb, Yb) || Vb.push([bb, Lb]), lY._SearchInPoints(Lb, Qb, Yb) || Vb.push([Lb, Qb]), lY._SearchInPoints(Qb, bb, Yb) || Vb.push([Qb, bb]), 0 === Vb.length ? null : Vb
      }
      static _SearchInPoints(bb, Lb, Qb) {
        for (const Yb of Qb)
          for (let Qb = 0; Qb < Yb.length; Qb++)
            if (Yb[Qb]?.equals(bb) && (Yb[Qb + 1]?.equals(Lb) || Yb[Qb - 1]?.equals(Lb))) return !0;
        return !1
      }
      static MeshesToLines(bb, Lb) {
        const Qb = [];
        for (let Yb = 0; Yb < bb.length; Yb++) {
          const Vb = bb[Yb],
            Hb = Vb.getVerticesData(tb.j.PositionKind),
            Sb = Vb.trb();
          if (Hb && Sb)
            for (let bb = 0, rb = 0; bb < Sb.length; bb++) {
              const fb = 3 * Sb[rb++],
                mb = 3 * Sb[rb++],
                Ab = 3 * Sb[rb++],
                Fb = new hb.l(Hb[fb], Hb[fb + 1], Hb[fb + 2]),
                wb = new hb.l(Hb[mb], Hb[mb + 1], Hb[mb + 2]),
                Xb = new hb.l(Hb[Ab], Hb[Ab + 1], Hb[Ab + 2]);
              if (Lb) {
                const rb = Lb(Fb, wb, Xb, Qb, bb, fb, Vb, Yb, Hb, Sb);
                if (rb)
                  for (const bb of rb) Qb.push(bb)
              } else Qb.push([Fb, wb], [wb, Xb], [Xb, Fb])
            }
        }
        return Qb
      }
      static ToVector3Array(bb) {
        if (Array.isArray(bb[0])) {
          const Lb = [],
            Qb = bb;
          for (const bb of Qb) {
            const Qb = [];
            for (let Lb = 0; Lb < bb.length; Lb += 3) Qb.push(new hb.l(bb[Lb], bb[Lb + 1], bb[Lb + 2]));
            Lb.push(Qb)
          }
          return Lb
        }
        const Lb = bb,
          Qb = [];
        for (let Yb = 0; Yb < Lb.length; Yb += 3) Qb.push(new hb.l(Lb[Yb], Lb[Yb + 1], Lb[Yb + 2]));
        return Qb
      }
      static ToNumberArray(bb) {
        return bb.flatMap((bb => [bb.x, bb.y, bb.z]))
      }
      static GetPointsCountInfo(bb) {
        const Lb = new Array(bb.length);
        let Qb = 0;
        for (let Yb = bb.length; Yb--;) Lb[Yb] = bb[Yb].length / 3, Qb += Lb[Yb];
        return {
          total: Qb,
          counts: Lb
        }
      }
      static GetLineLength(bb) {
        if (0 === bb.length) return 0;
        let Lb;
        Lb = "number" === typeof bb[0] ? lY.ToVector3Array(bb) : bb;
        const Qb = hb.h.jG[0];
        let Yb = 0;
        for (let Vb = 0; Vb < Lb.length - 1; Vb++) {
          const bb = Lb[Vb];
          Yb += Lb[Vb + 1].subtractToRef(bb, Qb).length()
        }
        return Yb
      }
      static GetLineLengthArray(bb, Lb) {
        const Qb = Lb ? new Float32Array(Lb, 0, bb.length / 3) : new Float32Array(bb.length / 3);
        let Yb = 0;
        for (let Vb = 0, Hb = bb.length / 3 - 1; Vb < Hb; Vb++) {
          let Lb = bb[3 * Vb + 0],
            Hb = bb[3 * Vb + 1],
            Sb = bb[3 * Vb + 2];
          Lb -= bb[3 * Vb + 3], Hb -= bb[3 * Vb + 4], Sb -= bb[3 * Vb + 5];
          Yb += Math.sqrt(Lb * Lb + Hb * Hb + Sb * Sb), Qb[Vb + 1] = Yb
        }
        return Qb
      }
      static SegmentizeSegmentByCount(bb, Lb, Qb) {
        const Yb = [],
          Vb = Lb.subtract(bb),
          Hb = hb.h.jG[0];
        Hb.sYb(Qb);
        const Sb = hb.h.jG[1];
        Vb.divideToRef(Hb, Sb);
        let rb = bb.clone();
        Yb.push(rb);
        for (let fb = 0; fb < Qb; fb++) rb = rb.clone(), Yb.push(rb.addInPlace(Sb));
        return Yb
      }
      static SegmentizeLineBySegmentLength(bb, Lb) {
        const Qb = bb[0] instanceof hb.l ? lY.GetLineSegments(bb) : "number" === typeof bb[0] ? lY.GetLineSegments(lY.ToVector3Array(bb)) : bb,
          Yb = [];
        for (const Vb of Qb)
          if (Vb.length > Lb) {
            const bb = lY.SegmentizeSegmentByCount(Vb.point1, Vb.point2, Math.ceil(Vb.length / Lb));
            for (const Lb of bb) Yb.push(Lb)
          } else Yb.push(Vb.point1), Yb.push(Vb.point2);
        return Yb
      }
      static SegmentizeLineBySegmentCount(bb, Lb) {
        const Qb = "number" === typeof bb[0] ? lY.ToVector3Array(bb) : bb,
          Yb = lY.GetLineLength(Qb) / Lb;
        return lY.SegmentizeLineBySegmentLength(Qb, Yb)
      }
      static GetLineSegments(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < bb.length - 1; Qb++) {
          const Yb = bb[Qb],
            Vb = bb[Qb + 1],
            Hb = Vb.subtract(Yb).length();
          Lb.push({
            point1: Yb,
            point2: Vb,
            length: Hb
          })
        }
        return Lb
      }
      static GetMinMaxSegmentLength(bb) {
        const Lb = lY.GetLineSegments(bb).sort((bb => bb.length));
        return {
          min: Lb[0].length,
          max: Lb[Lb.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vb = Lb * Qb;
        let Hb = 0,
          Sb = 0;
        const rb = bb.length;
        for (let mb = 0; mb < rb; mb++) {
          if (Vb <= Hb + bb[mb].length) {
            Sb = mb;
            break
          }
          Hb += bb[mb].length
        }
        const fb = (Vb - Hb) / bb[Sb].length;
        return bb[Sb].point2.subtractToRef(bb[Sb].point1, hb.h.jG[0]), hb.h.jG[0].scaleToRef(fb, hb.h.jG[1]), Yb || hb.h.jG[1].addInPlace(bb[Sb].point1), hb.h.jG[1].clone()
      }
      static GetCircleLinePoints(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Lb;
        const Hb = [];
        for (let Sb = 0; Sb <= Lb; Sb++) Hb.push(new hb.l(Math.cos(Sb * Vb) * bb, Math.sin(Sb * Vb) * Yb, Qb));
        return Hb
      }
      static GetBezierLinePoints(bb, Lb, Qb, Yb) {
        return TY.f.CreateQuadraticBezier(bb, Lb, Qb, Yb).getPoints().flatMap((bb => [bb.x, bb.y, bb.z]))
      }
      static GetArrowCap(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [bb.clone(), bb.add(Lb.multiplyByFloats(Qb, Qb, Qb))],
          widths: [Yb, Vb, Hb, Sb]
        }
      }
      static GetPointsFromText(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Sb = [],
          rb = aY(bb, Lb, Qb, Yb);
        for (const fb of rb) {
          for (const bb of fb.paths) {
            const Lb = [],
              Qb = bb.getPoints();
            for (const bb of Qb) Lb.push(bb.x, bb.y, Vb);
            Sb.push(Lb)
          }
          if (Hb)
            for (const bb of fb.holes) {
              const Lb = [],
                Qb = bb.getPoints();
              for (const bb of Qb) Lb.push(bb.x, bb.y, Vb);
              Sb.push(Lb)
            }
        }
        return Sb
      }
      static Color3toRGBAUint8(bb) {
        const Lb = new Uint8Array(4 * bb.length);
        for (let Qb = 0, Yb = 0; Qb < bb.length; Qb++) Lb[Yb++] = 255 * bb[Qb].r, Lb[Yb++] = 255 * bb[Qb].g, Lb[Yb++] = 255 * bb[Qb].b, Lb[Yb++] = 255;
        return Lb
      }
      static CreateColorsTexture(bb, Lb, Qb, Yb) {
        const Vb = Yb.MG().getCaps().maxTextureSize ?? 1,
          Hb = Lb.length > Vb ? Vb : Lb.length,
          Sb = Math.ceil(Lb.length / Vb);
        Sb > 1 && (Lb = [...Lb, ...Array(Hb * Sb - Lb.length).fill(Lb[0])]);
        const rb = lY.Color3toRGBAUint8(Lb),
          fb = new xb.b(rb, Hb, Sb, AQ.e.TEXTUREFORMAT_RGBA, Yb, !1, !0, Qb);
        return fb.name = bb, fb
      }
      static PrepareEmptyColorsTexture(bb) {
        if (!GY.EmptyColorsTexture) {
          const Lb = new Uint8Array(4);
          GY.EmptyColorsTexture = new xb.b(Lb, 1, 1, AQ.e.TEXTUREFORMAT_RGBA, bb, !1, !1, xb.b.NEAREST_NEAREST), GY.EmptyColorsTexture.name = "grlEmptyColorsTexture", GY.EmptyColorsTexture.x_.addOnce((() => {
            GY.EmptyColorsTexture = null
          }))
        }
        return GY.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        GY.EmptyColorsTexture?.dispose(), GY.EmptyColorsTexture = null
      }
      static BooleanToNumber(bb) {
        return bb ? 1 : 0
      }
    }
    class NY extends Cb.d {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class sY extends qb.c {
      isCompatible(bb) {
        return !0
      }
      constructor(bb, Lb, Qb) {
        Qb = Qb || {
          color: GY.DEFAULT_COLOR
        };
        const Yb = new NY;
        Yb.GREASED_LINE_HAS_COLOR = !!Qb.color && !Qb.useColors, Yb.GREASED_LINE_SIZE_ATTENUATION = Qb.sizeAttenuation ?? !1, Yb.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === Qb.colorDistributionType, Yb.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Lb ?? bb.N_()).useRightHandedSystem, Yb.GREASED_LINE_CAMERA_FACING = Qb.cameraFacing ?? !0, super(bb, sY.GREASED_LINE_MATERIAL_NAME, 200, Yb, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = Qb?.forceGLSL || sY.ForceGLSL, this._scene = Lb ?? bb.N_(), this._engine = this._scene.MG(), this._cameraFacing = Qb.cameraFacing ?? !0, this.visibility = Qb.visibility ?? 1, this.useDash = Qb.useDash ?? !1, this.dashRatio = Qb.dashRatio ?? .5, this.dashOffset = Qb.dashOffset ?? 0, this.width = Qb.width ? Qb.width : Qb.sizeAttenuation ? GY.DEFAULT_WIDTH_ATTENUATED : GY.DEFAULT_WIDTH, this._sizeAttenuation = Qb.sizeAttenuation ?? !1, this.colorMode = Qb.colorMode ?? 0, this._color = Qb.color ?? null, this.useColors = Qb.useColors ?? !1, this._colorsDistributionType = Qb.colorDistributionType ?? 0, this.colorsSampling = Qb.colorsSampling ?? xb.b.NEAREST_NEAREST, this._colors = Qb.colors ?? null, this.dashCount = Qb.dashCount ?? 1, this.resolution = Qb.resolution ?? new hb.i(this._engine.getRenderWidth(), this._engine.getRenderHeight()), Qb.colorsTexture ? this.colorsTexture = Qb.colorsTexture : this._colors ? this.colorsTexture = lY.CreateColorsTexture(`${bb.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? GY.DEFAULT_COLOR, lY.PrepareEmptyColorsTexture(this._scene)), this._engine.x_.add((() => {
          lY.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(bb) {
        bb.push("grl_offsets"), bb.push("grl_widths"), bb.push("grl_colorPointers"), bb.push("grl_counters"), this._cameraFacing ? (bb.push("grl_previousAndSide"), bb.push("grl_nextAndCounters")) : bb.push("grl_slopes")
      }
      getSamplers(bb) {
        bb.push("grl_colors")
      }
      getActiveTextures(bb) {
        this.colorsTexture && bb.push(this.colorsTexture)
      }
      getUniforms() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Lb = [{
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
        return this._cameraFacing && Lb.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === bb && Lb.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Lb,
          vertex: this._cameraFacing && this._isGLSL(bb) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(bb) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(bb) {
        if (this._cameraFacing) {
          bb.OYb("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || bb.OYb("viewProjection", this._scene.getTransformMatrix());
          const Lb = hb.h.Vector4[0];
          Lb.x = this._aspect, Lb.y = this._resolution.x, Lb.z = this._resolution.y, Lb.w = this.width, bb.updateVector4("grl_aspect_resolution_lineWidth", Lb)
        }
        const Lb = hb.h.Vector4[0];
        Lb.x = lY.BooleanToNumber(this.useDash), Lb.y = this._dashArray, Lb.z = this.dashOffset, Lb.w = this.dashRatio, bb.updateVector4("grl_dashOptions", Lb);
        const Qb = hb.h.Vector4[1];
        Qb.x = this.colorMode, Qb.y = this.visibility, Qb.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, Qb.w = lY.BooleanToNumber(this.useColors), bb.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", Qb), this._color && bb.updateColor3("grl_singleColor", this._color);
        const Yb = this.colorsTexture ?? GY.EmptyColorsTexture;
        bb.setTexture("grl_colors", Yb), bb.updateFloat2("grl_textureSize", Yb?.getSize().width ?? 1, Yb?.getSize().height ?? 1)
      }
      prepareDefines(bb, Lb, Qb) {
        bb.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, bb.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, bb.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, bb.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Lb.useRightHandedSystem, bb.GREASED_LINE_CAMERA_FACING = this._cameraFacing, bb.GREASED_LINE_USE_OFFSETS = !!Qb.offsets
      }
      getClassName() {
        return sY.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Lb) ? function(bb, Lb) {
          if ("vertex" === bb) {
            const bb = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Lb && (bb["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), bb
          }
          return "fragment" === bb ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(bb, this._cameraFacing) : function(bb, Lb) {
          if ("vertex" === bb) {
            const bb = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Lb && (bb["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), bb
          }
          return "fragment" === bb ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(bb, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(bb) {
        this.setColors(bb)
      }
      setColors(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = this._colors?.length ?? 0;
        if (this._colors = bb, null !== bb && 0 !== bb.length) {
          if (!Lb || Qb)
            if (this.colorsTexture && Yb === bb.length && !Qb) {
              const Lb = lY.Color3toRGBAUint8(bb);
              this.colorsTexture.update(Lb)
            } else this.colorsTexture?.dispose(), this.colorsTexture = lY.CreateColorsTexture(`${this._material.name}-colors-texture`, bb, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(bb) {
        this._dashCount = bb, this._dashArray = 1 / bb
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(bb) {
        this._sizeAttenuation = bb, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(bb) {
        this.setColor(bb)
      }
      setColor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== bb || null !== this._color && null === bb ? (this._color = bb, Lb || this.markAllDefinesAsDirty()) : this._color = bb
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(bb) {
        this._colorsDistributionType = bb, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(bb) {
        this._aspect = bb.x / bb.y, this._resolution = bb
      }
      serialize() {
        const bb = super.serialize(),
          Lb = {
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
        return this._colors && (Lb.colors = this._colors), this._color && (Lb.color = this._color), bb.greasedLineMaterialOptions = Lb, bb
      }
      parse(bb, Lb, Qb) {
        super.parse(bb, Lb, Qb);
        const Yb = bb.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), Yb.color && this.setColor(Yb.color, !0), Yb.colorDistributionType && (this.colorsDistributionType = Yb.colorDistributionType), Yb.colors && (this.colors = Yb.colors), Yb.colorsSampling && (this.colorsSampling = Yb.colorsSampling), Yb.colorMode && (this.colorMode = Yb.colorMode), Yb.useColors && (this.useColors = Yb.useColors), Yb.visibility && (this.visibility = Yb.visibility), Yb.useDash && (this.useDash = Yb.useDash), Yb.dashCount && (this.dashCount = Yb.dashCount), Yb.dashRatio && (this.dashRatio = Yb.dashRatio), Yb.dashOffset && (this.dashOffset = Yb.dashOffset), Yb.width && (this.width = Yb.width), Yb.sizeAttenuation && (this.sizeAttenuation = Yb.sizeAttenuation), Yb.resolution && (this.resolution = Yb.resolution), this.colors ? this.colorsTexture = lY.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Lb) : lY.PrepareEmptyColorsTexture(Lb), this.markAllDefinesAsDirty()
      }
      copyTo(bb) {
        const Lb = bb;
        Lb.colorsTexture?.dispose(), this._colors && (Lb.colorsTexture = lY.CreateColorsTexture(`${Lb._material.name}-colors-texture`, this._colors, Lb.colorsSampling, this._scene)), Lb.setColor(this.color, !0), Lb.colorsDistributionType = this.colorsDistributionType, Lb.colorsSampling = this.colorsSampling, Lb.colorMode = this.colorMode, Lb.useColors = this.useColors, Lb.visibility = this.visibility, Lb.useDash = this.useDash, Lb.dashCount = this.dashCount, Lb.dashRatio = this.dashRatio, Lb.dashOffset = this.dashOffset, Lb.width = this.width, Lb.sizeAttenuation = this.sizeAttenuation, Lb.resolution = this.resolution, Lb.markAllDefinesAsDirty()
      }
      _isGLSL(bb) {
        return 0 === bb || this._forceGLSL
      }
    }
    sY.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", sY.ForceGLSL = !1;
    var xY = Qb(44600),
      zY = Qb(44613),
      PY = Qb(42357),
      gY = Qb(44663),
      JY = Qb(44012);
    class eY extends gY.n {
      constructor(bb, Lb, Yb) {
        const Vb = Lb.MG(),
          Hb = Vb.isWebGPU && !(Yb.forceGLSL || eY.ForceGLSL),
          Sb = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Lb.useRightHandedSystem && Sb.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const rb = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        Yb.cameraFacing ? (Sb.push("GREASED_LINE_CAMERA_FACING"), rb.push("grl_previousAndSide", "grl_nextAndCounters")) : (rb.push("grl_slopes"), rb.push("grl_counters"));
        const fb = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Hb || fb.push("world", "viewProjection", "view", "projection"), super(bb, Lb, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Hb ? ["Scene", "Mesh"] : void 0,
            attributes: rb,
            uniforms: fb,
            samplers: Hb ? [] : ["grlColors"],
            defines: Sb,
            extraInitializationsAsync: async () => {
              Hb ? await Promise.all([Qb.e(694).then((() => Qb(68658))), Qb.e(751).then((() => Qb(68667)))]) : await Promise.all([Qb.e(687).then((() => Qb(68673))), Qb.e(752).then((() => Qb(68677)))])
            },
            shaderLanguage: Hb ? 1 : 0
          }), this._color = Wb.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, Yb = Yb || {
            color: GY.DEFAULT_COLOR
          }, this.visibility = Yb.visibility ?? 1, this.useDash = Yb.useDash ?? !1, this.dashRatio = Yb.dashRatio ?? .5, this.dashOffset = Yb.dashOffset ?? 0, this.dashCount = Yb.dashCount ?? 1, this.width = Yb.width ? Yb.width : Yb.sizeAttenuation && Yb.cameraFacing ? GY.DEFAULT_WIDTH_ATTENUATED : GY.DEFAULT_WIDTH, this.sizeAttenuation = Yb.sizeAttenuation ?? !1, this.color = Yb.color ?? Wb.c.White(), this.useColors = Yb.useColors ?? !1, this.colorsDistributionType = Yb.colorDistributionType ?? 0, this.colorsSampling = Yb.colorsSampling ?? xb.b.NEAREST_NEAREST, this.colorMode = Yb.colorMode ?? 0, this._colors = Yb.colors ?? null, this._cameraFacing = Yb.cameraFacing ?? !0, this.resolution = Yb.resolution ?? new hb.i(Vb.getRenderWidth(), Vb.getRenderHeight()), Yb.colorsTexture ? this.colorsTexture = Yb.colorsTexture : this._colors ? this.colorsTexture = lY.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Lb) : (this._color = this._color ?? GY.DEFAULT_COLOR, this.colorsTexture = lY.PrepareEmptyColorsTexture(Lb)), Hb) {
          const bb = new JY.e;
          bb.setParameters(), bb.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", bb)
        }
        Vb.x_.add((() => {
          lY.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== GY.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new hb.i(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(bb) {
        this.setColors(bb)
      }
      setColors(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = this._colors?.length ?? 0;
        if (this._colors = bb, null !== bb && 0 !== bb.length) {
          if (!Lb || Qb)
            if (this._colorsTexture && Yb === bb.length && !Qb) {
              const Lb = lY.Color3toRGBAUint8(bb);
              this._colorsTexture.update(Lb)
            } else this._colorsTexture && this._colorsTexture !== GY.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = lY.CreateColorsTexture(`${this.name}-colors-texture`, bb, this.colorsSampling, this.N_())
        } else {
          this._colorsTexture && this._colorsTexture !== GY.EmptyColorsTexture && this._colorsTexture.dispose();
          const bb = this.N_();
          bb && (this.colorsTexture = lY.PrepareEmptyColorsTexture(bb))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(bb) {
        this._colorsTexture = bb, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(bb) {
        this._width = bb, this.setFloat("grlWidth", bb)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(bb) {
        this._useColors = bb, this.setFloat("grlUseColors", lY.BooleanToNumber(bb))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(bb) {
        this._colorsSampling = bb
      }
      get visibility() {
        return this._visibility
      }
      set visibility(bb) {
        this._visibility = bb, this.setFloat("grlVisibility", bb)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(bb) {
        this._useDash = bb, this.setFloat("grlUseDash", lY.BooleanToNumber(bb))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(bb) {
        this._dashOffset = bb, this.setFloat("grlDashOffset", bb)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(bb) {
        this._dashRatio = bb, this.setFloat("grlDashRatio", bb)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(bb) {
        this._dashCount = bb, this._dashArray = 1 / bb, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(bb) {
        this._sizeAttenuation = bb, this.setFloat("grlSizeAttenuation", lY.BooleanToNumber(bb))
      }
      get color() {
        return this._color
      }
      set color(bb) {
        this.setColor(bb)
      }
      setColor(bb) {
        bb = bb ?? GY.DEFAULT_COLOR, this._color = bb, this.setColor3("grlColor", bb)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(bb) {
        this._colorsDistributionType = bb, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(bb) {
        this._colorMode = bb, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(bb) {
        this._resolution = bb, this.setVector2("grlResolution", bb), this.setFloat("grlAspect", bb.x / bb.y)
      }
      serialize() {
        const bb = super.serialize(),
          Lb = {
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
        return this._colors && (Lb.colors = this._colors), bb.greasedLineMaterialOptions = Lb, bb
      }
      parse(bb, Lb, Qb) {
        const Yb = bb.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), Yb.color && (this.color = Yb.color), Yb.colorDistributionType && (this.colorsDistributionType = Yb.colorDistributionType), Yb.colorsSampling && (this.colorsSampling = Yb.colorsSampling), Yb.colorMode && (this.colorMode = Yb.colorMode), Yb.useColors && (this.useColors = Yb.useColors), Yb.visibility && (this.visibility = Yb.visibility), Yb.useDash && (this.useDash = Yb.useDash), Yb.dashCount && (this.dashCount = Yb.dashCount), Yb.dashRatio && (this.dashRatio = Yb.dashRatio), Yb.dashOffset && (this.dashOffset = Yb.dashOffset), Yb.width && (this.width = Yb.width), Yb.sizeAttenuation && (this.sizeAttenuation = Yb.sizeAttenuation), Yb.resolution && (this.resolution = Yb.resolution), Yb.colors ? this.colorsTexture = lY.CreateColorsTexture(`${this.name}-colors-texture`, Yb.colors, this.colorsSampling, this.N_()) : this.colorsTexture = lY.PrepareEmptyColorsTexture(Lb), this._cameraFacing = Yb.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var KY, pY, MY;
    eY.ForceGLSL = !1,
      function(bb) {
        bb[bb.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", bb[bb.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(KY || (KY = {})),
      function(bb) {
        bb[bb.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", bb[bb.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", bb[bb.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(pY || (pY = {})),
      function(bb) {
        bb[bb.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", bb[bb.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", bb[bb.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", bb[bb.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", bb[bb.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(MY || (MY = {}));
    class oY extends xY.b {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, null, null, !1, !1), this.name = bb, this._options = Qb, this._lazy = !1, this._updatable = !1, this._engine = Lb.MG(), this._lazy = Qb.lazy ?? !1, this._updatable = Qb.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = Qb.colorPointers ?? [], this._widths = Qb.widths ?? new Array(Qb.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(bb) {
        let Lb = 0;
        for (const Yb of this._points) Lb += Yb.length;
        const Qb = Lb / 3 * 2 - this._widths.length;
        for (let Yb = 0; Yb < Qb; Yb++) this._widths.push(bb)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.EG && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(bb, Lb) {
        for (const Qb of bb) this._points.push(Qb);
        this._lazy || this.setPoints(this._points, Lb)
      }
      dispose(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(bb, Lb)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(bb) {
        this._uvs = bb instanceof Float32Array ? bb : new Float32Array(bb), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(bb) {
        this.material instanceof eY && this.material.setDefine("GREASED_LINE_USE_OFFSETS", bb?.length > 0), this._offsets = bb, this._offsetsBuffer ? this._offsetsBuffer.update(bb) : this._createOffsetsBuffer(bb)
      }
      get widths() {
        return this._widths
      }
      set widths(bb) {
        this._widths = bb, this._lazy || this._widthsBuffer && this._widthsBuffer.update(bb)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(bb) {
        this._colorPointers = bb, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(bb)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof eY) return this.material;
        const bb = this.material?.pluginManager?.getPlugin(sY.GREASED_LINE_MATERIAL_NAME);
        return bb || void 0
      }
      get points() {
        const bb = [];
        return PY.d.DeepCopy(this._points, bb), bb
      }
      setPoints(bb, Lb) {
        this._points = lY.ConvertPoints(bb, Lb?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Lb?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Lb)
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
      serialize(bb) {
        super.serialize(bb), bb.type = this.getClassName(), bb.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = new zY.c;
        return Lb.positions = this._vertexPositions, Lb.indices = this._indices, Lb.uvs = this._uvs, bb && (Lb.normals = [], zY.c.ComputeNormals(this._vertexPositions, this._indices, Lb.normals)), Lb.applyToMesh(this, this._options.updatable), Lb
      }
      _createOffsetsBuffer(bb) {
        const Lb = this._scene.MG(),
          Qb = new tb.b(Lb, bb, this._updatable, 3);
        this.setVerticesBuffer(Qb.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = Qb
      }
    }
    class jY {
      constructor(bb, Lb) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = bb, this.wasAddedByNoopNode = Lb
      }
      getIndicesAccessor(bb, Lb, Qb, Yb, Vb) {
        return this._indicesAccessorMap.get(bb)?.get(Lb)?.get(Qb)?.get(Yb)?.get(Vb)
      }
      setIndicesAccessor(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = this._indicesAccessorMap.get(bb);
        Sb || (Sb = new Map, this._indicesAccessorMap.set(bb, Sb));
        let rb = Sb.get(Lb);
        rb || (rb = new Map, Sb.set(Lb, rb));
        let fb = rb.get(Qb);
        fb || (fb = new Map, rb.set(Qb, fb));
        let mb = fb.get(Yb);
        mb || (mb = new Map, fb.set(Yb, mb)), mb.set(Vb, Hb)
      }
      pushExportedNode(bb) {
        this._exportedNodes.has(bb) || this._exportedNodes.add(bb)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(bb) {
        return this._vertexBufferViewMap.get(bb)
      }
      setVertexBufferView(bb, Lb) {
        this._vertexBufferViewMap.set(bb, Lb)
      }
      setRemappedBufferView(bb, Lb, Qb) {
        this._remappedBufferView.set(bb, new Map), this._remappedBufferView.get(bb).set(Lb, Qb)
      }
      getRemappedBufferView(bb, Lb) {
        return this._remappedBufferView.get(bb)?.get(Lb)
      }
      getVertexAccessor(bb, Lb, Qb) {
        return this._vertexAccessorMap.get(bb)?.get(Lb)?.get(Qb)
      }
      setVertexAccessor(bb, Lb, Qb, Yb) {
        let Vb = this._vertexAccessorMap.get(bb);
        Vb || (Vb = new Map, this._vertexAccessorMap.set(bb, Vb));
        let Hb = Vb.get(Lb);
        Hb || (Hb = new Map, Vb.set(Lb, Hb)), Hb.set(Qb, Yb)
      }
      hasVertexColorAlpha(bb) {
        return this._vertexMapColorAlpha.get(bb) || !1
      }
      setHasVertexColorAlpha(bb, Lb) {
        return this._vertexMapColorAlpha.set(bb, Lb)
      }
      getMesh(bb) {
        return this._meshMap.get(bb)
      }
      setMesh(bb, Lb) {
        this._meshMap.set(bb, Lb)
      }
      bindMorphDataToMesh(bb, Lb) {
        const Qb = this._meshMorphTargetMap.get(bb) || [];
        this._meshMorphTargetMap.set(bb, Qb), -1 === Qb.indexOf(Lb) && Qb.push(Lb)
      }
      getMorphTargetsFromMesh(bb) {
        return this._meshMorphTargetMap.get(bb)
      }
    }
    class IY {
      _ApplyExtension(bb, Lb, Qb, Yb) {
        if (Qb >= Lb.length) return Promise.resolve(bb);
        const Vb = Yb(Lb[Qb], bb);
        return Vb ? Vb.then((async bb => bb ? await this._ApplyExtension(bb, Lb, Qb + 1, Yb) : null)) : this._ApplyExtension(bb, Lb, Qb + 1, Yb)
      }
      _ApplyExtensions(bb, Lb) {
        const Qb = [];
        for (const Yb of IY._ExtensionNames) Qb.push(this._extensions[Yb]);
        return this._ApplyExtension(bb, Qb, 0, Lb)
      }
      _extensionsPostExportNodeAsync(bb, Lb, Qb, Yb, Vb) {
        return this._ApplyExtensions(Lb, ((Lb, Hb) => Lb.postExportNodeAsync && Lb.postExportNodeAsync(bb, Hb, Qb, Yb, Vb, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(bb, Lb, Qb) {
        return this._ApplyExtensions(Lb, ((Lb, Yb) => Lb.postExportMaterialAsync && Lb.postExportMaterialAsync(bb, Yb, Qb)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        return await Promise.all(IY._ExtensionNames.map((async Vb => {
          const Hb = this._extensions[Vb];
          if (Hb.postExportMaterialAdditionalTexturesAsync) {
            const Vb = await Hb.postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb);
            Yb.push(...Vb)
          }
        }))), Yb
      }
      _extensionsPostExportTextures(bb, Lb, Qb) {
        for (const Yb of IY._ExtensionNames) {
          const Vb = this._extensions[Yb];
          Vb.postExportTexture && Vb.postExportTexture(bb, Lb, Qb)
        }
      }
      _extensionsPostExportMeshPrimitive(bb) {
        for (const Lb of IY._ExtensionNames) {
          const Qb = this._extensions[Lb];
          Qb.postExportMeshPrimitive && Qb.postExportMeshPrimitive(bb, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const bb of IY._ExtensionNames) {
          const Lb = this._extensions[bb];
          Lb.preGenerateBinaryAsync && await Lb.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(bb) {
        for (const Lb of IY._ExtensionNames) {
          const Qb = this._extensions[Lb];
          Qb.enabled && bb(Qb)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((bb => {
          var Lb, Qb, Yb;
          bb.wasUsed && ((Lb = this._glTF).extensionsUsed || (Lb.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(bb.name) && this._glTF.extensionsUsed.push(bb.name), bb.required && ((Qb = this._glTF).extensionsRequired || (Qb.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(bb.name) && this._glTF.extensionsRequired.push(bb.name)), (Yb = this._glTF).extensions || (Yb.extensions = {}), bb.onExporting && bb.onExporting())
        }))
      }
      _loadExtensions() {
        for (const bb of IY._ExtensionNames) {
          const Lb = IY._ExtensionFactories[bb](this);
          this._extensions[bb] = Lb
        }
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tb.e.LastCreatedScene,
          Lb = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Gb.e.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new pQ(this), this._extensions = {}, this._bufferManager = new QY, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !bb) throw new Error("No scene available to export");
        this._babylonScene = bb, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: bb => bb?.jR?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Lb
        }, this._loadExtensions()
      }
      dispose() {
        for (const bb in this._extensions) {
          this._extensions[bb].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        IY.UnregisterExtension(bb) && Vb.Tools.Warn(`Extension with the name ${bb} already exists`), IY._ExtensionFactories[bb] = Lb;
        const Yb = Qb ?? 0;
        IY._ExtensionOrders[bb] = Yb;
        let Hb = IY._ExtensionNames.length;
        for (let Vb = 0; Vb < IY._ExtensionNames.length; Vb++) {
          const bb = IY._ExtensionNames[Vb];
          if (Yb < IY._ExtensionOrders[bb]) {
            Hb = Vb;
            break
          }
        }
        IY._ExtensionNames.splice(Hb, 0, bb)
      }
      static UnregisterExtension(bb) {
        if (!IY._ExtensionFactories[bb]) return !1;
        delete IY._ExtensionFactories[bb], delete IY._ExtensionOrders[bb];
        const Lb = IY._ExtensionNames.indexOf(bb);
        return -1 !== Lb && IY._ExtensionNames.splice(Lb, 1), !0
      }
      _generateJSON(bb, Lb, Qb) {
        const Yb = {
          byteLength: bb
        };
        return Yb.byteLength && (this._glTF.buffers = [Yb]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.hT = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (Yb.uri = Lb + ".bin"), Qb ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(bb) {
        const Lb = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Qb = this._generateJSON(Lb.byteLength, bb, !0),
          Yb = new Blob([Lb], {
            type: "application/octet-stream"
          }),
          Vb = bb + ".gltf",
          Hb = bb + ".bin",
          Sb = new mb;
        if (Sb.files[Vb] = Qb, Sb.files[Hb] = Yb, this._imageData)
          for (const rb in this._imageData) Sb.files[rb] = this._imageData[rb];
        return Sb
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(bb) {
        const Lb = bb % 4;
        return 0 === Lb ? Lb : 4 - Lb
      }
      async generateGLBAsync(bb) {
        this._shouldUseGlb = !0;
        const Lb = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Qb = this._generateJSON(Lb.byteLength),
          Yb = bb + ".glb";
        let Vb, Hb = Qb.length;
        if ("undefined" !== typeof TextEncoder) {
          Vb = (new TextEncoder).encode(Qb), Hb = Vb.length
        }
        const Sb = this._getPadding(Hb),
          rb = this._getPadding(Lb.byteLength),
          fb = 28 + Hb + Sb + Lb.byteLength + rb,
          Ab = new bY(fb);
        if (Ab.writeUInt32(1179937895), Ab.writeUInt32(2), Ab.writeUInt32(fb), Ab.writeUInt32(Hb + Sb), Ab.writeUInt32(1313821514), Vb) Ab.writeTypedArray(Vb);
        else {
          const bb = "_".charCodeAt(0);
          for (let Lb = 0; Lb < Hb; ++Lb) {
            const Yb = Qb.charCodeAt(Lb);
            Yb != Qb.codePointAt(Lb) ? Ab.writeUInt8(bb) : Ab.writeUInt8(Yb)
          }
        }
        for (let mb = 0; mb < Sb; ++mb) Ab.writeUInt8(32);
        Ab.writeUInt32(Lb.byteLength + rb), Ab.writeUInt32(5130562), Ab.writeTypedArray(Lb);
        for (let mb = 0; mb < rb; ++mb) Ab.writeUInt8(0);
        const Fb = new mb;
        return Fb.files[Yb] = new Blob([Ab.getOutputData()], {
          type: "application/octet-stream"
        }), Fb
      }
      _setNodeTransformation(bb, Lb, Qb) {
        if (Lb.getPivotPoint().equalsWithEpsilon(OQ, jQ.b) || Vb.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Lb.position.equalsWithEpsilon(OQ, jQ.b)) {
          const Vb = Yb.TmpVectors.jG[0].qD(Lb.position);
          Qb && yQ(Vb), bb.translation = Vb.hrb()
        }
        Lb.gF.equalsWithEpsilon(hQ, jQ.b) || (bb.scale = Lb.gF.hrb());
        const Hb = Lb.rotationQuaternion?.clone() || Yb.Quaternion.FromEulerAngles(Lb.rotation.x, Lb.rotation.y, Lb.rotation.z);
        Hb.equalsWithEpsilon(BQ, jQ.b) || (Qb && WQ(Hb), bb.rotation = Hb.normalize().hrb())
      }
      _setCameraTransformation(bb, Lb, Qb) {
        const Vb = Yb.TmpVectors.jG[0],
          Hb = Yb.TmpVectors.Quaternion[0],
          Sb = Lb.getWorldMatrix();
        if (Lb.parent) {
          const bb = Lb.parent.getWorldMatrix().invertToRef(Yb.TmpVectors.Matrix[0]);
          Sb.multiplyToRef(bb, Yb.TmpVectors.Matrix[1]).decompose(void 0, Hb, Vb)
        } else Sb.decompose(void 0, Hb, Vb);
        Vb.equalsWithEpsilon(OQ, jQ.b) || (Qb && yQ(Vb), bb.translation = Vb.hrb()), Qb && WQ(Hb), this._babylonScene.useRightHandedSystem || DQ(Hb), Hb.equalsWithEpsilon(BQ, jQ.b) || (bb.rotation = Hb.hrb())
      }
      _listAvailableCameras() {
        for (const bb of this._babylonScene.cameras) {
          const Lb = {
            type: bb.mode === YY.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (bb.name && (Lb.name = bb.name), "perspective" === Lb.type) Lb.perspective = {
            aspectRatio: bb.MG().getAspectRatio(bb),
            yfov: bb.fovMode === YY.d.FOVMODE_VERTICAL_FIXED ? bb.fov : bb.fov * bb.MG().getAspectRatio(bb),
            znear: bb.minZ,
            zfar: bb.maxZ
          };
          else if ("orthographic" === Lb.type) {
            const Qb = bb.orthoLeft && bb.orthoRight ? .5 * (bb.orthoRight - bb.orthoLeft) : .5 * bb.MG().getRenderWidth(),
              Yb = bb.orthoBottom && bb.orthoTop ? .5 * (bb.orthoTop - bb.orthoBottom) : .5 * bb.MG().getRenderHeight();
            Lb.orthographic = {
              xmag: Qb,
              ymag: Yb,
              znear: bb.minZ,
              zfar: bb.maxZ
            }
          }
          this._camerasMap.set(bb, Lb)
        }
      }
      _exportAndAssignCameras() {
        const bb = Array.from(this._camerasMap.values());
        for (const Lb of bb) {
          const bb = this._nodesCameraMap.get(Lb);
          if (void 0 !== bb) {
            this._cameras.push(Lb);
            for (const Lb of bb) Lb.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const bb of this._babylonScene.skeletons) {
          if (bb.bones.length <= 0) continue;
          const Lb = {
            joints: []
          };
          this._skinMap.set(bb, Lb)
        }
      }
      _exportAndAssignSkeletons(bb) {
        for (const Qb of this._babylonScene.skeletons) {
          if (Qb.bones.length <= 0) continue;
          const Hb = this._skinMap.get(Qb);
          if (void 0 == Hb) continue;
          const Sb = {};
          let rb = -1;
          for (let bb = 0; bb < Qb.bones.length; ++bb) {
            const Lb = Qb.bones[bb],
              Yb = Lb.getIndex() ?? bb; - 1 !== Yb && (Sb[Yb] = Lb, Yb > rb && (rb = Yb))
          }
          const fb = [];
          for (let Qb = 0; Qb <= rb; ++Qb) {
            const rb = Sb[Qb],
              mb = rb.getTransformNode(),
              Ab = mb ? this._nodeMap.get(mb) : void 0;
            if (void 0 === Ab) {
              Vb.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Hb.joints.push(Ab);
            const Fb = rb.getAbsoluteInverseBindMatrix().clone();
            bb.has(mb) && (Lb = Fb, IQ.invertToRef(Yb.TmpVectors.Matrix[0]).multiplyToRef(Lb, Lb).multiplyToRef(IQ, Lb)), fb.push(Fb)
          }
          const mb = this._nodesSkinMap.get(Hb);
          if (Hb.joints.length > 0 && void 0 !== mb) {
            const bb = new Float32Array(16 * fb.length);
            fb.forEach(((Lb, Qb) => {
              bb.set(Lb.m, 16 * Qb)
            }));
            const Lb = this._bufferManager.createBufferView(bb);
            this._accessors.push(this._bufferManager.createAccessor(Lb, "MAT4", 5126, fb.length)), Hb.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Hb);
            const Qb = this._skins.length - 1;
            for (const Yb of mb) Yb.skin = Qb
          }
        }
        var Lb
      }
      async _exportSceneAsync() {
        const bb = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Lb = this._options.metadataSelector(this._babylonScene.metadata);
          Lb && (bb.extras = Lb)
        }
        const Lb = new Array,
          Qb = new Array,
          Yb = new Array,
          Vb = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Hb;
        if (Vb && !this._options.includeCoordinateSystemConversionNodes)
          for (const mb of this._babylonScene.animationGroups)
            for (const bb of mb.targetedAnimations) {
              const Lb = bb.target;
              Lb instanceof Fb.b && !Lb.parent && (Hb ?? (Hb = new Set)).add(Lb)
            }
        for (const mb of this._babylonScene.rootNodes) {
          const bb = mb.animations,
            Sb = !!bb && bb.length > 0 || Hb?.has(mb);
          Vb && !this._options.includeCoordinateSystemConversionNodes && EQ(mb, this._babylonScene.useRightHandedSystem) && !Sb ? Yb.push(...mb.getChildren()) : this._babylonScene.useRightHandedSystem ? Lb.push(mb) : Qb.push(mb)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Sb = new jY(!0, !1);
        bb.nodes.push(...await this._exportNodesAsync(Qb, Sb));
        const rb = new jY(!1, !1);
        bb.nodes.push(...await this._exportNodesAsync(Lb, rb));
        const fb = new jY(!1, !0);
        bb.nodes.push(...await this._exportNodesAsync(Yb, fb)), bb.nodes.length && this._scenes.push(bb), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Sb.getNodesSet()), this._babylonScene.animationGroups.length && FY._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Sb.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(bb) {
        return this._nodeMap.get(bb)
      }
      _getAnimationIndex(bb) {
        return this._animationGroupMap.get(bb)
      }
      _getCameraIndex(bb) {
        const Lb = this._camerasMap.get(bb);
        if (!Lb) return;
        const Qb = this._cameras.indexOf(Lb);
        return Qb >= 0 ? Qb : void 0
      }
      _getMaterialIndex(bb) {
        return this._materialMap.get(bb)
      }
      _getRootIndex(bb, Lb) {
        switch (bb) {
          case "nodes":
            return this._getNodeIndex(Lb);
          case "animations":
            return this._getAnimationIndex(Lb);
          case "cameras":
            return this._getCameraIndex(Lb);
          case "materials":
            return this._getMaterialIndex(Lb);
          case "meshes": {
            const bb = this._getNodeIndex(Lb);
            return void 0 === bb ? void 0 : this._nodes[bb]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Lb)?.index;
          case "images": {
            const bb = this._materialExporter.getTextureInfo(Lb)?.index;
            if (void 0 === bb) return;
            const Qb = this._textures[bb];
            for (const Lb of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const bb = Qb?.extensions?.[Lb]?.source;
              if ("number" === typeof bb) return bb
            }
            return Qb?.source
          }
          case "samplers": {
            const bb = this._materialExporter.getTextureInfo(Lb)?.index;
            return void 0 === bb ? void 0 : this._textures[bb]?.sampler
          }
          case "skins": {
            const bb = this._skinMap.get(Lb),
              Qb = bb ? this._skins.indexOf(bb) : -1;
            return Qb >= 0 ? Qb : void 0
          }
          case "scenes":
            return Lb === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(bb, Lb, Qb) {
        const Yb = this._nodes[bb];
        if (!Yb) throw new Error(`Cannot write ${Lb}: glTF node ${bb} does not exist.`);
        Yb.extensions || (Yb.extensions = {}), Yb.extensions[Lb] = Qb
      }
      _shouldExportNode(bb) {
        let Lb = this._shouldExportNodeMap.get(bb);
        return void 0 === Lb && (Lb = this._options.shouldExportNode(bb), this._shouldExportNodeMap.set(bb, Lb)), Lb
      }
      async _exportNodesAsync(bb, Lb) {
        const Qb = new Array;
        this._exportBuffers(bb, Lb);
        for (const Yb of bb) await this._exportNodeAsync(Yb, Qb, Lb);
        return Qb
      }
      _collectBuffers(bb, Lb, Qb, Yb, Vb) {
        if (this._shouldExportNode(bb) && bb instanceof wb.c && bb.geometry) {
          const Hb = bb.geometry.getVertexBuffers();
          if (Hb)
            for (const Yb in Hb) {
              if (!uQ(Yb)) continue;
              const Sb = Hb[Yb];
              Vb.setHasVertexColorAlpha(Sb, bb.hasVertexAlpha);
              const rb = Sb._buffer,
                fb = Lb.get(rb) || [];
              Lb.set(rb, fb), -1 === fb.indexOf(Sb) && fb.push(Sb);
              const mb = Qb.get(Sb) || [];
              Qb.set(Sb, mb), -1 === mb.indexOf(bb) && mb.push(bb)
            }
          const Sb = bb.morphTargetManager;
          if (Sb)
            for (let Lb = 0; Lb < Sb.numTargets; Lb++) {
              const Qb = Sb.getTarget(Lb),
                Vb = Yb.get(Qb) || [];
              Yb.set(Qb, Vb), -1 === Vb.indexOf(bb) && Vb.push(bb)
            }
        }
        for (const Hb of bb.getChildren()) this._collectBuffers(Hb, Lb, Qb, Yb, Vb)
      }
      _exportBuffers(bb, Lb) {
        const Qb = new Map,
          Yb = new Map,
          Vb = new Map;
        for (const rb of bb) this._collectBuffers(rb, Qb, Yb, Vb, Lb);
        const Hb = Array.from(Qb.keys());
        for (const rb of Hb) {
          const bb = rb.getData();
          if (!bb) throw new Error("Buffer data is not available");
          const Vb = Qb.get(rb);
          if (!Vb) continue;
          const Hb = Vb[0].byteStride;
          if (Vb.some((bb => bb.byteStride !== Hb))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Sb = nQ(bb).slice();
          for (const Lb of Vb) {
            const bb = Yb.get(Lb),
              {
                byteOffset: Qb,
                byteStride: Vb,
                componentCount: Hb,
                type: rb,
                count: fb,
                normalized: mb,
                kind: Fb
              } = CQ(Lb, bb);
            switch (Fb) {
              case Ab.h.NormalKind:
              case Ab.h.TangentKind:
                (0, MQ.j)(Sb, Qb, Vb, Hb, rb, fb, mb, (bb => {
                  const Lb = Math.sqrt(bb[0] * bb[0] + bb[1] * bb[1] + bb[2] * bb[2]);
                  if (Lb > 0) {
                    const Qb = 1 / Lb;
                    bb[0] *= Qb, bb[1] *= Qb, bb[2] *= Qb
                  }
                }));
                break;
              case Ab.h.ColorKind: {
                const Lb = bb.filter((bb => bb.material instanceof HY.StandardMaterial || null == bb.material)).length;
                if (0 == Lb) break;
                if (Lb != bb.length) {
                  eb.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                rb == Ab.h.UNSIGNED_BYTE && eb.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const Yb = new kb.Color3,
                  Fb = new kb.c,
                  wb = this._babylonScene.MG().useExactSrgbConversions;
                (0, MQ.j)(Sb, Qb, Vb, Hb, rb, fb, mb, (bb => {
                  3 === bb.length ? (Yb.HF(bb, 0), Yb.toLinearSpaceToRef(Yb, wb), Yb.toArray(bb, 0)) : (Fb.HF(bb, 0), Fb.toLinearSpaceToRef(Fb, wb), Fb.toArray(bb, 0))
                }))
              }
            }
          }
          if (Lb.convertToRightHanded) {
            for (const bb of Vb) {
              const Lb = Yb.get(bb),
                {
                  byteOffset: Qb,
                  byteStride: Vb,
                  componentCount: Hb,
                  type: rb,
                  count: fb,
                  normalized: mb,
                  kind: Fb
                } = CQ(bb, Lb);
              switch (Fb) {
                case Ab.h.PositionKind:
                case Ab.h.NormalKind:
                case Ab.h.TangentKind:
                  (0, MQ.j)(Sb, Qb, Vb, Hb, rb, fb, mb, (bb => {
                    bb[0] = -bb[0]
                  }))
              }
            }
            Lb.convertedToRightHandedBuffers.set(rb, Sb)
          }
          const fb = this._bufferManager.createBufferView(Sb, Hb);
          Lb.setVertexBufferView(rb, fb);
          const mb = new Map;
          for (const Lb of Vb) {
            const bb = Yb.get(Lb),
              {
                kind: Qb,
                totalVertices: Vb
              } = CQ(Lb, bb);
            switch (Qb) {
              case Ab.h.MatricesIndicesKind:
              case Ab.h.MatricesIndicesExtraKind:
                if (Lb.type == Ab.h.FLOAT) {
                  const bb = Lb.getFloatData(Vb);
                  null !== bb && mb.set(Lb, bb)
                }
            }
          }
          0 !== mb.size && eb.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Fb = Array.from(mb.keys());
          for (const Qb of Fb) {
            const bb = mb.get(Qb);
            if (!bb) continue;
            const Yb = bb.some((bb => bb >= 256)),
              Vb = new(Yb ? Uint16Array : Uint8Array)(bb.length);
            for (let Lb = 0; Lb < bb.length; Lb++) Vb[Lb] = bb[Lb];
            const Hb = this._bufferManager.createBufferView(Vb, 4 * (Yb ? 2 : 1));
            Lb.setRemappedBufferView(rb, Qb, Hb)
          }
        }
        const Sb = Array.from(Vb.keys());
        for (const rb of Sb) {
          const bb = Vb.get(rb);
          if (!bb) continue;
          const Qb = wY(rb, bb[0], this._bufferManager, this._bufferViews, this._accessors, Lb.convertToRightHanded);
          for (const Yb of bb) Lb.bindMorphDataToMesh(Yb, Qb)
        }
      }
      async _exportNodeAsync(bb, Lb, Qb) {
        let Yb = this._nodeMap.get(bb);
        if (void 0 !== Yb) return void(Lb.includes(Yb) || Lb.push(Yb));
        const Vb = await this._createNodeAsync(bb, Qb);
        if (Vb) {
          Yb = this._nodes.length, this._nodes.push(Vb), this._nodeMap.set(bb, Yb), Qb.pushExportedNode(bb), Lb.push(Yb);
          const Hb = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Sb = [];
          this._babylonScene.animationGroups.length || (FY._CreateMorphTargetAnimationFromMorphTargetAnimations(bb, Hb, Sb, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Qb.convertToRightHanded, this._options.shouldExportAnimation), bb.animations.length && FY._CreateNodeAnimationFromNodeAnimations(bb, Hb, Sb, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Qb.convertToRightHanded, this._options.shouldExportAnimation)), Hb.channels.length && Hb.samplers.length && this._animations.push(Hb), Sb.forEach((bb => {
            bb.channels.length && bb.samplers.length && this._animations.push(bb)
          }))
        }
        const Hb = Vb ? [] : Lb;
        for (const Sb of bb.getChildren()) await this._exportNodeAsync(Sb, Hb, Qb);
        Vb && Hb.length && (Vb.children = Hb)
      }
      async _createNodeAsync(bb, Lb) {
        if (!this._shouldExportNode(bb)) return null;
        const Qb = {};
        if (bb.name && (Qb.name = bb.name), bb.metadata) {
          const Lb = this._options.metadataSelector(bb.metadata);
          Lb && (Qb.extras = Lb)
        }
        if (bb instanceof Fb.b && (this._setNodeTransformation(Qb, bb, Lb.convertToRightHanded), bb instanceof wb.c)) {
          const Yb = bb instanceof Xb.d ? bb.rFb : bb;
          if (Yb.bC && Yb.bC.length > 0 && (Qb.mesh = await this._exportMeshAsync(Yb, Lb)), bb.skeleton) {
            const Lb = this._skinMap.get(bb.skeleton);
            void 0 !== Lb && (void 0 === this._nodesSkinMap.get(Lb) && this._nodesSkinMap.set(Lb, []), this._nodesSkinMap.get(Lb)?.push(Qb))
          }
        }
        if (bb instanceof oQ.d) {
          const Yb = this._camerasMap.get(bb);
          if (Yb) {
            void 0 === this._nodesCameraMap.get(Yb) && this._nodesCameraMap.set(Yb, []), this._setCameraTransformation(Qb, bb, Lb.convertToRightHanded);
            const Vb = bb.parent;
            if (null !== Vb && ZQ(bb, Vb)) {
              const bb = this._nodeMap.get(Vb);
              if (void 0 !== bb) {
                const Lb = this._nodes[bb];
                return UQ(Qb, Lb), this._nodesCameraMap.get(Yb)?.push(Lb), null
              }
            }
            this._nodesCameraMap.get(Yb)?.push(Qb)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", Qb, bb, this._nodeMap, Lb.convertToRightHanded) ? Qb : (eb.d.Warn(`Not exporting node ${bb.name}`), null)
      }
      _exportIndices(bb, Lb, Qb, Yb, Vb, Sb, rb, fb, mb) {
        let Ab = null;
        mb.mode = function(bb) {
          switch (bb) {
            case Hb.c.TriangleFillMode:
              return 4;
            case Hb.c.TriangleStripDrawMode:
              return 5;
            case Hb.c.TriangleFanDrawMode:
              return 6;
            case Hb.c.PointListDrawMode:
            case Hb.c.PointFillMode:
              return 0;
            case Hb.c.LineLoopDrawMode:
              return 2;
            case Hb.c.LineListDrawMode:
              return 1;
            case Hb.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${bb}`)
        }(Sb);
        const Fb = rb !== Hb.c.CounterClockWiseSideOrientation && function(bb) {
          switch (bb) {
            case Hb.c.TriangleFillMode:
            case Hb.c.TriangleStripDrawMode:
            case Hb.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Sb);
        if (Fb) {
          if (Sb === Hb.c.TriangleStripDrawMode || Sb === Hb.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const rb = Lb ? new Uint32Array(Yb) : new Uint16Array(Yb);
          if (bb)
            for (let Lb = 0; Lb + 2 < Yb; Lb += 3) rb[Lb] = bb[Qb + Lb] + Vb, rb[Lb + 1] = bb[Qb + Lb + 2] + Vb, rb[Lb + 2] = bb[Qb + Lb + 1] + Vb;
          else
            for (let bb = 0; bb + 2 < Yb; bb += 3) rb[bb] = bb, rb[bb + 1] = bb + 2, rb[bb + 2] = bb + 1;
          Ab = rb
        } else if (bb && 0 !== Vb) {
          const Hb = Lb ? new Uint32Array(Yb) : new Uint16Array(Yb);
          for (let Lb = 0; Lb < Yb; Lb++) Hb[Lb] = bb[Qb + Lb] + Vb;
          Ab = Hb
        } else bb && (Ab = function(bb, Lb, Qb, Yb) {
          let Vb = bb;
          return 0 === Lb && Qb === bb.length || (Vb = Array.isArray(bb) ? bb.slice(Lb, Lb + Qb) : bb.subarray(Lb, Lb + Qb)), Vb instanceof Int32Array ? new Uint32Array(Vb.buffer, Vb.byteOffset, Vb.length) : Array.isArray(Vb) ? Yb ? new Uint32Array(Vb) : new Uint16Array(Vb) : Vb
        }(bb, Qb, Yb, Lb));
        if (Ab) {
          let Hb = fb.getIndicesAccessor(bb, Qb, Yb, Vb, Fb);
          if (void 0 === Hb) {
            const Sb = this._bufferManager.createBufferView(Ab),
              rb = Lb ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Sb, "SCALAR", rb, Yb, 0)), Hb = this._accessors.length - 1, fb.setIndicesAccessor(bb, Qb, Yb, Vb, Fb, Hb)
          }
          mb.indices = Hb
        }
      }
      _exportVertexBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = bb.getKind();
        if (!uQ(Sb)) return;
        if (Sb.startsWith("uv") && !this._options.exportUnusedUVs && (!Lb || !this._materialNeedsUVsSet.has(Lb))) return;
        let rb = Vb.getVertexAccessor(bb, Qb, Yb);
        if (void 0 === rb) {
          const Lb = Vb.convertedToRightHandedBuffers.get(bb._buffer) || bb._buffer.getData(),
            Hb = Sb === Ab.h.PositionKind ? function(bb, Lb, Qb, Yb) {
              const {
                byteOffset: Vb,
                byteStride: Hb,
                type: Sb,
                normalized: rb
              } = Lb, fb = Lb.getSize(), mb = new Array(fb).fill(1 / 0), Ab = new Array(fb).fill(-1 / 0);
              return (0, MQ.j)(bb, Vb + Qb * Hb, Hb, fb, Sb, Yb * fb, rb, (bb => {
                for (let Lb = 0; Lb < fb; Lb++) mb[Lb] = Math.min(mb[Lb], bb[Lb]), Ab[Lb] = Math.max(Ab[Lb], bb[Lb])
              })), {
                min: mb,
                max: Ab
              }
            }(Lb, bb, Qb, Yb) : void 0,
            fb = (Sb === Ab.h.MatricesIndicesKind || Sb === Ab.h.MatricesIndicesExtraKind) && bb.type === Ab.h.FLOAT,
            mb = fb ? Ab.h.UNSIGNED_BYTE : bb.type,
            Fb = fb ? void 0 : bb.normalized,
            wb = fb ? Vb.getRemappedBufferView(bb._buffer, bb) : Vb.getVertexBufferView(bb._buffer),
            Xb = bb.byteOffset + Qb * bb.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(wb, function(bb, Lb) {
            if (bb == Ab.h.ColorKind) return Lb ? "VEC4" : "VEC3";
            switch (bb) {
              case Ab.h.PositionKind:
              case Ab.h.NormalKind:
                return "VEC3";
              case Ab.h.TangentKind:
              case Ab.h.MatricesIndicesKind:
              case Ab.h.MatricesIndicesExtraKind:
              case Ab.h.MatricesWeightsKind:
              case Ab.h.MatricesWeightsExtraKind:
                return "VEC4";
              case Ab.h.UVKind:
              case Ab.h.UV2Kind:
              case Ab.h.UV3Kind:
              case Ab.h.UV4Kind:
              case Ab.h.UV5Kind:
              case Ab.h.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${bb}`)
          }(Sb, Vb.hasVertexColorAlpha(bb)), mb, Yb, Xb, Hb, Fb)), rb = this._accessors.length - 1, Vb.setVertexAccessor(bb, Qb, Yb, rb)
        }
        Hb.attributes[function(bb) {
          switch (bb) {
            case Ab.h.PositionKind:
              return "POSITION";
            case Ab.h.NormalKind:
              return "NORMAL";
            case Ab.h.TangentKind:
              return "TANGENT";
            case Ab.h.ColorKind:
              return "COLOR_0";
            case Ab.h.UVKind:
              return "TEXCOORD_0";
            case Ab.h.UV2Kind:
              return "TEXCOORD_1";
            case Ab.h.UV3Kind:
              return "TEXCOORD_2";
            case Ab.h.UV4Kind:
              return "TEXCOORD_3";
            case Ab.h.UV5Kind:
              return "TEXCOORD_4";
            case Ab.h.UV6Kind:
              return "TEXCOORD_5";
            case Ab.h.MatricesIndicesKind:
              return "JOINTS_0";
            case Ab.h.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Ab.h.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Ab.h.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${bb}`)
        }(Sb)] = rb
      }
      async _exportMaterialAsync(bb, Lb, Qb, Yb) {
        let Vb = this._materialMap.get(bb);
        if (void 0 === Vb) {
          const Yb = Lb && Object.keys(Lb).some((bb => bb.startsWith("uv")));
          if ((bb = bb instanceof VY.d ? bb.DYb[Qb.materialIndex] : bb) instanceof xL) Vb = await this._materialExporter.exportPBRMaterialAsync(bb, Yb);
          else if (bb instanceof HY.StandardMaterial) Vb = await this._materialExporter.exportStandardMaterialAsync(bb, Yb);
          else {
            if (!(bb instanceof RL)) return void eb.d.Warn(`Unsupported material '${bb.name}' with type ${bb.getClassName()}`);
            Vb = await this._materialExporter.exportOpenPBRMaterialAsync(bb, Yb)
          }
          this._materialMap.set(bb, Vb)
        }
        Yb.material = Vb
      }
      async _exportMeshAsync(bb, Lb) {
        let Qb = Lb.getMesh(bb);
        if (void 0 !== Qb) return Qb;
        const Yb = {
          primitives: []
        };
        Qb = this._meshes.length, this._meshes.push(Yb), Lb.setMesh(bb, Qb);
        const Vb = bb.isUnIndexed ? null : bb.trb(),
          Sb = bb.geometry?.getVertexBuffers(),
          rb = Lb.getMorphTargetsFromMesh(bb),
          fb = bb instanceof XY.d,
          mb = bb instanceof oY,
          Ab = bb.bC;
        if (Sb && Ab && Ab.length > 0)
          for (const Fb of Ab) {
            const Qb = {
                attributes: {}
              },
              Ab = Fb.OG() || this._babylonScene.defaultMaterial;
            if (mb) {
              const Lb = {
                  name: Ab.name
                },
                Yb = bb,
                Vb = kb.Color3.White(),
                Hb = Yb.material?.alpha ?? 1,
                Sb = Yb.greasedLineMaterial?.color ?? Vb;
              (!Sb.equalsWithEpsilon(Vb, jQ.b) || Hb < 1) && (Lb.pbrMetallicRoughness = {
                baseColorFactor: [...Sb.hrb(), Hb]
              }), this._materials.push(Lb), Qb.material = this._materials.length - 1
            } else if (fb) {
              const Lb = {
                  name: Ab.name
                },
                Yb = bb;
              (!Yb.color.equalsWithEpsilon(kb.Color3.White(), jQ.b) || Yb.alpha < 1) && (Lb.pbrMetallicRoughness = {
                baseColorFactor: [...Yb.color.hrb(), Yb.alpha]
              }), this._materials.push(Lb), Qb.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Ab, Sb, Fb, Qb);
            const wb = fb || mb ? Hb.c.LineListDrawMode : bb.overrideRenderingFillMode ?? Ab.fillMode;
            let Xb = Ab._getEffectiveOrientation(bb);
            Lb.wasAddedByNoopNode && !bb.N_().useRightHandedSystem && (Xb = Xb === Hb.c.ClockWiseSideOrientation ? Hb.c.CounterClockWiseSideOrientation : Hb.c.ClockWiseSideOrientation), this._exportIndices(Vb, Vb ? (0, MQ.e)(Vb, Fb.indexCount, Fb.indexStart, Fb.verticesStart) : Fb.verticesCount > 65535, Vb ? Fb.indexStart : Fb.verticesStart, Vb ? Fb.indexCount : Fb.verticesCount, -Fb.verticesStart, wb, Xb, Lb, Qb);
            for (const bb of Object.values(Sb)) this._exportVertexBuffer(bb, Ab, Fb.verticesStart, Fb.verticesCount, Lb, Qb);
            if (rb) {
              Qb.targets = [];
              for (const bb of rb) Qb.targets.push(bb.attributes)
            }
            Yb.primitives.push(Qb), this._extensionsPostExportMeshPrimitive(Qb)
          }
        if (rb) {
          Yb.weights = [], Yb.extras || (Yb.extras = {}), Yb.extras.targetNames = [];
          for (const bb of rb) Yb.weights.push(bb.influence), Yb.extras.targetNames.push(bb.name)
        }
        return Qb
      }
    }
    IY._ExtensionNames = new Array, IY._ExtensionFactories = {}, IY._ExtensionOrders = {};
    class EY {
      static async GLTFAsync(bb, Lb, Qb) {
        Qb && Qb.exportWithoutWaitingForScene || await bb.whenReadyAsync();
        const Yb = new IY(bb, Qb),
          Vb = await Yb.generateGLTFAsync(Lb.replace(/\.[^/.]+$/, ""));
        return Yb.dispose(), Vb
      }
      static async GLBAsync(bb, Lb, Qb) {
        Qb && Qb.exportWithoutWaitingForScene || await bb.whenReadyAsync();
        const Yb = new IY(bb, Qb),
          Vb = await Yb.generateGLBAsync(Lb.replace(/\.[^/.]+$/, ""));
        return Yb.dispose(), Vb
      }
    }
    const OY = "EXT_mesh_gpu_instancing";

    function BY(bb, Lb) {
      const Qb = new Float32Array(3 * Lb);
      for (let Yb = 0; Yb < Lb; Yb++) Qb[3 * Yb + 0] = bb[4 * Yb + 0], Qb[3 * Yb + 1] = bb[4 * Yb + 1], Qb[3 * Yb + 2] = bb[4 * Yb + 2];
      return Qb
    }
    class hY {
      constructor(bb) {
        this.name = OY, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(bb, Lb, Qb, Yb, Vb, Hb) {
        return await new Promise((bb => {
          if (Lb && Qb instanceof xY.b && Qb.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const bb = hb.l.Zero(),
              Yb = hb.d.Identity(),
              Sb = hb.l.One(),
              rb = Qb.thinInstanceGetWorldMatrices(),
              fb = hb.h.jG[2],
              mb = hb.h.Quaternion[1],
              Ab = hb.h.jG[3];
            let Fb = !1,
              wb = !1,
              Xb = !1;
            const Gb = new Float32Array(3 * Qb.KYb),
              Tb = new Float32Array(4 * Qb.KYb),
              kb = new Float32Array(3 * Qb.KYb);
            let ib = 0;
            for (const Lb of rb) Lb.decompose(Ab, mb, fb), Vb && (yQ(fb), WQ(mb)), Gb.set(fb.hrb(), 3 * ib), Tb.set(mb.normalize().hrb(), 4 * ib), kb.set(Ab.hrb(), 3 * ib), Fb = Fb || !fb.equalsWithEpsilon(bb), wb = wb || !mb.equalsWithEpsilon(Yb), Xb = Xb || !Ab.equalsWithEpsilon(Sb), ib++;
            const ab = {
              attributes: {}
            };
            Fb && (ab.attributes.TRANSLATION = this._buildAccessor(Gb, "VEC3", Qb.KYb, Hb)), wb && (ab.attributes.ROTATION = this._buildAccessor(Tb, "VEC4", Qb.KYb, Hb)), Xb && (ab.attributes.SCALE = this._buildAccessor(kb, "VEC3", Qb.KYb, Hb));
            let lb = Qb._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (lb) {
              const bb = Qb.KYb,
                Lb = "VEC3";
              Qb.hasVertexAlpha && lb.length === 4 * bb ? (this._instanceColorWarned || (eb.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), lb = BY(lb, bb)) : lb.length === 4 * bb && (lb = BY(lb, bb)), lb.length === 3 * bb && (ab.attributes._COLOR_0 = this._buildAccessor(lb, Lb, bb, Hb))
            }
            Lb.extensions = Lb.extensions || {}, Lb.extensions[OY] = ab
          }
          bb(Lb)
        }))
      }
      _buildAccessor(bb, Lb, Qb, Yb) {
        const Vb = Yb.createBufferView(bb),
          Hb = Yb.createAccessor(Vb, Lb, 5126, Qb);
        return this._exporter._accessors.push(Hb), this._exporter._accessors.length - 1
      }
    }
    let tY = !1;

    function CY() {
      tY || (tY = !0, IY.RegisterExtension(OY, (bb => new hY(bb))))
    }
    Qb(44679);
    CY();
    var qY = Qb(57466);

    function uY(bb, Lb, Qb, Yb) {
      const Vb = bb;
      let Hb = null,
        Sb = null,
        rb = null,
        fb = null;
      const mb = {},
        Ab = Lb.find((bb => "POSITION" === bb.dracoName));
      if (!Ab) throw new Error("Draco: Missing position attribute for encoding.");
      if (!Qb) {
        const bb = Ab.data.length / Ab.size;
        Qb = new(bb > 65535 ? Uint32Array : Uint16Array)(bb);
        for (let Lb = 0; Lb < bb; Lb++) Qb[Lb] = Lb
      }
      try {
        Hb = new Vb.Encoder, Sb = new Vb.MeshBuilder, rb = new Vb.Mesh, Sb.AddFacesToMesh(rb, Qb.length / 3, Qb);
        const bb = new Map([
          [Float32Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddFloatAttribute(Lb, Qb, Yb, Vb, Hb)],
          [Uint32Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddUInt32Attribute(Lb, Qb, Yb, Vb, Hb)],
          [Uint16Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddUInt16Attribute(Lb, Qb, Yb, Vb, Hb)],
          [Uint8Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddUInt8Attribute(Lb, Qb, Yb, Vb, Hb)],
          [Int32Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddInt32Attribute(Lb, Qb, Yb, Vb, Hb)],
          [Int16Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddInt16Attribute(Lb, Qb, Yb, Vb, Hb)],
          [Int8Array, (bb, Lb, Qb, Yb, Vb, Hb) => bb.AddInt8Attribute(Lb, Qb, Yb, Vb, Hb)]
        ]);
        for (const Qb of Lb) {
          Qb.data instanceof Uint8ClampedArray && (Qb.data = new Uint8Array(Qb.data));
          const Lb = bb.get(Qb.data.constructor),
            fb = Qb.data.length / Qb.size;
          mb[Qb.kind] = Lb(Sb, rb, Vb[Qb.dracoName], fb, Qb.size, Qb.data), Yb.quantizationBits && Yb.quantizationBits[Qb.dracoName] && Hb.SetAttributeQuantization(Vb[Qb.dracoName], Yb.quantizationBits[Qb.dracoName])
        }
        Yb.method && Hb.SetEncodingMethod(Vb[Yb.method]), void 0 !== Yb.encodeSpeed && void 0 !== Yb.decodeSpeed && Hb.SetSpeedOptions(Yb.encodeSpeed, Yb.decodeSpeed), fb = new Vb.DracoInt8Array;
        const Ab = Hb.EncodeMeshToDracoBuffer(rb, fb);
        if (Ab <= 0) throw new Error("Draco: Failed to encode.");
        const Fb = new Int8Array(Ab);
        for (let Lb = 0; Lb < Ab; Lb++) Fb[Lb] = fb.GetValue(Lb);
        return {
          data: Fb,
          attributeIds: mb
        }
      } finally {
        rb && Vb.destroy(rb), Sb && Vb.destroy(Sb), Hb && Vb.destroy(Hb), fb && Vb.destroy(fb)
      }
    }

    function cY() {
      let bb;
      onmessage = Lb => {
        const Qb = Lb.data;
        switch (Qb.id) {
          case "init": {
            Qb.url && importScripts(Qb.url);
            const Lb = Qb.wasmBinary ? {
              wasmBinary: Qb.wasmBinary
            } : {};
            bb = DracoEncoderModule(Lb), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!bb) throw new Error("Draco: Encoder module is not available.");
            bb.then((bb => {
              const Lb = uY(bb, Qb.attributes, Qb.indices, Qb.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Lb
              }, Lb ? [Lb.data.buffer] : void 0)
            })).catch((bb => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: bb.message
              })
            }))
        }
      }
    }
    class yY {
      constructor(bb) {
        if (bb.workerPool) return void(this._workerPoolPromise = Promise.resolve(bb.workerPool));
        const Lb = bb.wasmBinary,
          Qb = bb.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          Yb = Qb && "function" === typeof Worker && "function" === typeof URL,
          Vb = Yb || !bb.jsModule,
          Hb = bb.wasmUrl && bb.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: Vb ? PL.g.GetBabylonScriptURL(bb.wasmUrl, !0) : "",
            wasmBinaryPromise: Lb ? Promise.resolve(Lb) : PL.g.LoadFileAsync(PL.g.GetBabylonScriptURL(bb.wasmBinaryUrl, !0))
          } : {
            url: Vb ? PL.g.GetBabylonScriptURL(bb.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        Yb ? this._workerPoolPromise = Hb.wasmBinaryPromise.then((bb => {
          const Lb = this._getWorkerContent(),
            Yb = URL.createObjectURL(new Blob([Lb], {
              type: "application/javascript"
            }));
          return new qY.b(Qb, (() => async function(bb, Lb, Qb) {
            return await new Promise(((Yb, Vb) => {
              const Hb = Lb => {
                  bb.removeEventListener("error", Hb), bb.removeEventListener("message", Sb), Vb(Lb)
                },
                Sb = Lb => {
                  "initDone" === Lb.data.id && (bb.removeEventListener("error", Hb), bb.removeEventListener("message", Sb), Yb(bb))
                };
              if (bb.addEventListener("error", Hb), bb.addEventListener("message", Sb), Lb) {
                const Yb = Lb.slice(0);
                bb.postMessage({
                  id: "init",
                  url: Qb,
                  wasmBinary: Yb
                }, [Yb])
              } else bb.postMessage({
                id: "init",
                url: Qb
              })
            }))
          }(new Worker(Yb), bb, Hb.url)))
        })) : this._modulePromise = Hb.wasmBinaryPromise.then((async Lb => {
          if (!this._isModuleAvailable() && !bb.jsModule) {
            if (!Hb.url) throw new Error("Draco codec module is not available");
            await PL.g.LoadBabylonScriptAsync(Hb.url)
          }
          return await this._createModuleAsync(Lb, bb.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((bb => {
          bb.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function WY() {
      const bb = bb => !!bb && "object" === typeof bb;
      for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
      return Qb.reduce(((Lb, Qb) => {
        const Yb = Object.keys(Qb);
        for (const Vb of Yb) {
          const Yb = Lb[Vb],
            Hb = Qb[Vb];
          Array.isArray(Yb) && Array.isArray(Hb) ? Lb[Vb] = Yb.concat(Hb) : bb(Yb) && bb(Hb) ? Lb[Vb] = WY(Yb, Hb) : Lb[Vb] = Hb
        }
        return Lb
      }), {})
    }

    function DY(bb) {
      return bb === tb.j.PositionKind ? "POSITION" : bb === tb.j.NormalKind ? "NORMAL" : bb === tb.j.ColorKind ? "COLOR" : bb.startsWith(tb.j.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const UY = {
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
    class ZY extends yY {
      static get DefaultAvailable() {
        return !!((bb = ZY.DefaultConfiguration).wasmUrl && (bb.wasmBinary || bb.wasmBinaryUrl) && "object" === typeof WebAssembly || bb.fallbackUrl);
        var bb
      }
      static get Default() {
        return ZY._Default ?? (ZY._Default = new ZY), ZY._Default
      }
      static ResetDefault(bb) {
        ZY._Default && (bb || ZY._Default.dispose(), ZY._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(bb, Lb) {
        return {
          module: await (Lb || DracoEncoderModule)({
            wasmBinary: bb
          })
        }
      }
      _getWorkerContent() {
        return `${uY}(${cY})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZY.DefaultConfiguration)
      }
      async _encodeAsync(bb, Lb, Qb) {
        const Yb = Qb ? WY(UY, Qb) : UY;
        if (this._workerPoolPromise) {
          const Qb = await this._workerPoolPromise;
          return await new Promise(((Vb, Hb) => {
            Qb.push(((Qb, Sb) => {
              const rb = bb => {
                  Qb.removeEventListener("error", rb), Qb.removeEventListener("message", fb), Hb(bb), Sb()
                },
                fb = bb => {
                  "encodeMeshSuccess" === bb.data.id ? (Qb.removeEventListener("error", rb), Qb.removeEventListener("message", fb), Vb(bb.data.encodedMeshData), Sb()) : "encodeMeshError" === bb.data.id && (Qb.removeEventListener("error", rb), Qb.removeEventListener("message", fb), Hb(new Error(bb.data.errorMessage)), Sb())
                };
              Qb.addEventListener("error", rb), Qb.addEventListener("message", fb);
              const mb = [];
              for (const Lb of bb) mb.push(Lb.data.buffer);
              Lb && mb.push(Lb.buffer), Qb.postMessage({
                id: "encodeMesh",
                attributes: bb,
                indices: Lb,
                options: Yb
              }, mb)
            }))
          }))
        }
        if (this._modulePromise) {
          return uY((await this._modulePromise).module, bb, Lb, Yb)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(bb, Lb) {
        if (0 == bb.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        bb instanceof xY.b && bb.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Lb?.method && (eb.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Lb.method = "MESH_SEQUENTIAL_ENCODING");
        const Qb = function(bb) {
            let Lb = bb.trb(void 0, !0);
            return !Lb || Lb instanceof Uint32Array || Lb instanceof Uint16Array || (Lb = ((0, MQ.e)(Lb, Lb.length) ? Uint32Array : Uint16Array).from(Lb)), Lb
          }(bb),
          Yb = function(bb, Lb) {
            const Qb = [];
            for (const Yb of bb.getVerticesDataKinds()) {
              if (Lb?.includes(Yb)) {
                if (Yb === tb.j.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const Vb = bb.getVertexBuffer(Yb),
                Hb = Vb.getSize(),
                Sb = (0, MQ.u)(Vb.getData(), Hb, Vb.type, Vb.byteOffset, Vb.byteStride, bb.getTotalVertices(), !0);
              Qb.push({
                kind: Yb,
                dracoName: DY(Yb),
                size: Hb,
                data: Sb
              })
            }
            return Qb
          }(bb, Lb?.excludedAttributes);
        return await this._encodeAsync(Yb, Qb, Lb)
      }
    }
    ZY.DefaultConfiguration = {
      wasmUrl: `${PL.g._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${PL.g._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${PL.g._DefaultCdnUrl}/draco_encoder.js`
    }, ZY._Default = null;
    const nY = "KHR_draco_mesh_compression";
    class vY {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(bb) {
        this.name = nY, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === bb.options.meshCompressionMethod && ZY.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(bb, Lb, Qb) {
        if (!this.enabled) return;
        if (4 !== bb.mode && 5 !== bb.mode) return void eb.d.Warn("Cannot compress primitive with mode " + bb.mode + ".");
        const Yb = [],
          Vb = [];
        let Hb = null;
        if (void 0 !== bb.indices) {
          const Sb = Qb[bb.indices],
            rb = Lb.getBufferView(Sb);
          Hb = Lb.getData(rb).slice(), Yb.push(rb), Vb.push(Sb)
        }
        const Sb = [];
        for (const [Ab, Fb] of Object.entries(bb.attributes)) {
          const bb = Qb[Fb],
            Hb = Lb.getBufferView(bb),
            fb = qQ(bb.type),
            mb = (0, MQ.u)(Lb.getData(Hb), fb, bb.componentType, bb.byteOffset || 0, Hb.byteStride || (0, MQ.r)(bb.componentType) * fb, bb.count, !0);
          Sb.push({
            kind: Ab,
            dracoName: (rb = Ab, "POSITION" === rb ? "POSITION" : "NORMAL" === rb ? "NORMAL" : rb.startsWith("COLOR") ? "COLOR" : rb.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: qQ(bb.type),
            data: mb
          }), Yb.push(Hb), Vb.push(bb)
        }
        var rb;
        const fb = {
            method: bb.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          mb = ZY.Default._encodeAsync(Sb, Hb, fb).then((Qb => {
            const Hb = {
                bufferView: -1,
                attributes: Qb.attributeIds
              },
              Sb = Lb.createBufferView(Qb.data);
            Lb.setBufferView(Hb, Sb);
            for (const bb of Yb) this._bufferViewsUsed.add(bb);
            for (const bb of Vb) this._accessorsUsed.add(bb);
            bb.extensions || (bb.extensions = {}), bb.extensions[nY] = Hb
          })).catch((bb => {
            eb.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + bb.message)
          }));
        this._encodePromises.push(mb), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(bb) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Lb => {
          bb.getPropertiesWithBufferView(Lb).every((bb => this._accessorsUsed.has(bb))) && bb.removeBufferView(Lb)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let RY = !1;

    function dY() {
      RY || (RY = !0, IY.RegisterExtension(nY, (bb => new vY(bb))))
    }
    dY();
    var bV = Qb(57200);
    const LV = "KHR_lights_punctual",
      QV = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      YV = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      VV = hb.l.Backward();
    class HV {
      constructor(bb) {
        this.name = LV, this.enabled = !0, this.required = !1, this._exporter = bb
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[LV] = this._lights
      }
      async postExportNodeAsync(bb, Lb, Qb, Yb, Vb) {
        return await new Promise((Hb => {
          if (!(Qb instanceof AY.e)) return void Hb(Lb);
          const Sb = Qb.getTypeID() == AY.e.LIGHTTYPEID_POINTLIGHT ? "point" : Qb.getTypeID() == AY.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : Qb.getTypeID() == AY.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Sb || !(Qb instanceof bV.e)) return eb.d.Warn(`${bb}: Light ${Qb.name} is not supported in ${LV}`), void Hb(Lb);
          if (Qb.falloffType !== AY.e.FALLOFF_GLTF && eb.d.Warn(`${bb}: Light falloff for ${Qb.name} does not match the ${LV} specification!`), !Qb.position.wFb(0, 0, 0)) {
            const bb = hb.h.jG[0].qD(Qb.position);
            Vb && yQ(bb), Lb.translation = bb.hrb()
          }
          if ("point" !== Sb) {
            const bb = Qb.direction.normalizeToRef(hb.h.jG[0]);
            Vb && yQ(bb);
            const Yb = hb.d.FromUnitVectorsToRef(VV, bb, hb.h.Quaternion[0]);
            hb.d.IsIdentity(Yb) || (Lb.rotation = Yb.hrb())
          }
          const rb = {
            type: Sb,
            name: Qb.name,
            color: Qb.diffuse.hrb(),
            intensity: Qb.intensity,
            range: Qb.range
          };
          if (vQ(rb, QV), "spot" === Sb) {
            const bb = Qb;
            rb.spot = {
              innerConeAngle: bb.innerAngle / 2,
              outerConeAngle: bb.angle / 2
            }, vQ(rb.spot, YV)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(rb);
          const fb = {
              light: this._lights.lights.length - 1
            },
            mb = Qb.parent;
          if (mb && ZQ(Qb, mb)) {
            const bb = Yb.get(mb);
            if (bb) {
              const Qb = this._exporter._nodes[bb];
              return UQ(Lb, Qb), Qb.extensions || (Qb.extensions = {}), Qb.extensions[LV] = fb, void Hb(null)
            }
          }
          Lb.extensions || (Lb.extensions = {}), Lb.extensions[LV] = fb, Hb(Lb)
        }))
      }
    }
    let SV = !1;

    function rV() {
      SV || (SV = !0, IY.RegisterExtension(LV, (bb => new HV(bb))))
    }
    rV();
    const fV = "KHR_interactivity";
    class mV {
      constructor(bb) {
        this._exporter = bb, this.name = fV, this.enabled = !!bb.options.khrInteractivity, this.required = bb.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var bb, Lb, Qb;
        const Yb = this._exporter.options.khrInteractivity;
        if (!Yb) return;
        const Vb = Yb.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: bb => this._exporter._getNodeIndex(bb),
          getAnimationIndex: bb => this._exporter._getAnimationIndex(bb),
          getCameraIndex: bb => this._exporter._getCameraIndex(bb),
          getMaterialIndex: bb => this._exporter._getMaterialIndex(bb),
          getRootIndex: (bb, Lb) => this._exporter._getRootIndex(bb, Lb),
          setNodeExtension: (bb, Lb, Qb) => this._exporter._setNodeExtension(bb, Lb, Qb)
        });
        this._exporter._glTF.extensions[fV] = Vb;
        for (const Hb of Yb.additionalExtensionsUsed)(bb = this._exporter._glTF).extensionsUsed || (bb.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Hb) && this._exporter._glTF.extensionsUsed.push(Hb);
        for (const Hb of Yb.additionalExtensionsRequired)(Lb = this._exporter._glTF).extensionsUsed || (Lb.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Hb) && this._exporter._glTF.extensionsUsed.push(Hb), (Qb = this._exporter._glTF).extensionsRequired || (Qb.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Hb) && this._exporter._glTF.extensionsRequired.push(Hb)
      }
    }
    let AV = !1;

    function FV() {
      AV || (AV = !0, IY.RegisterExtension(fV, (bb => new mV(bb)), 200))
    }
    FV();
    const wV = "EXT_lights_area",
      XV = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      GV = {
        aspect: 1
      },
      TV = hb.l.Backward();
    class kV {
      constructor(bb) {
        this.name = wV, this.enabled = !0, this.required = !1, this._exporter = bb
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[wV] = this._lights
      }
      async postExportNodeAsync(bb, Lb, Qb, Yb, Vb) {
        return await new Promise((Hb => {
          if (!(Qb instanceof AY.e)) return void Hb(Lb);
          const Sb = Qb.getTypeID() == AY.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Sb) return eb.d.Warn(`${bb}: Light ${Qb.name} is not supported in ${wV}`), void Hb(Lb);
          const rb = Qb;
          if (rb.falloffType !== AY.e.FALLOFF_GLTF && eb.d.Warn(`${bb}: Light falloff for ${Qb.name} does not match the ${wV} specification!`), !rb.position.wFb(0, 0, 0)) {
            const bb = hb.h.jG[0].qD(rb.position);
            Vb && yQ(bb), Lb.translation = bb.hrb()
          }
          const fb = hb.l.Forward();
          Vb && yQ(fb);
          const mb = hb.d.FromUnitVectorsToRef(TV, fb, hb.h.Quaternion[0]);
          hb.d.IsIdentity(mb) || (Lb.rotation = mb.hrb());
          const Ab = {
            type: Sb,
            name: rb.name,
            color: rb.diffuse.hrb(),
            intensity: rb.intensity,
            size: rb.height,
            rect: {
              aspect: rb.width / rb.height
            }
          };
          vQ(Ab, XV), Ab.rect && vQ(Ab.rect, GV), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Ab);
          const Fb = {
              light: this._lights.lights.length - 1
            },
            wb = Qb.parent;
          if (wb && ZQ(rb, wb)) {
            const bb = Yb.get(wb);
            if (bb) {
              const Qb = this._exporter._nodes[bb];
              return UQ(Lb, Qb), Qb.extensions || (Qb.extensions = {}), Qb.extensions[wV] = Fb, void Hb(null)
            }
          }
          Lb.extensions || (Lb.extensions = {}), Lb.extensions[wV] = Fb, Hb(Lb)
        }))
      }
    }
    let iV = !1;

    function aV() {
      iV || (iV = !0, IY.RegisterExtension(wV, (bb => new kV(bb))))
    }
    aV();
    const lV = "KHR_materials_anisotropy";
    class NV {
      constructor(bb) {
        this.name = lV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof xL) {
          if (Qb.anisotropy.isEnabled && !Qb.anisotropy.legacy) return Qb.anisotropy.texture && Yb.push(Qb.anisotropy.texture), Yb
        } else if (Qb instanceof RL && Qb.specularRoughnessAnisotropy > 0) {
          const bb = function(bb) {
            const Lb = bb.specularRoughnessAnisotropyTexture,
              Qb = bb.geometryTangentTexture;
            return `${Lb&&Lb.getInternalTexture()?Lb.getInternalTexture().uniqueId:"NoStrength"}_${Qb&&Qb.getInternalTexture()?Qb.getInternalTexture().uniqueId:"NoTangent"}`
          }(Qb);
          if (this._anisoTexturesMap[bb]) Yb.push(this._anisoTexturesMap[bb]);
          else {
            const Lb = await async function(bb) {
              const Lb = bb.N_(),
                Qb = bb.specularRoughnessAnisotropyTexture,
                Yb = bb.geometryTangentTexture;
              return Qb || Yb ? await SQ("AnisotropyTexture", mQ(Yb ? rQ(Yb, 0) : fQ(1), Yb ? rQ(Yb, 1) : fQ(0), Qb ? rQ(Qb, 0) : fQ(1)), Lb) : null
            }(Qb);
            Lb && (Yb.push(Lb), this._anisoTexturesMap[bb] = Lb)
          }
          return Yb
        }
        return []
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          var Yb;
          if (Qb instanceof xL) {
            if (!Qb.anisotropy.isEnabled || Qb.anisotropy.legacy) return void bb(Lb);
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            const Yb = this._exporter._materialExporter.getTextureInfo(Qb.anisotropy.texture),
              Vb = {
                anisotropyStrength: Qb.anisotropy.intensity,
                anisotropyRotation: Qb.anisotropy.angle,
                anisotropyTexture: Yb ?? void 0
              };
            null !== Vb.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[lV] = Vb
          } else if (Qb instanceof RL && Qb.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            let Vb = Qb.specularRoughnessTexture;
            Qb._useRoughnessFromMetallicTextureGreen && (Vb = Qb.baseMetalnessTexture);
            const Hb = this._anisoTexturesMap[Qb.id];
            if (!Vb && !Hb) {
              let Yb = Qb.specularRoughness,
                Vb = Qb.specularRoughnessAnisotropy;
              if (!Qb._useGltfStyleAnisotropy) {
                const bb = function(bb, Lb) {
                  const Qb = bb * bb,
                    Yb = Qb * Math.sqrt(2 / (1 + (1 - Lb) * (1 - Lb))),
                    Vb = (1 - Lb) * Yb;
                  return {
                    newBaseRoughness: Math.sqrt(Vb),
                    newAnisotropyStrength: Math.min(Math.sqrt((Yb - Qb) / Math.max(1 - Qb, 1e-4)), 1)
                  }
                }(Qb.specularRoughness, Qb.specularRoughnessAnisotropy);
                Yb = bb.newBaseRoughness, Vb = bb.newAnisotropyStrength
              }
              Lb.pbrMetallicRoughness && (Lb.pbrMetallicRoughness.roughnessFactor = Yb);
              const Hb = {
                anisotropyStrength: Vb,
                anisotropyRotation: Qb.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Lb.extensions[lV] = Hb, bb(Lb)
            }
            const Sb = Hb ? this._exporter._materialExporter.getTextureInfo(Hb) : null,
              rb = {
                anisotropyStrength: Qb.specularRoughnessAnisotropy,
                anisotropyRotation: Qb.geometryTangentAngle,
                anisotropyTexture: Sb || void 0,
                extensions: {}
              };
            Qb._useGltfStyleAnisotropy || (Lb.extensions.KHR_materials_openpbr = {}, (Yb = this._exporter._glTF).extensionsUsed || (Yb.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[lV] = rb
          }
          bb(Lb)
        }))
      }
    }
    let sV = !1;

    function xV() {
      sV || (sV = !0, IY.RegisterExtension(lV, (bb => new NV(bb))))
    }
    xV();
    const zV = "KHR_materials_clearcoat";

    function PV(bb, Lb) {
      const Qb = new pb.f(Lb.name, Lb.N_());
      return Qb._texture = bb, Qb.coordinatesIndex = Lb.coordinatesIndex, Lb instanceof pb.f && (Qb.uOffset = Lb.uOffset, Qb.vOffset = Lb.vOffset, Qb.uScale = Lb.uScale, Qb.vScale = Lb.vScale, Qb.wAng = Lb.wAng), Qb.wrapU = Lb.wrapU, Qb.wrapV = Lb.wrapV, Qb
    }
    class gV {
      constructor(bb) {
        this.name = zV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = bb
      }
      dispose() {
        for (const bb of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[bb].dispose()
        }
        this._mergedTexturesMap = {};
        for (const bb of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[bb].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof xL) {
          if (Qb.clearCoat.isEnabled) return Qb.clearCoat.texture && Yb.push(Qb.clearCoat.texture), !Qb.clearCoat.useRoughnessFromMainTexture && Qb.clearCoat.textureRoughness && Yb.push(Qb.clearCoat.textureRoughness), Qb.clearCoat.bumpTexture && Yb.push(Qb.clearCoat.bumpTexture), Yb
        } else if (Qb instanceof RL && Qb.coatWeight > 0) {
          let bb = !1;
          if (Qb.coatWeightTexture ? Qb.coatRoughnessTexture ? Qb._useCoatRoughnessFromGreenChannel && Qb.coatWeightTexture.getInternalTexture() === Qb.coatRoughnessTexture.getInternalTexture() ? (Yb.push(Qb.coatWeightTexture), Yb.push(Qb.coatRoughnessTexture)) : bb = !0 : Yb.push(Qb.coatWeightTexture) : Qb.coatRoughnessTexture && (Qb._useCoatRoughnessFromGreenChannel ? Yb.push(Qb.coatRoughnessTexture) : bb = !0), bb) {
            const bb = function(bb) {
              const Lb = bb.coatWeightTexture,
                Qb = Lb && Lb.getInternalTexture() ? Lb.getInternalTexture().uniqueId : "NoCoat",
                Yb = bb.coatRoughnessTexture;
              return `${Qb}_${Yb&&Yb.getInternalTexture()?Yb.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Qb);
            if (!this._cachedInternalTexturesMap[bb]) {
              const Lb = await async function(bb) {
                const Lb = bb.N_(),
                  Qb = bb.coatWeightTexture,
                  Yb = bb.coatRoughnessTexture;
                return Qb || Yb ? (await SQ("CoatTexture", mQ(Qb ? rQ(Qb, 0) : fQ(1), Yb ? rQ(Yb, bb._useCoatRoughnessFromGreenChannel ? 1 : 0) : fQ(1)), Lb)).getInternalTexture() : null
              }(Qb);
              Lb && (this._cachedInternalTexturesMap[bb] = Lb)
            }
            this._cachedInternalTexturesMap[bb] && (Qb.coatWeightTexture && (this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId] = PV(this._cachedInternalTexturesMap[bb], Qb.coatWeightTexture), Yb.push(this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId])), Qb.coatRoughnessTexture && (this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId] = PV(this._cachedInternalTexturesMap[bb], Qb.coatRoughnessTexture), Yb.push(this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId])))
          }
          return Qb.geometryCoatNormalTexture && Yb.push(Qb.geometryCoatNormalTexture), Yb
        }
        return []
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          if (Qb instanceof xL) {
            if (!Qb.clearCoat.isEnabled) return void bb(Lb);
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            const Yb = this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.texture);
            let Vb;
            Vb = Qb.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.textureRoughness), Qb.clearCoat.isTintEnabled && PL.g.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Qb.name}`), Qb.clearCoat.remapF0OnInterfaceChange && PL.g.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${Qb.name}`);
            const Hb = this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.bumpTexture),
              Sb = {
                clearcoatFactor: Qb.clearCoat.intensity,
                clearcoatTexture: Yb ?? void 0,
                clearcoatRoughnessFactor: Qb.clearCoat.roughness,
                clearcoatRoughnessTexture: Vb ?? void 0,
                clearcoatNormalTexture: Hb ?? void 0
              };
            null === Sb.clearcoatTexture && null === Sb.clearcoatRoughnessTexture && null === Sb.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[zV] = Sb
          } else if (Qb instanceof RL) {
            if (0 == Qb.coatWeight) return void bb(Lb);
            let Yb, Vb, Hb, Sb;
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {}, Qb.coatWeightTexture && (Yb = this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId], Vb = this._exporter._materialExporter.getTextureInfo(Yb)), Qb.coatRoughnessTexture && (Hb = this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId], Sb = this._exporter._materialExporter.getTextureInfo(Hb)), Qb.coatColorTexture && PL.g.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Qb.name}`);
            const rb = this._exporter._materialExporter.getTextureInfo(Qb.geometryCoatNormalTexture),
              fb = {
                clearcoatFactor: Qb.coatWeight,
                clearcoatTexture: Vb ?? void 0,
                clearcoatRoughnessFactor: Qb.coatRoughness,
                clearcoatRoughnessTexture: Sb ?? void 0,
                clearcoatNormalTexture: rb ?? void 0
              };
            null === fb.clearcoatTexture && null === fb.clearcoatRoughnessTexture && null === fb.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[zV] = fb
          }
          bb(Lb)
        }))
      }
    }
    let JV = !1;

    function eV() {
      JV || (JV = !0, IY.RegisterExtension(zV, (bb => new gV(bb))))
    }
    eV();
    const KV = "KHR_materials_coat";

    function pV(bb) {
      const Lb = bb.coatRoughnessAnisotropyTexture,
        Qb = bb.geometryCoatTangentTexture;
      return `${Lb&&Lb.getInternalTexture()?Lb.getInternalTexture().uniqueId:"NoStrength"}_${Qb&&Qb.getInternalTexture()?Qb.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function MV(bb, Lb) {
      const Qb = new pb.f(Lb.name, Lb.N_());
      return Qb._texture = bb, Qb.coordinatesIndex = Lb.coordinatesIndex, Lb instanceof pb.f && (Qb.uOffset = Lb.uOffset, Qb.vOffset = Lb.vOffset, Qb.uScale = Lb.uScale, Qb.vScale = Lb.vScale, Qb.wAng = Lb.wAng), Qb.wrapU = Lb.wrapU, Qb.wrapV = Lb.wrapV, Qb
    }
    class oV {
      constructor(bb) {
        this.name = KV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = bb
      }
      dispose() {
        for (const bb of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[bb].dispose()
        }
        this._mergedTexturesMap = {};
        for (const bb of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[bb].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof xL) {
          if (Qb.clearCoat.isEnabled) return Qb.clearCoat.texture && Yb.push(Qb.clearCoat.texture), !Qb.clearCoat.useRoughnessFromMainTexture && Qb.clearCoat.textureRoughness && Yb.push(Qb.clearCoat.textureRoughness), Qb.clearCoat.bumpTexture && Yb.push(Qb.clearCoat.bumpTexture), Qb.clearCoat.tintTexture && Yb.push(Qb.clearCoat.tintTexture), Yb
        } else if (Qb instanceof RL && Qb.coatWeight > 0) {
          let bb = !1;
          if (Qb.coatWeightTexture ? Qb.coatRoughnessTexture ? Qb._useCoatRoughnessFromGreenChannel && Qb.coatWeightTexture.getInternalTexture() === Qb.coatRoughnessTexture.getInternalTexture() ? (Yb.push(Qb.coatWeightTexture), Yb.push(Qb.coatRoughnessTexture)) : bb = !0 : Yb.push(Qb.coatWeightTexture) : Qb.coatRoughnessTexture && (Qb._useCoatRoughnessFromGreenChannel ? Yb.push(Qb.coatRoughnessTexture) : bb = !0), bb) {
            const bb = function(bb) {
              const Lb = bb.coatWeightTexture,
                Qb = Lb && Lb.getInternalTexture() ? Lb.getInternalTexture().uniqueId : "NoCoat",
                Yb = bb.coatRoughnessTexture;
              return `${Qb}_${Yb&&Yb.getInternalTexture()?Yb.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Qb);
            if (!this._cachedInternalTexturesMap[bb]) {
              const Lb = await async function(bb) {
                const Lb = bb.N_(),
                  Qb = bb.coatWeightTexture,
                  Yb = bb.coatRoughnessTexture;
                return Qb || Yb ? (await SQ("CoatTexture", mQ(Qb ? rQ(Qb, 0) : fQ(1), Yb ? rQ(Yb, bb._useCoatRoughnessFromGreenChannel ? 1 : 0) : fQ(1)), Lb)).getInternalTexture() : null
              }(Qb);
              Lb && (this._cachedInternalTexturesMap[bb] = Lb)
            }
            this._cachedInternalTexturesMap[bb] && (Qb.coatWeightTexture && (this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId] = MV(this._cachedInternalTexturesMap[bb], Qb.coatWeightTexture), Yb.push(this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId])), Qb.coatRoughnessTexture && (this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId] = MV(this._cachedInternalTexturesMap[bb], Qb.coatRoughnessTexture), Yb.push(this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId])))
          }
          if (Qb.geometryCoatNormalTexture && Yb.push(Qb.geometryCoatNormalTexture), Qb.coatColorTexture && Yb.push(Qb.coatColorTexture), Qb.coatRoughnessAnisotropy > 0) {
            const bb = pV(Qb);
            if (this._mergedTexturesMap[bb]) Yb.push(this._mergedTexturesMap[bb]);
            else {
              const Lb = await async function(bb) {
                const Lb = bb.N_(),
                  Qb = bb.coatRoughnessAnisotropyTexture,
                  Yb = bb.geometryCoatTangentTexture;
                return Qb || Yb ? await SQ("AnisotropyTexture", mQ(Yb ? rQ(Yb, 0) : fQ(1), Yb ? rQ(Yb, 1) : fQ(0), Qb ? rQ(Qb, 0) : fQ(1)), Lb) : null
              }(Qb);
              Lb && (Yb.push(Lb), this._mergedTexturesMap[bb] = Lb)
            }
            return Yb
          }
          return Yb
        }
        return []
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          var Yb;
          if (Qb instanceof xL) {
            if (!Qb.clearCoat.isEnabled) return void bb(Lb);
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            const Yb = this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.texture);
            let Vb, Hb;
            Vb = Qb.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.textureRoughness), Qb.clearCoat.isTintEnabled && (Hb = this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.tintTexture));
            const Sb = this._exporter._materialExporter.getTextureInfo(Qb.clearCoat.bumpTexture),
              rb = Qb.clearCoat.indexOfRefraction,
              fb = {
                coatFactor: Qb.clearCoat.intensity,
                coatTexture: Yb ?? void 0,
                coatRoughnessFactor: Qb.clearCoat.roughness,
                coatRoughnessTexture: Vb ?? void 0,
                coatNormalTexture: Sb ?? void 0,
                coatColorFactor: Qb.clearCoat.tintColor.hrb(),
                coatColorTexture: Hb ?? void 0,
                coatIor: 1.5 !== rb ? rb : void 0
              };
            null === fb.coatTexture && null === fb.coatRoughnessTexture && null === fb.coatRoughnessTexture && null === fb.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[KV] = fb
          } else if (Qb instanceof RL) {
            if (0 == Qb.coatWeight) return void bb(Lb);
            let Vb, Hb, Sb, rb;
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {}, Qb.coatWeightTexture && (Vb = this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[Qb.coatWeightTexture.uniqueId] : Qb.coatWeightTexture, Hb = this._exporter._materialExporter.getTextureInfo(Vb)), Qb.coatRoughnessTexture && (Sb = this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Qb.coatRoughnessTexture.uniqueId] : Qb.coatRoughnessTexture, rb = this._exporter._materialExporter.getTextureInfo(Sb));
            const fb = this._exporter._materialExporter.getTextureInfo(Qb.geometryCoatNormalTexture),
              mb = this._exporter._materialExporter.getTextureInfo(Qb.coatColorTexture),
              Ab = Qb.coatIor,
              Fb = Qb.coatDarkening,
              wb = Qb.coatRoughnessTexture,
              Xb = pV(Qb),
              Gb = this._mergedTexturesMap[Xb];
            let Tb, kb = 0,
              ib = 0;
            if (Qb.coatRoughnessAnisotropy > 0) {
              if (wb || Gb) {
                const bb = Gb ? this._exporter._materialExporter.getTextureInfo(Gb) : null;
                kb = Qb.coatRoughnessAnisotropy, ib = Qb.geometryCoatTangentAngle, Tb = bb || void 0
              } else {
                let bb = Qb.coatRoughness,
                  Yb = Qb.coatRoughnessAnisotropy;
                if (!Qb._useGltfStyleAnisotropy) {
                  const Lb = function(bb, Lb) {
                    const Qb = bb * bb,
                      Yb = Qb * Math.sqrt(2 / (1 + (1 - Lb) * (1 - Lb))),
                      Vb = (1 - Lb) * Yb;
                    return {
                      newBaseRoughness: Math.sqrt(Vb),
                      newAnisotropyStrength: Math.min(Math.sqrt((Yb - Qb) / Math.max(1 - Qb, 1e-4)), 1)
                    }
                  }(Qb.coatRoughness, Qb.coatRoughnessAnisotropy);
                  bb = Lb.newBaseRoughness, Yb = Lb.newAnisotropyStrength
                }
                Lb.pbrMetallicRoughness && (Lb.pbrMetallicRoughness.roughnessFactor = bb), kb = Yb, ib = Qb.geometryCoatTangentAngle + .5 * Math.PI, Tb = void 0
              }
              Qb._useGltfStyleAnisotropy || (Lb.extensions.KHR_materials_openpbr = {}, (Yb = this._exporter._glTF).extensionsUsed || (Yb.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const ab = {
              coatFactor: Qb.coatWeight,
              coatTexture: Hb ?? void 0,
              coatRoughnessFactor: Qb.coatRoughness,
              coatRoughnessTexture: rb ?? void 0,
              coatNormalTexture: fb ?? void 0,
              coatColorFactor: Qb.coatColor.hrb(),
              coatColorTexture: mb ?? void 0,
              coatIor: 1.5 !== Ab ? Ab : void 0,
              coatDarkeningFactor: 1 !== Fb ? Fb : void 0,
              coatAnisotropyRotation: ib,
              coatAnisotropyStrength: kb,
              coatAnisotropyTexture: Tb
            };
            null === ab.coatTexture && null === ab.coatRoughnessTexture && null === ab.coatRoughnessTexture && null === ab.coatAnisotropyTexture && null === ab.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[KV] = ab
          }
          bb(Lb)
        }))
      }
    }
    let jV = !1;

    function IV() {
      jV || (jV = !0, IY.RegisterExtension(KV, (bb => new oV(bb))))
    }
    IV();
    let EV = (() => {
      var bb, Lb, Qb, Yb, Vb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, eb, Kb, pb, Mb, ob, jb, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Db, Ub, Zb, nb, vb, Rb, db, bL, LL, QL, YL, VL, HL, SL, rL, fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL;
      let NL, sL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL, dL, bQ, LQ, QQ, YQ, VQ, HQ, SQ, rQ, fQ, mQ, AQ, FQ, wQ, XQ, GQ, TQ, kQ, iQ, aQ, lQ, NQ, sQ, xQ, zQ, PQ, gQ, JQ, eQ, KQ, pQ, MQ, oQ, jQ, IQ, EQ, OQ, BQ, hQ, tQ = xL,
        CQ = [],
        qQ = [],
        uQ = [],
        cQ = [],
        yQ = [],
        WQ = [],
        DQ = [],
        UQ = [],
        ZQ = [],
        nQ = [],
        vQ = [],
        RQ = [],
        dQ = [],
        bY = [],
        LY = [],
        QY = [],
        YY = [],
        VY = [],
        HY = [],
        SY = [],
        rY = [],
        fY = [],
        mY = [],
        AY = [],
        FY = [],
        wY = [],
        XY = [],
        GY = [],
        TY = [],
        kY = [],
        iY = [],
        aY = [],
        lY = [],
        NY = [],
        sY = [],
        xY = [],
        zY = [],
        PY = [],
        gY = [],
        JY = [],
        eY = [],
        KY = [],
        pY = [],
        MY = [],
        oY = [],
        jY = [],
        IY = [],
        EY = [],
        OY = [],
        BY = [],
        hY = [],
        tY = [],
        CY = [],
        qY = [],
        uY = [],
        cY = [],
        yY = [],
        WY = [],
        DY = [],
        UY = [],
        ZY = [],
        nY = [],
        vY = [],
        RY = [],
        dY = [],
        bV = [],
        LV = [],
        QV = [],
        YV = [],
        VV = [],
        HV = [],
        SV = [],
        rV = [],
        fV = [],
        mV = [],
        AV = [],
        FV = [],
        wV = [],
        XV = [],
        GV = [],
        TV = [],
        kV = [],
        iV = [],
        aV = [],
        lV = [],
        NV = [],
        sV = [],
        xV = [],
        zV = [],
        PV = [],
        gV = [],
        JV = [],
        eV = [],
        KV = [],
        pV = [],
        MV = [],
        oV = [],
        jV = [],
        IV = [],
        EV = [],
        OV = [],
        BV = [],
        hV = [],
        tV = [],
        CV = [],
        qV = [],
        uV = [],
        cV = [],
        yV = [],
        WV = [],
        DV = [],
        UV = [],
        ZV = [],
        nV = [],
        vV = [],
        RV = [],
        dV = [],
        bH = [],
        LH = [],
        QH = [],
        YH = [],
        VH = [],
        HH = [],
        SH = [],
        rH = [],
        fH = [],
        mH = [],
        AH = [],
        FH = [],
        wH = [],
        XH = [],
        GH = [],
        TH = [];
      return bb = class extends tQ {
        get directIntensity() {
          return (0, gb.e)(this, Lb, "f")
        }
        set directIntensity(bb) {
          (0, gb.g)(this, Lb, bb, "f")
        }
        get emissiveIntensity() {
          return (0, gb.e)(this, Qb, "f")
        }
        set emissiveIntensity(bb) {
          (0, gb.g)(this, Qb, bb, "f")
        }
        get environmentIntensity() {
          return (0, gb.e)(this, Yb, "f")
        }
        set environmentIntensity(bb) {
          (0, gb.g)(this, Yb, bb, "f")
        }
        get specularIntensity() {
          return (0, gb.e)(this, Vb, "f")
        }
        set specularIntensity(bb) {
          (0, gb.g)(this, Vb, bb, "f")
        }
        get disableBumpMap() {
          return (0, gb.e)(this, Sb, "f")
        }
        set disableBumpMap(bb) {
          (0, gb.g)(this, Sb, bb, "f")
        }
        get albedoTexture() {
          return (0, gb.e)(this, rb, "f")
        }
        set albedoTexture(bb) {
          (0, gb.g)(this, rb, bb, "f")
        }
        get baseWeightTexture() {
          return (0, gb.e)(this, fb, "f")
        }
        set baseWeightTexture(bb) {
          (0, gb.g)(this, fb, bb, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, gb.e)(this, mb, "f")
        }
        set baseDiffuseRoughnessTexture(bb) {
          (0, gb.g)(this, mb, bb, "f")
        }
        get ambientTexture() {
          return (0, gb.e)(this, Ab, "f")
        }
        set ambientTexture(bb) {
          (0, gb.g)(this, Ab, bb, "f")
        }
        get ambientTextureStrength() {
          return (0, gb.e)(this, Fb, "f")
        }
        set ambientTextureStrength(bb) {
          (0, gb.g)(this, Fb, bb, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, gb.e)(this, wb, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(bb) {
          (0, gb.g)(this, wb, bb, "f")
        }
        get opacityTexture() {
          return (0, gb.e)(this, Xb, "f")
        }
        set opacityTexture(bb) {
          (0, gb.g)(this, Xb, bb, "f")
        }
        get reflectionTexture() {
          return (0, gb.e)(this, Gb, "f")
        }
        set reflectionTexture(bb) {
          (0, gb.g)(this, Gb, bb, "f")
        }
        get emissiveTexture() {
          return (0, gb.e)(this, Tb, "f")
        }
        set emissiveTexture(bb) {
          (0, gb.g)(this, Tb, bb, "f")
        }
        get reflectivityTexture() {
          return (0, gb.e)(this, kb, "f")
        }
        set reflectivityTexture(bb) {
          (0, gb.g)(this, kb, bb, "f")
        }
        get metallicTexture() {
          return (0, gb.e)(this, ib, "f")
        }
        set metallicTexture(bb) {
          (0, gb.g)(this, ib, bb, "f")
        }
        get metallic() {
          return (0, gb.e)(this, ab, "f")
        }
        set metallic(bb) {
          (0, gb.g)(this, ab, bb, "f")
        }
        get roughness() {
          return (0, gb.e)(this, lb, "f")
        }
        set roughness(bb) {
          (0, gb.g)(this, lb, bb, "f")
        }
        get metallicF0Factor() {
          return (0, gb.e)(this, Nb, "f")
        }
        set metallicF0Factor(bb) {
          (0, gb.g)(this, Nb, bb, "f")
        }
        get metallicReflectanceColor() {
          return (0, gb.e)(this, sb, "f")
        }
        set metallicReflectanceColor(bb) {
          (0, gb.g)(this, sb, bb, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, gb.e)(this, xb, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(bb) {
          (0, gb.g)(this, xb, bb, "f")
        }
        get metallicReflectanceTexture() {
          return (0, gb.e)(this, zb, "f")
        }
        set metallicReflectanceTexture(bb) {
          (0, gb.g)(this, zb, bb, "f")
        }
        get reflectanceTexture() {
          return (0, gb.e)(this, Pb, "f")
        }
        set reflectanceTexture(bb) {
          (0, gb.g)(this, Pb, bb, "f")
        }
        get microSurfaceTexture() {
          return (0, gb.e)(this, eb, "f")
        }
        set microSurfaceTexture(bb) {
          (0, gb.g)(this, eb, bb, "f")
        }
        get bumpTexture() {
          return (0, gb.e)(this, Kb, "f")
        }
        set bumpTexture(bb) {
          (0, gb.g)(this, Kb, bb, "f")
        }
        get lightmapTexture() {
          return (0, gb.e)(this, pb, "f")
        }
        set lightmapTexture(bb) {
          (0, gb.g)(this, pb, bb, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(bb) {
          this.subSurface.refractionTexture = bb, bb ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, gb.e)(this, Mb, "f")
        }
        set ambientColor(bb) {
          (0, gb.g)(this, Mb, bb, "f")
        }
        get albedoColor() {
          return (0, gb.e)(this, ob, "f")
        }
        set albedoColor(bb) {
          (0, gb.g)(this, ob, bb, "f")
        }
        get baseWeight() {
          return (0, gb.e)(this, jb, "f")
        }
        set baseWeight(bb) {
          (0, gb.g)(this, jb, bb, "f")
        }
        get baseDiffuseRoughness() {
          return (0, gb.e)(this, Eb, "f")
        }
        set baseDiffuseRoughness(bb) {
          (0, gb.g)(this, Eb, bb, "f")
        }
        get reflectivityColor() {
          return (0, gb.e)(this, Ob, "f")
        }
        set reflectivityColor(bb) {
          (0, gb.g)(this, Ob, bb, "f")
        }
        get reflectionColor() {
          return (0, gb.e)(this, Bb, "f")
        }
        set reflectionColor(bb) {
          (0, gb.g)(this, Bb, bb, "f")
        }
        get emissiveColor() {
          return (0, gb.e)(this, hb, "f")
        }
        set emissiveColor(bb) {
          (0, gb.g)(this, hb, bb, "f")
        }
        get microSurface() {
          return (0, gb.e)(this, tb, "f")
        }
        set microSurface(bb) {
          (0, gb.g)(this, tb, bb, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(bb) {
          this.subSurface.indexOfRefraction = bb
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(bb) {
          this.subSurface.invertRefractionY = bb
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(bb) {
          this.subSurface.linkRefractionWithTransparency = bb, bb && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, gb.e)(this, Cb, "f")
        }
        set useLightmapAsShadowmap(bb) {
          (0, gb.g)(this, Cb, bb, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, gb.e)(this, qb, "f")
        }
        set useAlphaFromAlbedoTexture(bb) {
          (0, gb.g)(this, qb, bb, "f")
        }
        get forceAlphaTest() {
          return (0, gb.e)(this, ub, "f")
        }
        set forceAlphaTest(bb) {
          (0, gb.g)(this, ub, bb, "f")
        }
        get alphaCutOff() {
          return (0, gb.e)(this, cb, "f")
        }
        set alphaCutOff(bb) {
          (0, gb.g)(this, cb, bb, "f")
        }
        get useSpecularOverAlpha() {
          return (0, gb.e)(this, yb, "f")
        }
        set useSpecularOverAlpha(bb) {
          (0, gb.g)(this, yb, bb, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, gb.e)(this, Db, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(bb) {
          (0, gb.g)(this, Db, bb, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, gb.e)(this, Ub, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(bb) {
          (0, gb.g)(this, Ub, bb, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, gb.e)(this, Zb, "f")
        }
        set useRoughnessFromMetallicTextureGreen(bb) {
          (0, gb.g)(this, Zb, bb, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, gb.e)(this, nb, "f")
        }
        set useMetallnessFromMetallicTextureBlue(bb) {
          (0, gb.g)(this, nb, bb, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, gb.e)(this, vb, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(bb) {
          (0, gb.g)(this, vb, bb, "f")
        }
        get useAmbientInGrayScale() {
          return (0, gb.e)(this, Rb, "f")
        }
        set useAmbientInGrayScale(bb) {
          (0, gb.g)(this, Rb, bb, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, gb.e)(this, db, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(bb) {
          (0, gb.g)(this, db, bb, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === xL.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(bb) {
          bb !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = bb ? xL.LIGHTFALLOFF_PHYSICAL : xL.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === xL.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(bb) {
          bb !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = bb ? xL.LIGHTFALLOFF_GLTF : xL.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, gb.e)(this, bL, "f")
        }
        set useRadianceOverAlpha(bb) {
          (0, gb.g)(this, bL, bb, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, gb.e)(this, LL, "f")
        }
        set useObjectSpaceNormalMap(bb) {
          (0, gb.g)(this, LL, bb, "f")
        }
        get useParallax() {
          return (0, gb.e)(this, QL, "f")
        }
        set useParallax(bb) {
          (0, gb.g)(this, QL, bb, "f")
        }
        get useParallaxOcclusion() {
          return (0, gb.e)(this, YL, "f")
        }
        set useParallaxOcclusion(bb) {
          (0, gb.g)(this, YL, bb, "f")
        }
        get parallaxScaleBias() {
          return (0, gb.e)(this, VL, "f")
        }
        set parallaxScaleBias(bb) {
          (0, gb.g)(this, VL, bb, "f")
        }
        get disableLighting() {
          return (0, gb.e)(this, HL, "f")
        }
        set disableLighting(bb) {
          (0, gb.g)(this, HL, bb, "f")
        }
        get forceIrradianceInFragment() {
          return (0, gb.e)(this, SL, "f")
        }
        set forceIrradianceInFragment(bb) {
          (0, gb.g)(this, SL, bb, "f")
        }
        get maxSimultaneousLights() {
          return (0, gb.e)(this, rL, "f")
        }
        set maxSimultaneousLights(bb) {
          (0, gb.g)(this, rL, bb, "f")
        }
        get invertNormalMapX() {
          return (0, gb.e)(this, fL, "f")
        }
        set invertNormalMapX(bb) {
          (0, gb.g)(this, fL, bb, "f")
        }
        get invertNormalMapY() {
          return (0, gb.e)(this, mL, "f")
        }
        set invertNormalMapY(bb) {
          (0, gb.g)(this, mL, bb, "f")
        }
        get twoSidedLighting() {
          return (0, gb.e)(this, AL, "f")
        }
        set twoSidedLighting(bb) {
          (0, gb.g)(this, AL, bb, "f")
        }
        get useAlphaFresnel() {
          return (0, gb.e)(this, FL, "f")
        }
        set useAlphaFresnel(bb) {
          (0, gb.g)(this, FL, bb, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, gb.e)(this, wL, "f")
        }
        set useLinearAlphaFresnel(bb) {
          (0, gb.g)(this, wL, bb, "f")
        }
        get environmentBRDFTexture() {
          return (0, gb.e)(this, XL, "f")
        }
        set environmentBRDFTexture(bb) {
          (0, gb.g)(this, XL, bb, "f")
        }
        get forceNormalForward() {
          return (0, gb.e)(this, GL, "f")
        }
        set forceNormalForward(bb) {
          (0, gb.g)(this, GL, bb, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, gb.e)(this, TL, "f")
        }
        set enableSpecularAntiAliasing(bb) {
          (0, gb.g)(this, TL, bb, "f")
        }
        get useHorizonOcclusion() {
          return (0, gb.e)(this, kL, "f")
        }
        set useHorizonOcclusion(bb) {
          (0, gb.g)(this, kL, bb, "f")
        }
        get useRadianceOcclusion() {
          return (0, gb.e)(this, iL, "f")
        }
        set useRadianceOcclusion(bb) {
          (0, gb.g)(this, iL, bb, "f")
        }
        get unlit() {
          return (0, gb.e)(this, aL, "f")
        }
        set unlit(bb) {
          (0, gb.g)(this, aL, bb, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, gb.e)(this, lL, "f")
        }
        set applyDecalMapAfterDetailMap(bb) {
          (0, gb.g)(this, lL, bb, "f")
        }
        constructor(Hb, Jb) {
          super(Hb, Jb, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Lb.set(this, ((0, gb.l)(this, CQ), (0, gb.l)(this, qQ, 1))), Qb.set(this, ((0, gb.l)(this, uQ), (0, gb.l)(this, cQ, 1))), Yb.set(this, ((0, gb.l)(this, yQ), (0, gb.l)(this, WQ, 1))), Vb.set(this, ((0, gb.l)(this, DQ), (0, gb.l)(this, UQ, 1))), Sb.set(this, ((0, gb.l)(this, ZQ), (0, gb.l)(this, nQ, !1))), rb.set(this, ((0, gb.l)(this, vQ), (0, gb.l)(this, RQ, void 0))), fb.set(this, ((0, gb.l)(this, dQ), (0, gb.l)(this, bY, void 0))), mb.set(this, ((0, gb.l)(this, LY), (0, gb.l)(this, QY, void 0))), Ab.set(this, ((0, gb.l)(this, YY), (0, gb.l)(this, VY, void 0))), Fb.set(this, ((0, gb.l)(this, HY), (0, gb.l)(this, SY, 1))), wb.set(this, ((0, gb.l)(this, rY), (0, gb.l)(this, fY, bb.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), Xb.set(this, ((0, gb.l)(this, mY), (0, gb.l)(this, AY, void 0))), Gb.set(this, ((0, gb.l)(this, FY), (0, gb.l)(this, wY, void 0))), Tb.set(this, ((0, gb.l)(this, XY), (0, gb.l)(this, GY, void 0))), kb.set(this, ((0, gb.l)(this, TY), (0, gb.l)(this, kY, void 0))), ib.set(this, ((0, gb.l)(this, iY), (0, gb.l)(this, aY, void 0))), ab.set(this, ((0, gb.l)(this, lY), (0, gb.l)(this, NY, void 0))), lb.set(this, ((0, gb.l)(this, sY), (0, gb.l)(this, xY, void 0))), Nb.set(this, ((0, gb.l)(this, zY), (0, gb.l)(this, PY, 1))), sb.set(this, ((0, gb.l)(this, gY), (0, gb.l)(this, JY, Wb.c.White()))), xb.set(this, ((0, gb.l)(this, eY), (0, gb.l)(this, KY, !1))), zb.set(this, ((0, gb.l)(this, pY), (0, gb.l)(this, MY, void 0))), Pb.set(this, ((0, gb.l)(this, oY), (0, gb.l)(this, jY, void 0))), eb.set(this, ((0, gb.l)(this, IY), (0, gb.l)(this, EY, void 0))), Kb.set(this, ((0, gb.l)(this, OY), (0, gb.l)(this, BY, void 0))), pb.set(this, ((0, gb.l)(this, hY), (0, gb.l)(this, tY, void 0))), Mb.set(this, ((0, gb.l)(this, CY), (0, gb.l)(this, qY, new Wb.c(0, 0, 0)))), ob.set(this, ((0, gb.l)(this, uY), (0, gb.l)(this, cY, new Wb.c(1, 1, 1)))), jb.set(this, ((0, gb.l)(this, yY), (0, gb.l)(this, WY, 1))), Eb.set(this, ((0, gb.l)(this, DY), (0, gb.l)(this, UY, void 0))), Ob.set(this, ((0, gb.l)(this, ZY), (0, gb.l)(this, nY, new Wb.c(1, 1, 1)))), Bb.set(this, ((0, gb.l)(this, vY), (0, gb.l)(this, RY, new Wb.c(1, 1, 1)))), hb.set(this, ((0, gb.l)(this, dY), (0, gb.l)(this, bV, new Wb.c(0, 0, 0)))), tb.set(this, ((0, gb.l)(this, LV), (0, gb.l)(this, QV, 1))), Cb.set(this, ((0, gb.l)(this, YV), (0, gb.l)(this, VV, !1))), qb.set(this, ((0, gb.l)(this, HV), (0, gb.l)(this, SV, !1))), ub.set(this, ((0, gb.l)(this, rV), (0, gb.l)(this, fV, !1))), cb.set(this, ((0, gb.l)(this, mV), (0, gb.l)(this, AV, .4))), yb.set(this, ((0, gb.l)(this, FV), (0, gb.l)(this, wV, !0))), Db.set(this, ((0, gb.l)(this, XV), (0, gb.l)(this, GV, !1))), Ub.set(this, ((0, gb.l)(this, TV), (0, gb.l)(this, kV, !0))), Zb.set(this, ((0, gb.l)(this, iV), (0, gb.l)(this, aV, !1))), nb.set(this, ((0, gb.l)(this, lV), (0, gb.l)(this, NV, !1))), vb.set(this, ((0, gb.l)(this, sV), (0, gb.l)(this, xV, !1))), Rb.set(this, ((0, gb.l)(this, zV), (0, gb.l)(this, PV, !1))), db.set(this, ((0, gb.l)(this, gV), (0, gb.l)(this, JV, !1))), bL.set(this, ((0, gb.l)(this, eV), (0, gb.l)(this, KV, !0))), LL.set(this, ((0, gb.l)(this, pV), (0, gb.l)(this, MV, !1))), QL.set(this, ((0, gb.l)(this, oV), (0, gb.l)(this, jV, !1))), YL.set(this, ((0, gb.l)(this, IV), (0, gb.l)(this, EV, !1))), VL.set(this, ((0, gb.l)(this, OV), (0, gb.l)(this, BV, .05))), HL.set(this, ((0, gb.l)(this, hV), (0, gb.l)(this, tV, !1))), SL.set(this, ((0, gb.l)(this, CV), (0, gb.l)(this, qV, !1))), rL.set(this, ((0, gb.l)(this, uV), (0, gb.l)(this, cV, 4))), fL.set(this, ((0, gb.l)(this, yV), (0, gb.l)(this, WV, !1))), mL.set(this, ((0, gb.l)(this, DV), (0, gb.l)(this, UV, !1))), AL.set(this, ((0, gb.l)(this, ZV), (0, gb.l)(this, nV, !1))), FL.set(this, ((0, gb.l)(this, vV), (0, gb.l)(this, RV, !1))), wL.set(this, ((0, gb.l)(this, dV), (0, gb.l)(this, bH, !1))), XL.set(this, ((0, gb.l)(this, LH), (0, gb.l)(this, QH, null))), GL.set(this, ((0, gb.l)(this, YH), (0, gb.l)(this, VH, !1))), TL.set(this, ((0, gb.l)(this, HH), (0, gb.l)(this, SH, !1))), kL.set(this, ((0, gb.l)(this, rH), (0, gb.l)(this, fH, !0))), iL.set(this, ((0, gb.l)(this, mH), (0, gb.l)(this, AH, !0))), aL.set(this, ((0, gb.l)(this, FH), (0, gb.l)(this, wH, !1))), lL.set(this, ((0, gb.l)(this, XH), (0, gb.l)(this, GH, !1))), (0, gb.l)(this, TH), this._environmentBRDFTexture = Ib(this.N_())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Lb) {
          let Qb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Vb = zL.b.Clone((() => new bb(Lb, this.N_())), this, {
            cloneTexturesOnlyOnce: Qb
          });
          return Vb.id = Lb, Vb.name = Lb, this.stencil.copyTo(Vb.stencil), this._clonePlugins(Vb, Yb), Vb
        }
        serialize() {
          const bb = super.serialize();
          return bb.customType = "BABYLON.PBRMaterial", bb
        }
        static Parse(Lb, Qb, Yb) {
          const Vb = zL.b.Parse((() => new bb(Lb.name, Qb)), Lb, Qb, Yb);
          return Lb.stencil && Vb.stencil.parse(Lb.stencil, Qb, Yb), Hb.c._ParsePlugins(Lb, Vb, Qb, Yb), Lb.clearCoat && Vb.clearCoat.parse(Lb.clearCoat, Qb, Yb), Lb.anisotropy && Vb.anisotropy.parse(Lb.anisotropy, Qb, Yb), Lb.brdf && Vb.brdf.parse(Lb.brdf, Qb, Yb), Lb.sheen && Vb.sheen.parse(Lb.sheen, Qb, Yb), Lb.subSurface && Vb.subSurface.parse(Lb.subSurface, Qb, Yb), Lb.iridescence && Vb.iridescence.parse(Lb.iridescence, Qb, Yb), Vb
        }
      }, Lb = new WeakMap, Qb = new WeakMap, Yb = new WeakMap, Vb = new WeakMap, Sb = new WeakMap, rb = new WeakMap, fb = new WeakMap, mb = new WeakMap, Ab = new WeakMap, Fb = new WeakMap, wb = new WeakMap, Xb = new WeakMap, Gb = new WeakMap, Tb = new WeakMap, kb = new WeakMap, ib = new WeakMap, ab = new WeakMap, lb = new WeakMap, Nb = new WeakMap, sb = new WeakMap, xb = new WeakMap, zb = new WeakMap, Pb = new WeakMap, eb = new WeakMap, Kb = new WeakMap, pb = new WeakMap, Mb = new WeakMap, ob = new WeakMap, jb = new WeakMap, Eb = new WeakMap, Ob = new WeakMap, Bb = new WeakMap, hb = new WeakMap, tb = new WeakMap, Cb = new WeakMap, qb = new WeakMap, ub = new WeakMap, cb = new WeakMap, yb = new WeakMap, Db = new WeakMap, Ub = new WeakMap, Zb = new WeakMap, nb = new WeakMap, vb = new WeakMap, Rb = new WeakMap, db = new WeakMap, bL = new WeakMap, LL = new WeakMap, QL = new WeakMap, YL = new WeakMap, VL = new WeakMap, HL = new WeakMap, SL = new WeakMap, rL = new WeakMap, fL = new WeakMap, mL = new WeakMap, AL = new WeakMap, FL = new WeakMap, wL = new WeakMap, XL = new WeakMap, GL = new WeakMap, TL = new WeakMap, kL = new WeakMap, iL = new WeakMap, aL = new WeakMap, lL = new WeakMap, (() => {
        const Lb = "function" === typeof Symbol && Symbol.metadata ? Object.create(tQ[Symbol.metadata] ?? null) : void 0;
        NL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], sL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], PL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], gL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], JL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], eL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], KL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], pL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], ML = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], oL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], jL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], IL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], EL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], OL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], BL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], hL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], tL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], CL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], qL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], uL = [(0, Jb.k)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], cL = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], yL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], WL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], DL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], UL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], ZL = [(0, Jb.x)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty", null)], nL = [(0, Jb.k)("ambient"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], vL = [(0, Jb.k)("albedo"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], RL = [(0, Jb.E)("baseWeight"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], dL = [(0, Jb.E)("baseDiffuseRoughness"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], bQ = [(0, Jb.k)("reflectivity"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], LQ = [(0, Jb.k)("reflection"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], QQ = [(0, Jb.k)("emissive"), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], YQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], VQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], HQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], SQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], rQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], fQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], mQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], AQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], FQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], wQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], XQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], GQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], TQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], kQ = [(0, Jb.E)()], iQ = [(0, Jb.E)()], aQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], lQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], NQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], sQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], xQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], zQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsLightsDirty")], PQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], gQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsLightsDirty")], JQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], eQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], KQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], pQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], MQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], oQ = [(0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], jQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], IQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], EQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], OQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsTexturesDirty")], BQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], hQ = [(0, Jb.E)(), (0, Jb.d)("_markAllSubMeshesAsMiscDirty")], (0, gb.i)(bb, null, NL, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "directIntensity" in bb,
            get: bb => bb.directIntensity,
            set: (bb, Lb) => {
              bb.directIntensity = Lb
            }
          },
          metadata: Lb
        }, qQ, uQ), (0, gb.i)(bb, null, sL, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "emissiveIntensity" in bb,
            get: bb => bb.emissiveIntensity,
            set: (bb, Lb) => {
              bb.emissiveIntensity = Lb
            }
          },
          metadata: Lb
        }, cQ, yQ), (0, gb.i)(bb, null, PL, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "environmentIntensity" in bb,
            get: bb => bb.environmentIntensity,
            set: (bb, Lb) => {
              bb.environmentIntensity = Lb
            }
          },
          metadata: Lb
        }, WQ, DQ), (0, gb.i)(bb, null, gL, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: bb => "specularIntensity" in bb,
            get: bb => bb.specularIntensity,
            set: (bb, Lb) => {
              bb.specularIntensity = Lb
            }
          },
          metadata: Lb
        }, UQ, ZQ), (0, gb.i)(bb, null, JL, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: bb => "disableBumpMap" in bb,
            get: bb => bb.disableBumpMap,
            set: (bb, Lb) => {
              bb.disableBumpMap = Lb
            }
          },
          metadata: Lb
        }, nQ, vQ), (0, gb.i)(bb, null, eL, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "albedoTexture" in bb,
            get: bb => bb.albedoTexture,
            set: (bb, Lb) => {
              bb.albedoTexture = Lb
            }
          },
          metadata: Lb
        }, RQ, dQ), (0, gb.i)(bb, null, KL, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "baseWeightTexture" in bb,
            get: bb => bb.baseWeightTexture,
            set: (bb, Lb) => {
              bb.baseWeightTexture = Lb
            }
          },
          metadata: Lb
        }, bY, LY), (0, gb.i)(bb, null, pL, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "baseDiffuseRoughnessTexture" in bb,
            get: bb => bb.baseDiffuseRoughnessTexture,
            set: (bb, Lb) => {
              bb.baseDiffuseRoughnessTexture = Lb
            }
          },
          metadata: Lb
        }, QY, YY), (0, gb.i)(bb, null, ML, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "ambientTexture" in bb,
            get: bb => bb.ambientTexture,
            set: (bb, Lb) => {
              bb.ambientTexture = Lb
            }
          },
          metadata: Lb
        }, VY, HY), (0, gb.i)(bb, null, oL, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: bb => "ambientTextureStrength" in bb,
            get: bb => bb.ambientTextureStrength,
            set: (bb, Lb) => {
              bb.ambientTextureStrength = Lb
            }
          },
          metadata: Lb
        }, SY, rY), (0, gb.i)(bb, null, jL, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: bb => "ambientTextureImpactOnAnalyticalLights" in bb,
            get: bb => bb.ambientTextureImpactOnAnalyticalLights,
            set: (bb, Lb) => {
              bb.ambientTextureImpactOnAnalyticalLights = Lb
            }
          },
          metadata: Lb
        }, fY, mY), (0, gb.i)(bb, null, IL, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "opacityTexture" in bb,
            get: bb => bb.opacityTexture,
            set: (bb, Lb) => {
              bb.opacityTexture = Lb
            }
          },
          metadata: Lb
        }, AY, FY), (0, gb.i)(bb, null, EL, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "reflectionTexture" in bb,
            get: bb => bb.reflectionTexture,
            set: (bb, Lb) => {
              bb.reflectionTexture = Lb
            }
          },
          metadata: Lb
        }, wY, XY), (0, gb.i)(bb, null, OL, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "emissiveTexture" in bb,
            get: bb => bb.emissiveTexture,
            set: (bb, Lb) => {
              bb.emissiveTexture = Lb
            }
          },
          metadata: Lb
        }, GY, TY), (0, gb.i)(bb, null, BL, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "reflectivityTexture" in bb,
            get: bb => bb.reflectivityTexture,
            set: (bb, Lb) => {
              bb.reflectivityTexture = Lb
            }
          },
          metadata: Lb
        }, kY, iY), (0, gb.i)(bb, null, hL, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "metallicTexture" in bb,
            get: bb => bb.metallicTexture,
            set: (bb, Lb) => {
              bb.metallicTexture = Lb
            }
          },
          metadata: Lb
        }, aY, lY), (0, gb.i)(bb, null, tL, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: bb => "metallic" in bb,
            get: bb => bb.metallic,
            set: (bb, Lb) => {
              bb.metallic = Lb
            }
          },
          metadata: Lb
        }, NY, sY), (0, gb.i)(bb, null, CL, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: bb => "roughness" in bb,
            get: bb => bb.roughness,
            set: (bb, Lb) => {
              bb.roughness = Lb
            }
          },
          metadata: Lb
        }, xY, zY), (0, gb.i)(bb, null, qL, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: bb => "metallicF0Factor" in bb,
            get: bb => bb.metallicF0Factor,
            set: (bb, Lb) => {
              bb.metallicF0Factor = Lb
            }
          },
          metadata: Lb
        }, PY, gY), (0, gb.i)(bb, null, uL, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "metallicReflectanceColor" in bb,
            get: bb => bb.metallicReflectanceColor,
            set: (bb, Lb) => {
              bb.metallicReflectanceColor = Lb
            }
          },
          metadata: Lb
        }, JY, eY), (0, gb.i)(bb, null, cL, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "useOnlyMetallicFromMetallicReflectanceTexture" in bb,
            get: bb => bb.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (bb, Lb) => {
              bb.useOnlyMetallicFromMetallicReflectanceTexture = Lb
            }
          },
          metadata: Lb
        }, KY, pY), (0, gb.i)(bb, null, yL, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "metallicReflectanceTexture" in bb,
            get: bb => bb.metallicReflectanceTexture,
            set: (bb, Lb) => {
              bb.metallicReflectanceTexture = Lb
            }
          },
          metadata: Lb
        }, MY, oY), (0, gb.i)(bb, null, WL, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "reflectanceTexture" in bb,
            get: bb => bb.reflectanceTexture,
            set: (bb, Lb) => {
              bb.reflectanceTexture = Lb
            }
          },
          metadata: Lb
        }, jY, IY), (0, gb.i)(bb, null, DL, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "microSurfaceTexture" in bb,
            get: bb => bb.microSurfaceTexture,
            set: (bb, Lb) => {
              bb.microSurfaceTexture = Lb
            }
          },
          metadata: Lb
        }, EY, OY), (0, gb.i)(bb, null, UL, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "bumpTexture" in bb,
            get: bb => bb.bumpTexture,
            set: (bb, Lb) => {
              bb.bumpTexture = Lb
            }
          },
          metadata: Lb
        }, BY, hY), (0, gb.i)(bb, null, ZL, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "lightmapTexture" in bb,
            get: bb => bb.lightmapTexture,
            set: (bb, Lb) => {
              bb.lightmapTexture = Lb
            }
          },
          metadata: Lb
        }, tY, CY), (0, gb.i)(bb, null, nL, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "ambientColor" in bb,
            get: bb => bb.ambientColor,
            set: (bb, Lb) => {
              bb.ambientColor = Lb
            }
          },
          metadata: Lb
        }, qY, uY), (0, gb.i)(bb, null, vL, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "albedoColor" in bb,
            get: bb => bb.albedoColor,
            set: (bb, Lb) => {
              bb.albedoColor = Lb
            }
          },
          metadata: Lb
        }, cY, yY), (0, gb.i)(bb, null, RL, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: bb => "baseWeight" in bb,
            get: bb => bb.baseWeight,
            set: (bb, Lb) => {
              bb.baseWeight = Lb
            }
          },
          metadata: Lb
        }, WY, DY), (0, gb.i)(bb, null, dL, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: bb => "baseDiffuseRoughness" in bb,
            get: bb => bb.baseDiffuseRoughness,
            set: (bb, Lb) => {
              bb.baseDiffuseRoughness = Lb
            }
          },
          metadata: Lb
        }, UY, ZY), (0, gb.i)(bb, null, bQ, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "reflectivityColor" in bb,
            get: bb => bb.reflectivityColor,
            set: (bb, Lb) => {
              bb.reflectivityColor = Lb
            }
          },
          metadata: Lb
        }, nY, vY), (0, gb.i)(bb, null, LQ, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "reflectionColor" in bb,
            get: bb => bb.reflectionColor,
            set: (bb, Lb) => {
              bb.reflectionColor = Lb
            }
          },
          metadata: Lb
        }, RY, dY), (0, gb.i)(bb, null, QQ, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: bb => "emissiveColor" in bb,
            get: bb => bb.emissiveColor,
            set: (bb, Lb) => {
              bb.emissiveColor = Lb
            }
          },
          metadata: Lb
        }, bV, LV), (0, gb.i)(bb, null, YQ, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: bb => "microSurface" in bb,
            get: bb => bb.microSurface,
            set: (bb, Lb) => {
              bb.microSurface = Lb
            }
          },
          metadata: Lb
        }, QV, YV), (0, gb.i)(bb, null, VQ, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: bb => "useLightmapAsShadowmap" in bb,
            get: bb => bb.useLightmapAsShadowmap,
            set: (bb, Lb) => {
              bb.useLightmapAsShadowmap = Lb
            }
          },
          metadata: Lb
        }, VV, HV), (0, gb.i)(bb, null, HQ, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAlphaFromAlbedoTexture" in bb,
            get: bb => bb.useAlphaFromAlbedoTexture,
            set: (bb, Lb) => {
              bb.useAlphaFromAlbedoTexture = Lb
            }
          },
          metadata: Lb
        }, SV, rV), (0, gb.i)(bb, null, SQ, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: bb => "forceAlphaTest" in bb,
            get: bb => bb.forceAlphaTest,
            set: (bb, Lb) => {
              bb.forceAlphaTest = Lb
            }
          },
          metadata: Lb
        }, fV, mV), (0, gb.i)(bb, null, rQ, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: bb => "alphaCutOff" in bb,
            get: bb => bb.alphaCutOff,
            set: (bb, Lb) => {
              bb.alphaCutOff = Lb
            }
          },
          metadata: Lb
        }, AV, FV), (0, gb.i)(bb, null, fQ, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "useSpecularOverAlpha" in bb,
            get: bb => bb.useSpecularOverAlpha,
            set: (bb, Lb) => {
              bb.useSpecularOverAlpha = Lb
            }
          },
          metadata: Lb
        }, wV, XV), (0, gb.i)(bb, null, mQ, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "useMicroSurfaceFromReflectivityMapAlpha" in bb,
            get: bb => bb.useMicroSurfaceFromReflectivityMapAlpha,
            set: (bb, Lb) => {
              bb.useMicroSurfaceFromReflectivityMapAlpha = Lb
            }
          },
          metadata: Lb
        }, GV, TV), (0, gb.i)(bb, null, AQ, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "useRoughnessFromMetallicTextureAlpha" in bb,
            get: bb => bb.useRoughnessFromMetallicTextureAlpha,
            set: (bb, Lb) => {
              bb.useRoughnessFromMetallicTextureAlpha = Lb
            }
          },
          metadata: Lb
        }, kV, iV), (0, gb.i)(bb, null, FQ, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: bb => "useRoughnessFromMetallicTextureGreen" in bb,
            get: bb => bb.useRoughnessFromMetallicTextureGreen,
            set: (bb, Lb) => {
              bb.useRoughnessFromMetallicTextureGreen = Lb
            }
          },
          metadata: Lb
        }, aV, lV), (0, gb.i)(bb, null, wQ, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: bb => "useMetallnessFromMetallicTextureBlue" in bb,
            get: bb => bb.useMetallnessFromMetallicTextureBlue,
            set: (bb, Lb) => {
              bb.useMetallnessFromMetallicTextureBlue = Lb
            }
          },
          metadata: Lb
        }, NV, sV), (0, gb.i)(bb, null, XQ, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAmbientOcclusionFromMetallicTextureRed" in bb,
            get: bb => bb.useAmbientOcclusionFromMetallicTextureRed,
            set: (bb, Lb) => {
              bb.useAmbientOcclusionFromMetallicTextureRed = Lb
            }
          },
          metadata: Lb
        }, xV, zV), (0, gb.i)(bb, null, GQ, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAmbientInGrayScale" in bb,
            get: bb => bb.useAmbientInGrayScale,
            set: (bb, Lb) => {
              bb.useAmbientInGrayScale = Lb
            }
          },
          metadata: Lb
        }, PV, gV), (0, gb.i)(bb, null, TQ, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAutoMicroSurfaceFromReflectivityMap" in bb,
            get: bb => bb.useAutoMicroSurfaceFromReflectivityMap,
            set: (bb, Lb) => {
              bb.useAutoMicroSurfaceFromReflectivityMap = Lb
            }
          },
          metadata: Lb
        }, JV, eV), (0, gb.i)(bb, null, kQ, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: bb => "usePhysicalLightFalloff" in bb,
            get: bb => bb.usePhysicalLightFalloff
          },
          metadata: Lb
        }, null, CQ), (0, gb.i)(bb, null, iQ, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: bb => "useGLTFLightFalloff" in bb,
            get: bb => bb.useGLTFLightFalloff
          },
          metadata: Lb
        }, null, CQ), (0, gb.i)(bb, null, aQ, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "useRadianceOverAlpha" in bb,
            get: bb => bb.useRadianceOverAlpha,
            set: (bb, Lb) => {
              bb.useRadianceOverAlpha = Lb
            }
          },
          metadata: Lb
        }, KV, pV), (0, gb.i)(bb, null, lQ, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: bb => "useObjectSpaceNormalMap" in bb,
            get: bb => bb.useObjectSpaceNormalMap,
            set: (bb, Lb) => {
              bb.useObjectSpaceNormalMap = Lb
            }
          },
          metadata: Lb
        }, MV, oV), (0, gb.i)(bb, null, NQ, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: bb => "useParallax" in bb,
            get: bb => bb.useParallax,
            set: (bb, Lb) => {
              bb.useParallax = Lb
            }
          },
          metadata: Lb
        }, jV, IV), (0, gb.i)(bb, null, sQ, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: bb => "useParallaxOcclusion" in bb,
            get: bb => bb.useParallaxOcclusion,
            set: (bb, Lb) => {
              bb.useParallaxOcclusion = Lb
            }
          },
          metadata: Lb
        }, EV, OV), (0, gb.i)(bb, null, xQ, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: bb => "parallaxScaleBias" in bb,
            get: bb => bb.parallaxScaleBias,
            set: (bb, Lb) => {
              bb.parallaxScaleBias = Lb
            }
          },
          metadata: Lb
        }, BV, hV), (0, gb.i)(bb, null, zQ, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: bb => "disableLighting" in bb,
            get: bb => bb.disableLighting,
            set: (bb, Lb) => {
              bb.disableLighting = Lb
            }
          },
          metadata: Lb
        }, tV, CV), (0, gb.i)(bb, null, PQ, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: bb => "forceIrradianceInFragment" in bb,
            get: bb => bb.forceIrradianceInFragment,
            set: (bb, Lb) => {
              bb.forceIrradianceInFragment = Lb
            }
          },
          metadata: Lb
        }, qV, uV), (0, gb.i)(bb, null, gQ, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: bb => "maxSimultaneousLights" in bb,
            get: bb => bb.maxSimultaneousLights,
            set: (bb, Lb) => {
              bb.maxSimultaneousLights = Lb
            }
          },
          metadata: Lb
        }, cV, yV), (0, gb.i)(bb, null, JQ, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: bb => "invertNormalMapX" in bb,
            get: bb => bb.invertNormalMapX,
            set: (bb, Lb) => {
              bb.invertNormalMapX = Lb
            }
          },
          metadata: Lb
        }, WV, DV), (0, gb.i)(bb, null, eQ, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: bb => "invertNormalMapY" in bb,
            get: bb => bb.invertNormalMapY,
            set: (bb, Lb) => {
              bb.invertNormalMapY = Lb
            }
          },
          metadata: Lb
        }, UV, ZV), (0, gb.i)(bb, null, KQ, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: bb => "twoSidedLighting" in bb,
            get: bb => bb.twoSidedLighting,
            set: (bb, Lb) => {
              bb.twoSidedLighting = Lb
            }
          },
          metadata: Lb
        }, nV, vV), (0, gb.i)(bb, null, pQ, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: bb => "useAlphaFresnel" in bb,
            get: bb => bb.useAlphaFresnel,
            set: (bb, Lb) => {
              bb.useAlphaFresnel = Lb
            }
          },
          metadata: Lb
        }, RV, dV), (0, gb.i)(bb, null, MQ, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: bb => "useLinearAlphaFresnel" in bb,
            get: bb => bb.useLinearAlphaFresnel,
            set: (bb, Lb) => {
              bb.useLinearAlphaFresnel = Lb
            }
          },
          metadata: Lb
        }, bH, LH), (0, gb.i)(bb, null, oQ, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: bb => "environmentBRDFTexture" in bb,
            get: bb => bb.environmentBRDFTexture,
            set: (bb, Lb) => {
              bb.environmentBRDFTexture = Lb
            }
          },
          metadata: Lb
        }, QH, YH), (0, gb.i)(bb, null, jQ, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: bb => "forceNormalForward" in bb,
            get: bb => bb.forceNormalForward,
            set: (bb, Lb) => {
              bb.forceNormalForward = Lb
            }
          },
          metadata: Lb
        }, VH, HH), (0, gb.i)(bb, null, IQ, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: bb => "enableSpecularAntiAliasing" in bb,
            get: bb => bb.enableSpecularAntiAliasing,
            set: (bb, Lb) => {
              bb.enableSpecularAntiAliasing = Lb
            }
          },
          metadata: Lb
        }, SH, rH), (0, gb.i)(bb, null, EQ, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: bb => "useHorizonOcclusion" in bb,
            get: bb => bb.useHorizonOcclusion,
            set: (bb, Lb) => {
              bb.useHorizonOcclusion = Lb
            }
          },
          metadata: Lb
        }, fH, mH), (0, gb.i)(bb, null, OQ, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: bb => "useRadianceOcclusion" in bb,
            get: bb => bb.useRadianceOcclusion,
            set: (bb, Lb) => {
              bb.useRadianceOcclusion = Lb
            }
          },
          metadata: Lb
        }, AH, FH), (0, gb.i)(bb, null, BQ, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: bb => "unlit" in bb,
            get: bb => bb.unlit,
            set: (bb, Lb) => {
              bb.unlit = Lb
            }
          },
          metadata: Lb
        }, wH, XH), (0, gb.i)(bb, null, hQ, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: bb => "applyDecalMapAfterDetailMap" in bb,
            get: bb => bb.applyDecalMapAfterDetailMap,
            set: (bb, Lb) => {
              bb.applyDecalMapAfterDetailMap = Lb
            }
          },
          metadata: Lb
        }, GH, TH), Lb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lb
        })
      })(), bb.PBRMATERIAL_OPAQUE = xL.PBRMATERIAL_OPAQUE, bb.PBRMATERIAL_ALPHATEST = xL.PBRMATERIAL_ALPHATEST, bb.PBRMATERIAL_ALPHABLEND = xL.PBRMATERIAL_ALPHABLEND, bb.PBRMATERIAL_ALPHATESTANDBLEND = xL.PBRMATERIAL_ALPHATESTANDBLEND, bb.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = xL.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, bb
    })();
    const OV = "KHR_materials_diffuse_transmission";

    function BV(bb, Lb) {
      const Qb = Lb.subSurface;
      let Yb = null;
      return Qb.translucencyIntensityTexture ? Yb = Qb.translucencyIntensityTexture : Qb.thicknessTexture && Qb.useMaskFromThicknessTexture && (Yb = Qb.thicknessTexture), Yb && !Qb.useGltfStyleTextures ? (eb.d.Warn(`${bb}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Lb.name}`, 1), null) : Yb
    }
    class hV {
      constructor(bb) {
        this.name = OV, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof EV && this._isExtensionEnabled(Qb)) {
          const Lb = BV(bb, Qb);
          return Lb && Yb.push(Lb), Qb.subSurface.translucencyColorTexture && Yb.push(Qb.subSurface.translucencyColorTexture), Yb
        }
        return Yb
      }
      _isExtensionEnabled(bb) {
        if (bb.unlit) return !1;
        const Lb = bb.subSurface;
        return !!Lb.isTranslucencyEnabled && (!bb.unlit && !Lb.useAlbedoToTintTranslucency && Lb.useGltfStyleTextures && 1 === Lb.volumeIndexOfRefraction && 0 === Lb.minimumThickness && 0 === Lb.maximumThickness)
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((Yb => {
          if (Qb instanceof EV && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0;
            const Yb = Qb.subSurface,
              Vb = BV(bb, Qb),
              Hb = 0 == Yb.translucencyIntensity ? void 0 : Yb.translucencyIntensity,
              Sb = this._exporter._materialExporter.getTextureInfo(Vb) ?? void 0,
              rb = !Yb.translucencyColor || Yb.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : Yb.translucencyColor.hrb(),
              fb = this._exporter._materialExporter.getTextureInfo(Yb.translucencyColorTexture) ?? void 0,
              mb = {
                diffuseTransmissionFactor: Hb,
                diffuseTransmissionTexture: Sb,
                diffuseTransmissionColorFactor: rb,
                diffuseTransmissionColorTexture: fb
              };
            (Sb || fb) && this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions = Lb.extensions || {}, Lb.extensions[OV] = mb
          }
          Yb(Lb)
        }))
      }
    }
    let tV = !1;

    function CV() {
      tV || (tV = !0, IY.RegisterExtension(OV, (bb => new hV(bb))))
    }
    CV();
    const qV = "KHR_materials_dispersion";
    class uV {
      constructor() {
        this.name = qV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(bb) {
        if (bb.unlit) return !1;
        const Lb = bb.subSurface;
        return !(!Lb.isRefractionEnabled && !Lb.isDispersionEnabled)
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          if (Qb instanceof EV && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0;
            const bb = {
              dispersion: Qb.subSurface.dispersion
            };
            Lb.extensions = Lb.extensions || {}, Lb.extensions[qV] = bb
          }
          bb(Lb)
        }))
      }
    }
    let cV = !1;

    function yV() {
      cV || (cV = !0, IY.RegisterExtension(qV, (() => new uV)))
    }
    yV();
    const WV = "KHR_materials_emissive_strength";
    class DV {
      constructor() {
        this.name = WV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(bb, Lb, Qb) {
        return await new Promise((bb => {
          if (!(Qb instanceof EV)) return bb(Lb);
          const Yb = Qb.emissiveColor.scale(Qb.emissiveIntensity),
            Vb = Math.max(...Yb.hrb());
          if (Vb > 1) {
            Lb.emissiveFactor = Yb.scale(1 / Vb).hrb(), this._wasUsed = !0;
            const bb = {
              emissiveStrength: Vb
            };
            Lb.extensions || (Lb.extensions = {}), Lb.extensions[WV] = bb
          } else Lb.emissiveFactor = Yb.hrb();
          return bb(Lb)
        }))
      }
    }
    let UV = !1;

    function ZV() {
      UV || (UV = !0, IY.RegisterExtension(WV, (() => new DV)))
    }
    ZV();
    const nV = "KHR_materials_ior";
    class vV {
      constructor() {
        this.name = nV, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(bb) {
        return !bb.unlit && (bb instanceof RL ? 1.5 != bb.specularIor : bb instanceof EV && (void 0 != bb.indexOfRefraction && 1.5 != bb.indexOfRefraction))
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          if (Qb instanceof EV && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0;
            const bb = {
              ior: Qb.indexOfRefraction
            };
            Lb.extensions = Lb.extensions || {}, Lb.extensions[nV] = bb
          } else if (Qb instanceof RL && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0;
            const bb = {
              ior: Qb.specularIor
            };
            Lb.extensions = Lb.extensions || {}, Lb.extensions[nV] = bb
          }
          bb(Lb)
        }))
      }
    }
    let RV = !1;

    function dV() {
      RV || (RV = !0, IY.RegisterExtension(nV, (() => new vV)))
    }
    dV();
    const bH = "KHR_materials_iridescence";
    class LH {
      constructor(bb) {
        this.name = bH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof xL) {
          if (Qb.iridescence.isEnabled) return Qb.iridescence.texture && Yb.push(Qb.iridescence.texture), Qb.iridescence.thicknessTexture && Qb.iridescence.thicknessTexture !== Qb.iridescence.texture && Yb.push(Qb.iridescence.thicknessTexture), Yb
        } else if (Qb instanceof RL && Qb.thinFilmWeight > 0) return Qb.thinFilmWeightTexture && Yb.push(Qb.thinFilmWeightTexture), Qb.thinFilmThicknessTexture && Qb.thinFilmThicknessTexture !== Qb.thinFilmWeightTexture && Yb.push(Qb.thinFilmThicknessTexture), Yb;
        return []
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          if (Qb instanceof xL) {
            if (!Qb.iridescence.isEnabled) return void bb(Lb);
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            const Yb = this._exporter._materialExporter.getTextureInfo(Qb.iridescence.texture),
              Vb = this._exporter._materialExporter.getTextureInfo(Qb.iridescence.thicknessTexture),
              Hb = {
                iridescenceFactor: Qb.iridescence.intensity,
                iridescenceIor: Qb.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: Qb.iridescence.minimumThickness,
                iridescenceThicknessMaximum: Qb.iridescence.maximumThickness,
                iridescenceTexture: Yb ?? void 0,
                iridescenceThicknessTexture: Vb ?? void 0
              };
            null === Hb.iridescenceTexture && null === Hb.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[bH] = Hb
          } else if (Qb instanceof RL) {
            if (Qb.thinFilmWeight <= 0) return void bb(Lb);
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            const Yb = this._exporter._materialExporter.getTextureInfo(Qb.thinFilmWeightTexture),
              Vb = this._exporter._materialExporter.getTextureInfo(Qb.thinFilmThicknessTexture),
              Hb = {
                iridescenceFactor: Qb.thinFilmWeight,
                iridescenceIor: Qb.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * Qb.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * Qb.thinFilmThickness,
                iridescenceTexture: Yb ?? void 0,
                iridescenceThicknessTexture: Vb ?? void 0
              };
            null === Hb.iridescenceTexture && null === Hb.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[bH] = Hb
          }
          bb(Lb)
        }))
      }
    }
    let QH = !1;

    function YH() {
      QH || (QH = !0, IY.RegisterExtension(bH, (bb => new LH(bb))))
    }
    YH();
    const VH = "KHR_materials_sheen";
    class HH {
      constructor(bb) {
        this.name = VH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        return Qb instanceof EV && Qb.sheen.isEnabled && Qb.sheen.texture ? [Qb.sheen.texture] : []
      }
      async postExportMaterialAsync(bb, Lb, Qb) {
        return await new Promise((bb => {
          if (Qb instanceof EV) {
            if (!Qb.sheen.isEnabled) return void bb(Lb);
            this._wasUsed = !0, null == Lb.extensions && (Lb.extensions = {});
            const Yb = {
              sheenColorFactor: Qb.sheen.color.hrb(),
              sheenRoughnessFactor: Qb.sheen.roughness ?? 0
            };
            null === Yb.sheenColorTexture && null === Yb.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Qb), Qb.sheen.texture && (Yb.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(Qb.sheen.texture) ?? void 0), Qb.sheen.textureRoughness && !Qb.sheen.useRoughnessFromMainTexture ? Yb.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Qb.sheen.textureRoughness) ?? void 0 : Qb.sheen.texture && Qb.sheen.useRoughnessFromMainTexture && (Yb.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Qb.sheen.texture) ?? void 0), Lb.extensions[VH] = Yb
          }
          bb(Lb)
        }))
      }
    }
    let SH = !1;

    function rH() {
      SH || (SH = !0, IY.RegisterExtension(VH, (bb => new HH(bb))))
    }
    rH();
    const fH = "KHR_materials_fuzz";

    function mH(bb, Lb) {
      const Qb = new pb.f(Lb.name, Lb.N_());
      return Qb._texture = bb, Qb.coordinatesIndex = Lb.coordinatesIndex, Lb instanceof pb.f && (Qb.uOffset = Lb.uOffset, Qb.vOffset = Lb.vOffset, Qb.uScale = Lb.uScale, Qb.vScale = Lb.vScale, Qb.wAng = Lb.wAng), Qb.wrapU = Lb.wrapU, Qb.wrapV = Lb.wrapV, Qb
    }
    class AH {
      constructor(bb) {
        this.name = fH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = bb
      }
      dispose() {
        for (const bb of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[bb].dispose()
        }
        this._mergedTexturesMap = {};
        for (const bb of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[bb].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        if (Qb instanceof RL) {
          const bb = [];
          if (Qb.fuzzWeight > 0) {
            Qb.fuzzWeightTexture && bb.push(Qb.fuzzWeightTexture);
            let Lb = !1;
            if (Qb.fuzzRoughnessTexture && (Qb._useFuzzRoughnessFromTextureAlpha ? bb.push(Qb.fuzzRoughnessTexture) : Lb = !0), Qb.fuzzColorTexture && !Lb && bb.push(Qb.fuzzColorTexture), Lb) {
              const Lb = function(bb) {
                const Lb = bb.fuzzColorTexture,
                  Qb = Lb && Lb.getInternalTexture() ? Lb.getInternalTexture().uniqueId : "NoFuzzColor",
                  Yb = bb.fuzzRoughnessTexture;
                return `FuzzColor_${Qb}_FuzzRoughness_${Yb&&Yb.getInternalTexture()?Yb.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(Qb);
              if (!this._cachedInternalTexturesMap[Lb]) {
                const bb = await async function(bb) {
                  const Lb = bb.N_(),
                    Qb = bb.fuzzColorTexture,
                    Yb = bb.fuzzRoughnessTexture;
                  return Qb || Yb ? (await SQ("FuzzTexture", mQ(Qb ? rQ(Qb, 0) : fQ(1), Qb ? rQ(Qb, 1) : fQ(1), Qb ? rQ(Qb, 2) : fQ(1), Yb ? rQ(Yb, bb._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : fQ(1)), Lb)).getInternalTexture() : null
                }(Qb);
                bb && (this._cachedInternalTexturesMap[Lb] = bb)
              }
              this._cachedInternalTexturesMap[Lb] && (Qb.fuzzColorTexture && (this._mergedTexturesMap[Qb.fuzzColorTexture.uniqueId] = mH(this._cachedInternalTexturesMap[Lb], Qb.fuzzColorTexture), bb.push(this._mergedTexturesMap[Qb.fuzzColorTexture.uniqueId])), Qb.fuzzRoughnessTexture && (this._mergedTexturesMap[Qb.fuzzRoughnessTexture.uniqueId] = mH(this._cachedInternalTexturesMap[Lb], Qb.fuzzRoughnessTexture), bb.push(this._mergedTexturesMap[Qb.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return bb
        }
        return []
      }
      async postExportMaterialAsync(bb, Lb, Qb) {
        return await new Promise((bb => {
          if (Qb instanceof RL) {
            if (0 == Qb.fuzzWeight) return void bb(Lb);
            this._wasUsed = !0, null == Lb.extensions && (Lb.extensions = {});
            const Yb = {
              fuzzFactor: Qb.fuzzWeight,
              fuzzColorFactor: Qb.fuzzColor.hrb(),
              fuzzRoughnessFactor: Qb.fuzzRoughness
            };
            let Vb, Hb;
            Qb.fuzzWeightTexture && (Yb.fuzzTexture = this._exporter._materialExporter.getTextureInfo(Qb.fuzzWeightTexture) ?? void 0), Qb.fuzzColorTexture && (Vb = this._mergedTexturesMap[Qb.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[Qb.fuzzColorTexture.uniqueId] : Qb.fuzzColorTexture, Yb.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(Vb) ?? void 0), Qb.fuzzRoughnessTexture && (Hb = this._mergedTexturesMap[Qb.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Qb.fuzzRoughnessTexture.uniqueId] : Qb.fuzzRoughnessTexture, Yb.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Hb) ?? void 0), null === Yb.fuzzColorTexture && null === Yb.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[fH] = Yb
          }
          bb(Lb)
        }))
      }
    }
    let FH = !1;

    function wH() {
      FH || (FH = !0, IY.RegisterExtension(fH, (bb => new AH(bb))))
    }
    wH();
    const XH = "KHR_materials_specular";
    class GH {
      constructor(bb) {
        this.name = XH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        return Qb instanceof EV && this._isExtensionEnabled(Qb) ? (Qb.metallicReflectanceTexture && Yb.push(Qb.metallicReflectanceTexture), Qb.reflectanceTexture && Yb.push(Qb.reflectanceTexture), Yb) : Yb
      }
      _isExtensionEnabled(bb) {
        return !bb.unlit && (void 0 != bb.metallicF0Factor && 1 != bb.metallicF0Factor || void 0 != bb.metallicReflectanceColor && !bb.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(bb))
      }
      _hasTexturesExtension(bb) {
        return null != bb.metallicReflectanceTexture || null != bb.reflectanceTexture
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          var Yb;
          if (Qb instanceof EV && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
            const bb = this._exporter._materialExporter.getTextureInfo(Qb.metallicReflectanceTexture) ?? void 0,
              Yb = this._exporter._materialExporter.getTextureInfo(Qb.reflectanceTexture) ?? void 0,
              Vb = {
                specularFactor: 1 == Qb.metallicF0Factor ? void 0 : Qb.metallicF0Factor,
                specularTexture: bb,
                specularColorFactor: Qb.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : Qb.metallicReflectanceColor.hrb(),
                specularColorTexture: Yb
              };
            this._hasTexturesExtension(Qb) && this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[XH] = Vb
          } else if (Qb instanceof RL) {
            Lb.extensions = Lb.extensions || {};
            const Vb = this._exporter._materialExporter.getTextureInfo(Qb.specularWeightTexture) ?? void 0,
              Hb = this._exporter._materialExporter.getTextureInfo(Qb.specularColorTexture) ?? void 0,
              Sb = 1 == Qb.specularWeight ? void 0 : Qb.specularWeight,
              rb = Qb.specularColor.equalsFloats(1, 1, 1) ? void 0 : Qb.specularColor.hrb();
            if (!Hb && !Vb && void 0 === Sb && void 0 === rb) return bb(Lb);
            this._wasUsed = !0;
            const fb = {
                specularEdgeColorEnabled: !0
              },
              mb = {
                specularFactor: Sb,
                specularTexture: Vb,
                specularColorFactor: rb,
                specularColorTexture: Hb,
                extensions: {}
              };
            mb.extensions.EXT_materials_specular_edge_color = fb, (Yb = this._exporter._glTF).extensionsUsed || (Yb.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (Vb || Hb) && this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[XH] = mb
          }
          bb(Lb)
        }))
      }
    }
    let TH = !1;

    function kH() {
      TH || (TH = !0, IY.RegisterExtension(XH, (bb => new GH(bb))))
    }
    kH();
    const iH = "KHR_materials_transmission";
    class aH {
      constructor(bb) {
        this.name = iH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof EV) {
          if (this._isExtensionEnabled(Qb)) return Qb.subSurface.refractionIntensityTexture && Qb.subSurface.useGltfStyleTextures && Yb.push(Qb.subSurface.refractionIntensityTexture), Yb
        } else Qb instanceof RL && (Qb.transmissionWeight > 0 && Qb.transmissionWeightTexture && (Yb.push(Qb.transmissionWeightTexture), Qb.transmissionColorTexture && Yb.push(Qb.transmissionColorTexture)), Qb.subsurfaceWeight > 0 && Qb.subsurfaceWeightTexture && Yb.push(Qb.subsurfaceWeightTexture));
        return Yb
      }
      _isExtensionEnabled(bb) {
        if (bb instanceof RL && !bb.unlit) return bb.transmissionWeight > 0 || bb.subsurfaceWeight > 0;
        if (bb instanceof EV && !bb.unlit) {
          const Lb = bb.subSurface;
          return Lb.isRefractionEnabled && void 0 != Lb.refractionIntensity && 0 != Lb.refractionIntensity || null != Lb.refractionIntensityTexture && Lb.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(bb, Lb, Qb) {
        if (!this._isExtensionEnabled(Qb)) return Lb;
        if (Qb instanceof EV) {
          this._wasUsed = !0;
          const Yb = Qb.subSurface,
            Vb = {
              transmissionFactor: 0 === Yb.refractionIntensity ? void 0 : Yb.refractionIntensity
            };
          if (Yb.refractionIntensityTexture)
            if (Yb.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(Qb);
              const bb = this._exporter._materialExporter.getTextureInfo(Yb.refractionIntensityTexture);
              bb && (Vb.transmissionTexture = bb)
            } else eb.d.Warn(`${bb}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Lb.extensions || (Lb.extensions = {}), Lb.extensions[iH] = Vb
        } else if (Qb instanceof RL) {
          this._wasUsed = !0;
          const bb = {
            transmissionFactor: (1 - Qb.transmissionWeight) * Qb.subsurfaceWeight + Qb.transmissionWeight
          };
          if (Qb.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Qb);
            const Lb = this._exporter._materialExporter.getTextureInfo(Qb.transmissionWeightTexture);
            Lb && (bb.transmissionTexture = Lb)
          } else if (Qb.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Qb);
            const Lb = this._exporter._materialExporter.getTextureInfo(Qb.subsurfaceWeightTexture);
            Lb && (bb.transmissionTexture = Lb)
          }
          if (0 == Qb.transmissionDepth && (!Qb.transmissionColor.equals(Wb.c.White()) || Qb.transmissionColorTexture) && Lb.pbrMetallicRoughness && (Lb.pbrMetallicRoughness.baseColorFactor || (Lb.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Lb.pbrMetallicRoughness.baseColorFactor[0] *= Qb.transmissionColor.r, Lb.pbrMetallicRoughness.baseColorFactor[1] *= Qb.transmissionColor.g, Lb.pbrMetallicRoughness.baseColorFactor[2] *= Qb.transmissionColor.b, Qb.transmissionColorTexture && !Lb.pbrMetallicRoughness.baseColorTexture)) {
            const bb = this._exporter._materialExporter.getTextureInfo(Qb.transmissionColorTexture);
            bb && (Lb.pbrMetallicRoughness.baseColorTexture = bb, this._exporter._materialNeedsUVsSet.add(Qb))
          }
          Lb.extensions || (Lb.extensions = {}), Lb.extensions[iH] = bb
        }
        return Lb
      }
    }
    let lH = !1;

    function NH() {
      lH || (lH = !0, IY.RegisterExtension(iH, (bb => new aH(bb))))
    }
    NH();
    var sH = Qb(44458);
    const xH = "KHR_materials_unlit";
    class zH {
      constructor() {
        this.name = xH, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          let Yb = !1;
          Qb instanceof EV ? Yb = Qb.unlit : Qb instanceof sH.e && (Yb = Qb.disableLighting), Yb && (this._wasUsed = !0, null == Lb.extensions && (Lb.extensions = {}), Lb.extensions[xH] = {}), bb(Lb)
        }))
      }
    }
    let PH = !1;

    function gH() {
      PH || (PH = !0, IY.RegisterExtension(xH, (() => new zH)))
    }
    gH();
    const JH = "KHR_materials_volume";
    class eH {
      constructor(bb) {
        this.name = JH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof EV) {
          if (this._isExtensionEnabled(Qb)) return Qb.subSurface.thicknessTexture && Yb.push(Qb.subSurface.thicknessTexture), Yb
        } else Qb instanceof RL && (Qb.transmissionWeight > 0 || Qb.subsurfaceWeight > 0) && Qb.geometryThicknessTexture && Yb.push(Qb.geometryThicknessTexture);
        return Yb
      }
      _isExtensionEnabled(bb) {
        if (bb.unlit) return !1;
        const Lb = bb.subSurface;
        return !(!Lb.isRefractionEnabled && !Lb.isTranslucencyEnabled) && (void 0 != Lb.maximumThickness && 0 != Lb.maximumThickness || void 0 != Lb.tintColorAtDistance && Lb.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Lb.tintColor && Lb.tintColor != Wb.c.White() || this._hasTexturesExtension(bb))
      }
      _hasTexturesExtension(bb) {
        return null != bb.subSurface.thicknessTexture
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          if (Qb instanceof EV && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0;
            const bb = Qb.subSurface,
              Yb = {
                thicknessFactor: 0 == bb.maximumThickness ? void 0 : bb.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(bb.thicknessTexture) ?? void 0,
                attenuationDistance: bb.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : bb.tintColorAtDistance,
                attenuationColor: bb.tintColor.equalsFloats(1, 1, 1) ? void 0 : bb.tintColor.hrb()
              };
            this._hasTexturesExtension(Qb) && this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions = Lb.extensions || {}, Lb.extensions[JH] = Yb
          } else if (Qb instanceof RL) {
            const bb = Qb.transmissionWeight > 0 && !Qb.geometryThinWalled,
              Yb = Qb.subsurfaceWeight > 0 && !Qb.geometryThinWalled;
            if (bb || Yb) {
              this._wasUsed = !0;
              const Vb = Qb.geometryThickness,
                Hb = this._exporter._materialExporter.getTextureInfo(Qb.geometryThicknessTexture) ?? void 0;
              let Sb;
              Hb && this._exporter._materialNeedsUVsSet.add(Qb);
              const rb = Wb.c.White().hrb();
              if (bb && Qb.transmissionDepth > 0) {
                const bb = 1 / Qb.transmissionDepth;
                let Lb = new hb.l(-Math.log(Qb.transmissionColor.r) * bb, -Math.log(Qb.transmissionColor.g) * bb, -Math.log(Qb.transmissionColor.b) * bb);
                const Yb = new hb.l(Qb.transmissionScatter.r * bb, Qb.transmissionScatter.g * bb, Qb.transmissionScatter.b * bb),
                  Vb = Lb.subtract(Yb),
                  Hb = Math.min(Vb.x, Vb.y, Vb.z);
                Hb < 0 && (Vb.x = Vb.x - Hb, Vb.y = Vb.y - Hb, Vb.z = Vb.z - Hb), Lb = Vb.add(Yb);
                Sb = 1 / Math.max(Lb.x, Lb.y, Lb.z), rb[0] = Math.exp(-Lb.x * Sb), rb[1] = Math.exp(-Lb.y * Sb), rb[2] = Math.exp(-Lb.z * Sb)
              } else Sb = Number.MAX_VALUE, rb[0] = 1, rb[1] = 1, rb[2] = 1;
              let fb = 1;
              const mb = Wb.c.White().hrb();
              if (Yb) {
                const bb = Qb.subsurfaceRadius,
                  Lb = Qb.subsurfaceRadiusScale,
                  Yb = new hb.l(Lb.r, Lb.g, Lb.b).multiplyByFloats(bb, bb, bb),
                  Vb = new hb.l(1 / Math.max(Yb.x, 1e-6), 1 / Math.max(Yb.y, 1e-6), 1 / Math.max(Yb.z, 1e-6));
                fb = 1 / Math.max(Vb.x, Vb.y, Vb.z), mb[0] = Math.exp(-Vb.x * fb), mb[1] = Math.exp(-Vb.y * fb), mb[2] = Math.exp(-Vb.z * fb)
              }
              const Ab = (1 - Qb.transmissionWeight) * Qb.subsurfaceWeight,
                Fb = Ab + Qb.transmissionWeight,
                wb = 1 / Math.max(Fb, 1e-6),
                Xb = Qb.transmissionWeight * wb,
                Gb = Ab * wb,
                Tb = rb.map(((bb, Lb) => bb * Xb + mb[Lb] * Gb)),
                kb = {
                  thicknessFactor: Vb,
                  thicknessTexture: Hb,
                  attenuationDistance: Sb * Xb + fb * Gb,
                  attenuationColor: Tb
                };
              Lb.extensions = Lb.extensions || {}, Lb.extensions[JH] = kb
            }
          }
          bb(Lb)
        }))
      }
    }
    let KH = !1;

    function pH() {
      KH || (KH = !0, IY.RegisterExtension(JH, (bb => new eH(bb))))
    }
    pH();
    const MH = "KHR_materials_volume_scatter";
    class oH {
      constructor(bb) {
        this.name = MH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        return Qb instanceof RL && (Qb.transmissionWeight > 0 && Qb.transmissionScatterTexture && Yb.push(Qb.transmissionScatterTexture), Qb.subsurfaceWeight > 0 && Qb.subsurfaceColorTexture && Yb.push(Qb.subsurfaceColorTexture)), Yb
      }
      _isExtensionEnabled(bb) {
        if (bb.unlit) return !1;
        const Lb = bb.transmissionWeight > 0 && !bb.geometryThinWalled && bb.transmissionDepth > 0 && !bb.transmissionScatter.equals(Wb.c.Black()),
          Qb = bb.subsurfaceWeight > 0 && !bb.geometryThinWalled;
        return !(!Lb && !Qb)
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          if (Qb instanceof RL && this._isExtensionEnabled(Qb)) {
            this._wasUsed = !0;
            let bb = hb.l.Zero(),
              Yb = 0;
            if (Qb.transmissionWeight > 0) {
              bb = function(bb) {
                const Lb = new hb.l(Math.sqrt(1 - bb.x), Math.sqrt(1 - bb.y), Math.sqrt(1 - bb.z)),
                  Qb = new hb.l(1, 1, 1),
                  Yb = Qb.subtract(Lb),
                  Vb = Qb.subtract(new hb.l(.139, .139, .139).multiplyInPlace(Lb)),
                  Hb = Qb.add(new hb.l(1.17, 1.17, 1.17).multiplyInPlace(Lb));
                return Yb.multiplyInPlace(Vb).divideInPlace(Hb)
              }(new hb.l(Qb.transmissionScatter.r, Qb.transmissionScatter.g, Qb.transmissionScatter.b)), Yb = Qb.transmissionScatterAnisotropy
            }
            const Vb = hb.l.Zero();
            let Hb = 0;
            Qb.subsurfaceWeight > 0 && (Vb.set(Qb.subsurfaceColor.r, Qb.subsurfaceColor.g, Qb.subsurfaceColor.b), Hb = Qb.subsurfaceScatterAnisotropy);
            const Sb = (1 - Qb.transmissionWeight) * Qb.subsurfaceWeight,
              rb = Sb + Qb.transmissionWeight,
              fb = 1 / Math.max(rb, 1e-6),
              mb = Qb.transmissionWeight * fb,
              Ab = Sb * fb,
              Fb = {
                multiscatterColorFactor: bb.multiplyByFloats(mb, mb, mb).addInPlace(Vb.multiplyByFloats(Ab, Ab, Ab)).hrb(),
                scatterAnisotropy: Yb * mb + Hb * Ab
              };
            if (Qb.subsurfaceWeight > 0 && Qb.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(Qb);
              const bb = this._exporter._materialExporter.getTextureInfo(Qb.subsurfaceColorTexture);
              bb && (Fb.multiscatterColorTexture = bb)
            } else if (Qb.transmissionWeight > 0 && Qb.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(Qb);
              const bb = this._exporter._materialExporter.getTextureInfo(Qb.transmissionScatterTexture);
              bb && (Fb.multiscatterColorTexture = bb)
            }
            Lb.extensions = Lb.extensions || {}, Lb.extensions[MH] = Fb
          }
          bb(Lb)
        }))
      }
    }
    let jH = !1;

    function IH() {
      jH || (jH = !0, IY.RegisterExtension(MH, (bb => new oH(bb)), 101))
    }
    IH();
    const EH = "KHR_materials_diffuse_roughness";
    class OH {
      constructor(bb) {
        this.name = EH, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(bb, Lb, Qb) {
        const Yb = [];
        if (Qb instanceof xL) {
          if (Qb._baseDiffuseRoughness) return Qb._baseDiffuseRoughnessTexture && Yb.push(Qb._baseDiffuseRoughnessTexture), Yb
        } else if (Qb instanceof RL && Qb.baseDiffuseRoughness) return Qb.baseDiffuseRoughnessTexture && Yb.push(Qb.baseDiffuseRoughnessTexture), Yb;
        return []
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          let Yb = null,
            Vb = null;
          if (Qb instanceof xL ? (Yb = Qb._baseDiffuseRoughness, Vb = Qb._baseDiffuseRoughnessTexture) : Qb instanceof RL && (Yb = Qb.baseDiffuseRoughness, Vb = Qb.baseDiffuseRoughnessTexture), !Yb) return void bb(Lb);
          this._wasUsed = !0, Lb.extensions = Lb.extensions || {};
          const Hb = {
            diffuseRoughnessFactor: Yb,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(Vb) ?? void 0
          };
          null !== Hb.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(Qb), Lb.extensions[EH] = Hb, bb(Lb)
        }))
      }
    }
    let BH = !1;

    function hH() {
      BH || (BH = !0, IY.RegisterExtension(EH, (bb => new OH(bb))))
    }
    hH();
    const tH = "KHR_materials_openpbr";
    class CH {
      constructor() {
        this.name = tH, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(bb, Lb, Qb) {
        return new Promise((bb => {
          Qb instanceof RL && (this._wasUsed = !0, Lb.extensions = Lb.extensions || {}, Lb.extensions[tH] = {}), bb(Lb)
        }))
      }
    }
    let qH = !1;

    function uH() {
      qH || (qH = !0, IY.RegisterExtension(tH, (() => new CH)))
    }
    uH();
    const cH = "KHR_texture_transform";
    class yH {
      constructor() {
        this.name = cH, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(bb, Lb, Qb) {
        if (Qb.N_() || PL.g.Warn(`${bb}: "scene" is not defined for Babylon texture ${Qb.name}!`), (0 !== Qb.uAng || 0 !== Qb.vAng) && (PL.g.Warn(`${bb}: Texture ${Qb.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== Qb.uRotationCenter || 0 !== Qb.vRotationCenter)) return;
        const Yb = {};
        let Vb = !1;
        if (0 === Qb.uOffset && 0 === Qb.vOffset || (Yb.offset = [Qb.uOffset, Qb.vOffset], Vb = !0), 1 === Qb.uScale && 1 === Qb.vScale || (Yb.scale = [Qb.uScale, Qb.vScale], Vb = !0), 0 !== Qb.wAng) {
          if (0 !== Qb.uRotationCenter || 0 !== Qb.vRotationCenter) {
            if (Qb.homogeneousRotationInUVTransform && Qb.uScale !== Qb.vScale) return void PL.g.Warn(`${bb}: Texture ${Qb.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${cH}.`);
            PL.g.Warn(`${bb}: Texture ${Qb.name} with non-origin rotation center will be exported using an adjusted offset with ${cH}.`), Yb.offset = function(bb) {
              const {
                uOffset: Lb,
                vOffset: Qb,
                uRotationCenter: Yb,
                vRotationCenter: Vb,
                uScale: Hb,
                vScale: Sb,
                wAng: rb
              } = bb, fb = Math.cos(rb), mb = Math.sin(rb), Ab = Yb * Hb, Fb = Vb * Sb;
              return [Lb + (Ab * (1 - fb) + Fb * mb), Qb + (Fb * (1 - fb) - Ab * mb)]
            }(Qb)
          }
          Yb.rotation = -Qb.wAng, Vb = !0
        }
        0 !== Qb.coordinatesIndex && (Yb.texCoord = Qb.coordinatesIndex, Vb = !0), Vb && (this._wasUsed = !0, Lb.extensions || (Lb.extensions = {}), Lb.extensions[cH] = Yb)
      }
    }
    let WH = !1;

    function DH() {
      WH || (WH = !0, IY.RegisterExtension(cH, (() => new yH)))
    }
    DH();
    var UH = Qb(44226);
    const ZH = "KHR_texture_basisu";
    class nH {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(bb) {
        this.name = ZH, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      postExportTexture(bb, Lb) {
        const Qb = this._exporter._textures[Lb.index],
          Yb = Qb.source;
        if (void 0 === Yb) return;
        const Vb = this._exporter._images[Yb];
        "image/ktx2" === (Vb.mimeType || (0, UH.f)(Vb.uri)) && (Qb.source = void 0, Qb.extensions || (Qb.extensions = {}), Qb.extensions[ZH] = {
          source: Yb
        }, this._wasUsed = !0)
      }
    }
    let vH = !1;

    function RH() {
      vH || (vH = !0, IY.RegisterExtension(ZH, (bb => new nH(bb))))
    }
    RH();
    const dH = "EXT_texture_webp";
    class bS {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(bb) {
        this.name = dH, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      postExportTexture(bb, Lb) {
        const Qb = this._exporter._textures[Lb.index],
          Yb = Qb.source;
        if (void 0 === Yb) return;
        const Vb = this._exporter._images[Yb];
        "image/webp" === (Vb.mimeType || (0, UH.f)(Vb.uri)) && (Qb.source = void 0, Qb.extensions || (Qb.extensions = {}), Qb.extensions[dH] = {
          source: Yb
        }, this._wasUsed = !0)
      }
    }
    let LS = !1;

    function QS() {
      LS || (LS = !0, IY.RegisterExtension(dH, (bb => new bS(bb))))
    }
    QS();
    const YS = "EXT_texture_avif";
    class VS {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(bb) {
        this.name = YS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = bb
      }
      dispose() {}
      postExportTexture(bb, Lb) {
        const Qb = this._exporter._textures[Lb.index],
          Yb = Qb.source;
        if (void 0 === Yb) return;
        const Vb = this._exporter._images[Yb];
        "image/avif" === (Vb.mimeType || (0, UH.f)(Vb.uri)) && (Qb.source = void 0, Qb.extensions || (Qb.extensions = {}), Qb.extensions[YS] = {
          source: Yb
        }, this._wasUsed = !0)
      }
    }
    let HS = !1;

    function SS() {
      HS || (HS = !0, IY.RegisterExtension(YS, (bb => new VS(bb))))
    }
    SS();
    class rS {
      static CreateSTL(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const mb = function(bb, Lb, Qb) {
            const Vb = [3 * bb[Qb], 3 * bb[Qb + 1], 3 * bb[Qb + 2]],
              Hb = [new Yb.jG(Lb[Vb[0]], Lb[Vb[0] + 2], Lb[Vb[0] + 1]), new Yb.jG(Lb[Vb[1]], Lb[Vb[1] + 2], Lb[Vb[1] + 1]), new Yb.jG(Lb[Vb[2]], Lb[Vb[2] + 2], Lb[Vb[2] + 1])],
              Sb = Hb[0].subtract(Hb[1]),
              rb = Hb[2].subtract(Hb[1]);
            return {
              v: Hb,
              n: Yb.jG.Cross(rb, Sb).normalize()
            }
          },
          Fb = function(bb, Lb, Qb, Yb) {
            return Lb = wb(bb, Lb, Qb.x, Yb), Lb = wb(bb, Lb, Qb.y, Yb), wb(bb, Lb, Qb.z, Yb)
          },
          wb = function(bb, Lb, Qb, Yb) {
            return bb.setFloat32(Lb, Qb, Yb), Lb + 4
          },
          Gb = function(bb) {
            if (rb) {
              let Lb = bb;
              bb instanceof Xb.d && (Lb = bb.rFb);
              const Qb = Lb.getVerticesData(Ab.h.PositionKind, !0, !0);
              if (!Qb) return [];
              const Vb = Yb.jG.Zero();
              let Hb;
              for (Hb = 0; Hb < Qb.length; Hb += 3) Yb.jG.TransformCoordinatesFromFloatsToRef(Qb[Hb], Qb[Hb + 1], Qb[Hb + 2], bb.computeWorldMatrix(!0), Vb).toArray(Qb, Hb);
              return Qb
            }
            return bb.getVerticesData(Ab.h.PositionKind) || []
          };
        rb && (Sb = !0);
        let Tb = "",
          kb = 0,
          ib = 0;
        if (Vb) {
          for (let Qb = 0; Qb < bb.length; Qb++) {
            const Lb = bb[Qb].trb();
            kb += Lb ? Lb.length / 3 : 0
          }
          const Lb = new ArrayBuffer(84 + 50 * kb);
          Tb = new DataView(Lb), ib += 80, Tb.setUint32(ib, kb, Hb), ib += 4
        } else fb || (Tb = "solid stlmesh\r\n");
        for (let Yb = 0; Yb < bb.length; Yb++) {
          const Lb = bb[Yb];
          !Vb && fb && (Tb += "solid " + Lb.name + "\r\n"), !Sb && Lb instanceof mY.d && Lb.bakeCurrentTransformIntoVertices();
          const Qb = Gb(Lb),
            rb = Lb.trb() || [];
          for (let bb = 0; bb < rb.length; bb += 3) {
            const Lb = mb(rb, Qb, bb);
            Vb ? (ib = Fb(Tb, ib, Lb.n, Hb), ib = Fb(Tb, ib, Lb.v[0], Hb), ib = Fb(Tb, ib, Lb.v[1], Hb), ib = Fb(Tb, ib, Lb.v[2], Hb), ib += 2) : (Tb += "\tfacet normal " + Lb.n.x + " " + Lb.n.y + " " + Lb.n.z + "\r\n", Tb += "\t\touter loop\r\n", Tb += "\t\t\tvertex " + Lb.v[0].x + " " + Lb.v[0].y + " " + Lb.v[0].z + "\r\n", Tb += "\t\t\tvertex " + Lb.v[1].x + " " + Lb.v[1].y + " " + Lb.v[1].z + "\r\n", Tb += "\t\t\tvertex " + Lb.v[2].x + " " + Lb.v[2].y + " " + Lb.v[2].z + "\r\n", Tb += "\t\tendloop\r\n", Tb += "\tendfacet\r\n")
          }!Vb && fb && (Tb += "endsolid " + name + "\r\n")
        }
        if (Vb || fb || (Tb += "endsolid stlmesh"), Lb) {
          const bb = document.createElement("a"),
            Lb = new Blob([Tb], {
              type: "application/octet-stream"
            });
          bb.href = window.URL.createObjectURL(Lb), bb.download = Qb + ".stl", bb.click()
        }
        return Tb
      }
    }

    function fS(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Vb = [];
      for (let Hb = 0; Hb < bb.length / Qb; Hb++) {
        const Sb = bb[Hb * Qb] * (Yb ? -1 : 1),
          rb = bb[Hb * Qb + 1],
          fb = bb[Hb * Qb + 2];
        Vb.push(`(${Sb.toPrecision(Lb.precision)}, ${rb.toPrecision(Lb.precision)}, ${fb.toPrecision(Lb.precision)})`)
      }
      return Vb.join(", ")
    }

    function mS(bb, Lb) {
      const Qb = [];
      for (let Yb = 0; Yb < bb.length / 2; Yb++) {
        const Vb = bb[2 * Yb],
          Hb = bb[2 * Yb + 1];
        Qb.push(`(${Vb.toPrecision(Lb.precision)}, ${(1-Hb).toPrecision(Lb.precision)})`)
      }
      return Qb.join(", ")
    }

    function AS(bb, Lb, Qb, Yb) {
      const Vb = bb.getVerticesData(Ab.h.PositionKind),
        Hb = bb.getVerticesData(Ab.h.NormalKind);
      if (Vb && Hb) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${Qb}"\n\t\tint[] faceVertexCounts = [${function(bb){const Lb=bb.trb()?.length?bb.getTotalIndices():bb.getTotalVertices();return Array(Lb/3).fill(3).join(", ")}(bb)}]\n\t\tint[] faceVertexIndices = [${function(bb){const Lb=bb.trb(),Qb=Lb?.length??bb.getTotalVertices(),Yb=[];if(null!==Lb)for(let Vb=0;Vb<Qb;Vb++)Yb.push(Lb[Vb]);else for(let Vb=0;Vb<Qb;Vb++)Yb.push(Vb);return Yb.join(", ")}(bb)}]\n\t\tnormal3f[] normals = [${fS(Hb,Lb,void 0,Yb)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${fS(Vb,Lb,void 0,Yb)}]\n        ${function(bb,Lb){let Qb="";for(let Vb=0;Vb<4;Vb++){const Yb=Vb>0?Vb:"",Hb=bb.getVerticesData(Ab.h.UVKind+(Yb?Yb+1:""));Hb&&(Qb+=`\n\t\ttexCoord2f[] primvars:st${Yb} = [${mS(Hb,Lb)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const Yb=bb.getVerticesData(Ab.h.ColorKind);return Yb&&(Qb+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        fS(Yb, Lb, Yb.length / bb.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),Qb}(bb,Lb)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function FS(bb, Lb, Qb, Yb) {
      return `\n        def "Geometry"\n        {\n        ${AS(bb,Lb,Qb,Yb)}\n        }\n        `
    }

    function wS(bb) {
      let Lb = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Lb += bb, fflate.strToU8(Lb)
    }

    function XS(bb) {
      const Lb = bb.m;
      return `( ${GS(Lb,0)}, ${GS(Lb,4)}, ${GS(Lb,8)}, ${GS(Lb,12)} )`
    }

    function GS(bb, Lb) {
      return `(${bb[Lb+0]}, ${bb[Lb+1]}, ${bb[Lb+2]}, ${bb[Lb+3]})`
    }

    function TS(bb, Lb) {
      const Qb = "Object_" + bb.uniqueId,
        Yb = XS(Lb);
      return `def Xform "${Qb}" (\n\tprepend references = @./geometries/Geometry_${bb.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Yb}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${bb.material.uniqueId}>\n}\n\n`
    }

    function kS(bb) {
      switch (bb) {
        case zb.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case zb.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case zb.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function iS(bb) {
      return `(${bb.x}, ${bb.y})`
    }

    function aS(bb) {
      return `(${bb.r}, ${bb.g}, ${bb.b})`
    }

    function lS(bb) {
      return "image/jpeg" === bb || "image/png" === bb
    }

    function NS(bb, Lb, Qb, Vb, Hb, Sb) {
      const rb = bb.getInternalTexture().uniqueId + "_" + bb.invertY,
        mb = bb.mimeType || (0, fb.c)(bb.getInternalTexture()?.url ?? ""),
        Ab = lS(mb) ? mb : "image/png",
        Fb = "image/jpeg" === Ab ? "jpg" : "png";
      Hb[rb] = {
        texture: bb,
        mimeType: Ab,
        ext: Fb
      };
      const wb = bb.coordinatesIndex > 0 ? "st" + bb.coordinatesIndex : "st",
        Xb = new Yb.Vector2(bb.uScale, bb.vScale),
        Gb = new Yb.Vector2(bb.uOffset, bb.vOffset),
        Tb = bb.wAng,
        kb = Math.sin(Tb),
        ib = Math.cos(Tb);
      return Gb.y = 1 - Gb.y - Xb.y, Gb.x += kb * Xb.x, Gb.y += (1 - ib) * Xb.y, `\n    def Shader "PrimvarReader_${Qb}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${wb}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${Qb}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Lb.uniqueId}/PrimvarReader_${Qb}.outputs:result>\n        float inputs:rotation = ${(Tb*(180/Math.PI)).toFixed(Sb.precision)}\n        float2 inputs:scale = ${iS(Xb)}\n        float2 inputs:translation = ${iS(Gb)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${bb.uniqueId}_${Qb}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${rb}.${Fb}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Lb.uniqueId}/Transform2d_${Qb}.outputs:result>\n        ${Vb?"float4 inputs:scale = "+function(bb){return`(${bb.r}, ${bb.g}, ${bb.b}, 1.0)`}(Vb):""}\n        token inputs:sourceColorSpace = "${bb.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${kS(bb.wrapU)}"\n        token inputs:wrapT = "${kS(bb.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Lb.needAlphaBlending()||Lb.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function sS(bb, Lb, Qb) {
      const Yb = "\t\t\t",
        Vb = [],
        Hb = [],
        {
          diffuseMap: Sb,
          diffuse: rb,
          alphaCutOff: fb,
          emissiveMap: mb,
          emissive: Ab,
          normalMap: Fb,
          roughnessMap: wb,
          roughnessChannel: Xb,
          roughness: Gb,
          metalnessMap: Tb,
          metalnessChannel: ib,
          metalness: ab,
          aoMap: lb,
          aoMapChannel: Nb,
          aoMapIntensity: sb,
          alphaMap: xb,
          ior: zb,
          clearCoatEnabled: Pb,
          clearCoat: gb,
          clearCoatMap: Jb,
          clearCoatRoughness: eb,
          clearCoatRoughnessMap: Kb
        } = function(bb) {
          const Lb = {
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
          return bb instanceof HY.StandardMaterial ? {
            ...Lb,
            diffuseMap: bb.diffuseTexture,
            diffuse: bb.diffuseColor,
            alphaCutOff: bb.alphaCutOff,
            emissiveMap: bb.emissiveTexture,
            emissive: bb.emissiveColor,
            roughness: 1,
            alphaMap: bb.opacityTexture
          } : bb instanceof xL ? {
            ...Lb,
            diffuseMap: bb._albedoTexture,
            diffuse: bb._albedoColor,
            alphaCutOff: bb._alphaCutOff,
            emissiveMap: bb._emissiveTexture,
            emissive: bb._emissiveColor,
            normalMap: bb._bumpTexture,
            roughnessMap: bb._metallicTexture,
            roughnessChannel: bb._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: bb._roughness ?? 1,
            metalnessMap: bb._metallicTexture,
            metalnessChannel: bb._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: bb._metallic ?? 0,
            aoMap: bb._ambientTexture,
            aoMapChannel: bb._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: bb._ambientTextureStrength,
            alphaMap: bb._opacityTexture,
            ior: bb.subSurface.indexOfRefraction,
            clearCoatEnabled: bb.clearCoat.isEnabled,
            clearCoat: bb.clearCoat.intensity,
            clearCoatMap: bb.clearCoat.texture,
            clearCoatRoughness: bb.clearCoat.roughness,
            clearCoatRoughnessMap: bb.clearCoat.useRoughnessFromMainTexture ? bb.clearCoat.texture : bb.clearCoat.textureRoughness
          } : Lb
        }(bb);
      return null !== Sb ? (Vb.push(`${Yb}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Sb.uniqueId}_diffuse.outputs:rgb>`), bb.needAlphaBlending() ? Vb.push(`${Yb}float inputs:opacity.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Sb.uniqueId}_diffuse.outputs:a>`) : bb.needAlphaTesting() && (Vb.push(`${Yb}float inputs:opacity.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Sb.uniqueId}_diffuse.outputs:a>`), Vb.push(`${Yb}float inputs:opacityThreshold = ${fb}`)), Hb.push(NS(Sb, bb, "diffuse", rb, Lb, Qb))) : Vb.push(`${Yb}color3f inputs:diffuseColor = ${aS(rb||kb.Color3.White())}`), null !== mb ? (Vb.push(`${Yb}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${mb.uniqueId}_emissive.outputs:rgb>`), Hb.push(NS(mb, bb, "emissive", Ab, Lb, Qb))) : Ab && Ab.toLuminance() > 0 && Vb.push(`${Yb}color3f inputs:emissiveColor = ${aS(Ab)}`), null !== Fb && (Vb.push(`${Yb}normal3f inputs:normal.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Fb.uniqueId}_normal.outputs:rgb>`), Hb.push(NS(Fb, bb, "normal", null, Lb, Qb))), null !== lb && (Vb.push(`${Yb}float inputs:occlusion.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${lb.uniqueId}_occlusion.outputs:${Nb}>`), Hb.push(NS(lb, bb, "occlusion", new kb.Color3(sb, sb, sb), Lb, Qb))), null !== wb ? (Vb.push(`${Yb}float inputs:roughness.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${wb.uniqueId}_roughness.outputs:${Xb}>`), Hb.push(NS(wb, bb, "roughness", new kb.Color3(Gb, Gb, Gb), Lb, Qb))) : Vb.push(`${Yb}float inputs:roughness = ${Gb}`), null !== Tb ? (Vb.push(`${Yb}float inputs:metallic.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Tb.uniqueId}_metallic.outputs:${ib}>`), Hb.push(NS(Tb, bb, "metallic", new kb.Color3(ab, ab, ab), Lb, Qb))) : Vb.push(`${Yb}float inputs:metallic = ${ab}`), null !== xb ? (Vb.push(`${Yb}float inputs:opacity.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${xb.uniqueId}_opacity.outputs:r>`), Vb.push(`${Yb}float inputs:opacityThreshold = 0.0001`), Hb.push(NS(xb, bb, "opacity", null, Lb, Qb))) : Vb.push(`${Yb}float inputs:opacity = ${bb.alpha}`), Pb && (null !== Jb ? (Vb.push(`${Yb}float inputs:clearcoat.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Jb.uniqueId}_clearcoat.outputs:r>`), Hb.push(NS(Jb, bb, "clearcoat", new kb.Color3(gb, gb, gb), Lb, Qb))) : Vb.push(`${Yb}float inputs:clearcoat = ${gb}`), null !== Kb ? (Vb.push(`${Yb}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${bb.uniqueId}/Texture_${Kb.uniqueId}_clearcoatRoughness.outputs:g>`), Hb.push(NS(Kb, bb, "clearcoatRoughness", new kb.Color3(eb, eb, eb), Lb, Qb))) : Vb.push(`${Yb}float inputs:clearcoatRoughness = ${eb}`)), Vb.push(`${Yb}float inputs:ior = ${zb}`), `\n\tdef Material "Material_${bb.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${Vb.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${bb.uniqueId}/PreviewSurface.outputs:surface>\n\n${Hb.join("\n")}\n\n\t}\n`
    }

    function xS(bb) {
      bb.computeWorldMatrix(!0);
      const Lb = bb.getWorldMatrix().clone(),
        Qb = bb.N_().useRightHandedSystem;
      let Yb = bb.material?._getEffectiveOrientation(bb) ?? bb.sideOrientation,
        Sb = !Qb,
        rb = bb.parent;
      for (; rb;) {
        if (EQ(rb, Qb) && null === rb.parent) {
          Qb || (Lb.multiplyToRef(rb.getWorldMatrix().invert(), Lb), Yb = Yb === Hb.c.ClockWiseSideOrientation ? Hb.c.CounterClockWiseSideOrientation : Hb.c.ClockWiseSideOrientation), Sb = !1;
          break
        }
        rb = rb.parent
      }
      return Lb.determinant() < 0 && Vb.Tools.Warn(`Mesh ${bb.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Lb,
        windingOrder: Yb === Hb.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Sb
      }
    }
    async function zS(bb, Lb, Qb) {
      const Hb = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Lb
      };
      "undefined" === typeof fflate && await Vb.Tools.LoadScriptAsync(Hb.fflateUrl);
      const Sb = {};
      Sb[Hb.modelFileName] = null;
      let rb = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      rb += function(bb) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===bb.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${bb.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${bb.planeAnchoringAlignment}"`:""}\n            `
      }(Hb);
      const fb = {};
      for (const Yb of bb.meshes) {
        if (0 === Yb.getTotalVertices()) continue;
        const bb = Yb,
          Lb = bb.geometry,
          mb = bb.material;
        if (!mb || !Lb || Qb && !Qb(bb)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(mb.getClassName())) {
          const Qb = "geometries/Geometry_" + Lb.uniqueId + ".usda",
            {
              matrix: Yb,
              windingOrder: Vb,
              convertToRightHanded: Ab
            } = xS(bb);
          if (!(Qb in Sb)) {
            const bb = FS(Lb, Hb, Vb, Ab);
            Sb[Qb] = wS(bb)
          }
          mb.uniqueId in fb || (fb[mb.uniqueId] = mb), rb += TS(bb, Yb)
        } else Vb.Tools.Warn("USDZExportAsync does not support this material type: " + mb.getClassName())
      }
      bb.activeCamera && Hb.exportCamera && (rb += function(bb, Lb) {
        const Qb = "Camera_" + bb.uniqueId,
          Vb = XS(Yb.Matrix.RotationY(Math.PI).multiply(bb.getWorldMatrix()));
        if (bb.mode === zb.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${Qb}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Vb}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${bb.minZ.toPrecision(Lb.precision)}, ${bb.maxZ.toPrecision(Lb.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(bb.orthoLeft||1)+Math.abs(bb.orthoRight||1))).toPrecision(Lb.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(bb.orthoTop||1)+Math.abs(bb.orthoBottom||1))).toPrecision(Lb.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const Yb = bb.MG().getAspectRatio(bb),
            Hb = Lb.cameraSensorWidth || 35;
          return `def Camera "${Qb}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Vb}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${bb.minZ.toPrecision(Lb.precision)}, ${bb.maxZ.toPrecision(Lb.precision)})\n\t\t\tfloat focalLength = ${(Hb/(2*Math.tan(.5*bb.fov))).toPrecision(Lb.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Hb*Yb).toPrecision(Lb.precision)}\n\t\t\tfloat verticalAperture = ${(Hb/Yb).toPrecision(Lb.precision)}            \n\t\t}\n\t\n\t`
        }
      }(bb.activeCamera, Hb)), rb += "\n            }\n        }";
      const mb = {};
      rb += function(bb, Lb, Qb) {
        const Yb = [];
        for (const Vb in bb) {
          const Hb = bb[Vb];
          Yb.push(sS(Hb, Lb, Qb))
        }
        return `\n    def "Materials"\n{\n${Yb.join("")}\n}\n\n`
      }(fb, mb, Hb), rb += "\n    }", Sb[Hb.modelFileName] = fflate.strToU8(rb);
      for (const Yb in mb) {
        const {
          texture: bb,
          ext: Lb,
          mimeType: Qb
        } = mb[Yb], Vb = await iQ(bb);
        if (Vb && lS(Vb.mimeType) && Vb.mimeType === Qb) Sb[`textures/Texture_${Yb}.${Lb}`] = new Uint8Array(Vb.data);
        else {
          const Vb = bb.getSize(),
            Hb = await (0, Nb.f)(bb),
            rb = await Pb.DumpTools.DumpDataAsync(Vb.width, Vb.height, Hb, Qb, void 0, !1, !0);
          Sb[`textures/Texture_${Yb}.${Lb}`] = new Uint8Array(rb).slice()
        }
      }
      let Ab = 0;
      for (const Yb in Sb) {
        const bb = Sb[Yb];
        if (!bb) continue;
        Ab += 34 + Yb.length;
        const Lb = 63 & Ab;
        if (4 !== Lb) {
          const Qb = new Uint8Array(64 - Lb);
          Sb[Yb] = [bb, {
            extra: {
              12345: Qb
            }
          }]
        }
        Ab = bb.length
      }
      return fflate.zipSync(Sb, {
        level: 0
      })
    }
    var PS = Qb(45207);
    class gS {
      static Export(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (!bb || 0 === bb.bones.length) throw new Error("Invalid or empty skeleton provided");
        let Yb = Lb;
        Lb && 0 !== Lb.length || (Yb = bb.animations.map((bb => bb.name)));
        let Vb = null;
        for (const mb of Yb) {
          const Lb = bb.getAnimationRange(mb);
          Lb && (Vb = Vb ? new PS.d("animation-range", Math.min(Vb.from, Lb.from), Math.max(Vb.to, Lb.to)) : Lb)
        }
        if (!Vb && (bb.animations.length > 0 && (Vb = bb.getAnimationRange(bb.animations[0].name)), !Vb)) throw new Error("No animation range found in skeleton");
        const Hb = Qb || 1 / (bb.animations[0]?.framePerSecond || 30),
          Sb = this._BuildBoneHierarchy(bb, Yb);
        let rb = 0;
        for (const mb of Sb) mb.positionKeys.length > 0 && (rb = Math.max(rb, mb.positionKeys.length)), mb.rotationKeys.length > 0 && (rb = Math.max(rb, mb.rotationKeys.length));
        0 === rb && (rb = Math.floor((Vb.to - Vb.from) / Hb) + 1);
        let fb = "";
        return fb += "HIERARCHY\n", fb += this._ExportHierarchy(Sb, 0), fb += "MOTION\n", fb += `Frames: ${rb}\n`, fb += `Frame Time: ${Hb.toFixed(6)}\n`, fb += this._ExportMotionData(Sb, rb, 0, Yb), fb
      }
      static _BuildBoneHierarchy(bb, Lb) {
        const Qb = new Map,
          Yb = [];
        for (const Vb of bb.bones) {
          const bb = {
            bone: Vb,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          Qb.set(Vb, bb)
        }
        for (const Vb of bb.bones) {
          const bb = Qb.get(Vb);
          if (Vb.animations.length > 0)
            for (const Qb of Vb.animations) Lb.includes(Qb.name) && ("position" === Qb.targetProperty ? (bb.hasPositionChannels = !0, bb.positionKeys.push(...Qb.getKeys())) : "rotationQuaternion" === Qb.targetProperty && (bb.hasRotationChannels = !0, bb.rotationKeys.push(...Qb.getKeys())));
          if (Vb.getParent()) {
            const Lb = Qb.get(Vb.getParent());
            Lb && Lb.children.push(bb)
          } else Yb.push(bb)
        }
        return Yb
      }
      static _ExportHierarchy(bb, Lb) {
        let Qb = "";
        const Yb = "    ".repeat(Lb);
        for (const Vb of bb) {
          const bb = Vb.bone;
          if (this._IsEndSite(Vb)) {
            Qb += `${Yb}End Site\n`, Qb += `${Yb}{\n`;
            const Lb = this._GetBoneOffset(bb);
            Qb += `${Yb}    OFFSET ${Lb.x.toFixed(6)} ${Lb.y.toFixed(6)} ${Lb.z.toFixed(6)}\n`, Qb += `${Yb}}\n`
          } else {
            Qb += `${0===Lb?"ROOT":`${Yb}JOINT`} ${bb.name}\n`, Qb += `${Yb}{\n`;
            const Hb = this._GetBoneOffset(bb);
            Qb += `${Yb}    OFFSET ${Hb.x.toFixed(6)} ${Hb.y.toFixed(6)} ${Hb.z.toFixed(6)}\n`;
            const Sb = [];
            Vb.hasPositionChannels && Sb.push("Xposition", "Yposition", "Zposition"), Vb.hasRotationChannels && Sb.push("Zrotation", "Xrotation", "Yrotation"), Sb.length > 0 && (Qb += `${Yb}    CHANNELS ${Sb.length} ${Sb.join(" ")}\n`), Vb.children.length > 0 && (Qb += this._ExportHierarchy(Vb.children, Lb + 1)), Qb += `${Yb}}\n`
          }
        }
        return Qb
      }
      static _IsEndSite(bb) {
        return 0 === bb.children.length
      }
      static _GetBoneOffset(bb) {
        try {
          if (!bb.getParent()) return bb.getRestMatrix().getTranslation();
          return bb.getLocalMatrix().getTranslation()
        } catch (Lb) {
          return Yb.jG.Zero()
        }
      }
      static _ExportMotionData(bb, Lb, Qb, Yb) {
        let Vb = "";
        for (let Hb = 0; Hb < Lb; Hb++) {
          const Lb = [];
          this._CollectFrameValues(bb, Hb + Qb, Lb, Yb), Vb += Lb.map((bb => bb.toFixed(6))).join(" ") + "\n"
        }
        return Vb
      }
      static _CollectFrameValues(bb, Lb, Qb, Yb) {
        for (const Vb of bb)
          if (!this._IsEndSite(Vb)) {
            if (Vb.hasPositionChannels) {
              const bb = this._GetPositionAtFrameIndex(Vb.positionKeys, Lb);
              Qb.push(bb.x, bb.y, bb.z)
            }
            if (Vb.hasRotationChannels) {
              const bb = this._GetRotationAtFrameIndex(Vb.rotationKeys, Lb),
                Yb = this._QuaternionToEuler(bb);
              Qb.push(Yb.z, Yb.x, Yb.y)
            }
            Vb.children.length > 0 && this._CollectFrameValues(Vb.children, Lb, Qb, Yb)
          }
      }
      static _GetPositionAtFrameIndex(bb, Lb) {
        if (0 === bb.length) return Yb.jG.Zero();
        return bb[Math.max(0, Math.min(Lb, bb.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(bb, Lb) {
        if (0 === bb.length) return Yb.Quaternion.Identity();
        return bb[Math.max(0, Math.min(Lb, bb.length - 1))].value.clone()
      }
      static _QuaternionToEuler(bb) {
        const Lb = new Yb.Matrix;
        bb.toRotationMatrix(Lb);
        const Qb = Lb.m;
        let Hb, Sb, rb;
        const fb = Math.sqrt(Qb[0] * Qb[0] + Qb[1] * Qb[1]);
        return fb > jQ.b ? (Hb = Math.atan2(Qb[6], Qb[10]), Sb = Math.atan2(-Qb[2], fb), rb = Math.atan2(Qb[1], Qb[0])) : (Hb = Math.atan2(-Qb[9], Qb[5]), Sb = Math.atan2(-Qb[2], fb), rb = 0), new Yb.jG(Vb.Tools.ToDegrees(Hb), Vb.Tools.ToDegrees(Sb), Vb.Tools.ToDegrees(rb))
      }
    }

    function JS(bb) {
      return "string" === typeof bb?.name
    }
    const eS = Symbol("__xml:meta$__"),
      KS = Symbol("__xml:name$__");

    function pS(bb, Lb) {
      Object.prototype.hasOwnProperty.call(bb.metadata, eS) || (bb.metadata[eS] = []), bb.metadata[eS].push(Lb)
    }

    function MS(bb) {
      return (Lb, Qb) => {
        Lb[KS] = bb
      }
    }

    function oS() {
      return (bb, Lb) => pS(Lb, {
        kind: "none",
        prop: String(Lb.name),
        ignore: !0
      })
    }

    function jS(bb) {
      return (Lb, Qb) => pS(Qb, {
        kind: "attr",
        prop: String(Qb.name),
        ...bb
      })
    }

    function IS(bb) {
      return (Lb, Qb) => pS(Qb, {
        kind: "elem",
        prop: String(Qb.name),
        ...bb
      })
    }

    function ES(bb) {
      const Lb = "function" === typeof bb ? bb : bb?.constructor,
        Qb = Lb?.[Symbol.metadata];
      if (!Qb) return [];
      const Yb = [];
      let Vb = Qb;
      for (; Vb;) Object.prototype.hasOwnProperty.call(Vb, eS) && Yb.push(...Vb[eS]), Vb = Object.getPrototypeOf(Vb);
      return Yb
    }

    function OS(bb) {
      const Lb = bb?.constructor?.[KS];
      return Lb || void 0
    }

    function BS(bb) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(bb)
    }

    function hS(bb) {
      if (JS(bb)) return bb;
      const Lb = (bb ?? "").trim();
      if (!Lb) return {
        name: ""
      };
      const Qb = Lb.indexOf(":");
      if (-1 === Qb) return {
        name: Lb
      };
      if (-1 !== Lb.indexOf(":", Qb + 1)) return {
        name: Lb
      };
      const Yb = Lb.slice(0, Qb),
        Vb = Lb.slice(Qb + 1);
      return BS(Yb) && BS(Vb) ? {
        ns: Yb,
        name: Vb
      } : {
        name: Lb
      }
    }

    function tS(bb, Lb) {
      return Lb ? `${Lb}:${bb}` : bb
    }
    const CS = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      qS = Object.freeze({
        number: CS
      });

    function uS(bb) {
      const Lb = bb?.eps ?? CS.eps;
      return {
        eps: Lb,
        maxDecimalsCap: bb?.maxDecimalsCap ?? CS.maxDecimalsCap,
        trimTrailingZeros: bb?.trimTrailingZeros ?? CS.trimTrailingZeros,
        fixedDecimals: bb?.fixedDecimals,
        allowScientific: bb?.allowScientific ?? CS.allowScientific,
        snapNearZero: bb?.snapNearZero ?? CS.snapNearZero,
        zeroThreshold: bb?.zeroThreshold ?? Lb,
        perAttributeEps: bb?.perAttributeEps
      }
    }

    function cS(bb) {
      return {
        number: uS(bb?.number)
      }
    }
    class yS {
      constructor(bb) {
        if (this.o = bb, this._o = bb.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(bb) {
        if (!Number.isFinite(bb)) throw new Error(`Cannot format non-finite number: ${bb}`);
        const Lb = this._o,
          Qb = this._clampInt(Lb.maxDecimalsCap ?? 15, 0, 20),
          Yb = Lb.trimTrailingZeros ?? !0,
          Vb = Lb.snapNearZero ?? !0,
          Hb = Lb.zeroThreshold ?? Lb.eps,
          Sb = 1 / Lb.eps;
        let rb, fb = Math.round(bb * Sb) / Sb;
        if (Object.is(fb, -0) && (fb = 0), Vb && Math.abs(fb) <= Hb && (fb = 0), rb = void 0 !== Lb.fixedDecimals ? this._clampInt(Lb.fixedDecimals, 0, Qb) : this._clampInt(Math.ceil(-Math.log10(Lb.eps)), 0, Qb), Lb.allowScientific, 0 === rb) return String(Math.trunc(fb));
        let mb = fb.toFixed(rb);
        if (Yb && void 0 === Lb.fixedDecimals && (mb = mb.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(mb)) throw new Error(`Scientific notation not allowed in XML output: ${mb}`);
        return mb
      }
      _clampInt(bb, Lb, Qb) {
        return Number.isFinite(bb) ? (bb = Math.trunc(bb), Math.max(Lb, Math.min(Qb, bb))) : Lb
      }
    }

    function WS(bb) {
      return bb instanceof Date
    }

    function DS(bb) {
      return "string" === typeof bb
    }

    function US(bb) {
      return "string" === typeof bb || "number" === typeof bb || "boolean" === typeof bb || "bigint" === typeof bb || WS(bb)
    }

    function ZS(bb) {
      return "number" === typeof bb || "boolean" === typeof bb || "bigint" === typeof bb || WS(bb)
    }
    class nS {
      constructor(bb, Lb) {
        this._ns = new Map, this._prefixCount = 0, this._builder = bb, this._format = cS(Lb), this._nFmt = new yS(this._format)
      }
      withNamespace() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        for (const Yb of Lb) this._assignNamespace(Yb);
        return this
      }
      serialize(bb, Lb) {
        if (!(Lb = Lb ?? OS(bb))) throw new Error("can not find name for given object");
        const Qb = hS(Lb);
        Qb.ns && this._assignNamespace(Qb.ns, "xmlns"), this._gatherNamespaces(bb, new WeakSet);
        const Yb = this._builder.ele(null, Qb.name);
        for (const [Vb, Hb] of Array.from(this._ns.entries())) Yb.att("xmlns", Hb, Vb);
        this._writeObjectContent(Yb, bb, (new WeakSet).add(bb)), this._builder.end()
      }
      _writeObject(bb, Lb, Qb) {
        if (Qb.has(Lb)) return;
        if (Qb.add(Lb), Array.isArray(Lb)) {
          for (const Yb of Lb) ZS(Yb) || (DS(Yb) ? this._builder.text(Yb) : this._writeObject(bb, Yb, Qb));
          return
        }
        const Yb = OS(Lb);
        if (!Yb) return;
        const Vb = hS(Yb),
          Hb = this._getPrefix(Vb),
          Sb = tS(Vb.name, Hb);
        bb.ele(null, Sb), this._writeObjectContent(bb, Lb, Qb), this._builder.end()
      }
      _getPrefix(bb) {
        if (bb.ns) {
          const Lb = this._ns.get(bb.ns.toLowerCase());
          if ("xmlns" !== Lb) return Lb
        }
      }
      _writeObjectContent(bb, Lb, Qb) {
        const Yb = ES(Lb) ?? [],
          Vb = new Map;
        for (const Sb of Yb) {
          const bb = Vb.get(Sb.prop) ?? [];
          bb.push(Sb), Vb.set(Sb.prop, bb)
        }
        const Hb = Object.keys(Lb).sort(((bb, Lb) => {
          const Qb = (Vb.get(bb) ?? []).some((bb => "attr" === bb.kind));
          return Qb === (Vb.get(Lb) ?? []).some((bb => "attr" === bb.kind)) ? 0 : Qb ? -1 : 1
        }));
        for (const Sb of Hb) {
          const Yb = Lb[Sb];
          if (null === Yb || void 0 === Yb) continue;
          const Hb = Vb.get(Sb);
          if (Hb) {
            if (Hb.some((bb => !0 === bb.ignore || "none" === bb.kind))) continue;
            for (const Lb of Hb) {
              const Qb = Lb.name ?? Lb.prop.toLowerCase();
              if (Qb) switch (Lb.kind) {
                case "attr": {
                  let Vb = null;
                  if ("number" === typeof Yb && this._nFmt && (Vb = this._nFmt.toString(Yb)), Lb.formatter) {
                    Vb = new Lb.formatter(this._format).toString(Yb)
                  }
                  if (Vb = Vb ?? Yb.toString(), Vb) {
                    const Lb = hS(Qb),
                      Yb = this._getPrefix(Lb),
                      Hb = tS(Lb.name, Yb);
                    bb.att(null, Hb, Vb)
                  }
                  break
                }
              }
            }
          } else ZS(Yb) || (DS(Yb) ? this._builder.text(Yb) : this._writeObject(bb, Yb, Qb))
        }
      }
      _gatherNamespaces(bb, Lb) {
        if (Lb.has(bb)) return;
        if (Lb.add(bb), Array.isArray(bb)) {
          for (const Qb of bb) US(Qb) || this._gatherNamespaces(Qb, Lb);
          return
        }
        const Qb = OS(bb);
        Qb && this._assignNamespace(Qb);
        const Yb = ES(bb) ?? [],
          Vb = new Map;
        for (const Sb of Yb) {
          const bb = Vb.get(Sb.prop) ?? [];
          bb.push(Sb), Vb.set(Sb.prop, bb)
        }
        const Hb = [];
        for (const Sb of Object.keys(bb)) {
          const Lb = bb[Sb];
          if (null === Lb || void 0 === Lb) continue;
          const Qb = Vb.get(Sb);
          if (Qb) {
            if (Qb.some((bb => !0 === bb.ignore || "none" === bb.kind))) continue;
            for (const bb of Qb) bb.name && this._assignNamespace(bb.name)
          }
          Hb.push(Lb)
        }
        for (const Sb of Hb) US(Sb) || this._gatherNamespaces(Sb, Lb)
      }
      _assignNamespace(bb, Lb) {
        const Qb = hS(bb);
        if (Qb?.ns) {
          const bb = Qb.ns.toLowerCase();
          this._ns.get(bb) || this._ns.set(bb, Lb ?? this._buildNsPrefix(bb))
        } else if ("xmlns" === Lb) {
          const bb = Qb.name.toLowerCase();
          this._ns.get(bb) || this._ns.set(bb, Lb ?? this._buildNsPrefix(bb))
        }
      }
      _buildNsPrefix(bb) {
        let Lb, Qb = !1;
        do {
          Lb = "ns" + this._prefixCount++;
          for (const bb of Array.from(this._ns.values()))
            if (bb === Lb) {
              Qb = !0;
              break
            }
        } while (Qb);
        return Lb
      }
    }
    class vS {}
    var RS;
    vS.OpenTag = "<", vS.CloseTag = ">", vS.Slash = "/", vS.Question = "?", vS.Quote = '"', vS.Equal = "=", vS.Space = " ", vS.Semicolon = ":", vS.Dec = "<?xml", vS.Xml = "xml", vS.Xmlns = "xmlns", vS.Xsi = "xsi", vS.VersionKeyword = "version", vS.EncodingKeyword = "encoding", vS.StandaloneKeyword = "standalone",
      function(bb) {
        bb[bb.Declaration = 0] = "Declaration", bb[bb.Tag = 1] = "Tag", bb[bb.Attribute = 2] = "Attribute", bb[bb.Text = 3] = "Text"
      }(RS || (RS = {}));
    class dS {
      constructor(bb) {
        this._ctxStack = [], this._d = 0, this._w = bb
      }
      dec(bb, Lb, Qb) {
        return this._w.write(vS.Dec), this._writeAttStr(vS.VersionKeyword, bb), Lb && this._writeAttStr(vS.EncodingKeyword, Lb), void 0 !== Qb && this._writeAttStr(vS.StandaloneKeyword, Qb ? "yes" : "no"), this._w.write(vS.Question, vS.CloseTag), this
      }
      att(bb, Lb, Qb) {
        const Yb = this._peekContext();
        if (!Yb) throw new Error("att() without open element");
        if (Yb.closed) throw new Error(`att() after start tag closed for <${Yb.name}>`);
        if (this._isXmlnsDecl(bb, Lb)) {
          if (Lb === vS.Xmlns) Yb.defaultNs = Qb, this._registerNamespace(Yb, "", Qb), this._writeAttStr(vS.Xmlns, Qb);
          else if (bb) this._registerNamespace(Yb, Lb, Qb), this._writeAttStr(`${bb}:${Lb}`, Qb);
          else {
            const bb = Lb.slice(6);
            this._registerNamespace(Yb, bb, Qb), this._writeAttStr(Lb, Qb)
          }
          return Yb.lastToken = RS.Attribute, this
        }
        let Vb = Lb;
        if (bb) {
          Vb = `${this._ensurePrefixDeclared(Yb,bb)}:${Lb}`
        }
        return Yb.lastToken = RS.Attribute, this._writeAttStr(Vb, Qb), this
      }
      ele(bb, Lb) {
        const Qb = this._peekContext();
        Qb && this._closeOpenTagIfNeeded(Qb);
        let Yb = Lb;
        if (bb) {
          Yb = `${this._lookupPrefix(bb)??bb}:${Lb}`
        }
        return this._pushContext(Yb, ++this._d), this._w.write(vS.OpenTag, Yb), this
      }
      text(bb) {
        const Lb = this._peekContext();
        if (!Lb) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Lb), Lb.lastToken = RS.Text, this._w.write(this._escText(bb)), this
      }
      end() {
        const bb = this._popContext();
        return bb && (this._d--, bb.closed ? this._w.write(vS.OpenTag, vS.Slash, bb.name, vS.CloseTag) : this._w.write(vS.Slash, vS.CloseTag)), this
      }
      _pushContext(bb, Lb) {
        const Qb = new dS.Context(bb, Lb);
        return this._ctxStack.push(Qb), Qb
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
      _writeAttStr(bb, Lb) {
        this._w.write(vS.Space, bb, vS.Equal, vS.Quote, this._escAttr(Lb), vS.Quote)
      }
      _lookupPrefix(bb) {
        let Lb = this._ctxStack.length - 1;
        if (Lb >= 0)
          do {
            const Qb = this._ctxStack[Lb--],
              Yb = Qb.ns2prefix?.get(bb);
            if (Yb) return Yb
          } while (Lb >= 0)
      }
      _escText(bb) {
        return bb.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(bb) {
        return this._escText(bb).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(bb, Lb) {
        if (bb) return bb === vS.Xmlns;
        const Qb = Lb.length,
          Yb = vS.Xmlns.length;
        return Qb >= Yb && (Lb.startsWith(vS.Xmlns) && (Lb.length == Yb || Lb[Yb] == vS.Semicolon))
      }
      _registerNamespace(bb, Lb, Qb) {
        if (Lb === vS.Xml || Lb === vS.Xmlns) throw new Error(`reserved prefix '${Lb}'`);
        const Yb = bb.prefix2ns.get(Lb);
        if (Yb && Yb !== Qb) throw new Error(`prefix '${Lb}' already bound to a different namespace`);
        bb.ns2prefix.get(Qb) || bb.ns2prefix.set(Qb, Lb), bb.prefix2ns.set(Lb, Qb)
      }
      _allocPrefix(bb) {
        let Lb = 1;
        for (;;) {
          const Qb = "ns" + Lb++;
          if (!bb.prefix2ns.has(Qb)) return Qb
        }
      }
      _ensurePrefixDeclared(bb, Lb) {
        const Qb = this._lookupPrefix(Lb);
        if (Qb) return Qb;
        if (bb.closed) throw new Error(`can not declare namespace after start tag closed for <${bb.name}>`);
        const Yb = this._allocPrefix(bb);
        return this._writeAttStr(`${vS.Xmlns}:${Yb}`, Lb), this._registerNamespace(bb, Yb, Lb), Yb
      }
      _closeOpenTagIfNeeded(bb) {
        bb.closed || (this._w.write(vS.CloseTag), bb.closed = !0)
      }
    }
    dS.Context = class {
      constructor(bb, Lb) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = bb, this.depth = Lb
      }
    };
    class br {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        if (0 === Lb.length) return this;
        const Yb = Lb.join("");
        return this._chunks.push(Yb), this.count += Yb.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Lr {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = bb, this._opts = Lb, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        if (0 === Lb.length) return this;
        const Yb = Lb.join("");
        if (0 === Yb.length) return this;
        this._pending += Yb, this._pendingChars += Yb.length;
        const Vb = this._opts.flushChars ?? 65536;
        return this._pendingChars >= Vb && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const bb = this._encoder.encode(this._pending);
        return this._sink.push(bb), this.count += bb.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const Qr = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Yr = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var Vr, Hr;
    ! function(bb) {
      bb.micron = "micron", bb.millimeter = "millimeter", bb.centimeter = "centimeter", bb.inch = "inch", bb.foot = "foot", bb.meter = "meter"
    }(Vr || (Vr = {})),
    function(bb) {
      bb.model = "model", bb.solidsupport = "solidsupport", bb.support = "support", bb.surface = "surface", bb.other = "other"
    }(Hr || (Hr = {}));
    const Sr = "http://schemas.openxmlformats.org/package/2006/content-types",
      rr = "http://schemas.openxmlformats.org/package/2006/relationships";
    var fr;
    ! function(bb) {
      bb.Relationships = "application/vnd.openxmlformats-package.relationships+xml", bb.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", bb.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", bb.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", bb.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", bb.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", bb.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", bb.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", bb.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", bb.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", bb.Png = "image/png", bb.Jpeg = "image/jpeg", bb.Tiff = "image/tiff", bb.Xml = "application/xml"
    }(fr || (fr = {}));
    const mr = "_rels/",
      Ar = "3D/",
      Fr = "3dmodel.model",
      wr = ".rels",
      Xr = "[Content_Types].xml";
    class Gr {
      static IsKnown(bb) {
        return Gr.Known.has(bb)
      }
      static IsThreeDimModel(bb) {
        return bb === Gr.ThreeDimModel
      }
    }
    Gr.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", Gr.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", Gr.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", Gr.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", Gr.Known = new Set([Gr.ThreeDimModel, Gr.Thumbnail, Gr.PrintTicket, Gr.MustPreserve]);
    let Tr = (() => {
        let bb, Lb, Qb = [MS({
            ns: Sr,
            name: "Types"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.items = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfContentTypes"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      kr = (() => {
        let bb, Lb, Qb, Yb, Vb = [MS({
            ns: Sr,
            name: "Default"
          })],
          Hb = [],
          Sb = [],
          rb = [],
          fb = [],
          mb = [];
        Lb = class {
          constructor(bb, Lb) {
            this.ext = (0, gb.l)(this, Sb, void 0), this.ct = ((0, gb.l)(this, rb), (0, gb.l)(this, fb, void 0)), (0, gb.l)(this, mb), this.ext = bb, this.ct = Lb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfContentType"), (() => {
          const Ab = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: {
              ns: Sr,
              name: "Extension"
            }
          })], Yb = [jS({
            name: {
              ns: Sr,
              name: "ContentType"
            }
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: bb => "ext" in bb,
              get: bb => bb.ext,
              set: (bb, Lb) => {
                bb.ext = Lb
              }
            },
            metadata: Ab
          }, Sb, rb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: bb => "ct" in bb,
              get: bb => bb.ct,
              set: (bb, Lb) => {
                bb.ct = Lb
              }
            },
            metadata: Ab
          }, fb, mb), (0, gb.i)(null, bb = {
            value: Lb
          }, Vb, {
            kind: "class",
            name: Lb.name,
            metadata: Ab
          }, null, Hb), Lb = bb.value, Ab && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ab
          }), (0, gb.l)(Lb, Hb)
        })(), Lb
      })(),
      ir = (() => {
        let bb, Lb, Qb = [MS({
            ns: rr,
            name: "Relationships"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.items = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfRelationships"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      ar = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb = [MS({
            ns: rr,
            name: "Relationship"
          })],
          Sb = [],
          rb = [],
          fb = [],
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        Lb = class {
          constructor(bb, Lb, Qb) {
            this.id = (0, gb.l)(this, rb, void 0), this.type = ((0, gb.l)(this, fb), (0, gb.l)(this, mb, void 0)), this.target = ((0, gb.l)(this, Ab), (0, gb.l)(this, Fb, void 0)), (0, gb.l)(this, wb), this.id = bb, this.type = Lb, this.target = Qb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfRelationship"), (() => {
          const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "Id"
          })], Yb = [jS({
            name: "Type"
          })], Vb = [jS({
            name: "Target"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: bb => "id" in bb,
              get: bb => bb.id,
              set: (bb, Lb) => {
                bb.id = Lb
              }
            },
            metadata: Xb
          }, rb, fb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: bb => "type" in bb,
              get: bb => bb.type,
              set: (bb, Lb) => {
                bb.type = Lb
              }
            },
            metadata: Xb
          }, mb, Ab), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: bb => "target" in bb,
              get: bb => bb.target,
              set: (bb, Lb) => {
                bb.target = Lb
              }
            },
            metadata: Xb
          }, Fb, wb), (0, gb.i)(null, bb = {
            value: Lb
          }, Hb, {
            kind: "class",
            name: Lb.name,
            metadata: Xb
          }, null, Sb), Lb = bb.value, Xb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xb
          }), (0, gb.l)(Lb, Sb)
        })(), Lb
      })();
    class lr {
      constructor(bb, Lb, Qb) {
        this.contentTypes = bb, this.relationships = Lb, this.model = Qb
      }
    }
    class Nr {
      static Zero() {
        return new Nr([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(bb) {
        this.values = bb
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class sr {
      constructor(bb) {
        this.o = bb, this._f = new yS(bb)
      }
      toString(bb) {
        return bb.values.map((bb => this._f.toString(bb))).join(" ")
      }
    }
    let xr = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb = [MS({
            ns: Qr,
            name: "model"
          })],
          Sb = [],
          rb = [],
          fb = [],
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        Lb = class {
          constructor() {
            this.unit = (0, gb.l)(this, rb, Vr.millimeter), this.requiredextensions = ((0, gb.l)(this, fb), (0, gb.l)(this, mb, void 0)), this.recommendedextensions = ((0, gb.l)(this, Ab), (0, gb.l)(this, Fb, void 0)), this.metadata = (0, gb.l)(this, wb)
          }
        };
        return (0, gb.m)(Lb, "ThreeMfModel"), (() => {
          const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "unit"
          })], Yb = [jS({
            name: "requiredextensions"
          })], Vb = [jS({
            name: "recommendedextensions"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: bb => "unit" in bb,
              get: bb => bb.unit,
              set: (bb, Lb) => {
                bb.unit = Lb
              }
            },
            metadata: Xb
          }, rb, fb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: bb => "requiredextensions" in bb,
              get: bb => bb.requiredextensions,
              set: (bb, Lb) => {
                bb.requiredextensions = Lb
              }
            },
            metadata: Xb
          }, mb, Ab), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: bb => "recommendedextensions" in bb,
              get: bb => bb.recommendedextensions,
              set: (bb, Lb) => {
                bb.recommendedextensions = Lb
              }
            },
            metadata: Xb
          }, Fb, wb), (0, gb.i)(null, bb = {
            value: Lb
          }, Hb, {
            kind: "class",
            name: Lb.name,
            metadata: Xb
          }, null, Sb), Lb = bb.value, Xb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xb
          })
        })(), Lb.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, gb.l)(Lb, Sb), Lb
      })(),
      zr = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb = [MS({
            ns: Qr,
            name: "meta"
          })],
          Sb = [],
          rb = [],
          fb = [],
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        Lb = class {
          constructor(bb, Lb, Qb, Yb) {
            this.name = (0, gb.l)(this, rb, void 0), this.preserve = ((0, gb.l)(this, fb), (0, gb.l)(this, mb, void 0)), this.type = ((0, gb.l)(this, Ab), (0, gb.l)(this, Fb, void 0)), this.value = (0, gb.l)(this, wb), this.name = bb, this.value = Lb, this.preserve = Qb, this.type = Yb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfMeta"), (() => {
          const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "name"
          })], Yb = [jS({
            name: "preserve"
          })], Vb = [jS({
            name: "type"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: bb => "name" in bb,
              get: bb => bb.name,
              set: (bb, Lb) => {
                bb.name = Lb
              }
            },
            metadata: Xb
          }, rb, fb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: bb => "preserve" in bb,
              get: bb => bb.preserve,
              set: (bb, Lb) => {
                bb.preserve = Lb
              }
            },
            metadata: Xb
          }, mb, Ab), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: bb => "type" in bb,
              get: bb => bb.type,
              set: (bb, Lb) => {
                bb.type = Lb
              }
            },
            metadata: Xb
          }, Fb, wb), (0, gb.i)(null, bb = {
            value: Lb
          }, Hb, {
            kind: "class",
            name: Lb.name,
            metadata: Xb
          }, null, Sb), Lb = bb.value, Xb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xb
          }), (0, gb.l)(Lb, Sb)
        })(), Lb
      })(),
      Pr = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "metadatagroup"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfMetadataGroup"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      gr = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "resources"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.object = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfResources"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      Jr = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb = [MS({
            ns: Qr,
            name: "object"
          })],
          Ab = [],
          Fb = [],
          wb = [],
          Xb = [],
          Gb = [],
          Tb = [],
          kb = [],
          ib = [],
          ab = [],
          lb = [],
          Nb = [],
          sb = [],
          xb = [],
          zb = [],
          Pb = [];
        Lb = class {
          constructor(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hr.model;
            this.id = (0, gb.l)(this, Fb, void 0), this.type = ((0, gb.l)(this, wb), (0, gb.l)(this, Xb, void 0)), this.thumbnail = ((0, gb.l)(this, Gb), (0, gb.l)(this, Tb, void 0)), this.partnumber = ((0, gb.l)(this, kb), (0, gb.l)(this, ib, void 0)), this.name = ((0, gb.l)(this, ab), (0, gb.l)(this, lb, void 0)), this.pid = ((0, gb.l)(this, Nb), (0, gb.l)(this, sb, void 0)), this.pindex = ((0, gb.l)(this, xb), (0, gb.l)(this, zb, void 0)), this.metadatagroup = (0, gb.l)(this, Pb), this.id = bb, this.type = Lb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfObject"), (() => {
          const Jb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "id"
          })], Yb = [jS({
            name: "type"
          })], Vb = [jS({
            name: "thumbnail"
          })], Hb = [jS({
            name: "partnumber"
          })], Sb = [jS({
            name: "name"
          })], rb = [jS({
            name: "pid"
          })], fb = [jS({
            name: "pindex"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: bb => "id" in bb,
              get: bb => bb.id,
              set: (bb, Lb) => {
                bb.id = Lb
              }
            },
            metadata: Jb
          }, Fb, wb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: bb => "type" in bb,
              get: bb => bb.type,
              set: (bb, Lb) => {
                bb.type = Lb
              }
            },
            metadata: Jb
          }, Xb, Gb), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: bb => "thumbnail" in bb,
              get: bb => bb.thumbnail,
              set: (bb, Lb) => {
                bb.thumbnail = Lb
              }
            },
            metadata: Jb
          }, Tb, kb), (0, gb.i)(null, null, Hb, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: bb => "partnumber" in bb,
              get: bb => bb.partnumber,
              set: (bb, Lb) => {
                bb.partnumber = Lb
              }
            },
            metadata: Jb
          }, ib, ab), (0, gb.i)(null, null, Sb, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: bb => "name" in bb,
              get: bb => bb.name,
              set: (bb, Lb) => {
                bb.name = Lb
              }
            },
            metadata: Jb
          }, lb, Nb), (0, gb.i)(null, null, rb, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: bb => "pid" in bb,
              get: bb => bb.pid,
              set: (bb, Lb) => {
                bb.pid = Lb
              }
            },
            metadata: Jb
          }, sb, xb), (0, gb.i)(null, null, fb, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: bb => "pindex" in bb,
              get: bb => bb.pindex,
              set: (bb, Lb) => {
                bb.pindex = Lb
              }
            },
            metadata: Jb
          }, zb, Pb), (0, gb.i)(null, bb = {
            value: Lb
          }, mb, {
            kind: "class",
            name: Lb.name,
            metadata: Jb
          }, null, Ab), Lb = bb.value, Jb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Jb
          }), (0, gb.l)(Lb, Ab)
        })(), Lb
      })(),
      er = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "mesh"
          })],
          Yb = [];
        Lb = class {
          constructor(bb, Lb) {
            this.vertices = bb ?? new Kr, this.triangles = Lb ?? new Mr
          }
        };
        return (0, gb.m)(Lb, "ThreeMfMesh"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      Kr = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "vertices"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfVertices"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      pr = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb = [MS({
            ns: Qr,
            name: "vertex"
          })],
          Sb = [],
          rb = [],
          fb = [],
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        Lb = class {
          constructor() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, gb.l)(this, rb, void 0), this.y = ((0, gb.l)(this, fb), (0, gb.l)(this, mb, void 0)), this.z = ((0, gb.l)(this, Ab), (0, gb.l)(this, Fb, void 0)), (0, gb.l)(this, wb), this.x = bb, this.y = Lb, this.z = Qb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfVertex"), (() => {
          const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "x"
          })], Yb = [jS({
            name: "y"
          })], Vb = [jS({
            name: "z"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: bb => "x" in bb,
              get: bb => bb.x,
              set: (bb, Lb) => {
                bb.x = Lb
              }
            },
            metadata: Xb
          }, rb, fb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: bb => "y" in bb,
              get: bb => bb.y,
              set: (bb, Lb) => {
                bb.y = Lb
              }
            },
            metadata: Xb
          }, mb, Ab), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: bb => "z" in bb,
              get: bb => bb.z,
              set: (bb, Lb) => {
                bb.z = Lb
              }
            },
            metadata: Xb
          }, Fb, wb), (0, gb.i)(null, bb = {
            value: Lb
          }, Hb, {
            kind: "class",
            name: Lb.name,
            metadata: Xb
          }, null, Sb), Lb = bb.value, Xb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xb
          }), (0, gb.l)(Lb, Sb)
        })(), Lb
      })(),
      Mr = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "triangles"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfTriangles"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      or = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb = [MS({
            ns: Qr,
            name: "triangle"
          })],
          Ab = [],
          Fb = [],
          wb = [],
          Xb = [],
          Gb = [],
          Tb = [],
          kb = [],
          ib = [],
          ab = [],
          lb = [],
          Nb = [],
          sb = [],
          xb = [],
          zb = [],
          Pb = [];
        Lb = class {
          constructor(bb, Lb, Qb) {
            this.v1 = (0, gb.l)(this, Fb, void 0), this.v2 = ((0, gb.l)(this, wb), (0, gb.l)(this, Xb, void 0)), this.v3 = ((0, gb.l)(this, Gb), (0, gb.l)(this, Tb, void 0)), this.p1 = ((0, gb.l)(this, kb), (0, gb.l)(this, ib, void 0)), this.p2 = ((0, gb.l)(this, ab), (0, gb.l)(this, lb, void 0)), this.p3 = ((0, gb.l)(this, Nb), (0, gb.l)(this, sb, void 0)), this.pid = ((0, gb.l)(this, xb), (0, gb.l)(this, zb, void 0)), (0, gb.l)(this, Pb), this.v1 = bb, this.v2 = Lb, this.v3 = Qb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfTriangle"), (() => {
          const Jb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "v1"
          })], Yb = [jS({
            name: "v2"
          })], Vb = [jS({
            name: "v3"
          })], Hb = [jS({
            name: "p1"
          })], Sb = [jS({
            name: "p2"
          })], rb = [jS({
            name: "p3"
          })], fb = [jS({
            name: "pid"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: bb => "v1" in bb,
              get: bb => bb.v1,
              set: (bb, Lb) => {
                bb.v1 = Lb
              }
            },
            metadata: Jb
          }, Fb, wb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: bb => "v2" in bb,
              get: bb => bb.v2,
              set: (bb, Lb) => {
                bb.v2 = Lb
              }
            },
            metadata: Jb
          }, Xb, Gb), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: bb => "v3" in bb,
              get: bb => bb.v3,
              set: (bb, Lb) => {
                bb.v3 = Lb
              }
            },
            metadata: Jb
          }, Tb, kb), (0, gb.i)(null, null, Hb, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: bb => "p1" in bb,
              get: bb => bb.p1,
              set: (bb, Lb) => {
                bb.p1 = Lb
              }
            },
            metadata: Jb
          }, ib, ab), (0, gb.i)(null, null, Sb, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: bb => "p2" in bb,
              get: bb => bb.p2,
              set: (bb, Lb) => {
                bb.p2 = Lb
              }
            },
            metadata: Jb
          }, lb, Nb), (0, gb.i)(null, null, rb, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: bb => "p3" in bb,
              get: bb => bb.p3,
              set: (bb, Lb) => {
                bb.p3 = Lb
              }
            },
            metadata: Jb
          }, sb, xb), (0, gb.i)(null, null, fb, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: bb => "pid" in bb,
              get: bb => bb.pid,
              set: (bb, Lb) => {
                bb.pid = Lb
              }
            },
            metadata: Jb
          }, zb, Pb), (0, gb.i)(null, bb = {
            value: Lb
          }, mb, {
            kind: "class",
            name: Lb.name,
            metadata: Jb
          }, null, Ab), Lb = bb.value, Jb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Jb
          }), (0, gb.l)(Lb, Ab)
        })(), Lb
      })(),
      jr = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "components"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.component = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfComponents"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      Ir = (() => {
        let bb, Lb, Qb, Yb, Vb = [MS({
            ns: Qr,
            name: "component"
          })],
          Hb = [],
          Sb = [],
          rb = [],
          fb = [],
          mb = [];
        Lb = class {
          constructor(bb, Lb) {
            this.objectid = (0, gb.l)(this, Sb, void 0), this.transform = ((0, gb.l)(this, rb), (0, gb.l)(this, fb, void 0)), (0, gb.l)(this, mb), this.objectid = bb, this.transform = Lb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfComponent"), (() => {
          const Ab = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "objectid"
          })], Yb = [jS({
            name: "transform",
            formatter: sr
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: bb => "objectid" in bb,
              get: bb => bb.objectid,
              set: (bb, Lb) => {
                bb.objectid = Lb
              }
            },
            metadata: Ab
          }, Sb, rb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: bb => "transform" in bb,
              get: bb => bb.transform,
              set: (bb, Lb) => {
                bb.transform = Lb
              }
            },
            metadata: Ab
          }, fb, mb), (0, gb.i)(null, bb = {
            value: Lb
          }, Vb, {
            kind: "class",
            name: Lb.name,
            metadata: Ab
          }, null, Hb), Lb = bb.value, Ab && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ab
          }), (0, gb.l)(Lb, Hb)
        })(), Lb
      })(),
      Er = (() => {
        let bb, Lb, Qb, Yb = [MS({
            ns: Qr,
            name: "basematerials"
          })],
          Vb = [],
          Hb = [],
          Sb = [];
        Lb = class {
          constructor(bb) {
            this.id = (0, gb.l)(this, Hb, void 0), this.base = ((0, gb.l)(this, Sb), []), this.id = bb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfBaseMaterials"), (() => {
          const rb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "id"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: bb => "id" in bb,
              get: bb => bb.id,
              set: (bb, Lb) => {
                bb.id = Lb
              }
            },
            metadata: rb
          }, Hb, Sb), (0, gb.i)(null, bb = {
            value: Lb
          }, Yb, {
            kind: "class",
            name: Lb.name,
            metadata: rb
          }, null, Vb), Lb = bb.value, rb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: rb
          }), (0, gb.l)(Lb, Vb)
        })(), Lb
      })(),
      Or = (() => {
        let bb, Lb, Qb, Yb, Vb = [MS({
            ns: Qr,
            name: "base"
          })],
          Hb = [],
          Sb = [],
          rb = [],
          fb = [],
          mb = [];
        Lb = class {
          constructor(bb, Lb) {
            this.name = (0, gb.l)(this, Sb, void 0), this.displaycolor = ((0, gb.l)(this, rb), (0, gb.l)(this, fb, void 0)), (0, gb.l)(this, mb), this.name = bb, this.displaycolor = Lb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfBase"), (() => {
          const Ab = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "name"
          })], Yb = [jS({
            name: "displaycolor"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: bb => "name" in bb,
              get: bb => bb.name,
              set: (bb, Lb) => {
                bb.name = Lb
              }
            },
            metadata: Ab
          }, Sb, rb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: bb => "displaycolor" in bb,
              get: bb => bb.displaycolor,
              set: (bb, Lb) => {
                bb.displaycolor = Lb
              }
            },
            metadata: Ab
          }, fb, mb), (0, gb.i)(null, bb = {
            value: Lb
          }, Vb, {
            kind: "class",
            name: Lb.name,
            metadata: Ab
          }, null, Hb), Lb = bb.value, Ab && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ab
          }), (0, gb.l)(Lb, Hb)
        })(), Lb
      })(),
      Br = (() => {
        let bb, Lb, Qb = [MS({
            ns: Qr,
            name: "build"
          })],
          Yb = [];
        Lb = class {
          constructor() {
            this.item = []
          }
        };
        return (0, gb.m)(Lb, "ThreeMfBuild"), (() => {
          const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, gb.i)(null, bb = {
            value: Lb
          }, Qb, {
            kind: "class",
            name: Lb.name,
            metadata: Vb
          }, null, Yb), Lb = bb.value, Vb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vb
          }), (0, gb.l)(Lb, Yb)
        })(), Lb
      })(),
      hr = (() => {
        let bb, Lb, Qb, Yb, Vb, Hb = [MS({
            ns: Qr,
            name: "item"
          })],
          Sb = [],
          rb = [],
          fb = [],
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        Lb = class {
          constructor(bb, Lb, Qb) {
            this.objectid = (0, gb.l)(this, rb, void 0), this.transform = ((0, gb.l)(this, fb), (0, gb.l)(this, mb, void 0)), this.partnumber = ((0, gb.l)(this, Ab), (0, gb.l)(this, Fb, void 0)), this.metadatagroup = (0, gb.l)(this, wb), this.objectid = bb, this.transform = Lb, this.partnumber = Qb
          }
        };
        return (0, gb.m)(Lb, "ThreeMfItem"), (() => {
          const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qb = [jS({
            name: "objectid"
          })], Yb = [jS({
            name: "transform",
            formatter: sr
          })], Vb = [jS({
            name: "partnumber"
          })], (0, gb.i)(null, null, Qb, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: bb => "objectid" in bb,
              get: bb => bb.objectid,
              set: (bb, Lb) => {
                bb.objectid = Lb
              }
            },
            metadata: Xb
          }, rb, fb), (0, gb.i)(null, null, Yb, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: bb => "transform" in bb,
              get: bb => bb.transform,
              set: (bb, Lb) => {
                bb.transform = Lb
              }
            },
            metadata: Xb
          }, mb, Ab), (0, gb.i)(null, null, Vb, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: bb => "partnumber" in bb,
              get: bb => bb.partnumber,
              set: (bb, Lb) => {
                bb.partnumber = Lb
              }
            },
            metadata: Xb
          }, Fb, wb), (0, gb.i)(null, bb = {
            value: Lb
          }, Hb, {
            kind: "class",
            name: Lb.name,
            metadata: Xb
          }, null, Sb), Lb = bb.value, Xb && Object.defineProperty(Lb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Xb
          }), (0, gb.l)(Lb, Sb)
        })(), Lb
      })();
    class tr {
      constructor(bb, Lb) {
        this._object = new Jr(bb, Lb)
      }
      withName(bb) {
        return this._object.name = bb, this
      }
      withThumbnail(bb) {
        return this._object.thumbnail = bb, this
      }
      withProperty(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = bb, this._object.id = Lb, this
      }
      build() {
        return this._object
      }
      reset(bb, Lb) {
        this._object = new Jr(bb, Lb)
      }
    }
    class Cr extends tr {
      constructor(bb) {
        super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hr.model), this._object.content = new jr
      }
      withComponent(bb, Lb) {
        return this._object.content.component.push(new Ir(bb, Lb)), this
      }
    }
    class qr extends tr {
      constructor(bb) {
        super(bb, Hr.model)
      }
      withPostProcessHandlers(bb, Lb) {
        return this._vh = bb, this._th = Lb, this
      }
      withData(bb) {
        return this._object.content = this._buildMesh(bb), this
      }
      withMaterial(bb, Lb) {
        return this._object.pid = bb, this._object.pindex = Lb, this
      }
      _buildMesh(bb) {
        const Lb = this._buildVertices(bb.positions),
          Qb = this._buildTriangle(bb.indices);
        return new er(Lb, Qb)
      }
      _buildVertices(bb) {
        const Lb = new Kr;
        if (bb)
          for (let Qb = 0; Qb < bb.length;) {
            const Yb = bb[Qb++],
              Vb = bb[Qb++],
              Hb = bb[Qb++];
            let Sb = new pr(Yb, Vb, Hb);
            this._vh && (Sb = this._vh(Sb)), Lb.vertex.push(Sb)
          }
        return Lb
      }
      _buildTriangle(bb) {
        const Lb = new Mr;
        if (bb)
          for (let Qb = 0; Qb < bb.length;) {
            const Yb = bb[Qb++],
              Vb = bb[Qb++],
              Hb = bb[Qb++];
            let Sb = new or(Yb, Vb, Hb);
            this._th && (Sb = this._th(Sb)), Lb.triangle.push(Sb)
          }
        return Lb
      }
    }
    class ur {
      constructor(bb) {
        this._m = new Er(bb)
      }
      withColor(bb, Lb) {
        this._m.base = this._m.base ?? [];
        let Qb = this._m.base.find((Lb => Lb.name.toLowerCase() === bb.toLowerCase()));
        return Qb ? (Qb.displaycolor = this._rgbaToHex(Lb), this) : (Qb = new Or(bb, this._rgbaToHex(Lb)), this._m.base.push(Qb), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(bb) {
        const Lb = bb => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(bb, 1 / 2.2)))),
          Qb = Lb(bb.r).toString(16).padStart(2, "0").toUpperCase(),
          Yb = Lb(bb.g).toString(16).padStart(2, "0").toUpperCase(),
          Vb = Lb(bb.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof bb.a) {
          return `#${Qb}${Yb}${Vb}${Math.round(Math.min(255,Math.max(0,255*bb.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${Qb}${Yb}${Vb}`
      }
    }
    class cr {
      constructor() {
        this._model = new xr, this._objects = new Map
      }
      withMetaData(bb, Lb, Qb, Yb) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new zr(bb, Lb, Qb, Yb)), this
      }
      withMaterial(bb) {
        return bb instanceof ur && (bb = bb.build()), bb && (this._model.resources = this._model.resources ?? new gr, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(bb)), this
      }
      withMesh(bb) {
        return bb instanceof qr && (bb = bb.build()), this._model.resources = this._model.resources ?? new gr, this._model.resources.object.push(bb), this
      }
      withComponents(bb) {
        return bb instanceof Cr && (bb = bb.build()), this._model.resources = this._model.resources ?? new gr, this._model.resources.object.push(bb), this
      }
      withBuild(bb, Lb, Qb) {
        return this._model.build = this._model.build ?? new Br, this._model.build.item?.push(new hr(bb, Lb, Qb)), this
      }
      withUnit(bb) {
        return this._model.unit = bb, this
      }
      reset() {
        return this._model = new xr, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    cr.KnownMetaSet = new Set(xr.KnownMeta.map((bb => bb.toLowerCase())));
    class yr {
      withContentType(bb) {
        this._cts || (this._cts = new Tr);
        const Lb = this._cts.items;
        return Lb.some((Lb => Lb.ext === bb.ext && Lb.ct === bb.ct)) || Lb.push(bb), this
      }
      withRelationship(bb) {
        this._rs || (this._rs = new ir);
        const Lb = this._rs.items;
        return Lb.some((Lb => Lb.id === bb.id)) || Lb.push(bb), this.withContentType(new kr("rels", fr.Relationships)), this
      }
      withModel(bb) {
        return bb instanceof cr && (bb = bb.build()), this._m = bb, this.withContentType(new kr("model", fr.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const bb = `${Ar}${Fr}`;
        if (!this._rs) {
          const Lb = `/${bb}`;
          this.withRelationship(new ar("rel0", Gr.ThreeDimModel, Lb))
        }
        return new lr(this._cts, this._rs, this._m)
      }
    }
    class Wr {
      constructor(bb) {
        this._o = bb
      }
      get options() {
        return this._o
      }
      async serializeAsync(bb) {
        const Lb = await this.ensureZipLibReadyAsync();
        if (!Lb) return;
        const Qb = Lb.Zip,
          Yb = Lb.ZipDeflate;
        if (!Qb || !Yb) throw new Error("fflate Zip / ZipDeflate not available");
        const Vb = function(bb, Lb, Qb) {
          const Vb = new Yb(Lb, {
            level: 6
          });
          bb.add(Vb);
          const Hb = function(bb) {
              return {
                push: (Lb, Qb) => bb.push(Lb, Qb)
              }
            }(Vb),
            Sb = new Lr(Hb),
            rb = new dS(Sb).dec("1.0", "UTF-8");
          new nS(rb).serialize(Qb), Sb.finish()
        };
        for (var Hb = arguments.length, Sb = new Array(Hb > 1 ? Hb - 1 : 0), rb = 1; rb < Hb; rb++) Sb[rb - 1] = arguments[rb];
        const fb = this.toDocument(...Sb);
        if (!fb) return;
        const mb = new Qb(bb);
        Vb(mb, Xr, fb.contentTypes), Vb(mb, `${mr}${wr}`, fb.relationships), Vb(mb, `${Ar}${Fr}`, fb.model), mb.end()
      }
      toDocument() {
        const bb = (new cr).withUnit(this._o?.unit ?? Vr.millimeter);
        if (this.options.metadata)
          for (const Vb in this.options.metadata) bb.withMetaData(Vb, this.options.metadata[Vb]);
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return (new yr).withModel(this.toModel(bb, ...Qb)).build()
      }
    }
    class Dr {
      static async SerializeToMemoryAsync(bb) {
        const Lb = new Array;
        let Qb = 0;
        for (var Yb = arguments.length, Vb = new Array(Yb > 1 ? Yb - 1 : 0), Hb = 1; Hb < Yb; Hb++) Vb[Hb - 1] = arguments[Hb];
        if (await bb.serializeAsync((function(bb, Yb, Vb) {
            Lb.push(Yb), Qb += Yb.length
          }), ...Vb), !Qb) return;
        const Sb = new Uint8Array(Qb);
        let rb = 0;
        for (const fb of Lb) Sb.set(fb, rb), rb += fb.length;
        return Sb
      }
    }
    class Ur {}
    Ur.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Zr {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = bb, this._to = Lb, this._step = Qb, this._i = bb
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const bb = this._i;
        return this._i += this._step, bb
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class nr extends Wr {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...nr.DefaultOptions,
          ...bb
        })
      }
      toModel(bb) {
        for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
        Qb = Qb.filter((bb => bb instanceof mY.d || bb instanceof Xb.d));
        const Vb = new Zr,
          Hb = bb,
          Sb = new Map,
          rb = this.options.exportInstances ? [] : null;
        for (let fb = 0; fb < Qb.length; fb++) {
          const bb = Qb[fb];
          if (bb instanceof Xb.d) {
            rb?.push(bb);
            continue
          }
          const Lb = bb.name || `mesh${fb}`,
            Yb = bb.getWorldMatrix(),
            mb = this._handleBabylonTo3mfMatrixTransformToRef(Yb, Nr.Zero()),
            Ab = bb.bC;
          if (void 0 === Ab) continue;
          const Fb = 1 == Ab.length;
          for (let Qb = 0; Qb < Ab.length; Qb++) {
            const Yb = Ab[Qb],
              rb = this._extractSubMesh(bb, Yb);
            if (rb) {
              const bb = Fb ? `${Lb}` : `${Lb}_${Qb}`,
                fb = new qr(Vb.next()).withData(rb).withName(bb).build();
              Hb.withMesh(fb), Hb.withBuild(fb.id, mb), Sb.set(Yb, fb)
            }
          }
        }
        if (rb && rb.length) {
          const bb = this._groupBy(rb, (bb => bb.rFb));
          for (const [Lb, Qb] of Array.from(bb.entries()))
            if (Qb && Qb.length)
              for (let bb = 0; bb < Qb.length; bb++) {
                const Yb = Qb[bb].getWorldMatrix(),
                  Vb = Lb.bC;
                for (let bb = 0; bb < Vb.length; bb++) {
                  const Lb = Vb[bb],
                    Qb = Sb.get(Lb);
                  Qb && Hb.withBuild(Qb.id, this._handleBabylonTo3mfMatrixTransformToRef(Yb, Nr.Zero()))
                }
              }
        }
        return Hb.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const bb = globalThis;
          return bb.fflate || await Vb.Tools.LoadScriptAsync(Ur.FFLATEUrl), bb.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(bb, Lb) {
        const Qb = bb.trb();
        if (!Qb) return;
        const Yb = bb.getVerticesData(nr._PositionKind);
        if (!Yb) return;
        if (0 == Lb.indexStart && Lb.indexCount == Qb.length) return {
          positions: Yb,
          indices: Qb
        };
        const Vb = Lb.indexStart,
          Hb = new Map,
          Sb = [],
          rb = new Uint32Array(Lb.indexCount);
        for (let fb = 0; fb < Lb.indexCount; fb++) {
          const bb = Qb[Vb + fb];
          let Lb = Hb.get(bb);
          if (void 0 === Lb) {
            Lb = Hb.size, Hb.set(bb, Lb);
            const Qb = 3 * bb;
            Sb.push(Yb[Qb], Yb[Qb + 1], Yb[Qb + 2])
          }
          rb[fb] = Lb
        }
        return {
          positions: new Float32Array(Sb),
          indices: rb
        }
      }
      _groupBy(bb, Lb) {
        const Qb = new Map;
        for (const Yb of bb) {
          const bb = Lb(Yb),
            Vb = Qb.get(bb);
          Vb ? Vb.push(Yb) : Qb.set(bb, [Yb])
        }
        return Qb
      }
      _handleBabylonTo3mfMatrixTransformToRef(bb, Lb) {
        const Qb = bb.multiplyToRef(nr._R_BJS_TO_3MF, hb.c.Zero()).m;
        return Lb.values = [Qb[0], Qb[1], Qb[2], Qb[4], Qb[5], Qb[6], Qb[8], Qb[9], Qb[10], Qb[12], Qb[13], Qb[14]], Lb
      }
    }
    nr.DefaultOptions = {
      unit: Vr.meter,
      exportInstances: !1
    }, nr._PositionKind = "position", nr._R_BJS_TO_3MF = hb.c.RotationX(Math.PI / 2).multiply(hb.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);