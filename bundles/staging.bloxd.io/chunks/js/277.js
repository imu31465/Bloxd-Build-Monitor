export const id = 277;
export const ids = [277, 282];
export const modules = {
  55096: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(55037),
      sr = tr(42771);
    let Kr = !1;

    function Cr() {
      Kr || (Kr = !0, sr.c.prototype._sphericalPolynomialTargetSize = 0, sr.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(sr.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = pr.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((rr => {
              this._texture._sphericalPolynomial = rr, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(rr) {
          this._texture && (this._texture._sphericalPolynomial = rr)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  39402: (rr, Lr, tr) => {
    tr.d(Lr, {
      Color3: () => pr.d,
      d: () => pr.f
    });
    var pr = tr(39406);
    (0, pr.j)()
  },
  39991: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39997);
    class sr {
      static GetPlanes(rr) {
        const Lr = [];
        for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
        return sr.GetPlanesToRef(rr, Lr), Lr
      }
      static GetNearPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
      }
      static GetFarPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
      }
      static GetLeftPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[0], Lr.normal.y = tr[7] + tr[4], Lr.normal.z = tr[11] + tr[8], Lr.d = tr[15] + tr[12], Lr.normalize()
      }
      static GetRightPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[0], Lr.normal.y = tr[7] - tr[4], Lr.normal.z = tr[11] - tr[8], Lr.d = tr[15] - tr[12], Lr.normalize()
      }
      static GetTopPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[1], Lr.normal.y = tr[7] - tr[5], Lr.normal.z = tr[11] - tr[9], Lr.d = tr[15] - tr[13], Lr.normalize()
      }
      static GetBottomPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[1], Lr.normal.y = tr[7] + tr[5], Lr.normal.z = tr[11] + tr[9], Lr.d = tr[15] + tr[13], Lr.normalize()
      }
      static GetPlanesToRef(rr, Lr) {
        sr.GetNearPlaneToRef(rr, Lr[0]), sr.GetFarPlaneToRef(rr, Lr[1]), sr.GetLeftPlaneToRef(rr, Lr[2]), sr.GetRightPlaneToRef(rr, Lr[3]), sr.GetTopPlaneToRef(rr, Lr[4]), sr.GetBottomPlaneToRef(rr, Lr[5])
      }
      static IsPointInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; tr++)
          if (Lr[tr].dotCoordinate(rr) < 0) return !1;
        return !0
      }
    }
  },
  39997: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(39282);
    class sr {
      constructor(rr, Lr, tr, sr) {
        this.normal = new pr.r(rr, Lr, tr), this.d = sr
      }
      VKr() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let rr = this.normal.getHashCode();
        return rr = 397 * rr ^ this.d, rr
      }
      normalize() {
        const rr = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lr = 0;
        return 0 !== rr && (Lr = 1 / rr), this.normal.x *= Lr, this.normal.y *= Lr, this.normal.z *= Lr, this.d *= Lr, this
      }
      transform(rr) {
        const Lr = sr._TmpMatrix;
        rr.invertToRef(Lr);
        const tr = Lr.m,
          pr = this.normal.x,
          Kr = this.normal.y,
          Cr = this.normal.z,
          br = this.d,
          kr = pr * tr[0] + Kr * tr[1] + Cr * tr[2] + br * tr[3],
          Sr = pr * tr[4] + Kr * tr[5] + Cr * tr[6] + br * tr[7],
          Rr = pr * tr[8] + Kr * tr[9] + Cr * tr[10] + br * tr[11],
          Nr = pr * tr[12] + Kr * tr[13] + Cr * tr[14] + br * tr[15];
        return new sr(kr, Sr, Rr, Nr)
      }
      dotCoordinate(rr) {
        return this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z + this.d
      }
      copyFromPoints(rr, Lr, tr) {
        const pr = Lr.x - rr.x,
          sr = Lr.y - rr.y,
          Kr = Lr.z - rr.z,
          Cr = tr.x - rr.x,
          br = tr.y - rr.y,
          kr = tr.z - rr.z,
          Sr = sr * kr - Kr * br,
          Rr = Kr * Cr - pr * kr,
          Nr = pr * br - sr * Cr,
          yr = Math.sqrt(Sr * Sr + Rr * Rr + Nr * Nr);
        let qr;
        return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
      }
      isFrontFacingTo(rr, Lr) {
        return pr.r.Dot(this.normal, rr) <= Lr
      }
      signedDistanceTo(rr) {
        return pr.r.Dot(rr, this.normal) + this.d
      }
      static FromArray(rr) {
        return new sr(rr[0], rr[1], rr[2], rr[3])
      }
      static FromPoints(rr, Lr, tr) {
        const pr = new sr(0, 0, 0, 0);
        return pr.copyFromPoints(rr, Lr, tr), pr
      }
      static FromPositionAndNormal(rr, Lr) {
        const tr = new sr(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(rr, Lr, tr)
      }
      static FromPositionAndNormalToRef(rr, Lr, tr) {
        return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
      }
      static SignedDistanceToPlaneFromPositionAndNormal(rr, Lr, tr) {
        const sr = -(Lr.x * rr.x + Lr.y * rr.y + Lr.z * rr.z);
        return pr.r.Dot(tr, Lr) + sr
      }
    }
    sr._TmpMatrix = pr.c.Identity()
  },
  39277: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Matrix: () => pr.c,
      Quaternion: () => pr.e,
      RegisterMathVector: () => pr.h,
      TmpVectors: () => pr.k,
      Vector2: () => pr.n,
      ra: () => pr.r,
      Vector4: () => pr.u
    });
    var pr = tr(39282);
    (0, pr.h)()
  },
  40320: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr, Lr, tr, pr) {
        this.x = rr, this.y = Lr, this.width = tr, this.height = pr
      }
      toGlobal(rr, Lr) {
        return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
      }
      toGlobalToRef(rr, Lr, tr) {
        return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
      }
      clone() {
        return new pr(this.x, this.y, this.width, this.height)
      }
    }
  },
  55037: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(42762),
      Cr = tr(39287),
      br = tr(39406);
    class kr {
      constructor(rr, Lr, tr, pr) {
        this.name = rr, this.worldAxisForNormal = Lr, this.worldAxisForFileX = tr, this.worldAxisForFileY = pr
      }
    }
    class Sr {
      static _NearestPow2Floor(rr) {
        return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(rr) {
        if (!rr.isCube) return null;
        rr.rM()?.zB().flushFramebuffer();
        const Lr = rr.getSize().width,
          tr = rr._sphericalPolynomialTargetSize,
          pr = tr > 0 ? this._NearestPow2Floor(tr) : 0,
          sr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
          Kr = pr > 0 && pr < Lr && sr,
          Cr = Kr ? Math.max(0, Math.round(Math.log2(Lr / pr))) : 0,
          br = Kr ? Math.max(1, Math.floor(Lr / Math.pow(2, Cr))) : Lr,
          kr = rr.readPixels(0, Cr, void 0, !1),
          Sr = rr.readPixels(1, Cr, void 0, !1);
        let Rr, Nr;
        rr.isRenderTarget ? (Rr = rr.readPixels(3, Cr, void 0, !1), Nr = rr.readPixels(2, Cr, void 0, !1)) : (Rr = rr.readPixels(2, Cr, void 0, !1), Nr = rr.readPixels(3, Cr, void 0, !1));
        const yr = rr.readPixels(4, Cr, void 0, !1),
          qr = rr.readPixels(5, Cr, void 0, !1),
          Br = rr.gammaSpace,
          ar = pr > 0 && pr < Lr && !Kr;
        return new Promise((rr => {
          Promise.all([Sr, kr, Rr, Nr, yr, qr]).then((tr => {
            let [sr, Kr, Cr, kr, Sr, Rr] = tr, Nr = br;
            if (ar) {
              const rr = 4;
              sr = this._DownsampleFace(sr, Lr, pr, rr), Kr = this._DownsampleFace(Kr, Lr, pr, rr), Cr = this._DownsampleFace(Cr, Lr, pr, rr), kr = this._DownsampleFace(kr, Lr, pr, rr), Sr = this._DownsampleFace(Sr, Lr, pr, rr), Rr = this._DownsampleFace(Rr, Lr, pr, rr), Nr = pr
            }
            const yr = {
              size: Nr,
              right: Kr,
              left: sr,
              up: Cr,
              down: kr,
              front: Sr,
              back: Rr,
              format: 5,
              type: sr instanceof Float32Array ? 1 : 0,
              gammaSpace: Br
            };
            rr(this.ConvertCubeMapToSphericalPolynomial(yr))
          }))
        }))
      }
      static _AreaElement(rr, Lr) {
        return Math.atan2(rr * Lr, Math.sqrt(rr * rr + Lr * Lr + 1))
      }
      static _DownsampleFace(rr, Lr, tr, pr) {
        const sr = rr instanceof Float32Array ? rr : Float32Array.from(rr),
          Kr = tr * tr * pr,
          Cr = new Float32Array(Kr),
          br = Lr / tr,
          kr = 1 / (br * br);
        for (let Rr = 0; Rr < tr; Rr++) {
          const rr = Math.floor(Rr * br),
            Kr = Math.floor((Rr + 1) * br);
          for (let Sr = 0; Sr < tr; Sr++) {
            const Nr = Math.floor(Sr * br),
              yr = Math.floor((Sr + 1) * br),
              qr = (Rr * tr + Sr) * pr;
            for (let tr = 0; tr < pr; tr++) {
              let br = 0;
              for (let Cr = rr; Cr < Kr; Cr++)
                for (let rr = Nr; rr < yr; rr++) br += sr[(Cr * Lr + rr) * pr + tr];
              Cr[qr + tr] = br * kr
            }
          }
        }
        if (rr instanceof Float32Array) return Cr;
        const Sr = new(0, rr.constructor)(Kr);
        for (let Rr = 0; Rr < Kr; Rr++) Sr[Rr] = Cr[Rr] + .5 | 0;
        return Sr
      }
      static ConvertCubeMapToSphericalPolynomial(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = Lr > 0 ? this._NearestPow2Floor(Lr) : 0;
        if (tr > 0 && rr.size > tr) {
          const Lr = 5 === rr.format ? 4 : 3,
            pr = ["right", "left", "up", "down", "front", "back"],
            sr = {};
          for (const Kr of pr) sr[Kr] = this._DownsampleFace(rr[Kr], rr.size, tr, Lr);
          rr = {
            ...rr,
            ...sr,
            size: tr
          }
        }
        const pr = new Kr.e;
        let kr = 0;
        const Sr = 2 / rr.size,
          Rr = Sr,
          Nr = .5 * Sr,
          yr = Nr - 1;
        for (let Kr = 0; Kr < 6; Kr++) {
          const Lr = this._FileFaces[Kr],
            tr = rr[Lr.name];
          let qr = yr;
          const Br = 5 === rr.format ? 4 : 3;
          for (let Kr = 0; Kr < rr.size; Kr++) {
            let ar = yr;
            for (let Rr = 0; Rr < rr.size; Rr++) {
              const yr = Lr.worldAxisForFileX.scale(ar).add(Lr.worldAxisForFileY.scale(qr)).add(Lr.worldAxisForNormal);
              yr.normalize();
              const er = this._AreaElement(ar - Nr, qr - Nr) - this._AreaElement(ar - Nr, qr + Nr) - this._AreaElement(ar + Nr, qr - Nr) + this._AreaElement(ar + Nr, qr + Nr);
              let Zr = tr[Kr * rr.size * Br + Rr * Br + 0],
                vr = tr[Kr * rr.size * Br + Rr * Br + 1],
                wr = tr[Kr * rr.size * Br + Rr * Br + 2];
              isNaN(Zr) && (Zr = 0), isNaN(vr) && (vr = 0), isNaN(wr) && (wr = 0), 0 === rr.type && (Zr /= 255, vr /= 255, wr /= 255), rr.gammaSpace && (Zr = Math.pow((0, sr.Clamp)(Zr), Cr.f), vr = Math.pow((0, sr.Clamp)(vr), Cr.f), wr = Math.pow((0, sr.Clamp)(wr), Cr.f));
              const xr = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const rr = Math.max(Zr, vr, wr);
                if (rr > xr) {
                  const Lr = xr / rr;
                  Zr *= Lr, vr *= Lr, wr *= Lr
                }
              } else Zr = (0, sr.Clamp)(Zr, 0, xr), vr = (0, sr.Clamp)(vr, 0, xr), wr = (0, sr.Clamp)(wr, 0, xr);
              const jr = new br.d(Zr, vr, wr);
              pr.addLight(yr, jr, er), kr += er, ar += Sr
            }
            qr += Rr
          }
        }
        const qr = 6 * (4 * Math.PI) / 6 / kr;
        return pr.scaleInPlace(qr), pr.convertIncidentRadianceToIrradiance(), pr.convertIrradianceToLambertianRadiance(), Kr.i.FromHarmonics(pr)
      }
    }
    Sr._FileFaces = [new kr("right", new pr.r(1, 0, 0), new pr.r(0, 0, -1), new pr.r(0, -1, 0)), new kr("left", new pr.r(-1, 0, 0), new pr.r(0, 0, 1), new pr.r(0, -1, 0)), new kr("up", new pr.r(0, 1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, 1)), new kr("down", new pr.r(0, -1, 0), new pr.r(1, 0, 0), new pr.r(0, 0, -1)), new kr("front", new pr.r(0, 0, 1), new pr.r(1, 0, 0), new pr.r(0, -1, 0)), new kr("back", new pr.r(0, 0, -1), new pr.r(-1, 0, 0), new pr.r(0, -1, 0))], Sr.MAX_HDRI_VALUE = 4096, Sr.PRESERVE_CLAMPED_COLORS = !1
  },
  54925: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.k,
      g: () => pr.u
    });
    var pr = tr(42811);
    (0, pr.B)()
  },
  40150: (rr, Lr, tr) => {
    function pr() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
        const Lr = 16 * Math.random() | 0;
        return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  55065: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(55057),
      sr = tr(55072);
    class Kr {
      static ExpandRGBDTexture(rr) {
        const Lr = rr._texture;
        if (!Lr || !rr.isRGBD) return;
        const sr = Lr.zB(),
          Kr = sr.getCaps(),
          Cr = Lr.isReady;
        let br = !1;
        Kr.textureHalfFloatRender && Kr.textureHalfFloatLinearFiltering ? (br = !0, Lr.type = 2) : Kr.textureFloatRender && Kr.textureFloatLinearFiltering && (br = !0, Lr.type = 1), br && (Lr.isReady = !1, Lr._isRGBD = !1, Lr.invertY = !1);
        const kr = async () => {
          const Kr = sr.isWebGPU,
            Cr = Kr ? 1 : 0;
          Lr.isReady = !1, Kr ? await tr.e(676).then((() => tr(65619))) : await tr.e(658).then((() => tr(65625)));
          const br = new pr.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sr, !1, void 0, Lr.type, void 0, null, !1, void 0, Cr);
          br.externalTextureSamplerBinding = !0;
          const kr = sr.createRenderTargetTexture(Lr.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Lr.samplingMode,
            type: Lr.type,
            format: 5
          });
          br.onEffectCreatedObservable.addOnce((tr => {
            tr.executeWhenCompiled((() => {
              br.onApply = rr => {
                rr._bindTexture("textureSampler", Lr), rr.setFloat2("scale", 1, 1)
              }, rr.rM()?.postProcessManager.directRender([br], kr, !0), sr.restoreDefaultFramebuffer(), sr._releaseTexture(Lr), br && br.dispose(), kr._swapAndDie(Lr), Lr.isReady = !0
            }))
          }))
        };
        br && (Cr ? kr() : rr.onLoadObservable.addOnce(kr))
      }
      static async EncodeTextureToRGBD(rr, Lr) {
        let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Lr.zB().isWebGPU ? await tr.e(677).then((() => tr(65640))) : await tr.e(659).then((() => tr(65635))), await (0, sr.e)("rgbdEncode", rr, Lr, pr, 1, 5)
      }
    }
  },
  65488: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AsyncLoop: () => pr.d,
      RegisterTools: () => pr.g,
      Tools: () => pr.j,
      className: () => pr.n
    });
    var pr = tr(42866);
    (0, pr.g)()
  },
  55112: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr
    });
    class pr {
      constructor(rr) {
        this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
          workerPromise: Promise.resolve(rr),
          idle: !0
        })))
      }
      dispose() {
        for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
          rr.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(rr) {
        this._executeOnIdleWorker(rr) || this._pendingActions.push(rr)
      }
      _executeOnIdleWorker(rr) {
        for (const Lr of this._workerInfos)
          if (Lr.idle) return this._execute(Lr, rr), !0;
        return !1
      }
      _execute(rr, Lr) {
        rr.idle = !1, rr.workerPromise.then((tr => {
          Lr(tr, (() => {
            const Lr = this._pendingActions.shift();
            Lr ? this._execute(rr, Lr) : rr.idle = !0
          }))
        }))
      }
    }
    class sr extends pr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.DefaultOptions;
        super([]), this._maxWorkers = rr, this._createWorkerAsync = Lr, this._options = tr
      }
      push(rr) {
        if (!this._executeOnIdleWorker(rr))
          if (this._workerInfos.length < this._maxWorkers) {
            const Lr = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Lr), this._execute(Lr, rr)
          } else this._pendingActions.push(rr)
      }
      _execute(rr, Lr) {
        rr.timeoutId && (clearTimeout(rr.timeoutId), delete rr.timeoutId), super._execute(rr, ((tr, pr) => {
          Lr(tr, (() => {
            pr(), rr.idle && (rr.timeoutId = setTimeout((() => {
              rr.workerPromise.then((rr => {
                rr.terminate()
              }));
              const Lr = this._workerInfos.indexOf(rr); - 1 !== Lr && this._workerInfos.splice(Lr, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    sr.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  65518: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AbstractThreeMfSerializer: () => Qb,
      BVHExporter: () => YC,
      ContentTypeFileName: () => Zb,
      DefaultXmlSerializerFormatOptions: () => MC,
      DefaultXmlSerializerNumberOptions: () => XC,
      EXT_lights_area: () => vs,
      EXT_mesh_gpu_instancing: () => Op,
      EXT_texture_avif: () => kC,
      EXT_texture_webp: () => sC,
      GLTF2Export: () => Wp,
      GLTFData: () => Sr,
      GetXmlFieldMeta: () => oC,
      GetXmlName: () => OC,
      IsQualifiedName: () => FC,
      KHR_draco_mesh_compression: () => Up,
      KHR_interactivity: () => Ns,
      KHR_lights_punctual: () => bs,
      KHR_materials_anisotropy: () => cs,
      KHR_materials_clearcoat: () => Es,
      KHR_materials_coat: () => Ts,
      KHR_materials_diffuse_roughness: () => OK,
      KHR_materials_diffuse_transmission: () => ds,
      KHR_materials_dispersion: () => hs,
      KHR_materials_emissive_strength: () => Vs,
      KHR_materials_fuzz: () => BK,
      KHR_materials_ior: () => LK,
      KHR_materials_iridescence: () => KK,
      KHR_materials_openpbr: () => XK,
      KHR_materials_sheen: () => SK,
      KHR_materials_specular: () => vK,
      KHR_materials_transmission: () => gK,
      KHR_materials_unlit: () => HK,
      KHR_materials_volume: () => iK,
      KHR_materials_volume_scatter: () => JK,
      KHR_texture_basisu: () => rC,
      KHR_texture_transform: () => GK,
      Known3mfRelationshipTypes: () => vb,
      KnownI3mfContentType: () => yb,
      Matrix3d: () => lb,
      MatrixFormatter: () => fb,
      ModelFileName: () => ab,
      NumberFormatter: () => GC,
      OBJExport: () => Cr,
      Object3dDirName: () => Bb,
      OpenXmlContentTypesNamespace: () => Rb,
      OpenXmlRelationshipsNamespace: () => Nb,
      RegisterEXT_lights_area: () => xs,
      RegisterEXT_mesh_gpu_instancing: () => dp,
      RegisterEXT_texture_avif: () => RC,
      RegisterEXT_texture_webp: () => CC,
      RegisterKHR_draco_mesh_compression: () => Ls,
      RegisterKHR_interactivity: () => qs,
      RegisterKHR_lights_punctual: () => Ss,
      RegisterKHR_materials_anisotropy: () => fs,
      RegisterKHR_materials_clearcoat: () => Fs,
      RegisterKHR_materials_coat: () => Ps,
      RegisterKHR_materials_diffuse_roughness: () => dK,
      RegisterKHR_materials_diffuse_transmission: () => Xs,
      RegisterKHR_materials_dispersion: () => Gs,
      RegisterKHR_materials_emissive_strength: () => Us,
      RegisterKHR_materials_fuzz: () => eK,
      RegisterKHR_materials_ior: () => pK,
      RegisterKHR_materials_iridescence: () => bK,
      RegisterKHR_materials_openpbr: () => hK,
      RegisterKHR_materials_sheen: () => NK,
      RegisterKHR_materials_specular: () => xK,
      RegisterKHR_materials_transmission: () => lK,
      RegisterKHR_materials_unlit: () => YK,
      RegisterKHR_materials_volume: () => DK,
      RegisterKHR_materials_volume_scatter: () => PK,
      RegisterKHR_texture_basisu: () => tC,
      RegisterKHR_texture_transform: () => VK,
      RelationshipDirName: () => qb,
      RelationshipFileName: () => eb,
      ResolveFormatOptions: () => mC,
      ResolveNumberOptions: () => hC,
      STLExport: () => NC,
      ST_ObjectType: () => Sb,
      ST_Unit: () => kb,
      StringXmlWriter: () => sb,
      ThreeDimModelNamespace: () => Cb,
      ThreeMf: () => Vb,
      ThreeMfBase: () => Ob,
      ThreeMfBaseMaterials: () => ob,
      ThreeMfBuild: () => Ab,
      ThreeMfComponent: () => Pb,
      ThreeMfComponents: () => Wb,
      ThreeMfComponentsBuilder: () => Xb,
      ThreeMfContentType: () => xb,
      ThreeMfContentTypes: () => wb,
      ThreeMfDocument: () => cb,
      ThreeMfDocumentBuilder: () => Gb,
      ThreeMfItem: () => db,
      ThreeMfMaterialBuilder: () => hb,
      ThreeMfMesh: () => ib,
      ThreeMfMeshBuilder: () => Mb,
      ThreeMfMeta: () => Hb,
      ThreeMfMetadataGroup: () => Eb,
      ThreeMfModel: () => ub,
      ThreeMfModelBuilder: () => mb,
      ThreeMfObject: () => Fb,
      ThreeMfObjectBuilder: () => Ib,
      ThreeMfRelationship: () => gb,
      ThreeMfRelationships: () => jb,
      ThreeMfResources: () => Yb,
      ThreeMfSerializer: () => rk,
      ThreeMfSerializerGlobalConfiguration: () => zb,
      ThreeMfTriangle: () => Jb,
      ThreeMfTriangles: () => Tb,
      ThreeMfVertex: () => Db,
      ThreeMfVertices: () => nb,
      ToQualifiedString: () => IC,
      TokenType: () => tb,
      TriangleSetsNamespace: () => bb,
      USDZExportAsync: () => HC,
      Utf8XmlWriterToBytes: () => Kb,
      XmlAttr: () => WC,
      XmlBuilder: () => pb,
      XmlElem: () => PC,
      XmlIgnore: () => JC,
      XmlName: () => TC,
      XmlNameToParts: () => dC,
      XmlSerializer: () => rb,
      _ConvertToGLTFPBRMetallicRoughness: () => ut,
      _SolveMetallic: () => ft,
      __IGLTFExporterExtension: () => br
    });
    var pr = tr(39277),
      sr = tr(65488),
      Kr = tr(43077);
    class Cr {
      static OBJ(rr, Lr, tr, Cr) {
        const br = [];
        let kr = 1,
          Sr = 1;
        Lr && (tr || (tr = "mat"), br.push("mtllib " + tr + ".mtl"));
        for (let Rr = 0; Rr < rr.length; Rr++) {
          const tr = rr[Rr],
            Nr = tr.name || `mesh${Rr}}`;
          br.push(`o ${Nr}`);
          let yr = null;
          if (Cr) {
            const rr = tr.computeWorldMatrix(!0);
            yr = new pr.Matrix, rr.invertToRef(yr), tr.bakeTransformIntoVertices(rr)
          }
          if (Lr) {
            const rr = tr.material;
            rr && br.push("usemtl " + rr.id)
          }
          const qr = tr.geometry;
          if (!qr) {
            sr.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const Br = qr.getVerticesData("position"),
            ar = qr.getVerticesData("normal"),
            er = qr.getVerticesData("uv"),
            Zr = qr.zKr();
          let vr = 0,
            wr = 0;
          if (!Br || !Zr) {
            sr.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const xr = rr[0].rM().useRightHandedSystem ? 1 : -1;
          for (let rr = 0; rr < Br.length; rr += 3) br.push("v " + Br[rr] * xr + " " + Br[rr + 1] + " " + Br[rr + 2]), vr++;
          if (null != ar)
            for (let rr = 0; rr < ar.length; rr += 3) br.push("vn " + ar[rr] * xr + " " + ar[rr + 1] + " " + ar[rr + 2]);
          if (null != er)
            for (let rr = 0; rr < er.length; rr += 2) br.push("vt " + er[rr] + " " + er[rr + 1]), wr++;
          const jr = ["", "", ""],
            gr = (tr.material || tr.rM().defaultMaterial)._getEffectiveOrientation(tr),
            [cr, lr] = gr === Kr.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let rr = 0; rr < Zr.length; rr += 3) {
            const Lr = [String(Zr[rr] + kr), String(Zr[rr + cr] + kr), String(Zr[rr + lr] + kr)],
              tr = [String(Zr[rr] + Sr), String(Zr[rr + cr] + Sr), String(Zr[rr + lr] + Sr)],
              pr = Lr,
              sr = null != er ? tr : jr,
              Kr = null != ar ? Lr : jr;
            br.push("f " + pr[0] + "/" + sr[0] + "/" + Kr[0] + " " + pr[1] + "/" + sr[1] + "/" + Kr[1] + " " + pr[2] + "/" + sr[2] + "/" + Kr[2])
          }
          Cr && yr && tr.bakeTransformIntoVertices(yr), kr += vr, Sr += wr
        }
        return br.join("\n")
      }
      static MTL(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const tr = [],
          pr = rr.material;
        tr.push("newmtl " + Lr), tr.push("  Ns " + pr.specularPower.toFixed(4)), tr.push("  Ni 1.5000"), tr.push("  d " + pr.alpha.toFixed(4)), tr.push("  Tr 0.0000"), tr.push("  Tf 1.0000 1.0000 1.0000"), tr.push("  illum 2"), tr.push("  Ka " + pr.ambientColor.r.toFixed(4) + " " + pr.ambientColor.g.toFixed(4) + " " + pr.ambientColor.b.toFixed(4)), tr.push("  Kd " + pr.diffuseColor.r.toFixed(4) + " " + pr.diffuseColor.g.toFixed(4) + " " + pr.diffuseColor.b.toFixed(4)), tr.push("  Ks " + pr.specularColor.r.toFixed(4) + " " + pr.specularColor.g.toFixed(4) + " " + pr.specularColor.b.toFixed(4)), tr.push("  Ke " + pr.emissiveColor.r.toFixed(4) + " " + pr.emissiveColor.g.toFixed(4) + " " + pr.emissiveColor.b.toFixed(4));
        pr.ambientTexture && tr.push("  map_Ka " + pr.ambientTexture.name), pr.diffuseTexture && tr.push("  map_Kd " + pr.diffuseTexture.name), pr.specularTexture && tr.push("  map_Ks " + pr.specularTexture.name), pr.bumpTexture && tr.push("  map_bump -imfchan z " + pr.bumpTexture.name), pr.opacityTexture && tr.push("  map_d " + pr.opacityTexture.name);
        return tr.join("\n")
      }
    }
    var br = 0,
      kr = tr(54925);
    class Sr {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const rr in this.files) {
          const Lr = this.files[rr],
            tr = new Blob([Lr], {
              type: (0, kr.e)(rr)
            });
          sr.Tools.Download(tr, rr)
        }
      }
    }
    var Rr = tr(43761),
      Nr = tr(43712),
      yr = tr(54913),
      qr = tr(43720),
      Br = tr(42601),
      ar = tr(39303),
      er = tr(39402),
      Zr = tr(39319);
    const vr = Zr.HighestCommonFactor,
      wr = {
        ...Zr,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: vr
      };
    var xr = tr(55072),
      jr = tr(43740),
      gr = tr(54880),
      cr = tr(54882),
      lr = tr(55090);
    (0, lr.RegisterDumpTools)();
    var fr = tr(42778),
      ur = tr(42784),
      Hr = tr(41029),
      Er = tr(42879),
      Yr = tr(43254),
      Fr = tr(55065);
    let ir = 0;
    const nr = (rr, Lr, tr, pr) => {
        if (!rr[tr]) {
          const sr = rr.useDelayedTextureLoading;
          rr.useDelayedTextureLoading = !1;
          const Kr = rr._blockEntityCollection;
          rr._blockEntityCollection = !1;
          const Cr = Yr.f.CreateFromBase64String(Lr, pr + ir++, rr, !0, !1, Yr.f.BILINEAR_SAMPLINGMODE);
          rr._blockEntityCollection = Kr;
          const br = rr.zB().getLoadedTexturesCache(),
            kr = br.indexOf(Cr.getInternalTexture()); - 1 !== kr && br.splice(kr, 1), Cr.isRGBD = !0, Cr.wrapU = Yr.f.CLAMP_ADDRESSMODE, Cr.wrapV = Yr.f.CLAMP_ADDRESSMODE, rr[tr] = Cr, rr.useDelayedTextureLoading = sr, Fr.d.ExpandRGBDTexture(Cr);
          const Sr = rr.zB().VB.add((() => {
            Cr.isRGBD = !0;
            const Lr = rr.onBeforeRenderObservable.add((() => {
              Cr.isReady() && (rr.onBeforeRenderObservable.remove(Lr), Fr.d.ExpandRGBDTexture(Cr))
            }))
          }));
          rr.pM.add((() => {
            rr.zB().VB.remove(Sr)
          }))
        }
        return rr[tr]
      },
      Dr = rr => nr(rr, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Tr = rr => nr(rr, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Jr = rr => nr(rr, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var Wr = tr(42863),
      Pr = tr(39282),
      or = tr(42911),
      Or = tr(43068),
      Ar = tr(43147);
    class dr extends Or.b {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let Ir = (() => {
      var rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr;
      let Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr = Ar.c,
        xr = [],
        jr = [],
        gr = [],
        cr = [],
        lr = [],
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [];
      return rr = class extends wr {
        get useEnergyConservation() {
          return (0, fr.c)(this, Lr, "f")
        }
        set useEnergyConservation(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, fr.c)(this, tr, "f")
        }
        set useSmithVisibilityHeightCorrelated(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get useSphericalHarmonics() {
          return (0, fr.c)(this, pr, "f")
        }
        set useSphericalHarmonics(rr) {
          (0, fr.g)(this, pr, rr, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, fr.c)(this, sr, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(rr) {
          (0, fr.g)(this, sr, rr, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, fr.c)(this, Kr, "f")
        }
        set mixIblRadianceWithIrradiance(rr) {
          (0, fr.g)(this, Kr, rr, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, fr.c)(this, Cr, "f")
        }
        set useLegacySpecularEnergyConservation(rr) {
          (0, fr.g)(this, Cr, rr, "f")
        }
        get baseDiffuseModel() {
          return (0, fr.c)(this, br, "f")
        }
        set baseDiffuseModel(rr) {
          (0, fr.g)(this, br, rr, "f")
        }
        get dielectricSpecularModel() {
          return (0, fr.c)(this, kr, "f")
        }
        set dielectricSpecularModel(rr) {
          (0, fr.g)(this, kr, rr, "f")
        }
        get conductorSpecularModel() {
          return (0, fr.c)(this, Sr, "f")
        }
        set conductorSpecularModel(rr) {
          (0, fr.g)(this, Sr, rr, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Rr) {
          let Nr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Rr, "PBRBRDF", 90, new dr, Nr), this._useEnergyConservation = rr.DEFAULT_USE_ENERGY_CONSERVATION, Lr.set(this, (0, fr.j)(this, xr, rr.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, fr.j)(this, jr), rr.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), tr.set(this, (0, fr.j)(this, gr, rr.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, fr.j)(this, cr), rr.DEFAULT_USE_SPHERICAL_HARMONICS), pr.set(this, (0, fr.j)(this, lr, rr.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, fr.j)(this, Hr), rr.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), sr.set(this, (0, fr.j)(this, Er, rr.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, fr.j)(this, Yr), rr.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Kr.set(this, (0, fr.j)(this, Fr, rr.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, fr.j)(this, ir), rr.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Cr.set(this, (0, fr.j)(this, nr, rr.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, fr.j)(this, Dr), rr.DEFAULT_DIFFUSE_MODEL), br.set(this, (0, fr.j)(this, Tr, rr.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, fr.j)(this, Jr), rr.DEFAULT_DIELECTRIC_SPECULAR_MODEL), kr.set(this, (0, fr.j)(this, Wr, rr.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, fr.j)(this, Pr), rr.DEFAULT_CONDUCTOR_SPECULAR_MODEL), Sr.set(this, (0, fr.j)(this, or, rr.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, fr.j)(this, Or), this._internalMarkAllSubMeshesAsMiscDirty = Rr._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(rr) {
          rr.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, rr.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, rr.SPHERICAL_HARMONICS = this._useSphericalHarmonics, rr.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, rr.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, rr.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, rr.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, rr.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, rr.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, sr = new WeakMap, Kr = new WeakMap, Cr = new WeakMap, br = new WeakMap, kr = new WeakMap, Sr = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(wr[Symbol.metadata] ?? null) : void 0;
        Rr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], Nr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], yr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], qr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], Br = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], ar = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], er = [(0, ur.T)("baseDiffuseModel"), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], Zr = [(0, ur.T)("dielectricSpecularModel"), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], vr = [(0, ur.T)("conductorSpecularModel"), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], (0, fr.h)(rr, null, Rr, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: rr => "useEnergyConservation" in rr,
            get: rr => rr.useEnergyConservation,
            set: (rr, Lr) => {
              rr.useEnergyConservation = Lr
            }
          },
          metadata: Lr
        }, xr, jr), (0, fr.h)(rr, null, Nr, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: rr => "useSmithVisibilityHeightCorrelated" in rr,
            get: rr => rr.useSmithVisibilityHeightCorrelated,
            set: (rr, Lr) => {
              rr.useSmithVisibilityHeightCorrelated = Lr
            }
          },
          metadata: Lr
        }, gr, cr), (0, fr.h)(rr, null, yr, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: rr => "useSphericalHarmonics" in rr,
            get: rr => rr.useSphericalHarmonics,
            set: (rr, Lr) => {
              rr.useSphericalHarmonics = Lr
            }
          },
          metadata: Lr
        }, lr, Hr), (0, fr.h)(rr, null, qr, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: rr => "useSpecularGlossinessInputEnergyConservation" in rr,
            get: rr => rr.useSpecularGlossinessInputEnergyConservation,
            set: (rr, Lr) => {
              rr.useSpecularGlossinessInputEnergyConservation = Lr
            }
          },
          metadata: Lr
        }, Er, Yr), (0, fr.h)(rr, null, Br, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: rr => "mixIblRadianceWithIrradiance" in rr,
            get: rr => rr.mixIblRadianceWithIrradiance,
            set: (rr, Lr) => {
              rr.mixIblRadianceWithIrradiance = Lr
            }
          },
          metadata: Lr
        }, Fr, ir), (0, fr.h)(rr, null, ar, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: rr => "useLegacySpecularEnergyConservation" in rr,
            get: rr => rr.useLegacySpecularEnergyConservation,
            set: (rr, Lr) => {
              rr.useLegacySpecularEnergyConservation = Lr
            }
          },
          metadata: Lr
        }, nr, Dr), (0, fr.h)(rr, null, er, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: rr => "baseDiffuseModel" in rr,
            get: rr => rr.baseDiffuseModel,
            set: (rr, Lr) => {
              rr.baseDiffuseModel = Lr
            }
          },
          metadata: Lr
        }, Tr, Jr), (0, fr.h)(rr, null, Zr, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: rr => "dielectricSpecularModel" in rr,
            get: rr => rr.dielectricSpecularModel,
            set: (rr, Lr) => {
              rr.dielectricSpecularModel = Lr
            }
          },
          metadata: Lr
        }, Wr, Pr), (0, fr.h)(rr, null, vr, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: rr => "conductorSpecularModel" in rr,
            get: rr => rr.conductorSpecularModel,
            set: (rr, Lr) => {
              rr.conductorSpecularModel = Lr
            }
          },
          metadata: Lr
        }, or, Or), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr.DEFAULT_USE_ENERGY_CONSERVATION = !0, rr.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, rr.DEFAULT_USE_SPHERICAL_HARMONICS = !0, rr.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, rr.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, rr.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, rr.DEFAULT_DIFFUSE_MODEL = 0, rr.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, rr.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, rr
    })();
    var Xr = tr(43059),
      Mr = tr(39406),
      hr = tr(43063),
      mr = tr(42884),
      Gr = tr(43131),
      Qr = tr(43126),
      Vr = tr(43135),
      zr = tr(43108);
    class Ur extends Or.b {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let rL = (() => {
      var rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr;
      let Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr = Ar.c,
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [],
        dr = [],
        Ir = [],
        Xr = [],
        hr = [],
        mr = [],
        Gr = [],
        Vr = [],
        rL = [],
        LL = [],
        tL = [],
        pL = [],
        sL = [],
        KL = [],
        CL = [],
        bL = [];
      return rr = class extends lr {
        get isEnabled() {
          return (0, fr.c)(this, Lr, "f")
        }
        set isEnabled(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        get indexOfRefraction() {
          return (0, fr.c)(this, tr, "f")
        }
        set indexOfRefraction(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get texture() {
          return (0, fr.c)(this, pr, "f")
        }
        set texture(rr) {
          (0, fr.g)(this, pr, rr, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, fr.c)(this, sr, "f")
        }
        set useRoughnessFromMainTexture(rr) {
          (0, fr.g)(this, sr, rr, "f")
        }
        get textureRoughness() {
          return (0, fr.c)(this, Kr, "f")
        }
        set textureRoughness(rr) {
          (0, fr.g)(this, Kr, rr, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, fr.c)(this, Cr, "f")
        }
        set remapF0OnInterfaceChange(rr) {
          (0, fr.g)(this, Cr, rr, "f")
        }
        get bumpTexture() {
          return (0, fr.c)(this, br, "f")
        }
        set bumpTexture(rr) {
          (0, fr.g)(this, br, rr, "f")
        }
        get isTintEnabled() {
          return (0, fr.c)(this, kr, "f")
        }
        set isTintEnabled(rr) {
          (0, fr.g)(this, kr, rr, "f")
        }
        get tintTexture() {
          return (0, fr.c)(this, Sr, "f")
        }
        set tintTexture(rr) {
          (0, fr.g)(this, Sr, rr, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Rr) {
          let Nr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Rr, "PBRClearCoat", 100, new Ur, Nr), this._isEnabled = !1, Lr.set(this, (0, fr.j)(this, Hr, !1)), this.intensity = ((0, fr.j)(this, Er), (0, fr.j)(this, Yr, 1)), this.roughness = ((0, fr.j)(this, Fr), (0, fr.j)(this, ir, 0)), this._indexOfRefraction = ((0, fr.j)(this, nr), rr._DefaultIndexOfRefraction), tr.set(this, (0, fr.j)(this, Dr, rr._DefaultIndexOfRefraction)), this._texture = ((0, fr.j)(this, Tr), null), pr.set(this, (0, fr.j)(this, Jr, null)), this._useRoughnessFromMainTexture = ((0, fr.j)(this, Wr), !0), sr.set(this, (0, fr.j)(this, Pr, !0)), this._textureRoughness = ((0, fr.j)(this, or), null), Kr.set(this, (0, fr.j)(this, Or, null)), this._remapF0OnInterfaceChange = ((0, fr.j)(this, dr), !0), Cr.set(this, (0, fr.j)(this, Ir, !0)), this._bumpTexture = ((0, fr.j)(this, Xr), null), br.set(this, (0, fr.j)(this, hr, null)), this._isTintEnabled = ((0, fr.j)(this, mr), !1), kr.set(this, (0, fr.j)(this, Gr, !1)), this.tintColor = ((0, fr.j)(this, Vr), (0, fr.j)(this, rL, Mr.d.White())), this.tintColorAtDistance = ((0, fr.j)(this, LL), (0, fr.j)(this, tL, 1)), this.tintThickness = ((0, fr.j)(this, pL), (0, fr.j)(this, sL, 1)), this._tintTexture = ((0, fr.j)(this, KL), null), Sr.set(this, (0, fr.j)(this, CL, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, fr.j)(this, bL), this._internalMarkAllSubMeshesAsTexturesDirty = Rr._dirtyCallbacks[1]
        }
        isReadyForSubMesh(rr, Lr, tr) {
          if (!this._isEnabled) return !0;
          const pr = this._material._disableBumpMap;
          if (rr._areTexturesDirty && Lr.texturesEnabled) {
            if (this._texture && Qr.b.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Qr.b.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (tr.getCaps().standardDerivatives && this._bumpTexture && Qr.b.ClearCoatBumpTextureEnabled && !pr && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && Qr.b.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Lr, tr) {
          this._isEnabled ? (Lr.CLEARCOAT = !0, Lr.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Lr.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Lr._areTexturesDirty && tr.texturesEnabled && (this._texture && Qr.b.ClearCoatTextureEnabled ? (0, zr.$)(this._texture, Lr, "CLEARCOAT_TEXTURE") : Lr.CLEARCOAT_TEXTURE = !1, this._textureRoughness && Qr.b.ClearCoatTextureEnabled ? (0, zr.$)(this._textureRoughness, Lr, "CLEARCOAT_TEXTURE_ROUGHNESS") : Lr.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && Qr.b.ClearCoatBumpTextureEnabled ? (0, zr.$)(this._bumpTexture, Lr, "CLEARCOAT_BUMP") : Lr.CLEARCOAT_BUMP = !1, Lr.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === rr._DefaultIndexOfRefraction, this._isTintEnabled ? (Lr.CLEARCOAT_TINT = !0, this._tintTexture && Qr.b.ClearCoatTintTextureEnabled ? ((0, zr.$)(this._tintTexture, Lr, "CLEARCOAT_TINT_TEXTURE"), Lr.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Lr.CLEARCOAT_TINT_TEXTURE = !1) : (Lr.CLEARCOAT_TINT = !1, Lr.CLEARCOAT_TINT_TEXTURE = !1))) : (Lr.CLEARCOAT = !1, Lr.CLEARCOAT_TEXTURE = !1, Lr.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Lr.CLEARCOAT_BUMP = !1, Lr.CLEARCOAT_TINT = !1, Lr.CLEARCOAT_TINT_TEXTURE = !1, Lr.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Lr.CLEARCOAT_DEFAULTIOR = !1, Lr.CLEARCOAT_TEXTUREDIRECTUV = 0, Lr.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Lr.CLEARCOAT_BUMPDIRECTUV = 0, Lr.CLEARCOAT_REMAP_F0 = !1, Lr.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Lr.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(rr, Lr, tr, pr) {
          if (!this._isEnabled) return;
          const sr = pr.materialDefines,
            Kr = this._material.isFrozen,
            Cr = this._material._disableBumpMap,
            br = this._material._invertNormalMapX,
            kr = this._material._invertNormalMapY;
          if (!rr.useUbo || !Kr || !rr.isSync) {
            (this._texture || this._textureRoughness) && Qr.b.ClearCoatTextureEnabled && (rr.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, zr.z)(this._texture, rr, "clearCoat"), this._textureRoughness && !sr.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, zr.z)(this._textureRoughness, rr, "clearCoatRoughness")), this._bumpTexture && tr.getCaps().standardDerivatives && Qr.b.ClearCoatTextureEnabled && !Cr && (rr.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, zr.z)(this._bumpTexture, rr, "clearCoatBump"), Lr._mirroredCameraPosition ? rr.updateFloat2("vClearCoatTangentSpaceParams", br ? 1 : -1, kr ? 1 : -1) : rr.updateFloat2("vClearCoatTangentSpaceParams", br ? -1 : 1, kr ? -1 : 1)), this._tintTexture && Qr.b.ClearCoatTintTextureEnabled && (rr.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, zr.z)(this._tintTexture, rr, "clearCoatTint")), rr.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const pr = 1 - this._indexOfRefraction,
              Kr = 1 + this._indexOfRefraction,
              Sr = Math.pow(-pr / Kr, 2),
              Rr = 1 / this._indexOfRefraction;
            rr.updateFloat4("vClearCoatRefractionParams", Sr, Rr, pr, Kr), this._isTintEnabled && (rr.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), rr.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Lr.texturesEnabled && (this._texture && Qr.b.ClearCoatTextureEnabled && rr.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !sr.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && Qr.b.ClearCoatTextureEnabled && rr.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && tr.getCaps().standardDerivatives && Qr.b.ClearCoatBumpTextureEnabled && !Cr && rr.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && Qr.b.ClearCoatTintTextureEnabled && rr.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(rr) {
          return this._texture === rr || (this._textureRoughness === rr || (this._bumpTexture === rr || this._tintTexture === rr))
        }
        getActiveTextures(rr) {
          this._texture && rr.push(this._texture), this._textureRoughness && rr.push(this._textureRoughness), this._bumpTexture && rr.push(this._bumpTexture), this._tintTexture && rr.push(this._tintTexture)
        }
        getAnimatables(rr) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && rr.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && rr.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && rr.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && rr.push(this._tintTexture)
        }
        dispose(rr) {
          rr && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(rr, Lr, tr) {
          return rr.CLEARCOAT_BUMP && Lr.addFallback(tr++, "CLEARCOAT_BUMP"), rr.CLEARCOAT_TINT && Lr.addFallback(tr++, "CLEARCOAT_TINT"), rr.CLEARCOAT && Lr.addFallback(tr++, "CLEARCOAT"), tr
        }
        getSamplers(rr) {
          rr.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, sr = new WeakMap, Kr = new WeakMap, Cr = new WeakMap, br = new WeakMap, kr = new WeakMap, Sr = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(lr[Symbol.metadata] ?? null) : void 0;
        Rr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Nr = [(0, ur.T)()], yr = [(0, ur.T)()], qr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Br = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ar = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], er = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Zr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], vr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], wr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], xr = [(0, ur.o)()], jr = [(0, ur.T)()], gr = [(0, ur.T)()], cr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], (0, fr.h)(rr, null, Rr, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isEnabled" in rr,
            get: rr => rr.isEnabled,
            set: (rr, Lr) => {
              rr.isEnabled = Lr
            }
          },
          metadata: Lr
        }, Hr, Er), (0, fr.h)(rr, null, qr, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: rr => "indexOfRefraction" in rr,
            get: rr => rr.indexOfRefraction,
            set: (rr, Lr) => {
              rr.indexOfRefraction = Lr
            }
          },
          metadata: Lr
        }, Dr, Tr), (0, fr.h)(rr, null, Br, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: rr => "texture" in rr,
            get: rr => rr.texture,
            set: (rr, Lr) => {
              rr.texture = Lr
            }
          },
          metadata: Lr
        }, Jr, Wr), (0, fr.h)(rr, null, ar, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "useRoughnessFromMainTexture" in rr,
            get: rr => rr.useRoughnessFromMainTexture,
            set: (rr, Lr) => {
              rr.useRoughnessFromMainTexture = Lr
            }
          },
          metadata: Lr
        }, Pr, or), (0, fr.h)(rr, null, er, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: rr => "textureRoughness" in rr,
            get: rr => rr.textureRoughness,
            set: (rr, Lr) => {
              rr.textureRoughness = Lr
            }
          },
          metadata: Lr
        }, Or, dr), (0, fr.h)(rr, null, Zr, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: rr => "remapF0OnInterfaceChange" in rr,
            get: rr => rr.remapF0OnInterfaceChange,
            set: (rr, Lr) => {
              rr.remapF0OnInterfaceChange = Lr
            }
          },
          metadata: Lr
        }, Ir, Xr), (0, fr.h)(rr, null, vr, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "bumpTexture" in rr,
            get: rr => rr.bumpTexture,
            set: (rr, Lr) => {
              rr.bumpTexture = Lr
            }
          },
          metadata: Lr
        }, hr, mr), (0, fr.h)(rr, null, wr, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isTintEnabled" in rr,
            get: rr => rr.isTintEnabled,
            set: (rr, Lr) => {
              rr.isTintEnabled = Lr
            }
          },
          metadata: Lr
        }, Gr, Vr), (0, fr.h)(rr, null, cr, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "tintTexture" in rr,
            get: rr => rr.tintTexture,
            set: (rr, Lr) => {
              rr.tintTexture = Lr
            }
          },
          metadata: Lr
        }, CL, bL), (0, fr.h)(null, null, Nr, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "intensity" in rr,
            get: rr => rr.intensity,
            set: (rr, Lr) => {
              rr.intensity = Lr
            }
          },
          metadata: Lr
        }, Yr, Fr), (0, fr.h)(null, null, yr, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: rr => "roughness" in rr,
            get: rr => rr.roughness,
            set: (rr, Lr) => {
              rr.roughness = Lr
            }
          },
          metadata: Lr
        }, ir, nr), (0, fr.h)(null, null, xr, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "tintColor" in rr,
            get: rr => rr.tintColor,
            set: (rr, Lr) => {
              rr.tintColor = Lr
            }
          },
          metadata: Lr
        }, rL, LL), (0, fr.h)(null, null, jr, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: rr => "tintColorAtDistance" in rr,
            get: rr => rr.tintColorAtDistance,
            set: (rr, Lr) => {
              rr.tintColorAtDistance = Lr
            }
          },
          metadata: Lr
        }, tL, pL), (0, fr.h)(null, null, gr, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: rr => "tintThickness" in rr,
            get: rr => rr.tintThickness,
            set: (rr, Lr) => {
              rr.tintThickness = Lr
            }
          },
          metadata: Lr
        }, sL, KL), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr._DefaultIndexOfRefraction = 1.5, rr
    })();
    class LL extends Or.b {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let tL = (() => {
      var rr, Lr, tr, pr;
      let sr, Kr, Cr, br, kr, Sr, Rr, Nr = Ar.c,
        yr = [],
        qr = [],
        Br = [],
        ar = [],
        er = [],
        Zr = [],
        vr = [],
        wr = [],
        xr = [],
        jr = [],
        gr = [],
        cr = [],
        lr = [],
        Hr = [];
      return rr = class extends Nr {
        get isEnabled() {
          return (0, fr.c)(this, Lr, "f")
        }
        set isEnabled(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        get texture() {
          return (0, fr.c)(this, tr, "f")
        }
        set texture(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get thicknessTexture() {
          return (0, fr.c)(this, pr, "f")
        }
        set thicknessTexture(rr) {
          (0, fr.g)(this, pr, rr, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(sr) {
          let Kr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(sr, "PBRIridescence", 110, new LL, Kr), this._isEnabled = !1, Lr.set(this, (0, fr.j)(this, yr, !1)), this.intensity = ((0, fr.j)(this, qr), (0, fr.j)(this, Br, 1)), this.minimumThickness = ((0, fr.j)(this, ar), (0, fr.j)(this, er, rr._DefaultMinimumThickness)), this.maximumThickness = ((0, fr.j)(this, Zr), (0, fr.j)(this, vr, rr._DefaultMaximumThickness)), this.indexOfRefraction = ((0, fr.j)(this, wr), (0, fr.j)(this, xr, rr._DefaultIndexOfRefraction)), this._texture = ((0, fr.j)(this, jr), null), tr.set(this, (0, fr.j)(this, gr, null)), this._thicknessTexture = ((0, fr.j)(this, cr), null), pr.set(this, (0, fr.j)(this, lr, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, fr.j)(this, Hr), this._internalMarkAllSubMeshesAsTexturesDirty = sr._dirtyCallbacks[1]
        }
        isReadyForSubMesh(rr, Lr) {
          if (!this._isEnabled) return !0;
          if (rr._areTexturesDirty && Lr.texturesEnabled) {
            if (this._texture && Qr.b.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && Qr.b.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(rr, Lr) {
          this._isEnabled ? (rr.IRIDESCENCE = !0, rr._areTexturesDirty && Lr.texturesEnabled && (this._texture && Qr.b.IridescenceTextureEnabled ? (0, zr.$)(this._texture, rr, "IRIDESCENCE_TEXTURE") : rr.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && Qr.b.IridescenceTextureEnabled ? (0, zr.$)(this._thicknessTexture, rr, "IRIDESCENCE_THICKNESS_TEXTURE") : rr.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (rr.IRIDESCENCE = !1, rr.IRIDESCENCE_TEXTURE = !1, rr.IRIDESCENCE_THICKNESS_TEXTURE = !1, rr.IRIDESCENCE_TEXTUREDIRECTUV = 0, rr.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(rr, Lr) {
          if (!this._isEnabled) return;
          const tr = this._material.isFrozen;
          rr.useUbo && tr && rr.isSync || ((this._texture || this._thicknessTexture) && Qr.b.IridescenceTextureEnabled && (rr.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, zr.z)(this._texture, rr, "iridescence"), this._thicknessTexture && (0, zr.z)(this._thicknessTexture, rr, "iridescenceThickness")), rr.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Lr.texturesEnabled && (this._texture && Qr.b.IridescenceTextureEnabled && rr.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && Qr.b.IridescenceTextureEnabled && rr.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(rr) {
          return this._texture === rr || this._thicknessTexture === rr
        }
        getActiveTextures(rr) {
          this._texture && rr.push(this._texture), this._thicknessTexture && rr.push(this._thicknessTexture)
        }
        getAnimatables(rr) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && rr.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && rr.push(this._thicknessTexture)
        }
        dispose(rr) {
          rr && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(rr, Lr, tr) {
          return rr.IRIDESCENCE && Lr.addFallback(tr++, "IRIDESCENCE"), tr
        }
        getSamplers(rr) {
          rr.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Nr[Symbol.metadata] ?? null) : void 0;
        sr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Kr = [(0, ur.T)()], Cr = [(0, ur.T)()], br = [(0, ur.T)()], kr = [(0, ur.T)()], Sr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Rr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], (0, fr.h)(rr, null, sr, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isEnabled" in rr,
            get: rr => rr.isEnabled,
            set: (rr, Lr) => {
              rr.isEnabled = Lr
            }
          },
          metadata: Lr
        }, yr, qr), (0, fr.h)(rr, null, Sr, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: rr => "texture" in rr,
            get: rr => rr.texture,
            set: (rr, Lr) => {
              rr.texture = Lr
            }
          },
          metadata: Lr
        }, gr, cr), (0, fr.h)(rr, null, Rr, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "thicknessTexture" in rr,
            get: rr => rr.thicknessTexture,
            set: (rr, Lr) => {
              rr.thicknessTexture = Lr
            }
          },
          metadata: Lr
        }, lr, Hr), (0, fr.h)(null, null, Kr, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "intensity" in rr,
            get: rr => rr.intensity,
            set: (rr, Lr) => {
              rr.intensity = Lr
            }
          },
          metadata: Lr
        }, Br, ar), (0, fr.h)(null, null, Cr, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: rr => "minimumThickness" in rr,
            get: rr => rr.minimumThickness,
            set: (rr, Lr) => {
              rr.minimumThickness = Lr
            }
          },
          metadata: Lr
        }, er, Zr), (0, fr.h)(null, null, br, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: rr => "maximumThickness" in rr,
            get: rr => rr.maximumThickness,
            set: (rr, Lr) => {
              rr.maximumThickness = Lr
            }
          },
          metadata: Lr
        }, vr, wr), (0, fr.h)(null, null, kr, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: rr => "indexOfRefraction" in rr,
            get: rr => rr.indexOfRefraction,
            set: (rr, Lr) => {
              rr.indexOfRefraction = Lr
            }
          },
          metadata: Lr
        }, xr, jr), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr._DefaultMinimumThickness = 100, rr._DefaultMaximumThickness = 400, rr._DefaultIndexOfRefraction = 1.3, rr
    })();
    class pL extends Or.b {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let sL = (() => {
      var rr, Lr, tr, pr;
      let sr, Kr, Cr, br, kr, Sr = Ar.c,
        Rr = [],
        Nr = [],
        yr = [],
        qr = [],
        Br = [],
        ar = [],
        er = [],
        Zr = [],
        vr = [],
        wr = [];
      return rr = class extends Sr {
        get isEnabled() {
          return (0, fr.c)(this, Lr, "f")
        }
        set isEnabled(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        set angle(rr) {
          this.direction.x = Math.cos(rr), this.direction.y = Math.sin(rr)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, fr.c)(this, tr, "f")
        }
        set texture(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get legacy() {
          return (0, fr.c)(this, pr, "f")
        }
        set legacy(rr) {
          (0, fr.g)(this, pr, rr, "f")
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
        constructor(rr) {
          let sr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(rr, "PBRAnisotropic", 110, new pL, sr), this._isEnabled = !1, Lr.set(this, (0, fr.j)(this, Rr, !1)), this.intensity = ((0, fr.j)(this, Nr), (0, fr.j)(this, yr, 1)), this.direction = ((0, fr.j)(this, qr), (0, fr.j)(this, Br, new Pr.n(1, 0))), this._texture = ((0, fr.j)(this, ar), null), tr.set(this, (0, fr.j)(this, er, null)), this._legacy = ((0, fr.j)(this, Zr), !1), pr.set(this, (0, fr.j)(this, vr, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, fr.j)(this, wr), this._internalMarkAllSubMeshesAsTexturesDirty = rr._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = rr._dirtyCallbacks[16]
        }
        isReadyForSubMesh(rr, Lr) {
          return !this._isEnabled || !(rr._areTexturesDirty && Lr.texturesEnabled && this._texture && Qr.b.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(rr, Lr, tr) {
          this._isEnabled ? (rr.ANISOTROPIC = this._isEnabled, this._isEnabled && !tr.isVerticesDataPresent(or.m.TangentKind) && (rr._needUVs = !0, rr.MAINUV1 = !0), rr._areTexturesDirty && Lr.texturesEnabled && (this._texture && Qr.b.AnisotropicTextureEnabled ? (0, zr.$)(this._texture, rr, "ANISOTROPIC_TEXTURE") : rr.ANISOTROPIC_TEXTURE = !1), rr._areMiscDirty && (rr.ANISOTROPIC_LEGACY = this._legacy)) : (rr.ANISOTROPIC = !1, rr.ANISOTROPIC_TEXTURE = !1, rr.ANISOTROPIC_TEXTUREDIRECTUV = 0, rr.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(rr, Lr) {
          if (!this._isEnabled) return;
          const tr = this._material.isFrozen;
          rr.useUbo && tr && rr.isSync || (this._texture && Qr.b.AnisotropicTextureEnabled && (rr.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, zr.z)(this._texture, rr, "anisotropy")), rr.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Lr.texturesEnabled && this._texture && Qr.b.AnisotropicTextureEnabled && rr.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(rr) {
          return this._texture === rr
        }
        getActiveTextures(rr) {
          this._texture && rr.push(this._texture)
        }
        getAnimatables(rr) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && rr.push(this._texture)
        }
        dispose(rr) {
          rr && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(rr, Lr, tr) {
          return rr.ANISOTROPIC && Lr.addFallback(tr++, "ANISOTROPIC"), tr
        }
        getSamplers(rr) {
          rr.push("anisotropySampler")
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
        parse(rr, Lr, tr) {
          super.parse(rr, Lr, tr), void 0 === rr.legacy && (this.legacy = !0)
        }
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sr[Symbol.metadata] ?? null) : void 0;
        sr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Kr = [(0, ur.T)()], Cr = [(0, ur.L)()], br = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], kr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], (0, fr.h)(rr, null, sr, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isEnabled" in rr,
            get: rr => rr.isEnabled,
            set: (rr, Lr) => {
              rr.isEnabled = Lr
            }
          },
          metadata: Lr
        }, Rr, Nr), (0, fr.h)(rr, null, br, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: rr => "texture" in rr,
            get: rr => rr.texture,
            set: (rr, Lr) => {
              rr.texture = Lr
            }
          },
          metadata: Lr
        }, er, Zr), (0, fr.h)(rr, null, kr, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: rr => "legacy" in rr,
            get: rr => rr.legacy,
            set: (rr, Lr) => {
              rr.legacy = Lr
            }
          },
          metadata: Lr
        }, vr, wr), (0, fr.h)(null, null, Kr, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "intensity" in rr,
            get: rr => rr.intensity,
            set: (rr, Lr) => {
              rr.intensity = Lr
            }
          },
          metadata: Lr
        }, yr, qr), (0, fr.h)(null, null, Cr, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: rr => "direction" in rr,
            get: rr => rr.direction,
            set: (rr, Lr) => {
              rr.direction = Lr
            }
          },
          metadata: Lr
        }, Br, ar), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr
    })();
    class KL extends Or.b {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let CL = (() => {
      var rr, Lr, tr, pr, sr, Kr, Cr, br;
      let kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr = Ar.c,
        vr = [],
        wr = [],
        xr = [],
        jr = [],
        gr = [],
        cr = [],
        lr = [],
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [];
      return rr = class extends Zr {
        get isEnabled() {
          return (0, fr.c)(this, Lr, "f")
        }
        set isEnabled(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, fr.c)(this, tr, "f")
        }
        set linkSheenWithAlbedo(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get texture() {
          return (0, fr.c)(this, pr, "f")
        }
        set texture(rr) {
          (0, fr.g)(this, pr, rr, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, fr.c)(this, sr, "f")
        }
        set useRoughnessFromMainTexture(rr) {
          (0, fr.g)(this, sr, rr, "f")
        }
        get roughness() {
          return (0, fr.c)(this, Kr, "f")
        }
        set roughness(rr) {
          (0, fr.g)(this, Kr, rr, "f")
        }
        get textureRoughness() {
          return (0, fr.c)(this, Cr, "f")
        }
        set textureRoughness(rr) {
          (0, fr.g)(this, Cr, rr, "f")
        }
        get albedoScaling() {
          return (0, fr.c)(this, br, "f")
        }
        set albedoScaling(rr) {
          (0, fr.g)(this, br, rr, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(rr) {
          let kr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(rr, "Sheen", 120, new KL, kr), this._isEnabled = !1, Lr.set(this, (0, fr.j)(this, vr, !1)), this._linkSheenWithAlbedo = ((0, fr.j)(this, wr), !1), tr.set(this, (0, fr.j)(this, xr, !1)), this.intensity = ((0, fr.j)(this, jr), (0, fr.j)(this, gr, 1)), this.color = ((0, fr.j)(this, cr), (0, fr.j)(this, lr, Mr.d.White())), this._texture = ((0, fr.j)(this, Hr), null), pr.set(this, (0, fr.j)(this, Er, null)), this._useRoughnessFromMainTexture = ((0, fr.j)(this, Yr), !0), sr.set(this, (0, fr.j)(this, Fr, !0)), this._roughness = ((0, fr.j)(this, ir), null), Kr.set(this, (0, fr.j)(this, nr, null)), this._textureRoughness = ((0, fr.j)(this, Dr), null), Cr.set(this, (0, fr.j)(this, Tr, null)), this._albedoScaling = ((0, fr.j)(this, Jr), !1), br.set(this, (0, fr.j)(this, Wr, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, fr.j)(this, Pr), this._internalMarkAllSubMeshesAsTexturesDirty = rr._dirtyCallbacks[1]
        }
        isReadyForSubMesh(rr, Lr) {
          if (!this._isEnabled) return !0;
          if (rr._areTexturesDirty && Lr.texturesEnabled) {
            if (this._texture && Qr.b.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Qr.b.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(rr, Lr) {
          this._isEnabled ? (rr.SHEEN = !0, rr.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, rr.SHEEN_ROUGHNESS = null !== this._roughness, rr.SHEEN_ALBEDOSCALING = this._albedoScaling, rr.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, rr._areTexturesDirty && Lr.texturesEnabled && (this._texture && Qr.b.SheenTextureEnabled ? ((0, zr.$)(this._texture, rr, "SHEEN_TEXTURE"), rr.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : rr.SHEEN_TEXTURE = !1, this._textureRoughness && Qr.b.SheenTextureEnabled ? (0, zr.$)(this._textureRoughness, rr, "SHEEN_TEXTURE_ROUGHNESS") : rr.SHEEN_TEXTURE_ROUGHNESS = !1)) : (rr.SHEEN = !1, rr.SHEEN_TEXTURE = !1, rr.SHEEN_TEXTURE_ROUGHNESS = !1, rr.SHEEN_LINKWITHALBEDO = !1, rr.SHEEN_ROUGHNESS = !1, rr.SHEEN_ALBEDOSCALING = !1, rr.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, rr.SHEEN_GAMMATEXTURE = !1, rr.SHEEN_TEXTUREDIRECTUV = 0, rr.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(rr, Lr, tr, pr) {
          if (!this._isEnabled) return;
          const sr = pr.materialDefines,
            Kr = this._material.isFrozen;
          rr.useUbo && Kr && rr.isSync || ((this._texture || this._textureRoughness) && Qr.b.SheenTextureEnabled && (rr.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, zr.z)(this._texture, rr, "sheen"), this._textureRoughness && !sr.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, zr.z)(this._textureRoughness, rr, "sheenRoughness")), rr.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && rr.updateFloat("vSheenRoughness", this._roughness)), Lr.texturesEnabled && (this._texture && Qr.b.SheenTextureEnabled && rr.setTexture("sheenSampler", this._texture), this._textureRoughness && !sr.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && Qr.b.SheenTextureEnabled && rr.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(rr) {
          return this._texture === rr || this._textureRoughness === rr
        }
        getActiveTextures(rr) {
          this._texture && rr.push(this._texture), this._textureRoughness && rr.push(this._textureRoughness)
        }
        getAnimatables(rr) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && rr.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && rr.push(this._textureRoughness)
        }
        dispose(rr) {
          rr && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(rr, Lr, tr) {
          return rr.SHEEN && Lr.addFallback(tr++, "SHEEN"), tr
        }
        getSamplers(rr) {
          rr.push("sheenSampler", "sheenRoughnessSampler")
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
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, sr = new WeakMap, Kr = new WeakMap, Cr = new WeakMap, br = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zr[Symbol.metadata] ?? null) : void 0;
        kr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Sr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Rr = [(0, ur.T)()], Nr = [(0, ur.o)()], yr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], qr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Br = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ar = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], er = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], (0, fr.h)(rr, null, kr, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isEnabled" in rr,
            get: rr => rr.isEnabled,
            set: (rr, Lr) => {
              rr.isEnabled = Lr
            }
          },
          metadata: Lr
        }, vr, wr), (0, fr.h)(rr, null, Sr, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: rr => "linkSheenWithAlbedo" in rr,
            get: rr => rr.linkSheenWithAlbedo,
            set: (rr, Lr) => {
              rr.linkSheenWithAlbedo = Lr
            }
          },
          metadata: Lr
        }, xr, jr), (0, fr.h)(rr, null, yr, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: rr => "texture" in rr,
            get: rr => rr.texture,
            set: (rr, Lr) => {
              rr.texture = Lr
            }
          },
          metadata: Lr
        }, Er, Yr), (0, fr.h)(rr, null, qr, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "useRoughnessFromMainTexture" in rr,
            get: rr => rr.useRoughnessFromMainTexture,
            set: (rr, Lr) => {
              rr.useRoughnessFromMainTexture = Lr
            }
          },
          metadata: Lr
        }, Fr, ir), (0, fr.h)(rr, null, Br, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: rr => "roughness" in rr,
            get: rr => rr.roughness,
            set: (rr, Lr) => {
              rr.roughness = Lr
            }
          },
          metadata: Lr
        }, nr, Dr), (0, fr.h)(rr, null, ar, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: rr => "textureRoughness" in rr,
            get: rr => rr.textureRoughness,
            set: (rr, Lr) => {
              rr.textureRoughness = Lr
            }
          },
          metadata: Lr
        }, Tr, Jr), (0, fr.h)(rr, null, er, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: rr => "albedoScaling" in rr,
            get: rr => rr.albedoScaling,
            set: (rr, Lr) => {
              rr.albedoScaling = Lr
            }
          },
          metadata: Lr
        }, Wr, Pr), (0, fr.h)(null, null, Rr, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "intensity" in rr,
            get: rr => rr.intensity,
            set: (rr, Lr) => {
              rr.intensity = Lr
            }
          },
          metadata: Lr
        }, gr, cr), (0, fr.h)(null, null, Nr, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: rr => "color" in rr,
            get: rr => rr.color,
            set: (rr, Lr) => {
              rr.color = Lr
            }
          },
          metadata: Lr
        }, lr, Hr), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr
    })();
    class bL extends Or.b {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let kL = (() => {
      var rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er;
      let Zr, vr, wr, xr, jr, gr, cr, lr, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, or, Or, dr, Ir, Xr, hr, mr, Gr, Vr, Ur, rL, LL, tL = Ar.c,
        pL = [],
        sL = [],
        KL = [],
        CL = [],
        kL = [],
        SL = [],
        RL = [],
        NL = [],
        yL = [],
        qL = [],
        BL = [],
        aL = [],
        eL = [],
        ZL = [],
        vL = [],
        wL = [],
        xL = [],
        jL = [],
        gL = [],
        cL = [],
        lL = [],
        fL = [],
        uL = [],
        HL = [],
        EL = [],
        YL = [],
        FL = [],
        iL = [],
        nL = [],
        DL = [],
        TL = [],
        JL = [],
        WL = [],
        PL = [],
        oL = [],
        OL = [],
        AL = [],
        dL = [],
        IL = [],
        XL = [],
        ML = [],
        hL = [],
        mL = [],
        GL = [],
        QL = [],
        VL = [],
        zL = [],
        UL = [],
        rt = [],
        Lt = [],
        tt = [],
        pt = [],
        st = [],
        Kt = [],
        Ct = [],
        bt = [],
        kt = [],
        St = [],
        Rt = [],
        Nt = [];
      return rr = class extends tL {
        get isRefractionEnabled() {
          return (0, fr.c)(this, Lr, "f")
        }
        set isRefractionEnabled(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        get isTranslucencyEnabled() {
          return (0, fr.c)(this, tr, "f")
        }
        set isTranslucencyEnabled(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get isDispersionEnabled() {
          return (0, fr.c)(this, pr, "f")
        }
        set isDispersionEnabled(rr) {
          (0, fr.g)(this, pr, rr, "f")
        }
        get isScatteringEnabled() {
          return (0, fr.c)(this, sr, "f")
        }
        set isScatteringEnabled(rr) {
          (0, fr.g)(this, sr, rr, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(rr) {
          this._scene.enableSubSurfaceForPrePass() && rr && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(rr))
        }
        get useAlbedoToTintRefraction() {
          return (0, fr.c)(this, Kr, "f")
        }
        set useAlbedoToTintRefraction(rr) {
          (0, fr.g)(this, Kr, rr, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, fr.c)(this, Cr, "f")
        }
        set useAlbedoToTintTranslucency(rr) {
          (0, fr.g)(this, Cr, rr, "f")
        }
        get thicknessTexture() {
          return (0, fr.c)(this, br, "f")
        }
        set thicknessTexture(rr) {
          (0, fr.g)(this, br, rr, "f")
        }
        get refractionTexture() {
          return (0, fr.c)(this, kr, "f")
        }
        set refractionTexture(rr) {
          (0, fr.g)(this, kr, rr, "f")
        }
        get indexOfRefraction() {
          return (0, fr.c)(this, Sr, "f")
        }
        set indexOfRefraction(rr) {
          (0, fr.g)(this, Sr, rr, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(rr) {
          const Lr = rr >= 1 ? rr : -1;
          this._volumeIndexOfRefraction !== Lr && (this._volumeIndexOfRefraction = Lr, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, fr.c)(this, Rr, "f")
        }
        set invertRefractionY(rr) {
          (0, fr.g)(this, Rr, rr, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, fr.c)(this, Nr, "f")
        }
        set linkRefractionWithTransparency(rr) {
          (0, fr.g)(this, Nr, rr, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, fr.c)(this, yr, "f")
        }
        set useMaskFromThicknessTexture(rr) {
          (0, fr.g)(this, yr, rr, "f")
        }
        get refractionIntensityTexture() {
          return (0, fr.c)(this, qr, "f")
        }
        set refractionIntensityTexture(rr) {
          (0, fr.g)(this, qr, rr, "f")
        }
        get translucencyIntensityTexture() {
          return (0, fr.c)(this, Br, "f")
        }
        set translucencyIntensityTexture(rr) {
          (0, fr.g)(this, Br, rr, "f")
        }
        get translucencyColorTexture() {
          return (0, fr.c)(this, ar, "f")
        }
        set translucencyColorTexture(rr) {
          (0, fr.g)(this, ar, rr, "f")
        }
        get useGltfStyleTextures() {
          return (0, fr.c)(this, er, "f")
        }
        set useGltfStyleTextures(rr) {
          (0, fr.g)(this, er, rr, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(rr) {
          this.legacyTranslucency = rr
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
        constructor(Zr) {
          let vr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Zr, "PBRSubSurface", 130, new bL, vr), this._isRefractionEnabled = !1, Lr.set(this, (0, fr.j)(this, pL, !1)), this._isTranslucencyEnabled = ((0, fr.j)(this, sL), !1), tr.set(this, (0, fr.j)(this, KL, !1)), this._isDispersionEnabled = ((0, fr.j)(this, CL), !1), pr.set(this, (0, fr.j)(this, kL, !1)), this._isScatteringEnabled = ((0, fr.j)(this, SL), !1), sr.set(this, (0, fr.j)(this, RL, !1)), this._scatteringDiffusionProfileIndex = ((0, fr.j)(this, NL), (0, fr.j)(this, yL, 0)), this.refractionIntensity = ((0, fr.j)(this, qL), (0, fr.j)(this, BL, 1)), this.translucencyIntensity = ((0, fr.j)(this, aL), (0, fr.j)(this, eL, 1)), this._useAlbedoToTintRefraction = ((0, fr.j)(this, ZL), !1), Kr.set(this, (0, fr.j)(this, vL, !1)), this._useAlbedoToTintTranslucency = ((0, fr.j)(this, wL), !1), Cr.set(this, (0, fr.j)(this, xL, !1)), this._thicknessTexture = ((0, fr.j)(this, jL), null), br.set(this, (0, fr.j)(this, gL, null)), this._refractionTexture = ((0, fr.j)(this, cL), null), kr.set(this, (0, fr.j)(this, lL, null)), this._indexOfRefraction = ((0, fr.j)(this, fL), 1.5), Sr.set(this, (0, fr.j)(this, uL, 1.5)), this._volumeIndexOfRefraction = ((0, fr.j)(this, HL), (0, fr.j)(this, EL, -1)), this._invertRefractionY = ((0, fr.j)(this, YL), !1), Rr.set(this, (0, fr.j)(this, FL, !1)), this._linkRefractionWithTransparency = ((0, fr.j)(this, iL), !1), Nr.set(this, (0, fr.j)(this, nL, !1)), this.minimumThickness = ((0, fr.j)(this, DL), (0, fr.j)(this, TL, 0)), this.maximumThickness = ((0, fr.j)(this, JL), (0, fr.j)(this, WL, 1)), this.useThicknessAsDepth = ((0, fr.j)(this, PL), (0, fr.j)(this, oL, !1)), this.tintColor = ((0, fr.j)(this, OL), (0, fr.j)(this, AL, Mr.d.White())), this.tintColorAtDistance = ((0, fr.j)(this, dL), (0, fr.j)(this, IL, 1)), this.dispersion = ((0, fr.j)(this, XL), (0, fr.j)(this, ML, 0)), this.diffusionDistance = ((0, fr.j)(this, hL), (0, fr.j)(this, mL, Mr.d.White())), this._useMaskFromThicknessTexture = ((0, fr.j)(this, GL), !1), yr.set(this, (0, fr.j)(this, QL, !1)), this._refractionIntensityTexture = ((0, fr.j)(this, VL), null), qr.set(this, (0, fr.j)(this, zL, null)), this._translucencyIntensityTexture = ((0, fr.j)(this, UL), null), Br.set(this, (0, fr.j)(this, rt, null)), this.translucencyColor = ((0, fr.j)(this, Lt), (0, fr.j)(this, tt, null)), this._translucencyColorTexture = ((0, fr.j)(this, pt), null), ar.set(this, (0, fr.j)(this, st, null)), this._useGltfStyleTextures = ((0, fr.j)(this, Kt), !0), er.set(this, (0, fr.j)(this, Ct, !0)), this.applyAlbedoAfterSubSurface = ((0, fr.j)(this, bt), (0, fr.j)(this, kt, rr.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, fr.j)(this, St), (0, fr.j)(this, Rt, rr.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, fr.j)(this, Nt), this._scene = Zr.rM(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Zr._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Zr._dirtyCallbacks[32]
        }
        isReadyForSubMesh(rr, Lr) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (rr._areTexturesDirty && Lr.texturesEnabled) {
            if (this._thicknessTexture && Qr.b.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && Qr.b.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && Qr.b.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && Qr.b.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const rr = this._getRefractionTexture(Lr);
            if (rr && Qr.b.RefractionTextureEnabled && !rr.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(rr, Lr) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return rr.SUBSURFACE = !1, rr.SS_DISPERSION = !1, rr.SS_TRANSLUCENCY = !1, rr.SS_SCATTERING = !1, rr.SS_REFRACTION = !1, rr.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, rr.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, rr.SS_THICKNESSANDMASK_TEXTURE = !1, rr.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, rr.SS_HAS_THICKNESS = !1, rr.SS_REFRACTIONINTENSITY_TEXTURE = !1, rr.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, rr.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, rr.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, rr.SS_REFRACTIONMAP_3D = !1, rr.SS_REFRACTIONMAP_OPPOSITEZ = !1, rr.SS_LODINREFRACTIONALPHA = !1, rr.SS_GAMMAREFRACTION = !1, rr.SS_RGBDREFRACTION = !1, rr.SS_LINEARSPECULARREFRACTION = !1, rr.SS_LINKREFRACTIONTOTRANSPARENCY = !1, rr.SS_ALBEDOFORREFRACTIONTINT = !1, rr.SS_ALBEDOFORTRANSLUCENCYTINT = !1, rr.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, rr.SS_USE_THICKNESS_AS_DEPTH = !1, rr.SS_USE_GLTF_TEXTURES = !1, rr.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, rr.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, rr.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(rr.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (rr._areTexturesDirty) {
            if (rr.SUBSURFACE = !0, rr.SS_DISPERSION = this._isDispersionEnabled, rr.SS_TRANSLUCENCY = this._isTranslucencyEnabled, rr.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, rr.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, rr.SS_SCATTERING = this._isScatteringEnabled, rr.SS_THICKNESSANDMASK_TEXTURE = !1, rr.SS_REFRACTIONINTENSITY_TEXTURE = !1, rr.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, rr.SS_HAS_THICKNESS = !1, rr.SS_USE_GLTF_TEXTURES = !1, rr.SS_REFRACTION = !1, rr.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, rr.SS_REFRACTIONMAP_3D = !1, rr.SS_GAMMAREFRACTION = !1, rr.SS_RGBDREFRACTION = !1, rr.SS_LINEARSPECULARREFRACTION = !1, rr.SS_REFRACTIONMAP_OPPOSITEZ = !1, rr.SS_LODINREFRACTIONALPHA = !1, rr.SS_LINKREFRACTIONTOTRANSPARENCY = !1, rr.SS_ALBEDOFORREFRACTIONTINT = !1, rr.SS_ALBEDOFORTRANSLUCENCYTINT = !1, rr.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, rr.SS_USE_THICKNESS_AS_DEPTH = !1, rr.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, rr.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, rr._areTexturesDirty && Lr.texturesEnabled && (this._thicknessTexture && Qr.b.ThicknessTextureEnabled && (0, zr.$)(this._thicknessTexture, rr, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && Qr.b.RefractionIntensityTextureEnabled && (0, zr.$)(this._refractionIntensityTexture, rr, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && Qr.b.TranslucencyIntensityTextureEnabled && (0, zr.$)(this._translucencyIntensityTexture, rr, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && Qr.b.TranslucencyColorTextureEnabled && ((0, zr.$)(this._translucencyColorTexture, rr, "SS_TRANSLUCENCYCOLOR_TEXTURE"), rr.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), rr.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, rr.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, rr.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, rr.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Lr.texturesEnabled) {
              const tr = this._getRefractionTexture(Lr);
              tr && Qr.b.RefractionTextureEnabled && (rr.SS_REFRACTION = !0, rr.SS_REFRACTIONMAP_3D = tr.isCube, rr.SS_GAMMAREFRACTION = tr.gammaSpace, rr.SS_RGBDREFRACTION = tr.isRGBD, rr.SS_LINEARSPECULARREFRACTION = tr.linearSpecularLOD, rr.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && tr.isCube ? !tr.invertZ : tr.invertZ, rr.SS_LODINREFRACTIONALPHA = tr.lodLevelInAlpha, rr.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, rr.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, rr.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = tr.isCube && tr.boundingBoxSize, rr.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (rr.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(rr, Lr, tr, pr) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) rr.updateFloat2("vThicknessParam", 0, 0);
            else {
              pr.getRenderingMesh().getWorldMatrix().decompose(Pr.k.ra[0]);
              const Lr = Math.max(Math.abs(Pr.k.ra[0].x), Math.abs(Pr.k.ra[0].y), Math.abs(Pr.k.ra[0].z));
              rr.updateFloat2("vThicknessParam", this.minimumThickness * Lr, (this.maximumThickness - this.minimumThickness) * Lr)
            }
        }
        bindForSubMesh(rr, Lr, tr, pr) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const sr = pr.materialDefines,
            Kr = this._material.isFrozen,
            Cr = this._material.realTimeFiltering,
            br = sr.LODBASEDMICROSFURACE,
            kr = this._getRefractionTexture(Lr);
          if (!rr.useUbo || !Kr || !rr.isSync) {
            if (this._thicknessTexture && Qr.b.ThicknessTextureEnabled && (rr.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, zr.z)(this._thicknessTexture, rr, "thickness")), this._refractionIntensityTexture && Qr.b.RefractionIntensityTextureEnabled && sr.SS_REFRACTIONINTENSITY_TEXTURE && (rr.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, zr.z)(this._refractionIntensityTexture, rr, "refractionIntensity")), this._translucencyColorTexture && Qr.b.TranslucencyColorTextureEnabled && sr.SS_TRANSLUCENCYCOLOR_TEXTURE && (rr.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, zr.z)(this._translucencyColorTexture, rr, "translucencyColor")), this._translucencyIntensityTexture && Qr.b.TranslucencyIntensityTextureEnabled && sr.SS_TRANSLUCENCYINTENSITY_TEXTURE && (rr.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, zr.z)(this._translucencyIntensityTexture, rr, "translucencyIntensity")), kr && Qr.b.RefractionTextureEnabled) {
              rr.Ctr("refractionMatrix", kr.getRefractionTextureMatrix());
              let Lr = 1;
              kr.isCube || kr.depth && (Lr = kr.depth);
              const tr = kr.getSize().width,
                pr = this.volumeIndexOfRefraction;
              if (rr.updateFloat4("vRefractionInfos", kr.level, 1 / pr, Lr, this._invertRefractionY ? -1 : 1), rr.updateFloat4("vRefractionMicrosurfaceInfos", tr, kr.lodGenerationScale, kr.lodGenerationOffset, 1 / this.indexOfRefraction), Cr && rr.updateFloat2("vRefractionFilteringInfo", tr, Math.log2(tr)), kr.boundingBoxSize) {
                const Lr = kr;
                rr.updateVector3("vRefractionPosition", Lr.boundingBoxPosition), rr.updateVector3("vRefractionSize", Lr.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && rr.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), rr.updateColor3("vDiffusionDistance", this.diffusionDistance), rr.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), rr.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), rr.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), rr.updateFloat("dispersion", this.dispersion)
          }
          Lr.texturesEnabled && (this._thicknessTexture && Qr.b.ThicknessTextureEnabled && rr.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && Qr.b.RefractionIntensityTextureEnabled && sr.SS_REFRACTIONINTENSITY_TEXTURE && rr.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && Qr.b.TranslucencyIntensityTextureEnabled && sr.SS_TRANSLUCENCYINTENSITY_TEXTURE && rr.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && Qr.b.TranslucencyColorTextureEnabled && sr.SS_TRANSLUCENCYCOLOR_TEXTURE && rr.setTexture("translucencyColorSampler", this._translucencyColorTexture), kr && Qr.b.RefractionTextureEnabled && (br ? rr.setTexture("refractionSampler", kr) : (rr.setTexture("refractionSampler", kr._lodTextureMid || kr), rr.setTexture("refractionSamplerLow", kr._lodTextureLow || kr), rr.setTexture("refractionSamplerHigh", kr._lodTextureHigh || kr))))
        }
        _getRefractionTexture(rr) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? rr.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(rr) {
          Qr.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && rr.push(this._refractionTexture)
        }
        hasTexture(rr) {
          return this._thicknessTexture === rr || (this._refractionTexture === rr || (this._refractionIntensityTexture === rr || (this._translucencyIntensityTexture === rr || this._translucencyColorTexture === rr)))
        }
        hasRenderTargetTextures() {
          return !!(Qr.b.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(rr) {
          this._thicknessTexture && rr.push(this._thicknessTexture), this._refractionTexture && rr.push(this._refractionTexture), this._refractionIntensityTexture && rr.push(this._refractionIntensityTexture), this._translucencyColorTexture && rr.push(this._translucencyColorTexture), this._translucencyIntensityTexture && rr.push(this._translucencyIntensityTexture)
        }
        getAnimatables(rr) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && rr.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && rr.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && rr.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && rr.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && rr.push(this._translucencyIntensityTexture)
        }
        dispose(rr) {
          rr && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(rr, Lr, tr) {
          return rr.SS_SCATTERING && Lr.addFallback(tr++, "SS_SCATTERING"), rr.SS_TRANSLUCENCY && Lr.addFallback(tr++, "SS_TRANSLUCENCY"), tr
        }
        getSamplers(rr) {
          rr.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, sr = new WeakMap, Kr = new WeakMap, Cr = new WeakMap, br = new WeakMap, kr = new WeakMap, Sr = new WeakMap, Rr = new WeakMap, Nr = new WeakMap, yr = new WeakMap, qr = new WeakMap, Br = new WeakMap, ar = new WeakMap, er = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(tL[Symbol.metadata] ?? null) : void 0;
        Zr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], vr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], wr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], xr = [(0, ur.T)(), (0, ur.h)("_markScenePrePassDirty")], jr = [(0, ur.T)()], gr = [(0, ur.T)()], cr = [(0, ur.T)()], lr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Hr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Er = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Yr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Fr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ir = [(0, ur.T)()], nr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Dr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Tr = [(0, ur.T)()], Jr = [(0, ur.T)()], Wr = [(0, ur.T)()], or = [(0, ur.o)()], Or = [(0, ur.T)()], dr = [(0, ur.T)()], Ir = [(0, ur.o)()], Xr = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], hr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], mr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Gr = [(0, ur.o)()], Vr = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Ur = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], rL = [(0, ur.T)()], LL = [(0, ur.T)()], (0, fr.h)(rr, null, Zr, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isRefractionEnabled" in rr,
            get: rr => rr.isRefractionEnabled,
            set: (rr, Lr) => {
              rr.isRefractionEnabled = Lr
            }
          },
          metadata: Lr
        }, pL, sL), (0, fr.h)(rr, null, vr, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isTranslucencyEnabled" in rr,
            get: rr => rr.isTranslucencyEnabled,
            set: (rr, Lr) => {
              rr.isTranslucencyEnabled = Lr
            }
          },
          metadata: Lr
        }, KL, CL), (0, fr.h)(rr, null, wr, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isDispersionEnabled" in rr,
            get: rr => rr.isDispersionEnabled,
            set: (rr, Lr) => {
              rr.isDispersionEnabled = Lr
            }
          },
          metadata: Lr
        }, kL, SL), (0, fr.h)(rr, null, xr, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isScatteringEnabled" in rr,
            get: rr => rr.isScatteringEnabled,
            set: (rr, Lr) => {
              rr.isScatteringEnabled = Lr
            }
          },
          metadata: Lr
        }, RL, NL), (0, fr.h)(rr, null, lr, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAlbedoToTintRefraction" in rr,
            get: rr => rr.useAlbedoToTintRefraction,
            set: (rr, Lr) => {
              rr.useAlbedoToTintRefraction = Lr
            }
          },
          metadata: Lr
        }, vL, wL), (0, fr.h)(rr, null, Hr, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAlbedoToTintTranslucency" in rr,
            get: rr => rr.useAlbedoToTintTranslucency,
            set: (rr, Lr) => {
              rr.useAlbedoToTintTranslucency = Lr
            }
          },
          metadata: Lr
        }, xL, jL), (0, fr.h)(rr, null, Er, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "thicknessTexture" in rr,
            get: rr => rr.thicknessTexture,
            set: (rr, Lr) => {
              rr.thicknessTexture = Lr
            }
          },
          metadata: Lr
        }, gL, cL), (0, fr.h)(rr, null, Yr, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "refractionTexture" in rr,
            get: rr => rr.refractionTexture,
            set: (rr, Lr) => {
              rr.refractionTexture = Lr
            }
          },
          metadata: Lr
        }, lL, fL), (0, fr.h)(rr, null, Fr, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: rr => "indexOfRefraction" in rr,
            get: rr => rr.indexOfRefraction,
            set: (rr, Lr) => {
              rr.indexOfRefraction = Lr
            }
          },
          metadata: Lr
        }, uL, HL), (0, fr.h)(rr, null, nr, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: rr => "invertRefractionY" in rr,
            get: rr => rr.invertRefractionY,
            set: (rr, Lr) => {
              rr.invertRefractionY = Lr
            }
          },
          metadata: Lr
        }, FL, iL), (0, fr.h)(rr, null, Dr, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: rr => "linkRefractionWithTransparency" in rr,
            get: rr => rr.linkRefractionWithTransparency,
            set: (rr, Lr) => {
              rr.linkRefractionWithTransparency = Lr
            }
          },
          metadata: Lr
        }, nL, DL), (0, fr.h)(rr, null, Xr, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "useMaskFromThicknessTexture" in rr,
            get: rr => rr.useMaskFromThicknessTexture,
            set: (rr, Lr) => {
              rr.useMaskFromThicknessTexture = Lr
            }
          },
          metadata: Lr
        }, QL, VL), (0, fr.h)(rr, null, hr, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "refractionIntensityTexture" in rr,
            get: rr => rr.refractionIntensityTexture,
            set: (rr, Lr) => {
              rr.refractionIntensityTexture = Lr
            }
          },
          metadata: Lr
        }, zL, UL), (0, fr.h)(rr, null, mr, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "translucencyIntensityTexture" in rr,
            get: rr => rr.translucencyIntensityTexture,
            set: (rr, Lr) => {
              rr.translucencyIntensityTexture = Lr
            }
          },
          metadata: Lr
        }, rt, Lt), (0, fr.h)(rr, null, Vr, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "translucencyColorTexture" in rr,
            get: rr => rr.translucencyColorTexture,
            set: (rr, Lr) => {
              rr.translucencyColorTexture = Lr
            }
          },
          metadata: Lr
        }, st, Kt), (0, fr.h)(rr, null, Ur, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: rr => "useGltfStyleTextures" in rr,
            get: rr => rr.useGltfStyleTextures,
            set: (rr, Lr) => {
              rr.useGltfStyleTextures = Lr
            }
          },
          metadata: Lr
        }, Ct, bt), (0, fr.h)(null, null, jr, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: rr => "_scatteringDiffusionProfileIndex" in rr,
            get: rr => rr._scatteringDiffusionProfileIndex,
            set: (rr, Lr) => {
              rr._scatteringDiffusionProfileIndex = Lr
            }
          },
          metadata: Lr
        }, yL, qL), (0, fr.h)(null, null, gr, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "refractionIntensity" in rr,
            get: rr => rr.refractionIntensity,
            set: (rr, Lr) => {
              rr.refractionIntensity = Lr
            }
          },
          metadata: Lr
        }, BL, aL), (0, fr.h)(null, null, cr, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "translucencyIntensity" in rr,
            get: rr => rr.translucencyIntensity,
            set: (rr, Lr) => {
              rr.translucencyIntensity = Lr
            }
          },
          metadata: Lr
        }, eL, ZL), (0, fr.h)(null, null, ir, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: rr => "_volumeIndexOfRefraction" in rr,
            get: rr => rr._volumeIndexOfRefraction,
            set: (rr, Lr) => {
              rr._volumeIndexOfRefraction = Lr
            }
          },
          metadata: Lr
        }, EL, YL), (0, fr.h)(null, null, Tr, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: rr => "minimumThickness" in rr,
            get: rr => rr.minimumThickness,
            set: (rr, Lr) => {
              rr.minimumThickness = Lr
            }
          },
          metadata: Lr
        }, TL, JL), (0, fr.h)(null, null, Jr, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: rr => "maximumThickness" in rr,
            get: rr => rr.maximumThickness,
            set: (rr, Lr) => {
              rr.maximumThickness = Lr
            }
          },
          metadata: Lr
        }, WL, PL), (0, fr.h)(null, null, Wr, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: rr => "useThicknessAsDepth" in rr,
            get: rr => rr.useThicknessAsDepth,
            set: (rr, Lr) => {
              rr.useThicknessAsDepth = Lr
            }
          },
          metadata: Lr
        }, oL, OL), (0, fr.h)(null, null, or, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "tintColor" in rr,
            get: rr => rr.tintColor,
            set: (rr, Lr) => {
              rr.tintColor = Lr
            }
          },
          metadata: Lr
        }, AL, dL), (0, fr.h)(null, null, Or, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: rr => "tintColorAtDistance" in rr,
            get: rr => rr.tintColorAtDistance,
            set: (rr, Lr) => {
              rr.tintColorAtDistance = Lr
            }
          },
          metadata: Lr
        }, IL, XL), (0, fr.h)(null, null, dr, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: rr => "dispersion" in rr,
            get: rr => rr.dispersion,
            set: (rr, Lr) => {
              rr.dispersion = Lr
            }
          },
          metadata: Lr
        }, ML, hL), (0, fr.h)(null, null, Ir, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: rr => "diffusionDistance" in rr,
            get: rr => rr.diffusionDistance,
            set: (rr, Lr) => {
              rr.diffusionDistance = Lr
            }
          },
          metadata: Lr
        }, mL, GL), (0, fr.h)(null, null, Gr, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "translucencyColor" in rr,
            get: rr => rr.translucencyColor,
            set: (rr, Lr) => {
              rr.translucencyColor = Lr
            }
          },
          metadata: Lr
        }, tt, pt), (0, fr.h)(null, null, rL, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: rr => "applyAlbedoAfterSubSurface" in rr,
            get: rr => rr.applyAlbedoAfterSubSurface,
            set: (rr, Lr) => {
              rr.applyAlbedoAfterSubSurface = Lr
            }
          },
          metadata: Lr
        }, kt, St), (0, fr.h)(null, null, LL, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: rr => "legacyTranslucency" in rr,
            get: rr => rr.legacyTranslucency,
            set: (rr, Lr) => {
              rr.legacyTranslucency = Lr
            }
          },
          metadata: Lr
        }, Rt, Nt), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, rr.DEFAULT_LEGACY_TRANSLUCENCY = !1, rr
    })();
    var SL = tr(43138),
      RL = tr(43117),
      NL = tr(43152),
      yL = tr(43160),
      qL = tr(43163),
      BL = tr(43171),
      aL = tr(43173),
      eL = tr(43175),
      ZL = tr(42666);
    const vL = {
      effect: null,
      subMesh: null
    };
    class wL extends((0, aL.c)((0, BL.c)(Or.b))) {}
    class xL extends((0, hr.f)(wL)) {
      constructor(rr) {
        super(rr), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class jL extends((0, eL.b)(Gr.b)) {}
    let gL = (() => {
      var rr, Lr;
      let pr, sr = jL,
        Cr = [],
        br = [];
      return rr = class extends sr {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(rr) {
          this._realTimeFiltering = rr, this.Zsr(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(rr) {
          this._realTimeFilteringQuality = rr, this.Zsr(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, fr.c)(this, Lr, "f")
        }
        set debugMode(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        constructor(tr, pr) {
          super(tr, pr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || rr.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new Pr.u(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = rr.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Mr.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Mr.d(0, 0, 0), this._albedoColor = new Mr.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Mr.d(1, 1, 1), this._reflectionColor = new Mr.d(1, 1, 1), this._emissiveColor = new Mr.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = rr.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Er.f(16), this._globalAmbientColor = new Mr.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Lr.set(this, (0, fr.j)(this, Cr, 0)), this.debugLimit = ((0, fr.j)(this, br), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new Ir(this), this.clearCoat = new rL(this), this.iridescence = new tL(this), this.anisotropy = new sL(this), this.sheen = new CL(this), this.subSurface = new kL(this), this.detailMap = new SL.c(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Qr.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Dr(this.rM()), this.prePassConfiguration = new Xr.b
        }
        get hasRenderTargetTextures() {
          return !!(Qr.b.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === rr.PBRMATERIAL_OPAQUE || this._transparencyMode === rr.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === rr.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== rr.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(rr, Lr, tr) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const pr = Lr._drawWrapper;
          if (pr.effect && this.isFrozen && pr._wasPreviouslyReady && pr._wasPreviouslyUsingInstances === tr) return !0;
          Lr.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Lr.materialDefines = new xL(this._eventInfo.defineNames));
          const sr = Lr.materialDefines;
          if (this._isReadyForSubMesh(Lr)) return !0;
          const Kr = this.rM(),
            Cr = Kr.zB();
          if (sr._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Kr.texturesEnabled)) {
            if (this._albedoTexture && Qr.b.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && Qr.b.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && Qr.b.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && Qr.b.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && Qr.b.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const rr = this._getReflectionTexture();
            if (rr && Qr.b.ReflectionTextureEnabled) {
              if (!rr.isReadyOrNotBlocking()) return !1;
              if (rr.irradianceTexture) {
                if (!rr.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!rr.sphericalPolynomial && rr.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && Qr.b.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && Qr.b.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (Qr.b.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Cr.getCaps().standardDerivatives && this._bumpTexture && Qr.b.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && Qr.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = sr, this._eventInfo.subMesh = Lr, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (sr._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (sr.AREALIGHTUSED || sr.CLUSTLIGHT_BATCH)
            for (let Nr = 0; Nr < rr.lightSources.length; Nr++)
              if (!rr.lightSources[Nr]._isReady()) return !1;
          if (Cr.getCaps().standardDerivatives || rr.isVerticesDataPresent(or.m.NormalKind) || (rr.createNormals(!0), Hr.b.Warn("PBRMaterial: Normals have been created for the mesh: " + rr.name)), !(0, zr.c)(Kr, rr, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const br = Lr.effect,
            kr = sr._areLightsDisposed,
            Sr = this._prepareEffect(rr, Lr.getRenderingMesh(), sr, this.onCompiled, this.onError, tr, null);
          let Rr = !1;
          if (Sr)
            if (this._onEffectCreatedObservable && (vL.effect = Sr, vL.subMesh = Lr, this._onEffectCreatedObservable.notifyObservers(vL)), this.allowShaderHotSwapping && br && !Sr.isReady()) {
              if (sr.markAsUnprocessed(), Rr = this.isFrozen, kr) return sr._areLightsDisposed = !0, !1
            } else Kr.resetCachedMaterial(), Lr.setEffect(Sr, sr, this._materialContext);
          return !(!Lr.effect || !Lr.effect.isReady()) && (sr._renderId = Kr.getRenderId(), pr._wasPreviouslyReady = !Rr, pr._wasPreviouslyUsingInstances = !!tr, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Lr, tr, pr) {
          let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Lr, tr, pr, Cr, br), !pr.isDirty) return null;
          pr.markAsProcessed();
          const kr = this.rM().zB(),
            Sr = new Vr.d;
          let Rr = 0;
          pr.USESPHERICALINVERTEX && Sr.addFallback(Rr++, "USESPHERICALINVERTEX"), pr.FOG && Sr.addFallback(Rr, "FOG"), pr.SPECULARAA && Sr.addFallback(Rr, "SPECULARAA"), pr.POINTSIZE && Sr.addFallback(Rr, "POINTSIZE"), pr.LOGARITHMICDEPTH && Sr.addFallback(Rr, "LOGARITHMICDEPTH"), pr.PARALLAX && Sr.addFallback(Rr, "PARALLAX"), pr.PARALLAX_RHS && Sr.addFallback(Rr, "PARALLAX_RHS"), pr.PARALLAXOCCLUSION && Sr.addFallback(Rr++, "PARALLAXOCCLUSION"), pr.ENVIRONMENTBRDF && Sr.addFallback(Rr++, "ENVIRONMENTBRDF"), pr.TANGENT && Sr.addFallback(Rr++, "TANGENT"), pr.BUMP && Sr.addFallback(Rr++, "BUMP"), Rr = (0, zr.D)(pr, Sr, this._maxSimultaneousLights, Rr), pr.SPECULARTERM && Sr.addFallback(Rr++, "SPECULARTERM"), pr.USESPHERICALFROMREFLECTIONMAP && Sr.addFallback(Rr++, "USESPHERICALFROMREFLECTIONMAP"), pr.USEIRRADIANCEMAP && Sr.addFallback(Rr++, "USEIRRADIANCEMAP"), pr.LIGHTMAP && Sr.addFallback(Rr++, "LIGHTMAP"), pr.NORMAL && Sr.addFallback(Rr++, "NORMAL"), pr.AMBIENT && Sr.addFallback(Rr++, "AMBIENT"), pr.EMISSIVE && Sr.addFallback(Rr++, "EMISSIVE"), pr.VERTEXCOLOR && Sr.addFallback(Rr++, "VERTEXCOLOR"), pr.MORPHTARGETS && Sr.addFallback(Rr++, "MORPHTARGETS"), pr.MULTIVIEW && Sr.addFallback(0, "MULTIVIEW");
          const Nr = [or.m.PositionKind];
          pr.NORMAL && Nr.push(or.m.NormalKind), pr.TANGENT && Nr.push(or.m.TangentKind);
          for (let rr = 1; rr <= 6; ++rr) pr["UV" + rr] && Nr.push(`uv${1===rr?"":rr}`);
          pr.VERTEXCOLOR && Nr.push(or.m.ColorKind), (0, zr.I)(Nr, Lr, pr, Sr), (0, zr.J)(Nr, pr), (0, zr.M)(Nr, Lr, pr), (0, zr.F)(Nr, Lr, pr);
          let yr = "pbr";
          const qr = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            Br = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, zr.kb)(qr, Br, !0);
          const ar = ["Material", "Scene", "Mesh"],
            er = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: pr.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = Sr, this._eventInfo.fallbackRank = Rr, this._eventInfo.defines = pr, this._eventInfo.uniforms = qr, this._eventInfo.attributes = Nr, this._eventInfo.samplers = Br, this._eventInfo.uniformBuffersNames = ar, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Lr, this._eventInfo.indexParameters = er, this._callbackPluginEventGeneric(128, this._eventInfo), qL.c.AddUniformsAndSamplers(qr, Br), Xr.b.AddUniforms(qr), Xr.b.AddSamplers(Br), (0, RL.d)(qr), this._useVertexPulling) {
            const rr = tr?.geometry;
            rr && (this._vertexPullingMetadata = (0, NL.d)(rr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Lr) => {
              qr.push(`vp_${Lr}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          mr.d && (mr.d.PrepareUniforms(qr, pr), mr.d.PrepareSamplers(Br, pr)), (0, zr.ob)({
            uniformsNames: qr,
            uniformBuffersNames: ar,
            samplers: Br,
            defines: pr,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Zr = {};
          this.customShaderNameResolve && (yr = this.customShaderNameResolve(yr, qr, ar, Br, pr, Nr, Zr));
          const vr = pr.toString(),
            wr = kr.createEffect(yr, {
              attributes: Nr,
              uniformsNames: qr,
              uniformBuffersNames: ar,
              samplers: Br,
              defines: vr,
              fallbacks: Sr,
              onCompiled: sr,
              onError: Kr,
              indexParameters: er,
              processFinalCode: Zr.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: pr.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: rr._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, kr);
          return this._eventInfo.customCode = void 0, wr
        }
        _prepareDefines(Lr, tr, pr) {
          let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Cr = tr.hasThinInstances,
            br = this.rM(),
            kr = br.zB();
          (0, zr.Z)(br, Lr, pr, !0, this._maxSimultaneousLights, this._disableLighting), pr._needNormals = !0, (0, zr.db)(br, pr);
          const Sr = this.needAlphaBlendingForMesh(Lr) && this.rM().useOrderIndependentTransparency;
          if ((0, zr.ib)(br, pr, this.canRenderToMRT && !Sr), (0, zr.fb)(br, pr, Sr), qL.c.PrepareDefines(kr.currentRenderPassId, Lr, pr), pr.METALLICWORKFLOW = this.isMetallicWorkflow(), pr._areTexturesDirty) {
            pr._needUVs = !1;
            for (let rr = 1; rr <= 6; ++rr) pr["MAINUV" + rr] = !1;
            if (br.texturesEnabled) {
              pr.ALBEDODIRECTUV = 0, pr.BASE_WEIGHTDIRECTUV = 0, pr.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, pr.AMBIENTDIRECTUV = 0, pr.OPACITYDIRECTUV = 0, pr.EMISSIVEDIRECTUV = 0, pr.REFLECTIVITYDIRECTUV = 0, pr.MICROSURFACEMAPDIRECTUV = 0, pr.METALLIC_REFLECTANCEDIRECTUV = 0, pr.REFLECTANCEDIRECTUV = 0, pr.BUMPDIRECTUV = 0, pr.LIGHTMAPDIRECTUV = 0, kr.getCaps().textureLOD && (pr.LODBASEDMICROSFURACE = !0), this._albedoTexture && Qr.b.DiffuseTextureEnabled ? ((0, zr.$)(this._albedoTexture, pr, "ALBEDO"), pr.GAMMAALBEDO = this._albedoTexture.gammaSpace) : pr.ALBEDO = !1, this._baseWeightTexture && Qr.b.BaseWeightTextureEnabled ? (0, zr.$)(this._baseWeightTexture, pr, "BASE_WEIGHT") : pr.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && Qr.b.BaseDiffuseRoughnessTextureEnabled ? (0, zr.$)(this._baseDiffuseRoughnessTexture, pr, "BASE_DIFFUSE_ROUGHNESS") : pr.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && Qr.b.AmbientTextureEnabled ? ((0, zr.$)(this._ambientTexture, pr, "AMBIENT"), pr.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : pr.AMBIENT = !1, this._opacityTexture && Qr.b.OpacityTextureEnabled ? ((0, zr.$)(this._opacityTexture, pr, "OPACITY"), pr.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : pr.OPACITY = !1;
              const rr = this._getReflectionTexture(),
                Lr = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || kr.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, zr.Y)(br, rr, pr, this.realTimeFiltering, this.realTimeFilteringQuality, !Lr), this._lightmapTexture && Qr.b.LightmapTextureEnabled ? ((0, zr.$)(this._lightmapTexture, pr, "LIGHTMAP"), pr.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, pr.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, pr.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : pr.LIGHTMAP = !1, this._emissiveTexture && Qr.b.EmissiveTextureEnabled ? ((0, zr.$)(this._emissiveTexture, pr, "EMISSIVE"), pr.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : pr.EMISSIVE = !1, Qr.b.SpecularTextureEnabled ? (this._metallicTexture ? ((0, zr.$)(this._metallicTexture, pr, "REFLECTIVITY"), pr.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, pr.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, pr.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, pr.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, pr.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, zr.$)(this._reflectivityTexture, pr, "REFLECTIVITY"), pr.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, pr.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, pr.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : pr.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (pr.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, zr.$)(this._metallicReflectanceTexture, pr, "METALLIC_REFLECTANCE"), pr.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : pr.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, zr.$)(this._reflectanceTexture, pr, "REFLECTANCE"), pr.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : pr.REFLECTANCE = !1) : (pr.METALLIC_REFLECTANCE = !1, pr.REFLECTANCE = !1), this._microSurfaceTexture ? (0, zr.$)(this._microSurfaceTexture, pr, "MICROSURFACEMAP") : pr.MICROSURFACEMAP = !1) : (pr.REFLECTIVITY = !1, pr.MICROSURFACEMAP = !1), kr.getCaps().standardDerivatives && this._bumpTexture && Qr.b.BumpTextureEnabled && !this._disableBumpMap ? ((0, zr.$)(this._bumpTexture, pr, "BUMP"), this._useParallax && this._albedoTexture && Qr.b.DiffuseTextureEnabled ? (pr.PARALLAX = !0, pr.PARALLAX_RHS = br.useRightHandedSystem, pr.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : pr.PARALLAX = !1, pr.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (pr.BUMP = !1, pr.PARALLAX = !1, pr.PARALLAX_RHS = !1, pr.PARALLAXOCCLUSION = !1, pr.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Qr.b.ReflectionTextureEnabled ? (pr.ENVIRONMENTBRDF = !0, pr.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (pr.ENVIRONMENTBRDF = !1, pr.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? pr.ALPHAFROMALBEDO = !0 : pr.ALPHAFROMALBEDO = !1
            }
            pr.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === rr.LIGHTFALLOFF_STANDARD ? (pr.USEPHYSICALLIGHTFALLOFF = !1, pr.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === rr.LIGHTFALLOFF_GLTF ? (pr.USEPHYSICALLIGHTFALLOFF = !1, pr.USEGLTFLIGHTFALLOFF = !0) : (pr.USEPHYSICALLIGHTFALLOFF = !0, pr.USEGLTFLIGHTFALLOFF = !1), pr.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? pr.TWOSIDEDLIGHTING = !0 : pr.TWOSIDEDLIGHTING = !1, pr.MIRRORED = !!br._mirroredCameraPosition, pr.SPECULARAA = kr.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(pr._areTexturesDirty || pr._areMiscDirty) && (pr.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, pr.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, pr.ALPHABLEND = this.needAlphaBlendingForMesh(Lr), pr.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, pr.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), pr._areTexturesDirty && (pr.TEXTURE_REPETITION_MODE = kr.version > 1 || kr.isWebGPU ? this.textureRepetitionMode : 0), pr._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(pr), pr.FORCENORMALFORWARD = this._forceNormalForward, pr.RADIANCEOCCLUSION = this._useRadianceOcclusion, pr.HORIZONOCCLUSION = this._useHorizonOcclusion, pr._areMiscDirty && ((0, zr.ab)(Lr, br, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lr), pr, this._applyDecalMapAfterDetailMap, this._useVertexPulling, tr, this._isVertexOutputInvariant), pr.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Lr.isVerticesDataPresent(or.m.NormalKind), pr.DEBUGMODE = this._debugMode), (0, zr.U)(br, kr, this, pr, !!sr, Kr, Cr), this._eventInfo.defines = pr, this._eventInfo.mesh = Lr, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, zr.T)(Lr, pr, !0, !0, !0, this._transparencyMode !== rr.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(rr, Lr, tr) {
          const pr = {
            clipPlane: !1,
            useInstances: !1,
            ...tr
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const tr = new xL(this._eventInfo.defineNames),
              sr = this._prepareEffect(rr, rr, tr, void 0, void 0, pr.useInstances, pr.clipPlane);
            this._onEffectCreatedObservable && (vL.effect = sr, vL.subMesh = null, this._onEffectCreatedObservable.notifyObservers(vL)), sr.isReady() ? Lr && Lr(this) : sr.onCompileObservable.add((() => {
              Lr && Lr(this)
            }))
          })()
        }
        buildUniformLayout() {
          const rr = this._uniformBuffer;
          rr.addUniform("vAlbedoInfos", 2), rr.addUniform("vBaseWeightInfos", 2), rr.addUniform("vBaseDiffuseRoughnessInfos", 2), rr.addUniform("vAmbientInfos", 4), rr.addUniform("vOpacityInfos", 2), rr.addUniform("vEmissiveInfos", 2), rr.addUniform("vLightmapInfos", 2), rr.addUniform("vReflectivityInfos", 3), rr.addUniform("vMicroSurfaceSamplerInfos", 2), rr.addUniform("vBumpInfos", 3), rr.addUniform("albedoMatrix", 16), rr.addUniform("baseWeightMatrix", 16), rr.addUniform("baseDiffuseRoughnessMatrix", 16), rr.addUniform("ambientMatrix", 16), rr.addUniform("opacityMatrix", 16), rr.addUniform("emissiveMatrix", 16), rr.addUniform("lightmapMatrix", 16), rr.addUniform("reflectivityMatrix", 16), rr.addUniform("microSurfaceSamplerMatrix", 16), rr.addUniform("bumpMatrix", 16), rr.addUniform("vTangentSpaceParams", 2), rr.addUniform("vAlbedoColor", 4), rr.addUniform("baseWeight", 1), rr.addUniform("baseDiffuseRoughness", 1), rr.addUniform("vLightingIntensity", 4), rr.addUniform("pointSize", 1), rr.addUniform("vReflectivityColor", 4), rr.addUniform("vEmissiveColor", 3), rr.addUniform("vAmbientColor", 3), rr.addUniform("vDebugMode", 2), rr.addUniform("vMetallicReflectanceFactors", 4), rr.addUniform("vMetallicReflectanceInfos", 2), rr.addUniform("metallicReflectanceMatrix", 16), rr.addUniform("vReflectanceInfos", 2), rr.addUniform("reflectanceMatrix", 16), rr.addUniform("cameraInfo", 4), rr.addUniform("vTextureRepetitionHexTilingParams", 4), (0, zr.jb)(rr, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(rr, Lr, tr) {
          const pr = this.rM(),
            sr = tr.materialDefines;
          if (!sr) return;
          const Kr = tr.effect;
          if (!Kr) return;
          this._activeEffect = Kr, Lr.getMeshUniformBuffer().bindToEffect(Kr, "Mesh"), Lr.transferToEffect(rr);
          const Cr = pr.zB();
          this._uniformBuffer.bindToEffect(Kr, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, pr, Lr, rr, this.isFrozen), qL.c.Bind(Cr.currentRenderPassId, this._activeEffect, Lr, rr, this);
          const br = pr.activeCamera;
          br ? this._uniformBuffer.updateFloat4("cameraInfo", br.minZ, br.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const kr = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", kr[0], kr[1], kr[2], kr[3]), this._eventInfo.subMesh = tr, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), sr.OBJECTSPACE_NORMALMAP && (rr.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const Sr = this._mustRebind(pr, Kr, tr, Lr.visibility),
            Rr = Cr._features.needToAlwaysBindUniformBuffers;
          (0, zr.d)(Lr, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, NL.c)(this._activeEffect, this._vertexPullingMetadata);
          let Nr = null;
          const yr = this._uniformBuffer;
          if (Sr) {
            if (this.bindViewProjection(Kr), Nr = this._getReflectionTexture(), !yr.useUbo || !this.isFrozen || !yr.isSync || tr._drawWrapper._forceRebindOnNextCall) {
              if (pr.texturesEnabled && (this._albedoTexture && Qr.b.DiffuseTextureEnabled && (yr.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, zr.z)(this._albedoTexture, yr, "albedo")), this._baseWeightTexture && Qr.b.BaseWeightTextureEnabled && (yr.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, zr.z)(this._baseWeightTexture, yr, "baseWeight")), this._baseDiffuseRoughnessTexture && Qr.b.BaseDiffuseRoughnessTextureEnabled && (yr.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, zr.z)(this._baseDiffuseRoughnessTexture, yr, "baseDiffuseRoughness")), this._ambientTexture && Qr.b.AmbientTextureEnabled && (yr.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, zr.z)(this._ambientTexture, yr, "ambient")), this._opacityTexture && Qr.b.OpacityTextureEnabled && (yr.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, zr.z)(this._opacityTexture, yr, "opacity")), this._emissiveTexture && Qr.b.EmissiveTextureEnabled && (yr.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, zr.z)(this._emissiveTexture, yr, "emissive")), this._lightmapTexture && Qr.b.LightmapTextureEnabled && (yr.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, zr.z)(this._lightmapTexture, yr, "lightmap")), Qr.b.SpecularTextureEnabled && (this._metallicTexture ? (yr.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, zr.z)(this._metallicTexture, yr, "reflectivity")) : this._reflectivityTexture && (yr.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, zr.z)(this._reflectivityTexture, yr, "reflectivity")), this._metallicReflectanceTexture && (yr.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, zr.z)(this._metallicReflectanceTexture, yr, "metallicReflectance")), this._reflectanceTexture && sr.REFLECTANCE && (yr.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, zr.z)(this._reflectanceTexture, yr, "reflectance")), this._microSurfaceTexture && (yr.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, zr.z)(this._microSurfaceTexture, yr, "microSurfaceSampler"))), this._bumpTexture && Cr.getCaps().standardDerivatives && Qr.b.BumpTextureEnabled && !this._disableBumpMap && (yr.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, zr.z)(this._bumpTexture, yr, "bump"), pr._mirroredCameraPosition ? yr.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : yr.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, zr.i)(pr, sr, yr, this._reflectionColor, Nr, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && yr.updateFloat("pointSize", this.pointSize), sr.METALLICWORKFLOW) {
                Mr.k.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Mr.k.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const rr = this.subSurface?._indexOfRefraction ?? 1.5,
                  Lr = 1;
                Mr.k.Color4[0].b = rr;
                const tr = Math.pow((rr - Lr) / (rr + Lr), 2);
                Mr.k.Color4[0].a = tr, yr.updateDirectColor4("vReflectivityColor", Mr.k.Color4[0]), yr.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else yr.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              yr.updateColor3("vEmissiveColor", Qr.b.EmissiveTextureEnabled ? this._emissiveColor : Mr.d.BlackReadOnly), !sr.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? yr.updateColor4("vAlbedoColor", this._albedoColor, 1) : yr.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), yr.updateFloat("baseWeight", this._baseWeight), yr.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * pr.environmentIntensity, this._lightingInfos.w = this._specularIntensity, yr.updateVector4("vLightingIntensity", this._lightingInfos), pr.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), yr.updateColor3("vAmbientColor", this._globalAmbientColor), yr.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            pr.texturesEnabled && (this._albedoTexture && Qr.b.DiffuseTextureEnabled && yr.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && Qr.b.BaseWeightTextureEnabled && yr.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && Qr.b.BaseDiffuseRoughnessTextureEnabled && yr.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && Qr.b.AmbientTextureEnabled && yr.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && Qr.b.OpacityTextureEnabled && yr.setTexture("opacitySampler", this._opacityTexture), (0, zr.m)(pr, sr, yr, Nr, this.realTimeFiltering), sr.ENVIRONMENTBRDF && yr.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && Qr.b.EmissiveTextureEnabled && yr.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && Qr.b.LightmapTextureEnabled && yr.setTexture("lightmapSampler", this._lightmapTexture), Qr.b.SpecularTextureEnabled && (this._metallicTexture ? yr.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && yr.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && yr.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && sr.REFLECTANCE && yr.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && yr.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Cr.getCaps().standardDerivatives && Qr.b.BumpTextureEnabled && !this._disableBumpMap && yr.setTexture("bumpSampler", this._bumpTexture)), this.rM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Lr) && this.rM().depthPeelingRenderer.bind(Kr), this._eventInfo.subMesh = tr, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, RL.g)(this._activeEffect, this, pr), this.bindEyePosition(Kr)
          } else Rr && (this._needToBindSceneUbo = !0);
          !Sr && this.isFrozen && !Rr || !pr.lightsEnabled || this._disableLighting || (0, zr.n)(pr, Lr, this._activeEffect, sr, this._maxSimultaneousLights), !Sr && this.isFrozen || ((pr.fogEnabled && Lr.applyFog && pr.fogMode !== Wr.f.FOGMODE_NONE || Nr || this.subSurface.refractionTexture || Lr.receiveShadows || sr.PREPASS || sr.CLUSTLIGHT_BATCH) && this.bindView(Kr), (0, zr.g)(pr, Lr, this._activeEffect, !0), sr.NUM_MORPH_INFLUENCERS && (0, zr.s)(Lr, this._activeEffect), sr.BAKED_VERTEX_ANIMATION_TEXTURE && Lr.bakedVertexAnimationManager?.bind(Kr, sr.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, zr.p)(sr, this._activeEffect, pr)), this._afterBind(Lr, this._activeEffect, tr), yr.update()
        }
        getAnimatables() {
          const rr = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && rr.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && rr.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && rr.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && rr.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && rr.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && rr.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && rr.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? rr.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && rr.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && rr.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && rr.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && rr.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && rr.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && rr.push(this._microSurfaceTexture), rr
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.rM().environmentTexture
        }
        getActiveTextures() {
          const rr = super.getActiveTextures();
          return this._albedoTexture && rr.push(this._albedoTexture), this._baseWeightTexture && rr.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && rr.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && rr.push(this._ambientTexture), this._opacityTexture && rr.push(this._opacityTexture), this._reflectionTexture && rr.push(this._reflectionTexture), this._emissiveTexture && rr.push(this._emissiveTexture), this._reflectivityTexture && rr.push(this._reflectivityTexture), this._metallicTexture && rr.push(this._metallicTexture), this._metallicReflectanceTexture && rr.push(this._metallicReflectanceTexture), this._reflectanceTexture && rr.push(this._reflectanceTexture), this._microSurfaceTexture && rr.push(this._microSurfaceTexture), this._bumpTexture && rr.push(this._bumpTexture), this._lightmapTexture && rr.push(this._lightmapTexture), rr
        }
        hasTexture(rr) {
          return !!super.hasTexture(rr) || (this._albedoTexture === rr || (this._baseWeightTexture === rr || (this._baseDiffuseRoughnessTexture === rr || (this._ambientTexture === rr || (this._opacityTexture === rr || (this._reflectionTexture === rr || (this._emissiveTexture === rr || (this._reflectivityTexture === rr || (this._metallicTexture === rr || (this._metallicReflectanceTexture === rr || (this._reflectanceTexture === rr || (this._microSurfaceTexture === rr || (this._bumpTexture === rr || this._lightmapTexture === rr)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const rr = this.rM().enableSubSurfaceForPrePass();
          return rr && (rr.enabled = !0), !0
        }
        dispose(rr, Lr) {
          this._breakShaderLoadedCheck = !0, Lr && (this._environmentBRDFTexture && this.rM().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(rr, Lr)
        }
      }, Lr = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(sr[Symbol.metadata] ?? null) : void 0;
        pr = [(0, ur.h)("_markAllSubMeshesAsMiscDirty")], (0, fr.h)(rr, null, pr, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "debugMode" in rr,
            get: rr => rr.debugMode,
            set: (rr, Lr) => {
              rr.debugMode = Lr
            }
          },
          metadata: Lr
        }, Cr, br), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr.PBRMATERIAL_OPAQUE = Kr.c.MATERIAL_OPAQUE, rr.PBRMATERIAL_ALPHATEST = Kr.c.MATERIAL_ALPHATEST, rr.PBRMATERIAL_ALPHABLEND = Kr.c.MATERIAL_ALPHABLEND, rr.PBRMATERIAL_ALPHATESTANDBLEND = Kr.c.MATERIAL_ALPHATESTANDBLEND, rr.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, rr.LIGHTFALLOFF_PHYSICAL = 0, rr.LIGHTFALLOFF_GLTF = 1, rr.LIGHTFALLOFF_STANDARD = 2, rr.ForceGLSL = !1, rr._ShaderLoader = new yL.c((() => [Promise.all([tr.e(651), tr.e(662)]).then((() => tr(65738))), Promise.all([tr.e(656), tr.e(652), tr.e(713), tr.e(665), tr.e(712)]).then((() => tr(65761)))]), (() => [Promise.all([tr.e(670), tr.e(672), tr.e(679)]).then((() => tr(65839))), Promise.all([tr.e(670), tr.e(673), tr.e(716), tr.e(683), tr.e(715)]).then((() => tr(65859)))])), rr
    })();
    Object.getOwnPropertyDescriptor(gL.prototype, "decalMap") || Object.defineProperty(gL.prototype, "decalMap", (0, ZL.e)("PBRBaseMaterial", "decalMap")), (0, tr(55096).b)();
    var cL = tr(42797);
    var lL = tr(42866),
      fL = tr(55076),
      uL = tr(42611),
      HL = tr(42622),
      EL = tr(42717);
    let YL = !1;
    const FL = new Mr.f,
      iL = new Mr.f;
    class nL extends fL.b {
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
      set wrapU(rr) {
        if (this._textures)
          for (let Lr = 0; Lr < this._textures.length; Lr++) this._textures[Lr].wrapU = rr
      }
      set wrapV(rr) {
        if (this._textures)
          for (let Lr = 0; Lr < this._textures.length; Lr++) this._textures[Lr].wrapV = rr
      }
      constructor(rr, Lr, tr, pr, sr, Kr) {
        const Cr = !(!sr || !sr.generateMipMaps) && sr.generateMipMaps,
          br = !(!sr || !sr.generateDepthTexture) && sr.generateDepthTexture,
          kr = sr && sr.depthTextureFormat ? sr.depthTextureFormat : 15,
          Sr = !sr || void 0 === sr.doNotChangeAspectRatio || sr.doNotChangeAspectRatio,
          Rr = !(!sr || !sr.drawOnlyOnFirstAttachmentByDefault) && sr.drawOnlyOnFirstAttachmentByDefault;
        if (super(rr, Lr, pr, Cr, Sr, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), YL || (YL = !0, HL.ThinEngine.prototype.restoreSingleAttachment = function() {
            const rr = this._gl;
            this.bindAttachments([rr.BACK])
          }, HL.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const rr = this._gl;
            this.bindAttachments([rr.COLOR_ATTACHMENT0])
          }, HL.ThinEngine.prototype.buildTextureLayout = function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const tr = this._gl,
              pr = [];
            if (Lr) pr.push(tr.BACK);
            else
              for (let sr = 0; sr < rr.length; sr++) rr[sr] ? pr.push(tr["COLOR_ATTACHMENT" + sr]) : pr.push(tr.NONE);
            return pr
          }, HL.ThinEngine.prototype.bindAttachments = function(rr) {
            const Lr = this._gl,
              tr = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, tr)
              for (let pr = 0; pr < rr.length; pr++) rr[pr] !== Lr.NONE && tr[pr] && (0, EL.h)(tr[pr].format) && (this._integerMRTAttachmentsMask |= 1 << pr);
            Lr.drawBuffers(rr)
          }, HL.ThinEngine.prototype.clearAttachments = function(rr, Lr, tr, pr) {
            let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Cr = this._currentRenderTarget?.textures;
            let br = !1;
            if (tr && rr && Cr)
              for (let kr = 0; kr < Lr.length; kr++) {
                const rr = Cr[kr];
                if (Lr[kr] !== this._gl.NONE && rr && (0, EL.h)(rr.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  br = !0;
                  break
                }
              }
            if (!br || !rr || !Cr) return this.bindAttachments(Lr), void this.clear(rr, tr, pr, sr, Kr);
            this.bindAttachments(Lr), this._applyColorWriteState();
            for (let kr = 0; kr < Lr.length; kr++) {
              const tr = Cr[kr];
              if (Lr[kr] !== this._gl.NONE && tr) {
                let Lr = rr;
                if ((0, EL.h)(tr.format)) {
                  const pr = (0, EL.j)(tr.type);
                  Lr = pr ? FL : iL;
                  const sr = pr ? 255 : 1;
                  Lr.r = Math.round(rr.r * sr), Lr.g = Math.round(rr.g * sr), Lr.b = Math.round(rr.b * sr), Lr.a = Math.round(rr.a * sr)
                }
                this._clearColorAttachment(kr, Lr, tr.format, tr.type)
              }
            }
            if (pr || sr) {
              const rr = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, pr, sr, Kr)
              } finally {
                this._integerMRTAttachmentsMask = rr
              }
            }
          }, HL.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              tr = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, rr.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(rr), Lr || this.generateMipMapsMultiFramebuffer(rr), tr && (rr._MSAAFramebuffer && this._bindUnboundFramebuffer(rr._framebuffer), tr()), this._bindUnboundFramebuffer(null)
          }, HL.ThinEngine.prototype.createMultipleRenderTarget = function(rr, Lr) {
            let tr, pr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              sr = !1,
              Kr = !0,
              Cr = !1,
              br = !1,
              kr = 1,
              Sr = 1,
              Rr = [],
              Nr = [],
              yr = [],
              qr = [],
              Br = [],
              ar = [],
              er = [],
              Zr = [],
              vr = [],
              wr = !1;
            const xr = this._createHardwareRenderTargetWrapper(!0, !1, rr);
            void 0 !== Lr && (sr = void 0 !== Lr.generateMipMaps && Lr.generateMipMaps, Kr = void 0 === Lr.generateDepthBuffer || Lr.generateDepthBuffer, Cr = void 0 !== Lr.generateStencilBuffer && Lr.generateStencilBuffer, br = void 0 !== Lr.generateDepthTexture && Lr.generateDepthTexture, kr = Lr.ESr ?? 1, Sr = Lr.samples ?? Sr, Rr = Lr.types || Rr, Nr = Lr.samplingModes || Nr, yr = Lr.useSRGBBuffers || yr, qr = Lr.formats || qr, Br = Lr.targetTypes || Br, ar = Lr.faceIndex || ar, er = Lr.layerIndex || er, Zr = Lr.layerCounts || Zr, vr = Lr.labels || vr, wr = Lr.dontCreateTextures ?? !1, this.Ea > 1 && (13 === Lr.depthTextureFormat || 17 === Lr.depthTextureFormat || 16 === Lr.depthTextureFormat || 14 === Lr.depthTextureFormat || 18 === Lr.depthTextureFormat) && (tr = Lr.depthTextureFormat)), void 0 === tr && (tr = Cr ? 13 : 14);
            const jr = this._gl,
              gr = this._currentFramebuffer,
              cr = jr.createFramebuffer();
            this._bindUnboundFramebuffer(cr);
            const lr = rr.width ?? rr,
              fr = rr.height ?? rr,
              ur = [],
              Er = [],
              Yr = this.Ea > 1 && (13 === tr || 17 === tr || 18 === tr);
            xr.label = Lr?.label ?? "MultiRenderTargetWrapper", xr._framebuffer = cr, xr._generateDepthBuffer = br || Kr, xr._generateStencilBuffer = br ? Yr : Cr, xr._depthStencilBuffer = this._setupFramebufferDepthAttachments(xr._generateStencilBuffer, xr._generateDepthBuffer, lr, fr, 1, tr), xr._attachments = Er;
            for (let Fr = 0; Fr < kr; Fr++) {
              let rr = Nr[Fr] || 3,
                Lr = Rr[Fr] || 0,
                tr = yr[Fr] || !1;
              const pr = qr[Fr] || 5,
                Kr = Br[Fr] || 3553,
                Cr = Zr[Fr] ?? 1;
              (1 !== Lr || this._caps.textureFloatLinearFiltering) && (2 !== Lr || this._caps.textureHalfFloatLinearFiltering) || (rr = 1);
              const br = this._getSamplingParameters(rr, sr);
              1 !== Lr || this._caps.textureFloat || (Lr = 0, Hr.b.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), tr = tr && this._caps.supportSRGBBuffers && (this.Ea > 1 || this.isWebGPU);
              const kr = this.Ea > 1,
                Sr = jr[kr ? "COLOR_ATTACHMENT" + Fr : "COLOR_ATTACHMENT" + Fr + "_WEBGL"];
              if (Er.push(Sr), -1 === Kr || wr) continue;
              const ar = new uL.b(this, 6);
              ur[Fr] = ar, jr.activeTexture(jr["TEXTURE" + Fr]), jr.bindTexture(Kr, ar._hardwareTexture.underlyingResource), jr.texParameteri(Kr, jr.TEXTURE_MAG_FILTER, br.mag), jr.texParameteri(Kr, jr.TEXTURE_MIN_FILTER, br.min), jr.texParameteri(Kr, jr.TEXTURE_WRAP_S, jr.CLAMP_TO_EDGE), jr.texParameteri(Kr, jr.TEXTURE_WRAP_T, jr.CLAMP_TO_EDGE);
              const er = this._getRGBABufferInternalSizedFormat(Lr, pr, tr),
                gr = this._getInternalFormat(pr),
                cr = this._getWebGLTextureType(Lr);
              if (!kr || 35866 !== Kr && 32879 !== Kr)
                if (34067 === Kr) {
                  for (let rr = 0; rr < 6; rr++) jr.texImage2D(jr.TEXTURE_CUBE_MAP_POSITIVE_X + rr, 0, er, lr, fr, 0, gr, cr, null);
                  ar.isCube = !0
                } else jr.texImage2D(jr.TEXTURE_2D, 0, er, lr, fr, 0, gr, cr, null);
              else 35866 === Kr ? ar.is2DArray = !0 : ar.is3D = !0, ar.baseDepth = ar.depth = Cr, jr.texImage3D(Kr, 0, er, lr, fr, Cr, 0, gr, cr, null);
              sr && jr.generateMipmap(Kr), this._bindTextureDirectly(Kr, null), ar.baseWidth = lr, ar.baseHeight = fr, ar.width = lr, ar.height = fr, ar.isReady = !0, ar.samples = 1, ar.generateMipMaps = sr, ar.samplingMode = rr, ar.type = Lr, ar._useSRGBBuffer = tr, ar.format = pr, ar.label = vr[Fr] ?? xr.label + "-Texture" + Fr, this._internalTexturesCache.push(ar)
            }
            if (br && this._caps.depthTextureExtension && !wr) {
              const rr = new uL.b(this, 14);
              let Lr = 5,
                pr = jr.DEPTH_COMPONENT16,
                Kr = jr.DEPTH_COMPONENT,
                Cr = jr.UNSIGNED_SHORT,
                br = jr.DEPTH_ATTACHMENT;
              this.Ea < 2 ? pr = jr.DEPTH_COMPONENT : 14 === tr ? (Lr = 1, Cr = jr.FLOAT, pr = jr.DEPTH_COMPONENT32F) : 18 === tr ? (Lr = 0, Cr = jr.FLOAT_32_UNSIGNED_INT_24_8_REV, pr = jr.DEPTH32F_STENCIL8, Kr = jr.DEPTH_STENCIL, br = jr.DEPTH_STENCIL_ATTACHMENT) : 16 === tr ? (Lr = 0, Cr = jr.UNSIGNED_INT, pr = jr.DEPTH_COMPONENT24, br = jr.DEPTH_ATTACHMENT) : 13 !== tr && 17 !== tr || (Lr = 12, Cr = jr.UNSIGNED_INT_24_8, pr = jr.DEPTH24_STENCIL8, Kr = jr.DEPTH_STENCIL, br = jr.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(jr.TEXTURE_2D, rr, !0), jr.texParameteri(jr.TEXTURE_2D, jr.TEXTURE_MAG_FILTER, jr.NEAREST), jr.texParameteri(jr.TEXTURE_2D, jr.TEXTURE_MIN_FILTER, jr.NEAREST), jr.texParameteri(jr.TEXTURE_2D, jr.TEXTURE_WRAP_S, jr.CLAMP_TO_EDGE), jr.texParameteri(jr.TEXTURE_2D, jr.TEXTURE_WRAP_T, jr.CLAMP_TO_EDGE), jr.texImage2D(jr.TEXTURE_2D, 0, pr, lr, fr, 0, Kr, Cr, null), jr.framebufferTexture2D(jr.FRAMEBUFFER, br, jr.TEXTURE_2D, rr._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(jr.TEXTURE_2D, null), xr._depthStencilTexture = rr, xr._depthStencilTextureWithStencil = Yr, rr.baseWidth = lr, rr.baseHeight = fr, rr.width = lr, rr.height = fr, rr.isReady = !0, rr.samples = 1, rr.generateMipMaps = sr, rr.samplingMode = 1, rr.format = tr, rr.type = Lr, rr.label = xr.label + "-DepthStencil", ur[kr] = rr, this._internalTexturesCache.push(rr)
            }
            if (xr.setTextures(ur), pr && jr.drawBuffers(Er), this._bindUnboundFramebuffer(gr), xr.setLayerAndFaceIndices(er, ar), this.resetTextureCache(), wr) {
              if (Sr > 1) {
                const rr = jr.createFramebuffer();
                if (!rr) throw new Error("Unable to create multi sampled framebuffer");
                xr._samples = Sr, xr._MSAAFramebuffer = rr, kr > 0 && pr && (this._bindUnboundFramebuffer(rr), jr.drawBuffers(Er), this._bindUnboundFramebuffer(gr))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(xr, Sr, pr);
            return xr
          }, HL.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(rr, Lr) {
            let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Ea < 2 || !rr) return 1;
            if (rr.samples === Lr) return Lr;
            const pr = this._gl;
            Lr = Math.min(Lr, this.getCaps().maxMSAASamples), rr._depthStencilBuffer && (pr.deleteRenderbuffer(rr._depthStencilBuffer), rr._depthStencilBuffer = null), rr._MSAAFramebuffer && (pr.deleteFramebuffer(rr._MSAAFramebuffer), rr._MSAAFramebuffer = null);
            const sr = rr._attachments.length;
            for (let Cr = 0; Cr < sr; Cr++) {
              const Lr = rr.textures[Cr]._hardwareTexture;
              Lr?.releaseMSAARenderBuffers()
            }
            if (Lr > 1 && "function" === typeof pr.renderbufferStorageMultisample) {
              const Kr = pr.createFramebuffer();
              if (!Kr) throw new Error("Unable to create multi sampled framebuffer");
              rr._MSAAFramebuffer = Kr, this._bindUnboundFramebuffer(Kr);
              const Cr = [];
              for (let tr = 0; tr < sr; tr++) {
                const sr = rr.textures[tr],
                  Kr = sr._hardwareTexture,
                  br = pr[this.Ea > 1 ? "COLOR_ATTACHMENT" + tr : "COLOR_ATTACHMENT" + tr + "_WEBGL"],
                  kr = this._createRenderBuffer(sr.width, sr.height, Lr, -1, this._getRGBABufferInternalSizedFormat(sr.type, sr.format, sr._useSRGBBuffer), br);
                if (!kr) throw new Error("Unable to create multi sampled framebuffer");
                Kr.addMSAARenderBuffer(kr), sr.samples = Lr, Cr.push(br)
              }
              tr && pr.drawBuffers(Cr)
            } else this._bindUnboundFramebuffer(rr._framebuffer);
            const Kr = rr._depthStencilTexture ? rr._depthStencilTexture.format : void 0;
            return rr._depthStencilBuffer = this._setupFramebufferDepthAttachments(rr._generateStencilBuffer, rr._generateDepthBuffer, rr.width, rr.height, Lr, Kr), this._bindUnboundFramebuffer(null), rr._samples = Lr, Lr
          }, HL.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(rr) {
            const Lr = rr,
              tr = this._gl;
            if (Lr.isMulti)
              for (let pr = 0; pr < Lr._attachments.length; pr++) {
                const rr = Lr.textures[pr];
                !rr?.generateMipMaps || rr?.isCube || rr?.is3D || (this._bindTextureDirectly(tr.TEXTURE_2D, rr, !0), tr.generateMipmap(tr.TEXTURE_2D), this._bindTextureDirectly(tr.TEXTURE_2D, null))
              }
          }, HL.ThinEngine.prototype.resolveMultiFramebuffer = function(rr) {
            const Lr = rr,
              tr = this._gl;
            if (!Lr._MSAAFramebuffer || !Lr.isMulti) return;
            let pr = Lr.resolveMSAAColors ? tr.COLOR_BUFFER_BIT : 0;
            pr |= Lr._generateDepthBuffer && Lr.resolveMSAADepth ? tr.DEPTH_BUFFER_BIT : 0, pr |= Lr._generateStencilBuffer && Lr.resolveMSAAStencil ? tr.STENCIL_BUFFER_BIT : 0;
            const sr = Lr._attachments,
              Kr = sr.length;
            tr.bindFramebuffer(tr.READ_FRAMEBUFFER, Lr._MSAAFramebuffer), tr.bindFramebuffer(tr.DRAW_FRAMEBUFFER, Lr._framebuffer);
            for (let Cr = 0; Cr < Kr; Cr++) {
              const rr = Lr.textures[Cr];
              for (let Lr = 0; Lr < Kr; Lr++) sr[Lr] = tr.NONE;
              sr[Cr] = tr[this.Ea > 1 ? "COLOR_ATTACHMENT" + Cr : "COLOR_ATTACHMENT" + Cr + "_WEBGL"], tr.readBuffer(sr[Cr]), tr.drawBuffers(sr), tr.blitFramebuffer(0, 0, rr.width, rr.height, 0, 0, rr.width, rr.height, pr, tr.NEAREST)
            }
            for (let Cr = 0; Cr < Kr; Cr++) sr[Cr] = tr[this.Ea > 1 ? "COLOR_ATTACHMENT" + Cr : "COLOR_ATTACHMENT" + Cr + "_WEBGL"];
            tr.drawBuffers(sr), tr.bindFramebuffer(this._gl.FRAMEBUFFER, Lr._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Kr;
        const Nr = [],
          yr = [],
          qr = [],
          Br = [],
          ar = [],
          er = [],
          Zr = [],
          vr = [];
        this._initTypes(tr, Nr, yr, qr, Br, ar, er, Zr, vr, sr);
        const wr = !sr || void 0 === sr.generateDepthBuffer || sr.generateDepthBuffer,
          xr = !(!sr || void 0 === sr.generateStencilBuffer) && sr.generateStencilBuffer,
          jr = sr && sr.samples ? sr.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: yr,
          generateMipMaps: Cr,
          generateDepthBuffer: wr,
          generateStencilBuffer: xr,
          generateDepthTexture: br,
          depthTextureFormat: kr,
          types: Nr,
          ESr: tr,
          useSRGBBuffers: qr,
          samples: jr,
          formats: Br,
          targetTypes: ar,
          faceIndex: er,
          layerIndex: Zr,
          layerCounts: vr,
          labels: Kr,
          label: rr
        }, this._count = tr, this._drawOnlyOnFirstAttachmentByDefault = Rr, tr > 0 && (this._createInternalTextures(), this._createTextures(Kr))
      }
      _initTypes(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        for (let Rr = 0; Rr < rr; Rr++) Sr && Sr.types && void 0 !== Sr.types[Rr] ? Lr.push(Sr.types[Rr]) : Lr.push(Sr && Sr.defaultType ? Sr.defaultType : 0), Sr && Sr.samplingModes && void 0 !== Sr.samplingModes[Rr] ? tr.push(Sr.samplingModes[Rr]) : tr.push(Yr.f.BILINEAR_SAMPLINGMODE), Sr && Sr.useSRGBBuffers && void 0 !== Sr.useSRGBBuffers[Rr] ? pr.push(Sr.useSRGBBuffers[Rr]) : pr.push(!1), Sr && Sr.formats && void 0 !== Sr.formats[Rr] ? sr.push(Sr.formats[Rr]) : sr.push(5), Sr && Sr.targetTypes && void 0 !== Sr.targetTypes[Rr] ? Kr.push(Sr.targetTypes[Rr]) : Kr.push(3553), Sr && Sr.faceIndex && void 0 !== Sr.faceIndex[Rr] ? Cr.push(Sr.faceIndex[Rr]) : Cr.push(0), Sr && Sr.layerIndex && void 0 !== Sr.layerIndex[Rr] ? br.push(Sr.layerIndex[Rr]) : br.push(0), Sr && Sr.layerCounts && void 0 !== Sr.layerCounts[Rr] ? kr.push(Sr.layerCounts[Rr]) : kr.push(1)
      }
      _createInternaTextureIndexMapping() {
        const rr = {},
          Lr = [];
        if (!this._renderTarget) return Lr;
        const tr = this._renderTarget.textures;
        for (let pr = 0; pr < tr.length; pr++) {
          const sr = tr[pr];
          if (!sr) continue;
          const Kr = rr[sr.uniqueId];
          void 0 !== Kr ? Lr[pr] = Kr : rr[sr.uniqueId] = pr
        }
        return Lr
      }
      _rebuild() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || rr) return;
        const pr = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Lr && (this._releaseTextures(), this._createTextures(tr));
        const sr = this._renderTarget.textures;
        for (let Kr = 0; Kr < sr.length; Kr++) {
          const rr = this._textures[Kr];
          void 0 !== pr[Kr] && this._renderTarget.setTexture(sr[pr[Kr]], Kr), rr._texture = sr[Kr], rr._texture && (rr._noMipmap = !rr._texture.useMipMaps, rr._useSRGBBuffer = rr._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let rr = 0; rr < this._textures.length; rr++) this._textures[rr]._texture = null, this._textures[rr].dispose()
      }
      _createTextures(rr) {
        const Lr = this._renderTarget.textures;
        this._textures = [];
        for (let tr = 0; tr < Lr.length; tr++) {
          const pr = new Yr.f(null, this.rM());
          rr?.[tr] && (pr.name = rr[tr]), pr._texture = Lr[tr], pr._texture && (pr._noMipmap = !pr._texture.useMipMaps, pr._useSRGBBuffer = pr._texture._useSRGBBuffer), this._textures.push(pr)
        }
      }
      setInternalTexture(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Lr && (this._texture = rr), this.renderTarget.setTexture(rr, Lr, tr), this.textures[Lr] || (this.textures[Lr] = new Yr.f(null, this.rM()), this.textures[Lr].name = this._textureNames?.[Lr] ?? this.textures[Lr].name), this.textures[Lr]._texture = rr, this.textures[Lr]._noMipmap = !rr.useMipMaps, this.textures[Lr]._useSRGBBuffer = rr._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Lr] = rr.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Lr] = rr.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Lr] = rr._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Lr])) {
          let tr;
          tr = rr.is2DArray ? 35866 : rr.isCube ? 34067 : rr.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Lr] = tr
        }
      }
      setLayerAndFaceIndex(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[rr] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[rr] = Lr), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[rr] = tr), this.renderTarget.setLayerAndFaceIndex(rr, Lr, tr))
      }
      setLayerAndFaceIndices(rr, Lr) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = rr, this._multiRenderTargetOptions.faceIndex = Lr, this.renderTarget.setLayerAndFaceIndices(rr, Lr))
      }
      get samples() {
        return this._samples
      }
      set samples(rr) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(rr) : this._samples = rr
      }
      resize(rr) {
        this._processSizeParameter(rr), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(rr, Lr, tr) {
        this._multiRenderTargetOptions.ESr = rr, this._count = rr;
        const pr = [],
          sr = [],
          Kr = [],
          Cr = [],
          br = [],
          kr = [],
          Sr = [],
          Rr = [];
        this._textureNames = tr, this._initTypes(rr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Lr), this._multiRenderTargetOptions.types = pr, this._multiRenderTargetOptions.samplingModes = sr, this._multiRenderTargetOptions.useSRGBBuffers = Kr, this._multiRenderTargetOptions.formats = Cr, this._multiRenderTargetOptions.targetTypes = br, this._multiRenderTargetOptions.faceIndex = kr, this._multiRenderTargetOptions.layerIndex = Sr, this._multiRenderTargetOptions.layerCounts = Rr, this._multiRenderTargetOptions.labels = tr, this._rebuild(!1, !0, tr)
      }
      _unbindFrameBuffer(rr, Lr) {
        this._renderTarget && rr.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Lr)
        }))
      }
      dispose() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), rr ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const rr = this._renderTarget?.textures;
        if (rr) {
          for (let Lr = rr.length - 1; Lr >= 0; Lr--) this._textures[Lr]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var DL = tr(42935);
    class TL {
      constructor(rr) {
        this.name = DL.b.NAME_GEOMETRYBUFFERRENDERER, this.Se = rr
      }
      register() {
        this.Se._gatherRenderTargetsStage.registerStep(DL.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(rr) {
        this.Se._geometryBufferRenderer && rr.push(this.Se._geometryBufferRenderer.getGBuffer())
      }
    }
    let JL = !1;
    var WL;
    ! function(rr) {
      rr[rr.Small = 0] = "Small", rr[rr.Medium = 1] = "Medium", rr[rr.Large = 2] = "Large", rr[rr.ExtraLarge = 3] = "ExtraLarge"
    }(WL || (WL = {}));
    const PL = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      oL = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class OL {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(rr) {
        if (rr && this._enableMeshBlendTag && !this._scene.zB().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = rr
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(rr) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = rr, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(rr, Lr) {
        rr === OL.POSITION_TEXTURE_TYPE ? (this._positionIndex = Lr, this._enablePosition = !0) : rr === OL.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Lr, this._enableVelocity = !0) : rr === OL.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Lr, this._enableVelocityLinear = !0) : rr === OL.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Lr, this._enableReflectivity = !0) : rr === OL.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Lr, this._enableDepth = !0) : rr === OL.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Lr, this._enableNormal = !0) : rr === OL.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Lr, this._enableScreenspaceDepth = !0) : rr === OL.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Lr, this._enableIrradiance = !0) : rr === OL.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Lr, this._enableObjectId = !0) : rr === OL.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Lr, this._enableMeshBlendTag = !0)
      }
      _setAttachments(rr) {
        this._attachmentsFromPrePass = rr
      }
      _linkInternalTexture(rr) {
        this._multiRenderTarget.setInternalTexture(rr, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(rr) {
        this._multiRenderTarget.renderList = rr
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(rr) {
        switch (rr) {
          case OL.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case OL.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case OL.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case OL.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case OL.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case OL.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case OL.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case OL.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case OL.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case OL.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(rr) {
        this._enableDepth = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(rr) {
        this._enableNormal = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(rr) {
        this._enablePosition = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(rr) {
        this._enableVelocity = rr, rr || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = rr
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(rr) {
        this._enableVelocityLinear = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(rr) {
        this._enableReflectivity = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(rr) {
        this._enableScreenspaceDepth = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(rr) {
        this._enableIrradiance = rr, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(rr) {
        if (rr && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (rr && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (rr && !this._enableObjectId && !this._linkedWithPrePass) {
          const rr = this._scene.zB(),
            Lr = Math.min(rr.getCaps().maxDrawBuffers ?? 1, 8),
            tr = this._assignRenderTargetIndices()[0] + 1;
          if (rr.getCaps().drawBuffersExtension && tr > Lr) throw new Error(`GeometryBufferRenderer: ${tr} color attachments were requested, but this engine supports at most ${Lr}`)
        }
        this._enableObjectId = rr, rr || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(rr) {
        if (this._enableMeshBlendTag !== rr) {
          if (rr) {
            const rr = this._scene.zB();
            if (! function(rr) {
                return "NATIVE" !== rr.shaderPlatformName && (rr.isWebGPU || 2 === rr.Ea)
              }(rr)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !rr.isWebGPU && !rr.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Lr = Math.min(rr.getCaps().maxDrawBuffers ?? 1, 8),
                tr = this._assignRenderTargetIndices()[0] + 1;
              if (rr.getCaps().drawBuffersExtension && tr > Lr) throw new Error(`GeometryBufferRenderer: ${tr} color attachments were requested, but this engine supports at most ${Lr}`)
            }
          }
          this._enableMeshBlendTag = rr, rr || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get Se() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        var sr;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Mr.f(0, 0, 0, 0), this._clearDepthColor = new Mr.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = rr, this._ratioOrDimensions = Lr, this._useUbo = rr.zB().supportsUniformBuffers, this._depthFormat = tr, this._textureTypesAndFormats = pr || {}, this._initShaderSourceAsync(), sr = OL, JL || (JL = !0, Object.defineProperty(Wr.f.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(rr) {
            rr && rr.isSupported && (this._geometryBufferRenderer = rr)
          },
          enumerable: !0,
          configurable: !0
        }), Wr.f.prototype.enableGeometryBufferRenderer = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            tr = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new sr(this, rr, Lr, tr), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, Wr.f.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, sr._SceneComponentInitialization = rr => {
          let Lr = rr._getComponent(DL.b.NAME_GEOMETRYBUFFERRENDERER);
          Lr || (Lr = new TL(rr), rr.EKr(Lr))
        }), OL._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.zB().isWebGPU && !OL.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([tr.e(671).then((() => tr(66037))), Promise.all([tr.e(670), tr.e(682)]).then((() => tr(66044)))])) : await Promise.all([tr.e(654).then((() => tr(66052))), tr.e(653).then((() => tr(66060)))]), this._shadersLoaded = !0
      }
      isReady(rr, Lr) {
        if (!this._shadersLoaded) return !1;
        const tr = rr.Ka();
        if (tr && tr.disableDepthWrite) return !1;
        if (function(rr) {
            return rr._isGaussianSplatting || "GaussianSplattingMesh" === (Lr = rr.getClassName()) || "GaussianSplattingStream" === Lr;
            var Lr
          }(rr.getMesh())) return !1;
        const pr = [],
          sr = [or.m.PositionKind],
          Kr = rr.getMesh();
        Kr.isVerticesDataPresent(or.m.NormalKind) && (pr.push("#define HAS_NORMAL_ATTRIBUTE"), sr.push(or.m.NormalKind));
        let Cr = !1,
          br = !1;
        if (tr) {
          let rr = !1;
          if (tr.needAlphaTestingForMesh(Kr) && tr.getAlphaTestTexture() && (pr.push("#define ALPHATEST"), pr.push(`#define ALPHATEST_UV${tr.getAlphaTestTexture().coordinatesIndex+1}`), rr = !0), (tr.bumpTexture || tr.normalTexture || tr.geometryNormalTexture) && Qr.b.BumpTextureEnabled) {
            const Lr = tr.bumpTexture || tr.normalTexture || tr.geometryNormalTexture;
            pr.push("#define BUMP"), pr.push(`#define BUMP_UV${Lr.coordinatesIndex+1}`), rr = !0
          }
          if (this._enableReflectivity) {
            let Lr = !1;
            if ("PBRMetallicRoughnessMaterial" === tr.getClassName()) tr.metallicRoughnessTexture && (pr.push("#define ORMTEXTURE"), pr.push(`#define REFLECTIVITY_UV${tr.metallicRoughnessTexture.coordinatesIndex+1}`), pr.push("#define METALLICWORKFLOW"), rr = !0, Lr = !0), null != tr.metallic && (pr.push("#define METALLIC"), pr.push("#define METALLICWORKFLOW"), Lr = !0), null != tr.roughness && (pr.push("#define ROUGHNESS"), pr.push("#define METALLICWORKFLOW"), Lr = !0), Lr && (tr.baseTexture && (pr.push("#define ALBEDOTEXTURE"), pr.push(`#define ALBEDO_UV${tr.baseTexture.coordinatesIndex+1}`), tr.baseTexture.gammaSpace && pr.push("#define GAMMAALBEDO"), rr = !0), tr.baseColor && pr.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === tr.getClassName()) tr.specularGlossinessTexture ? (pr.push("#define SPECULARGLOSSINESSTEXTURE"), pr.push(`#define REFLECTIVITY_UV${tr.specularGlossinessTexture.coordinatesIndex+1}`), rr = !0, tr.specularGlossinessTexture.gammaSpace && pr.push("#define GAMMAREFLECTIVITYTEXTURE")) : tr.specularColor && pr.push("#define REFLECTIVITYCOLOR"), null != tr.glossiness && pr.push("#define GLOSSINESS");
            else if ("PBRMaterial" === tr.getClassName()) tr.metallicTexture && (pr.push("#define ORMTEXTURE"), pr.push(`#define REFLECTIVITY_UV${tr.metallicTexture.coordinatesIndex+1}`), pr.push("#define METALLICWORKFLOW"), rr = !0, Lr = !0), null != tr.metallic && (pr.push("#define METALLIC"), pr.push("#define METALLICWORKFLOW"), Lr = !0), null != tr.roughness && (pr.push("#define ROUGHNESS"), pr.push("#define METALLICWORKFLOW"), Lr = !0), Lr ? (tr.albedoTexture && (pr.push("#define ALBEDOTEXTURE"), pr.push(`#define ALBEDO_UV${tr.albedoTexture.coordinatesIndex+1}`), tr.albedoTexture.gammaSpace && pr.push("#define GAMMAALBEDO"), rr = !0), tr.albedoColor && pr.push("#define ALBEDOCOLOR")) : (tr.reflectivityTexture ? (pr.push("#define SPECULARGLOSSINESSTEXTURE"), pr.push(`#define REFLECTIVITY_UV${tr.reflectivityTexture.coordinatesIndex+1}`), tr.reflectivityTexture.gammaSpace && pr.push("#define GAMMAREFLECTIVITYTEXTURE"), rr = !0) : tr.reflectivityColor && pr.push("#define REFLECTIVITYCOLOR"), null != tr.microSurface && pr.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === tr.getClassName()) tr.specularTexture && (pr.push("#define REFLECTIVITYTEXTURE"), pr.push(`#define REFLECTIVITY_UV${tr.specularTexture.coordinatesIndex+1}`), tr.specularTexture.gammaSpace && pr.push("#define GAMMAREFLECTIVITYTEXTURE"), rr = !0), tr.specularColor && pr.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === tr.getClassName()) {
              const Lr = tr;
              pr.push("#define METALLIC"), pr.push("#define ROUGHNESS"), Lr._useRoughnessFromMetallicTextureGreen && Lr.baseMetalnessTexture ? (pr.push("#define ORMTEXTURE"), pr.push(`#define REFLECTIVITY_UV${Lr.baseMetalnessTexture.coordinatesIndex+1}`), rr = !0) : Lr.baseMetalnessTexture ? (pr.push("#define METALLIC_TEXTURE"), pr.push(`#define METALLIC_UV${Lr.baseMetalnessTexture.coordinatesIndex+1}`), rr = !0) : Lr.specularRoughnessTexture && (pr.push("#define ROUGHNESS_TEXTURE"), pr.push(`#define ROUGHNESS_UV${Lr.specularRoughnessTexture.coordinatesIndex+1}`), rr = !0), Lr.baseColorTexture && (pr.push("#define ALBEDOTEXTURE"), pr.push(`#define ALBEDO_UV${Lr.baseColorTexture.coordinatesIndex+1}`), Lr.baseColorTexture.gammaSpace && pr.push("#define GAMMAALBEDO"), rr = !0), Lr.baseColor && pr.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (pr.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === tr.getClassName())) {
            const Lr = tr;
            Lr.subsurfaceWeight > 0 && Lr.subsurfaceWeightTexture && (pr.push("#define SUBSURFACE_WEIGHT"), pr.push(`#define SUBSURFACEWEIGHT_UV${Lr.subsurfaceWeightTexture.coordinatesIndex+1}`), rr = !0), Lr.transmissionWeight > 0 && Lr.transmissionWeightTexture && (pr.push("#define TRANSMISSION_WEIGHT"), pr.push(`#define TRANSMISSIONWEIGHT_UV${Lr.transmissionWeightTexture.coordinatesIndex+1}`), rr = !0)
          }
          rr && (pr.push("#define NEED_UV"), Kr.isVerticesDataPresent(or.m.UVKind) && (sr.push(or.m.UVKind), pr.push("#define UV1"), Cr = !0), Kr.isVerticesDataPresent(or.m.UV2Kind) && (sr.push(or.m.UV2Kind), pr.push("#define UV2"), br = !0))
        }
        if (this._enableDepth && (pr.push("#define DEPTH"), pr.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (pr.push("#define NORMAL"), pr.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (pr.push("#define POSITION"), pr.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (pr.push("#define VELOCITY"), pr.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Kr) && pr.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (pr.push("#define VELOCITY_LINEAR"), pr.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Kr) && pr.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (pr.push("#define REFLECTIVITY"), pr.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (pr.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), pr.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          pr.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), pr.push("#define IRRADIANCE");
          const rr = this._scene;
          if (rr.environmentTexture) {
            const Lr = {};
            let sr = !1,
              Kr = 0;
            "OpenPBRMaterial" !== tr.getClassName() && "StandardMaterial" !== tr.getClassName() && "PBRMetallicRoughnessMaterial" !== tr.getClassName() && "PBRSpecularGlossinessMaterial" !== tr.getClassName() && "PBRMaterial" !== tr.getClassName() || (sr = !!tr.realtimeFiltering, Kr = tr.realtimeFilteringQuality || 0), (0, zr.Y)(rr, rr.environmentTexture, Lr, sr, Kr, !0);
            for (const rr in Lr) Lr[rr] && pr.push("#define " + rr);
            Lr.USEIRRADIANCEMAP || pr.push("#define SPHERICAL_HARMONICS");
            const Cr = rr.postProcessRenderPipelineManager.supportedPipelines.find((rr => "IBLShadowsRenderPipeline" === rr.getClassName()));
            if (Cr) {
              const rr = Cr;
              rr._getAccumulatedTexture() && (pr.push("#define IBL_SHADOW_TEXTURE"), rr.coloredShadows && pr.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (pr.push("#define OBJECT_ID"), pr.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (pr.push("#define MESH_BLEND_TAG"), pr.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && pr.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && pr.push("#define ENCODE_NORMAL"), Kr.useBones && Kr.computeBonesUsingShaders && Kr.skeleton ? (sr.push(or.m.MatricesIndicesKind), sr.push(or.m.MatricesWeightsKind), Kr.numBoneInfluencers > 4 && (sr.push(or.m.MatricesIndicesExtraKind), sr.push(or.m.MatricesWeightsExtraKind)), pr.push("#define NUM_BONE_INFLUENCERS " + Kr.numBoneInfluencers), pr.push("#define BONETEXTURE " + Kr.skeleton.isUsingTextureForMatrices), pr.push("#define BonesPerMesh " + (Kr.skeleton.bones.length + 1))) : (pr.push("#define NUM_BONE_INFLUENCERS 0"), pr.push("#define BONETEXTURE false"), pr.push("#define BonesPerMesh 0"));
        const kr = Kr.morphTargetManager ? (0, zr.P)(Kr.morphTargetManager, pr, sr, Kr, !0, !0, !1, Cr, br, !1) : 0;
        Lr && (pr.push("#define INSTANCES"), (0, zr.qb)(sr, this._enableVelocity || this._enableVelocityLinear), rr.getRenderingMesh().hasThinInstances && pr.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? pr.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : pr.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, RL.j)(tr, this._scene, pr);
        const Sr = this._scene.zB(),
          Rr = rr._getDrawWrapper(void 0, !0),
          Nr = Rr.defines,
          yr = pr.join("\n");
        return Nr !== yr && Rr.setEffect(Sr.createEffect("geometry", {
          attributes: sr,
          uniformsNames: oL,
          samplers: PL,
          defines: yr,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: kr
          },
          shaderLanguage: this.shaderLanguage
        }, Sr), yr), Rr.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(rr) {
        if (this._enableObjectId && 1 !== rr) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== rr) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = rr
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.zB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.Se.zB()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Se.zB().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const rr = [],
          Lr = [];
        let tr = 0;
        return this._enableDepth && (this._depthIndex = tr, tr++, rr.push("gBuffer_Depth"), Lr.push(this._textureTypesAndFormats[OL.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = tr, tr++, rr.push("gBuffer_Normal"), Lr.push(this._textureTypesAndFormats[OL.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = tr, tr++, rr.push("gBuffer_Position"), Lr.push(this._textureTypesAndFormats[OL.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = tr, tr++, rr.push("gBuffer_Velocity"), Lr.push(this._textureTypesAndFormats[OL.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = tr, tr++, rr.push("gBuffer_VelocityLinear"), Lr.push(this._textureTypesAndFormats[OL.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = tr, tr++, rr.push("gBuffer_Reflectivity"), Lr.push(this._textureTypesAndFormats[OL.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = tr, tr++, rr.push("gBuffer_ScreenspaceDepth"), Lr.push(this._textureTypesAndFormats[OL.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = tr, tr++, rr.push("gBuffer_Irradiance"), Lr.push(this._textureTypesAndFormats[OL.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = tr, tr++, rr.push("gBuffer_ObjectId"), Lr.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = tr, tr++, rr.push("gBuffer_MeshBlendTag"), Lr.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [tr, rr, Lr]
      }
      _createRenderTargets() {
        const rr = this._scene.zB(),
          [Lr, tr, pr] = this._assignRenderTargetIndices(),
          sr = Math.min(rr.getCaps().maxDrawBuffers ?? 1, 8);
        if (rr.getCaps().drawBuffersExtension && Lr > sr) throw new Error(`GeometryBufferRenderer: ${Lr} color attachments were requested, but this engine supports at most ${sr}`);
        let Cr = 0;
        rr._caps.textureFloat && rr._caps.textureFloatLinearFiltering ? Cr = 1 : rr._caps.textureHalfFloat && rr._caps.textureHalfFloatLinearFiltering && (Cr = 2);
        const br = this._getRenderTargetDimensions(),
          kr = [],
          Sr = [],
          Rr = [];
        for (const Kr of pr) Kr ? (kr.push(Kr.textureType), Sr.push(Kr.textureFormat), Rr.push(Kr.samplingMode ?? 2)) : (kr.push(Cr), Sr.push(5), Rr.push(2));
        if (this._normalsAreUnsigned = 11 === kr[OL.NORMAL_TEXTURE_TYPE] || 13 === kr[OL.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new nL("gBuffer", br, Lr, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: kr,
            formats: Sr,
            samplingModes: Rr,
            depthTextureFormat: this._depthFormat
          }, tr.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = Yr.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = Yr.f.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Nr = [!0],
          yr = [!1],
          qr = [!0];
        for (let Kr = 1; Kr < Lr; ++Kr) Nr.push(!0), qr.push(!1), yr.push(!0);
        const Br = rr.buildTextureLayout(Nr),
          ar = rr.buildTextureLayout(yr),
          er = rr.buildTextureLayout(qr);
        this._multiRenderTarget.onClearObservable.add((rr => {
          const Lr = this.useSpecificClearForDepthTexture ? ar : Br;
          rr.clearAttachments(this._clearColor, Lr, !0, !0, !0), this.useSpecificClearForDepthTexture && rr.clearAttachments(this._clearDepthColor, er, !0, !1, !1), rr.bindAttachments(Br)
        })), this._resizeObserver = rr.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Zr = rr => {
          const Lr = rr.getRenderingMesh(),
            tr = rr.getEffectiveMesh(),
            pr = this._scene,
            sr = pr.zB(),
            Cr = rr.Ka();
          if (!Cr) return;
          if (tr._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[tr.uniqueId] && (this._previousTransformationMatrices[tr.uniqueId] = {
              hN: Pr.c.Identity(),
              viewProjection: pr.getTransformMatrix()
            }, Lr.skeleton)) {
            const rr = Lr.skeleton.getTransformMatrices(Lr);
            this._previousBonesTransformationMatrices[Lr.uniqueId] = this._copyBonesTransformationMatrices(rr, new Float32Array(rr.length))
          }
          const br = Lr._getInstancesRenderList(rr._id, !!rr.getReplacementMesh());
          if (br.mustReturn) return;
          const kr = sr.getCaps().instancedArrays && (null !== br.visibleInstances[rr._id] || Lr.hasThinInstances),
            Sr = tr.getWorldMatrix();
          if (this.isReady(rr, kr)) {
            const Rr = rr._getDrawWrapper();
            if (!Rr) return;
            const Nr = Rr.effect;
            let yr;
            sr.enableEffect(Rr), kr || Lr._bind(rr, Nr, Cr.fillMode), this._useUbo ? ((0, zr.v)(Nr, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Nr.setMatrix("viewProjection", pr.getTransformMatrix()), Nr.setMatrix("view", pr.getViewMatrix()), this._scene.bindEyePosition(Nr, "vEyePosition"));
            if (Lr._instanceDataStorage.isFrozen || !Cr.backFaceCulling && null === Cr.sideOrientation) yr = Lr._effectiveSideOrientation;
            else {
              const rr = tr._getWorldMatrixDeterminant();
              yr = Cr._getEffectiveOrientation(Lr), rr < 0 && (yr = yr === Kr.c.ClockWiseSideOrientation ? Kr.c.CounterClockWiseSideOrientation : Kr.c.ClockWiseSideOrientation)
            }
            if (Cr._preBind(Rr, yr), Cr.needAlphaTestingForMesh(tr)) {
              const rr = Cr.getAlphaTestTexture();
              rr && (Nr.setTexture("diffuseSampler", rr), Nr.setMatrix("diffuseMatrix", rr.getTextureMatrix()), Nr.setFloat("alphaCutOff", Cr.alphaCutOff ?? .4))
            }
            if ((Cr.bumpTexture || Cr.normalTexture || Cr.geometryNormalTexture) && pr.zB().getCaps().standardDerivatives && Qr.b.BumpTextureEnabled) {
              const rr = Cr.bumpTexture || Cr.normalTexture || Cr.geometryNormalTexture;
              Nr.setFloat3("vBumpInfos", rr.coordinatesIndex, 1 / rr.level, Cr.parallaxScaleBias), Nr.setMatrix("bumpMatrix", rr.getTextureMatrix()), Nr.setTexture("bumpSampler", rr), Nr.setFloat2("vTangentSpaceParams", Cr.invertNormalMapX ? -1 : 1, Cr.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Cr.getClassName()) null !== Cr.metallicRoughnessTexture && (Nr.setTexture("reflectivitySampler", Cr.metallicRoughnessTexture), Nr.setMatrix("reflectivityMatrix", Cr.metallicRoughnessTexture.getTextureMatrix())), null !== Cr.metallic && Nr.setFloat("metallic", Cr.metallic), null !== Cr.roughness && Nr.setFloat("glossiness", 1 - Cr.roughness), null !== Cr.baseTexture && (Nr.setTexture("albedoSampler", Cr.baseTexture), Nr.setMatrix("albedoMatrix", Cr.baseTexture.getTextureMatrix())), null !== Cr.baseColor && Nr.setColor3("albedoColor", Cr.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Cr.getClassName()) null !== Cr.specularGlossinessTexture ? (Nr.setTexture("reflectivitySampler", Cr.specularGlossinessTexture), Nr.setMatrix("reflectivityMatrix", Cr.specularGlossinessTexture.getTextureMatrix())) : null !== Cr.specularColor && Nr.setColor3("reflectivityColor", Cr.specularColor), null !== Cr.glossiness && Nr.setFloat("glossiness", Cr.glossiness);
            else if ("PBRMaterial" === Cr.getClassName()) null !== Cr.metallicTexture && (Nr.setTexture("reflectivitySampler", Cr.metallicTexture), Nr.setMatrix("reflectivityMatrix", Cr.metallicTexture.getTextureMatrix())), null !== Cr.metallic && Nr.setFloat("metallic", Cr.metallic), null !== Cr.roughness && Nr.setFloat("glossiness", 1 - Cr.roughness), null !== Cr.roughness || null !== Cr.metallic || null !== Cr.metallicTexture ? (null !== Cr.albedoTexture && (Nr.setTexture("albedoSampler", Cr.albedoTexture), Nr.setMatrix("albedoMatrix", Cr.albedoTexture.getTextureMatrix())), null !== Cr.albedoColor && Nr.setColor3("albedoColor", Cr.albedoColor)) : (null !== Cr.reflectivityTexture ? (Nr.setTexture("reflectivitySampler", Cr.reflectivityTexture), Nr.setMatrix("reflectivityMatrix", Cr.reflectivityTexture.getTextureMatrix())) : null !== Cr.reflectivityColor && Nr.setColor3("reflectivityColor", Cr.reflectivityColor), null !== Cr.microSurface && Nr.setFloat("glossiness", Cr.microSurface));
            else if ("StandardMaterial" === Cr.getClassName()) null !== Cr.specularTexture && (Nr.setTexture("reflectivitySampler", Cr.specularTexture), Nr.setMatrix("reflectivityMatrix", Cr.specularTexture.getTextureMatrix())), null !== Cr.specularColor && Nr.setColor3("reflectivityColor", Cr.specularColor);
            else if ("OpenPBRMaterial" === Cr.getClassName()) {
              const rr = Cr;
              rr._useRoughnessFromMetallicTextureGreen && rr.baseMetalnessTexture ? (Nr.setTexture("reflectivitySampler", rr.baseMetalnessTexture), Nr.setMatrix("reflectivityMatrix", rr.baseMetalnessTexture.getTextureMatrix())) : rr.baseMetalnessTexture ? (Nr.setTexture("metallicSampler", rr.baseMetalnessTexture), Nr.setMatrix("metallicMatrix", rr.baseMetalnessTexture.getTextureMatrix())) : rr.specularRoughnessTexture && (Nr.setTexture("roughnessSampler", rr.specularRoughnessTexture), Nr.setMatrix("roughnessMatrix", rr.specularRoughnessTexture.getTextureMatrix())), Nr.setFloat("metallic", rr.baseMetalness), Nr.setFloat("glossiness", 1 - rr.specularRoughness), null !== rr.baseColorTexture && (Nr.setTexture("albedoSampler", rr.baseColorTexture), Nr.setMatrix("albedoMatrix", rr.baseColorTexture.getTextureMatrix())), null !== rr.baseColor && Nr.setColor3("albedoColor", rr.baseColor)
            }
            if (this._enableIrradiance && pr.environmentTexture) {
              const rr = pr.environmentTexture,
                Lr = pr.postProcessRenderPipelineManager.supportedPipelines.find((rr => "IBLShadowsRenderPipeline" === rr.getClassName()));
              if (Lr) {
                const rr = Lr._getAccumulatedTexture();
                rr && (Nr.setTexture("iblShadowSampler", rr), Nr.setFloat2("shadowTextureSize", rr.getSize().width, rr.getSize().height))
              }
              if (Nr.setMatrix("reflectionMatrix", rr.getReflectionTextureMatrix()), Nr.setFloat2("vReflectionInfos", rr.level * pr.iblIntensity, 0), Nr.setTexture("reflectionSampler", rr), rr.irradianceTexture && (Nr.setTexture("irradianceSampler", rr.irradianceTexture), rr.irradianceTexture._dominantDirection && Nr.setVector3("vReflectionDominantDirection", rr.irradianceTexture._dominantDirection)), rr.sphericalPolynomial) {
                const Lr = rr.sphericalPolynomial;
                if (Lr.preScaledHarmonics) {
                  const rr = Lr.preScaledHarmonics;
                  Nr.setVector3("vSphericalL00", rr.l00), Nr.setVector3("vSphericalL1_1", rr.l1_1), Nr.setVector3("vSphericalL10", rr.l10), Nr.setVector3("vSphericalL11", rr.l11), Nr.setVector3("vSphericalL2_2", rr.l2_2), Nr.setVector3("vSphericalL2_1", rr.l2_1), Nr.setVector3("vSphericalL20", rr.l20), Nr.setVector3("vSphericalL21", rr.l21), Nr.setVector3("vSphericalL22", rr.l22)
                } else Nr.setFloat3("vSphericalX", Lr.x.x, Lr.x.y, Lr.x.z), Nr.setFloat3("vSphericalY", Lr.y.x, Lr.y.y, Lr.y.z), Nr.setFloat3("vSphericalZ", Lr.z.x, Lr.z.y, Lr.z.z), Nr.setFloat3("vSphericalXX_ZZ", Lr.xx.x - Lr.zz.x, Lr.xx.y - Lr.zz.y, Lr.xx.z - Lr.zz.z), Nr.setFloat3("vSphericalYY_ZZ", Lr.yy.x - Lr.zz.x, Lr.yy.y - Lr.zz.y, Lr.yy.z - Lr.zz.z), Nr.setFloat3("vSphericalZZ", Lr.zz.x, Lr.zz.y, Lr.zz.z), Nr.setFloat3("vSphericalXY", Lr.xy.x, Lr.xy.y, Lr.xy.z), Nr.setFloat3("vSphericalYZ", Lr.yz.x, Lr.yz.y, Lr.yz.z), Nr.setFloat3("vSphericalZX", Lr.zx.x, Lr.zx.y, Lr.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Cr.getClassName()) {
                const rr = Cr;
                Nr.setFloat("vSubsurfaceWeight", rr.subsurfaceWeight), rr.subsurfaceWeightTexture && (Nr.setTexture("subsurfaceWeightSampler", rr.subsurfaceWeightTexture), Nr.setMatrix("subsurfaceWeightMatrix", rr.subsurfaceWeightTexture.getTextureMatrix())), Nr.setFloat("vTransmissionWeight", rr.transmissionWeight), rr.transmissionWeightTexture && (Nr.setTexture("transmissionWeightSampler", rr.transmissionWeightTexture), Nr.setMatrix("transmissionWeightMatrix", rr.transmissionWeightTexture.getTextureMatrix())), Nr.setFloat("vTransmissionScatterAnisotropy", rr.transmissionScatterAnisotropy), Nr.setFloat("vSubsurfaceScatterAnisotropy", rr.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, RL.g)(Nr, Cr, this._scene), Lr.useBones && Lr.computeBonesUsingShaders && Lr.skeleton) {
              const rr = Lr.skeleton;
              if (rr.isUsingTextureForMatrices && Nr.getUniformIndex("boneTextureInfo") > -1) {
                const tr = rr.getTransformMatrixTexture(Lr);
                Nr.setTexture("boneSampler", tr), Nr.setFloat2("boneTextureInfo", rr._textureWidth, rr._textureHeight)
              } else Nr.setMatrices("mBones", Lr.skeleton.getTransformMatrices(Lr));
              (this._enableVelocity || this._enableVelocityLinear) && Nr.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Lr.uniqueId])
            }
            if ((0, zr.s)(Lr, Nr), Lr.morphTargetManager && Lr.morphTargetManager.isUsingTextureForTargets && Lr.morphTargetManager._bind(Nr), (this._enableVelocity || this._enableVelocityLinear) && (Nr.setMatrix("previousWorld", this._previousTransformationMatrices[tr.uniqueId].hN), Nr.setMatrix("previousViewProjection", this._previousTransformationMatrices[tr.uniqueId].viewProjection)), this._enableObjectId) {
              let rr = Lr.uniqueId;
              if (this.objectIdProvider) rr = (0, qL.k)(Lr, this.objectIdProvider);
              else if (rr > 16777215) throw new Error(`Invalid geometry object ID ${rr} for mesh "${Lr.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Nr.setFloat("objectId", rr)
            }
            if (this._enableMeshBlendTag) {
              const rr = this.meshBlendTagProvider ? (0, qL.g)(Lr, this.meshBlendTagProvider) : Lr.meshBlendingTag;
              Nr.setInt("meshBlendTag", rr)
            }
            kr && Lr.hasThinInstances && Nr.setMatrix("world", Sr), Lr._processRendering(tr, rr, Nr, Cr.fillMode, br, kr, ((rr, Lr) => {
              rr || Nr.setMatrix("world", Lr)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[tr.uniqueId].hN = Sr.clone(), this._previousTransformationMatrices[tr.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Lr.skeleton && this._copyBonesTransformationMatrices(Lr.skeleton.getTransformMatrices(Lr), this._previousBonesTransformationMatrices[tr.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Lr, tr, pr) => {
          if ((pr || 0 === tr) && Lr.hY)
            for (let sr = 0; sr < Lr.hY.length; ++sr) {
              const tr = Lr.hY[sr],
                pr = tr.Ka(),
                Kr = tr.getRenderingMesh();
              if (!pr) continue;
              const Cr = Kr._getInstancesRenderList(tr._id, !!tr.getReplacementMesh()),
                br = rr.getCaps().instancedArrays && (null !== Cr.visibleInstances[tr._id] || Kr.hasThinInstances);
              if (!this.isReady(tr, br)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Lr, tr, pr, sr) => {
          let Kr;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.zB().bindAttachments(this._attachmentsFromPrePass)
          }
          if (sr.length) {
            for (rr.setColorWrite(!1), Kr = 0; Kr < sr.length; Kr++) Zr(sr.data[Kr]);
            rr.setColorWrite(!0)
          }
          for (Kr = 0; Kr < Lr.length; Kr++) Zr(Lr.data[Kr]);
          for (rr.setDepthWrite(!1), Kr = 0; Kr < tr.length; Kr++) Zr(tr.data[Kr]);
          if (this.renderTransparentMeshes)
            for (Kr = 0; Kr < pr.length; Kr++) Zr(pr.data[Kr]);
          rr.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const rr = this._scene.zB();
        return {
          width: Math.max(1, Math.floor(rr.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(rr.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(rr, Lr) {
        for (let tr = 0; tr < rr.length; tr++) Lr[tr] = rr[tr];
        return Lr
      }
    }
    OL.ForceGLSL = !1, OL.DEPTH_TEXTURE_TYPE = 0, OL.NORMAL_TEXTURE_TYPE = 1, OL.POSITION_TEXTURE_TYPE = 2, OL.VELOCITY_TEXTURE_TYPE = 3, OL.REFLECTIVITY_TEXTURE_TYPE = 4, OL.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, OL.VELOCITY_LINEAR_TEXTURE_TYPE = 6, OL.IRRADIANCE_TEXTURE_TYPE = 7, OL.OBJECT_ID_TEXTURE_TYPE = 8, OL.MESH_BLEND_TAG_TEXTURE_TYPE = 9, OL._SceneComponentInitialization = rr => {
      throw (0, ZL.k)("GeometryBufferRendererSceneComponent")
    };
    var AL = tr(39332);
    const dL = {
      effect: null,
      subMesh: null
    };

    function IL(rr) {
      if ("number" === typeof rr) return 1;
      if (rr instanceof Pr.n) return 2;
      if (rr instanceof Pr.r || rr instanceof Mr.d) return 3;
      if (rr instanceof Pr.u || rr instanceof Mr.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class XL {
      populateVectorFromLinkedProperties(rr) {
        const Lr = IL(rr);
        for (const tr in this.linkedProperties) {
          const rr = this.linkedProperties[tr],
            pr = rr.numComponents;
          if (Lr < pr || rr.targetUniformComponentOffset > Lr - pr) return void(1 == pr ? Hr.b.Error(`Float property ${rr.name} has an offset that is too large.`) : Hr.b.Error(`Vector${pr} property ${rr.name} won't fit in Vector${Lr} or has an offset that is too large.`));
          "number" === typeof rr.value ? XL._tmpArray[rr.targetUniformComponentOffset] = rr.value : rr.value.toArray(XL._tmpArray, rr.targetUniformComponentOffset)
        }
        rr.aN(XL._tmpArray)
      }
      constructor(rr, Lr) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = rr, this.numComponents = Lr
      }
    }
    XL._tmpArray = [0, 0, 0, 0];
    class ML {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = rr, this.targetUniformName = tr, this.defaultValue = Lr, this.value = Lr, this.targetUniformComponentNum = pr, this.targetUniformComponentOffset = sr, this.requiredDefine = Kr
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : IL(this.defaultValue)
      }
    }
    class hL {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(rr, Lr, tr) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = rr, this.samplerPrefix = Lr, this.textureDefine = tr
      }
    }
    class mL extends((0, aL.c)((0, BL.c)(Or.b))) {}
    class GL extends(function(rr) {
      return class extends rr {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(mL)) {}
    class QL extends((0, hr.f)(GL)) {
      constructor(rr) {
        super(rr), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class VL extends((0, eL.b)(Gr.b)) {}
    let zL = (() => {
        var rr, Lr, pr, sr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, Fr, ir, nr, Dr, Wr, Or, Ar, dr, Ir, hr, Gr, Ur, rL, LL, tL, pL, sL, KL, CL, bL, kL, SL, BL, aL, eL, ZL, vL, wL, xL, jL, gL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, AL, IL, mL, GL, zL, UL, rt, Lt, tt, pt, st, Kt, Ct, bt, kt, St, Rt, Nt, yt, qt, Bt, et, Zt, vt, wt, xt, jt, gt, ct, lt, ft, ut, Ht, Et, Yt;
        let Ft, it, nt, Dt, Tt, Jt, Wt, Pt, ot, Ot, At, dt, It, Xt, Mt, ht, mt, Gt, Qt, Vt, zt, Ut, rp, Lp, tp, pp, sp, Kp, Cp, bp, kp, Sp, Rp, Np, yp, qp, Bp, ap, ep, Zp, vp, wp, xp, jp, gp, cp, lp, fp, Hp, Ep, Yp, Fp, ip, np, Dp, Tp, Jp, Wp, Pp, op, Op, Ap, dp, Ip, Xp, Mp, hp, mp, Gp, Qp, Vp, zp, Up, rs, Ls, ts, ps, ss, Ks, Cs, bs, ks, Ss, Rs, Ns, ys, qs, Bs, as, es, Zs, vs, ws, xs, gs, cs, ls, fs, us, Hs, Es, Ys, Fs, is, ns, Ds = VL,
          Ts = [],
          Ws = [],
          Ps = [],
          os = [],
          Os = [],
          As = [],
          ds = [],
          Is = [],
          Xs = [],
          Ms = [],
          hs = [],
          ms = [],
          Gs = [],
          Qs = [],
          Vs = [],
          zs = [],
          Us = [],
          rK = [],
          LK = [],
          tK = [],
          pK = [],
          sK = [],
          KK = [],
          CK = [],
          bK = [],
          kK = [],
          SK = [],
          RK = [],
          NK = [],
          yK = [],
          qK = [],
          BK = [],
          aK = [],
          eK = [],
          ZK = [],
          vK = [],
          wK = [],
          xK = [],
          jK = [],
          gK = [],
          cK = [],
          lK = [],
          fK = [],
          uK = [],
          HK = [],
          EK = [],
          YK = [],
          FK = [],
          iK = [],
          nK = [],
          DK = [],
          TK = [],
          JK = [],
          WK = [],
          PK = [],
          oK = [],
          OK = [],
          AK = [],
          dK = [],
          IK = [],
          XK = [],
          MK = [],
          hK = [],
          mK = [],
          GK = [],
          QK = [],
          VK = [],
          zK = [],
          UK = [],
          rC = [],
          LC = [],
          tC = [],
          pC = [],
          sC = [],
          KC = [],
          CC = [],
          bC = [],
          kC = [],
          SC = [],
          RC = [],
          NC = [],
          yC = [],
          qC = [],
          BC = [],
          aC = [],
          eC = [],
          ZC = [],
          vC = [],
          wC = [],
          xC = [],
          jC = [],
          gC = [],
          cC = [],
          lC = [],
          fC = [],
          uC = [],
          HC = [],
          EC = [],
          YC = [],
          FC = [],
          iC = [],
          nC = [],
          DC = [],
          TC = [],
          JC = [],
          WC = [],
          PC = [],
          oC = [],
          OC = [],
          AC = [],
          dC = [],
          IC = [],
          XC = [],
          MC = [],
          hC = [],
          mC = [],
          GC = [],
          QC = [],
          VC = [],
          zC = [],
          UC = [],
          rb = [],
          Lb = [],
          tb = [],
          pb = [],
          sb = [],
          Kb = [],
          Cb = [],
          bb = [],
          kb = [],
          Sb = [],
          Rb = [],
          Nb = [],
          yb = [],
          qb = [],
          Bb = [],
          ab = [],
          eb = [],
          Zb = [],
          vb = [],
          wb = [],
          xb = [],
          jb = [],
          gb = [],
          cb = [],
          lb = [],
          fb = [],
          ub = [],
          Hb = [],
          Eb = [],
          Yb = [],
          Fb = [],
          ib = [],
          nb = [],
          Db = [],
          Tb = [],
          Jb = [],
          Wb = [],
          Pb = [],
          ob = [],
          Ob = [],
          Ab = [],
          db = [],
          Ib = [],
          Xb = [],
          Mb = [],
          hb = [],
          mb = [],
          Gb = [],
          Qb = [],
          Vb = [],
          zb = [],
          Ub = [],
          rk = [],
          Lk = [],
          tk = [],
          pk = [],
          sk = [],
          Kk = [],
          Ck = [],
          bk = [],
          kk = [],
          Sk = [],
          Rk = [],
          Nk = [],
          yk = [],
          qk = [],
          Bk = [],
          ak = [],
          ek = [],
          Zk = [],
          vk = [],
          wk = [],
          xk = [],
          jk = [],
          gk = [],
          ck = [],
          lk = [],
          fk = [],
          uk = [],
          Hk = [],
          Ek = [],
          Yk = [],
          Fk = [],
          ik = [];
        return rr = class extends Ds {
          get baseWeight() {
            return (0, fr.c)(this, Lr, "f")
          }
          set baseWeight(rr) {
            (0, fr.g)(this, Lr, rr, "f")
          }
          get baseWeightTexture() {
            return (0, fr.c)(this, pr, "f")
          }
          set baseWeightTexture(rr) {
            (0, fr.g)(this, pr, rr, "f")
          }
          get baseColor() {
            return (0, fr.c)(this, sr, "f")
          }
          set baseColor(rr) {
            (0, fr.g)(this, sr, rr, "f")
          }
          get baseColorTexture() {
            return (0, fr.c)(this, Cr, "f")
          }
          set baseColorTexture(rr) {
            (0, fr.g)(this, Cr, rr, "f")
          }
          get baseDiffuseRoughness() {
            return (0, fr.c)(this, br, "f")
          }
          set baseDiffuseRoughness(rr) {
            (0, fr.g)(this, br, rr, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, fr.c)(this, kr, "f")
          }
          set baseDiffuseRoughnessTexture(rr) {
            (0, fr.g)(this, kr, rr, "f")
          }
          get baseMetalness() {
            return (0, fr.c)(this, Sr, "f")
          }
          set baseMetalness(rr) {
            (0, fr.g)(this, Sr, rr, "f")
          }
          get baseMetalnessTexture() {
            return (0, fr.c)(this, Rr, "f")
          }
          set baseMetalnessTexture(rr) {
            (0, fr.g)(this, Rr, rr, "f")
          }
          get specularWeight() {
            return (0, fr.c)(this, Nr, "f")
          }
          set specularWeight(rr) {
            (0, fr.g)(this, Nr, rr, "f")
          }
          get specularWeightTexture() {
            return (0, fr.c)(this, yr, "f")
          }
          set specularWeightTexture(rr) {
            (0, fr.g)(this, yr, rr, "f")
          }
          get specularColor() {
            return (0, fr.c)(this, qr, "f")
          }
          set specularColor(rr) {
            (0, fr.g)(this, qr, rr, "f")
          }
          get specularColorTexture() {
            return (0, fr.c)(this, Br, "f")
          }
          set specularColorTexture(rr) {
            (0, fr.g)(this, Br, rr, "f")
          }
          get specularRoughness() {
            return (0, fr.c)(this, ar, "f")
          }
          set specularRoughness(rr) {
            (0, fr.g)(this, ar, rr, "f")
          }
          get specularRoughnessTexture() {
            return (0, fr.c)(this, er, "f")
          }
          set specularRoughnessTexture(rr) {
            (0, fr.g)(this, er, rr, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, fr.c)(this, Zr, "f")
          }
          set specularRoughnessAnisotropy(rr) {
            (0, fr.g)(this, Zr, rr, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, fr.c)(this, vr, "f")
          }
          set specularRoughnessAnisotropyTexture(rr) {
            (0, fr.g)(this, vr, rr, "f")
          }
          get specularIor() {
            return (0, fr.c)(this, wr, "f")
          }
          set specularIor(rr) {
            (0, fr.g)(this, wr, rr, "f")
          }
          get transmissionWeight() {
            return (0, fr.c)(this, xr, "f")
          }
          set transmissionWeight(rr) {
            (0, fr.g)(this, xr, rr, "f")
          }
          get transmissionWeightTexture() {
            return (0, fr.c)(this, jr, "f")
          }
          set transmissionWeightTexture(rr) {
            (0, fr.g)(this, jr, rr, "f")
          }
          get transmissionColor() {
            return (0, fr.c)(this, gr, "f")
          }
          set transmissionColor(rr) {
            (0, fr.g)(this, gr, rr, "f")
          }
          get transmissionColorTexture() {
            return (0, fr.c)(this, cr, "f")
          }
          set transmissionColorTexture(rr) {
            (0, fr.g)(this, cr, rr, "f")
          }
          get transmissionDepth() {
            return (0, fr.c)(this, lr, "f")
          }
          set transmissionDepth(rr) {
            (0, fr.g)(this, lr, rr, "f")
          }
          get transmissionDepthTexture() {
            return (0, fr.c)(this, Fr, "f")
          }
          set transmissionDepthTexture(rr) {
            (0, fr.g)(this, Fr, rr, "f")
          }
          get transmissionScatter() {
            return (0, fr.c)(this, ir, "f")
          }
          set transmissionScatter(rr) {
            (0, fr.g)(this, ir, rr, "f")
          }
          get transmissionScatterTexture() {
            return (0, fr.c)(this, nr, "f")
          }
          set transmissionScatterTexture(rr) {
            (0, fr.g)(this, nr, rr, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, fr.c)(this, Dr, "f")
          }
          set transmissionScatterAnisotropy(rr) {
            (0, fr.g)(this, Dr, rr, "f")
          }
          get transmissionDispersionScale() {
            return (0, fr.c)(this, Wr, "f")
          }
          set transmissionDispersionScale(rr) {
            (0, fr.g)(this, Wr, rr, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, fr.c)(this, Or, "f")
          }
          set transmissionDispersionScaleTexture(rr) {
            (0, fr.g)(this, Or, rr, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, fr.c)(this, Ar, "f")
          }
          set transmissionDispersionAbbeNumber(rr) {
            (0, fr.g)(this, Ar, rr, "f")
          }
          get subsurfaceWeight() {
            return (0, fr.c)(this, dr, "f")
          }
          set subsurfaceWeight(rr) {
            (0, fr.g)(this, dr, rr, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, fr.c)(this, Ir, "f")
          }
          set subsurfaceWeightTexture(rr) {
            (0, fr.g)(this, Ir, rr, "f")
          }
          get subsurfaceColor() {
            return (0, fr.c)(this, hr, "f")
          }
          set subsurfaceColor(rr) {
            (0, fr.g)(this, hr, rr, "f")
          }
          get subsurfaceColorTexture() {
            return (0, fr.c)(this, Gr, "f")
          }
          set subsurfaceColorTexture(rr) {
            (0, fr.g)(this, Gr, rr, "f")
          }
          get subsurfaceRadius() {
            return (0, fr.c)(this, Ur, "f")
          }
          set subsurfaceRadius(rr) {
            (0, fr.g)(this, Ur, rr, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, fr.c)(this, rL, "f")
          }
          set subsurfaceRadiusScale(rr) {
            (0, fr.g)(this, rL, rr, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, fr.c)(this, LL, "f")
          }
          set subsurfaceRadiusScaleTexture(rr) {
            (0, fr.g)(this, LL, rr, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, fr.c)(this, tL, "f")
          }
          set subsurfaceScatterAnisotropy(rr) {
            (0, fr.g)(this, tL, rr, "f")
          }
          get coatWeight() {
            return (0, fr.c)(this, pL, "f")
          }
          set coatWeight(rr) {
            (0, fr.g)(this, pL, rr, "f")
          }
          get coatWeightTexture() {
            return (0, fr.c)(this, sL, "f")
          }
          set coatWeightTexture(rr) {
            (0, fr.g)(this, sL, rr, "f")
          }
          get coatColor() {
            return (0, fr.c)(this, KL, "f")
          }
          set coatColor(rr) {
            (0, fr.g)(this, KL, rr, "f")
          }
          get coatColorTexture() {
            return (0, fr.c)(this, CL, "f")
          }
          set coatColorTexture(rr) {
            (0, fr.g)(this, CL, rr, "f")
          }
          get coatRoughness() {
            return (0, fr.c)(this, bL, "f")
          }
          set coatRoughness(rr) {
            (0, fr.g)(this, bL, rr, "f")
          }
          get coatRoughnessTexture() {
            return (0, fr.c)(this, kL, "f")
          }
          set coatRoughnessTexture(rr) {
            (0, fr.g)(this, kL, rr, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, fr.c)(this, SL, "f")
          }
          set coatRoughnessAnisotropy(rr) {
            (0, fr.g)(this, SL, rr, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, fr.c)(this, BL, "f")
          }
          set coatRoughnessAnisotropyTexture(rr) {
            (0, fr.g)(this, BL, rr, "f")
          }
          get coatIor() {
            return (0, fr.c)(this, aL, "f")
          }
          set coatIor(rr) {
            (0, fr.g)(this, aL, rr, "f")
          }
          get coatDarkening() {
            return (0, fr.c)(this, eL, "f")
          }
          set coatDarkening(rr) {
            (0, fr.g)(this, eL, rr, "f")
          }
          get coatDarkeningTexture() {
            return (0, fr.c)(this, ZL, "f")
          }
          set coatDarkeningTexture(rr) {
            (0, fr.g)(this, ZL, rr, "f")
          }
          get fuzzWeight() {
            return (0, fr.c)(this, vL, "f")
          }
          set fuzzWeight(rr) {
            (0, fr.g)(this, vL, rr, "f")
          }
          get fuzzWeightTexture() {
            return (0, fr.c)(this, wL, "f")
          }
          set fuzzWeightTexture(rr) {
            (0, fr.g)(this, wL, rr, "f")
          }
          get fuzzColor() {
            return (0, fr.c)(this, xL, "f")
          }
          set fuzzColor(rr) {
            (0, fr.g)(this, xL, rr, "f")
          }
          get fuzzColorTexture() {
            return (0, fr.c)(this, jL, "f")
          }
          set fuzzColorTexture(rr) {
            (0, fr.g)(this, jL, rr, "f")
          }
          get fuzzRoughness() {
            return (0, fr.c)(this, gL, "f")
          }
          set fuzzRoughness(rr) {
            (0, fr.g)(this, gL, rr, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, fr.c)(this, fL, "f")
          }
          set fuzzRoughnessTexture(rr) {
            (0, fr.g)(this, fL, rr, "f")
          }
          get geometryThinWalled() {
            return (0, fr.c)(this, uL, "f")
          }
          set geometryThinWalled(rr) {
            (0, fr.g)(this, uL, rr, "f")
          }
          get geometryNormalTexture() {
            return (0, fr.c)(this, HL, "f")
          }
          set geometryNormalTexture(rr) {
            (0, fr.g)(this, HL, rr, "f")
          }
          get geometryTangent() {
            return (0, fr.c)(this, EL, "f")
          }
          set geometryTangent(rr) {
            (0, fr.g)(this, EL, rr, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(rr) {
            this.geometryTangent = new Pr.n(Math.cos(rr), Math.sin(rr))
          }
          get geometryTangentTexture() {
            return (0, fr.c)(this, YL, "f")
          }
          set geometryTangentTexture(rr) {
            (0, fr.g)(this, YL, rr, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, fr.c)(this, FL, "f")
          }
          set geometryCoatNormalTexture(rr) {
            (0, fr.g)(this, FL, rr, "f")
          }
          get geometryCoatTangent() {
            return (0, fr.c)(this, iL, "f")
          }
          set geometryCoatTangent(rr) {
            (0, fr.g)(this, iL, rr, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(rr) {
            this.geometryCoatTangent = new Pr.n(Math.cos(rr), Math.sin(rr))
          }
          get geometryCoatTangentTexture() {
            return (0, fr.c)(this, nL, "f")
          }
          set geometryCoatTangentTexture(rr) {
            (0, fr.g)(this, nL, rr, "f")
          }
          get geometryOpacity() {
            return (0, fr.c)(this, DL, "f")
          }
          set geometryOpacity(rr) {
            (0, fr.g)(this, DL, rr, "f")
          }
          get geometryOpacityTexture() {
            return (0, fr.c)(this, TL, "f")
          }
          set geometryOpacityTexture(rr) {
            (0, fr.g)(this, TL, rr, "f")
          }
          get geometryThickness() {
            return (0, fr.c)(this, JL, "f")
          }
          set geometryThickness(rr) {
            (0, fr.g)(this, JL, rr, "f")
          }
          get geometryThicknessTexture() {
            return (0, fr.c)(this, WL, "f")
          }
          set geometryThicknessTexture(rr) {
            (0, fr.g)(this, WL, rr, "f")
          }
          get emissionLuminance() {
            return (0, fr.c)(this, PL, "f")
          }
          set emissionLuminance(rr) {
            (0, fr.g)(this, PL, rr, "f")
          }
          get emissionColor() {
            return (0, fr.c)(this, oL, "f")
          }
          set emissionColor(rr) {
            (0, fr.g)(this, oL, rr, "f")
          }
          get emissionColorTexture() {
            return (0, fr.c)(this, AL, "f")
          }
          set emissionColorTexture(rr) {
            (0, fr.g)(this, AL, rr, "f")
          }
          get thinFilmWeight() {
            return (0, fr.c)(this, IL, "f")
          }
          set thinFilmWeight(rr) {
            (0, fr.g)(this, IL, rr, "f")
          }
          get thinFilmWeightTexture() {
            return (0, fr.c)(this, mL, "f")
          }
          set thinFilmWeightTexture(rr) {
            (0, fr.g)(this, mL, rr, "f")
          }
          get thinFilmThickness() {
            return (0, fr.c)(this, GL, "f")
          }
          set thinFilmThickness(rr) {
            (0, fr.g)(this, GL, rr, "f")
          }
          get thinFilmThicknessMin() {
            return (0, fr.c)(this, zL, "f")
          }
          set thinFilmThicknessMin(rr) {
            (0, fr.g)(this, zL, rr, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, fr.c)(this, UL, "f")
          }
          set thinFilmThicknessTexture(rr) {
            (0, fr.g)(this, UL, rr, "f")
          }
          get thinFilmIor() {
            return (0, fr.c)(this, rt, "f")
          }
          set thinFilmIor(rr) {
            (0, fr.g)(this, rt, rr, "f")
          }
          get ambientOcclusionTexture() {
            return (0, fr.c)(this, Lt, "f")
          }
          set ambientOcclusionTexture(rr) {
            (0, fr.g)(this, Lt, rr, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(rr) {
            this._sssQuality !== rr && (this._sssQuality = rr, this.Zsr(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(rr) {
            this._sssIrradianceTexture !== rr && (this._sssIrradianceTexture = rr, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(rr) {
            this._sssDepthTexture !== rr && (this._sssDepthTexture = rr, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, fr.c)(this, tt, "f")
          }
          set directIntensity(rr) {
            (0, fr.g)(this, tt, rr, "f")
          }
          get environmentIntensity() {
            return (0, fr.c)(this, pt, "f")
          }
          set environmentIntensity(rr) {
            (0, fr.g)(this, pt, rr, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, fr.c)(this, st, "f")
          }
          set useSpecularWeightFromTextureAlpha(rr) {
            (0, fr.g)(this, st, rr, "f")
          }
          get forceAlphaTest() {
            return (0, fr.c)(this, Kt, "f")
          }
          set forceAlphaTest(rr) {
            (0, fr.g)(this, Kt, rr, "f")
          }
          get alphaCutOff() {
            return (0, fr.c)(this, Ct, "f")
          }
          set alphaCutOff(rr) {
            (0, fr.g)(this, Ct, rr, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, fr.c)(this, bt, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(rr) {
            (0, fr.g)(this, bt, rr, "f")
          }
          get useAmbientInGrayScale() {
            return (0, fr.c)(this, kt, "f")
          }
          set useAmbientInGrayScale(rr) {
            (0, fr.g)(this, kt, rr, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Mr.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Kr.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(rr) {
            rr !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = rr ? Kr.c.LIGHTFALLOFF_PHYSICAL : Kr.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Kr.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(rr) {
            rr !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = rr ? Kr.c.LIGHTFALLOFF_GLTF : Kr.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, fr.c)(this, St, "f")
          }
          set useObjectSpaceNormalMap(rr) {
            (0, fr.g)(this, St, rr, "f")
          }
          get useParallax() {
            return (0, fr.c)(this, Rt, "f")
          }
          set useParallax(rr) {
            (0, fr.g)(this, Rt, rr, "f")
          }
          get useParallaxOcclusion() {
            return (0, fr.c)(this, Nt, "f")
          }
          set useParallaxOcclusion(rr) {
            (0, fr.g)(this, Nt, rr, "f")
          }
          get parallaxScaleBias() {
            return (0, fr.c)(this, yt, "f")
          }
          set parallaxScaleBias(rr) {
            (0, fr.g)(this, yt, rr, "f")
          }
          get disableLighting() {
            return (0, fr.c)(this, qt, "f")
          }
          set disableLighting(rr) {
            (0, fr.g)(this, qt, rr, "f")
          }
          get forceIrradianceInFragment() {
            return (0, fr.c)(this, Bt, "f")
          }
          set forceIrradianceInFragment(rr) {
            (0, fr.g)(this, Bt, rr, "f")
          }
          get maxSimultaneousLights() {
            return (0, fr.c)(this, et, "f")
          }
          set maxSimultaneousLights(rr) {
            (0, fr.g)(this, et, rr, "f")
          }
          get invertNormalMapX() {
            return (0, fr.c)(this, Zt, "f")
          }
          set invertNormalMapX(rr) {
            (0, fr.g)(this, Zt, rr, "f")
          }
          get invertNormalMapY() {
            return (0, fr.c)(this, vt, "f")
          }
          set invertNormalMapY(rr) {
            (0, fr.g)(this, vt, rr, "f")
          }
          get twoSidedLighting() {
            return (0, fr.c)(this, wt, "f")
          }
          set twoSidedLighting(rr) {
            (0, fr.g)(this, wt, rr, "f")
          }
          get useAlphaFresnel() {
            return (0, fr.c)(this, xt, "f")
          }
          set useAlphaFresnel(rr) {
            (0, fr.g)(this, xt, rr, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, fr.c)(this, jt, "f")
          }
          set useLinearAlphaFresnel(rr) {
            (0, fr.g)(this, jt, rr, "f")
          }
          get environmentBRDFTexture() {
            return (0, fr.c)(this, gt, "f")
          }
          set environmentBRDFTexture(rr) {
            (0, fr.g)(this, gt, rr, "f")
          }
          get forceNormalForward() {
            return (0, fr.c)(this, ct, "f")
          }
          set forceNormalForward(rr) {
            (0, fr.g)(this, ct, rr, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, fr.c)(this, lt, "f")
          }
          set enableSpecularAntiAliasing(rr) {
            (0, fr.g)(this, lt, rr, "f")
          }
          get useHorizonOcclusion() {
            return (0, fr.c)(this, ft, "f")
          }
          set useHorizonOcclusion(rr) {
            (0, fr.g)(this, ft, rr, "f")
          }
          get useRadianceOcclusion() {
            return (0, fr.c)(this, ut, "f")
          }
          set useRadianceOcclusion(rr) {
            (0, fr.g)(this, ut, rr, "f")
          }
          get unlit() {
            return (0, fr.c)(this, Ht, "f")
          }
          set unlit(rr) {
            (0, fr.g)(this, Ht, rr, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, fr.c)(this, Et, "f")
          }
          set applyDecalMapAfterDetailMap(rr) {
            (0, fr.g)(this, Et, rr, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(rr) {
            this._backgroundRefractionTexture = rr, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(rr) {
            this._refractionHighQualityBlur !== rr && (this._refractionHighQualityBlur = rr, this.Zsr(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(rr) {
            this._realTimeFiltering = rr, this.Zsr(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(rr) {
            this._realTimeFilteringQuality = rr, this.Zsr(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(rr) {
            this._fuzzSampleNumber = rr, this.Zsr(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, fr.c)(this, Yt, "f")
          }
          set debugMode(rr) {
            (0, fr.g)(this, Yt, rr, "f")
          }
          constructor(tr, ur) {
            super(tr, ur, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || rr.ForceGLSL), Lr.set(this, ((0, fr.j)(this, Ts), (0, fr.j)(this, Ws, void 0))), this._baseWeight = ((0, fr.j)(this, Ps), new ML("base_weight", 1, "vBaseWeight", 1)), pr.set(this, (0, fr.j)(this, os, void 0)), this._baseWeightTexture = ((0, fr.j)(this, Os), new hL("base_weight", "baseWeight", "BASE_WEIGHT")), sr.set(this, (0, fr.j)(this, As, void 0)), this._baseColor = ((0, fr.j)(this, ds), new ML("base_color", Mr.d.White(), "vBaseColor", 4)), Cr.set(this, (0, fr.j)(this, Is, void 0)), this._baseColorTexture = ((0, fr.j)(this, Xs), new hL("base_color", "baseColor", "BASE_COLOR")), br.set(this, (0, fr.j)(this, Ms, void 0)), this._baseDiffuseRoughness = ((0, fr.j)(this, hs), new ML("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), kr.set(this, (0, fr.j)(this, ms, void 0)), this._baseDiffuseRoughnessTexture = ((0, fr.j)(this, Gs), new hL("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), Sr.set(this, (0, fr.j)(this, Qs, void 0)), this._baseMetalness = ((0, fr.j)(this, Vs), new ML("base_metalness", 0, "vReflectanceInfo", 4, 0)), Rr.set(this, (0, fr.j)(this, zs, void 0)), this._baseMetalnessTexture = ((0, fr.j)(this, Us), new hL("base_metalness", "baseMetalness", "BASE_METALNESS")), Nr.set(this, (0, fr.j)(this, rK, void 0)), this._specularWeight = ((0, fr.j)(this, LK), new ML("specular_weight", 1, "vReflectanceInfo", 4, 3)), yr.set(this, (0, fr.j)(this, tK, void 0)), this._specularWeightTexture = ((0, fr.j)(this, pK), new hL("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), qr.set(this, (0, fr.j)(this, sK, void 0)), this._specularColor = ((0, fr.j)(this, KK), new ML("specular_color", Mr.d.White(), "vSpecularColor", 4)), Br.set(this, (0, fr.j)(this, CK, void 0)), this._specularColorTexture = ((0, fr.j)(this, bK), new hL("specular_color", "specularColor", "SPECULAR_COLOR")), ar.set(this, (0, fr.j)(this, kK, void 0)), this._specularRoughness = ((0, fr.j)(this, SK), new ML("specular_roughness", .3, "vReflectanceInfo", 4, 1)), er.set(this, (0, fr.j)(this, RK, void 0)), this._specularRoughnessTexture = ((0, fr.j)(this, NK), new hL("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Zr.set(this, (0, fr.j)(this, yK, void 0)), this._specularRoughnessAnisotropy = ((0, fr.j)(this, qK), new ML("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), vr.set(this, (0, fr.j)(this, BK, void 0)), this._specularRoughnessAnisotropyTexture = ((0, fr.j)(this, aK), new hL("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), wr.set(this, (0, fr.j)(this, eK, void 0)), this._specularIor = ((0, fr.j)(this, ZK), new ML("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), xr.set(this, (0, fr.j)(this, vK, void 0)), this._transmissionWeight = ((0, fr.j)(this, wK), new ML("transmission_weight", 0, "vTransmissionWeight", 1)), jr.set(this, (0, fr.j)(this, xK, void 0)), this._transmissionWeightTexture = ((0, fr.j)(this, jK), new hL("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), gr.set(this, (0, fr.j)(this, gK, void 0)), this._transmissionColor = ((0, fr.j)(this, cK), new ML("transmission_color", Mr.d.White(), "vTransmissionColor", 3, 0)), cr.set(this, (0, fr.j)(this, lK, void 0)), this._transmissionColorTexture = ((0, fr.j)(this, fK), new hL("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), lr.set(this, (0, fr.j)(this, uK, void 0)), this._transmissionDepth = ((0, fr.j)(this, HK), new ML("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Fr.set(this, (0, fr.j)(this, EK, void 0)), this._transmissionDepthTexture = ((0, fr.j)(this, YK), new hL("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), ir.set(this, (0, fr.j)(this, FK, void 0)), this._transmissionScatter = ((0, fr.j)(this, iK), new ML("transmission_scatter", Mr.d.Black(), "vTransmissionScatter", 3, 0)), nr.set(this, (0, fr.j)(this, nK, void 0)), this._transmissionScatterTexture = ((0, fr.j)(this, DK), new hL("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), Dr.set(this, (0, fr.j)(this, TK, void 0)), this._transmissionScatterAnisotropy = ((0, fr.j)(this, JK), new ML("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), Wr.set(this, (0, fr.j)(this, WK, void 0)), this._transmissionDispersionScale = ((0, fr.j)(this, PK), new ML("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), Or.set(this, (0, fr.j)(this, oK, void 0)), this._transmissionDispersionScaleTexture = ((0, fr.j)(this, OK), new hL("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), Ar.set(this, (0, fr.j)(this, AK, void 0)), this._transmissionDispersionAbbeNumber = ((0, fr.j)(this, dK), new ML("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), dr.set(this, (0, fr.j)(this, IK, void 0)), this._subsurfaceWeight = ((0, fr.j)(this, XK), new ML("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), Ir.set(this, (0, fr.j)(this, MK, void 0)), this._subsurfaceWeightTexture = ((0, fr.j)(this, hK), new hL("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), hr.set(this, (0, fr.j)(this, mK, void 0)), this._subsurfaceColor = ((0, fr.j)(this, GK), new ML("subsurface_color", new Mr.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), Gr.set(this, (0, fr.j)(this, QK, void 0)), this._subsurfaceColorTexture = ((0, fr.j)(this, VK), new hL("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), Ur.set(this, (0, fr.j)(this, zK, void 0)), this._subsurfaceRadius = ((0, fr.j)(this, UK), new ML("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), rL.set(this, (0, fr.j)(this, rC, void 0)), this._subsurfaceRadiusScale = ((0, fr.j)(this, LC), new ML("subsurface_radius_scale", new Mr.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), LL.set(this, (0, fr.j)(this, tC, void 0)), this._subsurfaceRadiusScaleTexture = ((0, fr.j)(this, pC), new hL("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), tL.set(this, (0, fr.j)(this, sC, void 0)), this._subsurfaceScatterAnisotropy = ((0, fr.j)(this, KC), new ML("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), pL.set(this, (0, fr.j)(this, CC, void 0)), this._coatWeight = ((0, fr.j)(this, bC), new ML("coat_weight", 0, "vCoatWeight", 1, 0)), sL.set(this, (0, fr.j)(this, kC, void 0)), this._coatWeightTexture = ((0, fr.j)(this, SC), new hL("coat_weight", "coatWeight", "COAT_WEIGHT")), KL.set(this, (0, fr.j)(this, RC, void 0)), this._coatColor = ((0, fr.j)(this, NC), new ML("coat_color", Mr.d.White(), "vCoatColor", 3, 0)), CL.set(this, (0, fr.j)(this, yC, void 0)), this._coatColorTexture = ((0, fr.j)(this, qC), new hL("coat_color", "coatColor", "COAT_COLOR")), bL.set(this, (0, fr.j)(this, BC, void 0)), this._coatRoughness = ((0, fr.j)(this, aC), new ML("coat_roughness", 0, "vCoatRoughness", 1, 0)), kL.set(this, (0, fr.j)(this, eC, void 0)), this._coatRoughnessTexture = ((0, fr.j)(this, ZC), new hL("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), SL.set(this, (0, fr.j)(this, vC, void 0)), this._coatRoughnessAnisotropy = ((0, fr.j)(this, wC), new ML("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), BL.set(this, (0, fr.j)(this, xC, void 0)), this._coatRoughnessAnisotropyTexture = ((0, fr.j)(this, jC), new hL("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), aL.set(this, (0, fr.j)(this, gC, void 0)), this._coatIor = ((0, fr.j)(this, cC), new ML("coat_ior", 1.5, "vCoatIor", 1, 0)), eL.set(this, (0, fr.j)(this, lC, void 0)), this._coatDarkening = ((0, fr.j)(this, fC), new ML("coat_darkening", 1, "vCoatDarkening", 1, 0)), ZL.set(this, (0, fr.j)(this, uC, void 0)), this._coatDarkeningTexture = ((0, fr.j)(this, HC), new hL("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, vL.set(this, (0, fr.j)(this, EC, void 0)), this._fuzzWeight = ((0, fr.j)(this, YC), new ML("fuzz_weight", 0, "vFuzzWeight", 1, 0)), wL.set(this, (0, fr.j)(this, FC, void 0)), this._fuzzWeightTexture = ((0, fr.j)(this, iC), new hL("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), xL.set(this, (0, fr.j)(this, nC, void 0)), this._fuzzColor = ((0, fr.j)(this, DC), new ML("fuzz_color", Mr.d.White(), "vFuzzColor", 3, 0)), jL.set(this, (0, fr.j)(this, TC, void 0)), this._fuzzColorTexture = ((0, fr.j)(this, JC), new hL("fuzz_color", "fuzzColor", "FUZZ_COLOR")), gL.set(this, (0, fr.j)(this, WC, void 0)), this._fuzzRoughness = ((0, fr.j)(this, PC), new ML("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), fL.set(this, (0, fr.j)(this, oC, void 0)), this._fuzzRoughnessTexture = ((0, fr.j)(this, OC), new hL("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), uL.set(this, (0, fr.j)(this, AC, void 0)), this._geometryThinWalled = ((0, fr.j)(this, dC), new ML("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), HL.set(this, (0, fr.j)(this, IC, void 0)), this._geometryNormalTexture = ((0, fr.j)(this, XC), new hL("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), EL.set(this, (0, fr.j)(this, MC, void 0)), this._geometryTangent = ((0, fr.j)(this, hC), new ML("geometry_tangent", new Pr.n(1, 0), "vSpecularAnisotropy", 3, 0)), YL.set(this, (0, fr.j)(this, mC, void 0)), this._geometryTangentTexture = ((0, fr.j)(this, GC), new hL("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), FL.set(this, (0, fr.j)(this, QC, void 0)), this._geometryCoatNormalTexture = ((0, fr.j)(this, VC), new hL("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), iL.set(this, (0, fr.j)(this, zC, void 0)), this._geometryCoatTangent = ((0, fr.j)(this, UC), new ML("geometry_coat_tangent", new Pr.n(1, 0), "vGeometryCoatTangent", 2, 0)), nL.set(this, (0, fr.j)(this, rb, void 0)), this._geometryCoatTangentTexture = ((0, fr.j)(this, Lb), new hL("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), DL.set(this, (0, fr.j)(this, tb, void 0)), this._geometryOpacity = ((0, fr.j)(this, pb), new ML("geometry_opacity", 1, "vBaseColor", 4, 3)), TL.set(this, (0, fr.j)(this, sb, void 0)), this._geometryOpacityTexture = ((0, fr.j)(this, Kb), new hL("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), JL.set(this, (0, fr.j)(this, Cb, void 0)), this._geometryThickness = ((0, fr.j)(this, bb), new ML("geometry_thickness", 0, "vGeometryThickness", 1, 0)), WL.set(this, (0, fr.j)(this, kb, void 0)), this._geometryThicknessTexture = ((0, fr.j)(this, Sb), new hL("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), PL.set(this, (0, fr.j)(this, Rb, void 0)), this._emissionLuminance = ((0, fr.j)(this, Nb), new ML("emission_luminance", 1, "vLightingIntensity", 4, 1)), oL.set(this, (0, fr.j)(this, yb, void 0)), this._emissionColor = ((0, fr.j)(this, qb), new ML("emission_color", Mr.d.Black(), "vEmissionColor", 3)), AL.set(this, (0, fr.j)(this, Bb, void 0)), this._emissionColorTexture = ((0, fr.j)(this, ab), new hL("emission_color", "emissionColor", "EMISSION_COLOR")), IL.set(this, (0, fr.j)(this, eb, void 0)), this._thinFilmWeight = ((0, fr.j)(this, Zb), new ML("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), mL.set(this, (0, fr.j)(this, vb, void 0)), this._thinFilmWeightTexture = ((0, fr.j)(this, wb), new hL("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), GL.set(this, (0, fr.j)(this, xb, void 0)), this._thinFilmThickness = ((0, fr.j)(this, jb), new ML("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), zL.set(this, (0, fr.j)(this, gb, void 0)), this._thinFilmThicknessMin = ((0, fr.j)(this, cb), new ML("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), UL.set(this, (0, fr.j)(this, lb, void 0)), this._thinFilmThicknessTexture = ((0, fr.j)(this, fb), new hL("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), rt.set(this, (0, fr.j)(this, ub, void 0)), this._thinFilmIor = ((0, fr.j)(this, Hb), new ML("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Lt.set(this, (0, fr.j)(this, Eb, void 0)), this._ambientOcclusionTexture = ((0, fr.j)(this, Yb), new hL("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = rr.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, tt.set(this, (0, fr.j)(this, Fb, 1)), pt.set(this, ((0, fr.j)(this, ib), (0, fr.j)(this, nb, 1))), st.set(this, ((0, fr.j)(this, Db), (0, fr.j)(this, Tb, !1))), Kt.set(this, ((0, fr.j)(this, Jb), (0, fr.j)(this, Wb, !1))), Ct.set(this, ((0, fr.j)(this, Pb), (0, fr.j)(this, ob, .4))), bt.set(this, ((0, fr.j)(this, Ob), (0, fr.j)(this, Ab, !1))), kt.set(this, ((0, fr.j)(this, db), (0, fr.j)(this, Ib, !1))), St.set(this, ((0, fr.j)(this, Xb), (0, fr.j)(this, Mb, !1))), Rt.set(this, ((0, fr.j)(this, hb), (0, fr.j)(this, mb, !1))), Nt.set(this, ((0, fr.j)(this, Gb), (0, fr.j)(this, Qb, !1))), yt.set(this, ((0, fr.j)(this, Vb), (0, fr.j)(this, zb, .05))), qt.set(this, ((0, fr.j)(this, Ub), (0, fr.j)(this, rk, !1))), Bt.set(this, ((0, fr.j)(this, Lk), (0, fr.j)(this, tk, !1))), et.set(this, ((0, fr.j)(this, pk), (0, fr.j)(this, sk, 4))), Zt.set(this, ((0, fr.j)(this, Kk), (0, fr.j)(this, Ck, !1))), vt.set(this, ((0, fr.j)(this, bk), (0, fr.j)(this, kk, !1))), wt.set(this, ((0, fr.j)(this, Sk), (0, fr.j)(this, Rk, !1))), xt.set(this, ((0, fr.j)(this, Nk), (0, fr.j)(this, yk, !1))), jt.set(this, ((0, fr.j)(this, qk), (0, fr.j)(this, Bk, !1))), gt.set(this, ((0, fr.j)(this, ak), (0, fr.j)(this, ek, null))), ct.set(this, ((0, fr.j)(this, Zk), (0, fr.j)(this, vk, !1))), lt.set(this, ((0, fr.j)(this, wk), (0, fr.j)(this, xk, !1))), ft.set(this, ((0, fr.j)(this, jk), (0, fr.j)(this, gk, !0))), ut.set(this, ((0, fr.j)(this, ck), (0, fr.j)(this, lk, !0))), Ht.set(this, ((0, fr.j)(this, fk), (0, fr.j)(this, uk, !1))), Et.set(this, ((0, fr.j)(this, Hk), (0, fr.j)(this, Ek, !1))), this._lightingInfos = ((0, fr.j)(this, Yk), new Pr.u(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Kr.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Er.f(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Yt.set(this, (0, fr.j)(this, Fk, 0)), this.debugLimit = ((0, fr.j)(this, ik), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Kr.c.MATERIAL_OPAQUE, this.rM() && !this.rM()?.zB().isWebGPU && this.rM().zB().Ea < 2 && Hr.b.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), rr._noiseTextures[this.rM().uniqueId] || (rr._noiseTextures[this.rM().uniqueId] = new Yr.f(lL.j.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.rM(), !1, !0, 1), this.rM().pM.addOnce((() => {
              rr._noiseTextures[this.rM().uniqueId]?.dispose(), delete rr._noiseTextures[this.rM().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Qr.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), Qr.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Jr(this.rM()), this._environmentFuzzBRDFTexture = Tr(this.rM()), this.prePassConfiguration = new Xr.b, this._propertyList = {};
            for (const rr of Object.getOwnPropertyNames(this)) {
              const Lr = this[rr];
              Lr instanceof ML && (this._propertyList[rr] = Lr)
            }
            Object.keys(this._propertyList).forEach((rr => {
              const Lr = this._propertyList[rr];
              let tr = this._uniformsList[Lr.targetUniformName];
              tr ? tr.numComponents !== Lr.targetUniformComponentNum ? Hr.b.Error(`Uniform ${Lr.targetUniformName} already exists of size ${tr.numComponents}, but trying to set it to ${Lr.targetUniformComponentNum}.`) : tr.requiredDefine !== Lr.requiredDefine && (tr.requiredDefine = void 0) : (tr = new XL(Lr.targetUniformName, Lr.targetUniformComponentNum), tr.requiredDefine = Lr.requiredDefine, this._uniformsList[Lr.targetUniformName] = tr), "" === tr.firstLinkedKey && (tr.firstLinkedKey = Lr.name), tr.linkedProperties[Lr.name] = Lr
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const rr of Object.getOwnPropertyNames(this)) {
              const Lr = this[rr];
              Lr instanceof hL && (this._samplersList[rr] = Lr)
            }
            for (const rr in this._samplersList) {
              const Lr = this._samplersList[rr].textureDefine;
              this._samplerDefines[Lr] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Lr + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Lr + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(Qr.b.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(Qr.b.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(rr) {
            this._transparencyMode !== rr && (this._transparencyMode = rr, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== Kr.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(rr) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(rr)
          }
          clone(Lr) {
            let tr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const sr = cL.e.Clone((() => new rr(Lr, this.rM())), this, {
              cloneTexturesOnlyOnce: tr
            });
            return sr.id = Lr, sr.name = Lr, this.stencil.copyTo(sr.stencil), this._clonePlugins(sr, pr), sr
          }
          serialize() {
            const rr = super.serialize();
            return rr.customType = "BABYLON.OpenPBRMaterial", rr
          }
          static Parse(Lr, tr, pr) {
            const sr = cL.e.Parse((() => new rr(Lr.name, tr)), Lr, tr, pr);
            return Lr.stencil && sr.stencil.parse(Lr.stencil, tr, pr), Kr.c._ParsePlugins(Lr, sr, tr, pr), sr
          }
          forceCompilation(rr, Lr, tr) {
            const pr = {
              clipPlane: !1,
              useInstances: !1,
              ...tr
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const tr = new QL({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                sr = this._prepareEffect(rr, rr, tr, void 0, void 0, pr.useInstances, pr.clipPlane);
              this._onEffectCreatedObservable && (dL.effect = sr, dL.subMesh = null, this._onEffectCreatedObservable.notifyObservers(dL)), sr.isReady() ? Lr && Lr(this) : sr.onCompileObservable.add((() => {
                Lr && Lr(this)
              }))
            })()
          }
          isReadyForSubMesh(Lr, tr, pr) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const sr = tr._drawWrapper;
            if (sr.effect && this.isFrozen && sr._wasPreviouslyReady && sr._wasPreviouslyUsingInstances === pr) return !0;
            tr.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), tr.materialDefines = new QL({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Kr = tr.materialDefines;
            if (this._isReadyForSubMesh(tr)) return !0;
            const Cr = this.rM(),
              br = Cr.zB();
            if (Kr._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Cr.texturesEnabled)) {
              for (const rr in this._samplersList) {
                const Lr = this._samplersList[rr];
                if (Lr.value && !Lr.value.isReadyOrNotBlocking()) return !1
              }
              const Lr = this._getRadianceTexture();
              if (Lr && Qr.b.ReflectionTextureEnabled) {
                if (!Lr.isReadyOrNotBlocking()) return !1;
                if (Lr.irradianceTexture) {
                  if (!Lr.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Lr.sphericalPolynomial && Lr.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && Qr.b.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && Qr.b.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && Qr.b.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (rr._noiseTextures[Cr.uniqueId] && !rr._noiseTextures[Cr.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Kr, this._eventInfo.subMesh = tr, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Kr._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Kr.AREALIGHTUSED)
              for (let rr = 0; rr < Lr.lightSources.length; rr++)
                if (!Lr.lightSources[rr]._isReady()) return !1;
            if (br.getCaps().standardDerivatives || Lr.isVerticesDataPresent(or.m.NormalKind) || (Lr.createNormals(!0), Hr.b.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Lr.name)), !(0, zr.c)(Cr, Lr, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const kr = tr.effect,
              Sr = Kr._areLightsDisposed,
              Rr = this._prepareEffect(Lr, tr.getRenderingMesh(), Kr, this.onCompiled, this.onError, pr, null);
            let Nr = !1;
            if (Rr)
              if (this._onEffectCreatedObservable && (dL.effect = Rr, dL.subMesh = tr, this._onEffectCreatedObservable.notifyObservers(dL)), this.allowShaderHotSwapping && kr && !Rr.isReady()) {
                if (Kr.markAsUnprocessed(), Nr = this.isFrozen, Sr) return Kr._areLightsDisposed = !0, !1
              } else Cr.resetCachedMaterial(), tr.setEffect(Rr, Kr, this._materialContext);
            return !(!tr.effect || !tr.effect.isReady()) && (Kr._renderId = Cr.getRenderId(), sr._wasPreviouslyReady = !Nr, sr._wasPreviouslyUsingInstances = !!pr, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const rr = this._uniformBuffer;
            rr.addUniform("vTangentSpaceParams", 2), rr.addUniform("vLightingIntensity", 4), rr.addUniform("pointSize", 1), rr.addUniform("vDebugMode", 2), rr.addUniform("renderTargetSize", 2), rr.addUniform("cameraInfo", 4), rr.addUniform("vTextureRepetitionHexTilingParams", 4), rr.addUniform("backgroundRefractionMatrix", 16), rr.addUniform("vBackgroundRefractionInfos", 3), (0, zr.jb)(rr, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Lr => {
              rr.addUniform(Lr.name, Lr.numComponents)
            })), Object.values(this._samplersList).forEach((Lr => {
              rr.addUniform(Lr.samplerInfoName, 2), rr.addUniform(Lr.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(rr, Lr, tr, pr) {
            if (0 === this.geometryThickness) rr.updateFloat("vGeometryThickness", 0);
            else {
              pr.getRenderingMesh().getWorldMatrix().decompose(Pr.k.ra[0]);
              const Lr = Math.max(Math.abs(Pr.k.ra[0].x), Math.abs(Pr.k.ra[0].y), Math.abs(Pr.k.ra[0].z));
              rr.updateFloat("vGeometryThickness", this.geometryThickness * Lr)
            }
          }
          bindForSubMesh(Lr, tr, pr) {
            const sr = this.rM(),
              Kr = pr.materialDefines;
            if (!Kr) return;
            const Cr = pr.effect;
            if (!Cr) return;
            this._activeEffect = Cr, tr.getMeshUniformBuffer().bindToEffect(Cr, "Mesh"), tr.transferToEffect(Lr);
            const br = sr.zB();
            this._uniformBuffer.bindToEffect(Cr, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sr, tr, Lr, this.isFrozen), qL.c.Bind(br.currentRenderPassId, this._activeEffect, tr, Lr, this);
            const kr = sr.activeCamera;
            kr ? this._uniformBuffer.updateFloat4("cameraInfo", kr.minZ, kr.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const Sr = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Sr[0], Sr[1], Sr[2], Sr[3]), this._eventInfo.subMesh = pr, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Kr.OBJECTSPACE_NORMALMAP && (Lr.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Rr = this._mustRebind(sr, Cr, pr, tr.visibility),
              Nr = br._features.needToAlwaysBindUniformBuffers;
            (0, zr.d)(tr, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, NL.c)(this._activeEffect, this._vertexPullingMetadata);
            const yr = this._uniformBuffer;
            if (Rr) {
              this.bindViewProjection(Cr);
              const Lr = this._getRadianceTexture();
              if (!yr.useUbo || !this.isFrozen || !yr.isSync || pr._drawWrapper._forceRebindOnNextCall) {
                if (sr.texturesEnabled) {
                  for (const rr in this._samplersList) {
                    const Lr = this._samplersList[rr];
                    Lr.value && (yr.updateFloat2(Lr.samplerInfoName, Lr.value.coordinatesIndex, Lr.value.level), (0, zr.z)(Lr.value, yr, Lr.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (sr._mirroredCameraPosition ? yr.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : yr.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, zr.i)(sr, Kr, yr, Mr.d.White(), Lr, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && yr.updateFloat("pointSize", this.pointSize);
                const rr = this._uniformsArray;
                for (let Lr = 0, tr = rr.length; Lr < tr; Lr++) {
                  const tr = rr[Lr];
                  (void 0 === tr.requiredDefine || Kr[tr.requiredDefine]) && (4 === tr.numComponents ? (tr.populateVectorFromLinkedProperties(Pr.k.Vector4[0]), yr.updateVector4(tr.name, Pr.k.Vector4[0])) : 3 === tr.numComponents ? (tr.populateVectorFromLinkedProperties(Pr.k.ra[0]), yr.updateVector3(tr.name, Pr.k.ra[0])) : 2 === tr.numComponents ? (tr.populateVectorFromLinkedProperties(Pr.k.Vector2[0]), yr.updateFloat2(tr.name, Pr.k.Vector2[0].x, Pr.k.Vector2[0].y)) : 1 === tr.numComponents && yr.updateFloat(tr.name, tr.linkedProperties[tr.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * sr.environmentIntensity, this._lightingInfos.w = 1, yr.updateVector4("vLightingIntensity", this._lightingInfos), yr.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (sr.texturesEnabled) {
                for (const rr in this._samplersList) {
                  const Lr = this._samplersList[rr];
                  Lr.value && yr.setTexture(Lr.samplerName, Lr.value)
                }
                if ((0, zr.m)(sr, Kr, yr, Lr, this.realTimeFiltering), Kr.ENVIRONMENTBRDF && yr.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Kr.FUZZENVIRONMENTBRDF && yr.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Kr.REFRACTED_BACKGROUND && (yr.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), yr.Ctr("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), Pr.k.ra[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), yr.updateVector3("vBackgroundRefractionInfos", Pr.k.ra[1])), (Kr.ANISOTROPIC || Kr.FUZZ || Kr.REFRACTED_BACKGROUND || Kr.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && yr.setTexture("blueNoiseSampler", rr._noiseTextures[this.rM().uniqueId]), Kr.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const rr = this.sssIrradianceTexture.getSize().width,
                    Lr = this.sssIrradianceTexture.getSize().height;
                  yr.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), yr.setTexture("sceneDepthSampler", this.sssDepthTexture), yr.updateFloat2("renderTargetSize", rr, Lr)
                }
              }
              this.rM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(tr) && this.rM().depthPeelingRenderer.bind(Cr), this._eventInfo.subMesh = pr, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, RL.g)(this._activeEffect, this, sr), this.bindEyePosition(Cr)
            } else Nr && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, sr, sr.zB(), pr), !Rr && this.isFrozen && !Nr || !sr.lightsEnabled || this._disableLighting || (0, zr.n)(sr, tr, this._activeEffect, Kr, this._maxSimultaneousLights), !Rr && this.isFrozen || (this.bindView(Cr), (0, zr.g)(sr, tr, this._activeEffect, !0), Kr.NUM_MORPH_INFLUENCERS && (0, zr.s)(tr, this._activeEffect), Kr.BAKED_VERTEX_ANIMATION_TEXTURE && tr.bakedVertexAnimationManager?.bind(Cr, Kr.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, zr.p)(Kr, this._activeEffect, sr)), this._afterBind(tr, this._activeEffect, pr), yr.update()
          }
          getAnimatables() {
            const rr = super.getAnimatables();
            for (const Lr in this._samplersList) {
              const tr = this._samplersList[Lr];
              tr.value && tr.value.animations && tr.value.animations.length > 0 && rr.push(tr.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && rr.push(this._radianceTexture), rr
          }
          getActiveTextures() {
            const rr = super.getActiveTextures();
            for (const Lr in this._samplersList) {
              const tr = this._samplersList[Lr];
              tr.value && rr.push(tr.value)
            }
            return this._radianceTexture && rr.push(this._radianceTexture), rr
          }
          hasTexture(rr) {
            if (super.hasTexture(rr)) return !0;
            for (const Lr in this._samplersList) {
              if (this._samplersList[Lr].value === rr) return !0
            }
            return this._radianceTexture === rr
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(rr, Lr) {
            if (this._breakShaderLoadedCheck = !0, Lr) {
              this._environmentBRDFTexture && this.rM().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.rM().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const rr in this._samplersList) {
                const Lr = this._samplersList[rr];
                Lr.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(rr, Lr)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.rM().environmentTexture
          }
          _prepareEffect(Lr, tr, pr) {
            let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Lr, tr, pr, Cr, br), !pr.isDirty) return null;
            pr.markAsProcessed();
            const kr = this.rM().zB(),
              Sr = new Vr.d;
            let Rr = 0;
            pr.USESPHERICALINVERTEX && Sr.addFallback(Rr++, "USESPHERICALINVERTEX"), pr.FOG && Sr.addFallback(Rr, "FOG"), pr.SPECULARAA && Sr.addFallback(Rr, "SPECULARAA"), pr.POINTSIZE && Sr.addFallback(Rr, "POINTSIZE"), pr.LOGARITHMICDEPTH && Sr.addFallback(Rr, "LOGARITHMICDEPTH"), pr.PARALLAX && Sr.addFallback(Rr, "PARALLAX"), pr.PARALLAX_RHS && Sr.addFallback(Rr, "PARALLAX_RHS"), pr.PARALLAXOCCLUSION && Sr.addFallback(Rr++, "PARALLAXOCCLUSION"), pr.ENVIRONMENTBRDF && Sr.addFallback(Rr++, "ENVIRONMENTBRDF"), pr.TANGENT && Sr.addFallback(Rr++, "TANGENT"), Rr = (0, zr.D)(pr, Sr, this._maxSimultaneousLights, Rr), pr.SPECULARTERM && Sr.addFallback(Rr++, "SPECULARTERM"), pr.USESPHERICALFROMREFLECTIONMAP && Sr.addFallback(Rr++, "USESPHERICALFROMREFLECTIONMAP"), pr.USEIRRADIANCEMAP && Sr.addFallback(Rr++, "USEIRRADIANCEMAP"), pr.NORMAL && Sr.addFallback(Rr++, "NORMAL"), pr.VERTEXCOLOR && Sr.addFallback(Rr++, "VERTEXCOLOR"), pr.MORPHTARGETS && Sr.addFallback(Rr++, "MORPHTARGETS"), pr.MULTIVIEW && Sr.addFallback(0, "MULTIVIEW");
            const Nr = [or.m.PositionKind];
            pr.NORMAL && Nr.push(or.m.NormalKind), pr.TANGENT && Nr.push(or.m.TangentKind);
            for (let rr = 1; rr <= 6; ++rr) pr["UV" + rr] && Nr.push(`uv${1===rr?"":rr}`);
            pr.VERTEXCOLOR && Nr.push(or.m.ColorKind), (0, zr.I)(Nr, Lr, pr, Sr), (0, zr.J)(Nr, pr), (0, zr.M)(Nr, Lr, pr), (0, zr.F)(Nr, Lr, pr);
            let yr = "openpbr";
            const qr = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const rr in this._uniformsList) qr.push(rr);
            const Br = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            pr.FUZZENVIRONMENTBRDF && Br.push("environmentFuzzBrdfSampler"), pr.REFRACTED_BACKGROUND && Br.push("backgroundRefractionSampler"), (pr.ANISOTROPIC || pr.FUZZ || pr.REFRACTED_BACKGROUND || pr.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && Br.push("blueNoiseSampler"), pr.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (Br.push("sceneIrradianceSampler"), Br.push("sceneDepthSampler"));
            for (const rr in this._samplersList) {
              const Lr = this._samplersList[rr];
              Br.push(Lr.samplerName), qr.push(Lr.samplerInfoName), qr.push(Lr.samplerMatrixName)
            }(0, zr.kb)(qr, Br, !0);
            const ar = ["Material", "Scene", "Mesh"],
              er = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: pr.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = Sr, this._eventInfo.fallbackRank = Rr, this._eventInfo.defines = pr, this._eventInfo.uniforms = qr, this._eventInfo.attributes = Nr, this._eventInfo.samplers = Br, this._eventInfo.uniformBuffersNames = ar, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Lr, this._eventInfo.indexParameters = er, this._callbackPluginEventGeneric(128, this._eventInfo), qL.c.AddUniformsAndSamplers(qr, Br), Xr.b.AddUniforms(qr), Xr.b.AddSamplers(Br), (0, RL.d)(qr), this._useVertexPulling) {
              const rr = tr?.geometry;
              rr && (this._vertexPullingMetadata = (0, NL.d)(rr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Lr) => {
                qr.push(`vp_${Lr}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            mr.d && (mr.d.PrepareUniforms(qr, pr), mr.d.PrepareSamplers(Br, pr)), (0, zr.ob)({
              uniformsNames: qr,
              uniformBuffersNames: ar,
              samplers: Br,
              defines: pr,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Zr = {};
            this.customShaderNameResolve && (yr = this.customShaderNameResolve(yr, qr, ar, Br, pr, Nr, Zr));
            const vr = pr.toString(),
              wr = kr.createEffect(yr, {
                attributes: Nr,
                uniformsNames: qr,
                uniformBuffersNames: ar,
                samplers: Br,
                defines: vr,
                fallbacks: Sr,
                onCompiled: sr,
                onError: Kr,
                indexParameters: er,
                processFinalCode: Zr.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: pr.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: rr._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, kr);
            return this._eventInfo.customCode = void 0, wr
          }
          _prepareDefines(Lr, tr, pr) {
            let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Cr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const br = tr.hasThinInstances,
              kr = this.rM(),
              Sr = kr.zB();
            (0, zr.Z)(kr, Lr, pr, !0, this._maxSimultaneousLights, this._disableLighting), pr._needNormals = !0, (0, zr.db)(kr, pr);
            const Rr = this.needAlphaBlendingForMesh(Lr) && this.rM().useOrderIndependentTransparency;
            if ((0, zr.ib)(kr, pr, this.canRenderToMRT && !Rr), (0, zr.fb)(kr, pr, Rr), qL.c.PrepareDefines(Sr.currentRenderPassId, Lr, pr), pr._areTexturesDirty) {
              pr._needUVs = !1;
              for (let rr = 1; rr <= 6; ++rr) pr["MAINUV" + rr] = !1;
              if (kr.texturesEnabled) {
                for (const tr in this._samplersList) {
                  const rr = this._samplersList[tr];
                  rr.value ? ((0, zr.$)(rr.value, pr, rr.textureDefine), pr[rr.textureDefine + "_GAMMA"] = rr.value.gammaSpace) : pr[rr.textureDefine] = !1
                }
                const rr = this._getRadianceTexture(),
                  Lr = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Sr.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, zr.Y)(kr, rr, pr, this.realTimeFiltering, this.realTimeFilteringQuality, !Lr), this._baseMetalnessTexture && (pr.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), pr.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, pr.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, pr.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, pr.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, pr.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, pr.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, pr.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, pr.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, pr.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, pr.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, pr.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && Qr.b.DiffuseTextureEnabled ? (pr.PARALLAX = !0, pr.PARALLAX_RHS = kr.useRightHandedSystem, pr.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : pr.PARALLAX = !1, pr.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (pr.PARALLAX = !1, pr.PARALLAX_RHS = !1, pr.PARALLAXOCCLUSION = !1, pr.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Qr.b.ReflectionTextureEnabled ? (pr.ENVIRONMENTBRDF = !0, pr.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (pr.ENVIRONMENTBRDF = !1, pr.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? pr.FUZZENVIRONMENTBRDF = !0 : pr.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  pr.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && Qr.b.RefractionTextureEnabled, pr.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, pr.REFRACTED_LIGHTS = !0;
                  const rr = this._getRadianceTexture();
                  rr ? (pr.REFRACTED_ENVIRONMENT = Qr.b.RefractionTextureEnabled, pr.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.rM().useRightHandedSystem ? !rr.invertZ : rr.invertZ, pr.REFRACTED_ENVIRONMENT_LOCAL_CUBE = rr.isCube && rr.boundingBoxSize) : pr.REFRACTED_ENVIRONMENT = !1
                } else pr.REFRACTED_BACKGROUND = !1, pr.REFRACTED_LIGHTS = !1, pr.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? pr.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : pr.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Kr.c.LIGHTFALLOFF_STANDARD ? (pr.USEPHYSICALLIGHTFALLOFF = !1, pr.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Kr.c.LIGHTFALLOFF_GLTF ? (pr.USEPHYSICALLIGHTFALLOFF = !1, pr.USEGLTFLIGHTFALLOFF = !0) : (pr.USEPHYSICALLIGHTFALLOFF = !0, pr.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? pr.TWOSIDEDLIGHTING = !0 : pr.TWOSIDEDLIGHTING = !1, pr.MIRRORED = !!kr._mirroredCameraPosition, pr.SPECULARAA = Sr.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(pr._areTexturesDirty || pr._areMiscDirty) && (pr.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, pr.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, pr.ALPHABLEND = this.needAlphaBlendingForMesh(Lr)), pr._areTexturesDirty && (pr.TEXTURE_REPETITION_MODE = Sr.version > 1 || Sr.isWebGPU ? this.textureRepetitionMode : 0), pr._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(pr), pr.FORCENORMALFORWARD = this._forceNormalForward, pr.RADIANCEOCCLUSION = this._useRadianceOcclusion, pr.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && rr._noiseTextures[kr.uniqueId] && Qr.b.ReflectionTextureEnabled ? (pr.ANISOTROPIC = !0, Lr.isVerticesDataPresent(or.m.TangentKind) || (pr._needUVs = !0, pr.MAINUV1 = !0), this._useGltfStyleAnisotropy && (pr.USE_GLTF_STYLE_ANISOTROPY = !0), pr.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, pr.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (pr.ANISOTROPIC = !1, pr.USE_GLTF_STYLE_ANISOTROPY = !1, pr.ANISOTROPIC_BASE = !1, pr.ANISOTROPIC_COAT = !1), pr.THIN_FILM = this.thinFilmWeight > 0, pr.IRIDESCENCE = this.thinFilmWeight > 0, pr.DISPERSION = this.transmissionDispersionScale > 0, pr.SCATTERING = this.hasScattering;
            if (pr.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, pr.TRANSMISSION_SLAB = this.transmissionWeight > 0, pr.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, pr.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !pr.PREPASS && (pr.SUBSURFACE_SLAB || pr.TRANSMISSION_SLAB_VOLUME)) {
              let rr = !1;
              if (!this.sssIrradianceTexture && kr.geometryBufferRenderer) {
                const Lr = kr.geometryBufferRenderer.getTextureIndex(OL.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = kr.geometryBufferRenderer.getGBuffer().textures[Lr], rr = !0
              }
              if (!this.sssDepthTexture && kr.geometryBufferRenderer) {
                const Lr = kr.geometryBufferRenderer.getTextureIndex(OL.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = kr.geometryBufferRenderer.getGBuffer().textures[Lr], rr = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (pr.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, rr && (pr.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            pr.FUZZ = this.fuzzWeight > 0 && Qr.b.ReflectionTextureEnabled, pr.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, pr.FUZZ ? (Lr.isVerticesDataPresent(or.m.TangentKind) || (pr._needUVs = !0, pr.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Tr(this.rM()), pr.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, pr.FUZZENVIRONMENTBRDF = !1, pr.FUZZ_IBL_SAMPLES = 0), pr._areMiscDirty && ((0, zr.ab)(Lr, kr, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lr), pr, this._applyDecalMapAfterDetailMap, this._useVertexPulling, tr, this._isVertexOutputInvariant), pr.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Lr.isVerticesDataPresent(or.m.NormalKind), pr.DEBUGMODE = this._debugMode), (0, zr.U)(kr, Sr, this, pr, !!sr, Cr, br), this._eventInfo.defines = pr, this._eventInfo.mesh = Lr, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, zr.T)(Lr, pr, !0, !0, !0, this._transparencyMode !== Kr.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Lr = new WeakMap, pr = new WeakMap, sr = new WeakMap, Cr = new WeakMap, br = new WeakMap, kr = new WeakMap, Sr = new WeakMap, Rr = new WeakMap, Nr = new WeakMap, yr = new WeakMap, qr = new WeakMap, Br = new WeakMap, ar = new WeakMap, er = new WeakMap, Zr = new WeakMap, vr = new WeakMap, wr = new WeakMap, xr = new WeakMap, jr = new WeakMap, gr = new WeakMap, cr = new WeakMap, lr = new WeakMap, Fr = new WeakMap, ir = new WeakMap, nr = new WeakMap, Dr = new WeakMap, Wr = new WeakMap, Or = new WeakMap, Ar = new WeakMap, dr = new WeakMap, Ir = new WeakMap, hr = new WeakMap, Gr = new WeakMap, Ur = new WeakMap, rL = new WeakMap, LL = new WeakMap, tL = new WeakMap, pL = new WeakMap, sL = new WeakMap, KL = new WeakMap, CL = new WeakMap, bL = new WeakMap, kL = new WeakMap, SL = new WeakMap, BL = new WeakMap, aL = new WeakMap, eL = new WeakMap, ZL = new WeakMap, vL = new WeakMap, wL = new WeakMap, xL = new WeakMap, jL = new WeakMap, gL = new WeakMap, fL = new WeakMap, uL = new WeakMap, HL = new WeakMap, EL = new WeakMap, YL = new WeakMap, FL = new WeakMap, iL = new WeakMap, nL = new WeakMap, DL = new WeakMap, TL = new WeakMap, JL = new WeakMap, WL = new WeakMap, PL = new WeakMap, oL = new WeakMap, AL = new WeakMap, IL = new WeakMap, mL = new WeakMap, GL = new WeakMap, zL = new WeakMap, UL = new WeakMap, rt = new WeakMap, Lt = new WeakMap, tt = new WeakMap, pt = new WeakMap, st = new WeakMap, Kt = new WeakMap, Ct = new WeakMap, bt = new WeakMap, kt = new WeakMap, St = new WeakMap, Rt = new WeakMap, Nt = new WeakMap, yt = new WeakMap, qt = new WeakMap, Bt = new WeakMap, et = new WeakMap, Zt = new WeakMap, vt = new WeakMap, wt = new WeakMap, xt = new WeakMap, jt = new WeakMap, gt = new WeakMap, ct = new WeakMap, lt = new WeakMap, ft = new WeakMap, ut = new WeakMap, Ht = new WeakMap, Et = new WeakMap, Yt = new WeakMap, (() => {
          const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ds[Symbol.metadata] ?? null) : void 0;
          Ft = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], it = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Dt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], ot = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Ot = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], At = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], dt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], It = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Xt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Mt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], ht = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], mt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Gt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Qt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Vt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], zt = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Ut = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], rp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Lp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], tp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], pp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], sp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Kp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Cp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], bp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], kp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Sp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Rp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Np = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], yp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], qp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Bp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], ap = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], ep = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Zp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], vp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], wp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], xp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], jp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], gp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], cp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], lp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], fp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Hp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Ep = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Yp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Fp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], ip = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], np = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Dp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Tp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Jp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Wp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Pp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], op = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Op = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Ap = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], dp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Ip = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Xp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Mp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], hp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], mp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Gp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Qp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Vp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], zp = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Up = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], rs = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], Ls = [(0, ur.d)("_markAllSubMeshesAsTexturesDirty")], ts = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ps = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ss = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Cs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], bs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ks = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Ss = [(0, ur.T)()], Rs = [(0, ur.T)()], Ns = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ys = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], qs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Bs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], as = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsLightsDirty")], es = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Zs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsLightsDirty")], vs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ws = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], xs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], gs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], cs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ls = [(0, ur.h)("_markAllSubMeshesAsTexturesDirty")], fs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], us = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Hs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Es = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Ys = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], Fs = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], is = [(0, ur.h)("_markAllSubMeshesAsMiscDirty")], ns = [(0, ur.T)()], (0, fr.h)(rr, null, Ft, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseWeight" in rr,
              get: rr => rr.baseWeight,
              set: (rr, Lr) => {
                rr.baseWeight = Lr
              }
            },
            metadata: Lr
          }, Ws, Ps), (0, fr.h)(rr, null, it, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseWeightTexture" in rr,
              get: rr => rr.baseWeightTexture,
              set: (rr, Lr) => {
                rr.baseWeightTexture = Lr
              }
            },
            metadata: Lr
          }, os, Os), (0, fr.h)(rr, null, nt, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseColor" in rr,
              get: rr => rr.baseColor,
              set: (rr, Lr) => {
                rr.baseColor = Lr
              }
            },
            metadata: Lr
          }, As, ds), (0, fr.h)(rr, null, Dt, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseColorTexture" in rr,
              get: rr => rr.baseColorTexture,
              set: (rr, Lr) => {
                rr.baseColorTexture = Lr
              }
            },
            metadata: Lr
          }, Is, Xs), (0, fr.h)(rr, null, Tt, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseDiffuseRoughness" in rr,
              get: rr => rr.baseDiffuseRoughness,
              set: (rr, Lr) => {
                rr.baseDiffuseRoughness = Lr
              }
            },
            metadata: Lr
          }, Ms, hs), (0, fr.h)(rr, null, Jt, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseDiffuseRoughnessTexture" in rr,
              get: rr => rr.baseDiffuseRoughnessTexture,
              set: (rr, Lr) => {
                rr.baseDiffuseRoughnessTexture = Lr
              }
            },
            metadata: Lr
          }, ms, Gs), (0, fr.h)(rr, null, Wt, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseMetalness" in rr,
              get: rr => rr.baseMetalness,
              set: (rr, Lr) => {
                rr.baseMetalness = Lr
              }
            },
            metadata: Lr
          }, Qs, Vs), (0, fr.h)(rr, null, Pt, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "baseMetalnessTexture" in rr,
              get: rr => rr.baseMetalnessTexture,
              set: (rr, Lr) => {
                rr.baseMetalnessTexture = Lr
              }
            },
            metadata: Lr
          }, zs, Us), (0, fr.h)(rr, null, ot, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularWeight" in rr,
              get: rr => rr.specularWeight,
              set: (rr, Lr) => {
                rr.specularWeight = Lr
              }
            },
            metadata: Lr
          }, rK, LK), (0, fr.h)(rr, null, Ot, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularWeightTexture" in rr,
              get: rr => rr.specularWeightTexture,
              set: (rr, Lr) => {
                rr.specularWeightTexture = Lr
              }
            },
            metadata: Lr
          }, tK, pK), (0, fr.h)(rr, null, At, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularColor" in rr,
              get: rr => rr.specularColor,
              set: (rr, Lr) => {
                rr.specularColor = Lr
              }
            },
            metadata: Lr
          }, sK, KK), (0, fr.h)(rr, null, dt, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularColorTexture" in rr,
              get: rr => rr.specularColorTexture,
              set: (rr, Lr) => {
                rr.specularColorTexture = Lr
              }
            },
            metadata: Lr
          }, CK, bK), (0, fr.h)(rr, null, It, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularRoughness" in rr,
              get: rr => rr.specularRoughness,
              set: (rr, Lr) => {
                rr.specularRoughness = Lr
              }
            },
            metadata: Lr
          }, kK, SK), (0, fr.h)(rr, null, Xt, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularRoughnessTexture" in rr,
              get: rr => rr.specularRoughnessTexture,
              set: (rr, Lr) => {
                rr.specularRoughnessTexture = Lr
              }
            },
            metadata: Lr
          }, RK, NK), (0, fr.h)(rr, null, Mt, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularRoughnessAnisotropy" in rr,
              get: rr => rr.specularRoughnessAnisotropy,
              set: (rr, Lr) => {
                rr.specularRoughnessAnisotropy = Lr
              }
            },
            metadata: Lr
          }, yK, qK), (0, fr.h)(rr, null, ht, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularRoughnessAnisotropyTexture" in rr,
              get: rr => rr.specularRoughnessAnisotropyTexture,
              set: (rr, Lr) => {
                rr.specularRoughnessAnisotropyTexture = Lr
              }
            },
            metadata: Lr
          }, BK, aK), (0, fr.h)(rr, null, mt, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: rr => "specularIor" in rr,
              get: rr => rr.specularIor,
              set: (rr, Lr) => {
                rr.specularIor = Lr
              }
            },
            metadata: Lr
          }, eK, ZK), (0, fr.h)(rr, null, Gt, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionWeight" in rr,
              get: rr => rr.transmissionWeight,
              set: (rr, Lr) => {
                rr.transmissionWeight = Lr
              }
            },
            metadata: Lr
          }, vK, wK), (0, fr.h)(rr, null, Qt, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionWeightTexture" in rr,
              get: rr => rr.transmissionWeightTexture,
              set: (rr, Lr) => {
                rr.transmissionWeightTexture = Lr
              }
            },
            metadata: Lr
          }, xK, jK), (0, fr.h)(rr, null, Vt, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionColor" in rr,
              get: rr => rr.transmissionColor,
              set: (rr, Lr) => {
                rr.transmissionColor = Lr
              }
            },
            metadata: Lr
          }, gK, cK), (0, fr.h)(rr, null, zt, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionColorTexture" in rr,
              get: rr => rr.transmissionColorTexture,
              set: (rr, Lr) => {
                rr.transmissionColorTexture = Lr
              }
            },
            metadata: Lr
          }, lK, fK), (0, fr.h)(rr, null, Ut, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionDepth" in rr,
              get: rr => rr.transmissionDepth,
              set: (rr, Lr) => {
                rr.transmissionDepth = Lr
              }
            },
            metadata: Lr
          }, uK, HK), (0, fr.h)(rr, null, rp, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionDepthTexture" in rr,
              get: rr => rr.transmissionDepthTexture,
              set: (rr, Lr) => {
                rr.transmissionDepthTexture = Lr
              }
            },
            metadata: Lr
          }, EK, YK), (0, fr.h)(rr, null, Lp, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionScatter" in rr,
              get: rr => rr.transmissionScatter,
              set: (rr, Lr) => {
                rr.transmissionScatter = Lr
              }
            },
            metadata: Lr
          }, FK, iK), (0, fr.h)(rr, null, tp, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionScatterTexture" in rr,
              get: rr => rr.transmissionScatterTexture,
              set: (rr, Lr) => {
                rr.transmissionScatterTexture = Lr
              }
            },
            metadata: Lr
          }, nK, DK), (0, fr.h)(rr, null, pp, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionScatterAnisotropy" in rr,
              get: rr => rr.transmissionScatterAnisotropy,
              set: (rr, Lr) => {
                rr.transmissionScatterAnisotropy = Lr
              }
            },
            metadata: Lr
          }, TK, JK), (0, fr.h)(rr, null, sp, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionDispersionScale" in rr,
              get: rr => rr.transmissionDispersionScale,
              set: (rr, Lr) => {
                rr.transmissionDispersionScale = Lr
              }
            },
            metadata: Lr
          }, WK, PK), (0, fr.h)(rr, null, Kp, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionDispersionScaleTexture" in rr,
              get: rr => rr.transmissionDispersionScaleTexture,
              set: (rr, Lr) => {
                rr.transmissionDispersionScaleTexture = Lr
              }
            },
            metadata: Lr
          }, oK, OK), (0, fr.h)(rr, null, Cp, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: rr => "transmissionDispersionAbbeNumber" in rr,
              get: rr => rr.transmissionDispersionAbbeNumber,
              set: (rr, Lr) => {
                rr.transmissionDispersionAbbeNumber = Lr
              }
            },
            metadata: Lr
          }, AK, dK), (0, fr.h)(rr, null, bp, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceWeight" in rr,
              get: rr => rr.subsurfaceWeight,
              set: (rr, Lr) => {
                rr.subsurfaceWeight = Lr
              }
            },
            metadata: Lr
          }, IK, XK), (0, fr.h)(rr, null, kp, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceWeightTexture" in rr,
              get: rr => rr.subsurfaceWeightTexture,
              set: (rr, Lr) => {
                rr.subsurfaceWeightTexture = Lr
              }
            },
            metadata: Lr
          }, MK, hK), (0, fr.h)(rr, null, Sp, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceColor" in rr,
              get: rr => rr.subsurfaceColor,
              set: (rr, Lr) => {
                rr.subsurfaceColor = Lr
              }
            },
            metadata: Lr
          }, mK, GK), (0, fr.h)(rr, null, Rp, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceColorTexture" in rr,
              get: rr => rr.subsurfaceColorTexture,
              set: (rr, Lr) => {
                rr.subsurfaceColorTexture = Lr
              }
            },
            metadata: Lr
          }, QK, VK), (0, fr.h)(rr, null, Np, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceRadius" in rr,
              get: rr => rr.subsurfaceRadius,
              set: (rr, Lr) => {
                rr.subsurfaceRadius = Lr
              }
            },
            metadata: Lr
          }, zK, UK), (0, fr.h)(rr, null, yp, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceRadiusScale" in rr,
              get: rr => rr.subsurfaceRadiusScale,
              set: (rr, Lr) => {
                rr.subsurfaceRadiusScale = Lr
              }
            },
            metadata: Lr
          }, rC, LC), (0, fr.h)(rr, null, qp, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceRadiusScaleTexture" in rr,
              get: rr => rr.subsurfaceRadiusScaleTexture,
              set: (rr, Lr) => {
                rr.subsurfaceRadiusScaleTexture = Lr
              }
            },
            metadata: Lr
          }, tC, pC), (0, fr.h)(rr, null, Bp, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: rr => "subsurfaceScatterAnisotropy" in rr,
              get: rr => rr.subsurfaceScatterAnisotropy,
              set: (rr, Lr) => {
                rr.subsurfaceScatterAnisotropy = Lr
              }
            },
            metadata: Lr
          }, sC, KC), (0, fr.h)(rr, null, ap, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatWeight" in rr,
              get: rr => rr.coatWeight,
              set: (rr, Lr) => {
                rr.coatWeight = Lr
              }
            },
            metadata: Lr
          }, CC, bC), (0, fr.h)(rr, null, ep, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatWeightTexture" in rr,
              get: rr => rr.coatWeightTexture,
              set: (rr, Lr) => {
                rr.coatWeightTexture = Lr
              }
            },
            metadata: Lr
          }, kC, SC), (0, fr.h)(rr, null, Zp, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatColor" in rr,
              get: rr => rr.coatColor,
              set: (rr, Lr) => {
                rr.coatColor = Lr
              }
            },
            metadata: Lr
          }, RC, NC), (0, fr.h)(rr, null, vp, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatColorTexture" in rr,
              get: rr => rr.coatColorTexture,
              set: (rr, Lr) => {
                rr.coatColorTexture = Lr
              }
            },
            metadata: Lr
          }, yC, qC), (0, fr.h)(rr, null, wp, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatRoughness" in rr,
              get: rr => rr.coatRoughness,
              set: (rr, Lr) => {
                rr.coatRoughness = Lr
              }
            },
            metadata: Lr
          }, BC, aC), (0, fr.h)(rr, null, xp, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatRoughnessTexture" in rr,
              get: rr => rr.coatRoughnessTexture,
              set: (rr, Lr) => {
                rr.coatRoughnessTexture = Lr
              }
            },
            metadata: Lr
          }, eC, ZC), (0, fr.h)(rr, null, jp, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatRoughnessAnisotropy" in rr,
              get: rr => rr.coatRoughnessAnisotropy,
              set: (rr, Lr) => {
                rr.coatRoughnessAnisotropy = Lr
              }
            },
            metadata: Lr
          }, vC, wC), (0, fr.h)(rr, null, gp, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatRoughnessAnisotropyTexture" in rr,
              get: rr => rr.coatRoughnessAnisotropyTexture,
              set: (rr, Lr) => {
                rr.coatRoughnessAnisotropyTexture = Lr
              }
            },
            metadata: Lr
          }, xC, jC), (0, fr.h)(rr, null, cp, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatIor" in rr,
              get: rr => rr.coatIor,
              set: (rr, Lr) => {
                rr.coatIor = Lr
              }
            },
            metadata: Lr
          }, gC, cC), (0, fr.h)(rr, null, lp, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatDarkening" in rr,
              get: rr => rr.coatDarkening,
              set: (rr, Lr) => {
                rr.coatDarkening = Lr
              }
            },
            metadata: Lr
          }, lC, fC), (0, fr.h)(rr, null, fp, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "coatDarkeningTexture" in rr,
              get: rr => rr.coatDarkeningTexture,
              set: (rr, Lr) => {
                rr.coatDarkeningTexture = Lr
              }
            },
            metadata: Lr
          }, uC, HC), (0, fr.h)(rr, null, Hp, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "fuzzWeight" in rr,
              get: rr => rr.fuzzWeight,
              set: (rr, Lr) => {
                rr.fuzzWeight = Lr
              }
            },
            metadata: Lr
          }, EC, YC), (0, fr.h)(rr, null, Ep, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "fuzzWeightTexture" in rr,
              get: rr => rr.fuzzWeightTexture,
              set: (rr, Lr) => {
                rr.fuzzWeightTexture = Lr
              }
            },
            metadata: Lr
          }, FC, iC), (0, fr.h)(rr, null, Yp, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "fuzzColor" in rr,
              get: rr => rr.fuzzColor,
              set: (rr, Lr) => {
                rr.fuzzColor = Lr
              }
            },
            metadata: Lr
          }, nC, DC), (0, fr.h)(rr, null, Fp, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "fuzzColorTexture" in rr,
              get: rr => rr.fuzzColorTexture,
              set: (rr, Lr) => {
                rr.fuzzColorTexture = Lr
              }
            },
            metadata: Lr
          }, TC, JC), (0, fr.h)(rr, null, ip, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: rr => "fuzzRoughness" in rr,
              get: rr => rr.fuzzRoughness,
              set: (rr, Lr) => {
                rr.fuzzRoughness = Lr
              }
            },
            metadata: Lr
          }, WC, PC), (0, fr.h)(rr, null, np, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "fuzzRoughnessTexture" in rr,
              get: rr => rr.fuzzRoughnessTexture,
              set: (rr, Lr) => {
                rr.fuzzRoughnessTexture = Lr
              }
            },
            metadata: Lr
          }, oC, OC), (0, fr.h)(rr, null, Dp, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryThinWalled" in rr,
              get: rr => rr.geometryThinWalled,
              set: (rr, Lr) => {
                rr.geometryThinWalled = Lr
              }
            },
            metadata: Lr
          }, AC, dC), (0, fr.h)(rr, null, Tp, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryNormalTexture" in rr,
              get: rr => rr.geometryNormalTexture,
              set: (rr, Lr) => {
                rr.geometryNormalTexture = Lr
              }
            },
            metadata: Lr
          }, IC, XC), (0, fr.h)(rr, null, Jp, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryTangent" in rr,
              get: rr => rr.geometryTangent,
              set: (rr, Lr) => {
                rr.geometryTangent = Lr
              }
            },
            metadata: Lr
          }, MC, hC), (0, fr.h)(rr, null, Wp, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryTangentTexture" in rr,
              get: rr => rr.geometryTangentTexture,
              set: (rr, Lr) => {
                rr.geometryTangentTexture = Lr
              }
            },
            metadata: Lr
          }, mC, GC), (0, fr.h)(rr, null, Pp, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryCoatNormalTexture" in rr,
              get: rr => rr.geometryCoatNormalTexture,
              set: (rr, Lr) => {
                rr.geometryCoatNormalTexture = Lr
              }
            },
            metadata: Lr
          }, QC, VC), (0, fr.h)(rr, null, op, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryCoatTangent" in rr,
              get: rr => rr.geometryCoatTangent,
              set: (rr, Lr) => {
                rr.geometryCoatTangent = Lr
              }
            },
            metadata: Lr
          }, zC, UC), (0, fr.h)(rr, null, Op, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryCoatTangentTexture" in rr,
              get: rr => rr.geometryCoatTangentTexture,
              set: (rr, Lr) => {
                rr.geometryCoatTangentTexture = Lr
              }
            },
            metadata: Lr
          }, rb, Lb), (0, fr.h)(rr, null, Ap, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryOpacity" in rr,
              get: rr => rr.geometryOpacity,
              set: (rr, Lr) => {
                rr.geometryOpacity = Lr
              }
            },
            metadata: Lr
          }, tb, pb), (0, fr.h)(rr, null, dp, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryOpacityTexture" in rr,
              get: rr => rr.geometryOpacityTexture,
              set: (rr, Lr) => {
                rr.geometryOpacityTexture = Lr
              }
            },
            metadata: Lr
          }, sb, Kb), (0, fr.h)(rr, null, Ip, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryThickness" in rr,
              get: rr => rr.geometryThickness,
              set: (rr, Lr) => {
                rr.geometryThickness = Lr
              }
            },
            metadata: Lr
          }, Cb, bb), (0, fr.h)(rr, null, Xp, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "geometryThicknessTexture" in rr,
              get: rr => rr.geometryThicknessTexture,
              set: (rr, Lr) => {
                rr.geometryThicknessTexture = Lr
              }
            },
            metadata: Lr
          }, kb, Sb), (0, fr.h)(rr, null, Mp, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: rr => "emissionLuminance" in rr,
              get: rr => rr.emissionLuminance,
              set: (rr, Lr) => {
                rr.emissionLuminance = Lr
              }
            },
            metadata: Lr
          }, Rb, Nb), (0, fr.h)(rr, null, hp, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "emissionColor" in rr,
              get: rr => rr.emissionColor,
              set: (rr, Lr) => {
                rr.emissionColor = Lr
              }
            },
            metadata: Lr
          }, yb, qb), (0, fr.h)(rr, null, mp, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "emissionColorTexture" in rr,
              get: rr => rr.emissionColorTexture,
              set: (rr, Lr) => {
                rr.emissionColorTexture = Lr
              }
            },
            metadata: Lr
          }, Bb, ab), (0, fr.h)(rr, null, Gp, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: rr => "thinFilmWeight" in rr,
              get: rr => rr.thinFilmWeight,
              set: (rr, Lr) => {
                rr.thinFilmWeight = Lr
              }
            },
            metadata: Lr
          }, eb, Zb), (0, fr.h)(rr, null, Qp, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "thinFilmWeightTexture" in rr,
              get: rr => rr.thinFilmWeightTexture,
              set: (rr, Lr) => {
                rr.thinFilmWeightTexture = Lr
              }
            },
            metadata: Lr
          }, vb, wb), (0, fr.h)(rr, null, Vp, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: rr => "thinFilmThickness" in rr,
              get: rr => rr.thinFilmThickness,
              set: (rr, Lr) => {
                rr.thinFilmThickness = Lr
              }
            },
            metadata: Lr
          }, xb, jb), (0, fr.h)(rr, null, zp, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: rr => "thinFilmThicknessMin" in rr,
              get: rr => rr.thinFilmThicknessMin,
              set: (rr, Lr) => {
                rr.thinFilmThicknessMin = Lr
              }
            },
            metadata: Lr
          }, gb, cb), (0, fr.h)(rr, null, Up, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "thinFilmThicknessTexture" in rr,
              get: rr => rr.thinFilmThicknessTexture,
              set: (rr, Lr) => {
                rr.thinFilmThicknessTexture = Lr
              }
            },
            metadata: Lr
          }, lb, fb), (0, fr.h)(rr, null, rs, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: rr => "thinFilmIor" in rr,
              get: rr => rr.thinFilmIor,
              set: (rr, Lr) => {
                rr.thinFilmIor = Lr
              }
            },
            metadata: Lr
          }, ub, Hb), (0, fr.h)(rr, null, Ls, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "ambientOcclusionTexture" in rr,
              get: rr => rr.ambientOcclusionTexture,
              set: (rr, Lr) => {
                rr.ambientOcclusionTexture = Lr
              }
            },
            metadata: Lr
          }, Eb, Yb), (0, fr.h)(rr, null, ts, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: rr => "directIntensity" in rr,
              get: rr => rr.directIntensity,
              set: (rr, Lr) => {
                rr.directIntensity = Lr
              }
            },
            metadata: Lr
          }, Fb, ib), (0, fr.h)(rr, null, ps, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: rr => "environmentIntensity" in rr,
              get: rr => rr.environmentIntensity,
              set: (rr, Lr) => {
                rr.environmentIntensity = Lr
              }
            },
            metadata: Lr
          }, nb, Db), (0, fr.h)(rr, null, ss, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: rr => "useSpecularWeightFromTextureAlpha" in rr,
              get: rr => rr.useSpecularWeightFromTextureAlpha,
              set: (rr, Lr) => {
                rr.useSpecularWeightFromTextureAlpha = Lr
              }
            },
            metadata: Lr
          }, Tb, Jb), (0, fr.h)(rr, null, Ks, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceAlphaTest" in rr,
              get: rr => rr.forceAlphaTest,
              set: (rr, Lr) => {
                rr.forceAlphaTest = Lr
              }
            },
            metadata: Lr
          }, Wb, Pb), (0, fr.h)(rr, null, Cs, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: rr => "alphaCutOff" in rr,
              get: rr => rr.alphaCutOff,
              set: (rr, Lr) => {
                rr.alphaCutOff = Lr
              }
            },
            metadata: Lr
          }, ob, Ob), (0, fr.h)(rr, null, bs, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: rr => "useAmbientOcclusionFromMetallicTextureRed" in rr,
              get: rr => rr.useAmbientOcclusionFromMetallicTextureRed,
              set: (rr, Lr) => {
                rr.useAmbientOcclusionFromMetallicTextureRed = Lr
              }
            },
            metadata: Lr
          }, Ab, db), (0, fr.h)(rr, null, ks, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "useAmbientInGrayScale" in rr,
              get: rr => rr.useAmbientInGrayScale,
              set: (rr, Lr) => {
                rr.useAmbientInGrayScale = Lr
              }
            },
            metadata: Lr
          }, Ib, Xb), (0, fr.h)(rr, null, Ss, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: rr => "usePhysicalLightFalloff" in rr,
              get: rr => rr.usePhysicalLightFalloff
            },
            metadata: Lr
          }, null, Ts), (0, fr.h)(rr, null, Rs, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: rr => "useGLTFLightFalloff" in rr,
              get: rr => rr.useGLTFLightFalloff
            },
            metadata: Lr
          }, null, Ts), (0, fr.h)(rr, null, Ns, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: rr => "useObjectSpaceNormalMap" in rr,
              get: rr => rr.useObjectSpaceNormalMap,
              set: (rr, Lr) => {
                rr.useObjectSpaceNormalMap = Lr
              }
            },
            metadata: Lr
          }, Mb, hb), (0, fr.h)(rr, null, ys, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: rr => "useParallax" in rr,
              get: rr => rr.useParallax,
              set: (rr, Lr) => {
                rr.useParallax = Lr
              }
            },
            metadata: Lr
          }, mb, Gb), (0, fr.h)(rr, null, qs, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: rr => "useParallaxOcclusion" in rr,
              get: rr => rr.useParallaxOcclusion,
              set: (rr, Lr) => {
                rr.useParallaxOcclusion = Lr
              }
            },
            metadata: Lr
          }, Qb, Vb), (0, fr.h)(rr, null, Bs, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: rr => "parallaxScaleBias" in rr,
              get: rr => rr.parallaxScaleBias,
              set: (rr, Lr) => {
                rr.parallaxScaleBias = Lr
              }
            },
            metadata: Lr
          }, zb, Ub), (0, fr.h)(rr, null, as, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: rr => "disableLighting" in rr,
              get: rr => rr.disableLighting,
              set: (rr, Lr) => {
                rr.disableLighting = Lr
              }
            },
            metadata: Lr
          }, rk, Lk), (0, fr.h)(rr, null, es, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceIrradianceInFragment" in rr,
              get: rr => rr.forceIrradianceInFragment,
              set: (rr, Lr) => {
                rr.forceIrradianceInFragment = Lr
              }
            },
            metadata: Lr
          }, tk, pk), (0, fr.h)(rr, null, Zs, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: rr => "maxSimultaneousLights" in rr,
              get: rr => rr.maxSimultaneousLights,
              set: (rr, Lr) => {
                rr.maxSimultaneousLights = Lr
              }
            },
            metadata: Lr
          }, sk, Kk), (0, fr.h)(rr, null, vs, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: rr => "invertNormalMapX" in rr,
              get: rr => rr.invertNormalMapX,
              set: (rr, Lr) => {
                rr.invertNormalMapX = Lr
              }
            },
            metadata: Lr
          }, Ck, bk), (0, fr.h)(rr, null, ws, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: rr => "invertNormalMapY" in rr,
              get: rr => rr.invertNormalMapY,
              set: (rr, Lr) => {
                rr.invertNormalMapY = Lr
              }
            },
            metadata: Lr
          }, kk, Sk), (0, fr.h)(rr, null, xs, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: rr => "twoSidedLighting" in rr,
              get: rr => rr.twoSidedLighting,
              set: (rr, Lr) => {
                rr.twoSidedLighting = Lr
              }
            },
            metadata: Lr
          }, Rk, Nk), (0, fr.h)(rr, null, gs, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: rr => "useAlphaFresnel" in rr,
              get: rr => rr.useAlphaFresnel,
              set: (rr, Lr) => {
                rr.useAlphaFresnel = Lr
              }
            },
            metadata: Lr
          }, yk, qk), (0, fr.h)(rr, null, cs, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: rr => "useLinearAlphaFresnel" in rr,
              get: rr => rr.useLinearAlphaFresnel,
              set: (rr, Lr) => {
                rr.useLinearAlphaFresnel = Lr
              }
            },
            metadata: Lr
          }, Bk, ak), (0, fr.h)(rr, null, ls, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: rr => "environmentBRDFTexture" in rr,
              get: rr => rr.environmentBRDFTexture,
              set: (rr, Lr) => {
                rr.environmentBRDFTexture = Lr
              }
            },
            metadata: Lr
          }, ek, Zk), (0, fr.h)(rr, null, fs, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: rr => "forceNormalForward" in rr,
              get: rr => rr.forceNormalForward,
              set: (rr, Lr) => {
                rr.forceNormalForward = Lr
              }
            },
            metadata: Lr
          }, vk, wk), (0, fr.h)(rr, null, us, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: rr => "enableSpecularAntiAliasing" in rr,
              get: rr => rr.enableSpecularAntiAliasing,
              set: (rr, Lr) => {
                rr.enableSpecularAntiAliasing = Lr
              }
            },
            metadata: Lr
          }, xk, jk), (0, fr.h)(rr, null, Hs, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: rr => "useHorizonOcclusion" in rr,
              get: rr => rr.useHorizonOcclusion,
              set: (rr, Lr) => {
                rr.useHorizonOcclusion = Lr
              }
            },
            metadata: Lr
          }, gk, ck), (0, fr.h)(rr, null, Es, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: rr => "useRadianceOcclusion" in rr,
              get: rr => rr.useRadianceOcclusion,
              set: (rr, Lr) => {
                rr.useRadianceOcclusion = Lr
              }
            },
            metadata: Lr
          }, lk, fk), (0, fr.h)(rr, null, Ys, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: rr => "unlit" in rr,
              get: rr => rr.unlit,
              set: (rr, Lr) => {
                rr.unlit = Lr
              }
            },
            metadata: Lr
          }, uk, Hk), (0, fr.h)(rr, null, Fs, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: rr => "applyDecalMapAfterDetailMap" in rr,
              get: rr => rr.applyDecalMapAfterDetailMap,
              set: (rr, Lr) => {
                rr.applyDecalMapAfterDetailMap = Lr
              }
            },
            metadata: Lr
          }, Ek, Yk), (0, fr.h)(rr, null, is, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "debugMode" in rr,
              get: rr => rr.debugMode,
              set: (rr, Lr) => {
                rr.debugMode = Lr
              }
            },
            metadata: Lr
          }, Fk, ik), (0, fr.h)(rr, null, ns, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: rr => "transparencyMode" in rr,
              get: rr => rr.transparencyMode
            },
            metadata: Lr
          }, null, Ts), Lr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lr
          })
        })(), rr.SSS_QUALITY_LOW = 0, rr.SSS_QUALITY_MEDIUM = 1, rr.SSS_QUALITY_HIGH = 2, rr._noiseTextures = {}, rr.ForceGLSL = !1, rr._ShaderLoader = new yL.c((() => [Promise.all([tr.e(651), tr.e(714)]).then((() => tr(65947))), Promise.all([tr.e(656), tr.e(652), tr.e(713), tr.e(718)]).then((() => tr(65960)))]), (() => [Promise.all([tr.e(670), tr.e(672), tr.e(717)]).then((() => tr(66002))), Promise.all([tr.e(670), tr.e(673), tr.e(716), tr.e(719)]).then((() => tr(66007)))])), rr
      })(),
      UL = !1;
    UL || (UL = !0, (0, mr.h)(), (0, AL.h)("BABYLON.OpenPBRMaterial", zL));
    var rt = tr(39312);
    class Lt {
      constructor(rr) {
        this.name = DL.b.NAME_PROCEDURALTEXTURE, this.Se = rr
      }
      register() {
        this.Se._beforeClearStage.registerStep(DL.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.Se.proceduralTexturesEnabled) {
          lL.j.StartPerformanceCounter("Procedural textures", this.Se.proceduralTextures.length > 0);
          for (let rr = 0; rr < this.Se.proceduralTextures.length; rr++) {
            const Lr = this.Se.proceduralTextures[rr];
            Lr._shouldRender() && Lr.render()
          }
          lL.j.EndPerformanceCounter("Procedural textures", this.Se.proceduralTextures.length > 0)
        }
      }
    }
    var tt = tr(43106);
    let pt = (() => {
      var rr;
      let Lr, pr, sr, Cr, br, kr = Yr.f,
        Sr = [],
        Rr = [],
        Nr = [],
        yr = [],
        qr = [],
        Br = [],
        er = [],
        Zr = [],
        vr = [];
      return rr = class extends kr {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(rr, Lr, tr, pr) {
          let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, pr, !Kr), this.isEnabled = ((0, fr.j)(this, Sr), (0, fr.j)(this, Rr, !0)), this.autoClear = ((0, fr.j)(this, Nr), (0, fr.j)(this, yr, !0)), this.onGenerated = (0, fr.j)(this, qr), this.onGeneratedObservable = new rt.c, this.onBeforeGenerationObservable = new rt.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, fr.j)(this, Br, void 0), this._drawWrapper = (0, fr.j)(this, er), this._textures = {}, this._size = (0, fr.j)(this, Zr, void 0), this._textureType = (0, fr.j)(this, vr), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === sr || sr instanceof Yr.f ? (this._options = {}, this._fallbackTexture = sr) : (this._options = sr, this._fallbackTexture = sr.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let kr = (pr = this.rM() || ar.c.LastCreatedScene)._getComponent(DL.b.NAME_PROCEDURALTEXTURE);
          kr || (kr = new Lt(pr), pr.EKr(kr)), this._options.skipSceneRegistration || pr.proceduralTextures.push(this), this._fullEngine = pr.zB(), this.name = rr, this.isRenderTarget = !0, this._size = Lr, this._textureType = br, this._generateMipMaps = Kr, this._drawWrapper = new tt.c(this._fullEngine), this.setFragment(tr);
          const wr = this._createRtWrapper(Cr, Lr, Kr, br);
          this._texture = wr.texture;
          const xr = [];
          xr.push(1, 1), xr.push(-1, 1), xr.push(-1, -1), xr.push(1, -1), this._vertexBuffers[or.m.PositionKind] = new or.m(this._fullEngine, xr, or.m.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(rr, Lr, tr, pr) {
          return rr ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Lr, {
            generateMipMaps: tr,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: pr,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Lr, {
            generateMipMaps: tr,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: pr,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(rr) {
          this._drawWrapper.effect = rr
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((rr => {
            this._contentData = this.readPixels(0, 0, rr), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const rr = this._fullEngine,
            Lr = [];
          Lr.push(0), Lr.push(1), Lr.push(2), Lr.push(0), Lr.push(2), Lr.push(3), this._indexBuffer = rr.createIndexBuffer(Lr)
        }
        _rebuild() {
          const rr = this._vertexBuffers[or.m.PositionKind];
          rr && rr._rebuild(), this._createIndexBuffer(), this.refreshRate === fL.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = fL.b.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(rr) {
          if (this.isReady()) return void rr(this);
          const Lr = this.getEffect();
          Lr && Lr.executeWhenCompiled((() => {
            rr(this)
          }))
        }
        isReady() {
          const rr = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Lr = this._getDefines();
          if (this._drawWrapper.effect && Lr === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const pr = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Lr && (this._cachedDefines = Lr, this._drawWrapper.effect = rr.createEffect(pr, [or.m.PositionKind], this._uniforms, this._samplers, Lr, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([tr.e(722).then((() => tr(66077))), this._options.extraInitializationsAsync()]) : await Promise.all([tr.e(723).then((() => tr(66086))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await tr.e(722).then((() => tr(66077))) : await tr.e(723).then((() => tr(66086)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(rr) {
          this._fragment = rr
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(rr) {
          this._refreshRate = rr, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(rr, Lr) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const tr = this._texture.isCube;
          this._rtWrapper.dispose();
          const pr = this._createRtWrapper(tr, rr, Lr, this._textureType);
          this._texture = pr.texture, this._size = rr, this._generateMipMaps = Lr
        }
        _checkUniform(rr) {
          -1 === this._uniforms.indexOf(rr) && this._uniforms.push(rr)
        }
        setTexture(rr, Lr) {
          return -1 === this._samplers.indexOf(rr) && this._samplers.push(rr), this._textures[rr] = Lr, this
        }
        setFloat(rr, Lr) {
          return this._checkUniform(rr), this._floats[rr] = Lr, this
        }
        setInt(rr, Lr) {
          return this._checkUniform(rr), this._ints[rr] = Lr, this
        }
        setFloats(rr, Lr) {
          return this._checkUniform(rr), this._floatsArrays[rr] = Lr, this
        }
        setColor3(rr, Lr) {
          return this._checkUniform(rr), this._colors3[rr] = Lr, this
        }
        setColor4(rr, Lr) {
          return this._checkUniform(rr), this._colors4[rr] = Lr, this
        }
        setVector2(rr, Lr) {
          return this._checkUniform(rr), this._vectors2[rr] = Lr, this
        }
        setVector3(rr, Lr) {
          return this._checkUniform(rr), this._vectors3[rr] = Lr, this
        }
        setVector4(rr, Lr) {
          return this._checkUniform(rr), this._vectors4[rr] = Lr, this
        }
        setMatrix(rr, Lr) {
          return this._checkUniform(rr), this._matrices[rr] = Lr, this
        }
        render(rr) {
          const Lr = this.rM();
          if (!Lr) return;
          const tr = this._fullEngine;
          if (tr.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), tr.setState(!1), !this.nodeMaterialSource) {
            for (const rr in this._textures) this._drawWrapper.effect.setTexture(rr, this._textures[rr]);
            for (const rr in this._ints) this._drawWrapper.effect.setInt(rr, this._ints[rr]);
            for (const rr in this._floats) this._drawWrapper.effect.setFloat(rr, this._floats[rr]);
            for (const rr in this._floatsArrays) this._drawWrapper.effect.setArray(rr, this._floatsArrays[rr]);
            for (const rr in this._colors3) this._drawWrapper.effect.setColor3(rr, this._colors3[rr]);
            for (const rr in this._colors4) {
              const Lr = this._colors4[rr];
              this._drawWrapper.effect.setFloat4(rr, Lr.r, Lr.g, Lr.b, Lr.a)
            }
            for (const rr in this._vectors2) this._drawWrapper.effect.setVector2(rr, this._vectors2[rr]);
            for (const rr in this._vectors3) this._drawWrapper.effect.setVector3(rr, this._vectors3[rr]);
            for (const rr in this._vectors4) this._drawWrapper.effect.setVector4(rr, this._vectors4[rr]);
            for (const rr in this._matrices) this._drawWrapper.effect.setMatrix(rr, this._matrices[rr])
          }
          if (!this._texture || !this._rtWrapper) return;
          tr._enableGPUDebugMarkers && tr._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const pr = tr.currentViewport;
          if (this.isCube)
            for (let sr = 0; sr < 6; sr++) tr.bindFramebuffer(this._rtWrapper, sr, void 0, void 0, !0), tr.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", sr), this.autoClear && tr.clear(Lr.clearColor, !0, !1, !1), tr.drawElementsType(Kr.c.TriangleFillMode, 0, 6), tr.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let rr = 1;
            this._rtWrapper.is3D ? rr = this._rtWrapper.depth : this._rtWrapper.is2DArray && (rr = this._rtWrapper.layers);
            for (let pr = 0; pr < rr; pr++) {
              if (tr.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, pr), tr.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== rr ? pr / (rr - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", pr);
                for (const rr in this._textures) this._drawWrapper.effect.setTexture(rr, this._textures[rr])
              }
              this.autoClear && tr.clear(Lr.clearColor, !0, !1, !1), tr.drawElementsType(Kr.c.TriangleFillMode, 0, 6), tr.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          pr && tr.setViewport(pr), this.isCube && tr.generateMipMapsForCubemap(this._texture, !0), tr._enableGPUDebugMarkers && tr._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Lr = this.getSize(),
            tr = new rr(this.name, Lr.width, this._fragment, this.rM(), this._fallbackTexture, this._generateMipMaps);
          return tr.hasAlpha = this.hasAlpha, tr.level = this.level, tr.coordinatesMode = this.coordinatesMode, tr
        }
        dispose() {
          const rr = this.rM();
          if (!rr) return;
          const Lr = rr.proceduralTextures.indexOf(this);
          Lr >= 0 && rr.proceduralTextures.splice(Lr, 1);
          const tr = this._vertexBuffers[or.m.PositionKind];
          tr && (tr.dispose(), this._vertexBuffers[or.m.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const tr = "function" === typeof Symbol && Symbol.metadata ? Object.create(kr[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, ur.T)()], pr = [(0, ur.T)()], sr = [(0, ur.T)()], Cr = [(0, ur.T)()], br = [(0, ur.T)()], (0, fr.h)(rr, null, br, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: rr => "refreshRate" in rr,
            get: rr => rr.refreshRate
          },
          metadata: tr
        }, null, Sr), (0, fr.h)(null, null, Lr, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "isEnabled" in rr,
            get: rr => rr.isEnabled,
            set: (rr, Lr) => {
              rr.isEnabled = Lr
            }
          },
          metadata: tr
        }, Rr, Nr), (0, fr.h)(null, null, pr, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: rr => "autoClear" in rr,
            get: rr => rr.autoClear,
            set: (rr, Lr) => {
              rr.autoClear = Lr
            }
          },
          metadata: tr
        }, yr, qr), (0, fr.h)(null, null, sr, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: rr => "_generateMipMaps" in rr,
            get: rr => rr._generateMipMaps,
            set: (rr, Lr) => {
              rr._generateMipMaps = Lr
            }
          },
          metadata: tr
        }, Br, er), (0, fr.h)(null, null, Cr, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: rr => "_size" in rr,
            get: rr => rr._size,
            set: (rr, Lr) => {
              rr._size = Lr
            }
          },
          metadata: tr
        }, Zr, vr), tr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: tr
        })
      })(), rr
    })();

    function st(rr) {
      return "texture" in rr
    }

    function Kt(rr) {
      return "value" in rr
    }
    async function Ct(rr, Lr, pr) {
      const sr = [Lr.red, Lr.green, Lr.blue, Lr.alpha],
        Kr = [],
        Cr = [];
      for (let tr = 0; tr < 4; tr++) {
        const rr = sr[tr];
        if (rr)
          if (st(rr)) {
            if (rr.sourceChannel < 0 || rr.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Lr = Kr.indexOf(rr.texture); - 1 === Lr && (Lr = Kr.length, Kr.push(rr.texture)), Cr[tr] = Lr
          } else {
            if (!Kt(rr)) throw new Error("Invalid channel input configuration");
            if (rr.value < 0 || rr.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Cr[tr] = -1
          }
        else Cr[tr] = -1
      }
      let br = Lr.outputSize;
      if (!br && Kr.length > 0) {
        let rr = 0;
        for (const Lr of Kr) {
          const tr = Lr.getSize(),
            pr = Math.max(tr.width, tr.height);
          pr > rr && (rr = pr, br = tr.width === tr.height ? rr : tr)
        }
      }
      br = br || 512;
      const kr = [],
        Sr = new Set;
      for (let tr = 0; tr < 4; tr++) {
        const rr = sr[tr],
          Lr = ["RED", "GREEN", "BLUE", "ALPHA"][tr];
        if (rr && st(rr)) {
          kr.push(`${Lr}_FROM_TEXTURE`);
          const rr = Cr[tr];
          Sr.add(rr)
        }
      }
      Sr.forEach((rr => {
        kr.push(`USE_TEXTURE${rr}`)
      }));
      const Rr = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: pr.zB().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            pr.zB().isWebGPU ? await Promise.all([tr.e(720).then((() => tr(66068)))]) : await Promise.all([tr.e(721).then((() => tr(66074)))])
          },
          skipSceneRegistration: !0
        },
        Nr = new pt(rr, br, "textureMerger", pr, Rr);
      Nr.refreshRate = -1, Nr.defines = kr.length > 0 ? "#define " + kr.join("\n#define ") + "\n" : "";
      for (let tr = 0; tr < Kr.length; tr++) yr = Kr[tr], (qr = Nr).uOffset = yr.uOffset, qr.vOffset = yr.vOffset, qr.uScale = yr.uScale, qr.vScale = yr.vScale, qr.uAng = yr.uAng, qr.vAng = yr.vAng, qr.wAng = yr.wAng, qr.uRotationCenter = yr.uRotationCenter, qr.vRotationCenter = yr.vRotationCenter, Nr.setTexture(`inputTexture${tr}`, Kr[tr]);
      var yr, qr;
      for (let tr = 0; tr < 4; tr++) {
        const rr = sr[tr],
          Lr = ["red", "green", "blue", "alpha"][tr];
        if (rr && st(rr)) {
          const pr = Cr[tr];
          Nr.setInt(`${Lr}TextureIndex`, pr), Nr.setInt(`${Lr}SourceChannel`, rr.sourceChannel)
        } else {
          let pr;
          pr = rr && Kt(rr) ? rr.value : 3 === tr ? 1 : 0, Nr.setFloat(`${Lr}ConstantValue`, pr)
        }
      }
      return await new Promise(((rr, Lr) => {
        Nr.executeWhenReady((() => {
          try {
            Nr.render(), rr(Nr)
          } catch (tr) {
            Lr(tr instanceof Error ? tr : new Error(String(tr)))
          }
        }))
      }))
    }

    function bt(rr, Lr) {
      return {
        texture: rr,
        sourceChannel: Lr
      }
    }

    function kt(rr) {
      return {
        value: rr
      }
    }

    function St(rr, Lr, tr, pr) {
      return {
        red: rr,
        green: Lr,
        blue: tr,
        alpha: pr
      }
    }
    var Rt = tr(42604),
      Nt = tr(42702),
      yt = tr(39301),
      qt = tr(42754),
      Bt = tr(42690);
    class et {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class Zt extends Rt.d {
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
        return !!this._options?.enableMultiview || this.Ea > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new et;
        super(null), void 0 === rr.deterministicLockstep && (rr.deterministicLockstep = !1), void 0 !== rr.timeStep && (this._timeStep = rr.timeStep), void 0 === rr.lockstepMaxSteps && (rr.lockstepMaxSteps = 4), this._options = rr, yt.c.SetMatrixPrecision(!!rr.useHighPrecisionMatrix), this._caps = {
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
        }, rr.enableMultiview && (this._caps.multiview = {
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
        }, rr.renderingCanvas && (this._renderingCanvas = rr.renderingCanvas), Hr.b.Log(`Babylon.js v${Rt.d.Version} - Null engine`);
        const Lr = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Lr.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Lr.Blob = function() {})
      }
      createVertexBuffer(rr) {
        const Lr = new Nt.b;
        return Lr.references = 1, Lr
      }
      createIndexBuffer(rr) {
        const Lr = new Nt.b;
        return Lr.references = 1, Lr
      }
      clear(rr, Lr, tr) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(rr, Lr, tr) {
        this._cachedViewport = rr
      }
      createUniformBuffer(rr) {
        const Lr = new Nt.b;
        return Lr.references = 1, Lr.Ky = rr instanceof Array ? rr.length * Float32Array.BYTES_PER_ELEMENT : rr.byteLength, Lr
      }
      createDynamicUniformBuffer(rr) {
        return this.createUniformBuffer(rr)
      }
      updateUniformBuffer(rr, Lr, tr, pr) {}
      bindUniformBufferBase(rr, Lr, tr) {}
      bindUniformBlock(rr, Lr, tr) {}
      createShaderProgram(rr, Lr, tr, pr, sr) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(rr, Lr) {
        return []
      }
      getAttributes(rr, Lr) {
        return []
      }
      bindSamplers(rr) {
        this._currentEffect = null
      }
      enableEffect(rr) {
        rr = null !== rr && (0, Bt.e)(rr) ? rr.effect : rr, this._currentEffect = rr, rr && (rr.onBind && rr.onBind(rr), rr._onBindObservable && rr._onBindObservable.notifyObservers(rr))
      }
      setStateCullFaceType(rr, Lr) {}
      setState(rr) {}
      setIntArray(rr, Lr) {
        return !0
      }
      setIntArray2(rr, Lr) {
        return !0
      }
      setIntArray3(rr, Lr) {
        return !0
      }
      setIntArray4(rr, Lr) {
        return !0
      }
      setFloatArray(rr, Lr) {
        return !0
      }
      setFloatArray2(rr, Lr) {
        return !0
      }
      setFloatArray3(rr, Lr) {
        return !0
      }
      setFloatArray4(rr, Lr) {
        return !0
      }
      setArray(rr, Lr) {
        return !0
      }
      setArray2(rr, Lr) {
        return !0
      }
      setArray3(rr, Lr) {
        return !0
      }
      setArray4(rr, Lr) {
        return !0
      }
      setMatrices(rr, Lr) {
        return !0
      }
      setMatrix3x3(rr, Lr) {
        return !0
      }
      setMatrix2x2(rr, Lr) {
        return !0
      }
      setFloat(rr, Lr) {
        return !0
      }
      setFloat2(rr, Lr, tr) {
        return !0
      }
      setFloat3(rr, Lr, tr, pr) {
        return !0
      }
      setBool(rr, Lr) {
        return !0
      }
      setFloat4(rr, Lr, tr, pr, sr) {
        return !0
      }
      setAlphaMode(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[tr] !== rr && (this.alphaState.setAlphaBlend(0 !== rr, 0), Lr || this.setDepthWrite(0 === rr), this._alphaMode[tr] = rr)
      }
      bindBuffers(rr, Lr, tr) {}
      wipeCaches(rr) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, rr && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(rr, Lr, tr, pr) {}
      drawElementsType(rr, Lr, tr, pr) {}
      drawArraysType(rr, Lr, tr, pr) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(rr) {}
      createTexture(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Cr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          br = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const kr = new uL.b(this, 1),
          Sr = String(rr);
        return kr.url = Sr, kr.generateMipMaps = !Lr, kr.samplingMode = sr, kr.invertY = tr, kr.baseWidth = this._options.textureSize, kr.baseHeight = this._options.textureSize, kr.width = this._options.textureSize, kr.height = this._options.textureSize, br && (kr.format = br), Cr && (kr._buffer = Cr), kr.isReady = !0, Kr && setTimeout((() => {
          Kr(kr)
        })), this._internalTexturesCache.push(kr), kr
      }
      _createHardwareRenderTargetWrapper(rr, Lr, tr) {
        const pr = new qt.b(rr, Lr, tr, this);
        return this._renderTargetWrapperCache.push(pr), pr
      }
      createRenderTargetTexture(rr, Lr) {
        const tr = this._createHardwareRenderTargetWrapper(!1, !1, rr),
          pr = {};
        void 0 !== Lr && "object" === typeof Lr ? (pr.generateMipMaps = Lr.generateMipMaps, pr.generateDepthBuffer = void 0 === Lr.generateDepthBuffer || Lr.generateDepthBuffer, pr.generateStencilBuffer = pr.generateDepthBuffer && Lr.generateStencilBuffer, pr.type = void 0 === Lr.type ? 0 : Lr.type, pr.samplingMode = void 0 === Lr.samplingMode ? 3 : Lr.samplingMode) : (pr.generateMipMaps = Lr, pr.generateDepthBuffer = !0, pr.generateStencilBuffer = !1, pr.type = 0, pr.samplingMode = 3);
        const sr = new uL.b(this, 5);
        tr.setTexture(sr);
        const Kr = rr.width || rr,
          Cr = rr.height || rr;
        return tr._generateDepthBuffer = pr.generateDepthBuffer, tr._generateStencilBuffer = !!pr.generateStencilBuffer, sr.baseWidth = Kr, sr.baseHeight = Cr, sr.width = Kr, sr.height = Cr, sr.isReady = !0, sr.samples = 1, sr.generateMipMaps = !!pr.generateMipMaps, sr.samplingMode = pr.samplingMode, sr.type = pr.type, this._internalTexturesCache.push(sr), tr
      }
      createMultiviewRenderTargetTexture(rr, Lr) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const tr = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: rr,
            height: Lr
          }),
          pr = new uL.b(this, 5, !0);
        return pr.baseWidth = rr, pr.baseHeight = Lr, pr.width = rr, pr.height = Lr, pr.isMultiview = !0, pr.isReady = !0, pr.format = 5, pr.samples = 1, tr.setTextures(pr), tr
      }
      bindMultiviewFramebuffer(rr) {
        this.bindFramebuffer(rr, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(rr, Lr) {
        const tr = this._createHardwareRenderTargetWrapper(!1, !0, rr),
          pr = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Lr
          };
        pr.generateStencilBuffer = pr.generateDepthBuffer && pr.generateStencilBuffer, (1 !== pr.type || this._caps.textureFloatLinearFiltering) && (2 !== pr.type || this._caps.textureHalfFloatLinearFiltering) || (pr.samplingMode = 1), tr._generateDepthBuffer = pr.generateDepthBuffer, tr._generateStencilBuffer = !!pr.generateStencilBuffer;
        const sr = new uL.b(this, 5);
        return sr.baseWidth = rr, sr.baseHeight = rr, sr.width = rr, sr.height = rr, sr.isReady = !0, sr.isCube = !0, sr.samples = 1, sr.generateMipMaps = !!pr.generateMipMaps, sr.samplingMode = pr.samplingMode, sr.type = pr.type, this._internalTexturesCache.push(sr), tr
      }
      updateTextureSamplingMode(rr, Lr) {
        Lr.samplingMode = rr
      }
      createRawTexture(rr, Lr, tr, pr, sr, Kr, Cr) {
        let br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Sr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Rr = new uL.b(this, 3);
        return Rr.baseWidth = Lr, Rr.baseHeight = tr, Rr.width = Lr, Rr.height = tr, Rr.format = pr, Rr.generateMipMaps = sr, Rr.samplingMode = Cr, Rr.invertY = Kr, Rr._compression = br, Rr.type = kr, Rr._useSRGBBuffer = Sr, this._doNotHandleContextLost || (Rr._bufferView = rr), Rr
      }
      updateRawTexture(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        rr && (rr._bufferView = Lr, rr.format = tr, rr.invertY = pr, rr._compression = sr, rr.type = Kr, rr._useSRGBBuffer = Cr)
      }
      bindFramebuffer(rr, Lr, tr, pr, sr) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = rr, this._currentFramebuffer = null, this._cachedViewport && !sr && this.setViewport(this._cachedViewport, tr, pr)
      }
      unBindFramebuffer(rr) {
        let Lr = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Lr && Lr(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(rr) {
        const Lr = new Nt.b;
        return Lr.references = 1, Lr.Ky = 1, Lr
      }
      updateDynamicTexture(rr, Lr, tr) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(rr) {}
      updateDynamicIndexBuffer(rr, Lr) {}
      updateDynamicVertexBuffer(rr, Lr, tr, pr) {}
      _bindTextureDirectly(rr, Lr) {
        return this._boundTexturesCache[this._activeChannel] !== Lr && (this._boundTexturesCache[this._activeChannel] = Lr, !0)
      }
      _bindTexture(rr, Lr) {
        rr < 0 || this._bindTextureDirectly(0, Lr)
      }
      _deleteBuffer(rr) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(rr) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(rr, Lr, tr, pr, sr) {}
      _uploadDataToTextureDirectly(rr, Lr) {}
      _uploadArrayBufferViewToTexture(rr, Lr) {}
      _uploadImageToTexture(rr, Lr) {}
    }
    tr(42809), tr(42845), tr(42805);
    async function vt(rr) {
      const Lr = rr.getInternalTexture();
      if (!Lr || 1 !== Lr.source) return null;
      if (Lr.invertY) {
        const Lr = rr.rM()?.zB();
        if (!(Lr instanceof Zt)) return null
      }
      const tr = Lr._buffer;
      let pr, Kr = rr.mimeType;
      try {
        tr ? ArrayBuffer.isView(tr) ? pr = tr.buffer.slice(tr.byteOffset, tr.byteOffset + tr.byteLength) : tr instanceof ArrayBuffer ? pr = tr : tr instanceof Blob ? (pr = await tr.arrayBuffer(), Kr = tr.type || Kr) : "string" === typeof tr ? (pr = await sr.Tools.LoadFileAsync(tr), Kr = (0, kr.e)(tr) || Kr) : "undefined" !== typeof HTMLImageElement && tr instanceof HTMLImageElement && (pr = await sr.Tools.LoadFileAsync(tr.src), Kr = (0, kr.e)(tr.src) || Kr) : (pr = await sr.Tools.LoadFileAsync(Lr.url), Kr = (0, kr.e)(Lr.url) || Kr)
      } catch {
        return null
      }
      if (pr && !Kr && Lr.url) {
        const rr = Lr.url.match(/^data:([^;,]+)/);
        Kr = rr ? rr[1] : (0, kr.e)(Lr.url)
      }
      return pr && Kr ? {
        data: pr,
        mimeType: Kr
      } : null
    }
    const wt = 1e-6,
      xt = new er.Color3(.04, .04, .04),
      jt = 1024,
      gt = er.Color3.White(),
      ct = er.Color3.BlackReadOnly;

    function lt(rr) {
      switch (rr) {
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

    function ft(rr, Lr, tr) {
      if (Lr < xt.r) return 0;
      const pr = xt.r,
        sr = rr * tr / (1 - xt.r) + Lr - 2 * xt.r,
        Kr = sr * sr - 4 * pr * (xt.r - Lr);
      return wr.Clamp((-sr + Math.sqrt(Kr)) / (2 * pr), 0, 1)
    }

    function ut(rr) {
      const Lr = rr.diffuseColor.toLinearSpace(rr.rM().zB().useExactSrgbConversions).scale(.5),
        tr = rr.alpha,
        pr = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Pr.n(0, 1),
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Pr.n(0, .1),
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Pr.n(0, .1),
            sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Pr.n(1300, .1);
          return function(rr, Lr, tr, pr, sr) {
            return (1 - rr) * (1 - rr) * (1 - rr) * Lr + 3 * (1 - rr) * (1 - rr) * rr * tr + 3 * (1 - rr) * rr * rr * pr + rr * rr * rr * sr
          }(Math.pow(rr / sr.x, .333333), Lr.y, tr.y, pr.y, sr.y)
        }(wr.Clamp(rr.specularPower, 0, jt));
      return {
        baseColorFactor: [Lr.r, Lr.g, Lr.b, tr],
        metallicFactor: 0,
        roughnessFactor: pr
      }
    }

    function Ht(rr, Lr) {
      Lr.needAlphaBlending() ? rr.alphaMode = "BLEND" : Lr.needAlphaTesting() && (rr.alphaMode = "MASK", rr.alphaCutoff = Lr.alphaCutOff)
    }

    function Et(rr, Lr, tr) {
      const pr = new Uint8Array(rr * Lr * 4);
      for (let sr = 0; sr < pr.length; sr += 4) pr[sr] = pr[sr + 1] = pr[sr + 2] = pr[sr + 3] = 255;
      return gr.c.CreateRGBATexture(pr, rr, Lr, tr)
    }

    function Yt(rr) {
      if (rr instanceof Uint8Array) {
        const Lr = rr.length,
          tr = new Float32Array(rr.length);
        for (let pr = 0; pr < Lr; ++pr) tr[pr] = rr[pr] / 255;
        return tr
      }
      if (rr instanceof Float32Array) return rr;
      throw new Error("Unsupported pixel format!")
    }
    class Ft {
      constructor(rr) {
        this._exporter = rr, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(rr) {
        return rr ? this._textureMap.get(rr.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(rr, Lr) {
        const tr = ut(rr),
          pr = {
            name: rr.name
          };
        if (null == rr.backFaceCulling || rr.backFaceCulling || (rr.twoSidedLighting || sr.Tools.Warn(rr.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), pr.doubleSided = !0), Lr) {
          const Lr = [],
            sr = rr.diffuseTexture;
          sr && Lr.push(this.exportTextureAsync(sr).then((rr => {
            rr && (tr.baseColorTexture = rr)
          })));
          const Kr = rr.bumpTexture;
          Kr && Lr.push(this.exportTextureAsync(Kr).then((rr => {
            rr && (pr.normalTexture = rr, 1 !== Kr.level && (pr.normalTexture.scale = Kr.level))
          })));
          const Cr = rr.emissiveTexture;
          Cr && (pr.emissiveFactor = [1, 1, 1], Lr.push(this.exportTextureAsync(Cr).then((rr => {
            rr && (pr.emissiveTexture = rr)
          }))));
          const br = rr.ambientTexture;
          br && Lr.push(this.exportTextureAsync(br).then((rr => {
            if (rr) {
              const Lr = {
                index: rr.index
              };
              pr.occlusionTexture = Lr
            }
          }))), Lr.length > 0 && (this._exporter._materialNeedsUVsSet.add(rr), await Promise.all(Lr))
        }(rr.alpha < 1 || rr.opacityTexture) && (rr.alphaMode === cr.d.ALPHA_COMBINE ? pr.alphaMode = "BLEND" : sr.Tools.Warn(rr.name + ": glTF 2.0 does not support alpha mode: " + rr.alphaMode.toString())), rr.emissiveColor && !rr.emissiveColor.equalsWithEpsilon(ct, wt) && (pr.emissiveFactor = rr.emissiveColor.VKr()), pr.pbrMetallicRoughness = tr, Ht(pr, rr), await this._finishMaterialAsync(pr, rr);
        const Kr = this._exporter._materials;
        return Kr.push(pr), Kr.length - 1
      }
      async _finishMaterialAsync(rr, Lr) {
        const tr = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", rr, Lr),
          pr = [];
        for (const sr of tr) pr.push(this.exportTextureAsync(sr));
        await Promise.all(pr), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", rr, Lr)
      }
      _resizeTexturesToSameDimensions(rr, Lr, tr) {
        const pr = rr ? rr.getSize() : {
            width: 0,
            height: 0
          },
          sr = Lr ? Lr.getSize() : {
            width: 0,
            height: 0
          };
        let Kr, Cr;
        return pr.width < sr.width ? (Kr = rr && rr instanceof jr.b ? xr.l.CreateResizedCopy(rr, sr.width, sr.height, !0) : Et(sr.width, sr.height, tr), Cr = Lr) : pr.width > sr.width ? (Cr = Lr && Lr instanceof jr.b ? xr.l.CreateResizedCopy(Lr, pr.width, pr.height, !0) : Et(pr.width, pr.height, tr), Kr = rr) : (Kr = rr, Cr = Lr), {
          texture1: Kr,
          texture2: Cr
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(rr, Lr, tr) {
        const pr = new Array;
        if (!rr && !Lr) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const sr = rr ? rr.rM() : Lr ? Lr.rM() : null;
        if (sr) {
          const Kr = this._resizeTexturesToSameDimensions(rr, Lr, sr),
            Cr = Kr.texture1?.getSize();
          let br, kr;
          const Sr = Cr.width,
            Rr = Cr.height,
            Nr = await Kr.texture1.readPixels(),
            yr = await Kr.texture2.readPixels();
          if (!Nr) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (br = Yt(Nr), !yr) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          kr = Yt(yr);
          const qr = kr.byteLength,
            Br = new Uint8Array(qr),
            ar = new Uint8Array(qr),
            Zr = 4,
            vr = new er.Color3(0, 0, 0);
          let wr = 0,
            xr = 0;
          for (let rr = 0; rr < Rr; ++rr)
            for (let Lr = 0; Lr < Sr; ++Lr) {
              const pr = (Sr * rr + Lr) * Zr,
                Cr = {
                  diffuseColor: new er.Color3(br[pr], br[pr + 1], br[pr + 2]).toLinearSpace(sr.zB().useExactSrgbConversions).multiply(tr.diffuseColor),
                  specularColor: new er.Color3(kr[pr], kr[pr + 1], kr[pr + 2]).toLinearSpace(sr.zB().useExactSrgbConversions).multiply(tr.specularColor),
                  glossiness: kr[pr + 3] * tr.glossiness
                },
                Rr = this._convertSpecularGlossinessToMetallicRoughness(Cr);
              vr.r = Math.max(vr.r, Rr.baseColor.r), vr.g = Math.max(vr.g, Rr.baseColor.g), vr.b = Math.max(vr.b, Rr.baseColor.b), wr = Math.max(wr, Rr.metallic), xr = Math.max(xr, Rr.roughness), ar[pr] = 255 * Rr.baseColor.r, ar[pr + 1] = 255 * Rr.baseColor.g, ar[pr + 2] = 255 * Rr.baseColor.b, ar[pr + 3] = Kr.texture1.hasAlpha ? 255 * br[pr + 3] : 255, Br[pr] = 0, Br[pr + 1] = 255 * Rr.roughness, Br[pr + 2] = 255 * Rr.metallic, Br[pr + 3] = 255
            }
          const jr = {
            baseColor: vr,
            metallic: wr,
            roughness: xr
          };
          let gr = !1,
            cr = !1;
          for (let rr = 0; rr < Rr; ++rr)
            for (let Lr = 0; Lr < Sr; ++Lr) {
              const tr = (Sr * rr + Lr) * Zr;
              ar[tr] /= jr.baseColor.r > wt ? jr.baseColor.r : 1, ar[tr + 1] /= jr.baseColor.g > wt ? jr.baseColor.g : 1, ar[tr + 2] /= jr.baseColor.b > wt ? jr.baseColor.b : 1;
              const pr = er.Color3.FromInts(ar[tr], ar[tr + 1], ar[tr + 2]).toGammaSpace(sr.zB().useExactSrgbConversions);
              ar[tr] = 255 * pr.r, ar[tr + 1] = 255 * pr.g, ar[tr + 2] = 255 * pr.b, pr.equalsWithEpsilon(gt, wt) || (cr = !0), Br[tr + 1] /= jr.roughness > wt ? jr.roughness : 1, Br[tr + 2] /= jr.metallic > wt ? jr.metallic : 1;
              er.Color3.FromInts(255, Br[tr + 1], Br[tr + 2]).equalsWithEpsilon(gt, wt) || (gr = !0)
            }
          return gr && pr.push((0, lr.EncodeImageAsync)(Br, Sr, Rr).then((rr => {
            jr.metallicRoughnessTextureData = rr
          }))), cr && pr.push((0, lr.EncodeImageAsync)(ar, Sr, Rr).then((rr => {
            jr.baseColorTextureData = rr
          }))), await Promise.all(pr).then((() => jr))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(rr) {
        const Lr = this._getPerceivedBrightness(rr.diffuseColor),
          tr = this._getPerceivedBrightness(rr.specularColor),
          pr = 1 - this._getMaxComponent(rr.specularColor),
          sr = ft(Lr, tr, pr),
          Kr = rr.diffuseColor.scale(pr / (1 - xt.r) / Math.max(1 - sr, wt)),
          Cr = rr.specularColor.subtract(xt.scale(1 - sr)).scale(1 / Math.max(sr, wt));
        let br = er.Color3.Lerp(Kr, Cr, sr * sr);
        br = br.clampToRef(0, 1, br);
        return {
          baseColor: br,
          metallic: sr,
          roughness: 1 - rr.glossiness
        }
      }
      _getPerceivedBrightness(rr) {
        return Math.sqrt(.299 * rr.r * rr.r + .587 * rr.g * rr.g + .114 * rr.b * rr.b)
      }
      _getMaxComponent(rr) {
        return Math.max(rr.r, Math.max(rr.g, rr.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        const Sr = [],
          Rr = {
            baseColor: rr,
            metallic: Lr,
            roughness: tr
          };
        if (kr)
          if (Cr instanceof zL) {
            if (Cr.geometryOpacityTexture) {
              const rr = pr && pr.getInternalTexture() ? pr.getInternalTexture().uniqueId : 0,
                Lr = Cr.geometryOpacityTexture && Cr.geometryOpacityTexture.getInternalTexture() ? Cr.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                tr = Number(`${rr}${Lr}`),
                sr = this._textureMap.get(tr);
              sr ? br.baseColorTexture = sr : Sr.push(Ct("baseColorOpacityTexture", St(pr ? bt(pr, 0) : kt(1), pr ? bt(pr, 1) : kt(1), pr ? bt(pr, 2) : kt(1), bt(Cr.geometryOpacityTexture, 0)), Cr.rM()).then((async rr => {
                const Lr = await this.exportTextureAsync(rr, tr);
                Lr && (br.baseColorTexture = Lr)
              })))
            } else pr && Sr.push(this.exportTextureAsync(pr).then((rr => {
              rr && (br.baseColorTexture = rr)
            })));
            if (Cr._useMetallicFromMetallicTextureBlue && sr) Sr.push(this.exportTextureAsync(sr).then((rr => {
              rr && (br.metallicRoughnessTexture = rr)
            })));
            else if (Kr || sr) {
              const rr = sr && sr.getInternalTexture() ? sr.getInternalTexture().uniqueId : 0,
                Lr = Kr && Kr.getInternalTexture() ? Kr.getInternalTexture().uniqueId : 0,
                tr = Number(`${rr}${Lr}`),
                pr = this._textureMap.get(tr);
              pr ? br.metallicRoughnessTexture = pr : Sr.push(Ct("MetalRoughTexture", St(Cr.ambientOcclusionTexture ? bt(Cr.ambientOcclusionTexture, 0) : kt(1), Kr ? bt(Kr, 0) : kt(1), sr ? bt(sr, 0) : kt(1)), Cr.rM()).then((async rr => {
                const Lr = await this.exportTextureAsync(rr, tr);
                Lr && (br.metallicRoughnessTexture = Lr)
              })))
            }
          } else pr && Sr.push(this.exportTextureAsync(pr).then((rr => {
            rr && (br.baseColorTexture = rr)
          }))), sr && Sr.push(this.exportTextureAsync(sr).then((rr => {
            rr && (br.metallicRoughnessTexture = rr)
          })));
        return Sr.length > 0 && (this._exporter._materialNeedsUVsSet.add(Cr), await Promise.all(Sr)), Rr
      }
      _getTextureSampler(rr) {
        const Lr = {};
        if (!rr || !(rr instanceof jr.b)) return Lr;
        const tr = this._getGLTFTextureWrapMode(rr.wrapU);
        10497 !== tr && (Lr.wrapS = tr);
        const pr = this._getGLTFTextureWrapMode(rr.wrapV);
        switch (10497 !== pr && (Lr.wrapT = pr), rr.samplingMode) {
          case jr.b.LINEAR_LINEAR:
            Lr.magFilter = 9729, Lr.minFilter = 9729;
            break;
          case jr.b.LINEAR_NEAREST:
            Lr.magFilter = 9729, Lr.minFilter = 9728;
            break;
          case jr.b.NEAREST_LINEAR:
            Lr.magFilter = 9728, Lr.minFilter = 9729;
            break;
          case jr.b.NEAREST_LINEAR_MIPLINEAR:
            Lr.magFilter = 9728, Lr.minFilter = 9987;
            break;
          case jr.b.NEAREST_NEAREST:
            Lr.magFilter = 9728, Lr.minFilter = 9728;
            break;
          case jr.b.NEAREST_LINEAR_MIPNEAREST:
            Lr.magFilter = 9728, Lr.minFilter = 9985;
            break;
          case jr.b.LINEAR_NEAREST_MIPNEAREST:
            Lr.magFilter = 9729, Lr.minFilter = 9984;
            break;
          case jr.b.LINEAR_NEAREST_MIPLINEAR:
            Lr.magFilter = 9729, Lr.minFilter = 9986;
            break;
          case jr.b.NEAREST_NEAREST_MIPLINEAR:
            Lr.magFilter = 9728, Lr.minFilter = 9986;
            break;
          case jr.b.LINEAR_LINEAR_MIPLINEAR:
            Lr.magFilter = 9729, Lr.minFilter = 9987;
            break;
          case jr.b.LINEAR_LINEAR_MIPNEAREST:
            Lr.magFilter = 9729, Lr.minFilter = 9985;
            break;
          case jr.b.NEAREST_NEAREST_MIPNEAREST:
            Lr.magFilter = 9728, Lr.minFilter = 9984
        }
        return Lr
      }
      _getGLTFTextureWrapMode(rr) {
        switch (rr) {
          case jr.b.WRAP_ADDRESSMODE:
            return 10497;
          case jr.b.CLAMP_ADDRESSMODE:
            return 33071;
          case jr.b.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return sr.Tools.Error(`Unsupported Texture Wrap Mode ${rr}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(rr, Lr, tr) {
        const pr = {
            diffuseColor: rr._albedoColor,
            specularColor: rr._reflectivityColor,
            glossiness: rr._microSurface
          },
          sr = rr._albedoTexture,
          Kr = rr._reflectivityTexture,
          Cr = rr._useMicroSurfaceFromReflectivityMapAlpha;
        if (Kr && !Cr) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((sr || Kr) && tr) {
          this._exporter._materialNeedsUVsSet.add(rr);
          const tr = this._exportTextureSampler(sr || Kr),
            Cr = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(sr, Kr, pr),
            br = this._exporter._textures;
          if (Cr.baseColorTextureData) {
            const rr = await this._exportImageAsync(`baseColor${br.length}`, Cr.baseColorTextureData);
            Lr.baseColorTexture = this._exportTextureInfo(rr, tr, sr?.coordinatesIndex)
          }
          if (Cr.metallicRoughnessTextureData) {
            const rr = await this._exportImageAsync(`metallicRoughness${br.length}`, Cr.metallicRoughnessTextureData);
            Lr.metallicRoughnessTexture = this._exportTextureInfo(rr, tr, Kr?.coordinatesIndex)
          }
          return Cr
        }
        return this._convertSpecularGlossinessToMetallicRoughness(pr)
      }
      async exportPBRMaterialAsync(rr, Lr) {
        const tr = {},
          pr = {
            name: rr.name
          },
          sr = rr.isMetallicWorkflow();
        if (sr) {
          const Lr = rr._albedoColor,
            pr = rr.alpha;
          Lr && (tr.baseColorFactor = [Lr.r, Lr.g, Lr.b, pr])
        }
        const Kr = sr ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(rr._albedoColor, rr._metallic, rr._roughness, rr._albedoTexture, rr._metallicTexture, rr._metallicTexture, rr, tr, Lr) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(rr, tr, Lr);
        await this._setMetallicRoughnessPbrMaterialAsync(Kr, rr, pr, tr, Lr), await this._finishMaterialAsync(pr, rr);
        const Cr = this._exporter._materials;
        return Cr.push(pr), Cr.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(rr, Lr, tr, pr, Kr) {
        if (Ht(tr, Lr), rr.baseColor.equalsWithEpsilon(gt, wt) && wr.WithinEpsilon(Lr.alpha, 1, wt) || (pr.baseColorFactor = [rr.baseColor.r, rr.baseColor.g, rr.baseColor.b, Lr.alpha]), null != rr.metallic && 1 !== rr.metallic && (pr.metallicFactor = rr.metallic), null != rr.roughness && 1 !== rr.roughness && (pr.roughnessFactor = rr.roughness), null == Lr.backFaceCulling || Lr.backFaceCulling || (Lr._twoSidedLighting || sr.Tools.Warn(Lr.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), tr.doubleSided = !0), Kr) {
          const rr = [],
            sr = Lr instanceof gL ? Lr._bumpTexture : Lr.geometryNormalTexture;
          sr && rr.push(this.exportTextureAsync(sr).then((rr => {
            rr && (tr.normalTexture = rr, 1 !== sr.level && (tr.normalTexture.scale = sr.level))
          })));
          const Kr = Lr instanceof gL ? Lr._ambientTexture : Lr.ambientOcclusionTexture;
          Kr && rr.push(new Promise((async rr => {
            if (Lr instanceof zL && pr.metallicRoughnessTexture) {
              const Lr = this._exportTextureSampler(Kr),
                tr = this._exporter._textures[pr.metallicRoughnessTexture.index].source,
                sr = this._exportTextureInfo(tr, Lr, Kr.coordinatesIndex);
              return this._textureMap.set(Kr.uniqueId, sr), this._exporter._extensionsPostExportTextures("exporter", sr, Kr), rr(sr)
            }
            return rr(await this.exportTextureAsync(Kr))
          })).then((async rr => {
            if (rr) {
              const pr = {
                index: rr.index,
                texCoord: rr.texCoord,
                extensions: rr.extensions
              };
              tr.occlusionTexture = pr, pr.strength = Lr instanceof gL ? Lr._ambientTextureStrength : Lr.ambientOcclusionTexture.level
            }
          })));
          const Cr = Lr instanceof gL ? Lr._emissiveTexture : Lr.emissionColorTexture;
          Cr && rr.push(this.exportTextureAsync(Cr).then((rr => {
            rr && (tr.emissiveTexture = rr)
          }))), rr.length > 0 && (this._exporter._materialNeedsUVsSet.add(Lr), await Promise.all(rr))
        }
        const Cr = Lr instanceof gL ? Lr._emissiveColor : Lr.emissionColor;
        Cr.equalsWithEpsilon(ct, wt) || (tr.emissiveFactor = Cr.VKr()), tr.pbrMetallicRoughness = pr
      }
      async exportOpenPBRMaterialAsync(rr, Lr) {
        const tr = {},
          pr = {
            name: rr.name
          },
          sr = rr.baseColor,
          Kr = rr.geometryOpacity;
        sr && (tr.baseColorFactor = [sr.r, sr.g, sr.b, Kr]);
        const Cr = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(rr.baseColor, rr.baseMetalness, rr.specularRoughness, rr.baseColorTexture, rr.baseMetalnessTexture, rr.specularRoughnessTexture, rr, tr, Lr);
        await this._setMetallicRoughnessPbrMaterialAsync(Cr, rr, pr, tr, Lr), await this._finishMaterialAsync(pr, rr);
        const br = this._exporter._materials;
        return br.push(pr), br.length - 1
      }
      async exportTextureAsync(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = this._textureMap.get(Lr ?? rr.uniqueId);
        if (tr) return tr;
        const pr = this._exportTextureSampler(rr),
          sr = await this._exportTextureImageAsync(rr);
        return tr = this._exportTextureInfo(sr, pr, rr.coordinatesIndex), this._textureMap.set(Lr ?? rr.uniqueId, tr), this._exporter._extensionsPostExportTextures("exporter", tr, rr), tr
      }
      async _exportTextureImageAsync(rr) {
        const Lr = rr.mimeType ?? "none",
          tr = this._internalTextureToImage,
          pr = rr.getInternalTexture().uniqueId;
        tr[pr] = tr[pr] || {};
        let Kr = tr[pr][Lr];
        return void 0 === Kr && (Kr = (async () => {
          const tr = await vt(rr);
          if (tr && lt(tr.mimeType) && ("none" === Lr || tr.mimeType === Lr)) return await this._exportImageAsync(rr.name, new Blob([tr.data], {
            type: tr.mimeType
          }));
          let pr = "image/png";
          "none" !== Lr && (lt(Lr) ? pr = Lr : (pr = "image/png", sr.Tools.Warn(`Unsupported media type: ${Lr}. Exporting texture as PNG.`)));
          const Kr = rr.getSize(),
            Cr = await (0, xr.i)(rr),
            br = await (0, lr.EncodeImageAsync)(Cr, Kr.width, Kr.height, pr);
          return await this._exportImageAsync(rr.name, br)
        })(), tr[pr][Lr] = Kr), await Kr
      }
      async _exportImageAsync(rr, Lr) {
        const tr = this._exporter._images;
        let pr;
        if (this._exporter._shouldUseGlb) {
          pr = {
            name: rr,
            mimeType: Lr.type,
            bufferView: void 0
          };
          const tr = await Lr.arrayBuffer(),
            sr = this._exporter._bufferManager.createBufferView(new Uint8Array(tr));
          this._exporter._bufferManager.setBufferView(pr, sr)
        } else {
          const Kr = rr.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Cr = function(rr) {
              switch (rr) {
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
            }(Lr.type);
          let br = Kr + Cr;
          tr.some((rr => rr.uri === br)) && (br = `${Kr}_${sr.Tools.RandomId()}${Cr}`), pr = {
            name: rr,
            uri: br
          }, this._exporter._imageData[br] = Lr
        }
        return tr.push(pr), tr.length - 1
      }
      _exportTextureInfo(rr, Lr, tr) {
        const pr = this._exporter._textures;
        let sr = pr.findIndex((tr => tr.sampler == Lr && tr.source === rr)); - 1 === sr && (sr = pr.length, pr.push({
          source: rr,
          sampler: Lr
        }));
        const Kr = {
          index: sr
        };
        return tr && (Kr.texCoord = tr), Kr
      }
      _exportTextureSampler(rr) {
        const Lr = this._getTextureSampler(rr),
          tr = this._exporter._samplers,
          pr = tr.findIndex((rr => rr.minFilter === Lr.minFilter && rr.magFilter === Lr.magFilter && rr.wrapS === Lr.wrapS && rr.wrapT === Lr.wrapT));
        return -1 !== pr ? pr : (tr.push(Lr), tr.length - 1)
      }
    }
    var it = tr(42830),
      nt = tr(42973);
    (0, nt.d)();
    var Dt = tr(39287);
    const Tt = pr.Matrix.Compose(new pr.ra(-1, 1, 1), pr.Quaternion.Identity(), pr.ra.Zero());

    function Jt(rr, Lr) {
      if (!(rr instanceof Nr.e)) return !1;
      if (Lr) {
        if (!rr.getWorldMatrix().equalsWithEpsilon(pr.Matrix.IdentityReadOnly, Dt.b)) return !1
      } else {
        if (!rr.getWorldMatrix().multiplyToRef(Tt, pr.TmpVectors.Matrix[0]).equalsWithEpsilon(pr.Matrix.IdentityReadOnly, Dt.b)) return !1
      }
      return !(rr instanceof yr.b && rr.geometry)
    }
    const Wt = pr.ra.ZeroReadOnly,
      Pt = pr.Quaternion.Identity(),
      ot = pr.ra.OneReadOnly,
      Ot = new pr.ra(-1, 1, 1);

    function At(rr, Lr) {
      const {
        byteOffset: tr,
        byteStride: pr,
        type: sr,
        normalized: Kr
      } = rr, Cr = rr.getSize(), br = Lr.reduce(((rr, Lr) => Lr.getTotalVertices() > rr ? Lr.getTotalVertices() : rr), -Number.MAX_VALUE);
      return {
        byteOffset: tr,
        byteStride: pr,
        componentCount: Cr,
        type: sr,
        count: br * Cr,
        normalized: Kr,
        totalVertices: br,
        kind: rr.getKind()
      }
    }

    function dt(rr) {
      switch (rr) {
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

    function It(rr) {
      switch (rr) {
        case Rr.f.PositionKind:
        case Rr.f.NormalKind:
        case Rr.f.TangentKind:
        case Rr.f.ColorKind:
        case Rr.f.MatricesIndicesKind:
        case Rr.f.MatricesIndicesExtraKind:
        case Rr.f.MatricesWeightsKind:
        case Rr.f.MatricesWeightsExtraKind:
        case Rr.f.UVKind:
        case Rr.f.UV2Kind:
        case Rr.f.UV3Kind:
        case Rr.f.UV4Kind:
        case Rr.f.UV5Kind:
        case Rr.f.UV6Kind:
          return !0
      }
      return !1
    }

    function Xt(rr) {
      const Lr = Math.sqrt(rr.x * rr.x + rr.y * rr.y + rr.z * rr.z);
      Lr > 0 && (rr.x /= Lr, rr.y /= Lr, rr.z /= Lr)
    }

    function Mt(rr) {
      return rr.x *= -1, rr
    }

    function ht(rr) {
      if (rr.x * rr.x + rr.y * rr.y > .5) {
        const Lr = Math.abs(rr.x),
          tr = Math.abs(rr.y);
        if (Lr > tr) {
          const tr = Math.sign(rr.x);
          rr.x = Lr, rr.y *= -tr, rr.z *= -tr, rr.w *= tr
        } else {
          const Lr = Math.sign(rr.y);
          rr.x *= -Lr, rr.y = tr, rr.z *= Lr, rr.w *= -Lr
        }
      } else {
        const Lr = Math.abs(rr.z),
          tr = Math.abs(rr.w);
        if (Lr > tr) {
          const tr = Math.sign(rr.z);
          rr.x *= -tr, rr.y *= tr, rr.z = Lr, rr.w *= -tr
        } else {
          const Lr = Math.sign(rr.w);
          rr.x *= Lr, rr.y *= -Lr, rr.z *= -Lr, rr.w = tr
        }
      }
      return rr
    }

    function mt(rr) {
      rr.jtr(-rr.z, rr.w, rr.x, -rr.y)
    }

    function Gt(rr, Lr) {
      const tr = pr.ra.FromArrayToRef(Lr.translation || [0, 0, 0], 0, pr.TmpVectors.ra[0]),
        sr = pr.Quaternion.FromArrayToRef(Lr.rotation || [0, 0, 0, 1], 0, pr.TmpVectors.Quaternion[0]),
        Kr = pr.Matrix.ComposeToRef(ot, sr, tr, pr.TmpVectors.Matrix[0]),
        Cr = pr.ra.FromArrayToRef(rr.translation || [0, 0, 0], 0, pr.TmpVectors.ra[2]),
        br = pr.Quaternion.FromArrayToRef(rr.rotation || [0, 0, 0, 1], 0, pr.TmpVectors.Quaternion[1]),
        kr = pr.Matrix.ComposeToRef(ot, br, Cr, pr.TmpVectors.Matrix[1]);
      Kr.multiplyToRef(kr, kr), kr.decompose(void 0, sr, tr), tr.equalsWithEpsilon(Wt, Dt.b) ? delete Lr.translation : Lr.translation = tr.VKr(), sr.equalsWithEpsilon(Pt, Dt.b) ? delete Lr.rotation : Lr.rotation = sr.VKr(), Lr.scale && delete Lr.scale
    }

    function Qt(rr, Lr) {
      if (!(Lr instanceof Nr.e)) return !1;
      if (!(1 === Lr.getChildren().length && 0 === rr.getChildren().length && rr.parent === Lr)) return !1;
      const tr = rr.rM(),
        pr = rr instanceof nt.e && !tr.useRightHandedSystem ? Ot : ot;
      return !!Lr.JN.equalsWithEpsilon(pr, Dt.b) || (Hr.b.Warn(`Cannot collapse node ${rr.name} into parent node ${Lr.name} with modified scaling.`), !1)
    }

    function Vt(rr) {
      if (rr instanceof Array) {
        const Lr = new Float32Array(rr);
        return new Uint8Array(Lr.buffer, Lr.byteOffset, Lr.byteLength)
      }
      return ArrayBuffer.isView(rr) ? new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength) : new Uint8Array(rr)
    }

    function zt(rr, Lr) {
      for (const [tr, pr] of Object.entries(rr)) {
        const sr = Lr[tr];
        (Array.isArray(pr) && Array.isArray(sr) && Ut(pr, sr) || pr === sr) && delete rr[tr]
      }
      return rr
    }

    function Ut(rr, Lr) {
      return rr.length === Lr.length && rr.every(((rr, tr) => rr === Lr[tr]))
    }
    const rp = new Map([
      [Int8Array, (rr, Lr, tr) => rr.setInt8(Lr, tr)],
      [Uint8Array, (rr, Lr, tr) => rr.setUint8(Lr, tr)],
      [Uint8ClampedArray, (rr, Lr, tr) => rr.setUint8(Lr, tr)],
      [Int16Array, (rr, Lr, tr) => rr.setInt16(Lr, tr, !0)],
      [Uint16Array, (rr, Lr, tr) => rr.setUint16(Lr, tr, !0)],
      [Int32Array, (rr, Lr, tr) => rr.setInt32(Lr, tr, !0)],
      [Uint32Array, (rr, Lr, tr) => rr.setUint32(Lr, tr, !0)],
      [Float32Array, (rr, Lr, tr) => rr.setFloat32(Lr, tr, !0)],
      [Float64Array, (rr, Lr, tr) => rr.setFloat64(Lr, tr, !0)]
    ]);
    class Lp {
      writeTypedArray(rr) {
        this._checkGrowBuffer(rr.byteLength);
        const Lr = rp.get(rr.constructor);
        for (let tr = 0; tr < rr.length; tr++) Lr(this._dataView, this._byteOffset, rr[tr]), this._byteOffset += rr.BYTES_PER_ELEMENT
      }
      constructor(rr) {
        this._data = new Uint8Array(rr), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(rr) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, rr), this._byteOffset++
      }
      writeInt8(rr) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, rr), this._byteOffset++
      }
      writeInt16(rr) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, rr, !0), this._byteOffset += 2
      }
      writeUInt16(rr) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, rr, !0), this._byteOffset += 2
      }
      writeInt32(rr) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, rr, !0), this._byteOffset += 4
      }
      writeUInt32(rr) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, rr, !0), this._byteOffset += 4
      }
      writeFloat32(rr) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, rr, !0), this._byteOffset += 4
      }
      writeFloat64(rr) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, rr, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(rr) {
        const Lr = this.byteOffset + rr;
        if (Lr > this._data.byteLength) {
          const rr = new Uint8Array(2 * Lr);
          rr.set(this._data), this._data = rr, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function tp(rr) {
      return rr % 4 === 0 ? 4 : rr % 2 === 0 ? 2 : 1
    }
    class pp {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(rr) {
        let Lr = 0;
        this._bufferViewToData.forEach((rr => {
          Lr += rr.byteLength
        }));
        const tr = new Lp(Lr),
          pr = Array.from(this._bufferViewToData.keys()).sort(((rr, Lr) => tp(Lr.byteLength) - tp(rr.byteLength)));
        for (const sr of pr) {
          sr.byteOffset = tr.byteOffset, rr.push(sr);
          const Lr = rr.length - 1,
            pr = this.getPropertiesWithBufferView(sr);
          for (const rr of pr) rr.bufferView = Lr;
          tr.writeTypedArray(this._bufferViewToData.get(sr)), this._bufferViewToData.delete(sr)
        }
        return tr.getOutputData()
      }
      createBufferView(rr, Lr) {
        const tr = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: rr.byteLength,
          byteStride: Lr
        };
        return this._bufferViewToData.set(tr, rr), tr
      }
      createAccessor(rr, Lr, tr, pr, sr, Kr, Cr) {
        this._verifyBufferView(rr);
        const br = {
          bufferView: void 0,
          componentType: tr,
          count: pr,
          type: Lr,
          min: Kr?.min,
          max: Kr?.max,
          normalized: Cr,
          byteOffset: sr
        };
        return this.setBufferView(br, rr), this._accessorToBufferView.set(br, rr), br
      }
      setBufferView(rr, Lr) {
        this._verifyBufferView(Lr);
        this.getPropertiesWithBufferView(Lr).push(rr)
      }
      removeBufferView(rr) {
        const Lr = this.getPropertiesWithBufferView(rr);
        for (const tr of Lr) void 0 !== tr.bufferView && delete tr.bufferView;
        this._bufferViewToData.delete(rr), this._bufferViewToProperties.delete(rr), this._accessorToBufferView.forEach(((Lr, tr) => {
          Lr === rr && (void 0 !== tr.byteOffset && delete tr.byteOffset, this._accessorToBufferView.delete(tr))
        }))
      }
      getBufferView(rr) {
        const Lr = this._accessorToBufferView.get(rr);
        return this._verifyBufferView(Lr), Lr
      }
      getPropertiesWithBufferView(rr) {
        return this._verifyBufferView(rr), this._bufferViewToProperties.set(rr, this._bufferViewToProperties.get(rr) ?? []), this._bufferViewToProperties.get(rr)
      }
      getData(rr) {
        return this._verifyBufferView(rr), this._bufferViewToData.get(rr)
      }
      _verifyBufferView(rr) {
        if (void 0 === rr || !this._bufferViewToData.has(rr)) throw new Error(`BufferView ${rr} not found in BufferManager.`)
      }
    }
    var sp = tr(42982);
    (0, sp.h)();
    var Kp = tr(43227);
    (0, Kp.d)();
    var Cp = tr(43050),
      bp = tr(43699);
    (0, bp.f)();
    let kp = (() => {
      var rr;
      let Lr, tr, pr = [],
        sr = [],
        Kr = [],
        Cr = [];
      return rr = class {
        get influence() {
          return this._influence
        }
        set influence(rr) {
          if (this._influence === rr) return;
          const Lr = this._influence;
          this._influence = rr, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Lr || 0 === rr)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(rr) {
          this._animationPropertiesOverride = rr
        }
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = rr, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new rt.c, this._onDataLayoutChanged = new rt.c, this.id = (0, fr.j)(this, pr, void 0), this.morphTargetManager = ((0, fr.j)(this, sr), (0, fr.j)(this, Kr, null)), this._animationPropertiesOverride = ((0, fr.j)(this, Cr), null), this.id = rr, this.morphTargetManager = br, this._scene = tr || ar.c.LastCreatedScene, this.influence = Lr, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        YSr(rr) {
          const Lr = this.hasPositions;
          this._positions = rr, Lr !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(rr) {
          const Lr = this.hasNormals;
          this._normals = rr, Lr !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(rr) {
          const Lr = this.hasTangents;
          this._tangents = rr, Lr !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(rr) {
          const Lr = this.hasUVs;
          this._uvs = rr, Lr !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(rr) {
          const Lr = this.hasUV2s;
          this._uv2s = rr, Lr !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(rr) {
          const Lr = this.hasColors;
          this._colors = rr, Lr !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Lr = cL.e.Clone((() => new rr(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Lr._positions = this._positions, Lr._normals = this._normals, Lr._tangents = this._tangents, Lr._uvs = this._uvs, Lr._uv2s = this._uv2s, Lr._colors = this._colors, Lr
        }
        serialize() {
          const rr = {};
          return rr.name = this.name, rr.influence = this.influence, null != this.id && (rr.id = this.id), rr.uniqueId = this.uniqueId, rr.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (rr.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (rr.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (rr.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (rr.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (rr.colors = Array.prototype.slice.call(this.getColors())), cL.e.AppendSerializedAnimations(this, rr), rr
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Lr, tr) {
          let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const sr = new rr(Lr.name, Lr.influence, tr, pr);
          if (sr.YSr(Lr.positions), null != Lr.id && (sr.id = Lr.id), Lr.normals && sr.setNormals(Lr.normals), Lr.tangents && sr.setTangents(Lr.tangents), Lr.uvs && sr.setUVs(Lr.uvs), Lr.uv2s && sr.setUV2s(Lr.uv2s), Lr.colors && sr.setColors(Lr.colors), Lr.animations) {
            for (let rr = 0; rr < Lr.animations.length; rr++) {
              const tr = Lr.animations[rr],
                pr = (0, AL.d)("BABYLON.Animation");
              pr && sr.animations.push(pr.Parse(tr))
            }
            Lr.autoAnimate && tr && tr.beginAnimation(sr, Lr.autoAnimateFrom, Lr.autoAnimateTo, Lr.autoAnimateLoop, Lr.autoAnimateSpeed || 1)
          }
          return sr
        }
        static FromMesh(Lr, tr, pr) {
          tr || (tr = Lr.name);
          const sr = new rr(tr, pr, Lr.rM(), Lr.morphTargetManager);
          return sr.YSr(Lr.getVerticesData(or.m.PositionKind)), Lr.isVerticesDataPresent(or.m.NormalKind) && sr.setNormals(Lr.getVerticesData(or.m.NormalKind)), Lr.isVerticesDataPresent(or.m.TangentKind) && sr.setTangents(Lr.getVerticesData(or.m.TangentKind)), Lr.isVerticesDataPresent(or.m.UVKind) && sr.setUVs(Lr.getVerticesData(or.m.UVKind)), Lr.isVerticesDataPresent(or.m.UV2Kind) && sr.setUV2s(Lr.getVerticesData(or.m.UV2Kind)), Lr.isVerticesDataPresent(or.m.ColorKind) && sr.setColors(Lr.getVerticesData(or.m.ColorKind)), sr
        }
      }, (() => {
        const br = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, ur.T)()], tr = [(0, ur.T)()], (0, fr.h)(null, null, Lr, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: rr => "id" in rr,
            get: rr => rr.id,
            set: (rr, Lr) => {
              rr.id = Lr
            }
          },
          metadata: br
        }, pr, sr), (0, fr.h)(null, null, tr, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: rr => "morphTargetManager" in rr,
            get: rr => rr.morphTargetManager,
            set: (rr, Lr) => {
              rr.morphTargetManager = Lr
            }
          },
          metadata: br
        }, Kr, Cr), br && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: br
        })
      })(), rr
    })();
    var Sp, Rp = tr(43767),
      Np = tr(43042);
    ! function(rr) {
      rr[rr.INTANGENT = 0] = "INTANGENT", rr[rr.OUTTANGENT = 1] = "OUTTANGENT"
    }(Sp || (Sp = {}));
    class yp {
      static _IsTransformable(rr) {
        return rr && (rr instanceof Nr.e || rr instanceof sp.d || rr instanceof Np.e)
      }
      static _CreateNodeAnimation(rr, Lr, tr, pr, Kr) {
        if (this._IsTransformable(rr)) {
          const Cr = [],
            br = [],
            kr = Lr.getKeys(),
            Sr = yp._CalculateMinMaxKeyFrames(kr),
            Rr = yp._DeduceInterpolation(kr, tr, pr),
            Nr = Rr.interpolationType,
            yr = Rr.shouldBakeAnimation;
          if (yr ? yp._CreateBakedAnimation(rr, Lr, tr, Sr.min, Sr.max, Lr.framePerSecond, Kr, Cr, br, Sr, pr) : "LINEAR" === Nr || "STEP" === Nr ? yp._CreateLinearOrStepAnimation(rr, Lr, tr, Cr, br, pr) : "CUBICSPLINE" === Nr ? yp._CreateCubicSplineAnimation(rr, Lr, tr, Cr, br, pr) : yp._CreateBakedAnimation(rr, Lr, tr, Sr.min, Sr.max, Lr.framePerSecond, Kr, Cr, br, Sr, pr), Cr.length && br.length) {
            return {
              inputs: Cr,
              outputs: br,
              samplerInterpolation: Nr,
              inputsMin: yr ? Sr.min : sr.Tools.FloatRound(Sr.min / Lr.framePerSecond),
              inputsMax: yr ? Sr.max : sr.Tools.FloatRound(Sr.max / Lr.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(rr) {
        let Lr = null,
          tr = "VEC3",
          pr = !1;
        const Kr = rr.targetProperty.split(".");
        switch (Kr[0]) {
          case "JN":
            Lr = "scale";
            break;
          case "position":
            Lr = "translation";
            break;
          case "rotation":
            tr = "VEC4", Lr = "rotation";
            break;
          case "rotationQuaternion":
            tr = "VEC4", pr = !0, Lr = "rotation";
            break;
          case "influence":
            tr = "SCALAR", Lr = "weights";
            break;
          default:
            sr.Tools.Error(`Unsupported animatable property ${Kr[0]}`)
        }
        return Lr ? {
          animationChannelTargetPath: Lr,
          dataAccessorType: tr,
          useQuaternion: pr
        } : (sr.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        let Nr;
        if (yp._IsTransformable(rr) && rr.animations)
          for (const yr of rr.animations) {
            if (Rr && !Rr(yr)) continue;
            const sr = yp._DeduceAnimationInfo(yr);
            sr && (Nr = {
              name: yr.name,
              samplers: [],
              channels: []
            }, yp._AddAnimation(`${yr.name}`, yr.hasRunningRuntimeAnimations ? Lr : Nr, rr, yr, sr.dataAccessorType, sr.animationChannelTargetPath, pr, Kr, Cr, br, sr.useQuaternion, kr, Sr), Nr.samplers.length && Nr.channels.length && tr.push(Nr))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        let Nr;
        if (rr instanceof Rp.c) {
          const sr = rr.morphTargetManager;
          if (sr)
            for (let yr = 0; yr < sr.numTargets; ++yr) {
              const qr = sr.getTarget(yr);
              for (const Br of qr.animations) {
                if (Rr && !Rr(Br)) continue;
                const qr = new bp.c(`${Br.name}`, "influence", Br.framePerSecond, Br.dataType, Br.CC, Br.enableBlending),
                  ar = [],
                  er = Br.getKeys();
                for (let rr = 0; rr < er.length; ++rr) {
                  const Lr = er[rr];
                  for (let rr = 0; rr < sr.numTargets; ++rr) rr == yr ? ar.push(Lr) : ar.push({
                    frame: Lr.frame,
                    value: 0
                  })
                }
                qr.setKeys(ar, !0);
                const Zr = yp._DeduceAnimationInfo(qr);
                Zr && (Nr = {
                  name: qr.name,
                  samplers: [],
                  channels: []
                }, yp._AddAnimation(Br.name, Br.hasRunningRuntimeAnimations ? Lr : Nr, rr, qr, Zr.dataAccessorType, Zr.animationChannelTargetPath, pr, Kr, Cr, br, Zr.useQuaternion, kr, Sr, sr.numTargets), Nr.samplers.length && Nr.channels.length && tr.push(Nr))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        let Rr;
        if (rr.animationGroups) {
          const Nr = rr.animationGroups;
          for (const yr of Nr) {
            const Nr = new Map,
              qr = new Map,
              Br = new Set,
              ar = yr.to - yr.from;
            Rr = {
              name: yr.name,
              channels: [],
              samplers: []
            };
            for (let Lr = 0; Lr < yr.targetedAnimations.length; ++Lr) {
              const Sr = yr.targetedAnimations[Lr],
                ar = Sr.target,
                er = Sr.animation;
              if (kr && !kr(er)) continue;
              const Zr = br.has(ar);
              if (this._IsTransformable(ar) || 1 === ar.length && this._IsTransformable(ar[0])) {
                const rr = yp._DeduceAnimationInfo(Sr.animation);
                if (rr) {
                  const Lr = this._IsTransformable(ar) ? ar : this._IsTransformable(ar[0]) ? ar[0] : null;
                  Lr && yp._AddAnimation(`${er.name}`, Rr, Lr, er, rr.dataAccessorType, rr.animationChannelTargetPath, tr, pr, sr, Kr, rr.useQuaternion, Cr, Zr)
                }
              } else if (ar instanceof kp || 1 === ar.length && ar[0] instanceof kp) {
                if (yp._DeduceAnimationInfo(Sr.animation)) {
                  const Lr = ar instanceof kp ? ar : ar[0];
                  if (Lr) {
                    const tr = rr.morphTargetManagers.find((rr => {
                      for (let tr = 0; tr < rr.numTargets; ++tr)
                        if (rr.getTarget(tr) === Lr) return !0;
                      return !1
                    }));
                    if (tr) {
                      const pr = rr.meshes.find((rr => rr.morphTargetManager === tr));
                      pr && (Nr.has(pr) || Nr.set(pr, new Map), Nr.get(pr)?.set(Lr, er), Br.add(pr), qr.set(pr, er))
                    }
                  }
                }
              }
            }
            Br.forEach((rr => {
              const Lr = rr.morphTargetManager;
              let br = null;
              const kr = [],
                Sr = qr.get(rr).getKeys(),
                Br = Sr.length;
              for (let tr = 0; tr < Br; ++tr)
                for (let pr = 0; pr < Lr.numTargets; ++pr) {
                  const sr = Lr.getTarget(pr),
                    Kr = Nr.get(rr);
                  if (Kr) {
                    const Lr = Kr.get(sr);
                    Lr ? (br || (br = new bp.c(`${yr.name}_${rr.name}_MorphWeightAnimation`, "influence", Lr.framePerSecond, bp.c.ANIMATIONTYPE_FLOAT, Lr.CC, Lr.enableBlending)), kr.push(Lr.getKeys()[tr])) : kr.push({
                      frame: yr.from + ar / Br * tr,
                      value: sr.influence,
                      inTangent: Sr[0].inTangent ? 0 : void 0,
                      outTangent: Sr[0].outTangent ? 0 : void 0
                    })
                  }
                }
              br.setKeys(kr, !0);
              const er = yp._DeduceAnimationInfo(br);
              er && yp._AddAnimation(`${yr.name}_${rr.name}_MorphWeightAnimation`, Rr, rr, br, er.dataAccessorType, er.animationChannelTargetPath, tr, pr, sr, Kr, er.useQuaternion, Cr, !1, Lr?.numTargets)
            })), Rr.channels.length && Rr.samplers.length && (Sr?.set(yr, Lr.length), Lr.push(Rr))
          }
        }
      }
      static _AddAnimation(rr, Lr, tr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br) {
        const ar = yp._CreateNodeAnimation(tr, sr, Cr, Nr, yr);
        let er, Zr, vr, wr, xr, jr;
        if (ar) {
          if (Br) {
            let rr, Lr = 0;
            const tr = [];
            for (; ar.inputs.length > 0;) rr = ar.inputs.shift(), Lr % Br == 0 && tr.push(rr), Lr++;
            ar.inputs = tr
          }
          const rr = br.get(tr),
            sr = new Float32Array(ar.inputs);
          er = kr.createBufferView(sr), Zr = kr.createAccessor(er, "SCALAR", 5126, ar.inputs.length, void 0, {
            min: [ar.inputsMin],
            max: [ar.inputsMax]
          }), Rr.push(Zr), vr = Rr.length - 1;
          const Sr = new pr.Quaternion,
            Nr = new pr.ra,
            yr = new pr.ra,
            gr = tr instanceof sp.d,
            cr = dt(Kr),
            lr = new Float32Array(ar.outputs.length * cr);
          ar.outputs.forEach((function(rr, Lr) {
            let tr = rr;
            switch (Cr) {
              case "translation":
                qr && (pr.ra.FromArrayToRef(rr, 0, yr), Mt(yr), yr.toArray(tr));
                break;
              case "rotation":
                4 === rr.length ? pr.Quaternion.FromArrayToRef(rr, 0, Sr) : (tr = new Array(4), pr.ra.FromArrayToRef(rr, 0, Nr), pr.Quaternion.FromEulerVectorToRef(Nr, Sr)), qr && (ht(Sr), gr && mt(Sr)), Sr.toArray(tr)
            }
            lr.set(tr, Lr * cr)
          })), er = kr.createBufferView(lr), Zr = kr.createAccessor(er, Kr, 5126, ar.outputs.length), Rr.push(Zr), wr = Rr.length - 1, xr = {
            interpolation: ar.samplerInterpolation,
            input: vr,
            output: wr
          }, Lr.samplers.push(xr), jr = {
            sampler: Lr.samplers.length - 1,
            target: {
              node: rr,
              path: Cr
            }
          }, Lr.channels.push(jr)
        }
      }
      static _CreateBakedAnimation(rr, Lr, tr, Kr, Cr, br, kr, Sr, Rr, Nr, yr) {
        let qr;
        const Br = pr.Quaternion.Identity();
        let ar, er, Zr, vr, wr, xr = null,
          jr = null;
        Nr.min = sr.Tools.FloatRound(Kr / br);
        const gr = Lr.getKeys();
        for (let pr = 0, cr = gr.length; pr < cr; ++pr) {
          if (er = gr[pr], pr + 1 < cr)
            if (Zr = gr[pr + 1], er.value.equals && er.value.equals(Zr.value) || er.value === Zr.value) {
              if (0 !== pr) continue;
              wr = er.frame
            } else wr = Zr.frame;
          else {
            if (vr = gr[pr - 1], er.value.equals && er.value.equals(vr.value) || er.value === vr.value) continue;
            wr = Cr
          }
          if (wr)
            for (let pr = er.frame; pr <= wr; pr += kr) {
              if (ar = sr.Tools.FloatRound(pr / br), ar === xr) continue;
              xr = ar, jr = ar;
              const Kr = {
                key: 0,
                repeatCount: 0,
                CC: Lr.CC
              };
              qr = Lr._interpolate(pr, Kr), yp._SetInterpolatedValue(rr, qr, ar, Lr, tr, Br, Sr, Rr, yr)
            }
        }
        jr && (Nr.max = jr)
      }
      static _ConvertFactorToVector3OrQuaternion(rr, Lr, tr, Kr, Cr) {
        const br = yp._GetBasePositionRotationOrScale(Lr, Kr, Cr),
          kr = tr.targetProperty.split("."),
          Sr = kr ? kr[1] : "",
          Rr = Cr ? pr.Quaternion.FromArray(br).normalize() : pr.ra.FromArray(br);
        switch (Sr) {
          case "x":
          case "y":
          case "z":
            Rr[Sr] = rr;
            break;
          case "w":
            Rr.w = rr;
            break;
          default:
            sr.Tools.Error(`glTFAnimation: Unsupported component name "${Sr}"!`)
        }
        return Rr
      }
      static _SetInterpolatedValue(rr, Lr, tr, sr, Kr, Cr, br, kr, Sr) {
        let Rr;
        br.push(tr), "weights" !== Kr ? (sr.dataType === bp.c.ANIMATIONTYPE_FLOAT && (Lr = this._ConvertFactorToVector3OrQuaternion(Lr, rr, sr, Kr, Sr)), "rotation" === Kr ? (Sr ? Cr = Lr : (Rr = Lr, pr.Quaternion.RotationYawPitchRollToRef(Rr.y, Rr.x, Rr.z, Cr)), kr.push(Cr.VKr())) : (Rr = Lr, kr.push(Rr.VKr()))) : kr.push([Lr])
      }
      static _CreateLinearOrStepAnimation(rr, Lr, tr, pr, sr, Kr) {
        for (const Cr of Lr.getKeys()) pr.push(Cr.frame / Lr.framePerSecond), yp._AddKeyframeValue(Cr, Lr, sr, tr, rr, Kr)
      }
      static _CreateCubicSplineAnimation(rr, Lr, tr, pr, sr, Kr) {
        Lr.getKeys().forEach((function(Cr) {
          pr.push(Cr.frame / Lr.framePerSecond), yp._AddSplineTangent(Sp.INTANGENT, sr, tr, "CUBICSPLINE", Cr, Kr), yp._AddKeyframeValue(Cr, Lr, sr, tr, rr, Kr), yp._AddSplineTangent(Sp.OUTTANGENT, sr, tr, "CUBICSPLINE", Cr, Kr)
        }))
      }
      static _GetBasePositionRotationOrScale(rr, Lr, tr) {
        let sr;
        if ("rotation" === Lr)
          if (tr) {
            sr = (rr.rotationQuaternion ?? pr.Quaternion.Identity()).VKr()
          } else {
            sr = (rr.rotation ?? pr.ra.Zero()).VKr()
          }
        else if ("translation" === Lr) {
          sr = (rr.position ?? pr.ra.Zero()).VKr()
        } else {
          sr = (rr.JN ?? pr.ra.One()).VKr()
        }
        return sr
      }
      static _AddKeyframeValue(rr, Lr, tr, Kr, Cr, br) {
        let kr;
        const Sr = Lr.dataType;
        if (Sr === bp.c.ANIMATIONTYPE_VECTOR3) {
          let Lr = rr.value.VKr();
          if ("rotation" === Kr) {
            const rr = pr.ra.FromArray(Lr);
            Lr = pr.Quaternion.RotationYawPitchRoll(rr.y, rr.x, rr.z).VKr()
          }
          tr.push(Lr)
        } else if (Sr === bp.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Kr) tr.push([rr.value]);
          else if (kr = this._ConvertFactorToVector3OrQuaternion(rr.value, Cr, Lr, Kr, br), kr) {
            if ("rotation" === Kr) {
              const rr = br ? kr : pr.Quaternion.RotationYawPitchRoll(kr.y, kr.x, kr.z).normalize();
              tr.push(rr.VKr())
            }
            tr.push(kr.VKr())
          }
        } else Sr === bp.c.ANIMATIONTYPE_QUATERNION ? tr.push(rr.value.normalize().VKr()) : sr.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(rr, Lr, tr) {
        let pr, sr, Kr = !1;
        if ("rotation" === Lr && !tr) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Cr = 0, br = rr.length; Cr < br; ++Cr)
          if (sr = rr[Cr], sr.inTangent || sr.outTangent)
            if (pr) {
              if ("CUBICSPLINE" !== pr) {
                pr = "LINEAR", Kr = !0;
                break
              }
            } else pr = "CUBICSPLINE";
        else if (pr) {
          if ("CUBICSPLINE" === pr || sr.interpolation && 1 === sr.interpolation && "STEP" !== pr) {
            pr = "LINEAR", Kr = !0;
            break
          }
        } else pr = sr.interpolation && 1 === sr.interpolation ? "STEP" : "LINEAR";
        return pr || (pr = "LINEAR"), {
          interpolationType: pr,
          shouldBakeAnimation: Kr
        }
      }
      static _AddSplineTangent(rr, Lr, tr, sr, Kr, Cr) {
        let br;
        const kr = rr === Sp.INTANGENT ? Kr.inTangent : Kr.outTangent;
        if ("CUBICSPLINE" === sr) {
          if ("rotation" === tr)
            if (kr)
              if (Cr) br = kr.VKr();
              else {
                const rr = kr;
                br = pr.Quaternion.RotationYawPitchRoll(rr.y, rr.x, rr.z).VKr()
              }
          else br = [0, 0, 0, 0];
          else br = "weights" === tr ? kr ? [kr] : [0] : kr ? kr.VKr() : [0, 0, 0];
          Lr.push(br)
        }
      }
      static _CalculateMinMaxKeyFrames(rr) {
        let Lr = 1 / 0,
          tr = -1 / 0;
        return rr.forEach((function(rr) {
          Lr = Math.min(Lr, rr.frame), tr = Math.max(tr, rr.frame)
        })), {
          min: Lr,
          max: tr
        }
      }
    }

    function qp(rr, Lr, tr, Kr, Cr, br) {
      const kr = {
          attributes: {},
          influence: rr.influence,
          name: rr.name
        },
        Sr = Lr.geometry;
      if (!Sr) return sr.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), kr;
      const Nr = br ? -1 : 1,
        yr = pr.ra.Zero();
      let qr, Br;
      if (rr.hasPositions) {
        const Kr = rr.getPositions(),
          br = Sr.getVerticesData(Rr.f.PositionKind);
        if (br) {
          const rr = new Float32Array(br.length),
            Lr = [1 / 0, 1 / 0, 1 / 0],
            sr = [-1 / 0, -1 / 0, -1 / 0];
          Br = br.length / 3, qr = 0;
          for (let tr = qr; tr < Br; ++tr) {
            const Cr = pr.ra.FromArray(br, 3 * tr);
            pr.ra.FromArray(Kr, 3 * tr).subtractToRef(Cr, yr), yr.x *= Nr, Lr[0] = Math.min(Lr[0], yr.x), sr[0] = Math.max(sr[0], yr.x), Lr[1] = Math.min(Lr[1], yr.y), sr[1] = Math.max(sr[1], yr.y), Lr[2] = Math.min(Lr[2], yr.z), sr[2] = Math.max(sr[2], yr.z), rr[3 * tr] = yr.x, rr[3 * tr + 1] = yr.y, rr[3 * tr + 2] = yr.z
          }
          const Sr = tr.createBufferView(rr, 12),
            Rr = tr.createAccessor(Sr, "VEC3", 5126, Kr.length / 3, 0, {
              min: Lr,
              max: sr
            });
          Cr.push(Rr), kr.attributes.POSITION = Cr.length - 1
        } else sr.Tools.Warn(`Morph target positions for mesh ${Lr.name} were not exported. Mesh does not have position vertex data`)
      }
      if (rr.hasNormals) {
        const Kr = rr.getNormals(),
          br = Sr.getVerticesData(Rr.f.NormalKind);
        if (br) {
          const rr = new Float32Array(br.length);
          Br = br.length / 3, qr = 0;
          for (let tr = qr; tr < Br; ++tr) {
            const Lr = pr.ra.FromArray(br, 3 * tr).normalize();
            pr.ra.FromArray(Kr, 3 * tr).normalize().subtractToRef(Lr, yr), rr[3 * tr] = yr.x * Nr, rr[3 * tr + 1] = yr.y, rr[3 * tr + 2] = yr.z
          }
          const Lr = tr.createBufferView(rr, 12),
            sr = tr.createAccessor(Lr, "VEC3", 5126, Kr.length / 3, 0);
          Cr.push(sr), kr.attributes.NORMAL = Cr.length - 1
        } else sr.Tools.Warn(`Morph target normals for mesh ${Lr.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (rr.hasTangents) {
        const Kr = rr.getTangents(),
          br = Sr.getVerticesData(Rr.f.TangentKind);
        if (br) {
          Br = br.length / 4;
          const rr = new Float32Array(3 * Br);
          qr = 0;
          for (let tr = qr; tr < Br; ++tr) {
            const Lr = pr.ra.FromArray(br, 4 * tr);
            Xt(Lr);
            const sr = pr.ra.FromArray(Kr, 3 * tr);
            Xt(sr), sr.subtractToRef(Lr, yr), rr[3 * tr] = yr.x * Nr, rr[3 * tr + 1] = yr.y, rr[3 * tr + 2] = yr.z
          }
          const Lr = tr.createBufferView(rr, 12),
            sr = tr.createAccessor(Lr, "VEC3", 5126, Br, 0);
          Cr.push(sr), kr.attributes.TANGENT = Cr.length - 1
        } else sr.Tools.Warn(`Morph target tangents for mesh ${Lr.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (rr.hasColors) {
        const Kr = rr.getColors(),
          br = Sr.getVerticesData(Rr.f.ColorKind),
          Nr = Sr.getVertexBuffer(Rr.f.ColorKind);
        if (br && Nr) {
          const rr = Nr.getSize();
          Br = br.length / rr;
          const Lr = new Float32Array(Br * rr);
          qr = 0;
          for (let tr = qr; tr < Br; ++tr)
            if (3 === rr) {
              const sr = pr.ra.FromArray(br, tr * rr);
              pr.ra.FromArray(Kr, tr * rr).subtractToRef(sr, yr), Lr[3 * tr] = yr.x, Lr[3 * tr + 1] = yr.y, Lr[3 * tr + 2] = yr.z
            } else if (4 === rr) {
            const sr = new pr.Vector4,
              Cr = pr.Vector4.FromArray(br, tr * rr);
            pr.Vector4.FromArray(Kr, tr * rr).subtractToRef(Cr, sr), Lr[4 * tr] = sr.x, Lr[4 * tr + 1] = sr.y, Lr[4 * tr + 2] = sr.z, Lr[4 * tr + 3] = sr.w
          } else sr.Tools.Warn(`Unsupported number of components for color attribute: ${rr}`);
          const Sr = tr.createBufferView(Lr, 4 * rr),
            Rr = tr.createAccessor(Sr, 3 === rr ? "VEC3" : "VEC4", 5126, Br, 0);
          Cr.push(Rr), kr.attributes.COLOR_0 = Cr.length - 1
        } else sr.Tools.Warn(`Morph target colors for mesh ${Lr.name} were not exported. Mesh does not have colors vertex data`)
      }
      return kr
    }
    var Bp = tr(54865);
    class ap {}
    ap.DEFAULT_COLOR = Mr.d.White(), ap.DEFAULT_WIDTH_ATTENUATED = 1, ap.DEFAULT_WIDTH = .1;
    var ep = tr(43691);
    class Zp {
      constructor(rr) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = rr
      }
      moveTo(rr, Lr) {
        this._currentPath = new ep.h(rr, Lr), this._tempPaths.push(this._currentPath)
      }
      lineTo(rr, Lr) {
        this._currentPath.addLineTo(rr, Lr)
      }
      quadraticCurveTo(rr, Lr, tr, pr) {
        this._currentPath.addQuadraticCurveTo(rr, Lr, tr, pr, this._resolution)
      }
      bezierCurveTo(rr, Lr, tr, pr, sr, Kr) {
        this._currentPath.addBezierCurveTo(rr, Lr, tr, pr, sr, Kr, this._resolution)
      }
      extractHoles() {
        for (const rr of this._tempPaths) rr.area() > 0 ? this._holes.push(rr) : this._paths.push(rr);
        if (!this._paths.length && this._holes.length) {
          const rr = this._holes;
          this._holes = this._paths, this._paths = rr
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

    function vp(rr, Lr, tr, pr, sr, Kr) {
      const Cr = Kr.glyphs[rr] || Kr.glyphs["?"];
      if (!Cr) return null;
      const br = new Zp(sr);
      if (Cr.o) {
        const rr = Cr.o.split(" ");
        for (let sr = 0, Kr = rr.length; sr < Kr;) {
          switch (rr[sr++]) {
            case "m": {
              const Kr = parseInt(rr[sr++]) * Lr + tr,
                Cr = parseInt(rr[sr++]) * Lr + pr;
              br.moveTo(Kr, Cr);
              break
            }
            case "l": {
              const Kr = parseInt(rr[sr++]) * Lr + tr,
                Cr = parseInt(rr[sr++]) * Lr + pr;
              br.lineTo(Kr, Cr);
              break
            }
            case "q": {
              const Kr = parseInt(rr[sr++]) * Lr + tr,
                Cr = parseInt(rr[sr++]) * Lr + pr,
                kr = parseInt(rr[sr++]) * Lr + tr,
                Sr = parseInt(rr[sr++]) * Lr + pr;
              br.quadraticCurveTo(kr, Sr, Kr, Cr);
              break
            }
            case "b": {
              const Kr = parseInt(rr[sr++]) * Lr + tr,
                Cr = parseInt(rr[sr++]) * Lr + pr,
                kr = parseInt(rr[sr++]) * Lr + tr,
                Sr = parseInt(rr[sr++]) * Lr + pr,
                Rr = parseInt(rr[sr++]) * Lr + tr,
                Nr = parseInt(rr[sr++]) * Lr + pr;
              br.bezierCurveTo(kr, Sr, Rr, Nr, Kr, Cr);
              break
            }
          }
        }
      }
      return br.extractHoles(), {
        offsetX: Cr.ha * Lr,
        shapePath: br
      }
    }

    function wp(rr, Lr, tr, pr) {
      const sr = Array.from(rr),
        Kr = Lr / pr.resolution,
        Cr = (pr.boundingBox.yMax - pr.boundingBox.yMin + pr.underlineThickness) * Kr,
        br = [];
      let kr = 0,
        Sr = 0;
      for (let Rr = 0; Rr < sr.length; Rr++) {
        const rr = sr[Rr];
        if ("\n" === rr) kr = 0, Sr -= Cr;
        else {
          const Lr = vp(rr, Kr, kr, Sr, tr, pr);
          Lr && (kr += Lr.offsetX, br.push(Lr.shapePath))
        }
      }
      return br
    }
    class xp {
      static ConvertPoints(rr, Lr) {
        if (rr.length && Array.isArray(rr) && "number" === typeof rr[0]) return [rr];
        if (rr.length && Array.isArray(rr[0]) && "number" === typeof rr[0][0]) return rr;
        if (rr.length && !Array.isArray(rr[0]) && rr[0] instanceof Pr.r) {
          const Lr = [];
          for (let tr = 0; tr < rr.length; tr++) {
            const pr = rr[tr];
            Lr.push(pr.x, pr.y, pr.z)
          }
          return [Lr]
        }
        if (rr.length > 0 && Array.isArray(rr[0]) && rr[0].length > 0 && rr[0][0] instanceof Pr.r) {
          const Lr = [],
            tr = rr;
          for (const rr of tr) Lr.push(rr.flatMap((rr => [rr.x, rr.y, rr.z])));
          return Lr
        }
        if (rr instanceof Float32Array) {
          if (Lr?.floatArrayStride) {
            const tr = [],
              pr = 3 * Lr.floatArrayStride;
            for (let Lr = 0; Lr < rr.length; Lr += pr) {
              const sr = new Array(pr);
              for (let tr = 0; tr < pr; tr++) sr[tr] = rr[Lr + tr];
              tr.push(sr)
            }
            return tr
          }
          return [Array.from(rr)]
        }
        if (rr.length && rr[0] instanceof Float32Array) {
          const Lr = [];
          for (const tr of rr) Lr.push(Array.from(tr));
          return Lr
        }
        return []
      }
      static OmitZeroLengthPredicate(rr, Lr, tr) {
        const pr = [];
        return Lr.subtract(rr).lengthSquared() > 0 && pr.push([rr, Lr]), tr.subtract(Lr).lengthSquared() > 0 && pr.push([Lr, tr]), rr.subtract(tr).lengthSquared() > 0 && pr.push([tr, rr]), 0 === pr.length ? null : pr
      }
      static OmitDuplicatesPredicate(rr, Lr, tr, pr) {
        const sr = [];
        return xp._SearchInPoints(rr, Lr, pr) || sr.push([rr, Lr]), xp._SearchInPoints(Lr, tr, pr) || sr.push([Lr, tr]), xp._SearchInPoints(tr, rr, pr) || sr.push([tr, rr]), 0 === sr.length ? null : sr
      }
      static _SearchInPoints(rr, Lr, tr) {
        for (const pr of tr)
          for (let tr = 0; tr < pr.length; tr++)
            if (pr[tr]?.equals(rr) && (pr[tr + 1]?.equals(Lr) || pr[tr - 1]?.equals(Lr))) return !0;
        return !1
      }
      static MeshesToLines(rr, Lr) {
        const tr = [];
        for (let pr = 0; pr < rr.length; pr++) {
          const sr = rr[pr],
            Kr = sr.getVerticesData(or.m.PositionKind),
            Cr = sr.zKr();
          if (Kr && Cr)
            for (let rr = 0, br = 0; rr < Cr.length; rr++) {
              const kr = 3 * Cr[br++],
                Sr = 3 * Cr[br++],
                Rr = 3 * Cr[br++],
                Nr = new Pr.r(Kr[kr], Kr[kr + 1], Kr[kr + 2]),
                yr = new Pr.r(Kr[Sr], Kr[Sr + 1], Kr[Sr + 2]),
                qr = new Pr.r(Kr[Rr], Kr[Rr + 1], Kr[Rr + 2]);
              if (Lr) {
                const br = Lr(Nr, yr, qr, tr, rr, kr, sr, pr, Kr, Cr);
                if (br)
                  for (const rr of br) tr.push(rr)
              } else tr.push([Nr, yr], [yr, qr], [qr, Nr])
            }
        }
        return tr
      }
      static ToVector3Array(rr) {
        if (Array.isArray(rr[0])) {
          const Lr = [],
            tr = rr;
          for (const rr of tr) {
            const tr = [];
            for (let Lr = 0; Lr < rr.length; Lr += 3) tr.push(new Pr.r(rr[Lr], rr[Lr + 1], rr[Lr + 2]));
            Lr.push(tr)
          }
          return Lr
        }
        const Lr = rr,
          tr = [];
        for (let pr = 0; pr < Lr.length; pr += 3) tr.push(new Pr.r(Lr[pr], Lr[pr + 1], Lr[pr + 2]));
        return tr
      }
      static ToNumberArray(rr) {
        return rr.flatMap((rr => [rr.x, rr.y, rr.z]))
      }
      static GetPointsCountInfo(rr) {
        const Lr = new Array(rr.length);
        let tr = 0;
        for (let pr = rr.length; pr--;) Lr[pr] = rr[pr].length / 3, tr += Lr[pr];
        return {
          total: tr,
          counts: Lr
        }
      }
      static GetLineLength(rr) {
        if (0 === rr.length) return 0;
        let Lr;
        Lr = "number" === typeof rr[0] ? xp.ToVector3Array(rr) : rr;
        const tr = Pr.k.ra[0];
        let pr = 0;
        for (let sr = 0; sr < Lr.length - 1; sr++) {
          const rr = Lr[sr];
          pr += Lr[sr + 1].subtractToRef(rr, tr).length()
        }
        return pr
      }
      static GetLineLengthArray(rr, Lr) {
        const tr = Lr ? new Float32Array(Lr, 0, rr.length / 3) : new Float32Array(rr.length / 3);
        let pr = 0;
        for (let sr = 0, Kr = rr.length / 3 - 1; sr < Kr; sr++) {
          let Lr = rr[3 * sr + 0],
            Kr = rr[3 * sr + 1],
            Cr = rr[3 * sr + 2];
          Lr -= rr[3 * sr + 3], Kr -= rr[3 * sr + 4], Cr -= rr[3 * sr + 5];
          pr += Math.sqrt(Lr * Lr + Kr * Kr + Cr * Cr), tr[sr + 1] = pr
        }
        return tr
      }
      static SegmentizeSegmentByCount(rr, Lr, tr) {
        const pr = [],
          sr = Lr.subtract(rr),
          Kr = Pr.k.ra[0];
        Kr.ILr(tr);
        const Cr = Pr.k.ra[1];
        sr.divideToRef(Kr, Cr);
        let br = rr.clone();
        pr.push(br);
        for (let kr = 0; kr < tr; kr++) br = br.clone(), pr.push(br.addInPlace(Cr));
        return pr
      }
      static SegmentizeLineBySegmentLength(rr, Lr) {
        const tr = rr[0] instanceof Pr.r ? xp.GetLineSegments(rr) : "number" === typeof rr[0] ? xp.GetLineSegments(xp.ToVector3Array(rr)) : rr,
          pr = [];
        for (const sr of tr)
          if (sr.length > Lr) {
            const rr = xp.SegmentizeSegmentByCount(sr.point1, sr.point2, Math.ceil(sr.length / Lr));
            for (const Lr of rr) pr.push(Lr)
          } else pr.push(sr.point1), pr.push(sr.point2);
        return pr
      }
      static SegmentizeLineBySegmentCount(rr, Lr) {
        const tr = "number" === typeof rr[0] ? xp.ToVector3Array(rr) : rr,
          pr = xp.GetLineLength(tr) / Lr;
        return xp.SegmentizeLineBySegmentLength(tr, pr)
      }
      static GetLineSegments(rr) {
        const Lr = [];
        for (let tr = 0; tr < rr.length - 1; tr++) {
          const pr = rr[tr],
            sr = rr[tr + 1],
            Kr = sr.subtract(pr).length();
          Lr.push({
            point1: pr,
            point2: sr,
            length: Kr
          })
        }
        return Lr
      }
      static GetMinMaxSegmentLength(rr) {
        const Lr = xp.GetLineSegments(rr).sort((rr => rr.length));
        return {
          min: Lr[0].length,
          max: Lr[Lr.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sr = Lr * tr;
        let Kr = 0,
          Cr = 0;
        const br = rr.length;
        for (let Sr = 0; Sr < br; Sr++) {
          if (sr <= Kr + rr[Sr].length) {
            Cr = Sr;
            break
          }
          Kr += rr[Sr].length
        }
        const kr = (sr - Kr) / rr[Cr].length;
        return rr[Cr].point2.subtractToRef(rr[Cr].point1, Pr.k.ra[0]), Pr.k.ra[0].scaleToRef(kr, Pr.k.ra[1]), pr || Pr.k.ra[1].addInPlace(rr[Cr].point1), Pr.k.ra[1].clone()
      }
      static GetCircleLinePoints(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Lr;
        const Kr = [];
        for (let Cr = 0; Cr <= Lr; Cr++) Kr.push(new Pr.r(Math.cos(Cr * sr) * rr, Math.sin(Cr * sr) * pr, tr));
        return Kr
      }
      static GetBezierLinePoints(rr, Lr, tr, pr) {
        return ep.f.CreateQuadraticBezier(rr, Lr, tr, pr).getPoints().flatMap((rr => [rr.x, rr.y, rr.z]))
      }
      static GetArrowCap(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [rr.clone(), rr.add(Lr.multiplyByFloats(tr, tr, tr))],
          widths: [pr, sr, Kr, Cr]
        }
      }
      static GetPointsFromText(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Cr = [],
          br = wp(rr, Lr, tr, pr);
        for (const kr of br) {
          for (const rr of kr.paths) {
            const Lr = [],
              tr = rr.getPoints();
            for (const rr of tr) Lr.push(rr.x, rr.y, sr);
            Cr.push(Lr)
          }
          if (Kr)
            for (const rr of kr.holes) {
              const Lr = [],
                tr = rr.getPoints();
              for (const rr of tr) Lr.push(rr.x, rr.y, sr);
              Cr.push(Lr)
            }
        }
        return Cr
      }
      static Color3toRGBAUint8(rr) {
        const Lr = new Uint8Array(4 * rr.length);
        for (let tr = 0, pr = 0; tr < rr.length; tr++) Lr[pr++] = 255 * rr[tr].r, Lr[pr++] = 255 * rr[tr].g, Lr[pr++] = 255 * rr[tr].b, Lr[pr++] = 255;
        return Lr
      }
      static CreateColorsTexture(rr, Lr, tr, pr) {
        const sr = pr.zB().getCaps().maxTextureSize ?? 1,
          Kr = Lr.length > sr ? sr : Lr.length,
          Cr = Math.ceil(Lr.length / sr);
        Cr > 1 && (Lr = [...Lr, ...Array(Kr * Cr - Lr.length).fill(Lr[0])]);
        const br = xp.Color3toRGBAUint8(Lr),
          kr = new gr.c(br, Kr, Cr, Rt.d.TEXTUREFORMAT_RGBA, pr, !1, !0, tr);
        return kr.name = rr, kr
      }
      static PrepareEmptyColorsTexture(rr) {
        if (!ap.EmptyColorsTexture) {
          const Lr = new Uint8Array(4);
          ap.EmptyColorsTexture = new gr.c(Lr, 1, 1, Rt.d.TEXTUREFORMAT_RGBA, rr, !1, !1, gr.c.NEAREST_NEAREST), ap.EmptyColorsTexture.name = "grlEmptyColorsTexture", ap.EmptyColorsTexture.pM.addOnce((() => {
            ap.EmptyColorsTexture = null
          }))
        }
        return ap.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        ap.EmptyColorsTexture?.dispose(), ap.EmptyColorsTexture = null
      }
      static BooleanToNumber(rr) {
        return rr ? 1 : 0
      }
    }
    class jp extends Or.b {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class gp extends Ar.c {
      isCompatible(rr) {
        return !0
      }
      constructor(rr, Lr, tr) {
        tr = tr || {
          color: ap.DEFAULT_COLOR
        };
        const pr = new jp;
        pr.GREASED_LINE_HAS_COLOR = !!tr.color && !tr.useColors, pr.GREASED_LINE_SIZE_ATTENUATION = tr.sizeAttenuation ?? !1, pr.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === tr.colorDistributionType, pr.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Lr ?? rr.rM()).useRightHandedSystem, pr.GREASED_LINE_CAMERA_FACING = tr.cameraFacing ?? !0, super(rr, gp.GREASED_LINE_MATERIAL_NAME, 200, pr, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = tr?.forceGLSL || gp.ForceGLSL, this._scene = Lr ?? rr.rM(), this._engine = this._scene.zB(), this._cameraFacing = tr.cameraFacing ?? !0, this.visibility = tr.visibility ?? 1, this.useDash = tr.useDash ?? !1, this.dashRatio = tr.dashRatio ?? .5, this.dashOffset = tr.dashOffset ?? 0, this.width = tr.width ? tr.width : tr.sizeAttenuation ? ap.DEFAULT_WIDTH_ATTENUATED : ap.DEFAULT_WIDTH, this._sizeAttenuation = tr.sizeAttenuation ?? !1, this.colorMode = tr.colorMode ?? 0, this._color = tr.color ?? null, this.useColors = tr.useColors ?? !1, this._colorsDistributionType = tr.colorDistributionType ?? 0, this.colorsSampling = tr.colorsSampling ?? gr.c.NEAREST_NEAREST, this._colors = tr.colors ?? null, this.dashCount = tr.dashCount ?? 1, this.resolution = tr.resolution ?? new Pr.n(this._engine.getRenderWidth(), this._engine.getRenderHeight()), tr.colorsTexture ? this.colorsTexture = tr.colorsTexture : this._colors ? this.colorsTexture = xp.CreateColorsTexture(`${rr.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? ap.DEFAULT_COLOR, xp.PrepareEmptyColorsTexture(this._scene)), this._engine.pM.add((() => {
          xp.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(rr) {
        rr.push("grl_offsets"), rr.push("grl_widths"), rr.push("grl_colorPointers"), rr.push("grl_counters"), this._cameraFacing ? (rr.push("grl_previousAndSide"), rr.push("grl_nextAndCounters")) : rr.push("grl_slopes")
      }
      getSamplers(rr) {
        rr.push("grl_colors")
      }
      getActiveTextures(rr) {
        this.colorsTexture && rr.push(this.colorsTexture)
      }
      getUniforms() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Lr = [{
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
        return this._cameraFacing && Lr.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === rr && Lr.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Lr,
          vertex: this._cameraFacing && this._isGLSL(rr) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(rr) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(rr) {
        if (this._cameraFacing) {
          rr.Ctr("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || rr.Ctr("viewProjection", this._scene.getTransformMatrix());
          const Lr = Pr.k.Vector4[0];
          Lr.x = this._aspect, Lr.y = this._resolution.x, Lr.z = this._resolution.y, Lr.w = this.width, rr.updateVector4("grl_aspect_resolution_lineWidth", Lr)
        }
        const Lr = Pr.k.Vector4[0];
        Lr.x = xp.BooleanToNumber(this.useDash), Lr.y = this._dashArray, Lr.z = this.dashOffset, Lr.w = this.dashRatio, rr.updateVector4("grl_dashOptions", Lr);
        const tr = Pr.k.Vector4[1];
        tr.x = this.colorMode, tr.y = this.visibility, tr.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, tr.w = xp.BooleanToNumber(this.useColors), rr.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", tr), this._color && rr.updateColor3("grl_singleColor", this._color);
        const pr = this.colorsTexture ?? ap.EmptyColorsTexture;
        rr.setTexture("grl_colors", pr), rr.updateFloat2("grl_textureSize", pr?.getSize().width ?? 1, pr?.getSize().height ?? 1)
      }
      prepareDefines(rr, Lr, tr) {
        rr.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, rr.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, rr.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, rr.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Lr.useRightHandedSystem, rr.GREASED_LINE_CAMERA_FACING = this._cameraFacing, rr.GREASED_LINE_USE_OFFSETS = !!tr.offsets
      }
      getClassName() {
        return gp.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Lr) ? function(rr, Lr) {
          if ("vertex" === rr) {
            const rr = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Lr && (rr["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), rr
          }
          return "fragment" === rr ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(rr, this._cameraFacing) : function(rr, Lr) {
          if ("vertex" === rr) {
            const rr = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Lr && (rr["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), rr
          }
          return "fragment" === rr ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(rr, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(rr) {
        this.setColors(rr)
      }
      setColors(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = this._colors?.length ?? 0;
        if (this._colors = rr, null !== rr && 0 !== rr.length) {
          if (!Lr || tr)
            if (this.colorsTexture && pr === rr.length && !tr) {
              const Lr = xp.Color3toRGBAUint8(rr);
              this.colorsTexture.update(Lr)
            } else this.colorsTexture?.dispose(), this.colorsTexture = xp.CreateColorsTexture(`${this._material.name}-colors-texture`, rr, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(rr) {
        this._dashCount = rr, this._dashArray = 1 / rr
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(rr) {
        this._sizeAttenuation = rr, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(rr) {
        this.setColor(rr)
      }
      setColor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== rr || null !== this._color && null === rr ? (this._color = rr, Lr || this.markAllDefinesAsDirty()) : this._color = rr
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(rr) {
        this._colorsDistributionType = rr, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(rr) {
        this._aspect = rr.x / rr.y, this._resolution = rr
      }
      serialize() {
        const rr = super.serialize(),
          Lr = {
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
        return this._colors && (Lr.colors = this._colors), this._color && (Lr.color = this._color), rr.greasedLineMaterialOptions = Lr, rr
      }
      parse(rr, Lr, tr) {
        super.parse(rr, Lr, tr);
        const pr = rr.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), pr.color && this.setColor(pr.color, !0), pr.colorDistributionType && (this.colorsDistributionType = pr.colorDistributionType), pr.colors && (this.colors = pr.colors), pr.colorsSampling && (this.colorsSampling = pr.colorsSampling), pr.colorMode && (this.colorMode = pr.colorMode), pr.useColors && (this.useColors = pr.useColors), pr.visibility && (this.visibility = pr.visibility), pr.useDash && (this.useDash = pr.useDash), pr.dashCount && (this.dashCount = pr.dashCount), pr.dashRatio && (this.dashRatio = pr.dashRatio), pr.dashOffset && (this.dashOffset = pr.dashOffset), pr.width && (this.width = pr.width), pr.sizeAttenuation && (this.sizeAttenuation = pr.sizeAttenuation), pr.resolution && (this.resolution = pr.resolution), this.colors ? this.colorsTexture = xp.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Lr) : xp.PrepareEmptyColorsTexture(Lr), this.markAllDefinesAsDirty()
      }
      copyTo(rr) {
        const Lr = rr;
        Lr.colorsTexture?.dispose(), this._colors && (Lr.colorsTexture = xp.CreateColorsTexture(`${Lr._material.name}-colors-texture`, this._colors, Lr.colorsSampling, this._scene)), Lr.setColor(this.color, !0), Lr.colorsDistributionType = this.colorsDistributionType, Lr.colorsSampling = this.colorsSampling, Lr.colorMode = this.colorMode, Lr.useColors = this.useColors, Lr.visibility = this.visibility, Lr.useDash = this.useDash, Lr.dashCount = this.dashCount, Lr.dashRatio = this.dashRatio, Lr.dashOffset = this.dashOffset, Lr.width = this.width, Lr.sizeAttenuation = this.sizeAttenuation, Lr.resolution = this.resolution, Lr.markAllDefinesAsDirty()
      }
      _isGLSL(rr) {
        return 0 === rr || this._forceGLSL
      }
    }
    gp.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", gp.ForceGLSL = !1;
    var cp = tr(43186),
      lp = tr(43195),
      fp = tr(41024),
      Hp = tr(43248),
      Ep = tr(42613);
    class Yp extends Hp.s {
      constructor(rr, Lr, pr) {
        const sr = Lr.zB(),
          Kr = sr.isWebGPU && !(pr.forceGLSL || Yp.ForceGLSL),
          Cr = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Lr.useRightHandedSystem && Cr.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const br = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        pr.cameraFacing ? (Cr.push("GREASED_LINE_CAMERA_FACING"), br.push("grl_previousAndSide", "grl_nextAndCounters")) : (br.push("grl_slopes"), br.push("grl_counters"));
        const kr = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Kr || kr.push("world", "viewProjection", "view", "projection"), super(rr, Lr, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Kr ? ["Scene", "Mesh"] : void 0,
            attributes: br,
            uniforms: kr,
            samplers: Kr ? [] : ["grlColors"],
            defines: Cr,
            extraInitializationsAsync: async () => {
              Kr ? await Promise.all([tr.e(668).then((() => tr(66094))), tr.e(724).then((() => tr(66097)))]) : await Promise.all([tr.e(661).then((() => tr(66106))), tr.e(725).then((() => tr(66111)))])
            },
            shaderLanguage: Kr ? 1 : 0
          }), this._color = Mr.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, pr = pr || {
            color: ap.DEFAULT_COLOR
          }, this.visibility = pr.visibility ?? 1, this.useDash = pr.useDash ?? !1, this.dashRatio = pr.dashRatio ?? .5, this.dashOffset = pr.dashOffset ?? 0, this.dashCount = pr.dashCount ?? 1, this.width = pr.width ? pr.width : pr.sizeAttenuation && pr.cameraFacing ? ap.DEFAULT_WIDTH_ATTENUATED : ap.DEFAULT_WIDTH, this.sizeAttenuation = pr.sizeAttenuation ?? !1, this.color = pr.color ?? Mr.d.White(), this.useColors = pr.useColors ?? !1, this.colorsDistributionType = pr.colorDistributionType ?? 0, this.colorsSampling = pr.colorsSampling ?? gr.c.NEAREST_NEAREST, this.colorMode = pr.colorMode ?? 0, this._colors = pr.colors ?? null, this._cameraFacing = pr.cameraFacing ?? !0, this.resolution = pr.resolution ?? new Pr.n(sr.getRenderWidth(), sr.getRenderHeight()), pr.colorsTexture ? this.colorsTexture = pr.colorsTexture : this._colors ? this.colorsTexture = xp.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Lr) : (this._color = this._color ?? ap.DEFAULT_COLOR, this.colorsTexture = xp.PrepareEmptyColorsTexture(Lr)), Kr) {
          const rr = new Ep.d;
          rr.setParameters(), rr.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", rr)
        }
        sr.pM.add((() => {
          xp.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== ap.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new Pr.n(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(rr) {
        this.setColors(rr)
      }
      setColors(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = this._colors?.length ?? 0;
        if (this._colors = rr, null !== rr && 0 !== rr.length) {
          if (!Lr || tr)
            if (this._colorsTexture && pr === rr.length && !tr) {
              const Lr = xp.Color3toRGBAUint8(rr);
              this._colorsTexture.update(Lr)
            } else this._colorsTexture && this._colorsTexture !== ap.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = xp.CreateColorsTexture(`${this.name}-colors-texture`, rr, this.colorsSampling, this.rM())
        } else {
          this._colorsTexture && this._colorsTexture !== ap.EmptyColorsTexture && this._colorsTexture.dispose();
          const rr = this.rM();
          rr && (this.colorsTexture = xp.PrepareEmptyColorsTexture(rr))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(rr) {
        this._colorsTexture = rr, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(rr) {
        this._width = rr, this.setFloat("grlWidth", rr)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(rr) {
        this._useColors = rr, this.setFloat("grlUseColors", xp.BooleanToNumber(rr))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(rr) {
        this._colorsSampling = rr
      }
      get visibility() {
        return this._visibility
      }
      set visibility(rr) {
        this._visibility = rr, this.setFloat("grlVisibility", rr)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(rr) {
        this._useDash = rr, this.setFloat("grlUseDash", xp.BooleanToNumber(rr))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(rr) {
        this._dashOffset = rr, this.setFloat("grlDashOffset", rr)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(rr) {
        this._dashRatio = rr, this.setFloat("grlDashRatio", rr)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(rr) {
        this._dashCount = rr, this._dashArray = 1 / rr, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(rr) {
        this._sizeAttenuation = rr, this.setFloat("grlSizeAttenuation", xp.BooleanToNumber(rr))
      }
      get color() {
        return this._color
      }
      set color(rr) {
        this.setColor(rr)
      }
      setColor(rr) {
        rr = rr ?? ap.DEFAULT_COLOR, this._color = rr, this.setColor3("grlColor", rr)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(rr) {
        this._colorsDistributionType = rr, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(rr) {
        this._colorMode = rr, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(rr) {
        this._resolution = rr, this.setVector2("grlResolution", rr), this.setFloat("grlAspect", rr.x / rr.y)
      }
      serialize() {
        const rr = super.serialize(),
          Lr = {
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
        return this._colors && (Lr.colors = this._colors), rr.greasedLineMaterialOptions = Lr, rr
      }
      parse(rr, Lr, tr) {
        const pr = rr.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), pr.color && (this.color = pr.color), pr.colorDistributionType && (this.colorsDistributionType = pr.colorDistributionType), pr.colorsSampling && (this.colorsSampling = pr.colorsSampling), pr.colorMode && (this.colorMode = pr.colorMode), pr.useColors && (this.useColors = pr.useColors), pr.visibility && (this.visibility = pr.visibility), pr.useDash && (this.useDash = pr.useDash), pr.dashCount && (this.dashCount = pr.dashCount), pr.dashRatio && (this.dashRatio = pr.dashRatio), pr.dashOffset && (this.dashOffset = pr.dashOffset), pr.width && (this.width = pr.width), pr.sizeAttenuation && (this.sizeAttenuation = pr.sizeAttenuation), pr.resolution && (this.resolution = pr.resolution), pr.colors ? this.colorsTexture = xp.CreateColorsTexture(`${this.name}-colors-texture`, pr.colors, this.colorsSampling, this.rM()) : this.colorsTexture = xp.PrepareEmptyColorsTexture(Lr), this._cameraFacing = pr.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var Fp, ip, np;
    Yp.ForceGLSL = !1,
      function(rr) {
        rr[rr.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", rr[rr.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(Fp || (Fp = {})),
      function(rr) {
        rr[rr.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", rr[rr.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", rr[rr.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(ip || (ip = {})),
      function(rr) {
        rr[rr.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", rr[rr.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", rr[rr.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", rr[rr.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", rr[rr.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(np || (np = {}));
    class Dp extends cp.c {
      constructor(rr, Lr, tr) {
        super(rr, Lr, null, null, !1, !1), this.name = rr, this._options = tr, this._lazy = !1, this._updatable = !1, this._engine = Lr.zB(), this._lazy = tr.lazy ?? !1, this._updatable = tr.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = tr.colorPointers ?? [], this._widths = tr.widths ?? new Array(tr.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(rr) {
        let Lr = 0;
        for (const pr of this._points) Lr += pr.length;
        const tr = Lr / 3 * 2 - this._widths.length;
        for (let pr = 0; pr < tr; pr++) this._widths.push(rr)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.sa && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(rr, Lr) {
        for (const tr of rr) this._points.push(tr);
        this._lazy || this.setPoints(this._points, Lr)
      }
      dispose(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(rr, Lr)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(rr) {
        this._uvs = rr instanceof Float32Array ? rr : new Float32Array(rr), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(rr) {
        this.material instanceof Yp && this.material.setDefine("GREASED_LINE_USE_OFFSETS", rr?.length > 0), this._offsets = rr, this._offsetsBuffer ? this._offsetsBuffer.update(rr) : this._createOffsetsBuffer(rr)
      }
      get widths() {
        return this._widths
      }
      set widths(rr) {
        this._widths = rr, this._lazy || this._widthsBuffer && this._widthsBuffer.update(rr)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(rr) {
        this._colorPointers = rr, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(rr)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof Yp) return this.material;
        const rr = this.material?.pluginManager?.getPlugin(gp.GREASED_LINE_MATERIAL_NAME);
        return rr || void 0
      }
      get points() {
        const rr = [];
        return fp.e.DeepCopy(this._points, rr), rr
      }
      setPoints(rr, Lr) {
        this._points = xp.ConvertPoints(rr, Lr?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Lr?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Lr)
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
      serialize(rr) {
        super.serialize(rr), rr.type = this.getClassName(), rr.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = new lp.b;
        return Lr.positions = this._vertexPositions, Lr.indices = this._indices, Lr.uvs = this._uvs, rr && (Lr.normals = [], lp.b.ComputeNormals(this._vertexPositions, this._indices, Lr.normals)), Lr.applyToMesh(this, this._options.updatable), Lr
      }
      _createOffsetsBuffer(rr) {
        const Lr = this._scene.zB(),
          tr = new or.e(Lr, rr, this._updatable, 3);
        this.setVerticesBuffer(tr.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = tr
      }
    }
    class Tp {
      constructor(rr, Lr) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = rr, this.wasAddedByNoopNode = Lr
      }
      getIndicesAccessor(rr, Lr, tr, pr, sr) {
        return this._indicesAccessorMap.get(rr)?.get(Lr)?.get(tr)?.get(pr)?.get(sr)
      }
      setIndicesAccessor(rr, Lr, tr, pr, sr, Kr) {
        let Cr = this._indicesAccessorMap.get(rr);
        Cr || (Cr = new Map, this._indicesAccessorMap.set(rr, Cr));
        let br = Cr.get(Lr);
        br || (br = new Map, Cr.set(Lr, br));
        let kr = br.get(tr);
        kr || (kr = new Map, br.set(tr, kr));
        let Sr = kr.get(pr);
        Sr || (Sr = new Map, kr.set(pr, Sr)), Sr.set(sr, Kr)
      }
      pushExportedNode(rr) {
        this._exportedNodes.has(rr) || this._exportedNodes.add(rr)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(rr) {
        return this._vertexBufferViewMap.get(rr)
      }
      setVertexBufferView(rr, Lr) {
        this._vertexBufferViewMap.set(rr, Lr)
      }
      setRemappedBufferView(rr, Lr, tr) {
        this._remappedBufferView.set(rr, new Map), this._remappedBufferView.get(rr).set(Lr, tr)
      }
      getRemappedBufferView(rr, Lr) {
        return this._remappedBufferView.get(rr)?.get(Lr)
      }
      getVertexAccessor(rr, Lr, tr) {
        return this._vertexAccessorMap.get(rr)?.get(Lr)?.get(tr)
      }
      setVertexAccessor(rr, Lr, tr, pr) {
        let sr = this._vertexAccessorMap.get(rr);
        sr || (sr = new Map, this._vertexAccessorMap.set(rr, sr));
        let Kr = sr.get(Lr);
        Kr || (Kr = new Map, sr.set(Lr, Kr)), Kr.set(tr, pr)
      }
      hasVertexColorAlpha(rr) {
        return this._vertexMapColorAlpha.get(rr) || !1
      }
      setHasVertexColorAlpha(rr, Lr) {
        return this._vertexMapColorAlpha.set(rr, Lr)
      }
      getMesh(rr) {
        return this._meshMap.get(rr)
      }
      setMesh(rr, Lr) {
        this._meshMap.set(rr, Lr)
      }
      bindMorphDataToMesh(rr, Lr) {
        const tr = this._meshMorphTargetMap.get(rr) || [];
        this._meshMorphTargetMap.set(rr, tr), -1 === tr.indexOf(Lr) && tr.push(Lr)
      }
      getMorphTargetsFromMesh(rr) {
        return this._meshMorphTargetMap.get(rr)
      }
    }
    class Jp {
      _ApplyExtension(rr, Lr, tr, pr) {
        if (tr >= Lr.length) return Promise.resolve(rr);
        const sr = pr(Lr[tr], rr);
        return sr ? sr.then((async rr => rr ? await this._ApplyExtension(rr, Lr, tr + 1, pr) : null)) : this._ApplyExtension(rr, Lr, tr + 1, pr)
      }
      _ApplyExtensions(rr, Lr) {
        const tr = [];
        for (const pr of Jp._ExtensionNames) tr.push(this._extensions[pr]);
        return this._ApplyExtension(rr, tr, 0, Lr)
      }
      _extensionsPostExportNodeAsync(rr, Lr, tr, pr, sr) {
        return this._ApplyExtensions(Lr, ((Lr, Kr) => Lr.postExportNodeAsync && Lr.postExportNodeAsync(rr, Kr, tr, pr, sr, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(rr, Lr, tr) {
        return this._ApplyExtensions(Lr, ((Lr, pr) => Lr.postExportMaterialAsync && Lr.postExportMaterialAsync(rr, pr, tr)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        return await Promise.all(Jp._ExtensionNames.map((async sr => {
          const Kr = this._extensions[sr];
          if (Kr.postExportMaterialAdditionalTexturesAsync) {
            const sr = await Kr.postExportMaterialAdditionalTexturesAsync(rr, Lr, tr);
            pr.push(...sr)
          }
        }))), pr
      }
      _extensionsPostExportTextures(rr, Lr, tr) {
        for (const pr of Jp._ExtensionNames) {
          const sr = this._extensions[pr];
          sr.postExportTexture && sr.postExportTexture(rr, Lr, tr)
        }
      }
      _extensionsPostExportMeshPrimitive(rr) {
        for (const Lr of Jp._ExtensionNames) {
          const tr = this._extensions[Lr];
          tr.postExportMeshPrimitive && tr.postExportMeshPrimitive(rr, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const rr of Jp._ExtensionNames) {
          const Lr = this._extensions[rr];
          Lr.preGenerateBinaryAsync && await Lr.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(rr) {
        for (const Lr of Jp._ExtensionNames) {
          const tr = this._extensions[Lr];
          tr.enabled && rr(tr)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((rr => {
          var Lr, tr, pr;
          rr.wasUsed && ((Lr = this._glTF).extensionsUsed || (Lr.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(rr.name) && this._glTF.extensionsUsed.push(rr.name), rr.required && ((tr = this._glTF).extensionsRequired || (tr.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(rr.name) && this._glTF.extensionsRequired.push(rr.name)), (pr = this._glTF).extensions || (pr.extensions = {}), rr.onExporting && rr.onExporting())
        }))
      }
      _loadExtensions() {
        for (const rr of Jp._ExtensionNames) {
          const Lr = Jp._ExtensionFactories[rr](this);
          this._extensions[rr] = Lr
        }
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ar.c.LastCreatedScene,
          Lr = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${Br.e.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Ft(this), this._extensions = {}, this._bufferManager = new pp, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !rr) throw new Error("No scene available to export");
        this._babylonScene = rr, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: rr => rr?.RP?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Lr
        }, this._loadExtensions()
      }
      dispose() {
        for (const rr in this._extensions) {
          this._extensions[rr].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        Jp.UnregisterExtension(rr) && sr.Tools.Warn(`Extension with the name ${rr} already exists`), Jp._ExtensionFactories[rr] = Lr;
        const pr = tr ?? 0;
        Jp._ExtensionOrders[rr] = pr;
        let Kr = Jp._ExtensionNames.length;
        for (let sr = 0; sr < Jp._ExtensionNames.length; sr++) {
          const rr = Jp._ExtensionNames[sr];
          if (pr < Jp._ExtensionOrders[rr]) {
            Kr = sr;
            break
          }
        }
        Jp._ExtensionNames.splice(Kr, 0, rr)
      }
      static UnregisterExtension(rr) {
        if (!Jp._ExtensionFactories[rr]) return !1;
        delete Jp._ExtensionFactories[rr], delete Jp._ExtensionOrders[rr];
        const Lr = Jp._ExtensionNames.indexOf(rr);
        return -1 !== Lr && Jp._ExtensionNames.splice(Lr, 1), !0
      }
      _generateJSON(rr, Lr, tr) {
        const pr = {
          byteLength: rr
        };
        return pr.byteLength && (this._glTF.buffers = [pr]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.Se = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (pr.uri = Lr + ".bin"), tr ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(rr) {
        const Lr = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const tr = this._generateJSON(Lr.byteLength, rr, !0),
          pr = new Blob([Lr], {
            type: "application/octet-stream"
          }),
          sr = rr + ".gltf",
          Kr = rr + ".bin",
          Cr = new Sr;
        if (Cr.files[sr] = tr, Cr.files[Kr] = pr, this._imageData)
          for (const br in this._imageData) Cr.files[br] = this._imageData[br];
        return Cr
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(rr) {
        const Lr = rr % 4;
        return 0 === Lr ? Lr : 4 - Lr
      }
      async generateGLBAsync(rr) {
        this._shouldUseGlb = !0;
        const Lr = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const tr = this._generateJSON(Lr.byteLength),
          pr = rr + ".glb";
        let sr, Kr = tr.length;
        if ("undefined" !== typeof TextEncoder) {
          sr = (new TextEncoder).encode(tr), Kr = sr.length
        }
        const Cr = this._getPadding(Kr),
          br = this._getPadding(Lr.byteLength),
          kr = 28 + Kr + Cr + Lr.byteLength + br,
          Rr = new Lp(kr);
        if (Rr.writeUInt32(1179937895), Rr.writeUInt32(2), Rr.writeUInt32(kr), Rr.writeUInt32(Kr + Cr), Rr.writeUInt32(1313821514), sr) Rr.writeTypedArray(sr);
        else {
          const rr = "_".charCodeAt(0);
          for (let Lr = 0; Lr < Kr; ++Lr) {
            const pr = tr.charCodeAt(Lr);
            pr != tr.codePointAt(Lr) ? Rr.writeUInt8(rr) : Rr.writeUInt8(pr)
          }
        }
        for (let Sr = 0; Sr < Cr; ++Sr) Rr.writeUInt8(32);
        Rr.writeUInt32(Lr.byteLength + br), Rr.writeUInt32(5130562), Rr.writeTypedArray(Lr);
        for (let Sr = 0; Sr < br; ++Sr) Rr.writeUInt8(0);
        const Nr = new Sr;
        return Nr.files[pr] = new Blob([Rr.getOutputData()], {
          type: "application/octet-stream"
        }), Nr
      }
      _setNodeTransformation(rr, Lr, tr) {
        if (Lr.getPivotPoint().equalsWithEpsilon(Wt, Dt.b) || sr.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Lr.position.equalsWithEpsilon(Wt, Dt.b)) {
          const sr = pr.TmpVectors.ra[0].gJ(Lr.position);
          tr && Mt(sr), rr.translation = sr.VKr()
        }
        Lr.JN.equalsWithEpsilon(ot, Dt.b) || (rr.scale = Lr.JN.VKr());
        const Kr = Lr.rotationQuaternion?.clone() || pr.Quaternion.FromEulerAngles(Lr.rotation.x, Lr.rotation.y, Lr.rotation.z);
        Kr.equalsWithEpsilon(Pt, Dt.b) || (tr && ht(Kr), rr.rotation = Kr.normalize().VKr())
      }
      _setCameraTransformation(rr, Lr, tr) {
        const sr = pr.TmpVectors.ra[0],
          Kr = pr.TmpVectors.Quaternion[0],
          Cr = Lr.getWorldMatrix();
        if (Lr.parent) {
          const rr = Lr.parent.getWorldMatrix().invertToRef(pr.TmpVectors.Matrix[0]);
          Cr.multiplyToRef(rr, pr.TmpVectors.Matrix[1]).decompose(void 0, Kr, sr)
        } else Cr.decompose(void 0, Kr, sr);
        sr.equalsWithEpsilon(Wt, Dt.b) || (tr && Mt(sr), rr.translation = sr.VKr()), tr && ht(Kr), this._babylonScene.useRightHandedSystem || mt(Kr), Kr.equalsWithEpsilon(Pt, Dt.b) || (rr.rotation = Kr.VKr())
      }
      _listAvailableCameras() {
        for (const rr of this._babylonScene.cameras) {
          const Lr = {
            type: rr.mode === sp.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (rr.name && (Lr.name = rr.name), "perspective" === Lr.type) Lr.perspective = {
            aspectRatio: rr.zB().getAspectRatio(rr),
            yfov: rr.fovMode === sp.d.FOVMODE_VERTICAL_FIXED ? rr.fov : rr.fov * rr.zB().getAspectRatio(rr),
            znear: rr.minZ,
            zfar: rr.maxZ
          };
          else if ("orthographic" === Lr.type) {
            const tr = rr.orthoLeft && rr.orthoRight ? .5 * (rr.orthoRight - rr.orthoLeft) : .5 * rr.zB().getRenderWidth(),
              pr = rr.orthoBottom && rr.orthoTop ? .5 * (rr.orthoTop - rr.orthoBottom) : .5 * rr.zB().getRenderHeight();
            Lr.orthographic = {
              xmag: tr,
              ymag: pr,
              znear: rr.minZ,
              zfar: rr.maxZ
            }
          }
          this._camerasMap.set(rr, Lr)
        }
      }
      _exportAndAssignCameras() {
        const rr = Array.from(this._camerasMap.values());
        for (const Lr of rr) {
          const rr = this._nodesCameraMap.get(Lr);
          if (void 0 !== rr) {
            this._cameras.push(Lr);
            for (const Lr of rr) Lr.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const rr of this._babylonScene.skeletons) {
          if (rr.bones.length <= 0) continue;
          const Lr = {
            joints: []
          };
          this._skinMap.set(rr, Lr)
        }
      }
      _exportAndAssignSkeletons(rr) {
        for (const tr of this._babylonScene.skeletons) {
          if (tr.bones.length <= 0) continue;
          const Kr = this._skinMap.get(tr);
          if (void 0 == Kr) continue;
          const Cr = {};
          let br = -1;
          for (let rr = 0; rr < tr.bones.length; ++rr) {
            const Lr = tr.bones[rr],
              pr = Lr.getIndex() ?? rr; - 1 !== pr && (Cr[pr] = Lr, pr > br && (br = pr))
          }
          const kr = [];
          for (let tr = 0; tr <= br; ++tr) {
            const br = Cr[tr],
              Sr = br.getTransformNode(),
              Rr = Sr ? this._nodeMap.get(Sr) : void 0;
            if (void 0 === Rr) {
              sr.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Kr.joints.push(Rr);
            const Nr = br.getAbsoluteInverseBindMatrix().clone();
            rr.has(Sr) && (Lr = Nr, Tt.invertToRef(pr.TmpVectors.Matrix[0]).multiplyToRef(Lr, Lr).multiplyToRef(Tt, Lr)), kr.push(Nr)
          }
          const Sr = this._nodesSkinMap.get(Kr);
          if (Kr.joints.length > 0 && void 0 !== Sr) {
            const rr = new Float32Array(16 * kr.length);
            kr.forEach(((Lr, tr) => {
              rr.set(Lr.m, 16 * tr)
            }));
            const Lr = this._bufferManager.createBufferView(rr);
            this._accessors.push(this._bufferManager.createAccessor(Lr, "MAT4", 5126, kr.length)), Kr.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Kr);
            const tr = this._skins.length - 1;
            for (const pr of Sr) pr.skin = tr
          }
        }
        var Lr
      }
      async _exportSceneAsync() {
        const rr = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Lr = this._options.metadataSelector(this._babylonScene.metadata);
          Lr && (rr.extras = Lr)
        }
        const Lr = new Array,
          tr = new Array,
          pr = new Array,
          sr = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Kr;
        if (sr && !this._options.includeCoordinateSystemConversionNodes)
          for (const Sr of this._babylonScene.animationGroups)
            for (const rr of Sr.targetedAnimations) {
              const Lr = rr.target;
              Lr instanceof Nr.e && !Lr.parent && (Kr ?? (Kr = new Set)).add(Lr)
            }
        for (const Sr of this._babylonScene.rootNodes) {
          const rr = Sr.animations,
            Cr = !!rr && rr.length > 0 || Kr?.has(Sr);
          sr && !this._options.includeCoordinateSystemConversionNodes && Jt(Sr, this._babylonScene.useRightHandedSystem) && !Cr ? pr.push(...Sr.getChildren()) : this._babylonScene.useRightHandedSystem ? Lr.push(Sr) : tr.push(Sr)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Cr = new Tp(!0, !1);
        rr.nodes.push(...await this._exportNodesAsync(tr, Cr));
        const br = new Tp(!1, !1);
        rr.nodes.push(...await this._exportNodesAsync(Lr, br));
        const kr = new Tp(!1, !0);
        rr.nodes.push(...await this._exportNodesAsync(pr, kr)), rr.nodes.length && this._scenes.push(rr), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Cr.getNodesSet()), this._babylonScene.animationGroups.length && yp._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Cr.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(rr) {
        return this._nodeMap.get(rr)
      }
      _getAnimationIndex(rr) {
        return this._animationGroupMap.get(rr)
      }
      _getCameraIndex(rr) {
        const Lr = this._camerasMap.get(rr);
        if (!Lr) return;
        const tr = this._cameras.indexOf(Lr);
        return tr >= 0 ? tr : void 0
      }
      _getMaterialIndex(rr) {
        return this._materialMap.get(rr)
      }
      _getRootIndex(rr, Lr) {
        switch (rr) {
          case "nodes":
            return this._getNodeIndex(Lr);
          case "animations":
            return this._getAnimationIndex(Lr);
          case "cameras":
            return this._getCameraIndex(Lr);
          case "materials":
            return this._getMaterialIndex(Lr);
          case "meshes": {
            const rr = this._getNodeIndex(Lr);
            return void 0 === rr ? void 0 : this._nodes[rr]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Lr)?.index;
          case "images": {
            const rr = this._materialExporter.getTextureInfo(Lr)?.index;
            if (void 0 === rr) return;
            const tr = this._textures[rr];
            for (const Lr of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const rr = tr?.extensions?.[Lr]?.source;
              if ("number" === typeof rr) return rr
            }
            return tr?.source
          }
          case "samplers": {
            const rr = this._materialExporter.getTextureInfo(Lr)?.index;
            return void 0 === rr ? void 0 : this._textures[rr]?.sampler
          }
          case "skins": {
            const rr = this._skinMap.get(Lr),
              tr = rr ? this._skins.indexOf(rr) : -1;
            return tr >= 0 ? tr : void 0
          }
          case "scenes":
            return Lr === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(rr, Lr, tr) {
        const pr = this._nodes[rr];
        if (!pr) throw new Error(`Cannot write ${Lr}: glTF node ${rr} does not exist.`);
        pr.extensions || (pr.extensions = {}), pr.extensions[Lr] = tr
      }
      _shouldExportNode(rr) {
        let Lr = this._shouldExportNodeMap.get(rr);
        return void 0 === Lr && (Lr = this._options.shouldExportNode(rr), this._shouldExportNodeMap.set(rr, Lr)), Lr
      }
      async _exportNodesAsync(rr, Lr) {
        const tr = new Array;
        this._exportBuffers(rr, Lr);
        for (const pr of rr) await this._exportNodeAsync(pr, tr, Lr);
        return tr
      }
      _collectBuffers(rr, Lr, tr, pr, sr) {
        if (this._shouldExportNode(rr) && rr instanceof yr.b && rr.geometry) {
          const Kr = rr.geometry.getVertexBuffers();
          if (Kr)
            for (const pr in Kr) {
              if (!It(pr)) continue;
              const Cr = Kr[pr];
              sr.setHasVertexColorAlpha(Cr, rr.hasVertexAlpha);
              const br = Cr._buffer,
                kr = Lr.get(br) || [];
              Lr.set(br, kr), -1 === kr.indexOf(Cr) && kr.push(Cr);
              const Sr = tr.get(Cr) || [];
              tr.set(Cr, Sr), -1 === Sr.indexOf(rr) && Sr.push(rr)
            }
          const Cr = rr.morphTargetManager;
          if (Cr)
            for (let Lr = 0; Lr < Cr.numTargets; Lr++) {
              const tr = Cr.getTarget(Lr),
                sr = pr.get(tr) || [];
              pr.set(tr, sr), -1 === sr.indexOf(rr) && sr.push(rr)
            }
        }
        for (const Kr of rr.getChildren()) this._collectBuffers(Kr, Lr, tr, pr, sr)
      }
      _exportBuffers(rr, Lr) {
        const tr = new Map,
          pr = new Map,
          sr = new Map;
        for (const br of rr) this._collectBuffers(br, tr, pr, sr, Lr);
        const Kr = Array.from(tr.keys());
        for (const br of Kr) {
          const rr = br.getData();
          if (!rr) throw new Error("Buffer data is not available");
          const sr = tr.get(br);
          if (!sr) continue;
          const Kr = sr[0].byteStride;
          if (sr.some((rr => rr.byteStride !== Kr))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Cr = Vt(rr).slice();
          for (const Lr of sr) {
            const rr = pr.get(Lr),
              {
                byteOffset: tr,
                byteStride: sr,
                componentCount: Kr,
                type: br,
                count: kr,
                normalized: Sr,
                kind: Nr
              } = At(Lr, rr);
            switch (Nr) {
              case Rr.f.NormalKind:
              case Rr.f.TangentKind:
                (0, it.k)(Cr, tr, sr, Kr, br, kr, Sr, (rr => {
                  const Lr = Math.sqrt(rr[0] * rr[0] + rr[1] * rr[1] + rr[2] * rr[2]);
                  if (Lr > 0) {
                    const tr = 1 / Lr;
                    rr[0] *= tr, rr[1] *= tr, rr[2] *= tr
                  }
                }));
                break;
              case Rr.f.ColorKind: {
                const Lr = rr.filter((rr => rr.material instanceof Cp.StandardMaterial || null == rr.material)).length;
                if (0 == Lr) break;
                if (Lr != rr.length) {
                  Hr.b.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                br == Rr.f.UNSIGNED_BYTE && Hr.b.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const pr = new er.Color3,
                  Nr = new er.d,
                  yr = this._babylonScene.zB().useExactSrgbConversions;
                (0, it.k)(Cr, tr, sr, Kr, br, kr, Sr, (rr => {
                  3 === rr.length ? (pr.aN(rr, 0), pr.toLinearSpaceToRef(pr, yr), pr.toArray(rr, 0)) : (Nr.aN(rr, 0), Nr.toLinearSpaceToRef(Nr, yr), Nr.toArray(rr, 0))
                }))
              }
            }
          }
          if (Lr.convertToRightHanded) {
            for (const rr of sr) {
              const Lr = pr.get(rr),
                {
                  byteOffset: tr,
                  byteStride: sr,
                  componentCount: Kr,
                  type: br,
                  count: kr,
                  normalized: Sr,
                  kind: Nr
                } = At(rr, Lr);
              switch (Nr) {
                case Rr.f.PositionKind:
                case Rr.f.NormalKind:
                case Rr.f.TangentKind:
                  (0, it.k)(Cr, tr, sr, Kr, br, kr, Sr, (rr => {
                    rr[0] = -rr[0]
                  }))
              }
            }
            Lr.convertedToRightHandedBuffers.set(br, Cr)
          }
          const kr = this._bufferManager.createBufferView(Cr, Kr);
          Lr.setVertexBufferView(br, kr);
          const Sr = new Map;
          for (const Lr of sr) {
            const rr = pr.get(Lr),
              {
                kind: tr,
                totalVertices: sr
              } = At(Lr, rr);
            switch (tr) {
              case Rr.f.MatricesIndicesKind:
              case Rr.f.MatricesIndicesExtraKind:
                if (Lr.type == Rr.f.FLOAT) {
                  const rr = Lr.getFloatData(sr);
                  null !== rr && Sr.set(Lr, rr)
                }
            }
          }
          0 !== Sr.size && Hr.b.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Nr = Array.from(Sr.keys());
          for (const tr of Nr) {
            const rr = Sr.get(tr);
            if (!rr) continue;
            const pr = rr.some((rr => rr >= 256)),
              sr = new(pr ? Uint16Array : Uint8Array)(rr.length);
            for (let Lr = 0; Lr < rr.length; Lr++) sr[Lr] = rr[Lr];
            const Kr = this._bufferManager.createBufferView(sr, 4 * (pr ? 2 : 1));
            Lr.setRemappedBufferView(br, tr, Kr)
          }
        }
        const Cr = Array.from(sr.keys());
        for (const br of Cr) {
          const rr = sr.get(br);
          if (!rr) continue;
          const tr = qp(br, rr[0], this._bufferManager, this._bufferViews, this._accessors, Lr.convertToRightHanded);
          for (const pr of rr) Lr.bindMorphDataToMesh(pr, tr)
        }
      }
      async _exportNodeAsync(rr, Lr, tr) {
        let pr = this._nodeMap.get(rr);
        if (void 0 !== pr) return void(Lr.includes(pr) || Lr.push(pr));
        const sr = await this._createNodeAsync(rr, tr);
        if (sr) {
          pr = this._nodes.length, this._nodes.push(sr), this._nodeMap.set(rr, pr), tr.pushExportedNode(rr), Lr.push(pr);
          const Kr = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Cr = [];
          this._babylonScene.animationGroups.length || (yp._CreateMorphTargetAnimationFromMorphTargetAnimations(rr, Kr, Cr, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, tr.convertToRightHanded, this._options.shouldExportAnimation), rr.animations.length && yp._CreateNodeAnimationFromNodeAnimations(rr, Kr, Cr, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, tr.convertToRightHanded, this._options.shouldExportAnimation)), Kr.channels.length && Kr.samplers.length && this._animations.push(Kr), Cr.forEach((rr => {
            rr.channels.length && rr.samplers.length && this._animations.push(rr)
          }))
        }
        const Kr = sr ? [] : Lr;
        for (const Cr of rr.getChildren()) await this._exportNodeAsync(Cr, Kr, tr);
        sr && Kr.length && (sr.children = Kr)
      }
      async _createNodeAsync(rr, Lr) {
        if (!this._shouldExportNode(rr)) return null;
        const tr = {};
        if (rr.name && (tr.name = rr.name), rr.metadata) {
          const Lr = this._options.metadataSelector(rr.metadata);
          Lr && (tr.extras = Lr)
        }
        if (rr instanceof Nr.e && (this._setNodeTransformation(tr, rr, Lr.convertToRightHanded), rr instanceof yr.b)) {
          const pr = rr instanceof qr.b ? rr.fSr : rr;
          if (pr.hY && pr.hY.length > 0 && (tr.mesh = await this._exportMeshAsync(pr, Lr)), rr.skeleton) {
            const Lr = this._skinMap.get(rr.skeleton);
            void 0 !== Lr && (void 0 === this._nodesSkinMap.get(Lr) && this._nodesSkinMap.set(Lr, []), this._nodesSkinMap.get(Lr)?.push(tr))
          }
        }
        if (rr instanceof nt.e) {
          const pr = this._camerasMap.get(rr);
          if (pr) {
            void 0 === this._nodesCameraMap.get(pr) && this._nodesCameraMap.set(pr, []), this._setCameraTransformation(tr, rr, Lr.convertToRightHanded);
            const sr = rr.parent;
            if (null !== sr && Qt(rr, sr)) {
              const rr = this._nodeMap.get(sr);
              if (void 0 !== rr) {
                const Lr = this._nodes[rr];
                return Gt(tr, Lr), this._nodesCameraMap.get(pr)?.push(Lr), null
              }
            }
            this._nodesCameraMap.get(pr)?.push(tr)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", tr, rr, this._nodeMap, Lr.convertToRightHanded) ? tr : (Hr.b.Warn(`Not exporting node ${rr.name}`), null)
      }
      _exportIndices(rr, Lr, tr, pr, sr, Cr, br, kr, Sr) {
        let Rr = null;
        Sr.mode = function(rr) {
          switch (rr) {
            case Kr.c.TriangleFillMode:
              return 4;
            case Kr.c.TriangleStripDrawMode:
              return 5;
            case Kr.c.TriangleFanDrawMode:
              return 6;
            case Kr.c.PointListDrawMode:
            case Kr.c.PointFillMode:
              return 0;
            case Kr.c.LineLoopDrawMode:
              return 2;
            case Kr.c.LineListDrawMode:
              return 1;
            case Kr.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${rr}`)
        }(Cr);
        const Nr = br !== Kr.c.CounterClockWiseSideOrientation && function(rr) {
          switch (rr) {
            case Kr.c.TriangleFillMode:
            case Kr.c.TriangleStripDrawMode:
            case Kr.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Cr);
        if (Nr) {
          if (Cr === Kr.c.TriangleStripDrawMode || Cr === Kr.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const br = Lr ? new Uint32Array(pr) : new Uint16Array(pr);
          if (rr)
            for (let Lr = 0; Lr + 2 < pr; Lr += 3) br[Lr] = rr[tr + Lr] + sr, br[Lr + 1] = rr[tr + Lr + 2] + sr, br[Lr + 2] = rr[tr + Lr + 1] + sr;
          else
            for (let rr = 0; rr + 2 < pr; rr += 3) br[rr] = rr, br[rr + 1] = rr + 2, br[rr + 2] = rr + 1;
          Rr = br
        } else if (rr && 0 !== sr) {
          const Kr = Lr ? new Uint32Array(pr) : new Uint16Array(pr);
          for (let Lr = 0; Lr < pr; Lr++) Kr[Lr] = rr[tr + Lr] + sr;
          Rr = Kr
        } else rr && (Rr = function(rr, Lr, tr, pr) {
          let sr = rr;
          return 0 === Lr && tr === rr.length || (sr = Array.isArray(rr) ? rr.slice(Lr, Lr + tr) : rr.subarray(Lr, Lr + tr)), sr instanceof Int32Array ? new Uint32Array(sr.buffer, sr.byteOffset, sr.length) : Array.isArray(sr) ? pr ? new Uint32Array(sr) : new Uint16Array(sr) : sr
        }(rr, tr, pr, Lr));
        if (Rr) {
          let Kr = kr.getIndicesAccessor(rr, tr, pr, sr, Nr);
          if (void 0 === Kr) {
            const Cr = this._bufferManager.createBufferView(Rr),
              br = Lr ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Cr, "SCALAR", br, pr, 0)), Kr = this._accessors.length - 1, kr.setIndicesAccessor(rr, tr, pr, sr, Nr, Kr)
          }
          Sr.indices = Kr
        }
      }
      _exportVertexBuffer(rr, Lr, tr, pr, sr, Kr) {
        const Cr = rr.getKind();
        if (!It(Cr)) return;
        if (Cr.startsWith("uv") && !this._options.exportUnusedUVs && (!Lr || !this._materialNeedsUVsSet.has(Lr))) return;
        let br = sr.getVertexAccessor(rr, tr, pr);
        if (void 0 === br) {
          const Lr = sr.convertedToRightHandedBuffers.get(rr._buffer) || rr._buffer.getData(),
            Kr = Cr === Rr.f.PositionKind ? function(rr, Lr, tr, pr) {
              const {
                byteOffset: sr,
                byteStride: Kr,
                type: Cr,
                normalized: br
              } = Lr, kr = Lr.getSize(), Sr = new Array(kr).fill(1 / 0), Rr = new Array(kr).fill(-1 / 0);
              return (0, it.k)(rr, sr + tr * Kr, Kr, kr, Cr, pr * kr, br, (rr => {
                for (let Lr = 0; Lr < kr; Lr++) Sr[Lr] = Math.min(Sr[Lr], rr[Lr]), Rr[Lr] = Math.max(Rr[Lr], rr[Lr])
              })), {
                min: Sr,
                max: Rr
              }
            }(Lr, rr, tr, pr) : void 0,
            kr = (Cr === Rr.f.MatricesIndicesKind || Cr === Rr.f.MatricesIndicesExtraKind) && rr.type === Rr.f.FLOAT,
            Sr = kr ? Rr.f.UNSIGNED_BYTE : rr.type,
            Nr = kr ? void 0 : rr.normalized,
            yr = kr ? sr.getRemappedBufferView(rr._buffer, rr) : sr.getVertexBufferView(rr._buffer),
            qr = rr.byteOffset + tr * rr.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(yr, function(rr, Lr) {
            if (rr == Rr.f.ColorKind) return Lr ? "VEC4" : "VEC3";
            switch (rr) {
              case Rr.f.PositionKind:
              case Rr.f.NormalKind:
                return "VEC3";
              case Rr.f.TangentKind:
              case Rr.f.MatricesIndicesKind:
              case Rr.f.MatricesIndicesExtraKind:
              case Rr.f.MatricesWeightsKind:
              case Rr.f.MatricesWeightsExtraKind:
                return "VEC4";
              case Rr.f.UVKind:
              case Rr.f.UV2Kind:
              case Rr.f.UV3Kind:
              case Rr.f.UV4Kind:
              case Rr.f.UV5Kind:
              case Rr.f.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${rr}`)
          }(Cr, sr.hasVertexColorAlpha(rr)), Sr, pr, qr, Kr, Nr)), br = this._accessors.length - 1, sr.setVertexAccessor(rr, tr, pr, br)
        }
        Kr.attributes[function(rr) {
          switch (rr) {
            case Rr.f.PositionKind:
              return "POSITION";
            case Rr.f.NormalKind:
              return "NORMAL";
            case Rr.f.TangentKind:
              return "TANGENT";
            case Rr.f.ColorKind:
              return "COLOR_0";
            case Rr.f.UVKind:
              return "TEXCOORD_0";
            case Rr.f.UV2Kind:
              return "TEXCOORD_1";
            case Rr.f.UV3Kind:
              return "TEXCOORD_2";
            case Rr.f.UV4Kind:
              return "TEXCOORD_3";
            case Rr.f.UV5Kind:
              return "TEXCOORD_4";
            case Rr.f.UV6Kind:
              return "TEXCOORD_5";
            case Rr.f.MatricesIndicesKind:
              return "JOINTS_0";
            case Rr.f.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Rr.f.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Rr.f.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${rr}`)
        }(Cr)] = br
      }
      async _exportMaterialAsync(rr, Lr, tr, pr) {
        let sr = this._materialMap.get(rr);
        if (void 0 === sr) {
          const pr = Lr && Object.keys(Lr).some((rr => rr.startsWith("uv")));
          if ((rr = rr instanceof Kp.b ? rr.Ztr[tr.materialIndex] : rr) instanceof gL) sr = await this._materialExporter.exportPBRMaterialAsync(rr, pr);
          else if (rr instanceof Cp.StandardMaterial) sr = await this._materialExporter.exportStandardMaterialAsync(rr, pr);
          else {
            if (!(rr instanceof zL)) return void Hr.b.Warn(`Unsupported material '${rr.name}' with type ${rr.getClassName()}`);
            sr = await this._materialExporter.exportOpenPBRMaterialAsync(rr, pr)
          }
          this._materialMap.set(rr, sr)
        }
        pr.material = sr
      }
      async _exportMeshAsync(rr, Lr) {
        let tr = Lr.getMesh(rr);
        if (void 0 !== tr) return tr;
        const pr = {
          primitives: []
        };
        tr = this._meshes.length, this._meshes.push(pr), Lr.setMesh(rr, tr);
        const sr = rr.isUnIndexed ? null : rr.zKr(),
          Cr = rr.geometry?.getVertexBuffers(),
          br = Lr.getMorphTargetsFromMesh(rr),
          kr = rr instanceof Bp.b,
          Sr = rr instanceof Dp,
          Rr = rr.hY;
        if (Cr && Rr && Rr.length > 0)
          for (const Nr of Rr) {
            const tr = {
                attributes: {}
              },
              Rr = Nr.Ka() || this._babylonScene.defaultMaterial;
            if (Sr) {
              const Lr = {
                  name: Rr.name
                },
                pr = rr,
                sr = er.Color3.White(),
                Kr = pr.material?.alpha ?? 1,
                Cr = pr.greasedLineMaterial?.color ?? sr;
              (!Cr.equalsWithEpsilon(sr, Dt.b) || Kr < 1) && (Lr.pbrMetallicRoughness = {
                baseColorFactor: [...Cr.VKr(), Kr]
              }), this._materials.push(Lr), tr.material = this._materials.length - 1
            } else if (kr) {
              const Lr = {
                  name: Rr.name
                },
                pr = rr;
              (!pr.color.equalsWithEpsilon(er.Color3.White(), Dt.b) || pr.alpha < 1) && (Lr.pbrMetallicRoughness = {
                baseColorFactor: [...pr.color.VKr(), pr.alpha]
              }), this._materials.push(Lr), tr.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Rr, Cr, Nr, tr);
            const yr = kr || Sr ? Kr.c.LineListDrawMode : rr.overrideRenderingFillMode ?? Rr.fillMode;
            let qr = Rr._getEffectiveOrientation(rr);
            Lr.wasAddedByNoopNode && !rr.rM().useRightHandedSystem && (qr = qr === Kr.c.ClockWiseSideOrientation ? Kr.c.CounterClockWiseSideOrientation : Kr.c.ClockWiseSideOrientation), this._exportIndices(sr, sr ? (0, it.c)(sr, Nr.indexCount, Nr.indexStart, Nr.verticesStart) : Nr.verticesCount > 65535, sr ? Nr.indexStart : Nr.verticesStart, sr ? Nr.indexCount : Nr.verticesCount, -Nr.verticesStart, yr, qr, Lr, tr);
            for (const rr of Object.values(Cr)) this._exportVertexBuffer(rr, Rr, Nr.verticesStart, Nr.verticesCount, Lr, tr);
            if (br) {
              tr.targets = [];
              for (const rr of br) tr.targets.push(rr.attributes)
            }
            pr.primitives.push(tr), this._extensionsPostExportMeshPrimitive(tr)
          }
        if (br) {
          pr.weights = [], pr.extras || (pr.extras = {}), pr.extras.targetNames = [];
          for (const rr of br) pr.weights.push(rr.influence), pr.extras.targetNames.push(rr.name)
        }
        return tr
      }
    }
    Jp._ExtensionNames = new Array, Jp._ExtensionFactories = {}, Jp._ExtensionOrders = {};
    class Wp {
      static async GLTFAsync(rr, Lr, tr) {
        tr && tr.exportWithoutWaitingForScene || await rr.whenReadyAsync();
        const pr = new Jp(rr, tr),
          sr = await pr.generateGLTFAsync(Lr.replace(/\.[^/.]+$/, ""));
        return pr.dispose(), sr
      }
      static async GLBAsync(rr, Lr, tr) {
        tr && tr.exportWithoutWaitingForScene || await rr.whenReadyAsync();
        const pr = new Jp(rr, tr),
          sr = await pr.generateGLBAsync(Lr.replace(/\.[^/.]+$/, ""));
        return pr.dispose(), sr
      }
    }
    const Pp = "EXT_mesh_gpu_instancing";

    function op(rr, Lr) {
      const tr = new Float32Array(3 * Lr);
      for (let pr = 0; pr < Lr; pr++) tr[3 * pr + 0] = rr[4 * pr + 0], tr[3 * pr + 1] = rr[4 * pr + 1], tr[3 * pr + 2] = rr[4 * pr + 2];
      return tr
    }
    class Op {
      constructor(rr) {
        this.name = Pp, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(rr, Lr, tr, pr, sr, Kr) {
        return await new Promise((rr => {
          if (Lr && tr instanceof cp.c && tr.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const rr = Pr.r.Zero(),
              pr = Pr.e.Identity(),
              Cr = Pr.r.One(),
              br = tr.thinInstanceGetWorldMatrices(),
              kr = Pr.k.ra[2],
              Sr = Pr.k.Quaternion[1],
              Rr = Pr.k.ra[3];
            let Nr = !1,
              yr = !1,
              qr = !1;
            const Br = new Float32Array(3 * tr.VLr),
              ar = new Float32Array(4 * tr.VLr),
              er = new Float32Array(3 * tr.VLr);
            let Zr = 0;
            for (const Lr of br) Lr.decompose(Rr, Sr, kr), sr && (Mt(kr), ht(Sr)), Br.set(kr.VKr(), 3 * Zr), ar.set(Sr.normalize().VKr(), 4 * Zr), er.set(Rr.VKr(), 3 * Zr), Nr = Nr || !kr.equalsWithEpsilon(rr), yr = yr || !Sr.equalsWithEpsilon(pr), qr = qr || !Rr.equalsWithEpsilon(Cr), Zr++;
            const vr = {
              attributes: {}
            };
            Nr && (vr.attributes.TRANSLATION = this._buildAccessor(Br, "VEC3", tr.VLr, Kr)), yr && (vr.attributes.ROTATION = this._buildAccessor(ar, "VEC4", tr.VLr, Kr)), qr && (vr.attributes.SCALE = this._buildAccessor(er, "VEC3", tr.VLr, Kr));
            let wr = tr._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (wr) {
              const rr = tr.VLr,
                Lr = "VEC3";
              tr.hasVertexAlpha && wr.length === 4 * rr ? (this._instanceColorWarned || (Hr.b.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), wr = op(wr, rr)) : wr.length === 4 * rr && (wr = op(wr, rr)), wr.length === 3 * rr && (vr.attributes._COLOR_0 = this._buildAccessor(wr, Lr, rr, Kr))
            }
            Lr.extensions = Lr.extensions || {}, Lr.extensions[Pp] = vr
          }
          rr(Lr)
        }))
      }
      _buildAccessor(rr, Lr, tr, pr) {
        const sr = pr.createBufferView(rr),
          Kr = pr.createAccessor(sr, Lr, 5126, tr);
        return this._exporter._accessors.push(Kr), this._exporter._accessors.length - 1
      }
    }
    let Ap = !1;

    function dp() {
      Ap || (Ap = !0, Jp.RegisterExtension(Pp, (rr => new Op(rr))))
    }
    tr(43258);
    dp();
    var Ip = tr(55112);

    function Xp(rr, Lr, tr, pr) {
      const sr = rr;
      let Kr = null,
        Cr = null,
        br = null,
        kr = null;
      const Sr = {},
        Rr = Lr.find((rr => "POSITION" === rr.dracoName));
      if (!Rr) throw new Error("Draco: Missing position attribute for encoding.");
      if (!tr) {
        const rr = Rr.data.length / Rr.size;
        tr = new(rr > 65535 ? Uint32Array : Uint16Array)(rr);
        for (let Lr = 0; Lr < rr; Lr++) tr[Lr] = Lr
      }
      try {
        Kr = new sr.Encoder, Cr = new sr.MeshBuilder, br = new sr.Mesh, Cr.AddFacesToMesh(br, tr.length / 3, tr);
        const rr = new Map([
          [Float32Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddFloatAttribute(Lr, tr, pr, sr, Kr)],
          [Uint32Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddUInt32Attribute(Lr, tr, pr, sr, Kr)],
          [Uint16Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddUInt16Attribute(Lr, tr, pr, sr, Kr)],
          [Uint8Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddUInt8Attribute(Lr, tr, pr, sr, Kr)],
          [Int32Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddInt32Attribute(Lr, tr, pr, sr, Kr)],
          [Int16Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddInt16Attribute(Lr, tr, pr, sr, Kr)],
          [Int8Array, (rr, Lr, tr, pr, sr, Kr) => rr.AddInt8Attribute(Lr, tr, pr, sr, Kr)]
        ]);
        for (const tr of Lr) {
          tr.data instanceof Uint8ClampedArray && (tr.data = new Uint8Array(tr.data));
          const Lr = rr.get(tr.data.constructor),
            kr = tr.data.length / tr.size;
          Sr[tr.kind] = Lr(Cr, br, sr[tr.dracoName], kr, tr.size, tr.data), pr.quantizationBits && pr.quantizationBits[tr.dracoName] && Kr.SetAttributeQuantization(sr[tr.dracoName], pr.quantizationBits[tr.dracoName])
        }
        pr.method && Kr.SetEncodingMethod(sr[pr.method]), void 0 !== pr.encodeSpeed && void 0 !== pr.decodeSpeed && Kr.SetSpeedOptions(pr.encodeSpeed, pr.decodeSpeed), kr = new sr.DracoInt8Array;
        const Rr = Kr.EncodeMeshToDracoBuffer(br, kr);
        if (Rr <= 0) throw new Error("Draco: Failed to encode.");
        const Nr = new Int8Array(Rr);
        for (let Lr = 0; Lr < Rr; Lr++) Nr[Lr] = kr.GetValue(Lr);
        return {
          data: Nr,
          attributeIds: Sr
        }
      } finally {
        br && sr.destroy(br), Cr && sr.destroy(Cr), Kr && sr.destroy(Kr), kr && sr.destroy(kr)
      }
    }

    function Mp() {
      let rr;
      onmessage = Lr => {
        const tr = Lr.data;
        switch (tr.id) {
          case "init": {
            tr.url && importScripts(tr.url);
            const Lr = tr.wasmBinary ? {
              wasmBinary: tr.wasmBinary
            } : {};
            rr = DracoEncoderModule(Lr), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!rr) throw new Error("Draco: Encoder module is not available.");
            rr.then((rr => {
              const Lr = Xp(rr, tr.attributes, tr.indices, tr.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Lr
              }, Lr ? [Lr.data.buffer] : void 0)
            })).catch((rr => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: rr.message
              })
            }))
        }
      }
    }
    class hp {
      constructor(rr) {
        if (rr.workerPool) return void(this._workerPoolPromise = Promise.resolve(rr.workerPool));
        const Lr = rr.wasmBinary,
          tr = rr.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          pr = tr && "function" === typeof Worker && "function" === typeof URL,
          sr = pr || !rr.jsModule,
          Kr = rr.wasmUrl && rr.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: sr ? lL.j.GetBabylonScriptURL(rr.wasmUrl, !0) : "",
            wasmBinaryPromise: Lr ? Promise.resolve(Lr) : lL.j.LoadFileAsync(lL.j.GetBabylonScriptURL(rr.wasmBinaryUrl, !0))
          } : {
            url: sr ? lL.j.GetBabylonScriptURL(rr.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        pr ? this._workerPoolPromise = Kr.wasmBinaryPromise.then((rr => {
          const Lr = this._getWorkerContent(),
            pr = URL.createObjectURL(new Blob([Lr], {
              type: "application/javascript"
            }));
          return new Ip.d(tr, (() => async function(rr, Lr, tr) {
            return await new Promise(((pr, sr) => {
              const Kr = Lr => {
                  rr.removeEventListener("error", Kr), rr.removeEventListener("message", Cr), sr(Lr)
                },
                Cr = Lr => {
                  "initDone" === Lr.data.id && (rr.removeEventListener("error", Kr), rr.removeEventListener("message", Cr), pr(rr))
                };
              if (rr.addEventListener("error", Kr), rr.addEventListener("message", Cr), Lr) {
                const pr = Lr.slice(0);
                rr.postMessage({
                  id: "init",
                  url: tr,
                  wasmBinary: pr
                }, [pr])
              } else rr.postMessage({
                id: "init",
                url: tr
              })
            }))
          }(new Worker(pr), rr, Kr.url)))
        })) : this._modulePromise = Kr.wasmBinaryPromise.then((async Lr => {
          if (!this._isModuleAvailable() && !rr.jsModule) {
            if (!Kr.url) throw new Error("Draco codec module is not available");
            await lL.j.LoadBabylonScriptAsync(Kr.url)
          }
          return await this._createModuleAsync(Lr, rr.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((rr => {
          rr.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function mp() {
      const rr = rr => !!rr && "object" === typeof rr;
      for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
      return tr.reduce(((Lr, tr) => {
        const pr = Object.keys(tr);
        for (const sr of pr) {
          const pr = Lr[sr],
            Kr = tr[sr];
          Array.isArray(pr) && Array.isArray(Kr) ? Lr[sr] = pr.concat(Kr) : rr(pr) && rr(Kr) ? Lr[sr] = mp(pr, Kr) : Lr[sr] = Kr
        }
        return Lr
      }), {})
    }

    function Gp(rr) {
      return rr === or.m.PositionKind ? "POSITION" : rr === or.m.NormalKind ? "NORMAL" : rr === or.m.ColorKind ? "COLOR" : rr.startsWith(or.m.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const Qp = {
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
    class Vp extends hp {
      static get DefaultAvailable() {
        return !!((rr = Vp.DefaultConfiguration).wasmUrl && (rr.wasmBinary || rr.wasmBinaryUrl) && "object" === typeof WebAssembly || rr.fallbackUrl);
        var rr
      }
      static get Default() {
        return Vp._Default ?? (Vp._Default = new Vp), Vp._Default
      }
      static ResetDefault(rr) {
        Vp._Default && (rr || Vp._Default.dispose(), Vp._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(rr, Lr) {
        return {
          module: await (Lr || DracoEncoderModule)({
            wasmBinary: rr
          })
        }
      }
      _getWorkerContent() {
        return `${Xp}(${Mp})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vp.DefaultConfiguration)
      }
      async _encodeAsync(rr, Lr, tr) {
        const pr = tr ? mp(Qp, tr) : Qp;
        if (this._workerPoolPromise) {
          const tr = await this._workerPoolPromise;
          return await new Promise(((sr, Kr) => {
            tr.push(((tr, Cr) => {
              const br = rr => {
                  tr.removeEventListener("error", br), tr.removeEventListener("message", kr), Kr(rr), Cr()
                },
                kr = rr => {
                  "encodeMeshSuccess" === rr.data.id ? (tr.removeEventListener("error", br), tr.removeEventListener("message", kr), sr(rr.data.encodedMeshData), Cr()) : "encodeMeshError" === rr.data.id && (tr.removeEventListener("error", br), tr.removeEventListener("message", kr), Kr(new Error(rr.data.errorMessage)), Cr())
                };
              tr.addEventListener("error", br), tr.addEventListener("message", kr);
              const Sr = [];
              for (const Lr of rr) Sr.push(Lr.data.buffer);
              Lr && Sr.push(Lr.buffer), tr.postMessage({
                id: "encodeMesh",
                attributes: rr,
                indices: Lr,
                options: pr
              }, Sr)
            }))
          }))
        }
        if (this._modulePromise) {
          return Xp((await this._modulePromise).module, rr, Lr, pr)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(rr, Lr) {
        if (0 == rr.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        rr instanceof cp.c && rr.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Lr?.method && (Hr.b.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Lr.method = "MESH_SEQUENTIAL_ENCODING");
        const tr = function(rr) {
            let Lr = rr.zKr(void 0, !0);
            return !Lr || Lr instanceof Uint32Array || Lr instanceof Uint16Array || (Lr = ((0, it.c)(Lr, Lr.length) ? Uint32Array : Uint16Array).from(Lr)), Lr
          }(rr),
          pr = function(rr, Lr) {
            const tr = [];
            for (const pr of rr.getVerticesDataKinds()) {
              if (Lr?.includes(pr)) {
                if (pr === or.m.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const sr = rr.getVertexBuffer(pr),
                Kr = sr.getSize(),
                Cr = (0, it.v)(sr.getData(), Kr, sr.type, sr.byteOffset, sr.byteStride, rr.getTotalVertices(), !0);
              tr.push({
                kind: pr,
                dracoName: Gp(pr),
                size: Kr,
                data: Cr
              })
            }
            return tr
          }(rr, Lr?.excludedAttributes);
        return await this._encodeAsync(pr, tr, Lr)
      }
    }
    Vp.DefaultConfiguration = {
      wasmUrl: `${lL.j._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${lL.j._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${lL.j._DefaultCdnUrl}/draco_encoder.js`
    }, Vp._Default = null;
    const zp = "KHR_draco_mesh_compression";
    class Up {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(rr) {
        this.name = zp, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === rr.options.meshCompressionMethod && Vp.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(rr, Lr, tr) {
        if (!this.enabled) return;
        if (4 !== rr.mode && 5 !== rr.mode) return void Hr.b.Warn("Cannot compress primitive with mode " + rr.mode + ".");
        const pr = [],
          sr = [];
        let Kr = null;
        if (void 0 !== rr.indices) {
          const Cr = tr[rr.indices],
            br = Lr.getBufferView(Cr);
          Kr = Lr.getData(br).slice(), pr.push(br), sr.push(Cr)
        }
        const Cr = [];
        for (const [Rr, Nr] of Object.entries(rr.attributes)) {
          const rr = tr[Nr],
            Kr = Lr.getBufferView(rr),
            kr = dt(rr.type),
            Sr = (0, it.v)(Lr.getData(Kr), kr, rr.componentType, rr.byteOffset || 0, Kr.byteStride || (0, it.s)(rr.componentType) * kr, rr.count, !0);
          Cr.push({
            kind: Rr,
            dracoName: (br = Rr, "POSITION" === br ? "POSITION" : "NORMAL" === br ? "NORMAL" : br.startsWith("COLOR") ? "COLOR" : br.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: dt(rr.type),
            data: Sr
          }), pr.push(Kr), sr.push(rr)
        }
        var br;
        const kr = {
            method: rr.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          Sr = Vp.Default._encodeAsync(Cr, Kr, kr).then((tr => {
            const Kr = {
                bufferView: -1,
                attributes: tr.attributeIds
              },
              Cr = Lr.createBufferView(tr.data);
            Lr.setBufferView(Kr, Cr);
            for (const rr of pr) this._bufferViewsUsed.add(rr);
            for (const rr of sr) this._accessorsUsed.add(rr);
            rr.extensions || (rr.extensions = {}), rr.extensions[zp] = Kr
          })).catch((rr => {
            Hr.b.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + rr.message)
          }));
        this._encodePromises.push(Sr), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(rr) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Lr => {
          rr.getPropertiesWithBufferView(Lr).every((rr => this._accessorsUsed.has(rr))) && rr.removeBufferView(Lr)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let rs = !1;

    function Ls() {
      rs || (rs = !0, Jp.RegisterExtension(zp, (rr => new Up(rr))))
    }
    Ls();
    var ts = tr(54862);
    const ps = "KHR_lights_punctual",
      ss = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Ks = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Cs = Pr.r.Backward();
    class bs {
      constructor(rr) {
        this.name = ps, this.enabled = !0, this.required = !1, this._exporter = rr
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[ps] = this._lights
      }
      async postExportNodeAsync(rr, Lr, tr, pr, sr) {
        return await new Promise((Kr => {
          if (!(tr instanceof Np.e)) return void Kr(Lr);
          const Cr = tr.getTypeID() == Np.e.LIGHTTYPEID_POINTLIGHT ? "point" : tr.getTypeID() == Np.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : tr.getTypeID() == Np.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Cr || !(tr instanceof ts.e)) return Hr.b.Warn(`${rr}: Light ${tr.name} is not supported in ${ps}`), void Kr(Lr);
          if (tr.falloffType !== Np.e.FALLOFF_GLTF && Hr.b.Warn(`${rr}: Light falloff for ${tr.name} does not match the ${ps} specification!`), !tr.position.FSr(0, 0, 0)) {
            const rr = Pr.k.ra[0].gJ(tr.position);
            sr && Mt(rr), Lr.translation = rr.VKr()
          }
          if ("point" !== Cr) {
            const rr = tr.direction.normalizeToRef(Pr.k.ra[0]);
            sr && Mt(rr);
            const pr = Pr.e.FromUnitVectorsToRef(Cs, rr, Pr.k.Quaternion[0]);
            Pr.e.IsIdentity(pr) || (Lr.rotation = pr.VKr())
          }
          const br = {
            type: Cr,
            name: tr.name,
            color: tr.diffuse.VKr(),
            intensity: tr.intensity,
            range: tr.range
          };
          if (zt(br, ss), "spot" === Cr) {
            const rr = tr;
            br.spot = {
              innerConeAngle: rr.innerAngle / 2,
              outerConeAngle: rr.angle / 2
            }, zt(br.spot, Ks)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(br);
          const kr = {
              light: this._lights.lights.length - 1
            },
            Sr = tr.parent;
          if (Sr && Qt(tr, Sr)) {
            const rr = pr.get(Sr);
            if (rr) {
              const tr = this._exporter._nodes[rr];
              return Gt(Lr, tr), tr.extensions || (tr.extensions = {}), tr.extensions[ps] = kr, void Kr(null)
            }
          }
          Lr.extensions || (Lr.extensions = {}), Lr.extensions[ps] = kr, Kr(Lr)
        }))
      }
    }
    let ks = !1;

    function Ss() {
      ks || (ks = !0, Jp.RegisterExtension(ps, (rr => new bs(rr))))
    }
    Ss();
    const Rs = "KHR_interactivity";
    class Ns {
      constructor(rr) {
        this._exporter = rr, this.name = Rs, this.enabled = !!rr.options.khrInteractivity, this.required = rr.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var rr, Lr, tr;
        const pr = this._exporter.options.khrInteractivity;
        if (!pr) return;
        const sr = pr.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: rr => this._exporter._getNodeIndex(rr),
          getAnimationIndex: rr => this._exporter._getAnimationIndex(rr),
          getCameraIndex: rr => this._exporter._getCameraIndex(rr),
          getMaterialIndex: rr => this._exporter._getMaterialIndex(rr),
          getRootIndex: (rr, Lr) => this._exporter._getRootIndex(rr, Lr),
          setNodeExtension: (rr, Lr, tr) => this._exporter._setNodeExtension(rr, Lr, tr)
        });
        this._exporter._glTF.extensions[Rs] = sr;
        for (const Kr of pr.additionalExtensionsUsed)(rr = this._exporter._glTF).extensionsUsed || (rr.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Kr) && this._exporter._glTF.extensionsUsed.push(Kr);
        for (const Kr of pr.additionalExtensionsRequired)(Lr = this._exporter._glTF).extensionsUsed || (Lr.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Kr) && this._exporter._glTF.extensionsUsed.push(Kr), (tr = this._exporter._glTF).extensionsRequired || (tr.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Kr) && this._exporter._glTF.extensionsRequired.push(Kr)
      }
    }
    let ys = !1;

    function qs() {
      ys || (ys = !0, Jp.RegisterExtension(Rs, (rr => new Ns(rr)), 200))
    }
    qs();
    const Bs = "EXT_lights_area",
      as = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      es = {
        aspect: 1
      },
      Zs = Pr.r.Backward();
    class vs {
      constructor(rr) {
        this.name = Bs, this.enabled = !0, this.required = !1, this._exporter = rr
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Bs] = this._lights
      }
      async postExportNodeAsync(rr, Lr, tr, pr, sr) {
        return await new Promise((Kr => {
          if (!(tr instanceof Np.e)) return void Kr(Lr);
          const Cr = tr.getTypeID() == Np.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Cr) return Hr.b.Warn(`${rr}: Light ${tr.name} is not supported in ${Bs}`), void Kr(Lr);
          const br = tr;
          if (br.falloffType !== Np.e.FALLOFF_GLTF && Hr.b.Warn(`${rr}: Light falloff for ${tr.name} does not match the ${Bs} specification!`), !br.position.FSr(0, 0, 0)) {
            const rr = Pr.k.ra[0].gJ(br.position);
            sr && Mt(rr), Lr.translation = rr.VKr()
          }
          const kr = Pr.r.Forward();
          sr && Mt(kr);
          const Sr = Pr.e.FromUnitVectorsToRef(Zs, kr, Pr.k.Quaternion[0]);
          Pr.e.IsIdentity(Sr) || (Lr.rotation = Sr.VKr());
          const Rr = {
            type: Cr,
            name: br.name,
            color: br.diffuse.VKr(),
            intensity: br.intensity,
            size: br.height,
            rect: {
              aspect: br.width / br.height
            }
          };
          zt(Rr, as), Rr.rect && zt(Rr.rect, es), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Rr);
          const Nr = {
              light: this._lights.lights.length - 1
            },
            yr = tr.parent;
          if (yr && Qt(br, yr)) {
            const rr = pr.get(yr);
            if (rr) {
              const tr = this._exporter._nodes[rr];
              return Gt(Lr, tr), tr.extensions || (tr.extensions = {}), tr.extensions[Bs] = Nr, void Kr(null)
            }
          }
          Lr.extensions || (Lr.extensions = {}), Lr.extensions[Bs] = Nr, Kr(Lr)
        }))
      }
    }
    let ws = !1;

    function xs() {
      ws || (ws = !0, Jp.RegisterExtension(Bs, (rr => new vs(rr))))
    }
    xs();
    const gs = "KHR_materials_anisotropy";
    class cs {
      constructor(rr) {
        this.name = gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof gL) {
          if (tr.anisotropy.isEnabled && !tr.anisotropy.legacy) return tr.anisotropy.texture && pr.push(tr.anisotropy.texture), pr
        } else if (tr instanceof zL && tr.specularRoughnessAnisotropy > 0) {
          const rr = function(rr) {
            const Lr = rr.specularRoughnessAnisotropyTexture,
              tr = rr.geometryTangentTexture;
            return `${Lr&&Lr.getInternalTexture()?Lr.getInternalTexture().uniqueId:"NoStrength"}_${tr&&tr.getInternalTexture()?tr.getInternalTexture().uniqueId:"NoTangent"}`
          }(tr);
          if (this._anisoTexturesMap[rr]) pr.push(this._anisoTexturesMap[rr]);
          else {
            const Lr = await async function(rr) {
              const Lr = rr.rM(),
                tr = rr.specularRoughnessAnisotropyTexture,
                pr = rr.geometryTangentTexture;
              return tr || pr ? await Ct("AnisotropyTexture", St(pr ? bt(pr, 0) : kt(1), pr ? bt(pr, 1) : kt(0), tr ? bt(tr, 0) : kt(1)), Lr) : null
            }(tr);
            Lr && (pr.push(Lr), this._anisoTexturesMap[rr] = Lr)
          }
          return pr
        }
        return []
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          var pr;
          if (tr instanceof gL) {
            if (!tr.anisotropy.isEnabled || tr.anisotropy.legacy) return void rr(Lr);
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            const pr = this._exporter._materialExporter.getTextureInfo(tr.anisotropy.texture),
              sr = {
                anisotropyStrength: tr.anisotropy.intensity,
                anisotropyRotation: tr.anisotropy.angle,
                anisotropyTexture: pr ?? void 0
              };
            null !== sr.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[gs] = sr
          } else if (tr instanceof zL && tr.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            let sr = tr.specularRoughnessTexture;
            tr._useRoughnessFromMetallicTextureGreen && (sr = tr.baseMetalnessTexture);
            const Kr = this._anisoTexturesMap[tr.id];
            if (!sr && !Kr) {
              let pr = tr.specularRoughness,
                sr = tr.specularRoughnessAnisotropy;
              if (!tr._useGltfStyleAnisotropy) {
                const rr = function(rr, Lr) {
                  const tr = rr * rr,
                    pr = tr * Math.sqrt(2 / (1 + (1 - Lr) * (1 - Lr))),
                    sr = (1 - Lr) * pr;
                  return {
                    newBaseRoughness: Math.sqrt(sr),
                    newAnisotropyStrength: Math.min(Math.sqrt((pr - tr) / Math.max(1 - tr, 1e-4)), 1)
                  }
                }(tr.specularRoughness, tr.specularRoughnessAnisotropy);
                pr = rr.newBaseRoughness, sr = rr.newAnisotropyStrength
              }
              Lr.pbrMetallicRoughness && (Lr.pbrMetallicRoughness.roughnessFactor = pr);
              const Kr = {
                anisotropyStrength: sr,
                anisotropyRotation: tr.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Lr.extensions[gs] = Kr, rr(Lr)
            }
            const Cr = Kr ? this._exporter._materialExporter.getTextureInfo(Kr) : null,
              br = {
                anisotropyStrength: tr.specularRoughnessAnisotropy,
                anisotropyRotation: tr.geometryTangentAngle,
                anisotropyTexture: Cr || void 0,
                extensions: {}
              };
            tr._useGltfStyleAnisotropy || (Lr.extensions.KHR_materials_openpbr = {}, (pr = this._exporter._glTF).extensionsUsed || (pr.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[gs] = br
          }
          rr(Lr)
        }))
      }
    }
    let ls = !1;

    function fs() {
      ls || (ls = !0, Jp.RegisterExtension(gs, (rr => new cs(rr))))
    }
    fs();
    const us = "KHR_materials_clearcoat";

    function Hs(rr, Lr) {
      const tr = new Yr.f(Lr.name, Lr.rM());
      return tr._texture = rr, tr.coordinatesIndex = Lr.coordinatesIndex, Lr instanceof Yr.f && (tr.uOffset = Lr.uOffset, tr.vOffset = Lr.vOffset, tr.uScale = Lr.uScale, tr.vScale = Lr.vScale, tr.wAng = Lr.wAng), tr.wrapU = Lr.wrapU, tr.wrapV = Lr.wrapV, tr
    }
    class Es {
      constructor(rr) {
        this.name = us, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = rr
      }
      dispose() {
        for (const rr of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[rr].dispose()
        }
        this._mergedTexturesMap = {};
        for (const rr of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[rr].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof gL) {
          if (tr.clearCoat.isEnabled) return tr.clearCoat.texture && pr.push(tr.clearCoat.texture), !tr.clearCoat.useRoughnessFromMainTexture && tr.clearCoat.textureRoughness && pr.push(tr.clearCoat.textureRoughness), tr.clearCoat.bumpTexture && pr.push(tr.clearCoat.bumpTexture), pr
        } else if (tr instanceof zL && tr.coatWeight > 0) {
          let rr = !1;
          if (tr.coatWeightTexture ? tr.coatRoughnessTexture ? tr._useCoatRoughnessFromGreenChannel && tr.coatWeightTexture.getInternalTexture() === tr.coatRoughnessTexture.getInternalTexture() ? (pr.push(tr.coatWeightTexture), pr.push(tr.coatRoughnessTexture)) : rr = !0 : pr.push(tr.coatWeightTexture) : tr.coatRoughnessTexture && (tr._useCoatRoughnessFromGreenChannel ? pr.push(tr.coatRoughnessTexture) : rr = !0), rr) {
            const rr = function(rr) {
              const Lr = rr.coatWeightTexture,
                tr = Lr && Lr.getInternalTexture() ? Lr.getInternalTexture().uniqueId : "NoCoat",
                pr = rr.coatRoughnessTexture;
              return `${tr}_${pr&&pr.getInternalTexture()?pr.getInternalTexture().uniqueId:"NoRoughness"}`
            }(tr);
            if (!this._cachedInternalTexturesMap[rr]) {
              const Lr = await async function(rr) {
                const Lr = rr.rM(),
                  tr = rr.coatWeightTexture,
                  pr = rr.coatRoughnessTexture;
                return tr || pr ? (await Ct("CoatTexture", St(tr ? bt(tr, 0) : kt(1), pr ? bt(pr, rr._useCoatRoughnessFromGreenChannel ? 1 : 0) : kt(1)), Lr)).getInternalTexture() : null
              }(tr);
              Lr && (this._cachedInternalTexturesMap[rr] = Lr)
            }
            this._cachedInternalTexturesMap[rr] && (tr.coatWeightTexture && (this._mergedTexturesMap[tr.coatWeightTexture.uniqueId] = Hs(this._cachedInternalTexturesMap[rr], tr.coatWeightTexture), pr.push(this._mergedTexturesMap[tr.coatWeightTexture.uniqueId])), tr.coatRoughnessTexture && (this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId] = Hs(this._cachedInternalTexturesMap[rr], tr.coatRoughnessTexture), pr.push(this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId])))
          }
          return tr.geometryCoatNormalTexture && pr.push(tr.geometryCoatNormalTexture), pr
        }
        return []
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          if (tr instanceof gL) {
            if (!tr.clearCoat.isEnabled) return void rr(Lr);
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            const pr = this._exporter._materialExporter.getTextureInfo(tr.clearCoat.texture);
            let sr;
            sr = tr.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(tr.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(tr.clearCoat.textureRoughness), tr.clearCoat.isTintEnabled && lL.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${tr.name}`), tr.clearCoat.remapF0OnInterfaceChange && lL.j.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${tr.name}`);
            const Kr = this._exporter._materialExporter.getTextureInfo(tr.clearCoat.bumpTexture),
              Cr = {
                clearcoatFactor: tr.clearCoat.intensity,
                clearcoatTexture: pr ?? void 0,
                clearcoatRoughnessFactor: tr.clearCoat.roughness,
                clearcoatRoughnessTexture: sr ?? void 0,
                clearcoatNormalTexture: Kr ?? void 0
              };
            null === Cr.clearcoatTexture && null === Cr.clearcoatRoughnessTexture && null === Cr.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[us] = Cr
          } else if (tr instanceof zL) {
            if (0 == tr.coatWeight) return void rr(Lr);
            let pr, sr, Kr, Cr;
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {}, tr.coatWeightTexture && (pr = this._mergedTexturesMap[tr.coatWeightTexture.uniqueId], sr = this._exporter._materialExporter.getTextureInfo(pr)), tr.coatRoughnessTexture && (Kr = this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId], Cr = this._exporter._materialExporter.getTextureInfo(Kr)), tr.coatColorTexture && lL.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${tr.name}`);
            const br = this._exporter._materialExporter.getTextureInfo(tr.geometryCoatNormalTexture),
              kr = {
                clearcoatFactor: tr.coatWeight,
                clearcoatTexture: sr ?? void 0,
                clearcoatRoughnessFactor: tr.coatRoughness,
                clearcoatRoughnessTexture: Cr ?? void 0,
                clearcoatNormalTexture: br ?? void 0
              };
            null === kr.clearcoatTexture && null === kr.clearcoatRoughnessTexture && null === kr.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[us] = kr
          }
          rr(Lr)
        }))
      }
    }
    let Ys = !1;

    function Fs() {
      Ys || (Ys = !0, Jp.RegisterExtension(us, (rr => new Es(rr))))
    }
    Fs();
    const is = "KHR_materials_coat";

    function ns(rr) {
      const Lr = rr.coatRoughnessAnisotropyTexture,
        tr = rr.geometryCoatTangentTexture;
      return `${Lr&&Lr.getInternalTexture()?Lr.getInternalTexture().uniqueId:"NoStrength"}_${tr&&tr.getInternalTexture()?tr.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Ds(rr, Lr) {
      const tr = new Yr.f(Lr.name, Lr.rM());
      return tr._texture = rr, tr.coordinatesIndex = Lr.coordinatesIndex, Lr instanceof Yr.f && (tr.uOffset = Lr.uOffset, tr.vOffset = Lr.vOffset, tr.uScale = Lr.uScale, tr.vScale = Lr.vScale, tr.wAng = Lr.wAng), tr.wrapU = Lr.wrapU, tr.wrapV = Lr.wrapV, tr
    }
    class Ts {
      constructor(rr) {
        this.name = is, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = rr
      }
      dispose() {
        for (const rr of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[rr].dispose()
        }
        this._mergedTexturesMap = {};
        for (const rr of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[rr].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof gL) {
          if (tr.clearCoat.isEnabled) return tr.clearCoat.texture && pr.push(tr.clearCoat.texture), !tr.clearCoat.useRoughnessFromMainTexture && tr.clearCoat.textureRoughness && pr.push(tr.clearCoat.textureRoughness), tr.clearCoat.bumpTexture && pr.push(tr.clearCoat.bumpTexture), tr.clearCoat.tintTexture && pr.push(tr.clearCoat.tintTexture), pr
        } else if (tr instanceof zL && tr.coatWeight > 0) {
          let rr = !1;
          if (tr.coatWeightTexture ? tr.coatRoughnessTexture ? tr._useCoatRoughnessFromGreenChannel && tr.coatWeightTexture.getInternalTexture() === tr.coatRoughnessTexture.getInternalTexture() ? (pr.push(tr.coatWeightTexture), pr.push(tr.coatRoughnessTexture)) : rr = !0 : pr.push(tr.coatWeightTexture) : tr.coatRoughnessTexture && (tr._useCoatRoughnessFromGreenChannel ? pr.push(tr.coatRoughnessTexture) : rr = !0), rr) {
            const rr = function(rr) {
              const Lr = rr.coatWeightTexture,
                tr = Lr && Lr.getInternalTexture() ? Lr.getInternalTexture().uniqueId : "NoCoat",
                pr = rr.coatRoughnessTexture;
              return `${tr}_${pr&&pr.getInternalTexture()?pr.getInternalTexture().uniqueId:"NoRoughness"}`
            }(tr);
            if (!this._cachedInternalTexturesMap[rr]) {
              const Lr = await async function(rr) {
                const Lr = rr.rM(),
                  tr = rr.coatWeightTexture,
                  pr = rr.coatRoughnessTexture;
                return tr || pr ? (await Ct("CoatTexture", St(tr ? bt(tr, 0) : kt(1), pr ? bt(pr, rr._useCoatRoughnessFromGreenChannel ? 1 : 0) : kt(1)), Lr)).getInternalTexture() : null
              }(tr);
              Lr && (this._cachedInternalTexturesMap[rr] = Lr)
            }
            this._cachedInternalTexturesMap[rr] && (tr.coatWeightTexture && (this._mergedTexturesMap[tr.coatWeightTexture.uniqueId] = Ds(this._cachedInternalTexturesMap[rr], tr.coatWeightTexture), pr.push(this._mergedTexturesMap[tr.coatWeightTexture.uniqueId])), tr.coatRoughnessTexture && (this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId] = Ds(this._cachedInternalTexturesMap[rr], tr.coatRoughnessTexture), pr.push(this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId])))
          }
          if (tr.geometryCoatNormalTexture && pr.push(tr.geometryCoatNormalTexture), tr.coatColorTexture && pr.push(tr.coatColorTexture), tr.coatRoughnessAnisotropy > 0) {
            const rr = ns(tr);
            if (this._mergedTexturesMap[rr]) pr.push(this._mergedTexturesMap[rr]);
            else {
              const Lr = await async function(rr) {
                const Lr = rr.rM(),
                  tr = rr.coatRoughnessAnisotropyTexture,
                  pr = rr.geometryCoatTangentTexture;
                return tr || pr ? await Ct("AnisotropyTexture", St(pr ? bt(pr, 0) : kt(1), pr ? bt(pr, 1) : kt(0), tr ? bt(tr, 0) : kt(1)), Lr) : null
              }(tr);
              Lr && (pr.push(Lr), this._mergedTexturesMap[rr] = Lr)
            }
            return pr
          }
          return pr
        }
        return []
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          var pr;
          if (tr instanceof gL) {
            if (!tr.clearCoat.isEnabled) return void rr(Lr);
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            const pr = this._exporter._materialExporter.getTextureInfo(tr.clearCoat.texture);
            let sr, Kr;
            sr = tr.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(tr.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(tr.clearCoat.textureRoughness), tr.clearCoat.isTintEnabled && (Kr = this._exporter._materialExporter.getTextureInfo(tr.clearCoat.tintTexture));
            const Cr = this._exporter._materialExporter.getTextureInfo(tr.clearCoat.bumpTexture),
              br = tr.clearCoat.indexOfRefraction,
              kr = {
                coatFactor: tr.clearCoat.intensity,
                coatTexture: pr ?? void 0,
                coatRoughnessFactor: tr.clearCoat.roughness,
                coatRoughnessTexture: sr ?? void 0,
                coatNormalTexture: Cr ?? void 0,
                coatColorFactor: tr.clearCoat.tintColor.VKr(),
                coatColorTexture: Kr ?? void 0,
                coatIor: 1.5 !== br ? br : void 0
              };
            null === kr.coatTexture && null === kr.coatRoughnessTexture && null === kr.coatRoughnessTexture && null === kr.coatColorTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[is] = kr
          } else if (tr instanceof zL) {
            if (0 == tr.coatWeight) return void rr(Lr);
            let sr, Kr, Cr, br;
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {}, tr.coatWeightTexture && (sr = this._mergedTexturesMap[tr.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[tr.coatWeightTexture.uniqueId] : tr.coatWeightTexture, Kr = this._exporter._materialExporter.getTextureInfo(sr)), tr.coatRoughnessTexture && (Cr = this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[tr.coatRoughnessTexture.uniqueId] : tr.coatRoughnessTexture, br = this._exporter._materialExporter.getTextureInfo(Cr));
            const kr = this._exporter._materialExporter.getTextureInfo(tr.geometryCoatNormalTexture),
              Sr = this._exporter._materialExporter.getTextureInfo(tr.coatColorTexture),
              Rr = tr.coatIor,
              Nr = tr.coatDarkening,
              yr = tr.coatRoughnessTexture,
              qr = ns(tr),
              Br = this._mergedTexturesMap[qr];
            let ar, er = 0,
              Zr = 0;
            if (tr.coatRoughnessAnisotropy > 0) {
              if (yr || Br) {
                const rr = Br ? this._exporter._materialExporter.getTextureInfo(Br) : null;
                er = tr.coatRoughnessAnisotropy, Zr = tr.geometryCoatTangentAngle, ar = rr || void 0
              } else {
                let rr = tr.coatRoughness,
                  pr = tr.coatRoughnessAnisotropy;
                if (!tr._useGltfStyleAnisotropy) {
                  const Lr = function(rr, Lr) {
                    const tr = rr * rr,
                      pr = tr * Math.sqrt(2 / (1 + (1 - Lr) * (1 - Lr))),
                      sr = (1 - Lr) * pr;
                    return {
                      newBaseRoughness: Math.sqrt(sr),
                      newAnisotropyStrength: Math.min(Math.sqrt((pr - tr) / Math.max(1 - tr, 1e-4)), 1)
                    }
                  }(tr.coatRoughness, tr.coatRoughnessAnisotropy);
                  rr = Lr.newBaseRoughness, pr = Lr.newAnisotropyStrength
                }
                Lr.pbrMetallicRoughness && (Lr.pbrMetallicRoughness.roughnessFactor = rr), er = pr, Zr = tr.geometryCoatTangentAngle + .5 * Math.PI, ar = void 0
              }
              tr._useGltfStyleAnisotropy || (Lr.extensions.KHR_materials_openpbr = {}, (pr = this._exporter._glTF).extensionsUsed || (pr.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const vr = {
              coatFactor: tr.coatWeight,
              coatTexture: Kr ?? void 0,
              coatRoughnessFactor: tr.coatRoughness,
              coatRoughnessTexture: br ?? void 0,
              coatNormalTexture: kr ?? void 0,
              coatColorFactor: tr.coatColor.VKr(),
              coatColorTexture: Sr ?? void 0,
              coatIor: 1.5 !== Rr ? Rr : void 0,
              coatDarkeningFactor: 1 !== Nr ? Nr : void 0,
              coatAnisotropyRotation: Zr,
              coatAnisotropyStrength: er,
              coatAnisotropyTexture: ar
            };
            null === vr.coatTexture && null === vr.coatRoughnessTexture && null === vr.coatRoughnessTexture && null === vr.coatAnisotropyTexture && null === vr.coatColorTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[is] = vr
          }
          rr(Lr)
        }))
      }
    }
    let Ws = !1;

    function Ps() {
      Ws || (Ws = !0, Jp.RegisterExtension(is, (rr => new Ts(rr))))
    }
    Ps();
    let os = (() => {
      var rr, Lr, tr, pr, sr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, Hr, Er, Yr, Fr, ir, nr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, hr, mr, Gr, Qr, Vr, zr, Ur, rL, LL, tL, pL, sL, KL, CL, bL, kL, SL, RL, NL, yL, qL, BL, aL, eL, ZL, vL, wL;
      let xL, jL, lL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, OL, AL, dL, IL, XL, ML, hL, mL, GL, QL, VL, zL, UL, rt, Lt, tt, pt, st, Kt, Ct, bt, kt, St, Rt, Nt, yt, qt, Bt, et, Zt, vt, wt, xt, jt, gt, ct, lt, ft, ut, Ht, Et, Yt, Ft, it, nt, Dt, Tt, Jt, Wt, Pt, ot, Ot = gL,
        At = [],
        dt = [],
        It = [],
        Xt = [],
        Mt = [],
        ht = [],
        mt = [],
        Gt = [],
        Qt = [],
        Vt = [],
        zt = [],
        Ut = [],
        rp = [],
        Lp = [],
        tp = [],
        pp = [],
        sp = [],
        Kp = [],
        Cp = [],
        bp = [],
        kp = [],
        Sp = [],
        Rp = [],
        Np = [],
        yp = [],
        qp = [],
        Bp = [],
        ap = [],
        ep = [],
        Zp = [],
        vp = [],
        wp = [],
        xp = [],
        jp = [],
        gp = [],
        cp = [],
        lp = [],
        fp = [],
        Hp = [],
        Ep = [],
        Yp = [],
        Fp = [],
        ip = [],
        np = [],
        Dp = [],
        Tp = [],
        Jp = [],
        Wp = [],
        Pp = [],
        op = [],
        Op = [],
        Ap = [],
        dp = [],
        Ip = [],
        Xp = [],
        Mp = [],
        hp = [],
        mp = [],
        Gp = [],
        Qp = [],
        Vp = [],
        zp = [],
        Up = [],
        rs = [],
        Ls = [],
        ts = [],
        ps = [],
        ss = [],
        Ks = [],
        Cs = [],
        bs = [],
        ks = [],
        Ss = [],
        Rs = [],
        Ns = [],
        ys = [],
        qs = [],
        Bs = [],
        as = [],
        es = [],
        Zs = [],
        vs = [],
        ws = [],
        xs = [],
        gs = [],
        cs = [],
        ls = [],
        fs = [],
        us = [],
        Hs = [],
        Es = [],
        Ys = [],
        Fs = [],
        is = [],
        ns = [],
        Ds = [],
        Ts = [],
        Ws = [],
        Ps = [],
        os = [],
        Os = [],
        As = [],
        ds = [],
        Is = [],
        Xs = [],
        Ms = [],
        hs = [],
        ms = [],
        Gs = [],
        Qs = [],
        Vs = [],
        zs = [],
        Us = [],
        rK = [],
        LK = [],
        tK = [],
        pK = [],
        sK = [],
        KK = [],
        CK = [],
        bK = [],
        kK = [],
        SK = [],
        RK = [],
        NK = [],
        yK = [],
        qK = [],
        BK = [],
        aK = [],
        eK = [],
        ZK = [],
        vK = [],
        wK = [];
      return rr = class extends Ot {
        get directIntensity() {
          return (0, fr.c)(this, Lr, "f")
        }
        set directIntensity(rr) {
          (0, fr.g)(this, Lr, rr, "f")
        }
        get emissiveIntensity() {
          return (0, fr.c)(this, tr, "f")
        }
        set emissiveIntensity(rr) {
          (0, fr.g)(this, tr, rr, "f")
        }
        get environmentIntensity() {
          return (0, fr.c)(this, pr, "f")
        }
        set environmentIntensity(rr) {
          (0, fr.g)(this, pr, rr, "f")
        }
        get specularIntensity() {
          return (0, fr.c)(this, sr, "f")
        }
        set specularIntensity(rr) {
          (0, fr.g)(this, sr, rr, "f")
        }
        get disableBumpMap() {
          return (0, fr.c)(this, Cr, "f")
        }
        set disableBumpMap(rr) {
          (0, fr.g)(this, Cr, rr, "f")
        }
        get albedoTexture() {
          return (0, fr.c)(this, br, "f")
        }
        set albedoTexture(rr) {
          (0, fr.g)(this, br, rr, "f")
        }
        get baseWeightTexture() {
          return (0, fr.c)(this, kr, "f")
        }
        set baseWeightTexture(rr) {
          (0, fr.g)(this, kr, rr, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, fr.c)(this, Sr, "f")
        }
        set baseDiffuseRoughnessTexture(rr) {
          (0, fr.g)(this, Sr, rr, "f")
        }
        get ambientTexture() {
          return (0, fr.c)(this, Rr, "f")
        }
        set ambientTexture(rr) {
          (0, fr.g)(this, Rr, rr, "f")
        }
        get ambientTextureStrength() {
          return (0, fr.c)(this, Nr, "f")
        }
        set ambientTextureStrength(rr) {
          (0, fr.g)(this, Nr, rr, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, fr.c)(this, yr, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(rr) {
          (0, fr.g)(this, yr, rr, "f")
        }
        get opacityTexture() {
          return (0, fr.c)(this, qr, "f")
        }
        set opacityTexture(rr) {
          (0, fr.g)(this, qr, rr, "f")
        }
        get reflectionTexture() {
          return (0, fr.c)(this, Br, "f")
        }
        set reflectionTexture(rr) {
          (0, fr.g)(this, Br, rr, "f")
        }
        get emissiveTexture() {
          return (0, fr.c)(this, ar, "f")
        }
        set emissiveTexture(rr) {
          (0, fr.g)(this, ar, rr, "f")
        }
        get reflectivityTexture() {
          return (0, fr.c)(this, er, "f")
        }
        set reflectivityTexture(rr) {
          (0, fr.g)(this, er, rr, "f")
        }
        get metallicTexture() {
          return (0, fr.c)(this, Zr, "f")
        }
        set metallicTexture(rr) {
          (0, fr.g)(this, Zr, rr, "f")
        }
        get metallic() {
          return (0, fr.c)(this, vr, "f")
        }
        set metallic(rr) {
          (0, fr.g)(this, vr, rr, "f")
        }
        get roughness() {
          return (0, fr.c)(this, wr, "f")
        }
        set roughness(rr) {
          (0, fr.g)(this, wr, rr, "f")
        }
        get metallicF0Factor() {
          return (0, fr.c)(this, xr, "f")
        }
        set metallicF0Factor(rr) {
          (0, fr.g)(this, xr, rr, "f")
        }
        get metallicReflectanceColor() {
          return (0, fr.c)(this, jr, "f")
        }
        set metallicReflectanceColor(rr) {
          (0, fr.g)(this, jr, rr, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, fr.c)(this, gr, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(rr) {
          (0, fr.g)(this, gr, rr, "f")
        }
        get metallicReflectanceTexture() {
          return (0, fr.c)(this, cr, "f")
        }
        set metallicReflectanceTexture(rr) {
          (0, fr.g)(this, cr, rr, "f")
        }
        get reflectanceTexture() {
          return (0, fr.c)(this, lr, "f")
        }
        set reflectanceTexture(rr) {
          (0, fr.g)(this, lr, rr, "f")
        }
        get microSurfaceTexture() {
          return (0, fr.c)(this, Hr, "f")
        }
        set microSurfaceTexture(rr) {
          (0, fr.g)(this, Hr, rr, "f")
        }
        get bumpTexture() {
          return (0, fr.c)(this, Er, "f")
        }
        set bumpTexture(rr) {
          (0, fr.g)(this, Er, rr, "f")
        }
        get lightmapTexture() {
          return (0, fr.c)(this, Yr, "f")
        }
        set lightmapTexture(rr) {
          (0, fr.g)(this, Yr, rr, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(rr) {
          this.subSurface.refractionTexture = rr, rr ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, fr.c)(this, Fr, "f")
        }
        set ambientColor(rr) {
          (0, fr.g)(this, Fr, rr, "f")
        }
        get albedoColor() {
          return (0, fr.c)(this, ir, "f")
        }
        set albedoColor(rr) {
          (0, fr.g)(this, ir, rr, "f")
        }
        get baseWeight() {
          return (0, fr.c)(this, nr, "f")
        }
        set baseWeight(rr) {
          (0, fr.g)(this, nr, rr, "f")
        }
        get baseDiffuseRoughness() {
          return (0, fr.c)(this, Tr, "f")
        }
        set baseDiffuseRoughness(rr) {
          (0, fr.g)(this, Tr, rr, "f")
        }
        get reflectivityColor() {
          return (0, fr.c)(this, Jr, "f")
        }
        set reflectivityColor(rr) {
          (0, fr.g)(this, Jr, rr, "f")
        }
        get reflectionColor() {
          return (0, fr.c)(this, Wr, "f")
        }
        set reflectionColor(rr) {
          (0, fr.g)(this, Wr, rr, "f")
        }
        get emissiveColor() {
          return (0, fr.c)(this, Pr, "f")
        }
        set emissiveColor(rr) {
          (0, fr.g)(this, Pr, rr, "f")
        }
        get microSurface() {
          return (0, fr.c)(this, or, "f")
        }
        set microSurface(rr) {
          (0, fr.g)(this, or, rr, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(rr) {
          this.subSurface.indexOfRefraction = rr
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(rr) {
          this.subSurface.invertRefractionY = rr
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(rr) {
          this.subSurface.linkRefractionWithTransparency = rr, rr && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, fr.c)(this, Or, "f")
        }
        set useLightmapAsShadowmap(rr) {
          (0, fr.g)(this, Or, rr, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, fr.c)(this, Ar, "f")
        }
        set useAlphaFromAlbedoTexture(rr) {
          (0, fr.g)(this, Ar, rr, "f")
        }
        get forceAlphaTest() {
          return (0, fr.c)(this, dr, "f")
        }
        set forceAlphaTest(rr) {
          (0, fr.g)(this, dr, rr, "f")
        }
        get alphaCutOff() {
          return (0, fr.c)(this, Ir, "f")
        }
        set alphaCutOff(rr) {
          (0, fr.g)(this, Ir, rr, "f")
        }
        get useSpecularOverAlpha() {
          return (0, fr.c)(this, Xr, "f")
        }
        set useSpecularOverAlpha(rr) {
          (0, fr.g)(this, Xr, rr, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, fr.c)(this, hr, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(rr) {
          (0, fr.g)(this, hr, rr, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, fr.c)(this, mr, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(rr) {
          (0, fr.g)(this, mr, rr, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, fr.c)(this, Gr, "f")
        }
        set useRoughnessFromMetallicTextureGreen(rr) {
          (0, fr.g)(this, Gr, rr, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, fr.c)(this, Qr, "f")
        }
        set useMetallnessFromMetallicTextureBlue(rr) {
          (0, fr.g)(this, Qr, rr, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, fr.c)(this, Vr, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(rr) {
          (0, fr.g)(this, Vr, rr, "f")
        }
        get useAmbientInGrayScale() {
          return (0, fr.c)(this, zr, "f")
        }
        set useAmbientInGrayScale(rr) {
          (0, fr.g)(this, zr, rr, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, fr.c)(this, Ur, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(rr) {
          (0, fr.g)(this, Ur, rr, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === gL.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(rr) {
          rr !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = rr ? gL.LIGHTFALLOFF_PHYSICAL : gL.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === gL.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(rr) {
          rr !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = rr ? gL.LIGHTFALLOFF_GLTF : gL.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, fr.c)(this, rL, "f")
        }
        set useRadianceOverAlpha(rr) {
          (0, fr.g)(this, rL, rr, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, fr.c)(this, LL, "f")
        }
        set useObjectSpaceNormalMap(rr) {
          (0, fr.g)(this, LL, rr, "f")
        }
        get useParallax() {
          return (0, fr.c)(this, tL, "f")
        }
        set useParallax(rr) {
          (0, fr.g)(this, tL, rr, "f")
        }
        get useParallaxOcclusion() {
          return (0, fr.c)(this, pL, "f")
        }
        set useParallaxOcclusion(rr) {
          (0, fr.g)(this, pL, rr, "f")
        }
        get parallaxScaleBias() {
          return (0, fr.c)(this, sL, "f")
        }
        set parallaxScaleBias(rr) {
          (0, fr.g)(this, sL, rr, "f")
        }
        get disableLighting() {
          return (0, fr.c)(this, KL, "f")
        }
        set disableLighting(rr) {
          (0, fr.g)(this, KL, rr, "f")
        }
        get forceIrradianceInFragment() {
          return (0, fr.c)(this, CL, "f")
        }
        set forceIrradianceInFragment(rr) {
          (0, fr.g)(this, CL, rr, "f")
        }
        get maxSimultaneousLights() {
          return (0, fr.c)(this, bL, "f")
        }
        set maxSimultaneousLights(rr) {
          (0, fr.g)(this, bL, rr, "f")
        }
        get invertNormalMapX() {
          return (0, fr.c)(this, kL, "f")
        }
        set invertNormalMapX(rr) {
          (0, fr.g)(this, kL, rr, "f")
        }
        get invertNormalMapY() {
          return (0, fr.c)(this, SL, "f")
        }
        set invertNormalMapY(rr) {
          (0, fr.g)(this, SL, rr, "f")
        }
        get twoSidedLighting() {
          return (0, fr.c)(this, RL, "f")
        }
        set twoSidedLighting(rr) {
          (0, fr.g)(this, RL, rr, "f")
        }
        get useAlphaFresnel() {
          return (0, fr.c)(this, NL, "f")
        }
        set useAlphaFresnel(rr) {
          (0, fr.g)(this, NL, rr, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, fr.c)(this, yL, "f")
        }
        set useLinearAlphaFresnel(rr) {
          (0, fr.g)(this, yL, rr, "f")
        }
        get environmentBRDFTexture() {
          return (0, fr.c)(this, qL, "f")
        }
        set environmentBRDFTexture(rr) {
          (0, fr.g)(this, qL, rr, "f")
        }
        get forceNormalForward() {
          return (0, fr.c)(this, BL, "f")
        }
        set forceNormalForward(rr) {
          (0, fr.g)(this, BL, rr, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, fr.c)(this, aL, "f")
        }
        set enableSpecularAntiAliasing(rr) {
          (0, fr.g)(this, aL, rr, "f")
        }
        get useHorizonOcclusion() {
          return (0, fr.c)(this, eL, "f")
        }
        set useHorizonOcclusion(rr) {
          (0, fr.g)(this, eL, rr, "f")
        }
        get useRadianceOcclusion() {
          return (0, fr.c)(this, ZL, "f")
        }
        set useRadianceOcclusion(rr) {
          (0, fr.g)(this, ZL, rr, "f")
        }
        get unlit() {
          return (0, fr.c)(this, vL, "f")
        }
        set unlit(rr) {
          (0, fr.g)(this, vL, rr, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, fr.c)(this, wL, "f")
        }
        set applyDecalMapAfterDetailMap(rr) {
          (0, fr.g)(this, wL, rr, "f")
        }
        constructor(Kr, ur) {
          super(Kr, ur, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Lr.set(this, ((0, fr.j)(this, At), (0, fr.j)(this, dt, 1))), tr.set(this, ((0, fr.j)(this, It), (0, fr.j)(this, Xt, 1))), pr.set(this, ((0, fr.j)(this, Mt), (0, fr.j)(this, ht, 1))), sr.set(this, ((0, fr.j)(this, mt), (0, fr.j)(this, Gt, 1))), Cr.set(this, ((0, fr.j)(this, Qt), (0, fr.j)(this, Vt, !1))), br.set(this, ((0, fr.j)(this, zt), (0, fr.j)(this, Ut, void 0))), kr.set(this, ((0, fr.j)(this, rp), (0, fr.j)(this, Lp, void 0))), Sr.set(this, ((0, fr.j)(this, tp), (0, fr.j)(this, pp, void 0))), Rr.set(this, ((0, fr.j)(this, sp), (0, fr.j)(this, Kp, void 0))), Nr.set(this, ((0, fr.j)(this, Cp), (0, fr.j)(this, bp, 1))), yr.set(this, ((0, fr.j)(this, kp), (0, fr.j)(this, Sp, rr.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), qr.set(this, ((0, fr.j)(this, Rp), (0, fr.j)(this, Np, void 0))), Br.set(this, ((0, fr.j)(this, yp), (0, fr.j)(this, qp, void 0))), ar.set(this, ((0, fr.j)(this, Bp), (0, fr.j)(this, ap, void 0))), er.set(this, ((0, fr.j)(this, ep), (0, fr.j)(this, Zp, void 0))), Zr.set(this, ((0, fr.j)(this, vp), (0, fr.j)(this, wp, void 0))), vr.set(this, ((0, fr.j)(this, xp), (0, fr.j)(this, jp, void 0))), wr.set(this, ((0, fr.j)(this, gp), (0, fr.j)(this, cp, void 0))), xr.set(this, ((0, fr.j)(this, lp), (0, fr.j)(this, fp, 1))), jr.set(this, ((0, fr.j)(this, Hp), (0, fr.j)(this, Ep, Mr.d.White()))), gr.set(this, ((0, fr.j)(this, Yp), (0, fr.j)(this, Fp, !1))), cr.set(this, ((0, fr.j)(this, ip), (0, fr.j)(this, np, void 0))), lr.set(this, ((0, fr.j)(this, Dp), (0, fr.j)(this, Tp, void 0))), Hr.set(this, ((0, fr.j)(this, Jp), (0, fr.j)(this, Wp, void 0))), Er.set(this, ((0, fr.j)(this, Pp), (0, fr.j)(this, op, void 0))), Yr.set(this, ((0, fr.j)(this, Op), (0, fr.j)(this, Ap, void 0))), Fr.set(this, ((0, fr.j)(this, dp), (0, fr.j)(this, Ip, new Mr.d(0, 0, 0)))), ir.set(this, ((0, fr.j)(this, Xp), (0, fr.j)(this, Mp, new Mr.d(1, 1, 1)))), nr.set(this, ((0, fr.j)(this, hp), (0, fr.j)(this, mp, 1))), Tr.set(this, ((0, fr.j)(this, Gp), (0, fr.j)(this, Qp, void 0))), Jr.set(this, ((0, fr.j)(this, Vp), (0, fr.j)(this, zp, new Mr.d(1, 1, 1)))), Wr.set(this, ((0, fr.j)(this, Up), (0, fr.j)(this, rs, new Mr.d(1, 1, 1)))), Pr.set(this, ((0, fr.j)(this, Ls), (0, fr.j)(this, ts, new Mr.d(0, 0, 0)))), or.set(this, ((0, fr.j)(this, ps), (0, fr.j)(this, ss, 1))), Or.set(this, ((0, fr.j)(this, Ks), (0, fr.j)(this, Cs, !1))), Ar.set(this, ((0, fr.j)(this, bs), (0, fr.j)(this, ks, !1))), dr.set(this, ((0, fr.j)(this, Ss), (0, fr.j)(this, Rs, !1))), Ir.set(this, ((0, fr.j)(this, Ns), (0, fr.j)(this, ys, .4))), Xr.set(this, ((0, fr.j)(this, qs), (0, fr.j)(this, Bs, !0))), hr.set(this, ((0, fr.j)(this, as), (0, fr.j)(this, es, !1))), mr.set(this, ((0, fr.j)(this, Zs), (0, fr.j)(this, vs, !0))), Gr.set(this, ((0, fr.j)(this, ws), (0, fr.j)(this, xs, !1))), Qr.set(this, ((0, fr.j)(this, gs), (0, fr.j)(this, cs, !1))), Vr.set(this, ((0, fr.j)(this, ls), (0, fr.j)(this, fs, !1))), zr.set(this, ((0, fr.j)(this, us), (0, fr.j)(this, Hs, !1))), Ur.set(this, ((0, fr.j)(this, Es), (0, fr.j)(this, Ys, !1))), rL.set(this, ((0, fr.j)(this, Fs), (0, fr.j)(this, is, !0))), LL.set(this, ((0, fr.j)(this, ns), (0, fr.j)(this, Ds, !1))), tL.set(this, ((0, fr.j)(this, Ts), (0, fr.j)(this, Ws, !1))), pL.set(this, ((0, fr.j)(this, Ps), (0, fr.j)(this, os, !1))), sL.set(this, ((0, fr.j)(this, Os), (0, fr.j)(this, As, .05))), KL.set(this, ((0, fr.j)(this, ds), (0, fr.j)(this, Is, !1))), CL.set(this, ((0, fr.j)(this, Xs), (0, fr.j)(this, Ms, !1))), bL.set(this, ((0, fr.j)(this, hs), (0, fr.j)(this, ms, 4))), kL.set(this, ((0, fr.j)(this, Gs), (0, fr.j)(this, Qs, !1))), SL.set(this, ((0, fr.j)(this, Vs), (0, fr.j)(this, zs, !1))), RL.set(this, ((0, fr.j)(this, Us), (0, fr.j)(this, rK, !1))), NL.set(this, ((0, fr.j)(this, LK), (0, fr.j)(this, tK, !1))), yL.set(this, ((0, fr.j)(this, pK), (0, fr.j)(this, sK, !1))), qL.set(this, ((0, fr.j)(this, KK), (0, fr.j)(this, CK, null))), BL.set(this, ((0, fr.j)(this, bK), (0, fr.j)(this, kK, !1))), aL.set(this, ((0, fr.j)(this, SK), (0, fr.j)(this, RK, !1))), eL.set(this, ((0, fr.j)(this, NK), (0, fr.j)(this, yK, !0))), ZL.set(this, ((0, fr.j)(this, qK), (0, fr.j)(this, BK, !0))), vL.set(this, ((0, fr.j)(this, aK), (0, fr.j)(this, eK, !1))), wL.set(this, ((0, fr.j)(this, ZK), (0, fr.j)(this, vK, !1))), (0, fr.j)(this, wK), this._environmentBRDFTexture = Dr(this.rM())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Lr) {
          let tr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sr = cL.e.Clone((() => new rr(Lr, this.rM())), this, {
            cloneTexturesOnlyOnce: tr
          });
          return sr.id = Lr, sr.name = Lr, this.stencil.copyTo(sr.stencil), this._clonePlugins(sr, pr), sr
        }
        serialize() {
          const rr = super.serialize();
          return rr.customType = "BABYLON.PBRMaterial", rr
        }
        static Parse(Lr, tr, pr) {
          const sr = cL.e.Parse((() => new rr(Lr.name, tr)), Lr, tr, pr);
          return Lr.stencil && sr.stencil.parse(Lr.stencil, tr, pr), Kr.c._ParsePlugins(Lr, sr, tr, pr), Lr.clearCoat && sr.clearCoat.parse(Lr.clearCoat, tr, pr), Lr.anisotropy && sr.anisotropy.parse(Lr.anisotropy, tr, pr), Lr.brdf && sr.brdf.parse(Lr.brdf, tr, pr), Lr.sheen && sr.sheen.parse(Lr.sheen, tr, pr), Lr.subSurface && sr.subSurface.parse(Lr.subSurface, tr, pr), Lr.iridescence && sr.iridescence.parse(Lr.iridescence, tr, pr), sr
        }
      }, Lr = new WeakMap, tr = new WeakMap, pr = new WeakMap, sr = new WeakMap, Cr = new WeakMap, br = new WeakMap, kr = new WeakMap, Sr = new WeakMap, Rr = new WeakMap, Nr = new WeakMap, yr = new WeakMap, qr = new WeakMap, Br = new WeakMap, ar = new WeakMap, er = new WeakMap, Zr = new WeakMap, vr = new WeakMap, wr = new WeakMap, xr = new WeakMap, jr = new WeakMap, gr = new WeakMap, cr = new WeakMap, lr = new WeakMap, Hr = new WeakMap, Er = new WeakMap, Yr = new WeakMap, Fr = new WeakMap, ir = new WeakMap, nr = new WeakMap, Tr = new WeakMap, Jr = new WeakMap, Wr = new WeakMap, Pr = new WeakMap, or = new WeakMap, Or = new WeakMap, Ar = new WeakMap, dr = new WeakMap, Ir = new WeakMap, Xr = new WeakMap, hr = new WeakMap, mr = new WeakMap, Gr = new WeakMap, Qr = new WeakMap, Vr = new WeakMap, zr = new WeakMap, Ur = new WeakMap, rL = new WeakMap, LL = new WeakMap, tL = new WeakMap, pL = new WeakMap, sL = new WeakMap, KL = new WeakMap, CL = new WeakMap, bL = new WeakMap, kL = new WeakMap, SL = new WeakMap, RL = new WeakMap, NL = new WeakMap, yL = new WeakMap, qL = new WeakMap, BL = new WeakMap, aL = new WeakMap, eL = new WeakMap, ZL = new WeakMap, vL = new WeakMap, wL = new WeakMap, (() => {
        const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ot[Symbol.metadata] ?? null) : void 0;
        xL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], jL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], lL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], fL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], uL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], HL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], EL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], YL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], FL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], iL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], nL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], DL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], TL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], JL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], WL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], PL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], oL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], OL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], AL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], dL = [(0, ur.o)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], IL = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], XL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ML = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], hL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], mL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], GL = [(0, ur.H)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty", null)], QL = [(0, ur.o)("ambient"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], VL = [(0, ur.o)("albedo"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], zL = [(0, ur.T)("baseWeight"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], UL = [(0, ur.T)("baseDiffuseRoughness"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], rt = [(0, ur.o)("reflectivity"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Lt = [(0, ur.o)("reflection"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], tt = [(0, ur.o)("emissive"), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], pt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], st = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Kt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ct = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], bt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesAndMiscDirty")], kt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], St = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Nt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], qt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Bt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], et = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Zt = [(0, ur.T)()], vt = [(0, ur.T)()], wt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], xt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], jt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], gt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ct = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], lt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsLightsDirty")], ft = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], ut = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsLightsDirty")], Ht = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Et = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Yt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Ft = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], it = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], nt = [(0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Dt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Tt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Jt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Wt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsTexturesDirty")], Pt = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], ot = [(0, ur.T)(), (0, ur.h)("_markAllSubMeshesAsMiscDirty")], (0, fr.h)(rr, null, xL, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "directIntensity" in rr,
            get: rr => rr.directIntensity,
            set: (rr, Lr) => {
              rr.directIntensity = Lr
            }
          },
          metadata: Lr
        }, dt, It), (0, fr.h)(rr, null, jL, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "emissiveIntensity" in rr,
            get: rr => rr.emissiveIntensity,
            set: (rr, Lr) => {
              rr.emissiveIntensity = Lr
            }
          },
          metadata: Lr
        }, Xt, Mt), (0, fr.h)(rr, null, lL, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "environmentIntensity" in rr,
            get: rr => rr.environmentIntensity,
            set: (rr, Lr) => {
              rr.environmentIntensity = Lr
            }
          },
          metadata: Lr
        }, ht, mt), (0, fr.h)(rr, null, fL, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: rr => "specularIntensity" in rr,
            get: rr => rr.specularIntensity,
            set: (rr, Lr) => {
              rr.specularIntensity = Lr
            }
          },
          metadata: Lr
        }, Gt, Qt), (0, fr.h)(rr, null, uL, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: rr => "disableBumpMap" in rr,
            get: rr => rr.disableBumpMap,
            set: (rr, Lr) => {
              rr.disableBumpMap = Lr
            }
          },
          metadata: Lr
        }, Vt, zt), (0, fr.h)(rr, null, HL, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "albedoTexture" in rr,
            get: rr => rr.albedoTexture,
            set: (rr, Lr) => {
              rr.albedoTexture = Lr
            }
          },
          metadata: Lr
        }, Ut, rp), (0, fr.h)(rr, null, EL, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "baseWeightTexture" in rr,
            get: rr => rr.baseWeightTexture,
            set: (rr, Lr) => {
              rr.baseWeightTexture = Lr
            }
          },
          metadata: Lr
        }, Lp, tp), (0, fr.h)(rr, null, YL, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "baseDiffuseRoughnessTexture" in rr,
            get: rr => rr.baseDiffuseRoughnessTexture,
            set: (rr, Lr) => {
              rr.baseDiffuseRoughnessTexture = Lr
            }
          },
          metadata: Lr
        }, pp, sp), (0, fr.h)(rr, null, FL, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "ambientTexture" in rr,
            get: rr => rr.ambientTexture,
            set: (rr, Lr) => {
              rr.ambientTexture = Lr
            }
          },
          metadata: Lr
        }, Kp, Cp), (0, fr.h)(rr, null, iL, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: rr => "ambientTextureStrength" in rr,
            get: rr => rr.ambientTextureStrength,
            set: (rr, Lr) => {
              rr.ambientTextureStrength = Lr
            }
          },
          metadata: Lr
        }, bp, kp), (0, fr.h)(rr, null, nL, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: rr => "ambientTextureImpactOnAnalyticalLights" in rr,
            get: rr => rr.ambientTextureImpactOnAnalyticalLights,
            set: (rr, Lr) => {
              rr.ambientTextureImpactOnAnalyticalLights = Lr
            }
          },
          metadata: Lr
        }, Sp, Rp), (0, fr.h)(rr, null, DL, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "opacityTexture" in rr,
            get: rr => rr.opacityTexture,
            set: (rr, Lr) => {
              rr.opacityTexture = Lr
            }
          },
          metadata: Lr
        }, Np, yp), (0, fr.h)(rr, null, TL, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "reflectionTexture" in rr,
            get: rr => rr.reflectionTexture,
            set: (rr, Lr) => {
              rr.reflectionTexture = Lr
            }
          },
          metadata: Lr
        }, qp, Bp), (0, fr.h)(rr, null, JL, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "emissiveTexture" in rr,
            get: rr => rr.emissiveTexture,
            set: (rr, Lr) => {
              rr.emissiveTexture = Lr
            }
          },
          metadata: Lr
        }, ap, ep), (0, fr.h)(rr, null, WL, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "reflectivityTexture" in rr,
            get: rr => rr.reflectivityTexture,
            set: (rr, Lr) => {
              rr.reflectivityTexture = Lr
            }
          },
          metadata: Lr
        }, Zp, vp), (0, fr.h)(rr, null, PL, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "metallicTexture" in rr,
            get: rr => rr.metallicTexture,
            set: (rr, Lr) => {
              rr.metallicTexture = Lr
            }
          },
          metadata: Lr
        }, wp, xp), (0, fr.h)(rr, null, oL, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: rr => "metallic" in rr,
            get: rr => rr.metallic,
            set: (rr, Lr) => {
              rr.metallic = Lr
            }
          },
          metadata: Lr
        }, jp, gp), (0, fr.h)(rr, null, OL, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: rr => "roughness" in rr,
            get: rr => rr.roughness,
            set: (rr, Lr) => {
              rr.roughness = Lr
            }
          },
          metadata: Lr
        }, cp, lp), (0, fr.h)(rr, null, AL, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: rr => "metallicF0Factor" in rr,
            get: rr => rr.metallicF0Factor,
            set: (rr, Lr) => {
              rr.metallicF0Factor = Lr
            }
          },
          metadata: Lr
        }, fp, Hp), (0, fr.h)(rr, null, dL, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "metallicReflectanceColor" in rr,
            get: rr => rr.metallicReflectanceColor,
            set: (rr, Lr) => {
              rr.metallicReflectanceColor = Lr
            }
          },
          metadata: Lr
        }, Ep, Yp), (0, fr.h)(rr, null, IL, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "useOnlyMetallicFromMetallicReflectanceTexture" in rr,
            get: rr => rr.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (rr, Lr) => {
              rr.useOnlyMetallicFromMetallicReflectanceTexture = Lr
            }
          },
          metadata: Lr
        }, Fp, ip), (0, fr.h)(rr, null, XL, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "metallicReflectanceTexture" in rr,
            get: rr => rr.metallicReflectanceTexture,
            set: (rr, Lr) => {
              rr.metallicReflectanceTexture = Lr
            }
          },
          metadata: Lr
        }, np, Dp), (0, fr.h)(rr, null, ML, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "reflectanceTexture" in rr,
            get: rr => rr.reflectanceTexture,
            set: (rr, Lr) => {
              rr.reflectanceTexture = Lr
            }
          },
          metadata: Lr
        }, Tp, Jp), (0, fr.h)(rr, null, hL, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "microSurfaceTexture" in rr,
            get: rr => rr.microSurfaceTexture,
            set: (rr, Lr) => {
              rr.microSurfaceTexture = Lr
            }
          },
          metadata: Lr
        }, Wp, Pp), (0, fr.h)(rr, null, mL, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "bumpTexture" in rr,
            get: rr => rr.bumpTexture,
            set: (rr, Lr) => {
              rr.bumpTexture = Lr
            }
          },
          metadata: Lr
        }, op, Op), (0, fr.h)(rr, null, GL, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "lightmapTexture" in rr,
            get: rr => rr.lightmapTexture,
            set: (rr, Lr) => {
              rr.lightmapTexture = Lr
            }
          },
          metadata: Lr
        }, Ap, dp), (0, fr.h)(rr, null, QL, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "ambientColor" in rr,
            get: rr => rr.ambientColor,
            set: (rr, Lr) => {
              rr.ambientColor = Lr
            }
          },
          metadata: Lr
        }, Ip, Xp), (0, fr.h)(rr, null, VL, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "albedoColor" in rr,
            get: rr => rr.albedoColor,
            set: (rr, Lr) => {
              rr.albedoColor = Lr
            }
          },
          metadata: Lr
        }, Mp, hp), (0, fr.h)(rr, null, zL, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: rr => "baseWeight" in rr,
            get: rr => rr.baseWeight,
            set: (rr, Lr) => {
              rr.baseWeight = Lr
            }
          },
          metadata: Lr
        }, mp, Gp), (0, fr.h)(rr, null, UL, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: rr => "baseDiffuseRoughness" in rr,
            get: rr => rr.baseDiffuseRoughness,
            set: (rr, Lr) => {
              rr.baseDiffuseRoughness = Lr
            }
          },
          metadata: Lr
        }, Qp, Vp), (0, fr.h)(rr, null, rt, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "reflectivityColor" in rr,
            get: rr => rr.reflectivityColor,
            set: (rr, Lr) => {
              rr.reflectivityColor = Lr
            }
          },
          metadata: Lr
        }, zp, Up), (0, fr.h)(rr, null, Lt, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "reflectionColor" in rr,
            get: rr => rr.reflectionColor,
            set: (rr, Lr) => {
              rr.reflectionColor = Lr
            }
          },
          metadata: Lr
        }, rs, Ls), (0, fr.h)(rr, null, tt, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: rr => "emissiveColor" in rr,
            get: rr => rr.emissiveColor,
            set: (rr, Lr) => {
              rr.emissiveColor = Lr
            }
          },
          metadata: Lr
        }, ts, ps), (0, fr.h)(rr, null, pt, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: rr => "microSurface" in rr,
            get: rr => rr.microSurface,
            set: (rr, Lr) => {
              rr.microSurface = Lr
            }
          },
          metadata: Lr
        }, ss, Ks), (0, fr.h)(rr, null, st, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: rr => "useLightmapAsShadowmap" in rr,
            get: rr => rr.useLightmapAsShadowmap,
            set: (rr, Lr) => {
              rr.useLightmapAsShadowmap = Lr
            }
          },
          metadata: Lr
        }, Cs, bs), (0, fr.h)(rr, null, Kt, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAlphaFromAlbedoTexture" in rr,
            get: rr => rr.useAlphaFromAlbedoTexture,
            set: (rr, Lr) => {
              rr.useAlphaFromAlbedoTexture = Lr
            }
          },
          metadata: Lr
        }, ks, Ss), (0, fr.h)(rr, null, Ct, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: rr => "forceAlphaTest" in rr,
            get: rr => rr.forceAlphaTest,
            set: (rr, Lr) => {
              rr.forceAlphaTest = Lr
            }
          },
          metadata: Lr
        }, Rs, Ns), (0, fr.h)(rr, null, bt, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: rr => "alphaCutOff" in rr,
            get: rr => rr.alphaCutOff,
            set: (rr, Lr) => {
              rr.alphaCutOff = Lr
            }
          },
          metadata: Lr
        }, ys, qs), (0, fr.h)(rr, null, kt, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "useSpecularOverAlpha" in rr,
            get: rr => rr.useSpecularOverAlpha,
            set: (rr, Lr) => {
              rr.useSpecularOverAlpha = Lr
            }
          },
          metadata: Lr
        }, Bs, as), (0, fr.h)(rr, null, St, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "useMicroSurfaceFromReflectivityMapAlpha" in rr,
            get: rr => rr.useMicroSurfaceFromReflectivityMapAlpha,
            set: (rr, Lr) => {
              rr.useMicroSurfaceFromReflectivityMapAlpha = Lr
            }
          },
          metadata: Lr
        }, es, Zs), (0, fr.h)(rr, null, Rt, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "useRoughnessFromMetallicTextureAlpha" in rr,
            get: rr => rr.useRoughnessFromMetallicTextureAlpha,
            set: (rr, Lr) => {
              rr.useRoughnessFromMetallicTextureAlpha = Lr
            }
          },
          metadata: Lr
        }, vs, ws), (0, fr.h)(rr, null, Nt, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: rr => "useRoughnessFromMetallicTextureGreen" in rr,
            get: rr => rr.useRoughnessFromMetallicTextureGreen,
            set: (rr, Lr) => {
              rr.useRoughnessFromMetallicTextureGreen = Lr
            }
          },
          metadata: Lr
        }, xs, gs), (0, fr.h)(rr, null, yt, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: rr => "useMetallnessFromMetallicTextureBlue" in rr,
            get: rr => rr.useMetallnessFromMetallicTextureBlue,
            set: (rr, Lr) => {
              rr.useMetallnessFromMetallicTextureBlue = Lr
            }
          },
          metadata: Lr
        }, cs, ls), (0, fr.h)(rr, null, qt, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAmbientOcclusionFromMetallicTextureRed" in rr,
            get: rr => rr.useAmbientOcclusionFromMetallicTextureRed,
            set: (rr, Lr) => {
              rr.useAmbientOcclusionFromMetallicTextureRed = Lr
            }
          },
          metadata: Lr
        }, fs, us), (0, fr.h)(rr, null, Bt, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAmbientInGrayScale" in rr,
            get: rr => rr.useAmbientInGrayScale,
            set: (rr, Lr) => {
              rr.useAmbientInGrayScale = Lr
            }
          },
          metadata: Lr
        }, Hs, Es), (0, fr.h)(rr, null, et, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAutoMicroSurfaceFromReflectivityMap" in rr,
            get: rr => rr.useAutoMicroSurfaceFromReflectivityMap,
            set: (rr, Lr) => {
              rr.useAutoMicroSurfaceFromReflectivityMap = Lr
            }
          },
          metadata: Lr
        }, Ys, Fs), (0, fr.h)(rr, null, Zt, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: rr => "usePhysicalLightFalloff" in rr,
            get: rr => rr.usePhysicalLightFalloff
          },
          metadata: Lr
        }, null, At), (0, fr.h)(rr, null, vt, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: rr => "useGLTFLightFalloff" in rr,
            get: rr => rr.useGLTFLightFalloff
          },
          metadata: Lr
        }, null, At), (0, fr.h)(rr, null, wt, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "useRadianceOverAlpha" in rr,
            get: rr => rr.useRadianceOverAlpha,
            set: (rr, Lr) => {
              rr.useRadianceOverAlpha = Lr
            }
          },
          metadata: Lr
        }, is, ns), (0, fr.h)(rr, null, xt, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: rr => "useObjectSpaceNormalMap" in rr,
            get: rr => rr.useObjectSpaceNormalMap,
            set: (rr, Lr) => {
              rr.useObjectSpaceNormalMap = Lr
            }
          },
          metadata: Lr
        }, Ds, Ts), (0, fr.h)(rr, null, jt, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: rr => "useParallax" in rr,
            get: rr => rr.useParallax,
            set: (rr, Lr) => {
              rr.useParallax = Lr
            }
          },
          metadata: Lr
        }, Ws, Ps), (0, fr.h)(rr, null, gt, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: rr => "useParallaxOcclusion" in rr,
            get: rr => rr.useParallaxOcclusion,
            set: (rr, Lr) => {
              rr.useParallaxOcclusion = Lr
            }
          },
          metadata: Lr
        }, os, Os), (0, fr.h)(rr, null, ct, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: rr => "parallaxScaleBias" in rr,
            get: rr => rr.parallaxScaleBias,
            set: (rr, Lr) => {
              rr.parallaxScaleBias = Lr
            }
          },
          metadata: Lr
        }, As, ds), (0, fr.h)(rr, null, lt, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: rr => "disableLighting" in rr,
            get: rr => rr.disableLighting,
            set: (rr, Lr) => {
              rr.disableLighting = Lr
            }
          },
          metadata: Lr
        }, Is, Xs), (0, fr.h)(rr, null, ft, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: rr => "forceIrradianceInFragment" in rr,
            get: rr => rr.forceIrradianceInFragment,
            set: (rr, Lr) => {
              rr.forceIrradianceInFragment = Lr
            }
          },
          metadata: Lr
        }, Ms, hs), (0, fr.h)(rr, null, ut, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: rr => "maxSimultaneousLights" in rr,
            get: rr => rr.maxSimultaneousLights,
            set: (rr, Lr) => {
              rr.maxSimultaneousLights = Lr
            }
          },
          metadata: Lr
        }, ms, Gs), (0, fr.h)(rr, null, Ht, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: rr => "invertNormalMapX" in rr,
            get: rr => rr.invertNormalMapX,
            set: (rr, Lr) => {
              rr.invertNormalMapX = Lr
            }
          },
          metadata: Lr
        }, Qs, Vs), (0, fr.h)(rr, null, Et, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: rr => "invertNormalMapY" in rr,
            get: rr => rr.invertNormalMapY,
            set: (rr, Lr) => {
              rr.invertNormalMapY = Lr
            }
          },
          metadata: Lr
        }, zs, Us), (0, fr.h)(rr, null, Yt, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: rr => "twoSidedLighting" in rr,
            get: rr => rr.twoSidedLighting,
            set: (rr, Lr) => {
              rr.twoSidedLighting = Lr
            }
          },
          metadata: Lr
        }, rK, LK), (0, fr.h)(rr, null, Ft, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: rr => "useAlphaFresnel" in rr,
            get: rr => rr.useAlphaFresnel,
            set: (rr, Lr) => {
              rr.useAlphaFresnel = Lr
            }
          },
          metadata: Lr
        }, tK, pK), (0, fr.h)(rr, null, it, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: rr => "useLinearAlphaFresnel" in rr,
            get: rr => rr.useLinearAlphaFresnel,
            set: (rr, Lr) => {
              rr.useLinearAlphaFresnel = Lr
            }
          },
          metadata: Lr
        }, sK, KK), (0, fr.h)(rr, null, nt, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: rr => "environmentBRDFTexture" in rr,
            get: rr => rr.environmentBRDFTexture,
            set: (rr, Lr) => {
              rr.environmentBRDFTexture = Lr
            }
          },
          metadata: Lr
        }, CK, bK), (0, fr.h)(rr, null, Dt, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: rr => "forceNormalForward" in rr,
            get: rr => rr.forceNormalForward,
            set: (rr, Lr) => {
              rr.forceNormalForward = Lr
            }
          },
          metadata: Lr
        }, kK, SK), (0, fr.h)(rr, null, Tt, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: rr => "enableSpecularAntiAliasing" in rr,
            get: rr => rr.enableSpecularAntiAliasing,
            set: (rr, Lr) => {
              rr.enableSpecularAntiAliasing = Lr
            }
          },
          metadata: Lr
        }, RK, NK), (0, fr.h)(rr, null, Jt, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: rr => "useHorizonOcclusion" in rr,
            get: rr => rr.useHorizonOcclusion,
            set: (rr, Lr) => {
              rr.useHorizonOcclusion = Lr
            }
          },
          metadata: Lr
        }, yK, qK), (0, fr.h)(rr, null, Wt, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: rr => "useRadianceOcclusion" in rr,
            get: rr => rr.useRadianceOcclusion,
            set: (rr, Lr) => {
              rr.useRadianceOcclusion = Lr
            }
          },
          metadata: Lr
        }, BK, aK), (0, fr.h)(rr, null, Pt, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: rr => "unlit" in rr,
            get: rr => rr.unlit,
            set: (rr, Lr) => {
              rr.unlit = Lr
            }
          },
          metadata: Lr
        }, eK, ZK), (0, fr.h)(rr, null, ot, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: rr => "applyDecalMapAfterDetailMap" in rr,
            get: rr => rr.applyDecalMapAfterDetailMap,
            set: (rr, Lr) => {
              rr.applyDecalMapAfterDetailMap = Lr
            }
          },
          metadata: Lr
        }, vK, wK), Lr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lr
        })
      })(), rr.PBRMATERIAL_OPAQUE = gL.PBRMATERIAL_OPAQUE, rr.PBRMATERIAL_ALPHATEST = gL.PBRMATERIAL_ALPHATEST, rr.PBRMATERIAL_ALPHABLEND = gL.PBRMATERIAL_ALPHABLEND, rr.PBRMATERIAL_ALPHATESTANDBLEND = gL.PBRMATERIAL_ALPHATESTANDBLEND, rr.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = gL.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, rr
    })();
    const Os = "KHR_materials_diffuse_transmission";

    function As(rr, Lr) {
      const tr = Lr.subSurface;
      let pr = null;
      return tr.translucencyIntensityTexture ? pr = tr.translucencyIntensityTexture : tr.thicknessTexture && tr.useMaskFromThicknessTexture && (pr = tr.thicknessTexture), pr && !tr.useGltfStyleTextures ? (Hr.b.Warn(`${rr}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Lr.name}`, 1), null) : pr
    }
    class ds {
      constructor(rr) {
        this.name = Os, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof os && this._isExtensionEnabled(tr)) {
          const Lr = As(rr, tr);
          return Lr && pr.push(Lr), tr.subSurface.translucencyColorTexture && pr.push(tr.subSurface.translucencyColorTexture), pr
        }
        return pr
      }
      _isExtensionEnabled(rr) {
        if (rr.unlit) return !1;
        const Lr = rr.subSurface;
        return !!Lr.isTranslucencyEnabled && (!rr.unlit && !Lr.useAlbedoToTintTranslucency && Lr.useGltfStyleTextures && 1 === Lr.volumeIndexOfRefraction && 0 === Lr.minimumThickness && 0 === Lr.maximumThickness)
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((pr => {
          if (tr instanceof os && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0;
            const pr = tr.subSurface,
              sr = As(rr, tr),
              Kr = 0 == pr.translucencyIntensity ? void 0 : pr.translucencyIntensity,
              Cr = this._exporter._materialExporter.getTextureInfo(sr) ?? void 0,
              br = !pr.translucencyColor || pr.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : pr.translucencyColor.VKr(),
              kr = this._exporter._materialExporter.getTextureInfo(pr.translucencyColorTexture) ?? void 0,
              Sr = {
                diffuseTransmissionFactor: Kr,
                diffuseTransmissionTexture: Cr,
                diffuseTransmissionColorFactor: br,
                diffuseTransmissionColorTexture: kr
              };
            (Cr || kr) && this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions = Lr.extensions || {}, Lr.extensions[Os] = Sr
          }
          pr(Lr)
        }))
      }
    }
    let Is = !1;

    function Xs() {
      Is || (Is = !0, Jp.RegisterExtension(Os, (rr => new ds(rr))))
    }
    Xs();
    const Ms = "KHR_materials_dispersion";
    class hs {
      constructor() {
        this.name = Ms, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(rr) {
        if (rr.unlit) return !1;
        const Lr = rr.subSurface;
        return !(!Lr.isRefractionEnabled && !Lr.isDispersionEnabled)
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          if (tr instanceof os && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0;
            const rr = {
              dispersion: tr.subSurface.dispersion
            };
            Lr.extensions = Lr.extensions || {}, Lr.extensions[Ms] = rr
          }
          rr(Lr)
        }))
      }
    }
    let ms = !1;

    function Gs() {
      ms || (ms = !0, Jp.RegisterExtension(Ms, (() => new hs)))
    }
    Gs();
    const Qs = "KHR_materials_emissive_strength";
    class Vs {
      constructor() {
        this.name = Qs, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(rr, Lr, tr) {
        return await new Promise((rr => {
          if (!(tr instanceof os)) return rr(Lr);
          const pr = tr.emissiveColor.scale(tr.emissiveIntensity),
            sr = Math.max(...pr.VKr());
          if (sr > 1) {
            Lr.emissiveFactor = pr.scale(1 / sr).VKr(), this._wasUsed = !0;
            const rr = {
              emissiveStrength: sr
            };
            Lr.extensions || (Lr.extensions = {}), Lr.extensions[Qs] = rr
          } else Lr.emissiveFactor = pr.VKr();
          return rr(Lr)
        }))
      }
    }
    let zs = !1;

    function Us() {
      zs || (zs = !0, Jp.RegisterExtension(Qs, (() => new Vs)))
    }
    Us();
    const rK = "KHR_materials_ior";
    class LK {
      constructor() {
        this.name = rK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(rr) {
        return !rr.unlit && (rr instanceof zL ? 1.5 != rr.specularIor : rr instanceof os && (void 0 != rr.indexOfRefraction && 1.5 != rr.indexOfRefraction))
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          if (tr instanceof os && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0;
            const rr = {
              ior: tr.indexOfRefraction
            };
            Lr.extensions = Lr.extensions || {}, Lr.extensions[rK] = rr
          } else if (tr instanceof zL && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0;
            const rr = {
              ior: tr.specularIor
            };
            Lr.extensions = Lr.extensions || {}, Lr.extensions[rK] = rr
          }
          rr(Lr)
        }))
      }
    }
    let tK = !1;

    function pK() {
      tK || (tK = !0, Jp.RegisterExtension(rK, (() => new LK)))
    }
    pK();
    const sK = "KHR_materials_iridescence";
    class KK {
      constructor(rr) {
        this.name = sK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof gL) {
          if (tr.iridescence.isEnabled) return tr.iridescence.texture && pr.push(tr.iridescence.texture), tr.iridescence.thicknessTexture && tr.iridescence.thicknessTexture !== tr.iridescence.texture && pr.push(tr.iridescence.thicknessTexture), pr
        } else if (tr instanceof zL && tr.thinFilmWeight > 0) return tr.thinFilmWeightTexture && pr.push(tr.thinFilmWeightTexture), tr.thinFilmThicknessTexture && tr.thinFilmThicknessTexture !== tr.thinFilmWeightTexture && pr.push(tr.thinFilmThicknessTexture), pr;
        return []
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          if (tr instanceof gL) {
            if (!tr.iridescence.isEnabled) return void rr(Lr);
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            const pr = this._exporter._materialExporter.getTextureInfo(tr.iridescence.texture),
              sr = this._exporter._materialExporter.getTextureInfo(tr.iridescence.thicknessTexture),
              Kr = {
                iridescenceFactor: tr.iridescence.intensity,
                iridescenceIor: tr.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: tr.iridescence.minimumThickness,
                iridescenceThicknessMaximum: tr.iridescence.maximumThickness,
                iridescenceTexture: pr ?? void 0,
                iridescenceThicknessTexture: sr ?? void 0
              };
            null === Kr.iridescenceTexture && null === Kr.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[sK] = Kr
          } else if (tr instanceof zL) {
            if (tr.thinFilmWeight <= 0) return void rr(Lr);
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            const pr = this._exporter._materialExporter.getTextureInfo(tr.thinFilmWeightTexture),
              sr = this._exporter._materialExporter.getTextureInfo(tr.thinFilmThicknessTexture),
              Kr = {
                iridescenceFactor: tr.thinFilmWeight,
                iridescenceIor: tr.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * tr.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * tr.thinFilmThickness,
                iridescenceTexture: pr ?? void 0,
                iridescenceThicknessTexture: sr ?? void 0
              };
            null === Kr.iridescenceTexture && null === Kr.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[sK] = Kr
          }
          rr(Lr)
        }))
      }
    }
    let CK = !1;

    function bK() {
      CK || (CK = !0, Jp.RegisterExtension(sK, (rr => new KK(rr))))
    }
    bK();
    const kK = "KHR_materials_sheen";
    class SK {
      constructor(rr) {
        this.name = kK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        return tr instanceof os && tr.sheen.isEnabled && tr.sheen.texture ? [tr.sheen.texture] : []
      }
      async postExportMaterialAsync(rr, Lr, tr) {
        return await new Promise((rr => {
          if (tr instanceof os) {
            if (!tr.sheen.isEnabled) return void rr(Lr);
            this._wasUsed = !0, null == Lr.extensions && (Lr.extensions = {});
            const pr = {
              sheenColorFactor: tr.sheen.color.VKr(),
              sheenRoughnessFactor: tr.sheen.roughness ?? 0
            };
            null === pr.sheenColorTexture && null === pr.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(tr), tr.sheen.texture && (pr.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(tr.sheen.texture) ?? void 0), tr.sheen.textureRoughness && !tr.sheen.useRoughnessFromMainTexture ? pr.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(tr.sheen.textureRoughness) ?? void 0 : tr.sheen.texture && tr.sheen.useRoughnessFromMainTexture && (pr.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(tr.sheen.texture) ?? void 0), Lr.extensions[kK] = pr
          }
          rr(Lr)
        }))
      }
    }
    let RK = !1;

    function NK() {
      RK || (RK = !0, Jp.RegisterExtension(kK, (rr => new SK(rr))))
    }
    NK();
    const yK = "KHR_materials_fuzz";

    function qK(rr, Lr) {
      const tr = new Yr.f(Lr.name, Lr.rM());
      return tr._texture = rr, tr.coordinatesIndex = Lr.coordinatesIndex, Lr instanceof Yr.f && (tr.uOffset = Lr.uOffset, tr.vOffset = Lr.vOffset, tr.uScale = Lr.uScale, tr.vScale = Lr.vScale, tr.wAng = Lr.wAng), tr.wrapU = Lr.wrapU, tr.wrapV = Lr.wrapV, tr
    }
    class BK {
      constructor(rr) {
        this.name = yK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = rr
      }
      dispose() {
        for (const rr of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[rr].dispose()
        }
        this._mergedTexturesMap = {};
        for (const rr of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[rr].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        if (tr instanceof zL) {
          const rr = [];
          if (tr.fuzzWeight > 0) {
            tr.fuzzWeightTexture && rr.push(tr.fuzzWeightTexture);
            let Lr = !1;
            if (tr.fuzzRoughnessTexture && (tr._useFuzzRoughnessFromTextureAlpha ? rr.push(tr.fuzzRoughnessTexture) : Lr = !0), tr.fuzzColorTexture && !Lr && rr.push(tr.fuzzColorTexture), Lr) {
              const Lr = function(rr) {
                const Lr = rr.fuzzColorTexture,
                  tr = Lr && Lr.getInternalTexture() ? Lr.getInternalTexture().uniqueId : "NoFuzzColor",
                  pr = rr.fuzzRoughnessTexture;
                return `FuzzColor_${tr}_FuzzRoughness_${pr&&pr.getInternalTexture()?pr.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(tr);
              if (!this._cachedInternalTexturesMap[Lr]) {
                const rr = await async function(rr) {
                  const Lr = rr.rM(),
                    tr = rr.fuzzColorTexture,
                    pr = rr.fuzzRoughnessTexture;
                  return tr || pr ? (await Ct("FuzzTexture", St(tr ? bt(tr, 0) : kt(1), tr ? bt(tr, 1) : kt(1), tr ? bt(tr, 2) : kt(1), pr ? bt(pr, rr._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : kt(1)), Lr)).getInternalTexture() : null
                }(tr);
                rr && (this._cachedInternalTexturesMap[Lr] = rr)
              }
              this._cachedInternalTexturesMap[Lr] && (tr.fuzzColorTexture && (this._mergedTexturesMap[tr.fuzzColorTexture.uniqueId] = qK(this._cachedInternalTexturesMap[Lr], tr.fuzzColorTexture), rr.push(this._mergedTexturesMap[tr.fuzzColorTexture.uniqueId])), tr.fuzzRoughnessTexture && (this._mergedTexturesMap[tr.fuzzRoughnessTexture.uniqueId] = qK(this._cachedInternalTexturesMap[Lr], tr.fuzzRoughnessTexture), rr.push(this._mergedTexturesMap[tr.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return rr
        }
        return []
      }
      async postExportMaterialAsync(rr, Lr, tr) {
        return await new Promise((rr => {
          if (tr instanceof zL) {
            if (0 == tr.fuzzWeight) return void rr(Lr);
            this._wasUsed = !0, null == Lr.extensions && (Lr.extensions = {});
            const pr = {
              fuzzFactor: tr.fuzzWeight,
              fuzzColorFactor: tr.fuzzColor.VKr(),
              fuzzRoughnessFactor: tr.fuzzRoughness
            };
            let sr, Kr;
            tr.fuzzWeightTexture && (pr.fuzzTexture = this._exporter._materialExporter.getTextureInfo(tr.fuzzWeightTexture) ?? void 0), tr.fuzzColorTexture && (sr = this._mergedTexturesMap[tr.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[tr.fuzzColorTexture.uniqueId] : tr.fuzzColorTexture, pr.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(sr) ?? void 0), tr.fuzzRoughnessTexture && (Kr = this._mergedTexturesMap[tr.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[tr.fuzzRoughnessTexture.uniqueId] : tr.fuzzRoughnessTexture, pr.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Kr) ?? void 0), null === pr.fuzzColorTexture && null === pr.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[yK] = pr
          }
          rr(Lr)
        }))
      }
    }
    let aK = !1;

    function eK() {
      aK || (aK = !0, Jp.RegisterExtension(yK, (rr => new BK(rr))))
    }
    eK();
    const ZK = "KHR_materials_specular";
    class vK {
      constructor(rr) {
        this.name = ZK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        return tr instanceof os && this._isExtensionEnabled(tr) ? (tr.metallicReflectanceTexture && pr.push(tr.metallicReflectanceTexture), tr.reflectanceTexture && pr.push(tr.reflectanceTexture), pr) : pr
      }
      _isExtensionEnabled(rr) {
        return !rr.unlit && (void 0 != rr.metallicF0Factor && 1 != rr.metallicF0Factor || void 0 != rr.metallicReflectanceColor && !rr.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(rr))
      }
      _hasTexturesExtension(rr) {
        return null != rr.metallicReflectanceTexture || null != rr.reflectanceTexture
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          var pr;
          if (tr instanceof os && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
            const rr = this._exporter._materialExporter.getTextureInfo(tr.metallicReflectanceTexture) ?? void 0,
              pr = this._exporter._materialExporter.getTextureInfo(tr.reflectanceTexture) ?? void 0,
              sr = {
                specularFactor: 1 == tr.metallicF0Factor ? void 0 : tr.metallicF0Factor,
                specularTexture: rr,
                specularColorFactor: tr.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : tr.metallicReflectanceColor.VKr(),
                specularColorTexture: pr
              };
            this._hasTexturesExtension(tr) && this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[ZK] = sr
          } else if (tr instanceof zL) {
            Lr.extensions = Lr.extensions || {};
            const sr = this._exporter._materialExporter.getTextureInfo(tr.specularWeightTexture) ?? void 0,
              Kr = this._exporter._materialExporter.getTextureInfo(tr.specularColorTexture) ?? void 0,
              Cr = 1 == tr.specularWeight ? void 0 : tr.specularWeight,
              br = tr.specularColor.equalsFloats(1, 1, 1) ? void 0 : tr.specularColor.VKr();
            if (!Kr && !sr && void 0 === Cr && void 0 === br) return rr(Lr);
            this._wasUsed = !0;
            const kr = {
                specularEdgeColorEnabled: !0
              },
              Sr = {
                specularFactor: Cr,
                specularTexture: sr,
                specularColorFactor: br,
                specularColorTexture: Kr,
                extensions: {}
              };
            Sr.extensions.EXT_materials_specular_edge_color = kr, (pr = this._exporter._glTF).extensionsUsed || (pr.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (sr || Kr) && this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[ZK] = Sr
          }
          rr(Lr)
        }))
      }
    }
    let wK = !1;

    function xK() {
      wK || (wK = !0, Jp.RegisterExtension(ZK, (rr => new vK(rr))))
    }
    xK();
    const jK = "KHR_materials_transmission";
    class gK {
      constructor(rr) {
        this.name = jK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof os) {
          if (this._isExtensionEnabled(tr)) return tr.subSurface.refractionIntensityTexture && tr.subSurface.useGltfStyleTextures && pr.push(tr.subSurface.refractionIntensityTexture), pr
        } else tr instanceof zL && (tr.transmissionWeight > 0 && tr.transmissionWeightTexture && (pr.push(tr.transmissionWeightTexture), tr.transmissionColorTexture && pr.push(tr.transmissionColorTexture)), tr.subsurfaceWeight > 0 && tr.subsurfaceWeightTexture && pr.push(tr.subsurfaceWeightTexture));
        return pr
      }
      _isExtensionEnabled(rr) {
        if (rr instanceof zL && !rr.unlit) return rr.transmissionWeight > 0 || rr.subsurfaceWeight > 0;
        if (rr instanceof os && !rr.unlit) {
          const Lr = rr.subSurface;
          return Lr.isRefractionEnabled && void 0 != Lr.refractionIntensity && 0 != Lr.refractionIntensity || null != Lr.refractionIntensityTexture && Lr.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(rr, Lr, tr) {
        if (!this._isExtensionEnabled(tr)) return Lr;
        if (tr instanceof os) {
          this._wasUsed = !0;
          const pr = tr.subSurface,
            sr = {
              transmissionFactor: 0 === pr.refractionIntensity ? void 0 : pr.refractionIntensity
            };
          if (pr.refractionIntensityTexture)
            if (pr.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(tr);
              const rr = this._exporter._materialExporter.getTextureInfo(pr.refractionIntensityTexture);
              rr && (sr.transmissionTexture = rr)
            } else Hr.b.Warn(`${rr}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Lr.extensions || (Lr.extensions = {}), Lr.extensions[jK] = sr
        } else if (tr instanceof zL) {
          this._wasUsed = !0;
          const rr = {
            transmissionFactor: (1 - tr.transmissionWeight) * tr.subsurfaceWeight + tr.transmissionWeight
          };
          if (tr.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(tr);
            const Lr = this._exporter._materialExporter.getTextureInfo(tr.transmissionWeightTexture);
            Lr && (rr.transmissionTexture = Lr)
          } else if (tr.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(tr);
            const Lr = this._exporter._materialExporter.getTextureInfo(tr.subsurfaceWeightTexture);
            Lr && (rr.transmissionTexture = Lr)
          }
          if (0 == tr.transmissionDepth && (!tr.transmissionColor.equals(Mr.d.White()) || tr.transmissionColorTexture) && Lr.pbrMetallicRoughness && (Lr.pbrMetallicRoughness.baseColorFactor || (Lr.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Lr.pbrMetallicRoughness.baseColorFactor[0] *= tr.transmissionColor.r, Lr.pbrMetallicRoughness.baseColorFactor[1] *= tr.transmissionColor.g, Lr.pbrMetallicRoughness.baseColorFactor[2] *= tr.transmissionColor.b, tr.transmissionColorTexture && !Lr.pbrMetallicRoughness.baseColorTexture)) {
            const rr = this._exporter._materialExporter.getTextureInfo(tr.transmissionColorTexture);
            rr && (Lr.pbrMetallicRoughness.baseColorTexture = rr, this._exporter._materialNeedsUVsSet.add(tr))
          }
          Lr.extensions || (Lr.extensions = {}), Lr.extensions[jK] = rr
        }
        return Lr
      }
    }
    let cK = !1;

    function lK() {
      cK || (cK = !0, Jp.RegisterExtension(jK, (rr => new gK(rr))))
    }
    lK();
    var fK = tr(43056);
    const uK = "KHR_materials_unlit";
    class HK {
      constructor() {
        this.name = uK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          let pr = !1;
          tr instanceof os ? pr = tr.unlit : tr instanceof fK.f && (pr = tr.disableLighting), pr && (this._wasUsed = !0, null == Lr.extensions && (Lr.extensions = {}), Lr.extensions[uK] = {}), rr(Lr)
        }))
      }
    }
    let EK = !1;

    function YK() {
      EK || (EK = !0, Jp.RegisterExtension(uK, (() => new HK)))
    }
    YK();
    const FK = "KHR_materials_volume";
    class iK {
      constructor(rr) {
        this.name = FK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof os) {
          if (this._isExtensionEnabled(tr)) return tr.subSurface.thicknessTexture && pr.push(tr.subSurface.thicknessTexture), pr
        } else tr instanceof zL && (tr.transmissionWeight > 0 || tr.subsurfaceWeight > 0) && tr.geometryThicknessTexture && pr.push(tr.geometryThicknessTexture);
        return pr
      }
      _isExtensionEnabled(rr) {
        if (rr.unlit) return !1;
        const Lr = rr.subSurface;
        return !(!Lr.isRefractionEnabled && !Lr.isTranslucencyEnabled) && (void 0 != Lr.maximumThickness && 0 != Lr.maximumThickness || void 0 != Lr.tintColorAtDistance && Lr.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Lr.tintColor && Lr.tintColor != Mr.d.White() || this._hasTexturesExtension(rr))
      }
      _hasTexturesExtension(rr) {
        return null != rr.subSurface.thicknessTexture
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          if (tr instanceof os && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0;
            const rr = tr.subSurface,
              pr = {
                thicknessFactor: 0 == rr.maximumThickness ? void 0 : rr.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(rr.thicknessTexture) ?? void 0,
                attenuationDistance: rr.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : rr.tintColorAtDistance,
                attenuationColor: rr.tintColor.equalsFloats(1, 1, 1) ? void 0 : rr.tintColor.VKr()
              };
            this._hasTexturesExtension(tr) && this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions = Lr.extensions || {}, Lr.extensions[FK] = pr
          } else if (tr instanceof zL) {
            const rr = tr.transmissionWeight > 0 && !tr.geometryThinWalled,
              pr = tr.subsurfaceWeight > 0 && !tr.geometryThinWalled;
            if (rr || pr) {
              this._wasUsed = !0;
              const sr = tr.geometryThickness,
                Kr = this._exporter._materialExporter.getTextureInfo(tr.geometryThicknessTexture) ?? void 0;
              let Cr;
              Kr && this._exporter._materialNeedsUVsSet.add(tr);
              const br = Mr.d.White().VKr();
              if (rr && tr.transmissionDepth > 0) {
                const rr = 1 / tr.transmissionDepth;
                let Lr = new Pr.r(-Math.log(tr.transmissionColor.r) * rr, -Math.log(tr.transmissionColor.g) * rr, -Math.log(tr.transmissionColor.b) * rr);
                const pr = new Pr.r(tr.transmissionScatter.r * rr, tr.transmissionScatter.g * rr, tr.transmissionScatter.b * rr),
                  sr = Lr.subtract(pr),
                  Kr = Math.min(sr.x, sr.y, sr.z);
                Kr < 0 && (sr.x = sr.x - Kr, sr.y = sr.y - Kr, sr.z = sr.z - Kr), Lr = sr.add(pr);
                Cr = 1 / Math.max(Lr.x, Lr.y, Lr.z), br[0] = Math.exp(-Lr.x * Cr), br[1] = Math.exp(-Lr.y * Cr), br[2] = Math.exp(-Lr.z * Cr)
              } else Cr = Number.MAX_VALUE, br[0] = 1, br[1] = 1, br[2] = 1;
              let kr = 1;
              const Sr = Mr.d.White().VKr();
              if (pr) {
                const rr = tr.subsurfaceRadius,
                  Lr = tr.subsurfaceRadiusScale,
                  pr = new Pr.r(Lr.r, Lr.g, Lr.b).multiplyByFloats(rr, rr, rr),
                  sr = new Pr.r(1 / Math.max(pr.x, 1e-6), 1 / Math.max(pr.y, 1e-6), 1 / Math.max(pr.z, 1e-6));
                kr = 1 / Math.max(sr.x, sr.y, sr.z), Sr[0] = Math.exp(-sr.x * kr), Sr[1] = Math.exp(-sr.y * kr), Sr[2] = Math.exp(-sr.z * kr)
              }
              const Rr = (1 - tr.transmissionWeight) * tr.subsurfaceWeight,
                Nr = Rr + tr.transmissionWeight,
                yr = 1 / Math.max(Nr, 1e-6),
                qr = tr.transmissionWeight * yr,
                Br = Rr * yr,
                ar = br.map(((rr, Lr) => rr * qr + Sr[Lr] * Br)),
                er = {
                  thicknessFactor: sr,
                  thicknessTexture: Kr,
                  attenuationDistance: Cr * qr + kr * Br,
                  attenuationColor: ar
                };
              Lr.extensions = Lr.extensions || {}, Lr.extensions[FK] = er
            }
          }
          rr(Lr)
        }))
      }
    }
    let nK = !1;

    function DK() {
      nK || (nK = !0, Jp.RegisterExtension(FK, (rr => new iK(rr))))
    }
    DK();
    const TK = "KHR_materials_volume_scatter";
    class JK {
      constructor(rr) {
        this.name = TK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        return tr instanceof zL && (tr.transmissionWeight > 0 && tr.transmissionScatterTexture && pr.push(tr.transmissionScatterTexture), tr.subsurfaceWeight > 0 && tr.subsurfaceColorTexture && pr.push(tr.subsurfaceColorTexture)), pr
      }
      _isExtensionEnabled(rr) {
        if (rr.unlit) return !1;
        const Lr = rr.transmissionWeight > 0 && !rr.geometryThinWalled && rr.transmissionDepth > 0 && !rr.transmissionScatter.equals(Mr.d.Black()),
          tr = rr.subsurfaceWeight > 0 && !rr.geometryThinWalled;
        return !(!Lr && !tr)
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          if (tr instanceof zL && this._isExtensionEnabled(tr)) {
            this._wasUsed = !0;
            let rr = Pr.r.Zero(),
              pr = 0;
            if (tr.transmissionWeight > 0) {
              rr = function(rr) {
                const Lr = new Pr.r(Math.sqrt(1 - rr.x), Math.sqrt(1 - rr.y), Math.sqrt(1 - rr.z)),
                  tr = new Pr.r(1, 1, 1),
                  pr = tr.subtract(Lr),
                  sr = tr.subtract(new Pr.r(.139, .139, .139).multiplyInPlace(Lr)),
                  Kr = tr.add(new Pr.r(1.17, 1.17, 1.17).multiplyInPlace(Lr));
                return pr.multiplyInPlace(sr).divideInPlace(Kr)
              }(new Pr.r(tr.transmissionScatter.r, tr.transmissionScatter.g, tr.transmissionScatter.b)), pr = tr.transmissionScatterAnisotropy
            }
            const sr = Pr.r.Zero();
            let Kr = 0;
            tr.subsurfaceWeight > 0 && (sr.set(tr.subsurfaceColor.r, tr.subsurfaceColor.g, tr.subsurfaceColor.b), Kr = tr.subsurfaceScatterAnisotropy);
            const Cr = (1 - tr.transmissionWeight) * tr.subsurfaceWeight,
              br = Cr + tr.transmissionWeight,
              kr = 1 / Math.max(br, 1e-6),
              Sr = tr.transmissionWeight * kr,
              Rr = Cr * kr,
              Nr = {
                multiscatterColorFactor: rr.multiplyByFloats(Sr, Sr, Sr).addInPlace(sr.multiplyByFloats(Rr, Rr, Rr)).VKr(),
                scatterAnisotropy: pr * Sr + Kr * Rr
              };
            if (tr.subsurfaceWeight > 0 && tr.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(tr);
              const rr = this._exporter._materialExporter.getTextureInfo(tr.subsurfaceColorTexture);
              rr && (Nr.multiscatterColorTexture = rr)
            } else if (tr.transmissionWeight > 0 && tr.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(tr);
              const rr = this._exporter._materialExporter.getTextureInfo(tr.transmissionScatterTexture);
              rr && (Nr.multiscatterColorTexture = rr)
            }
            Lr.extensions = Lr.extensions || {}, Lr.extensions[TK] = Nr
          }
          rr(Lr)
        }))
      }
    }
    let WK = !1;

    function PK() {
      WK || (WK = !0, Jp.RegisterExtension(TK, (rr => new JK(rr)), 101))
    }
    PK();
    const oK = "KHR_materials_diffuse_roughness";
    class OK {
      constructor(rr) {
        this.name = oK, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(rr, Lr, tr) {
        const pr = [];
        if (tr instanceof gL) {
          if (tr._baseDiffuseRoughness) return tr._baseDiffuseRoughnessTexture && pr.push(tr._baseDiffuseRoughnessTexture), pr
        } else if (tr instanceof zL && tr.baseDiffuseRoughness) return tr.baseDiffuseRoughnessTexture && pr.push(tr.baseDiffuseRoughnessTexture), pr;
        return []
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          let pr = null,
            sr = null;
          if (tr instanceof gL ? (pr = tr._baseDiffuseRoughness, sr = tr._baseDiffuseRoughnessTexture) : tr instanceof zL && (pr = tr.baseDiffuseRoughness, sr = tr.baseDiffuseRoughnessTexture), !pr) return void rr(Lr);
          this._wasUsed = !0, Lr.extensions = Lr.extensions || {};
          const Kr = {
            diffuseRoughnessFactor: pr,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(sr) ?? void 0
          };
          null !== Kr.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(tr), Lr.extensions[oK] = Kr, rr(Lr)
        }))
      }
    }
    let AK = !1;

    function dK() {
      AK || (AK = !0, Jp.RegisterExtension(oK, (rr => new OK(rr))))
    }
    dK();
    const IK = "KHR_materials_openpbr";
    class XK {
      constructor() {
        this.name = IK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(rr, Lr, tr) {
        return new Promise((rr => {
          tr instanceof zL && (this._wasUsed = !0, Lr.extensions = Lr.extensions || {}, Lr.extensions[IK] = {}), rr(Lr)
        }))
      }
    }
    let MK = !1;

    function hK() {
      MK || (MK = !0, Jp.RegisterExtension(IK, (() => new XK)))
    }
    hK();
    const mK = "KHR_texture_transform";
    class GK {
      constructor() {
        this.name = mK, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(rr, Lr, tr) {
        if (tr.rM() || lL.j.Warn(`${rr}: "scene" is not defined for Babylon texture ${tr.name}!`), (0 !== tr.uAng || 0 !== tr.vAng) && (lL.j.Warn(`${rr}: Texture ${tr.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== tr.uRotationCenter || 0 !== tr.vRotationCenter)) return;
        const pr = {};
        let sr = !1;
        if (0 === tr.uOffset && 0 === tr.vOffset || (pr.offset = [tr.uOffset, tr.vOffset], sr = !0), 1 === tr.uScale && 1 === tr.vScale || (pr.scale = [tr.uScale, tr.vScale], sr = !0), 0 !== tr.wAng) {
          if (0 !== tr.uRotationCenter || 0 !== tr.vRotationCenter) {
            if (tr.homogeneousRotationInUVTransform && tr.uScale !== tr.vScale) return void lL.j.Warn(`${rr}: Texture ${tr.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${mK}.`);
            lL.j.Warn(`${rr}: Texture ${tr.name} with non-origin rotation center will be exported using an adjusted offset with ${mK}.`), pr.offset = function(rr) {
              const {
                uOffset: Lr,
                vOffset: tr,
                uRotationCenter: pr,
                vRotationCenter: sr,
                uScale: Kr,
                vScale: Cr,
                wAng: br
              } = rr, kr = Math.cos(br), Sr = Math.sin(br), Rr = pr * Kr, Nr = sr * Cr;
              return [Lr + (Rr * (1 - kr) + Nr * Sr), tr + (Nr * (1 - kr) - Rr * Sr)]
            }(tr)
          }
          pr.rotation = -tr.wAng, sr = !0
        }
        0 !== tr.coordinatesIndex && (pr.texCoord = tr.coordinatesIndex, sr = !0), sr && (this._wasUsed = !0, Lr.extensions || (Lr.extensions = {}), Lr.extensions[mK] = pr)
      }
    }
    let QK = !1;

    function VK() {
      QK || (QK = !0, Jp.RegisterExtension(mK, (() => new GK)))
    }
    VK();
    var zK = tr(42811);
    const UK = "KHR_texture_basisu";
    class rC {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(rr) {
        this.name = UK, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      postExportTexture(rr, Lr) {
        const tr = this._exporter._textures[Lr.index],
          pr = tr.source;
        if (void 0 === pr) return;
        const sr = this._exporter._images[pr];
        "image/ktx2" === (sr.mimeType || (0, zK.k)(sr.uri)) && (tr.source = void 0, tr.extensions || (tr.extensions = {}), tr.extensions[UK] = {
          source: pr
        }, this._wasUsed = !0)
      }
    }
    let LC = !1;

    function tC() {
      LC || (LC = !0, Jp.RegisterExtension(UK, (rr => new rC(rr))))
    }
    tC();
    const pC = "EXT_texture_webp";
    class sC {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(rr) {
        this.name = pC, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      postExportTexture(rr, Lr) {
        const tr = this._exporter._textures[Lr.index],
          pr = tr.source;
        if (void 0 === pr) return;
        const sr = this._exporter._images[pr];
        "image/webp" === (sr.mimeType || (0, zK.k)(sr.uri)) && (tr.source = void 0, tr.extensions || (tr.extensions = {}), tr.extensions[pC] = {
          source: pr
        }, this._wasUsed = !0)
      }
    }
    let KC = !1;

    function CC() {
      KC || (KC = !0, Jp.RegisterExtension(pC, (rr => new sC(rr))))
    }
    CC();
    const bC = "EXT_texture_avif";
    class kC {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(rr) {
        this.name = bC, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = rr
      }
      dispose() {}
      postExportTexture(rr, Lr) {
        const tr = this._exporter._textures[Lr.index],
          pr = tr.source;
        if (void 0 === pr) return;
        const sr = this._exporter._images[pr];
        "image/avif" === (sr.mimeType || (0, zK.k)(sr.uri)) && (tr.source = void 0, tr.extensions || (tr.extensions = {}), tr.extensions[bC] = {
          source: pr
        }, this._wasUsed = !0)
      }
    }
    let SC = !1;

    function RC() {
      SC || (SC = !0, Jp.RegisterExtension(bC, (rr => new kC(rr))))
    }
    RC();
    class NC {
      static CreateSTL(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const Sr = function(rr, Lr, tr) {
            const sr = [3 * rr[tr], 3 * rr[tr + 1], 3 * rr[tr + 2]],
              Kr = [new pr.ra(Lr[sr[0]], Lr[sr[0] + 2], Lr[sr[0] + 1]), new pr.ra(Lr[sr[1]], Lr[sr[1] + 2], Lr[sr[1] + 1]), new pr.ra(Lr[sr[2]], Lr[sr[2] + 2], Lr[sr[2] + 1])],
              Cr = Kr[0].subtract(Kr[1]),
              br = Kr[2].subtract(Kr[1]);
            return {
              v: Kr,
              n: pr.ra.Cross(br, Cr).normalize()
            }
          },
          Nr = function(rr, Lr, tr, pr) {
            return Lr = yr(rr, Lr, tr.x, pr), Lr = yr(rr, Lr, tr.y, pr), yr(rr, Lr, tr.z, pr)
          },
          yr = function(rr, Lr, tr, pr) {
            return rr.setFloat32(Lr, tr, pr), Lr + 4
          },
          Br = function(rr) {
            if (br) {
              let Lr = rr;
              rr instanceof qr.b && (Lr = rr.fSr);
              const tr = Lr.getVerticesData(Rr.f.PositionKind, !0, !0);
              if (!tr) return [];
              const sr = pr.ra.Zero();
              let Kr;
              for (Kr = 0; Kr < tr.length; Kr += 3) pr.ra.TransformCoordinatesFromFloatsToRef(tr[Kr], tr[Kr + 1], tr[Kr + 2], rr.computeWorldMatrix(!0), sr).toArray(tr, Kr);
              return tr
            }
            return rr.getVerticesData(Rr.f.PositionKind) || []
          };
        br && (Cr = !0);
        let ar = "",
          er = 0,
          Zr = 0;
        if (sr) {
          for (let tr = 0; tr < rr.length; tr++) {
            const Lr = rr[tr].zKr();
            er += Lr ? Lr.length / 3 : 0
          }
          const Lr = new ArrayBuffer(84 + 50 * er);
          ar = new DataView(Lr), Zr += 80, ar.setUint32(Zr, er, Kr), Zr += 4
        } else kr || (ar = "solid stlmesh\r\n");
        for (let pr = 0; pr < rr.length; pr++) {
          const Lr = rr[pr];
          !sr && kr && (ar += "solid " + Lr.name + "\r\n"), !Cr && Lr instanceof Rp.c && Lr.bakeCurrentTransformIntoVertices();
          const tr = Br(Lr),
            br = Lr.zKr() || [];
          for (let rr = 0; rr < br.length; rr += 3) {
            const Lr = Sr(br, tr, rr);
            sr ? (Zr = Nr(ar, Zr, Lr.n, Kr), Zr = Nr(ar, Zr, Lr.v[0], Kr), Zr = Nr(ar, Zr, Lr.v[1], Kr), Zr = Nr(ar, Zr, Lr.v[2], Kr), Zr += 2) : (ar += "\tfacet normal " + Lr.n.x + " " + Lr.n.y + " " + Lr.n.z + "\r\n", ar += "\t\touter loop\r\n", ar += "\t\t\tvertex " + Lr.v[0].x + " " + Lr.v[0].y + " " + Lr.v[0].z + "\r\n", ar += "\t\t\tvertex " + Lr.v[1].x + " " + Lr.v[1].y + " " + Lr.v[1].z + "\r\n", ar += "\t\t\tvertex " + Lr.v[2].x + " " + Lr.v[2].y + " " + Lr.v[2].z + "\r\n", ar += "\t\tendloop\r\n", ar += "\tendfacet\r\n")
          }!sr && kr && (ar += "endsolid " + name + "\r\n")
        }
        if (sr || kr || (ar += "endsolid stlmesh"), Lr) {
          const rr = document.createElement("a"),
            Lr = new Blob([ar], {
              type: "application/octet-stream"
            });
          rr.href = window.URL.createObjectURL(Lr), rr.download = tr + ".stl", rr.click()
        }
        return ar
      }
    }

    function yC(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sr = [];
      for (let Kr = 0; Kr < rr.length / tr; Kr++) {
        const Cr = rr[Kr * tr] * (pr ? -1 : 1),
          br = rr[Kr * tr + 1],
          kr = rr[Kr * tr + 2];
        sr.push(`(${Cr.toPrecision(Lr.precision)}, ${br.toPrecision(Lr.precision)}, ${kr.toPrecision(Lr.precision)})`)
      }
      return sr.join(", ")
    }

    function qC(rr, Lr) {
      const tr = [];
      for (let pr = 0; pr < rr.length / 2; pr++) {
        const sr = rr[2 * pr],
          Kr = rr[2 * pr + 1];
        tr.push(`(${sr.toPrecision(Lr.precision)}, ${(1-Kr).toPrecision(Lr.precision)})`)
      }
      return tr.join(", ")
    }

    function BC(rr, Lr, tr, pr) {
      const sr = rr.getVerticesData(Rr.f.PositionKind),
        Kr = rr.getVerticesData(Rr.f.NormalKind);
      if (sr && Kr) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${tr}"\n\t\tint[] faceVertexCounts = [${function(rr){const Lr=rr.zKr()?.length?rr.getTotalIndices():rr.getTotalVertices();return Array(Lr/3).fill(3).join(", ")}(rr)}]\n\t\tint[] faceVertexIndices = [${function(rr){const Lr=rr.zKr(),tr=Lr?.length??rr.getTotalVertices(),pr=[];if(null!==Lr)for(let sr=0;sr<tr;sr++)pr.push(Lr[sr]);else for(let sr=0;sr<tr;sr++)pr.push(sr);return pr.join(", ")}(rr)}]\n\t\tnormal3f[] normals = [${yC(Kr,Lr,void 0,pr)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${yC(sr,Lr,void 0,pr)}]\n        ${function(rr,Lr){let tr="";for(let sr=0;sr<4;sr++){const pr=sr>0?sr:"",Kr=rr.getVerticesData(Rr.f.UVKind+(pr?pr+1:""));Kr&&(tr+=`\n\t\ttexCoord2f[] primvars:st${pr} = [${qC(Kr,Lr)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const pr=rr.getVerticesData(Rr.f.ColorKind);return pr&&(tr+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        yC(pr, Lr, pr.length / rr.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),tr}(rr,Lr)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function aC(rr, Lr, tr, pr) {
      return `\n        def "Geometry"\n        {\n        ${BC(rr,Lr,tr,pr)}\n        }\n        `
    }

    function eC(rr) {
      let Lr = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Lr += rr, fflate.strToU8(Lr)
    }

    function ZC(rr) {
      const Lr = rr.m;
      return `( ${vC(Lr,0)}, ${vC(Lr,4)}, ${vC(Lr,8)}, ${vC(Lr,12)} )`
    }

    function vC(rr, Lr) {
      return `(${rr[Lr+0]}, ${rr[Lr+1]}, ${rr[Lr+2]}, ${rr[Lr+3]})`
    }

    function wC(rr, Lr) {
      const tr = "Object_" + rr.uniqueId,
        pr = ZC(Lr);
      return `def Xform "${tr}" (\n\tprepend references = @./geometries/Geometry_${rr.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${pr}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${rr.material.uniqueId}>\n}\n\n`
    }

    function xC(rr) {
      switch (rr) {
        case cr.d.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case cr.d.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case cr.d.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function jC(rr) {
      return `(${rr.x}, ${rr.y})`
    }

    function gC(rr) {
      return `(${rr.r}, ${rr.g}, ${rr.b})`
    }

    function cC(rr) {
      return "image/jpeg" === rr || "image/png" === rr
    }

    function lC(rr, Lr, tr, sr, Kr, Cr) {
      const br = rr.getInternalTexture().uniqueId + "_" + rr.invertY,
        Sr = rr.mimeType || (0, kr.e)(rr.getInternalTexture()?.url ?? ""),
        Rr = cC(Sr) ? Sr : "image/png",
        Nr = "image/jpeg" === Rr ? "jpg" : "png";
      Kr[br] = {
        texture: rr,
        mimeType: Rr,
        ext: Nr
      };
      const yr = rr.coordinatesIndex > 0 ? "st" + rr.coordinatesIndex : "st",
        qr = new pr.Vector2(rr.uScale, rr.vScale),
        Br = new pr.Vector2(rr.uOffset, rr.vOffset),
        ar = rr.wAng,
        er = Math.sin(ar),
        Zr = Math.cos(ar);
      return Br.y = 1 - Br.y - qr.y, Br.x += er * qr.x, Br.y += (1 - Zr) * qr.y, `\n    def Shader "PrimvarReader_${tr}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${yr}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${tr}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Lr.uniqueId}/PrimvarReader_${tr}.outputs:result>\n        float inputs:rotation = ${(ar*(180/Math.PI)).toFixed(Cr.precision)}\n        float2 inputs:scale = ${jC(qr)}\n        float2 inputs:translation = ${jC(Br)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${rr.uniqueId}_${tr}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${br}.${Nr}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Lr.uniqueId}/Transform2d_${tr}.outputs:result>\n        ${sr?"float4 inputs:scale = "+function(rr){return`(${rr.r}, ${rr.g}, ${rr.b}, 1.0)`}(sr):""}\n        token inputs:sourceColorSpace = "${rr.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${xC(rr.wrapU)}"\n        token inputs:wrapT = "${xC(rr.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Lr.needAlphaBlending()||Lr.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function fC(rr, Lr, tr) {
      const pr = "\t\t\t",
        sr = [],
        Kr = [],
        {
          diffuseMap: Cr,
          diffuse: br,
          alphaCutOff: kr,
          emissiveMap: Sr,
          emissive: Rr,
          normalMap: Nr,
          roughnessMap: yr,
          roughnessChannel: qr,
          roughness: Br,
          metalnessMap: ar,
          metalnessChannel: Zr,
          metalness: vr,
          aoMap: wr,
          aoMapChannel: xr,
          aoMapIntensity: jr,
          alphaMap: gr,
          ior: cr,
          clearCoatEnabled: lr,
          clearCoat: fr,
          clearCoatMap: ur,
          clearCoatRoughness: Hr,
          clearCoatRoughnessMap: Er
        } = function(rr) {
          const Lr = {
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
          return rr instanceof Cp.StandardMaterial ? {
            ...Lr,
            diffuseMap: rr.diffuseTexture,
            diffuse: rr.diffuseColor,
            alphaCutOff: rr.alphaCutOff,
            emissiveMap: rr.emissiveTexture,
            emissive: rr.emissiveColor,
            roughness: 1,
            alphaMap: rr.opacityTexture
          } : rr instanceof gL ? {
            ...Lr,
            diffuseMap: rr._albedoTexture,
            diffuse: rr._albedoColor,
            alphaCutOff: rr._alphaCutOff,
            emissiveMap: rr._emissiveTexture,
            emissive: rr._emissiveColor,
            normalMap: rr._bumpTexture,
            roughnessMap: rr._metallicTexture,
            roughnessChannel: rr._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: rr._roughness ?? 1,
            metalnessMap: rr._metallicTexture,
            metalnessChannel: rr._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: rr._metallic ?? 0,
            aoMap: rr._ambientTexture,
            aoMapChannel: rr._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: rr._ambientTextureStrength,
            alphaMap: rr._opacityTexture,
            ior: rr.subSurface.indexOfRefraction,
            clearCoatEnabled: rr.clearCoat.isEnabled,
            clearCoat: rr.clearCoat.intensity,
            clearCoatMap: rr.clearCoat.texture,
            clearCoatRoughness: rr.clearCoat.roughness,
            clearCoatRoughnessMap: rr.clearCoat.useRoughnessFromMainTexture ? rr.clearCoat.texture : rr.clearCoat.textureRoughness
          } : Lr
        }(rr);
      return null !== Cr ? (sr.push(`${pr}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${Cr.uniqueId}_diffuse.outputs:rgb>`), rr.needAlphaBlending() ? sr.push(`${pr}float inputs:opacity.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${Cr.uniqueId}_diffuse.outputs:a>`) : rr.needAlphaTesting() && (sr.push(`${pr}float inputs:opacity.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${Cr.uniqueId}_diffuse.outputs:a>`), sr.push(`${pr}float inputs:opacityThreshold = ${kr}`)), Kr.push(lC(Cr, rr, "diffuse", br, Lr, tr))) : sr.push(`${pr}color3f inputs:diffuseColor = ${gC(br||er.Color3.White())}`), null !== Sr ? (sr.push(`${pr}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${Sr.uniqueId}_emissive.outputs:rgb>`), Kr.push(lC(Sr, rr, "emissive", Rr, Lr, tr))) : Rr && Rr.toLuminance() > 0 && sr.push(`${pr}color3f inputs:emissiveColor = ${gC(Rr)}`), null !== Nr && (sr.push(`${pr}normal3f inputs:normal.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${Nr.uniqueId}_normal.outputs:rgb>`), Kr.push(lC(Nr, rr, "normal", null, Lr, tr))), null !== wr && (sr.push(`${pr}float inputs:occlusion.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${wr.uniqueId}_occlusion.outputs:${xr}>`), Kr.push(lC(wr, rr, "occlusion", new er.Color3(jr, jr, jr), Lr, tr))), null !== yr ? (sr.push(`${pr}float inputs:roughness.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${yr.uniqueId}_roughness.outputs:${qr}>`), Kr.push(lC(yr, rr, "roughness", new er.Color3(Br, Br, Br), Lr, tr))) : sr.push(`${pr}float inputs:roughness = ${Br}`), null !== ar ? (sr.push(`${pr}float inputs:metallic.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${ar.uniqueId}_metallic.outputs:${Zr}>`), Kr.push(lC(ar, rr, "metallic", new er.Color3(vr, vr, vr), Lr, tr))) : sr.push(`${pr}float inputs:metallic = ${vr}`), null !== gr ? (sr.push(`${pr}float inputs:opacity.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${gr.uniqueId}_opacity.outputs:r>`), sr.push(`${pr}float inputs:opacityThreshold = 0.0001`), Kr.push(lC(gr, rr, "opacity", null, Lr, tr))) : sr.push(`${pr}float inputs:opacity = ${rr.alpha}`), lr && (null !== ur ? (sr.push(`${pr}float inputs:clearcoat.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${ur.uniqueId}_clearcoat.outputs:r>`), Kr.push(lC(ur, rr, "clearcoat", new er.Color3(fr, fr, fr), Lr, tr))) : sr.push(`${pr}float inputs:clearcoat = ${fr}`), null !== Er ? (sr.push(`${pr}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${rr.uniqueId}/Texture_${Er.uniqueId}_clearcoatRoughness.outputs:g>`), Kr.push(lC(Er, rr, "clearcoatRoughness", new er.Color3(Hr, Hr, Hr), Lr, tr))) : sr.push(`${pr}float inputs:clearcoatRoughness = ${Hr}`)), sr.push(`${pr}float inputs:ior = ${cr}`), `\n\tdef Material "Material_${rr.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${sr.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${rr.uniqueId}/PreviewSurface.outputs:surface>\n\n${Kr.join("\n")}\n\n\t}\n`
    }

    function uC(rr) {
      rr.computeWorldMatrix(!0);
      const Lr = rr.getWorldMatrix().clone(),
        tr = rr.rM().useRightHandedSystem;
      let pr = rr.material?._getEffectiveOrientation(rr) ?? rr.sideOrientation,
        Cr = !tr,
        br = rr.parent;
      for (; br;) {
        if (Jt(br, tr) && null === br.parent) {
          tr || (Lr.multiplyToRef(br.getWorldMatrix().invert(), Lr), pr = pr === Kr.c.ClockWiseSideOrientation ? Kr.c.CounterClockWiseSideOrientation : Kr.c.ClockWiseSideOrientation), Cr = !1;
          break
        }
        br = br.parent
      }
      return Lr.determinant() < 0 && sr.Tools.Warn(`Mesh ${rr.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Lr,
        windingOrder: pr === Kr.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Cr
      }
    }
    async function HC(rr, Lr, tr) {
      const Kr = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Lr
      };
      "undefined" === typeof fflate && await sr.Tools.LoadScriptAsync(Kr.fflateUrl);
      const Cr = {};
      Cr[Kr.modelFileName] = null;
      let br = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      br += function(rr) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===rr.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${rr.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${rr.planeAnchoringAlignment}"`:""}\n            `
      }(Kr);
      const kr = {};
      for (const pr of rr.meshes) {
        if (0 === pr.getTotalVertices()) continue;
        const rr = pr,
          Lr = rr.geometry,
          Sr = rr.material;
        if (!Sr || !Lr || tr && !tr(rr)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(Sr.getClassName())) {
          const tr = "geometries/Geometry_" + Lr.uniqueId + ".usda",
            {
              matrix: pr,
              windingOrder: sr,
              convertToRightHanded: Rr
            } = uC(rr);
          if (!(tr in Cr)) {
            const rr = aC(Lr, Kr, sr, Rr);
            Cr[tr] = eC(rr)
          }
          Sr.uniqueId in kr || (kr[Sr.uniqueId] = Sr), br += wC(rr, pr)
        } else sr.Tools.Warn("USDZExportAsync does not support this material type: " + Sr.getClassName())
      }
      rr.activeCamera && Kr.exportCamera && (br += function(rr, Lr) {
        const tr = "Camera_" + rr.uniqueId,
          sr = ZC(pr.Matrix.RotationY(Math.PI).multiply(rr.getWorldMatrix()));
        if (rr.mode === cr.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${tr}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${sr}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${rr.minZ.toPrecision(Lr.precision)}, ${rr.maxZ.toPrecision(Lr.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(rr.orthoLeft||1)+Math.abs(rr.orthoRight||1))).toPrecision(Lr.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(rr.orthoTop||1)+Math.abs(rr.orthoBottom||1))).toPrecision(Lr.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const pr = rr.zB().getAspectRatio(rr),
            Kr = Lr.cameraSensorWidth || 35;
          return `def Camera "${tr}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${sr}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${rr.minZ.toPrecision(Lr.precision)}, ${rr.maxZ.toPrecision(Lr.precision)})\n\t\t\tfloat focalLength = ${(Kr/(2*Math.tan(.5*rr.fov))).toPrecision(Lr.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Kr*pr).toPrecision(Lr.precision)}\n\t\t\tfloat verticalAperture = ${(Kr/pr).toPrecision(Lr.precision)}            \n\t\t}\n\t\n\t`
        }
      }(rr.activeCamera, Kr)), br += "\n            }\n        }";
      const Sr = {};
      br += function(rr, Lr, tr) {
        const pr = [];
        for (const sr in rr) {
          const Kr = rr[sr];
          pr.push(fC(Kr, Lr, tr))
        }
        return `\n    def "Materials"\n{\n${pr.join("")}\n}\n\n`
      }(kr, Sr, Kr), br += "\n    }", Cr[Kr.modelFileName] = fflate.strToU8(br);
      for (const pr in Sr) {
        const {
          texture: rr,
          ext: Lr,
          mimeType: tr
        } = Sr[pr], sr = await vt(rr);
        if (sr && cC(sr.mimeType) && sr.mimeType === tr) Cr[`textures/Texture_${pr}.${Lr}`] = new Uint8Array(sr.data);
        else {
          const sr = rr.getSize(),
            Kr = await (0, xr.i)(rr),
            br = await lr.DumpTools.DumpDataAsync(sr.width, sr.height, Kr, tr, void 0, !1, !0);
          Cr[`textures/Texture_${pr}.${Lr}`] = new Uint8Array(br).slice()
        }
      }
      let Rr = 0;
      for (const pr in Cr) {
        const rr = Cr[pr];
        if (!rr) continue;
        Rr += 34 + pr.length;
        const Lr = 63 & Rr;
        if (4 !== Lr) {
          const tr = new Uint8Array(64 - Lr);
          Cr[pr] = [rr, {
            extra: {
              12345: tr
            }
          }]
        }
        Rr = rr.length
      }
      return fflate.zipSync(Cr, {
        level: 0
      })
    }
    var EC = tr(43708);
    class YC {
      static Export(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (!rr || 0 === rr.bones.length) throw new Error("Invalid or empty skeleton provided");
        let pr = Lr;
        Lr && 0 !== Lr.length || (pr = rr.animations.map((rr => rr.name)));
        let sr = null;
        for (const Sr of pr) {
          const Lr = rr.getAnimationRange(Sr);
          Lr && (sr = sr ? new EC.b("animation-range", Math.min(sr.from, Lr.from), Math.max(sr.to, Lr.to)) : Lr)
        }
        if (!sr && (rr.animations.length > 0 && (sr = rr.getAnimationRange(rr.animations[0].name)), !sr)) throw new Error("No animation range found in skeleton");
        const Kr = tr || 1 / (rr.animations[0]?.framePerSecond || 30),
          Cr = this._BuildBoneHierarchy(rr, pr);
        let br = 0;
        for (const Sr of Cr) Sr.positionKeys.length > 0 && (br = Math.max(br, Sr.positionKeys.length)), Sr.rotationKeys.length > 0 && (br = Math.max(br, Sr.rotationKeys.length));
        0 === br && (br = Math.floor((sr.to - sr.from) / Kr) + 1);
        let kr = "";
        return kr += "HIERARCHY\n", kr += this._ExportHierarchy(Cr, 0), kr += "MOTION\n", kr += `Frames: ${br}\n`, kr += `Frame Time: ${Kr.toFixed(6)}\n`, kr += this._ExportMotionData(Cr, br, 0, pr), kr
      }
      static _BuildBoneHierarchy(rr, Lr) {
        const tr = new Map,
          pr = [];
        for (const sr of rr.bones) {
          const rr = {
            bone: sr,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          tr.set(sr, rr)
        }
        for (const sr of rr.bones) {
          const rr = tr.get(sr);
          if (sr.animations.length > 0)
            for (const tr of sr.animations) Lr.includes(tr.name) && ("position" === tr.targetProperty ? (rr.hasPositionChannels = !0, rr.positionKeys.push(...tr.getKeys())) : "rotationQuaternion" === tr.targetProperty && (rr.hasRotationChannels = !0, rr.rotationKeys.push(...tr.getKeys())));
          if (sr.getParent()) {
            const Lr = tr.get(sr.getParent());
            Lr && Lr.children.push(rr)
          } else pr.push(rr)
        }
        return pr
      }
      static _ExportHierarchy(rr, Lr) {
        let tr = "";
        const pr = "    ".repeat(Lr);
        for (const sr of rr) {
          const rr = sr.bone;
          if (this._IsEndSite(sr)) {
            tr += `${pr}End Site\n`, tr += `${pr}{\n`;
            const Lr = this._GetBoneOffset(rr);
            tr += `${pr}    OFFSET ${Lr.x.toFixed(6)} ${Lr.y.toFixed(6)} ${Lr.z.toFixed(6)}\n`, tr += `${pr}}\n`
          } else {
            tr += `${0===Lr?"ROOT":`${pr}JOINT`} ${rr.name}\n`, tr += `${pr}{\n`;
            const Kr = this._GetBoneOffset(rr);
            tr += `${pr}    OFFSET ${Kr.x.toFixed(6)} ${Kr.y.toFixed(6)} ${Kr.z.toFixed(6)}\n`;
            const Cr = [];
            sr.hasPositionChannels && Cr.push("Xposition", "Yposition", "Zposition"), sr.hasRotationChannels && Cr.push("Zrotation", "Xrotation", "Yrotation"), Cr.length > 0 && (tr += `${pr}    CHANNELS ${Cr.length} ${Cr.join(" ")}\n`), sr.children.length > 0 && (tr += this._ExportHierarchy(sr.children, Lr + 1)), tr += `${pr}}\n`
          }
        }
        return tr
      }
      static _IsEndSite(rr) {
        return 0 === rr.children.length
      }
      static _GetBoneOffset(rr) {
        try {
          if (!rr.getParent()) return rr.getRestMatrix().getTranslation();
          return rr.getLocalMatrix().getTranslation()
        } catch (Lr) {
          return pr.ra.Zero()
        }
      }
      static _ExportMotionData(rr, Lr, tr, pr) {
        let sr = "";
        for (let Kr = 0; Kr < Lr; Kr++) {
          const Lr = [];
          this._CollectFrameValues(rr, Kr + tr, Lr, pr), sr += Lr.map((rr => rr.toFixed(6))).join(" ") + "\n"
        }
        return sr
      }
      static _CollectFrameValues(rr, Lr, tr, pr) {
        for (const sr of rr)
          if (!this._IsEndSite(sr)) {
            if (sr.hasPositionChannels) {
              const rr = this._GetPositionAtFrameIndex(sr.positionKeys, Lr);
              tr.push(rr.x, rr.y, rr.z)
            }
            if (sr.hasRotationChannels) {
              const rr = this._GetRotationAtFrameIndex(sr.rotationKeys, Lr),
                pr = this._QuaternionToEuler(rr);
              tr.push(pr.z, pr.x, pr.y)
            }
            sr.children.length > 0 && this._CollectFrameValues(sr.children, Lr, tr, pr)
          }
      }
      static _GetPositionAtFrameIndex(rr, Lr) {
        if (0 === rr.length) return pr.ra.Zero();
        return rr[Math.max(0, Math.min(Lr, rr.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(rr, Lr) {
        if (0 === rr.length) return pr.Quaternion.Identity();
        return rr[Math.max(0, Math.min(Lr, rr.length - 1))].value.clone()
      }
      static _QuaternionToEuler(rr) {
        const Lr = new pr.Matrix;
        rr.toRotationMatrix(Lr);
        const tr = Lr.m;
        let Kr, Cr, br;
        const kr = Math.sqrt(tr[0] * tr[0] + tr[1] * tr[1]);
        return kr > Dt.b ? (Kr = Math.atan2(tr[6], tr[10]), Cr = Math.atan2(-tr[2], kr), br = Math.atan2(tr[1], tr[0])) : (Kr = Math.atan2(-tr[9], tr[5]), Cr = Math.atan2(-tr[2], kr), br = 0), new pr.ra(sr.Tools.ToDegrees(Kr), sr.Tools.ToDegrees(Cr), sr.Tools.ToDegrees(br))
      }
    }

    function FC(rr) {
      return "string" === typeof rr?.name
    }
    const iC = Symbol("__xml:meta$__"),
      nC = Symbol("__xml:name$__");

    function DC(rr, Lr) {
      Object.prototype.hasOwnProperty.call(rr.metadata, iC) || (rr.metadata[iC] = []), rr.metadata[iC].push(Lr)
    }

    function TC(rr) {
      return (Lr, tr) => {
        Lr[nC] = rr
      }
    }

    function JC() {
      return (rr, Lr) => DC(Lr, {
        kind: "none",
        prop: String(Lr.name),
        ignore: !0
      })
    }

    function WC(rr) {
      return (Lr, tr) => DC(tr, {
        kind: "attr",
        prop: String(tr.name),
        ...rr
      })
    }

    function PC(rr) {
      return (Lr, tr) => DC(tr, {
        kind: "elem",
        prop: String(tr.name),
        ...rr
      })
    }

    function oC(rr) {
      const Lr = "function" === typeof rr ? rr : rr?.constructor,
        tr = Lr?.[Symbol.metadata];
      if (!tr) return [];
      const pr = [];
      let sr = tr;
      for (; sr;) Object.prototype.hasOwnProperty.call(sr, iC) && pr.push(...sr[iC]), sr = Object.getPrototypeOf(sr);
      return pr
    }

    function OC(rr) {
      const Lr = rr?.constructor?.[nC];
      return Lr || void 0
    }

    function AC(rr) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(rr)
    }

    function dC(rr) {
      if (FC(rr)) return rr;
      const Lr = (rr ?? "").trim();
      if (!Lr) return {
        name: ""
      };
      const tr = Lr.indexOf(":");
      if (-1 === tr) return {
        name: Lr
      };
      if (-1 !== Lr.indexOf(":", tr + 1)) return {
        name: Lr
      };
      const pr = Lr.slice(0, tr),
        sr = Lr.slice(tr + 1);
      return AC(pr) && AC(sr) ? {
        ns: pr,
        name: sr
      } : {
        name: Lr
      }
    }

    function IC(rr, Lr) {
      return Lr ? `${Lr}:${rr}` : rr
    }
    const XC = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      MC = Object.freeze({
        number: XC
      });

    function hC(rr) {
      const Lr = rr?.eps ?? XC.eps;
      return {
        eps: Lr,
        maxDecimalsCap: rr?.maxDecimalsCap ?? XC.maxDecimalsCap,
        trimTrailingZeros: rr?.trimTrailingZeros ?? XC.trimTrailingZeros,
        fixedDecimals: rr?.fixedDecimals,
        allowScientific: rr?.allowScientific ?? XC.allowScientific,
        snapNearZero: rr?.snapNearZero ?? XC.snapNearZero,
        zeroThreshold: rr?.zeroThreshold ?? Lr,
        perAttributeEps: rr?.perAttributeEps
      }
    }

    function mC(rr) {
      return {
        number: hC(rr?.number)
      }
    }
    class GC {
      constructor(rr) {
        if (this.o = rr, this._o = rr.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(rr) {
        if (!Number.isFinite(rr)) throw new Error(`Cannot format non-finite number: ${rr}`);
        const Lr = this._o,
          tr = this._clampInt(Lr.maxDecimalsCap ?? 15, 0, 20),
          pr = Lr.trimTrailingZeros ?? !0,
          sr = Lr.snapNearZero ?? !0,
          Kr = Lr.zeroThreshold ?? Lr.eps,
          Cr = 1 / Lr.eps;
        let br, kr = Math.round(rr * Cr) / Cr;
        if (Object.is(kr, -0) && (kr = 0), sr && Math.abs(kr) <= Kr && (kr = 0), br = void 0 !== Lr.fixedDecimals ? this._clampInt(Lr.fixedDecimals, 0, tr) : this._clampInt(Math.ceil(-Math.log10(Lr.eps)), 0, tr), Lr.allowScientific, 0 === br) return String(Math.trunc(kr));
        let Sr = kr.toFixed(br);
        if (pr && void 0 === Lr.fixedDecimals && (Sr = Sr.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(Sr)) throw new Error(`Scientific notation not allowed in XML output: ${Sr}`);
        return Sr
      }
      _clampInt(rr, Lr, tr) {
        return Number.isFinite(rr) ? (rr = Math.trunc(rr), Math.max(Lr, Math.min(tr, rr))) : Lr
      }
    }

    function QC(rr) {
      return rr instanceof Date
    }

    function VC(rr) {
      return "string" === typeof rr
    }

    function zC(rr) {
      return "string" === typeof rr || "number" === typeof rr || "boolean" === typeof rr || "bigint" === typeof rr || QC(rr)
    }

    function UC(rr) {
      return "number" === typeof rr || "boolean" === typeof rr || "bigint" === typeof rr || QC(rr)
    }
    class rb {
      constructor(rr, Lr) {
        this._ns = new Map, this._prefixCount = 0, this._builder = rr, this._format = mC(Lr), this._nFmt = new GC(this._format)
      }
      withNamespace() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        for (const pr of Lr) this._assignNamespace(pr);
        return this
      }
      serialize(rr, Lr) {
        if (!(Lr = Lr ?? OC(rr))) throw new Error("can not find name for given object");
        const tr = dC(Lr);
        tr.ns && this._assignNamespace(tr.ns, "xmlns"), this._gatherNamespaces(rr, new WeakSet);
        const pr = this._builder.ele(null, tr.name);
        for (const [sr, Kr] of Array.from(this._ns.entries())) pr.att("xmlns", Kr, sr);
        this._writeObjectContent(pr, rr, (new WeakSet).add(rr)), this._builder.end()
      }
      _writeObject(rr, Lr, tr) {
        if (tr.has(Lr)) return;
        if (tr.add(Lr), Array.isArray(Lr)) {
          for (const pr of Lr) UC(pr) || (VC(pr) ? this._builder.text(pr) : this._writeObject(rr, pr, tr));
          return
        }
        const pr = OC(Lr);
        if (!pr) return;
        const sr = dC(pr),
          Kr = this._getPrefix(sr),
          Cr = IC(sr.name, Kr);
        rr.ele(null, Cr), this._writeObjectContent(rr, Lr, tr), this._builder.end()
      }
      _getPrefix(rr) {
        if (rr.ns) {
          const Lr = this._ns.get(rr.ns.toLowerCase());
          if ("xmlns" !== Lr) return Lr
        }
      }
      _writeObjectContent(rr, Lr, tr) {
        const pr = oC(Lr) ?? [],
          sr = new Map;
        for (const Cr of pr) {
          const rr = sr.get(Cr.prop) ?? [];
          rr.push(Cr), sr.set(Cr.prop, rr)
        }
        const Kr = Object.keys(Lr).sort(((rr, Lr) => {
          const tr = (sr.get(rr) ?? []).some((rr => "attr" === rr.kind));
          return tr === (sr.get(Lr) ?? []).some((rr => "attr" === rr.kind)) ? 0 : tr ? -1 : 1
        }));
        for (const Cr of Kr) {
          const pr = Lr[Cr];
          if (null === pr || void 0 === pr) continue;
          const Kr = sr.get(Cr);
          if (Kr) {
            if (Kr.some((rr => !0 === rr.ignore || "none" === rr.kind))) continue;
            for (const Lr of Kr) {
              const tr = Lr.name ?? Lr.prop.toLowerCase();
              if (tr) switch (Lr.kind) {
                case "attr": {
                  let sr = null;
                  if ("number" === typeof pr && this._nFmt && (sr = this._nFmt.toString(pr)), Lr.formatter) {
                    sr = new Lr.formatter(this._format).toString(pr)
                  }
                  if (sr = sr ?? pr.toString(), sr) {
                    const Lr = dC(tr),
                      pr = this._getPrefix(Lr),
                      Kr = IC(Lr.name, pr);
                    rr.att(null, Kr, sr)
                  }
                  break
                }
              }
            }
          } else UC(pr) || (VC(pr) ? this._builder.text(pr) : this._writeObject(rr, pr, tr))
        }
      }
      _gatherNamespaces(rr, Lr) {
        if (Lr.has(rr)) return;
        if (Lr.add(rr), Array.isArray(rr)) {
          for (const tr of rr) zC(tr) || this._gatherNamespaces(tr, Lr);
          return
        }
        const tr = OC(rr);
        tr && this._assignNamespace(tr);
        const pr = oC(rr) ?? [],
          sr = new Map;
        for (const Cr of pr) {
          const rr = sr.get(Cr.prop) ?? [];
          rr.push(Cr), sr.set(Cr.prop, rr)
        }
        const Kr = [];
        for (const Cr of Object.keys(rr)) {
          const Lr = rr[Cr];
          if (null === Lr || void 0 === Lr) continue;
          const tr = sr.get(Cr);
          if (tr) {
            if (tr.some((rr => !0 === rr.ignore || "none" === rr.kind))) continue;
            for (const rr of tr) rr.name && this._assignNamespace(rr.name)
          }
          Kr.push(Lr)
        }
        for (const Cr of Kr) zC(Cr) || this._gatherNamespaces(Cr, Lr)
      }
      _assignNamespace(rr, Lr) {
        const tr = dC(rr);
        if (tr?.ns) {
          const rr = tr.ns.toLowerCase();
          this._ns.get(rr) || this._ns.set(rr, Lr ?? this._buildNsPrefix(rr))
        } else if ("xmlns" === Lr) {
          const rr = tr.name.toLowerCase();
          this._ns.get(rr) || this._ns.set(rr, Lr ?? this._buildNsPrefix(rr))
        }
      }
      _buildNsPrefix(rr) {
        let Lr, tr = !1;
        do {
          Lr = "ns" + this._prefixCount++;
          for (const rr of Array.from(this._ns.values()))
            if (rr === Lr) {
              tr = !0;
              break
            }
        } while (tr);
        return Lr
      }
    }
    class Lb {}
    var tb;
    Lb.OpenTag = "<", Lb.CloseTag = ">", Lb.Slash = "/", Lb.Question = "?", Lb.Quote = '"', Lb.Equal = "=", Lb.Space = " ", Lb.Semicolon = ":", Lb.Dec = "<?xml", Lb.Xml = "xml", Lb.Xmlns = "xmlns", Lb.Xsi = "xsi", Lb.VersionKeyword = "version", Lb.EncodingKeyword = "encoding", Lb.StandaloneKeyword = "standalone",
      function(rr) {
        rr[rr.Declaration = 0] = "Declaration", rr[rr.Tag = 1] = "Tag", rr[rr.Attribute = 2] = "Attribute", rr[rr.Text = 3] = "Text"
      }(tb || (tb = {}));
    class pb {
      constructor(rr) {
        this._ctxStack = [], this._d = 0, this._w = rr
      }
      dec(rr, Lr, tr) {
        return this._w.write(Lb.Dec), this._writeAttStr(Lb.VersionKeyword, rr), Lr && this._writeAttStr(Lb.EncodingKeyword, Lr), void 0 !== tr && this._writeAttStr(Lb.StandaloneKeyword, tr ? "yes" : "no"), this._w.write(Lb.Question, Lb.CloseTag), this
      }
      att(rr, Lr, tr) {
        const pr = this._peekContext();
        if (!pr) throw new Error("att() without open element");
        if (pr.closed) throw new Error(`att() after start tag closed for <${pr.name}>`);
        if (this._isXmlnsDecl(rr, Lr)) {
          if (Lr === Lb.Xmlns) pr.defaultNs = tr, this._registerNamespace(pr, "", tr), this._writeAttStr(Lb.Xmlns, tr);
          else if (rr) this._registerNamespace(pr, Lr, tr), this._writeAttStr(`${rr}:${Lr}`, tr);
          else {
            const rr = Lr.slice(6);
            this._registerNamespace(pr, rr, tr), this._writeAttStr(Lr, tr)
          }
          return pr.lastToken = tb.Attribute, this
        }
        let sr = Lr;
        if (rr) {
          sr = `${this._ensurePrefixDeclared(pr,rr)}:${Lr}`
        }
        return pr.lastToken = tb.Attribute, this._writeAttStr(sr, tr), this
      }
      ele(rr, Lr) {
        const tr = this._peekContext();
        tr && this._closeOpenTagIfNeeded(tr);
        let pr = Lr;
        if (rr) {
          pr = `${this._lookupPrefix(rr)??rr}:${Lr}`
        }
        return this._pushContext(pr, ++this._d), this._w.write(Lb.OpenTag, pr), this
      }
      text(rr) {
        const Lr = this._peekContext();
        if (!Lr) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Lr), Lr.lastToken = tb.Text, this._w.write(this._escText(rr)), this
      }
      end() {
        const rr = this._popContext();
        return rr && (this._d--, rr.closed ? this._w.write(Lb.OpenTag, Lb.Slash, rr.name, Lb.CloseTag) : this._w.write(Lb.Slash, Lb.CloseTag)), this
      }
      _pushContext(rr, Lr) {
        const tr = new pb.Context(rr, Lr);
        return this._ctxStack.push(tr), tr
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
      _writeAttStr(rr, Lr) {
        this._w.write(Lb.Space, rr, Lb.Equal, Lb.Quote, this._escAttr(Lr), Lb.Quote)
      }
      _lookupPrefix(rr) {
        let Lr = this._ctxStack.length - 1;
        if (Lr >= 0)
          do {
            const tr = this._ctxStack[Lr--],
              pr = tr.ns2prefix?.get(rr);
            if (pr) return pr
          } while (Lr >= 0)
      }
      _escText(rr) {
        return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(rr) {
        return this._escText(rr).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(rr, Lr) {
        if (rr) return rr === Lb.Xmlns;
        const tr = Lr.length,
          pr = Lb.Xmlns.length;
        return tr >= pr && (Lr.startsWith(Lb.Xmlns) && (Lr.length == pr || Lr[pr] == Lb.Semicolon))
      }
      _registerNamespace(rr, Lr, tr) {
        if (Lr === Lb.Xml || Lr === Lb.Xmlns) throw new Error(`reserved prefix '${Lr}'`);
        const pr = rr.prefix2ns.get(Lr);
        if (pr && pr !== tr) throw new Error(`prefix '${Lr}' already bound to a different namespace`);
        rr.ns2prefix.get(tr) || rr.ns2prefix.set(tr, Lr), rr.prefix2ns.set(Lr, tr)
      }
      _allocPrefix(rr) {
        let Lr = 1;
        for (;;) {
          const tr = "ns" + Lr++;
          if (!rr.prefix2ns.has(tr)) return tr
        }
      }
      _ensurePrefixDeclared(rr, Lr) {
        const tr = this._lookupPrefix(Lr);
        if (tr) return tr;
        if (rr.closed) throw new Error(`can not declare namespace after start tag closed for <${rr.name}>`);
        const pr = this._allocPrefix(rr);
        return this._writeAttStr(`${Lb.Xmlns}:${pr}`, Lr), this._registerNamespace(rr, pr, Lr), pr
      }
      _closeOpenTagIfNeeded(rr) {
        rr.closed || (this._w.write(Lb.CloseTag), rr.closed = !0)
      }
    }
    pb.Context = class {
      constructor(rr, Lr) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = rr, this.depth = Lr
      }
    };
    class sb {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        if (0 === Lr.length) return this;
        const pr = Lr.join("");
        return this._chunks.push(pr), this.count += pr.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Kb {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = rr, this._opts = Lr, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        if (0 === Lr.length) return this;
        const pr = Lr.join("");
        if (0 === pr.length) return this;
        this._pending += pr, this._pendingChars += pr.length;
        const sr = this._opts.flushChars ?? 65536;
        return this._pendingChars >= sr && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const rr = this._encoder.encode(this._pending);
        return this._sink.push(rr), this.count += rr.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const Cb = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      bb = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var kb, Sb;
    ! function(rr) {
      rr.micron = "micron", rr.millimeter = "millimeter", rr.centimeter = "centimeter", rr.inch = "inch", rr.foot = "foot", rr.meter = "meter"
    }(kb || (kb = {})),
    function(rr) {
      rr.model = "model", rr.solidsupport = "solidsupport", rr.support = "support", rr.surface = "surface", rr.other = "other"
    }(Sb || (Sb = {}));
    const Rb = "http://schemas.openxmlformats.org/package/2006/content-types",
      Nb = "http://schemas.openxmlformats.org/package/2006/relationships";
    var yb;
    ! function(rr) {
      rr.Relationships = "application/vnd.openxmlformats-package.relationships+xml", rr.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", rr.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", rr.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", rr.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", rr.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", rr.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", rr.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", rr.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", rr.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", rr.Png = "image/png", rr.Jpeg = "image/jpeg", rr.Tiff = "image/tiff", rr.Xml = "application/xml"
    }(yb || (yb = {}));
    const qb = "_rels/",
      Bb = "3D/",
      ab = "3dmodel.model",
      eb = ".rels",
      Zb = "[Content_Types].xml";
    class vb {
      static IsKnown(rr) {
        return vb.Known.has(rr)
      }
      static IsThreeDimModel(rr) {
        return rr === vb.ThreeDimModel
      }
    }
    vb.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", vb.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", vb.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", vb.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", vb.Known = new Set([vb.ThreeDimModel, vb.Thumbnail, vb.PrintTicket, vb.MustPreserve]);
    let wb = (() => {
        let rr, Lr, tr = [TC({
            ns: Rb,
            name: "Types"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.items = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfContentTypes"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      xb = (() => {
        let rr, Lr, tr, pr, sr = [TC({
            ns: Rb,
            name: "Default"
          })],
          Kr = [],
          Cr = [],
          br = [],
          kr = [],
          Sr = [];
        Lr = class {
          constructor(rr, Lr) {
            this.ext = (0, fr.j)(this, Cr, void 0), this.ct = ((0, fr.j)(this, br), (0, fr.j)(this, kr, void 0)), (0, fr.j)(this, Sr), this.ext = rr, this.ct = Lr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfContentType"), (() => {
          const Rr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: {
              ns: Rb,
              name: "Extension"
            }
          })], pr = [WC({
            name: {
              ns: Rb,
              name: "ContentType"
            }
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: rr => "ext" in rr,
              get: rr => rr.ext,
              set: (rr, Lr) => {
                rr.ext = Lr
              }
            },
            metadata: Rr
          }, Cr, br), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: rr => "ct" in rr,
              get: rr => rr.ct,
              set: (rr, Lr) => {
                rr.ct = Lr
              }
            },
            metadata: Rr
          }, kr, Sr), (0, fr.h)(null, rr = {
            value: Lr
          }, sr, {
            kind: "class",
            name: Lr.name,
            metadata: Rr
          }, null, Kr), Lr = rr.value, Rr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rr
          }), (0, fr.j)(Lr, Kr)
        })(), Lr
      })(),
      jb = (() => {
        let rr, Lr, tr = [TC({
            ns: Nb,
            name: "Relationships"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.items = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfRelationships"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      gb = (() => {
        let rr, Lr, tr, pr, sr, Kr = [TC({
            ns: Nb,
            name: "Relationship"
          })],
          Cr = [],
          br = [],
          kr = [],
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        Lr = class {
          constructor(rr, Lr, tr) {
            this.id = (0, fr.j)(this, br, void 0), this.type = ((0, fr.j)(this, kr), (0, fr.j)(this, Sr, void 0)), this.target = ((0, fr.j)(this, Rr), (0, fr.j)(this, Nr, void 0)), (0, fr.j)(this, yr), this.id = rr, this.type = Lr, this.target = tr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfRelationship"), (() => {
          const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "Id"
          })], pr = [WC({
            name: "Type"
          })], sr = [WC({
            name: "Target"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: rr => "id" in rr,
              get: rr => rr.id,
              set: (rr, Lr) => {
                rr.id = Lr
              }
            },
            metadata: qr
          }, br, kr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: rr => "type" in rr,
              get: rr => rr.type,
              set: (rr, Lr) => {
                rr.type = Lr
              }
            },
            metadata: qr
          }, Sr, Rr), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: rr => "target" in rr,
              get: rr => rr.target,
              set: (rr, Lr) => {
                rr.target = Lr
              }
            },
            metadata: qr
          }, Nr, yr), (0, fr.h)(null, rr = {
            value: Lr
          }, Kr, {
            kind: "class",
            name: Lr.name,
            metadata: qr
          }, null, Cr), Lr = rr.value, qr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qr
          }), (0, fr.j)(Lr, Cr)
        })(), Lr
      })();
    class cb {
      constructor(rr, Lr, tr) {
        this.contentTypes = rr, this.relationships = Lr, this.model = tr
      }
    }
    class lb {
      static Zero() {
        return new lb([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(rr) {
        this.values = rr
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class fb {
      constructor(rr) {
        this.o = rr, this._f = new GC(rr)
      }
      toString(rr) {
        return rr.values.map((rr => this._f.toString(rr))).join(" ")
      }
    }
    let ub = (() => {
        let rr, Lr, tr, pr, sr, Kr = [TC({
            ns: Cb,
            name: "model"
          })],
          Cr = [],
          br = [],
          kr = [],
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        Lr = class {
          constructor() {
            this.unit = (0, fr.j)(this, br, kb.millimeter), this.requiredextensions = ((0, fr.j)(this, kr), (0, fr.j)(this, Sr, void 0)), this.recommendedextensions = ((0, fr.j)(this, Rr), (0, fr.j)(this, Nr, void 0)), this.metadata = (0, fr.j)(this, yr)
          }
        };
        return (0, fr.k)(Lr, "ThreeMfModel"), (() => {
          const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "unit"
          })], pr = [WC({
            name: "requiredextensions"
          })], sr = [WC({
            name: "recommendedextensions"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: rr => "unit" in rr,
              get: rr => rr.unit,
              set: (rr, Lr) => {
                rr.unit = Lr
              }
            },
            metadata: qr
          }, br, kr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: rr => "requiredextensions" in rr,
              get: rr => rr.requiredextensions,
              set: (rr, Lr) => {
                rr.requiredextensions = Lr
              }
            },
            metadata: qr
          }, Sr, Rr), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: rr => "recommendedextensions" in rr,
              get: rr => rr.recommendedextensions,
              set: (rr, Lr) => {
                rr.recommendedextensions = Lr
              }
            },
            metadata: qr
          }, Nr, yr), (0, fr.h)(null, rr = {
            value: Lr
          }, Kr, {
            kind: "class",
            name: Lr.name,
            metadata: qr
          }, null, Cr), Lr = rr.value, qr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qr
          })
        })(), Lr.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, fr.j)(Lr, Cr), Lr
      })(),
      Hb = (() => {
        let rr, Lr, tr, pr, sr, Kr = [TC({
            ns: Cb,
            name: "meta"
          })],
          Cr = [],
          br = [],
          kr = [],
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        Lr = class {
          constructor(rr, Lr, tr, pr) {
            this.name = (0, fr.j)(this, br, void 0), this.preserve = ((0, fr.j)(this, kr), (0, fr.j)(this, Sr, void 0)), this.type = ((0, fr.j)(this, Rr), (0, fr.j)(this, Nr, void 0)), this.value = (0, fr.j)(this, yr), this.name = rr, this.value = Lr, this.preserve = tr, this.type = pr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfMeta"), (() => {
          const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "name"
          })], pr = [WC({
            name: "preserve"
          })], sr = [WC({
            name: "type"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: rr => "name" in rr,
              get: rr => rr.name,
              set: (rr, Lr) => {
                rr.name = Lr
              }
            },
            metadata: qr
          }, br, kr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: rr => "preserve" in rr,
              get: rr => rr.preserve,
              set: (rr, Lr) => {
                rr.preserve = Lr
              }
            },
            metadata: qr
          }, Sr, Rr), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: rr => "type" in rr,
              get: rr => rr.type,
              set: (rr, Lr) => {
                rr.type = Lr
              }
            },
            metadata: qr
          }, Nr, yr), (0, fr.h)(null, rr = {
            value: Lr
          }, Kr, {
            kind: "class",
            name: Lr.name,
            metadata: qr
          }, null, Cr), Lr = rr.value, qr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qr
          }), (0, fr.j)(Lr, Cr)
        })(), Lr
      })(),
      Eb = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "metadatagroup"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfMetadataGroup"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      Yb = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "resources"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.object = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfResources"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      Fb = (() => {
        let rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr = [TC({
            ns: Cb,
            name: "object"
          })],
          Rr = [],
          Nr = [],
          yr = [],
          qr = [],
          Br = [],
          ar = [],
          er = [],
          Zr = [],
          vr = [],
          wr = [],
          xr = [],
          jr = [],
          gr = [],
          cr = [],
          lr = [];
        Lr = class {
          constructor(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.model;
            this.id = (0, fr.j)(this, Nr, void 0), this.type = ((0, fr.j)(this, yr), (0, fr.j)(this, qr, void 0)), this.thumbnail = ((0, fr.j)(this, Br), (0, fr.j)(this, ar, void 0)), this.partnumber = ((0, fr.j)(this, er), (0, fr.j)(this, Zr, void 0)), this.name = ((0, fr.j)(this, vr), (0, fr.j)(this, wr, void 0)), this.pid = ((0, fr.j)(this, xr), (0, fr.j)(this, jr, void 0)), this.pindex = ((0, fr.j)(this, gr), (0, fr.j)(this, cr, void 0)), this.metadatagroup = (0, fr.j)(this, lr), this.id = rr, this.type = Lr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfObject"), (() => {
          const ur = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "id"
          })], pr = [WC({
            name: "type"
          })], sr = [WC({
            name: "thumbnail"
          })], Kr = [WC({
            name: "partnumber"
          })], Cr = [WC({
            name: "name"
          })], br = [WC({
            name: "pid"
          })], kr = [WC({
            name: "pindex"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: rr => "id" in rr,
              get: rr => rr.id,
              set: (rr, Lr) => {
                rr.id = Lr
              }
            },
            metadata: ur
          }, Nr, yr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: rr => "type" in rr,
              get: rr => rr.type,
              set: (rr, Lr) => {
                rr.type = Lr
              }
            },
            metadata: ur
          }, qr, Br), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: rr => "thumbnail" in rr,
              get: rr => rr.thumbnail,
              set: (rr, Lr) => {
                rr.thumbnail = Lr
              }
            },
            metadata: ur
          }, ar, er), (0, fr.h)(null, null, Kr, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: rr => "partnumber" in rr,
              get: rr => rr.partnumber,
              set: (rr, Lr) => {
                rr.partnumber = Lr
              }
            },
            metadata: ur
          }, Zr, vr), (0, fr.h)(null, null, Cr, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: rr => "name" in rr,
              get: rr => rr.name,
              set: (rr, Lr) => {
                rr.name = Lr
              }
            },
            metadata: ur
          }, wr, xr), (0, fr.h)(null, null, br, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: rr => "pid" in rr,
              get: rr => rr.pid,
              set: (rr, Lr) => {
                rr.pid = Lr
              }
            },
            metadata: ur
          }, jr, gr), (0, fr.h)(null, null, kr, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: rr => "pindex" in rr,
              get: rr => rr.pindex,
              set: (rr, Lr) => {
                rr.pindex = Lr
              }
            },
            metadata: ur
          }, cr, lr), (0, fr.h)(null, rr = {
            value: Lr
          }, Sr, {
            kind: "class",
            name: Lr.name,
            metadata: ur
          }, null, Rr), Lr = rr.value, ur && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ur
          }), (0, fr.j)(Lr, Rr)
        })(), Lr
      })(),
      ib = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "mesh"
          })],
          pr = [];
        Lr = class {
          constructor(rr, Lr) {
            this.vertices = rr ?? new nb, this.triangles = Lr ?? new Tb
          }
        };
        return (0, fr.k)(Lr, "ThreeMfMesh"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      nb = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "vertices"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfVertices"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      Db = (() => {
        let rr, Lr, tr, pr, sr, Kr = [TC({
            ns: Cb,
            name: "vertex"
          })],
          Cr = [],
          br = [],
          kr = [],
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        Lr = class {
          constructor() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, fr.j)(this, br, void 0), this.y = ((0, fr.j)(this, kr), (0, fr.j)(this, Sr, void 0)), this.z = ((0, fr.j)(this, Rr), (0, fr.j)(this, Nr, void 0)), (0, fr.j)(this, yr), this.x = rr, this.y = Lr, this.z = tr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfVertex"), (() => {
          const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "x"
          })], pr = [WC({
            name: "y"
          })], sr = [WC({
            name: "z"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: rr => "x" in rr,
              get: rr => rr.x,
              set: (rr, Lr) => {
                rr.x = Lr
              }
            },
            metadata: qr
          }, br, kr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: rr => "y" in rr,
              get: rr => rr.y,
              set: (rr, Lr) => {
                rr.y = Lr
              }
            },
            metadata: qr
          }, Sr, Rr), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: rr => "z" in rr,
              get: rr => rr.z,
              set: (rr, Lr) => {
                rr.z = Lr
              }
            },
            metadata: qr
          }, Nr, yr), (0, fr.h)(null, rr = {
            value: Lr
          }, Kr, {
            kind: "class",
            name: Lr.name,
            metadata: qr
          }, null, Cr), Lr = rr.value, qr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qr
          }), (0, fr.j)(Lr, Cr)
        })(), Lr
      })(),
      Tb = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "triangles"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfTriangles"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      Jb = (() => {
        let rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr = [TC({
            ns: Cb,
            name: "triangle"
          })],
          Rr = [],
          Nr = [],
          yr = [],
          qr = [],
          Br = [],
          ar = [],
          er = [],
          Zr = [],
          vr = [],
          wr = [],
          xr = [],
          jr = [],
          gr = [],
          cr = [],
          lr = [];
        Lr = class {
          constructor(rr, Lr, tr) {
            this.v1 = (0, fr.j)(this, Nr, void 0), this.v2 = ((0, fr.j)(this, yr), (0, fr.j)(this, qr, void 0)), this.v3 = ((0, fr.j)(this, Br), (0, fr.j)(this, ar, void 0)), this.p1 = ((0, fr.j)(this, er), (0, fr.j)(this, Zr, void 0)), this.p2 = ((0, fr.j)(this, vr), (0, fr.j)(this, wr, void 0)), this.p3 = ((0, fr.j)(this, xr), (0, fr.j)(this, jr, void 0)), this.pid = ((0, fr.j)(this, gr), (0, fr.j)(this, cr, void 0)), (0, fr.j)(this, lr), this.v1 = rr, this.v2 = Lr, this.v3 = tr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfTriangle"), (() => {
          const ur = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "v1"
          })], pr = [WC({
            name: "v2"
          })], sr = [WC({
            name: "v3"
          })], Kr = [WC({
            name: "p1"
          })], Cr = [WC({
            name: "p2"
          })], br = [WC({
            name: "p3"
          })], kr = [WC({
            name: "pid"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: rr => "v1" in rr,
              get: rr => rr.v1,
              set: (rr, Lr) => {
                rr.v1 = Lr
              }
            },
            metadata: ur
          }, Nr, yr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: rr => "v2" in rr,
              get: rr => rr.v2,
              set: (rr, Lr) => {
                rr.v2 = Lr
              }
            },
            metadata: ur
          }, qr, Br), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: rr => "v3" in rr,
              get: rr => rr.v3,
              set: (rr, Lr) => {
                rr.v3 = Lr
              }
            },
            metadata: ur
          }, ar, er), (0, fr.h)(null, null, Kr, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: rr => "p1" in rr,
              get: rr => rr.p1,
              set: (rr, Lr) => {
                rr.p1 = Lr
              }
            },
            metadata: ur
          }, Zr, vr), (0, fr.h)(null, null, Cr, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: rr => "p2" in rr,
              get: rr => rr.p2,
              set: (rr, Lr) => {
                rr.p2 = Lr
              }
            },
            metadata: ur
          }, wr, xr), (0, fr.h)(null, null, br, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: rr => "p3" in rr,
              get: rr => rr.p3,
              set: (rr, Lr) => {
                rr.p3 = Lr
              }
            },
            metadata: ur
          }, jr, gr), (0, fr.h)(null, null, kr, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: rr => "pid" in rr,
              get: rr => rr.pid,
              set: (rr, Lr) => {
                rr.pid = Lr
              }
            },
            metadata: ur
          }, cr, lr), (0, fr.h)(null, rr = {
            value: Lr
          }, Sr, {
            kind: "class",
            name: Lr.name,
            metadata: ur
          }, null, Rr), Lr = rr.value, ur && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ur
          }), (0, fr.j)(Lr, Rr)
        })(), Lr
      })(),
      Wb = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "components"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.component = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfComponents"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      Pb = (() => {
        let rr, Lr, tr, pr, sr = [TC({
            ns: Cb,
            name: "component"
          })],
          Kr = [],
          Cr = [],
          br = [],
          kr = [],
          Sr = [];
        Lr = class {
          constructor(rr, Lr) {
            this.objectid = (0, fr.j)(this, Cr, void 0), this.transform = ((0, fr.j)(this, br), (0, fr.j)(this, kr, void 0)), (0, fr.j)(this, Sr), this.objectid = rr, this.transform = Lr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfComponent"), (() => {
          const Rr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "objectid"
          })], pr = [WC({
            name: "transform",
            formatter: fb
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: rr => "objectid" in rr,
              get: rr => rr.objectid,
              set: (rr, Lr) => {
                rr.objectid = Lr
              }
            },
            metadata: Rr
          }, Cr, br), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: rr => "transform" in rr,
              get: rr => rr.transform,
              set: (rr, Lr) => {
                rr.transform = Lr
              }
            },
            metadata: Rr
          }, kr, Sr), (0, fr.h)(null, rr = {
            value: Lr
          }, sr, {
            kind: "class",
            name: Lr.name,
            metadata: Rr
          }, null, Kr), Lr = rr.value, Rr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rr
          }), (0, fr.j)(Lr, Kr)
        })(), Lr
      })(),
      ob = (() => {
        let rr, Lr, tr, pr = [TC({
            ns: Cb,
            name: "basematerials"
          })],
          sr = [],
          Kr = [],
          Cr = [];
        Lr = class {
          constructor(rr) {
            this.id = (0, fr.j)(this, Kr, void 0), this.base = ((0, fr.j)(this, Cr), []), this.id = rr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfBaseMaterials"), (() => {
          const br = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "id"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: rr => "id" in rr,
              get: rr => rr.id,
              set: (rr, Lr) => {
                rr.id = Lr
              }
            },
            metadata: br
          }, Kr, Cr), (0, fr.h)(null, rr = {
            value: Lr
          }, pr, {
            kind: "class",
            name: Lr.name,
            metadata: br
          }, null, sr), Lr = rr.value, br && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: br
          }), (0, fr.j)(Lr, sr)
        })(), Lr
      })(),
      Ob = (() => {
        let rr, Lr, tr, pr, sr = [TC({
            ns: Cb,
            name: "base"
          })],
          Kr = [],
          Cr = [],
          br = [],
          kr = [],
          Sr = [];
        Lr = class {
          constructor(rr, Lr) {
            this.name = (0, fr.j)(this, Cr, void 0), this.displaycolor = ((0, fr.j)(this, br), (0, fr.j)(this, kr, void 0)), (0, fr.j)(this, Sr), this.name = rr, this.displaycolor = Lr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfBase"), (() => {
          const Rr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "name"
          })], pr = [WC({
            name: "displaycolor"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: rr => "name" in rr,
              get: rr => rr.name,
              set: (rr, Lr) => {
                rr.name = Lr
              }
            },
            metadata: Rr
          }, Cr, br), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: rr => "displaycolor" in rr,
              get: rr => rr.displaycolor,
              set: (rr, Lr) => {
                rr.displaycolor = Lr
              }
            },
            metadata: Rr
          }, kr, Sr), (0, fr.h)(null, rr = {
            value: Lr
          }, sr, {
            kind: "class",
            name: Lr.name,
            metadata: Rr
          }, null, Kr), Lr = rr.value, Rr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Rr
          }), (0, fr.j)(Lr, Kr)
        })(), Lr
      })(),
      Ab = (() => {
        let rr, Lr, tr = [TC({
            ns: Cb,
            name: "build"
          })],
          pr = [];
        Lr = class {
          constructor() {
            this.item = []
          }
        };
        return (0, fr.k)(Lr, "ThreeMfBuild"), (() => {
          const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, fr.h)(null, rr = {
            value: Lr
          }, tr, {
            kind: "class",
            name: Lr.name,
            metadata: sr
          }, null, pr), Lr = rr.value, sr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sr
          }), (0, fr.j)(Lr, pr)
        })(), Lr
      })(),
      db = (() => {
        let rr, Lr, tr, pr, sr, Kr = [TC({
            ns: Cb,
            name: "item"
          })],
          Cr = [],
          br = [],
          kr = [],
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        Lr = class {
          constructor(rr, Lr, tr) {
            this.objectid = (0, fr.j)(this, br, void 0), this.transform = ((0, fr.j)(this, kr), (0, fr.j)(this, Sr, void 0)), this.partnumber = ((0, fr.j)(this, Rr), (0, fr.j)(this, Nr, void 0)), this.metadatagroup = (0, fr.j)(this, yr), this.objectid = rr, this.transform = Lr, this.partnumber = tr
          }
        };
        return (0, fr.k)(Lr, "ThreeMfItem"), (() => {
          const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          tr = [WC({
            name: "objectid"
          })], pr = [WC({
            name: "transform",
            formatter: fb
          })], sr = [WC({
            name: "partnumber"
          })], (0, fr.h)(null, null, tr, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: rr => "objectid" in rr,
              get: rr => rr.objectid,
              set: (rr, Lr) => {
                rr.objectid = Lr
              }
            },
            metadata: qr
          }, br, kr), (0, fr.h)(null, null, pr, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: rr => "transform" in rr,
              get: rr => rr.transform,
              set: (rr, Lr) => {
                rr.transform = Lr
              }
            },
            metadata: qr
          }, Sr, Rr), (0, fr.h)(null, null, sr, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: rr => "partnumber" in rr,
              get: rr => rr.partnumber,
              set: (rr, Lr) => {
                rr.partnumber = Lr
              }
            },
            metadata: qr
          }, Nr, yr), (0, fr.h)(null, rr = {
            value: Lr
          }, Kr, {
            kind: "class",
            name: Lr.name,
            metadata: qr
          }, null, Cr), Lr = rr.value, qr && Object.defineProperty(Lr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qr
          }), (0, fr.j)(Lr, Cr)
        })(), Lr
      })();
    class Ib {
      constructor(rr, Lr) {
        this._object = new Fb(rr, Lr)
      }
      withName(rr) {
        return this._object.name = rr, this
      }
      withThumbnail(rr) {
        return this._object.thumbnail = rr, this
      }
      withProperty(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = rr, this._object.id = Lr, this
      }
      build() {
        return this._object
      }
      reset(rr, Lr) {
        this._object = new Fb(rr, Lr)
      }
    }
    class Xb extends Ib {
      constructor(rr) {
        super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.model), this._object.content = new Wb
      }
      withComponent(rr, Lr) {
        return this._object.content.component.push(new Pb(rr, Lr)), this
      }
    }
    class Mb extends Ib {
      constructor(rr) {
        super(rr, Sb.model)
      }
      withPostProcessHandlers(rr, Lr) {
        return this._vh = rr, this._th = Lr, this
      }
      withData(rr) {
        return this._object.content = this._buildMesh(rr), this
      }
      withMaterial(rr, Lr) {
        return this._object.pid = rr, this._object.pindex = Lr, this
      }
      _buildMesh(rr) {
        const Lr = this._buildVertices(rr.positions),
          tr = this._buildTriangle(rr.indices);
        return new ib(Lr, tr)
      }
      _buildVertices(rr) {
        const Lr = new nb;
        if (rr)
          for (let tr = 0; tr < rr.length;) {
            const pr = rr[tr++],
              sr = rr[tr++],
              Kr = rr[tr++];
            let Cr = new Db(pr, sr, Kr);
            this._vh && (Cr = this._vh(Cr)), Lr.vertex.push(Cr)
          }
        return Lr
      }
      _buildTriangle(rr) {
        const Lr = new Tb;
        if (rr)
          for (let tr = 0; tr < rr.length;) {
            const pr = rr[tr++],
              sr = rr[tr++],
              Kr = rr[tr++];
            let Cr = new Jb(pr, sr, Kr);
            this._th && (Cr = this._th(Cr)), Lr.triangle.push(Cr)
          }
        return Lr
      }
    }
    class hb {
      constructor(rr) {
        this._m = new ob(rr)
      }
      withColor(rr, Lr) {
        this._m.base = this._m.base ?? [];
        let tr = this._m.base.find((Lr => Lr.name.toLowerCase() === rr.toLowerCase()));
        return tr ? (tr.displaycolor = this._rgbaToHex(Lr), this) : (tr = new Ob(rr, this._rgbaToHex(Lr)), this._m.base.push(tr), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(rr) {
        const Lr = rr => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(rr, 1 / 2.2)))),
          tr = Lr(rr.r).toString(16).padStart(2, "0").toUpperCase(),
          pr = Lr(rr.g).toString(16).padStart(2, "0").toUpperCase(),
          sr = Lr(rr.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof rr.a) {
          return `#${tr}${pr}${sr}${Math.round(Math.min(255,Math.max(0,255*rr.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${tr}${pr}${sr}`
      }
    }
    class mb {
      constructor() {
        this._model = new ub, this._objects = new Map
      }
      withMetaData(rr, Lr, tr, pr) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Hb(rr, Lr, tr, pr)), this
      }
      withMaterial(rr) {
        return rr instanceof hb && (rr = rr.build()), rr && (this._model.resources = this._model.resources ?? new Yb, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(rr)), this
      }
      withMesh(rr) {
        return rr instanceof Mb && (rr = rr.build()), this._model.resources = this._model.resources ?? new Yb, this._model.resources.object.push(rr), this
      }
      withComponents(rr) {
        return rr instanceof Xb && (rr = rr.build()), this._model.resources = this._model.resources ?? new Yb, this._model.resources.object.push(rr), this
      }
      withBuild(rr, Lr, tr) {
        return this._model.build = this._model.build ?? new Ab, this._model.build.item?.push(new db(rr, Lr, tr)), this
      }
      withUnit(rr) {
        return this._model.unit = rr, this
      }
      reset() {
        return this._model = new ub, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    mb.KnownMetaSet = new Set(ub.KnownMeta.map((rr => rr.toLowerCase())));
    class Gb {
      withContentType(rr) {
        this._cts || (this._cts = new wb);
        const Lr = this._cts.items;
        return Lr.some((Lr => Lr.ext === rr.ext && Lr.ct === rr.ct)) || Lr.push(rr), this
      }
      withRelationship(rr) {
        this._rs || (this._rs = new jb);
        const Lr = this._rs.items;
        return Lr.some((Lr => Lr.id === rr.id)) || Lr.push(rr), this.withContentType(new xb("rels", yb.Relationships)), this
      }
      withModel(rr) {
        return rr instanceof mb && (rr = rr.build()), this._m = rr, this.withContentType(new xb("model", yb.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const rr = `${Bb}${ab}`;
        if (!this._rs) {
          const Lr = `/${rr}`;
          this.withRelationship(new gb("rel0", vb.ThreeDimModel, Lr))
        }
        return new cb(this._cts, this._rs, this._m)
      }
    }
    class Qb {
      constructor(rr) {
        this._o = rr
      }
      get options() {
        return this._o
      }
      async serializeAsync(rr) {
        const Lr = await this.ensureZipLibReadyAsync();
        if (!Lr) return;
        const tr = Lr.Zip,
          pr = Lr.ZipDeflate;
        if (!tr || !pr) throw new Error("fflate Zip / ZipDeflate not available");
        const sr = function(rr, Lr, tr) {
          const sr = new pr(Lr, {
            level: 6
          });
          rr.add(sr);
          const Kr = function(rr) {
              return {
                push: (Lr, tr) => rr.push(Lr, tr)
              }
            }(sr),
            Cr = new Kb(Kr),
            br = new pb(Cr).dec("1.0", "UTF-8");
          new rb(br).serialize(tr), Cr.finish()
        };
        for (var Kr = arguments.length, Cr = new Array(Kr > 1 ? Kr - 1 : 0), br = 1; br < Kr; br++) Cr[br - 1] = arguments[br];
        const kr = this.toDocument(...Cr);
        if (!kr) return;
        const Sr = new tr(rr);
        sr(Sr, Zb, kr.contentTypes), sr(Sr, `${qb}${eb}`, kr.relationships), sr(Sr, `${Bb}${ab}`, kr.model), Sr.end()
      }
      toDocument() {
        const rr = (new mb).withUnit(this._o?.unit ?? kb.millimeter);
        if (this.options.metadata)
          for (const sr in this.options.metadata) rr.withMetaData(sr, this.options.metadata[sr]);
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return (new Gb).withModel(this.toModel(rr, ...tr)).build()
      }
    }
    class Vb {
      static async SerializeToMemoryAsync(rr) {
        const Lr = new Array;
        let tr = 0;
        for (var pr = arguments.length, sr = new Array(pr > 1 ? pr - 1 : 0), Kr = 1; Kr < pr; Kr++) sr[Kr - 1] = arguments[Kr];
        if (await rr.serializeAsync((function(rr, pr, sr) {
            Lr.push(pr), tr += pr.length
          }), ...sr), !tr) return;
        const Cr = new Uint8Array(tr);
        let br = 0;
        for (const kr of Lr) Cr.set(kr, br), br += kr.length;
        return Cr
      }
    }
    class zb {}
    zb.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Ub {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = rr, this._to = Lr, this._step = tr, this._i = rr
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const rr = this._i;
        return this._i += this._step, rr
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class rk extends Qb {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...rk.DefaultOptions,
          ...rr
        })
      }
      toModel(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        tr = tr.filter((rr => rr instanceof Rp.c || rr instanceof qr.b));
        const sr = new Ub,
          Kr = rr,
          Cr = new Map,
          br = this.options.exportInstances ? [] : null;
        for (let kr = 0; kr < tr.length; kr++) {
          const rr = tr[kr];
          if (rr instanceof qr.b) {
            br?.push(rr);
            continue
          }
          const Lr = rr.name || `mesh${kr}`,
            pr = rr.getWorldMatrix(),
            Sr = this._handleBabylonTo3mfMatrixTransformToRef(pr, lb.Zero()),
            Rr = rr.hY;
          if (void 0 === Rr) continue;
          const Nr = 1 == Rr.length;
          for (let tr = 0; tr < Rr.length; tr++) {
            const pr = Rr[tr],
              br = this._extractSubMesh(rr, pr);
            if (br) {
              const rr = Nr ? `${Lr}` : `${Lr}_${tr}`,
                kr = new Mb(sr.next()).withData(br).withName(rr).build();
              Kr.withMesh(kr), Kr.withBuild(kr.id, Sr), Cr.set(pr, kr)
            }
          }
        }
        if (br && br.length) {
          const rr = this._groupBy(br, (rr => rr.fSr));
          for (const [Lr, tr] of Array.from(rr.entries()))
            if (tr && tr.length)
              for (let rr = 0; rr < tr.length; rr++) {
                const pr = tr[rr].getWorldMatrix(),
                  sr = Lr.hY;
                for (let rr = 0; rr < sr.length; rr++) {
                  const Lr = sr[rr],
                    tr = Cr.get(Lr);
                  tr && Kr.withBuild(tr.id, this._handleBabylonTo3mfMatrixTransformToRef(pr, lb.Zero()))
                }
              }
        }
        return Kr.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const rr = globalThis;
          return rr.fflate || await sr.Tools.LoadScriptAsync(zb.FFLATEUrl), rr.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(rr, Lr) {
        const tr = rr.zKr();
        if (!tr) return;
        const pr = rr.getVerticesData(rk._PositionKind);
        if (!pr) return;
        if (0 == Lr.indexStart && Lr.indexCount == tr.length) return {
          positions: pr,
          indices: tr
        };
        const sr = Lr.indexStart,
          Kr = new Map,
          Cr = [],
          br = new Uint32Array(Lr.indexCount);
        for (let kr = 0; kr < Lr.indexCount; kr++) {
          const rr = tr[sr + kr];
          let Lr = Kr.get(rr);
          if (void 0 === Lr) {
            Lr = Kr.size, Kr.set(rr, Lr);
            const tr = 3 * rr;
            Cr.push(pr[tr], pr[tr + 1], pr[tr + 2])
          }
          br[kr] = Lr
        }
        return {
          positions: new Float32Array(Cr),
          indices: br
        }
      }
      _groupBy(rr, Lr) {
        const tr = new Map;
        for (const pr of rr) {
          const rr = Lr(pr),
            sr = tr.get(rr);
          sr ? sr.push(pr) : tr.set(rr, [pr])
        }
        return tr
      }
      _handleBabylonTo3mfMatrixTransformToRef(rr, Lr) {
        const tr = rr.multiplyToRef(rk._R_BJS_TO_3MF, Pr.c.Zero()).m;
        return Lr.values = [tr[0], tr[1], tr[2], tr[4], tr[5], tr[6], tr[8], tr[9], tr[10], tr[12], tr[13], tr[14]], Lr
      }
    }
    rk.DefaultOptions = {
      unit: kb.meter,
      exportInstances: !1
    }, rk._PositionKind = "position", rk._R_BJS_TO_3MF = Pr.c.RotationX(Math.PI / 2).multiply(Pr.c.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);