export const id = 297;
export const ids = [297, 302];
export const modules = {
  57638: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re
    });
    var le = je(57578),
      Me = je(44410);
    let ae = !1;

    function Re() {
      ae || (ae = !0, Me.c.prototype._sphericalPolynomialTargetSize = 0, Me.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Me.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = le.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ee => {
              this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(ee) {
          this._texture && (this._texture._sphericalPolynomial = ee)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  41040: (ee, Qe, je) => {
    je.d(Qe, {
      Color3: () => le.d,
      e: () => le.h
    });
    var le = je(41046);
    (0, le.j)()
  },
  41610: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(41618);
    class Me {
      static GetPlanes(ee) {
        const Qe = [];
        for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
        return Me.GetPlanesToRef(ee, Qe), Qe
      }
      static GetNearPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
      }
      static GetFarPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
      }
      static GetLeftPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
      }
      static GetRightPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[0], Qe.normal.y = je[7] - je[4], Qe.normal.z = je[11] - je[8], Qe.d = je[15] - je[12], Qe.normalize()
      }
      static GetTopPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[1], Qe.normal.y = je[7] - je[5], Qe.normal.z = je[11] - je[9], Qe.d = je[15] - je[13], Qe.normalize()
      }
      static GetBottomPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[1], Qe.normal.y = je[7] + je[5], Qe.normal.z = je[11] + je[9], Qe.d = je[15] + je[13], Qe.normalize()
      }
      static GetPlanesToRef(ee, Qe) {
        Me.GetNearPlaneToRef(ee, Qe[0]), Me.GetFarPlaneToRef(ee, Qe[1]), Me.GetLeftPlaneToRef(ee, Qe[2]), Me.GetRightPlaneToRef(ee, Qe[3]), Me.GetTopPlaneToRef(ee, Qe[4]), Me.GetBottomPlaneToRef(ee, Qe[5])
      }
      static IsPointInFrustum(ee, Qe) {
        for (let je = 0; je < 6; je++)
          if (Qe[je].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  41618: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(40916);
    class Me {
      constructor(ee, Qe, je, Me) {
        this.normal = new le.q(ee, Qe, je), this.d = Me
      }
      XRe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Me(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ee = this.normal.getHashCode();
        return ee = 397 * ee ^ this.d, ee
      }
      normalize() {
        const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Qe = 0;
        return 0 !== ee && (Qe = 1 / ee), this.normal.x *= Qe, this.normal.y *= Qe, this.normal.z *= Qe, this.d *= Qe, this
      }
      transform(ee) {
        const Qe = Me._TmpMatrix;
        ee.invertToRef(Qe);
        const je = Qe.m,
          le = this.normal.x,
          ae = this.normal.y,
          Re = this.normal.z,
          ne = this.d,
          Ye = le * je[0] + ae * je[1] + Re * je[2] + ne * je[3],
          re = le * je[4] + ae * je[5] + Re * je[6] + ne * je[7],
          oe = le * je[8] + ae * je[9] + Re * je[10] + ne * je[11],
          Ke = le * je[12] + ae * je[13] + Re * je[14] + ne * je[15];
        return new Me(Ye, re, oe, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Qe, je) {
        const le = Qe.x - ee.x,
          Me = Qe.y - ee.y,
          ae = Qe.z - ee.z,
          Re = je.x - ee.x,
          ne = je.y - ee.y,
          Ye = je.z - ee.z,
          re = Me * Ye - ae * ne,
          oe = ae * Re - le * Ye,
          Ke = le * ne - Me * Re,
          ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
        let Ae;
        return Ae = 0 !== ie ? 1 / ie : 0, this.normal.x = re * Ae, this.normal.y = oe * Ae, this.normal.z = Ke * Ae, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Qe) {
        return le.q.Dot(this.normal, ee) <= Qe
      }
      signedDistanceTo(ee) {
        return le.q.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new Me(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Qe, je) {
        const le = new Me(0, 0, 0, 0);
        return le.copyFromPoints(ee, Qe, je), le
      }
      static FromPositionAndNormal(ee, Qe) {
        const je = new Me(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Qe, je)
      }
      static FromPositionAndNormalToRef(ee, Qe, je) {
        return je.normal.fC(Qe), je.normal.normalize(), je.d = -ee.dot(je.normal), je
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Qe, je) {
        const Me = -(Qe.x * ee.x + Qe.y * ee.y + Qe.z * ee.z);
        return le.q.Dot(je, Qe) + Me
      }
    }
    Me._TmpMatrix = le.b.Identity()
  },
  40907: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Matrix: () => le.b,
      Quaternion: () => le.f,
      RegisterMathVector: () => le.j,
      TmpVectors: () => le.m,
      Vector2: () => le.o,
      Qf: () => le.q,
      Vector4: () => le.u
    });
    var le = je(40916);
    (0, le.j)()
  },
  41958: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor(ee, Qe, je, le) {
        this.x = ee, this.y = Qe, this.width = je, this.height = le
      }
      toGlobal(ee, Qe) {
        return new le(this.x * ee, this.y * Qe, this.width * ee, this.height * Qe)
      }
      toGlobalToRef(ee, Qe, je) {
        return je.x = this.x * ee, je.y = this.y * Qe, je.width = this.width * ee, je.height = this.height * Qe, this
      }
      clone() {
        return new le(this.x, this.y, this.width, this.height)
      }
    }
  },
  57578: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(44404),
      Re = je(40920),
      ne = je(41046);
    class Ye {
      constructor(ee, Qe, je, le) {
        this.name = ee, this.worldAxisForNormal = Qe, this.worldAxisForFileX = je, this.worldAxisForFileY = le
      }
    }
    class re {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.yE()?.Dw().flushFramebuffer();
        const Qe = ee.getSize().width,
          je = ee._sphericalPolynomialTargetSize,
          le = je > 0 ? this._NearestPow2Floor(je) : 0,
          Me = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          ae = le > 0 && le < Qe && Me,
          Re = ae ? Math.max(0, Math.round(Math.log2(Qe / le))) : 0,
          ne = ae ? Math.max(1, Math.floor(Qe / Math.pow(2, Re))) : Qe,
          Ye = ee.readPixels(0, Re, void 0, !1),
          re = ee.readPixels(1, Re, void 0, !1);
        let oe, Ke;
        ee.isRenderTarget ? (oe = ee.readPixels(3, Re, void 0, !1), Ke = ee.readPixels(2, Re, void 0, !1)) : (oe = ee.readPixels(2, Re, void 0, !1), Ke = ee.readPixels(3, Re, void 0, !1));
        const ie = ee.readPixels(4, Re, void 0, !1),
          Ae = ee.readPixels(5, Re, void 0, !1),
          we = ee.gammaSpace,
          fe = le > 0 && le < Qe && !ae;
        return new Promise((ee => {
          Promise.all([re, Ye, oe, Ke, ie, Ae]).then((je => {
            let [Me, ae, Re, Ye, re, oe] = je, Ke = ne;
            if (fe) {
              const ee = 4;
              Me = this._DownsampleFace(Me, Qe, le, ee), ae = this._DownsampleFace(ae, Qe, le, ee), Re = this._DownsampleFace(Re, Qe, le, ee), Ye = this._DownsampleFace(Ye, Qe, le, ee), re = this._DownsampleFace(re, Qe, le, ee), oe = this._DownsampleFace(oe, Qe, le, ee), Ke = le
            }
            const ie = {
              size: Ke,
              right: ae,
              left: Me,
              up: Re,
              down: Ye,
              front: re,
              back: oe,
              format: 5,
              type: Me instanceof Float32Array ? 1 : 0,
              gammaSpace: we
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(ie))
          }))
        }))
      }
      static _AreaElement(ee, Qe) {
        return Math.atan2(ee * Qe, Math.sqrt(ee * ee + Qe * Qe + 1))
      }
      static _DownsampleFace(ee, Qe, je, le) {
        const Me = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          ae = je * je * le,
          Re = new Float32Array(ae),
          ne = Qe / je,
          Ye = 1 / (ne * ne);
        for (let oe = 0; oe < je; oe++) {
          const ee = Math.floor(oe * ne),
            ae = Math.floor((oe + 1) * ne);
          for (let re = 0; re < je; re++) {
            const Ke = Math.floor(re * ne),
              ie = Math.floor((re + 1) * ne),
              Ae = (oe * je + re) * le;
            for (let je = 0; je < le; je++) {
              let ne = 0;
              for (let Re = ee; Re < ae; Re++)
                for (let ee = Ke; ee < ie; ee++) ne += Me[(Re * Qe + ee) * le + je];
              Re[Ae + je] = ne * Ye
            }
          }
        }
        if (ee instanceof Float32Array) return Re;
        const re = new(0, ee.constructor)(ae);
        for (let oe = 0; oe < ae; oe++) re[oe] = Re[oe] + .5 | 0;
        return re
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = Qe > 0 ? this._NearestPow2Floor(Qe) : 0;
        if (je > 0 && ee.size > je) {
          const Qe = 5 === ee.format ? 4 : 3,
            le = ["right", "left", "up", "down", "front", "back"],
            Me = {};
          for (const ae of le) Me[ae] = this._DownsampleFace(ee[ae], ee.size, je, Qe);
          ee = {
            ...ee,
            ...Me,
            size: je
          }
        }
        const le = new ae.c;
        let Ye = 0;
        const re = 2 / ee.size,
          oe = re,
          Ke = .5 * re,
          ie = Ke - 1;
        for (let ae = 0; ae < 6; ae++) {
          const Qe = this._FileFaces[ae],
            je = ee[Qe.name];
          let Ae = ie;
          const we = 5 === ee.format ? 4 : 3;
          for (let ae = 0; ae < ee.size; ae++) {
            let fe = ie;
            for (let oe = 0; oe < ee.size; oe++) {
              const ie = Qe.worldAxisForFileX.scale(fe).add(Qe.worldAxisForFileY.scale(Ae)).add(Qe.worldAxisForNormal);
              ie.normalize();
              const Ne = this._AreaElement(fe - Ke, Ae - Ke) - this._AreaElement(fe - Ke, Ae + Ke) - this._AreaElement(fe + Ke, Ae - Ke) + this._AreaElement(fe + Ke, Ae + Ke);
              let Pe = je[ae * ee.size * we + oe * we + 0],
                me = je[ae * ee.size * we + oe * we + 1],
                pe = je[ae * ee.size * we + oe * we + 2];
              isNaN(Pe) && (Pe = 0), isNaN(me) && (me = 0), isNaN(pe) && (pe = 0), 0 === ee.type && (Pe /= 255, me /= 255, pe /= 255), ee.gammaSpace && (Pe = Math.pow((0, Me.Clamp)(Pe), Re.g), me = Math.pow((0, Me.Clamp)(me), Re.g), pe = Math.pow((0, Me.Clamp)(pe), Re.g));
              const ce = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(Pe, me, pe);
                if (ee > ce) {
                  const Qe = ce / ee;
                  Pe *= Qe, me *= Qe, pe *= Qe
                }
              } else Pe = (0, Me.Clamp)(Pe, 0, ce), me = (0, Me.Clamp)(me, 0, ce), pe = (0, Me.Clamp)(pe, 0, ce);
              const ve = new ne.d(Pe, me, pe);
              le.addLight(ie, ve, Ne), Ye += Ne, fe += re
            }
            Ae += oe
          }
        }
        const Ae = 6 * (4 * Math.PI) / 6 / Ye;
        return le.scaleInPlace(Ae), le.convertIncidentRadianceToIrradiance(), le.convertIrradianceToLambertianRadiance(), ae.e.FromHarmonics(le)
      }
    }
    re._FileFaces = [new Ye("right", new le.q(1, 0, 0), new le.q(0, 0, -1), new le.q(0, -1, 0)), new Ye("left", new le.q(-1, 0, 0), new le.q(0, 0, 1), new le.q(0, -1, 0)), new Ye("up", new le.q(0, 1, 0), new le.q(1, 0, 0), new le.q(0, 0, 1)), new Ye("down", new le.q(0, -1, 0), new le.q(1, 0, 0), new le.q(0, 0, -1)), new Ye("front", new le.q(0, 0, 1), new le.q(1, 0, 0), new le.q(0, -1, 0)), new Ye("back", new le.q(0, 0, -1), new le.q(-1, 0, 0), new le.q(0, -1, 0))], re.MAX_HDRI_VALUE = 4096, re.PRESERVE_CLAMPED_COLORS = !1
  },
  57462: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le.j,
      d: () => le.p
    });
    var le = je(44462);
    (0, le.u)()
  },
  41789: (ee, Qe, je) => {
    function le() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Qe = 16 * Math.random() | 0;
        return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
      }))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  57620: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(57604),
      Me = je(57622);
    class ae {
      static ExpandRGBDTexture(ee) {
        const Qe = ee._texture;
        if (!Qe || !ee.isRGBD) return;
        const Me = Qe.Dw(),
          ae = Me.getCaps(),
          Re = Qe.isReady;
        let ne = !1;
        ae.textureHalfFloatRender && ae.textureHalfFloatLinearFiltering ? (ne = !0, Qe.type = 2) : ae.textureFloatRender && ae.textureFloatLinearFiltering && (ne = !0, Qe.type = 1), ne && (Qe.isReady = !1, Qe._isRGBD = !1, Qe.invertY = !1);
        const Ye = async () => {
          const ae = Me.isWebGPU,
            Re = ae ? 1 : 0;
          Qe.isReady = !1, ae ? await je.e(704).then((() => je(68310))) : await je.e(686).then((() => je(68315)));
          const ne = new le.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Me, !1, void 0, Qe.type, void 0, null, !1, void 0, Re);
          ne.externalTextureSamplerBinding = !0;
          const Ye = Me.createRenderTargetTexture(Qe.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Qe.samplingMode,
            type: Qe.type,
            format: 5
          });
          ne.onEffectCreatedObservable.addOnce((je => {
            je.executeWhenCompiled((() => {
              ne.onApply = ee => {
                ee._bindTexture("textureSampler", Qe), ee.setFloat2("scale", 1, 1)
              }, ee.yE()?.postProcessManager.directRender([ne], Ye, !0), Me.restoreDefaultFramebuffer(), Me._releaseTexture(Qe), ne && ne.dispose(), Ye._swapAndDie(Qe), Qe.isReady = !0
            }))
          }))
        };
        ne && (Re ? Ye() : ee.onLoadObservable.addOnce(Ye))
      }
      static async EncodeTextureToRGBD(ee, Qe) {
        let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Qe.Dw().isWebGPU ? await je.e(705).then((() => je(68328))) : await je.e(687).then((() => je(68326))), await (0, Me.d)("rgbdEncode", ee, Qe, le, 1, 5)
      }
    }
  },
  68139: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AsyncLoop: () => le.c,
      RegisterTools: () => le.d,
      Tools: () => le.f,
      className: () => le.g
    });
    var le = je(44522);
    (0, le.d)()
  },
  57658: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    class le {
      constructor(ee) {
        this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
          workerPromise: Promise.resolve(ee),
          idle: !0
        })))
      }
      dispose() {
        for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
          ee.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(ee) {
        this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
      }
      _executeOnIdleWorker(ee) {
        for (const Qe of this._workerInfos)
          if (Qe.idle) return this._execute(Qe, ee), !0;
        return !1
      }
      _execute(ee, Qe) {
        ee.idle = !1, ee.workerPromise.then((je => {
          Qe(je, (() => {
            const Qe = this._pendingActions.shift();
            Qe ? this._execute(ee, Qe) : ee.idle = !0
          }))
        }))
      }
    }
    class Me extends le {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.DefaultOptions;
        super([]), this._maxWorkers = ee, this._createWorkerAsync = Qe, this._options = je
      }
      push(ee) {
        if (!this._executeOnIdleWorker(ee))
          if (this._workerInfos.length < this._maxWorkers) {
            const Qe = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Qe), this._execute(Qe, ee)
          } else this._pendingActions.push(ee)
      }
      _execute(ee, Qe) {
        ee.timeoutId && (clearTimeout(ee.timeoutId), delete ee.timeoutId), super._execute(ee, ((je, le) => {
          Qe(je, (() => {
            le(), ee.idle && (ee.timeoutId = setTimeout((() => {
              ee.workerPromise.then((ee => {
                ee.terminate()
              }));
              const Qe = this._workerInfos.indexOf(ee); - 1 !== Qe && this._workerInfos.splice(Qe, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    Me.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  68173: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AbstractThreeMfSerializer: () => En,
      BVHExporter: () => FR,
      ContentTypeFileName: () => Nn,
      DefaultXmlSerializerFormatOptions: () => sR,
      DefaultXmlSerializerNumberOptions: () => HR,
      EXT_lights_area: () => NM,
      EXT_mesh_gpu_instancing: () => yl,
      EXT_texture_avif: () => MR,
      EXT_texture_webp: () => eR,
      GLTF2Export: () => Jl,
      GLTFData: () => re,
      GetXmlFieldMeta: () => JR,
      GetXmlName: () => WR,
      IsQualifiedName: () => gR,
      KHR_draco_mesh_compression: () => ul,
      KHR_interactivity: () => rM,
      KHR_lights_punctual: () => aM,
      KHR_materials_anisotropy: () => cM,
      KHR_materials_clearcoat: () => FM,
      KHR_materials_coat: () => TM,
      KHR_materials_diffuse_roughness: () => Wa,
      KHR_materials_diffuse_transmission: () => yM,
      KHR_materials_dispersion: () => bM,
      KHR_materials_emissive_strength: () => XM,
      KHR_materials_fuzz: () => oa,
      KHR_materials_ior: () => uM,
      KHR_materials_iridescence: () => Qa,
      KHR_materials_openpbr: () => Ha,
      KHR_materials_sheen: () => aa,
      KHR_materials_specular: () => wa,
      KHR_materials_transmission: () => ma,
      KHR_materials_unlit: () => ha,
      KHR_materials_volume: () => ta,
      KHR_materials_volume_scatter: () => Ta,
      KHR_texture_basisu: () => Va,
      KHR_texture_transform: () => ka,
      Known3mfRelationshipTypes: () => Pn,
      KnownI3mfContentType: () => rn,
      Matrix3d: () => hn,
      MatrixFormatter: () => Gn,
      ModelFileName: () => wn,
      NumberFormatter: () => kR,
      OBJExport: () => Re,
      Object3dDirName: () => An,
      OpenXmlContentTypesNamespace: () => nn,
      OpenXmlRelationshipsNamespace: () => Yn,
      RegisterEXT_lights_area: () => mM,
      RegisterEXT_mesh_gpu_instancing: () => Hl,
      RegisterEXT_texture_avif: () => RR,
      RegisterEXT_texture_webp: () => jR,
      RegisterKHR_draco_mesh_compression: () => Dl,
      RegisterKHR_interactivity: () => KM,
      RegisterKHR_lights_punctual: () => nM,
      RegisterKHR_materials_anisotropy: () => SM,
      RegisterKHR_materials_clearcoat: () => tM,
      RegisterKHR_materials_coat: () => qM,
      RegisterKHR_materials_diffuse_roughness: () => ya,
      RegisterKHR_materials_diffuse_transmission: () => HM,
      RegisterKHR_materials_dispersion: () => kM,
      RegisterKHR_materials_emissive_strength: () => EM,
      RegisterKHR_materials_fuzz: () => ia,
      RegisterKHR_materials_ior: () => DM,
      RegisterKHR_materials_iridescence: () => la,
      RegisterKHR_materials_openpbr: () => ba,
      RegisterKHR_materials_sheen: () => na,
      RegisterKHR_materials_specular: () => Na,
      RegisterKHR_materials_transmission: () => ca,
      RegisterKHR_materials_unlit: () => Fa,
      RegisterKHR_materials_volume: () => za,
      RegisterKHR_materials_volume_scatter: () => qa,
      RegisterKHR_texture_basisu: () => Za,
      RegisterKHR_texture_transform: () => Xa,
      RelationshipDirName: () => Kn,
      RelationshipFileName: () => fn,
      ResolveFormatOptions: () => dR,
      ResolveNumberOptions: () => bR,
      STLExport: () => nR,
      ST_ObjectType: () => Rn,
      ST_Unit: () => an,
      StringXmlWriter: () => en,
      ThreeDimModelNamespace: () => jn,
      ThreeMf: () => Vn,
      ThreeMfBase: () => In,
      ThreeMfBaseMaterials: () => yn,
      ThreeMfBuild: () => Hn,
      ThreeMfComponent: () => Cn,
      ThreeMfComponents: () => Wn,
      ThreeMfComponentsBuilder: () => dn,
      ThreeMfContentType: () => pn,
      ThreeMfContentTypes: () => mn,
      ThreeMfDocument: () => Sn,
      ThreeMfDocumentBuilder: () => xn,
      ThreeMfItem: () => sn,
      ThreeMfMaterialBuilder: () => On,
      ThreeMfMesh: () => Ln,
      ThreeMfMeshBuilder: () => kn,
      ThreeMfMeta: () => gn,
      ThreeMfMetadataGroup: () => tn,
      ThreeMfModel: () => Fn,
      ThreeMfModelBuilder: () => Xn,
      ThreeMfObject: () => zn,
      ThreeMfObjectBuilder: () => bn,
      ThreeMfRelationship: () => vn,
      ThreeMfRelationships: () => cn,
      ThreeMfResources: () => Bn,
      ThreeMfSerializer: () => Dn,
      ThreeMfSerializerGlobalConfiguration: () => un,
      ThreeMfTriangle: () => Jn,
      ThreeMfTriangles: () => qn,
      ThreeMfVertex: () => Un,
      ThreeMfVertices: () => Tn,
      ToQualifiedString: () => IR,
      TokenType: () => ZR,
      TriangleSetsNamespace: () => Mn,
      USDZExportAsync: () => hR,
      Utf8XmlWriterToBytes: () => Qn,
      XmlAttr: () => UR,
      XmlBuilder: () => DR,
      XmlElem: () => qR,
      XmlIgnore: () => TR,
      XmlName: () => LR,
      XmlNameToParts: () => yR,
      XmlSerializer: () => VR,
      _ConvertToGLTFPBRMetallicRoughness: () => Fj,
      _SolveMetallic: () => Gj,
      __IGLTFExporterExtension: () => ne
    });
    var le = je(40907),
      Me = je(68139),
      ae = je(44709);
    class Re {
      static OBJ(ee, Qe, je, Re) {
        const ne = [];
        let Ye = 1,
          re = 1;
        Qe && (je || (je = "mat"), ne.push("mtllib " + je + ".mtl"));
        for (let oe = 0; oe < ee.length; oe++) {
          const je = ee[oe],
            Ke = je.name || `mesh${oe}}`;
          ne.push(`o ${Ke}`);
          let ie = null;
          if (Re) {
            const ee = je.computeWorldMatrix(!0);
            ie = new le.Matrix, ee.invertToRef(ie), je.bakeTransformIntoVertices(ee)
          }
          if (Qe) {
            const ee = je.material;
            ee && ne.push("usemtl " + ee.id)
          }
          const Ae = je.geometry;
          if (!Ae) {
            Me.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const we = Ae.getVerticesData("position"),
            fe = Ae.getVerticesData("normal"),
            Ne = Ae.getVerticesData("uv"),
            Pe = Ae.xRe();
          let me = 0,
            pe = 0;
          if (!we || !Pe) {
            Me.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const ce = ee[0].yE().useRightHandedSystem ? 1 : -1;
          for (let ee = 0; ee < we.length; ee += 3) ne.push("v " + we[ee] * ce + " " + we[ee + 1] + " " + we[ee + 2]), me++;
          if (null != fe)
            for (let ee = 0; ee < fe.length; ee += 3) ne.push("vn " + fe[ee] * ce + " " + fe[ee + 1] + " " + fe[ee + 2]);
          if (null != Ne)
            for (let ee = 0; ee < Ne.length; ee += 2) ne.push("vt " + Ne[ee] + " " + Ne[ee + 1]), pe++;
          const ve = ["", "", ""],
            Se = (je.material || je.yE().defaultMaterial)._getEffectiveOrientation(je),
            [he, Ge] = Se === ae.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ee = 0; ee < Pe.length; ee += 3) {
            const Qe = [String(Pe[ee] + Ye), String(Pe[ee + he] + Ye), String(Pe[ee + Ge] + Ye)],
              je = [String(Pe[ee] + re), String(Pe[ee + he] + re), String(Pe[ee + Ge] + re)],
              le = Qe,
              Me = null != Ne ? je : ve,
              ae = null != fe ? Qe : ve;
            ne.push("f " + le[0] + "/" + Me[0] + "/" + ae[0] + " " + le[1] + "/" + Me[1] + "/" + ae[1] + " " + le[2] + "/" + Me[2] + "/" + ae[2])
          }
          Re && ie && je.bakeTransformIntoVertices(ie), Ye += me, re += pe
        }
        return ne.join("\n")
      }
      static MTL(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const je = [],
          le = ee.material;
        je.push("newmtl " + Qe), je.push("  Ns " + le.specularPower.toFixed(4)), je.push("  Ni 1.5000"), je.push("  d " + le.alpha.toFixed(4)), je.push("  Tr 0.0000"), je.push("  Tf 1.0000 1.0000 1.0000"), je.push("  illum 2"), je.push("  Ka " + le.ambientColor.r.toFixed(4) + " " + le.ambientColor.g.toFixed(4) + " " + le.ambientColor.b.toFixed(4)), je.push("  Kd " + le.diffuseColor.r.toFixed(4) + " " + le.diffuseColor.g.toFixed(4) + " " + le.diffuseColor.b.toFixed(4)), je.push("  Ks " + le.specularColor.r.toFixed(4) + " " + le.specularColor.g.toFixed(4) + " " + le.specularColor.b.toFixed(4)), je.push("  Ke " + le.emissiveColor.r.toFixed(4) + " " + le.emissiveColor.g.toFixed(4) + " " + le.emissiveColor.b.toFixed(4));
        le.ambientTexture && je.push("  map_Ka " + le.ambientTexture.name), le.diffuseTexture && je.push("  map_Kd " + le.diffuseTexture.name), le.specularTexture && je.push("  map_Ks " + le.specularTexture.name), le.bumpTexture && je.push("  map_bump -imfchan z " + le.bumpTexture.name), le.opacityTexture && je.push("  map_d " + le.opacityTexture.name);
        return je.join("\n")
      }
    }
    var ne = 0,
      Ye = je(57462);
    class re {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ee in this.files) {
          const Qe = this.files[ee],
            je = new Blob([Qe], {
              type: (0, Ye.c)(ee)
            });
          Me.Tools.Download(je, ee)
        }
      }
    }
    var oe = je(45576),
      Ke = je(45523),
      ie = je(57454),
      Ae = je(45533),
      we = je(44253),
      fe = je(40933),
      Ne = je(41040),
      Pe = je(40951);
    const me = Pe.HighestCommonFactor,
      pe = {
        ...Pe,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: me
      };
    var ce = je(57622),
      ve = je(45554),
      Se = je(57418),
      he = je(57424),
      Ge = je(57636);
    (0, Ge.RegisterDumpTools)();
    var Fe = je(44416),
      ge = je(44419),
      te = je(42668),
      Be = je(44532),
      ze = je(44912),
      Le = je(57620);
    let Te = 0;
    const Ue = (ee, Qe, je, le) => {
        if (!ee[je]) {
          const Me = ee.useDelayedTextureLoading;
          ee.useDelayedTextureLoading = !1;
          const ae = ee._blockEntityCollection;
          ee._blockEntityCollection = !1;
          const Re = ze.d.CreateFromBase64String(Qe, le + Te++, ee, !0, !1, ze.d.BILINEAR_SAMPLINGMODE);
          ee._blockEntityCollection = ae;
          const ne = ee.Dw().getLoadedTexturesCache(),
            Ye = ne.indexOf(Re.getInternalTexture()); - 1 !== Ye && ne.splice(Ye, 1), Re.isRGBD = !0, Re.wrapU = ze.d.CLAMP_ADDRESSMODE, Re.wrapV = ze.d.CLAMP_ADDRESSMODE, ee[je] = Re, ee.useDelayedTextureLoading = Me, Le.c.ExpandRGBDTexture(Re);
          const re = ee.Dw().Zw.add((() => {
            Re.isRGBD = !0;
            const Qe = ee.onBeforeRenderObservable.add((() => {
              Re.isReady() && (ee.onBeforeRenderObservable.remove(Qe), Le.c.ExpandRGBDTexture(Re))
            }))
          }));
          ee.sE.add((() => {
            ee.Dw().Zw.remove(re)
          }))
        }
        return ee[je]
      },
      qe = ee => Ue(ee, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Je = ee => Ue(ee, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      We = ee => Ue(ee, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var Ce = je(44513),
      ye = je(40916),
      Ie = je(44558),
      He = je(44701),
      se = je(44786);
    class be extends He.b {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let de = (() => {
      var ee, Qe, je, le, Me, ae, Re, ne, Ye, re;
      let oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe = se.c,
        ce = [],
        ve = [],
        Se = [],
        he = [],
        Ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [];
      return ee = class extends pe {
        get useEnergyConservation() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set useEnergyConservation(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, Fe.b)(this, je, "f")
        }
        set useSmithVisibilityHeightCorrelated(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get useSphericalHarmonics() {
          return (0, Fe.b)(this, le, "f")
        }
        set useSphericalHarmonics(ee) {
          (0, Fe.d)(this, le, ee, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, Fe.b)(this, Me, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ee) {
          (0, Fe.d)(this, Me, ee, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, Fe.b)(this, ae, "f")
        }
        set mixIblRadianceWithIrradiance(ee) {
          (0, Fe.d)(this, ae, ee, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, Fe.b)(this, Re, "f")
        }
        set useLegacySpecularEnergyConservation(ee) {
          (0, Fe.d)(this, Re, ee, "f")
        }
        get baseDiffuseModel() {
          return (0, Fe.b)(this, ne, "f")
        }
        set baseDiffuseModel(ee) {
          (0, Fe.d)(this, ne, ee, "f")
        }
        get dielectricSpecularModel() {
          return (0, Fe.b)(this, Ye, "f")
        }
        set dielectricSpecularModel(ee) {
          (0, Fe.d)(this, Ye, ee, "f")
        }
        get conductorSpecularModel() {
          return (0, Fe.b)(this, re, "f")
        }
        set conductorSpecularModel(ee) {
          (0, Fe.d)(this, re, ee, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(oe) {
          let Ke = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(oe, "PBRBRDF", 90, new be, Ke), this._useEnergyConservation = ee.DEFAULT_USE_ENERGY_CONSERVATION, Qe.set(this, (0, Fe.k)(this, ce, ee.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, Fe.k)(this, ve), ee.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), je.set(this, (0, Fe.k)(this, Se, ee.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, Fe.k)(this, he), ee.DEFAULT_USE_SPHERICAL_HARMONICS), le.set(this, (0, Fe.k)(this, Ge, ee.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, Fe.k)(this, te), ee.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), Me.set(this, (0, Fe.k)(this, Be, ee.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, Fe.k)(this, ze), ee.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), ae.set(this, (0, Fe.k)(this, Le, ee.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, Fe.k)(this, Te), ee.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Re.set(this, (0, Fe.k)(this, Ue, ee.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, Fe.k)(this, qe), ee.DEFAULT_DIFFUSE_MODEL), ne.set(this, (0, Fe.k)(this, Je, ee.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, Fe.k)(this, We), ee.DEFAULT_DIELECTRIC_SPECULAR_MODEL), Ye.set(this, (0, Fe.k)(this, Ce, ee.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, Fe.k)(this, ye), ee.DEFAULT_CONDUCTOR_SPECULAR_MODEL), re.set(this, (0, Fe.k)(this, Ie, ee.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, Fe.k)(this, He), this._internalMarkAllSubMeshesAsMiscDirty = oe._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ee) {
          ee.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ee.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ee.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ee.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ee.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ee.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ee.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ee.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ee.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, Me = new WeakMap, ae = new WeakMap, Re = new WeakMap, ne = new WeakMap, Ye = new WeakMap, re = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(pe[Symbol.metadata] ?? null) : void 0;
        oe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], Ke = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], ie = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], Ae = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], we = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], fe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], Ne = [(0, ge.J)("baseDiffuseModel"), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], Pe = [(0, ge.J)("dielectricSpecularModel"), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], me = [(0, ge.J)("conductorSpecularModel"), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], (0, Fe.h)(ee, null, oe, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ee => "useEnergyConservation" in ee,
            get: ee => ee.useEnergyConservation,
            set: (ee, Qe) => {
              ee.useEnergyConservation = Qe
            }
          },
          metadata: Qe
        }, ce, ve), (0, Fe.h)(ee, null, Ke, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSmithVisibilityHeightCorrelated" in ee,
            get: ee => ee.useSmithVisibilityHeightCorrelated,
            set: (ee, Qe) => {
              ee.useSmithVisibilityHeightCorrelated = Qe
            }
          },
          metadata: Qe
        }, Se, he), (0, Fe.h)(ee, null, ie, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSphericalHarmonics" in ee,
            get: ee => ee.useSphericalHarmonics,
            set: (ee, Qe) => {
              ee.useSphericalHarmonics = Qe
            }
          },
          metadata: Qe
        }, Ge, te), (0, Fe.h)(ee, null, Ae, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSpecularGlossinessInputEnergyConservation" in ee,
            get: ee => ee.useSpecularGlossinessInputEnergyConservation,
            set: (ee, Qe) => {
              ee.useSpecularGlossinessInputEnergyConservation = Qe
            }
          },
          metadata: Qe
        }, Be, ze), (0, Fe.h)(ee, null, we, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ee => "mixIblRadianceWithIrradiance" in ee,
            get: ee => ee.mixIblRadianceWithIrradiance,
            set: (ee, Qe) => {
              ee.mixIblRadianceWithIrradiance = Qe
            }
          },
          metadata: Qe
        }, Le, Te), (0, Fe.h)(ee, null, fe, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLegacySpecularEnergyConservation" in ee,
            get: ee => ee.useLegacySpecularEnergyConservation,
            set: (ee, Qe) => {
              ee.useLegacySpecularEnergyConservation = Qe
            }
          },
          metadata: Qe
        }, Ue, qe), (0, Fe.h)(ee, null, Ne, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseDiffuseModel" in ee,
            get: ee => ee.baseDiffuseModel,
            set: (ee, Qe) => {
              ee.baseDiffuseModel = Qe
            }
          },
          metadata: Qe
        }, Je, We), (0, Fe.h)(ee, null, Pe, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ee => "dielectricSpecularModel" in ee,
            get: ee => ee.dielectricSpecularModel,
            set: (ee, Qe) => {
              ee.dielectricSpecularModel = Qe
            }
          },
          metadata: Qe
        }, Ce, ye), (0, Fe.h)(ee, null, me, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ee => "conductorSpecularModel" in ee,
            get: ee => ee.conductorSpecularModel,
            set: (ee, Qe) => {
              ee.conductorSpecularModel = Qe
            }
          },
          metadata: Qe
        }, Ie, He), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee.DEFAULT_USE_ENERGY_CONSERVATION = !0, ee.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ee.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ee.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ee.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ee.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ee.DEFAULT_DIFFUSE_MODEL = 0, ee.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ee.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ee
    })();
    var ke = je(44693),
      Oe = je(41046),
      Xe = je(44697),
      xe = je(44538),
      Ee = je(44764),
      Ve = je(44762),
      ue = je(44770),
      Ze = je(44748);
    class De extends He.b {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let eQ = (() => {
      var ee, Qe, je, le, Me, ae, Re, ne, Ye, re;
      let oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge = se.c,
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [],
        be = [],
        de = [],
        ke = [],
        Xe = [],
        xe = [],
        Ee = [],
        ue = [],
        eQ = [],
        QQ = [],
        jQ = [],
        lQ = [],
        MQ = [],
        aQ = [],
        RQ = [],
        nQ = [];
      return ee = class extends Ge {
        get isEnabled() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set isEnabled(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        get indexOfRefraction() {
          return (0, Fe.b)(this, je, "f")
        }
        set indexOfRefraction(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get texture() {
          return (0, Fe.b)(this, le, "f")
        }
        set texture(ee) {
          (0, Fe.d)(this, le, ee, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Fe.b)(this, Me, "f")
        }
        set useRoughnessFromMainTexture(ee) {
          (0, Fe.d)(this, Me, ee, "f")
        }
        get textureRoughness() {
          return (0, Fe.b)(this, ae, "f")
        }
        set textureRoughness(ee) {
          (0, Fe.d)(this, ae, ee, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, Fe.b)(this, Re, "f")
        }
        set remapF0OnInterfaceChange(ee) {
          (0, Fe.d)(this, Re, ee, "f")
        }
        get bumpTexture() {
          return (0, Fe.b)(this, ne, "f")
        }
        set bumpTexture(ee) {
          (0, Fe.d)(this, ne, ee, "f")
        }
        get isTintEnabled() {
          return (0, Fe.b)(this, Ye, "f")
        }
        set isTintEnabled(ee) {
          (0, Fe.d)(this, Ye, ee, "f")
        }
        get tintTexture() {
          return (0, Fe.b)(this, re, "f")
        }
        set tintTexture(ee) {
          (0, Fe.d)(this, re, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(oe) {
          let Ke = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(oe, "PBRClearCoat", 100, new De, Ke), this._isEnabled = !1, Qe.set(this, (0, Fe.k)(this, te, !1)), this.intensity = ((0, Fe.k)(this, Be), (0, Fe.k)(this, ze, 1)), this.roughness = ((0, Fe.k)(this, Le), (0, Fe.k)(this, Te, 0)), this._indexOfRefraction = ((0, Fe.k)(this, Ue), ee._DefaultIndexOfRefraction), je.set(this, (0, Fe.k)(this, qe, ee._DefaultIndexOfRefraction)), this._texture = ((0, Fe.k)(this, Je), null), le.set(this, (0, Fe.k)(this, We, null)), this._useRoughnessFromMainTexture = ((0, Fe.k)(this, Ce), !0), Me.set(this, (0, Fe.k)(this, ye, !0)), this._textureRoughness = ((0, Fe.k)(this, Ie), null), ae.set(this, (0, Fe.k)(this, He, null)), this._remapF0OnInterfaceChange = ((0, Fe.k)(this, be), !0), Re.set(this, (0, Fe.k)(this, de, !0)), this._bumpTexture = ((0, Fe.k)(this, ke), null), ne.set(this, (0, Fe.k)(this, Xe, null)), this._isTintEnabled = ((0, Fe.k)(this, xe), !1), Ye.set(this, (0, Fe.k)(this, Ee, !1)), this.tintColor = ((0, Fe.k)(this, ue), (0, Fe.k)(this, eQ, Oe.d.White())), this.tintColorAtDistance = ((0, Fe.k)(this, QQ), (0, Fe.k)(this, jQ, 1)), this.tintThickness = ((0, Fe.k)(this, lQ), (0, Fe.k)(this, MQ, 1)), this._tintTexture = ((0, Fe.k)(this, aQ), null), re.set(this, (0, Fe.k)(this, RQ, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fe.k)(this, nQ), this._internalMarkAllSubMeshesAsTexturesDirty = oe._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Qe, je) {
          if (!this._isEnabled) return !0;
          const le = this._material._disableBumpMap;
          if (ee._areTexturesDirty && Qe.texturesEnabled) {
            if (this._texture && Ve.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Ve.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (je.getCaps().standardDerivatives && this._bumpTexture && Ve.e.ClearCoatBumpTextureEnabled && !le && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && Ve.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Qe, je) {
          this._isEnabled ? (Qe.CLEARCOAT = !0, Qe.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Qe.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Qe._areTexturesDirty && je.texturesEnabled && (this._texture && Ve.e.ClearCoatTextureEnabled ? (0, Ze.R)(this._texture, Qe, "CLEARCOAT_TEXTURE") : Qe.CLEARCOAT_TEXTURE = !1, this._textureRoughness && Ve.e.ClearCoatTextureEnabled ? (0, Ze.R)(this._textureRoughness, Qe, "CLEARCOAT_TEXTURE_ROUGHNESS") : Qe.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && Ve.e.ClearCoatBumpTextureEnabled ? (0, Ze.R)(this._bumpTexture, Qe, "CLEARCOAT_BUMP") : Qe.CLEARCOAT_BUMP = !1, Qe.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ee._DefaultIndexOfRefraction, this._isTintEnabled ? (Qe.CLEARCOAT_TINT = !0, this._tintTexture && Ve.e.ClearCoatTintTextureEnabled ? ((0, Ze.R)(this._tintTexture, Qe, "CLEARCOAT_TINT_TEXTURE"), Qe.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Qe.CLEARCOAT_TINT_TEXTURE = !1) : (Qe.CLEARCOAT_TINT = !1, Qe.CLEARCOAT_TINT_TEXTURE = !1))) : (Qe.CLEARCOAT = !1, Qe.CLEARCOAT_TEXTURE = !1, Qe.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Qe.CLEARCOAT_BUMP = !1, Qe.CLEARCOAT_TINT = !1, Qe.CLEARCOAT_TINT_TEXTURE = !1, Qe.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Qe.CLEARCOAT_DEFAULTIOR = !1, Qe.CLEARCOAT_TEXTUREDIRECTUV = 0, Qe.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Qe.CLEARCOAT_BUMPDIRECTUV = 0, Qe.CLEARCOAT_REMAP_F0 = !1, Qe.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Qe.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ee, Qe, je, le) {
          if (!this._isEnabled) return;
          const Me = le.materialDefines,
            ae = this._material.isFrozen,
            Re = this._material._disableBumpMap,
            ne = this._material._invertNormalMapX,
            Ye = this._material._invertNormalMapY;
          if (!ee.useUbo || !ae || !ee.isSync) {
            (this._texture || this._textureRoughness) && Ve.e.ClearCoatTextureEnabled && (ee.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Ze.s)(this._texture, ee, "clearCoat"), this._textureRoughness && !Me.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Ze.s)(this._textureRoughness, ee, "clearCoatRoughness")), this._bumpTexture && je.getCaps().standardDerivatives && Ve.e.ClearCoatTextureEnabled && !Re && (ee.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, Ze.s)(this._bumpTexture, ee, "clearCoatBump"), Qe._mirroredCameraPosition ? ee.updateFloat2("vClearCoatTangentSpaceParams", ne ? 1 : -1, Ye ? 1 : -1) : ee.updateFloat2("vClearCoatTangentSpaceParams", ne ? -1 : 1, Ye ? -1 : 1)), this._tintTexture && Ve.e.ClearCoatTintTextureEnabled && (ee.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, Ze.s)(this._tintTexture, ee, "clearCoatTint")), ee.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const le = 1 - this._indexOfRefraction,
              ae = 1 + this._indexOfRefraction,
              re = Math.pow(-le / ae, 2),
              oe = 1 / this._indexOfRefraction;
            ee.updateFloat4("vClearCoatRefractionParams", re, oe, le, ae), this._isTintEnabled && (ee.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ee.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Qe.texturesEnabled && (this._texture && Ve.e.ClearCoatTextureEnabled && ee.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !Me.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && Ve.e.ClearCoatTextureEnabled && ee.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && je.getCaps().standardDerivatives && Ve.e.ClearCoatBumpTextureEnabled && !Re && ee.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && Ve.e.ClearCoatTintTextureEnabled && ee.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(ee) {
          return this._texture === ee || (this._textureRoughness === ee || (this._bumpTexture === ee || this._tintTexture === ee))
        }
        getActiveTextures(ee) {
          this._texture && ee.push(this._texture), this._textureRoughness && ee.push(this._textureRoughness), this._bumpTexture && ee.push(this._bumpTexture), this._tintTexture && ee.push(this._tintTexture)
        }
        getAnimatables(ee) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ee.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && ee.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ee.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && ee.push(this._tintTexture)
        }
        dispose(ee) {
          ee && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(ee, Qe, je) {
          return ee.CLEARCOAT_BUMP && Qe.addFallback(je++, "CLEARCOAT_BUMP"), ee.CLEARCOAT_TINT && Qe.addFallback(je++, "CLEARCOAT_TINT"), ee.CLEARCOAT && Qe.addFallback(je++, "CLEARCOAT"), je
        }
        getSamplers(ee) {
          ee.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, Me = new WeakMap, ae = new WeakMap, Re = new WeakMap, ne = new WeakMap, Ye = new WeakMap, re = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ge[Symbol.metadata] ?? null) : void 0;
        oe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Ke = [(0, ge.J)()], ie = [(0, ge.J)()], Ae = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], we = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], fe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Ne = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Pe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], me = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ce = [(0, ge.l)()], ve = [(0, ge.J)()], Se = [(0, ge.J)()], he = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], (0, Fe.h)(ee, null, oe, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Qe) => {
              ee.isEnabled = Qe
            }
          },
          metadata: Qe
        }, te, Be), (0, Fe.h)(ee, null, Ae, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "indexOfRefraction" in ee,
            get: ee => ee.indexOfRefraction,
            set: (ee, Qe) => {
              ee.indexOfRefraction = Qe
            }
          },
          metadata: Qe
        }, qe, Je), (0, Fe.h)(ee, null, we, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Qe) => {
              ee.texture = Qe
            }
          },
          metadata: Qe
        }, We, Ce), (0, Fe.h)(ee, null, fe, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMainTexture" in ee,
            get: ee => ee.useRoughnessFromMainTexture,
            set: (ee, Qe) => {
              ee.useRoughnessFromMainTexture = Qe
            }
          },
          metadata: Qe
        }, ye, Ie), (0, Fe.h)(ee, null, Ne, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "textureRoughness" in ee,
            get: ee => ee.textureRoughness,
            set: (ee, Qe) => {
              ee.textureRoughness = Qe
            }
          },
          metadata: Qe
        }, He, be), (0, Fe.h)(ee, null, Pe, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ee => "remapF0OnInterfaceChange" in ee,
            get: ee => ee.remapF0OnInterfaceChange,
            set: (ee, Qe) => {
              ee.remapF0OnInterfaceChange = Qe
            }
          },
          metadata: Qe
        }, de, ke), (0, Fe.h)(ee, null, me, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "bumpTexture" in ee,
            get: ee => ee.bumpTexture,
            set: (ee, Qe) => {
              ee.bumpTexture = Qe
            }
          },
          metadata: Qe
        }, Xe, xe), (0, Fe.h)(ee, null, pe, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isTintEnabled" in ee,
            get: ee => ee.isTintEnabled,
            set: (ee, Qe) => {
              ee.isTintEnabled = Qe
            }
          },
          metadata: Qe
        }, Ee, ue), (0, Fe.h)(ee, null, he, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintTexture" in ee,
            get: ee => ee.tintTexture,
            set: (ee, Qe) => {
              ee.tintTexture = Qe
            }
          },
          metadata: Qe
        }, RQ, nQ), (0, Fe.h)(null, null, Ke, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Qe) => {
              ee.intensity = Qe
            }
          },
          metadata: Qe
        }, ze, Le), (0, Fe.h)(null, null, ie, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughness" in ee,
            get: ee => ee.roughness,
            set: (ee, Qe) => {
              ee.roughness = Qe
            }
          },
          metadata: Qe
        }, Te, Ue), (0, Fe.h)(null, null, ce, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColor" in ee,
            get: ee => ee.tintColor,
            set: (ee, Qe) => {
              ee.tintColor = Qe
            }
          },
          metadata: Qe
        }, eQ, QQ), (0, Fe.h)(null, null, ve, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColorAtDistance" in ee,
            get: ee => ee.tintColorAtDistance,
            set: (ee, Qe) => {
              ee.tintColorAtDistance = Qe
            }
          },
          metadata: Qe
        }, jQ, lQ), (0, Fe.h)(null, null, Se, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintThickness" in ee,
            get: ee => ee.tintThickness,
            set: (ee, Qe) => {
              ee.tintThickness = Qe
            }
          },
          metadata: Qe
        }, MQ, aQ), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee._DefaultIndexOfRefraction = 1.5, ee
    })();
    class QQ extends He.b {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let jQ = (() => {
      var ee, Qe, je, le;
      let Me, ae, Re, ne, Ye, re, oe, Ke = se.c,
        ie = [],
        Ae = [],
        we = [],
        fe = [],
        Ne = [],
        Pe = [],
        me = [],
        pe = [],
        ce = [],
        ve = [],
        Se = [],
        he = [],
        Ge = [],
        te = [];
      return ee = class extends Ke {
        get isEnabled() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set isEnabled(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        get texture() {
          return (0, Fe.b)(this, je, "f")
        }
        set texture(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get thicknessTexture() {
          return (0, Fe.b)(this, le, "f")
        }
        set thicknessTexture(ee) {
          (0, Fe.d)(this, le, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Me) {
          let ae = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Me, "PBRIridescence", 110, new QQ, ae), this._isEnabled = !1, Qe.set(this, (0, Fe.k)(this, ie, !1)), this.intensity = ((0, Fe.k)(this, Ae), (0, Fe.k)(this, we, 1)), this.minimumThickness = ((0, Fe.k)(this, fe), (0, Fe.k)(this, Ne, ee._DefaultMinimumThickness)), this.maximumThickness = ((0, Fe.k)(this, Pe), (0, Fe.k)(this, me, ee._DefaultMaximumThickness)), this.indexOfRefraction = ((0, Fe.k)(this, pe), (0, Fe.k)(this, ce, ee._DefaultIndexOfRefraction)), this._texture = ((0, Fe.k)(this, ve), null), je.set(this, (0, Fe.k)(this, Se, null)), this._thicknessTexture = ((0, Fe.k)(this, he), null), le.set(this, (0, Fe.k)(this, Ge, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fe.k)(this, te), this._internalMarkAllSubMeshesAsTexturesDirty = Me._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Qe) {
          if (!this._isEnabled) return !0;
          if (ee._areTexturesDirty && Qe.texturesEnabled) {
            if (this._texture && Ve.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && Ve.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ee, Qe) {
          this._isEnabled ? (ee.IRIDESCENCE = !0, ee._areTexturesDirty && Qe.texturesEnabled && (this._texture && Ve.e.IridescenceTextureEnabled ? (0, Ze.R)(this._texture, ee, "IRIDESCENCE_TEXTURE") : ee.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && Ve.e.IridescenceTextureEnabled ? (0, Ze.R)(this._thicknessTexture, ee, "IRIDESCENCE_THICKNESS_TEXTURE") : ee.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ee.IRIDESCENCE = !1, ee.IRIDESCENCE_TEXTURE = !1, ee.IRIDESCENCE_THICKNESS_TEXTURE = !1, ee.IRIDESCENCE_TEXTUREDIRECTUV = 0, ee.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ee, Qe) {
          if (!this._isEnabled) return;
          const je = this._material.isFrozen;
          ee.useUbo && je && ee.isSync || ((this._texture || this._thicknessTexture) && Ve.e.IridescenceTextureEnabled && (ee.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, Ze.s)(this._texture, ee, "iridescence"), this._thicknessTexture && (0, Ze.s)(this._thicknessTexture, ee, "iridescenceThickness")), ee.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Qe.texturesEnabled && (this._texture && Ve.e.IridescenceTextureEnabled && ee.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && Ve.e.IridescenceTextureEnabled && ee.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(ee) {
          return this._texture === ee || this._thicknessTexture === ee
        }
        getActiveTextures(ee) {
          this._texture && ee.push(this._texture), this._thicknessTexture && ee.push(this._thicknessTexture)
        }
        getAnimatables(ee) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ee.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && ee.push(this._thicknessTexture)
        }
        dispose(ee) {
          ee && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(ee, Qe, je) {
          return ee.IRIDESCENCE && Qe.addFallback(je++, "IRIDESCENCE"), je
        }
        getSamplers(ee) {
          ee.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ke[Symbol.metadata] ?? null) : void 0;
        Me = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ae = [(0, ge.J)()], Re = [(0, ge.J)()], ne = [(0, ge.J)()], Ye = [(0, ge.J)()], re = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], oe = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], (0, Fe.h)(ee, null, Me, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Qe) => {
              ee.isEnabled = Qe
            }
          },
          metadata: Qe
        }, ie, Ae), (0, Fe.h)(ee, null, re, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Qe) => {
              ee.texture = Qe
            }
          },
          metadata: Qe
        }, Se, he), (0, Fe.h)(ee, null, oe, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "thicknessTexture" in ee,
            get: ee => ee.thicknessTexture,
            set: (ee, Qe) => {
              ee.thicknessTexture = Qe
            }
          },
          metadata: Qe
        }, Ge, te), (0, Fe.h)(null, null, ae, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Qe) => {
              ee.intensity = Qe
            }
          },
          metadata: Qe
        }, we, fe), (0, Fe.h)(null, null, Re, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "minimumThickness" in ee,
            get: ee => ee.minimumThickness,
            set: (ee, Qe) => {
              ee.minimumThickness = Qe
            }
          },
          metadata: Qe
        }, Ne, Pe), (0, Fe.h)(null, null, ne, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "maximumThickness" in ee,
            get: ee => ee.maximumThickness,
            set: (ee, Qe) => {
              ee.maximumThickness = Qe
            }
          },
          metadata: Qe
        }, me, pe), (0, Fe.h)(null, null, Ye, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "indexOfRefraction" in ee,
            get: ee => ee.indexOfRefraction,
            set: (ee, Qe) => {
              ee.indexOfRefraction = Qe
            }
          },
          metadata: Qe
        }, ce, ve), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee._DefaultMinimumThickness = 100, ee._DefaultMaximumThickness = 400, ee._DefaultIndexOfRefraction = 1.3, ee
    })();
    class lQ extends He.b {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let MQ = (() => {
      var ee, Qe, je, le;
      let Me, ae, Re, ne, Ye, re = se.c,
        oe = [],
        Ke = [],
        ie = [],
        Ae = [],
        we = [],
        fe = [],
        Ne = [],
        Pe = [],
        me = [],
        pe = [];
      return ee = class extends re {
        get isEnabled() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set isEnabled(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        set angle(ee) {
          this.direction.x = Math.cos(ee), this.direction.y = Math.sin(ee)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, Fe.b)(this, je, "f")
        }
        set texture(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get legacy() {
          return (0, Fe.b)(this, le, "f")
        }
        set legacy(ee) {
          (0, Fe.d)(this, le, ee, "f")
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
        constructor(ee) {
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ee, "PBRAnisotropic", 110, new lQ, Me), this._isEnabled = !1, Qe.set(this, (0, Fe.k)(this, oe, !1)), this.intensity = ((0, Fe.k)(this, Ke), (0, Fe.k)(this, ie, 1)), this.direction = ((0, Fe.k)(this, Ae), (0, Fe.k)(this, we, new ye.o(1, 0))), this._texture = ((0, Fe.k)(this, fe), null), je.set(this, (0, Fe.k)(this, Ne, null)), this._legacy = ((0, Fe.k)(this, Pe), !1), le.set(this, (0, Fe.k)(this, me, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fe.k)(this, pe), this._internalMarkAllSubMeshesAsTexturesDirty = ee._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ee._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ee, Qe) {
          return !this._isEnabled || !(ee._areTexturesDirty && Qe.texturesEnabled && this._texture && Ve.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ee, Qe, je) {
          this._isEnabled ? (ee.ANISOTROPIC = this._isEnabled, this._isEnabled && !je.isVerticesDataPresent(Ie.m.TangentKind) && (ee._needUVs = !0, ee.MAINUV1 = !0), ee._areTexturesDirty && Qe.texturesEnabled && (this._texture && Ve.e.AnisotropicTextureEnabled ? (0, Ze.R)(this._texture, ee, "ANISOTROPIC_TEXTURE") : ee.ANISOTROPIC_TEXTURE = !1), ee._areMiscDirty && (ee.ANISOTROPIC_LEGACY = this._legacy)) : (ee.ANISOTROPIC = !1, ee.ANISOTROPIC_TEXTURE = !1, ee.ANISOTROPIC_TEXTUREDIRECTUV = 0, ee.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ee, Qe) {
          if (!this._isEnabled) return;
          const je = this._material.isFrozen;
          ee.useUbo && je && ee.isSync || (this._texture && Ve.e.AnisotropicTextureEnabled && (ee.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, Ze.s)(this._texture, ee, "anisotropy")), ee.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Qe.texturesEnabled && this._texture && Ve.e.AnisotropicTextureEnabled && ee.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(ee) {
          return this._texture === ee
        }
        getActiveTextures(ee) {
          this._texture && ee.push(this._texture)
        }
        getAnimatables(ee) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ee.push(this._texture)
        }
        dispose(ee) {
          ee && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(ee, Qe, je) {
          return ee.ANISOTROPIC && Qe.addFallback(je++, "ANISOTROPIC"), je
        }
        getSamplers(ee) {
          ee.push("anisotropySampler")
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
        parse(ee, Qe, je) {
          super.parse(ee, Qe, je), void 0 === ee.legacy && (this.legacy = !0)
        }
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(re[Symbol.metadata] ?? null) : void 0;
        Me = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ae = [(0, ge.J)()], Re = [(0, ge.E)()], ne = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Ye = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], (0, Fe.h)(ee, null, Me, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Qe) => {
              ee.isEnabled = Qe
            }
          },
          metadata: Qe
        }, oe, Ke), (0, Fe.h)(ee, null, ne, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Qe) => {
              ee.texture = Qe
            }
          },
          metadata: Qe
        }, Ne, Pe), (0, Fe.h)(ee, null, Ye, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ee => "legacy" in ee,
            get: ee => ee.legacy,
            set: (ee, Qe) => {
              ee.legacy = Qe
            }
          },
          metadata: Qe
        }, me, pe), (0, Fe.h)(null, null, ae, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Qe) => {
              ee.intensity = Qe
            }
          },
          metadata: Qe
        }, ie, Ae), (0, Fe.h)(null, null, Re, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ee => "direction" in ee,
            get: ee => ee.direction,
            set: (ee, Qe) => {
              ee.direction = Qe
            }
          },
          metadata: Qe
        }, we, fe), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee
    })();
    class aQ extends He.b {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let RQ = (() => {
      var ee, Qe, je, le, Me, ae, Re, ne;
      let Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe = se.c,
        me = [],
        pe = [],
        ce = [],
        ve = [],
        Se = [],
        he = [],
        Ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [];
      return ee = class extends Pe {
        get isEnabled() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set isEnabled(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, Fe.b)(this, je, "f")
        }
        set linkSheenWithAlbedo(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get texture() {
          return (0, Fe.b)(this, le, "f")
        }
        set texture(ee) {
          (0, Fe.d)(this, le, ee, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, Fe.b)(this, Me, "f")
        }
        set useRoughnessFromMainTexture(ee) {
          (0, Fe.d)(this, Me, ee, "f")
        }
        get roughness() {
          return (0, Fe.b)(this, ae, "f")
        }
        set roughness(ee) {
          (0, Fe.d)(this, ae, ee, "f")
        }
        get textureRoughness() {
          return (0, Fe.b)(this, Re, "f")
        }
        set textureRoughness(ee) {
          (0, Fe.d)(this, Re, ee, "f")
        }
        get albedoScaling() {
          return (0, Fe.b)(this, ne, "f")
        }
        set albedoScaling(ee) {
          (0, Fe.d)(this, ne, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ee) {
          let Ye = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ee, "Sheen", 120, new aQ, Ye), this._isEnabled = !1, Qe.set(this, (0, Fe.k)(this, me, !1)), this._linkSheenWithAlbedo = ((0, Fe.k)(this, pe), !1), je.set(this, (0, Fe.k)(this, ce, !1)), this.intensity = ((0, Fe.k)(this, ve), (0, Fe.k)(this, Se, 1)), this.color = ((0, Fe.k)(this, he), (0, Fe.k)(this, Ge, Oe.d.White())), this._texture = ((0, Fe.k)(this, te), null), le.set(this, (0, Fe.k)(this, Be, null)), this._useRoughnessFromMainTexture = ((0, Fe.k)(this, ze), !0), Me.set(this, (0, Fe.k)(this, Le, !0)), this._roughness = ((0, Fe.k)(this, Te), null), ae.set(this, (0, Fe.k)(this, Ue, null)), this._textureRoughness = ((0, Fe.k)(this, qe), null), Re.set(this, (0, Fe.k)(this, Je, null)), this._albedoScaling = ((0, Fe.k)(this, We), !1), ne.set(this, (0, Fe.k)(this, Ce, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, Fe.k)(this, ye), this._internalMarkAllSubMeshesAsTexturesDirty = ee._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Qe) {
          if (!this._isEnabled) return !0;
          if (ee._areTexturesDirty && Qe.texturesEnabled) {
            if (this._texture && Ve.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && Ve.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ee, Qe) {
          this._isEnabled ? (ee.SHEEN = !0, ee.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ee.SHEEN_ROUGHNESS = null !== this._roughness, ee.SHEEN_ALBEDOSCALING = this._albedoScaling, ee.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ee._areTexturesDirty && Qe.texturesEnabled && (this._texture && Ve.e.SheenTextureEnabled ? ((0, Ze.R)(this._texture, ee, "SHEEN_TEXTURE"), ee.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ee.SHEEN_TEXTURE = !1, this._textureRoughness && Ve.e.SheenTextureEnabled ? (0, Ze.R)(this._textureRoughness, ee, "SHEEN_TEXTURE_ROUGHNESS") : ee.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ee.SHEEN = !1, ee.SHEEN_TEXTURE = !1, ee.SHEEN_TEXTURE_ROUGHNESS = !1, ee.SHEEN_LINKWITHALBEDO = !1, ee.SHEEN_ROUGHNESS = !1, ee.SHEEN_ALBEDOSCALING = !1, ee.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ee.SHEEN_GAMMATEXTURE = !1, ee.SHEEN_TEXTUREDIRECTUV = 0, ee.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ee, Qe, je, le) {
          if (!this._isEnabled) return;
          const Me = le.materialDefines,
            ae = this._material.isFrozen;
          ee.useUbo && ae && ee.isSync || ((this._texture || this._textureRoughness) && Ve.e.SheenTextureEnabled && (ee.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, Ze.s)(this._texture, ee, "sheen"), this._textureRoughness && !Me.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, Ze.s)(this._textureRoughness, ee, "sheenRoughness")), ee.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ee.updateFloat("vSheenRoughness", this._roughness)), Qe.texturesEnabled && (this._texture && Ve.e.SheenTextureEnabled && ee.setTexture("sheenSampler", this._texture), this._textureRoughness && !Me.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && Ve.e.SheenTextureEnabled && ee.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(ee) {
          return this._texture === ee || this._textureRoughness === ee
        }
        getActiveTextures(ee) {
          this._texture && ee.push(this._texture), this._textureRoughness && ee.push(this._textureRoughness)
        }
        getAnimatables(ee) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && ee.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && ee.push(this._textureRoughness)
        }
        dispose(ee) {
          ee && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(ee, Qe, je) {
          return ee.SHEEN && Qe.addFallback(je++, "SHEEN"), je
        }
        getSamplers(ee) {
          ee.push("sheenSampler", "sheenRoughnessSampler")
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
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, Me = new WeakMap, ae = new WeakMap, Re = new WeakMap, ne = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Pe[Symbol.metadata] ?? null) : void 0;
        Ye = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], re = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], oe = [(0, ge.J)()], Ke = [(0, ge.l)()], ie = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Ae = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], we = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], fe = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Ne = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], (0, Fe.h)(ee, null, Ye, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Qe) => {
              ee.isEnabled = Qe
            }
          },
          metadata: Qe
        }, me, pe), (0, Fe.h)(ee, null, re, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ee => "linkSheenWithAlbedo" in ee,
            get: ee => ee.linkSheenWithAlbedo,
            set: (ee, Qe) => {
              ee.linkSheenWithAlbedo = Qe
            }
          },
          metadata: Qe
        }, ce, ve), (0, Fe.h)(ee, null, ie, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Qe) => {
              ee.texture = Qe
            }
          },
          metadata: Qe
        }, Be, ze), (0, Fe.h)(ee, null, Ae, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMainTexture" in ee,
            get: ee => ee.useRoughnessFromMainTexture,
            set: (ee, Qe) => {
              ee.useRoughnessFromMainTexture = Qe
            }
          },
          metadata: Qe
        }, Le, Te), (0, Fe.h)(ee, null, we, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughness" in ee,
            get: ee => ee.roughness,
            set: (ee, Qe) => {
              ee.roughness = Qe
            }
          },
          metadata: Qe
        }, Ue, qe), (0, Fe.h)(ee, null, fe, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "textureRoughness" in ee,
            get: ee => ee.textureRoughness,
            set: (ee, Qe) => {
              ee.textureRoughness = Qe
            }
          },
          metadata: Qe
        }, Je, We), (0, Fe.h)(ee, null, Ne, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ee => "albedoScaling" in ee,
            get: ee => ee.albedoScaling,
            set: (ee, Qe) => {
              ee.albedoScaling = Qe
            }
          },
          metadata: Qe
        }, Ce, ye), (0, Fe.h)(null, null, oe, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Qe) => {
              ee.intensity = Qe
            }
          },
          metadata: Qe
        }, Se, he), (0, Fe.h)(null, null, Ke, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ee => "color" in ee,
            get: ee => ee.color,
            set: (ee, Qe) => {
              ee.color = Qe
            }
          },
          metadata: Qe
        }, Ge, te), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee
    })();
    class nQ extends He.b {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let YQ = (() => {
      var ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne;
      let Pe, me, pe, ce, ve, Se, he, Ge, te, Be, ze, Le, Te, Ue, qe, Je, We, Ce, Ie, He, be, de, ke, Xe, xe, Ee, ue, De, eQ, QQ, jQ = se.c,
        lQ = [],
        MQ = [],
        aQ = [],
        RQ = [],
        YQ = [],
        rQ = [],
        oQ = [],
        KQ = [],
        iQ = [],
        AQ = [],
        wQ = [],
        fQ = [],
        NQ = [],
        PQ = [],
        mQ = [],
        pQ = [],
        cQ = [],
        vQ = [],
        SQ = [],
        hQ = [],
        GQ = [],
        FQ = [],
        gQ = [],
        tQ = [],
        BQ = [],
        zQ = [],
        LQ = [],
        TQ = [],
        UQ = [],
        qQ = [],
        JQ = [],
        WQ = [],
        CQ = [],
        yQ = [],
        IQ = [],
        HQ = [],
        sQ = [],
        bQ = [],
        dQ = [],
        kQ = [],
        OQ = [],
        XQ = [],
        xQ = [],
        EQ = [],
        VQ = [],
        uQ = [],
        ZQ = [],
        DQ = [],
        ej = [],
        Qj = [],
        jj = [],
        lj = [],
        Mj = [],
        aj = [],
        Rj = [],
        nj = [],
        Yj = [],
        rj = [],
        oj = [],
        Kj = [];
      return ee = class extends jQ {
        get isRefractionEnabled() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set isRefractionEnabled(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        get isTranslucencyEnabled() {
          return (0, Fe.b)(this, je, "f")
        }
        set isTranslucencyEnabled(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get isDispersionEnabled() {
          return (0, Fe.b)(this, le, "f")
        }
        set isDispersionEnabled(ee) {
          (0, Fe.d)(this, le, ee, "f")
        }
        get isScatteringEnabled() {
          return (0, Fe.b)(this, Me, "f")
        }
        set isScatteringEnabled(ee) {
          (0, Fe.d)(this, Me, ee, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ee) {
          this._scene.enableSubSurfaceForPrePass() && ee && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ee))
        }
        get useAlbedoToTintRefraction() {
          return (0, Fe.b)(this, ae, "f")
        }
        set useAlbedoToTintRefraction(ee) {
          (0, Fe.d)(this, ae, ee, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, Fe.b)(this, Re, "f")
        }
        set useAlbedoToTintTranslucency(ee) {
          (0, Fe.d)(this, Re, ee, "f")
        }
        get thicknessTexture() {
          return (0, Fe.b)(this, ne, "f")
        }
        set thicknessTexture(ee) {
          (0, Fe.d)(this, ne, ee, "f")
        }
        get refractionTexture() {
          return (0, Fe.b)(this, Ye, "f")
        }
        set refractionTexture(ee) {
          (0, Fe.d)(this, Ye, ee, "f")
        }
        get indexOfRefraction() {
          return (0, Fe.b)(this, re, "f")
        }
        set indexOfRefraction(ee) {
          (0, Fe.d)(this, re, ee, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ee) {
          const Qe = ee >= 1 ? ee : -1;
          this._volumeIndexOfRefraction !== Qe && (this._volumeIndexOfRefraction = Qe, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, Fe.b)(this, oe, "f")
        }
        set invertRefractionY(ee) {
          (0, Fe.d)(this, oe, ee, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, Fe.b)(this, Ke, "f")
        }
        set linkRefractionWithTransparency(ee) {
          (0, Fe.d)(this, Ke, ee, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, Fe.b)(this, ie, "f")
        }
        set useMaskFromThicknessTexture(ee) {
          (0, Fe.d)(this, ie, ee, "f")
        }
        get refractionIntensityTexture() {
          return (0, Fe.b)(this, Ae, "f")
        }
        set refractionIntensityTexture(ee) {
          (0, Fe.d)(this, Ae, ee, "f")
        }
        get translucencyIntensityTexture() {
          return (0, Fe.b)(this, we, "f")
        }
        set translucencyIntensityTexture(ee) {
          (0, Fe.d)(this, we, ee, "f")
        }
        get translucencyColorTexture() {
          return (0, Fe.b)(this, fe, "f")
        }
        set translucencyColorTexture(ee) {
          (0, Fe.d)(this, fe, ee, "f")
        }
        get useGltfStyleTextures() {
          return (0, Fe.b)(this, Ne, "f")
        }
        set useGltfStyleTextures(ee) {
          (0, Fe.d)(this, Ne, ee, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(ee) {
          this.legacyTranslucency = ee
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
        constructor(Pe) {
          let me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Pe, "PBRSubSurface", 130, new nQ, me), this._isRefractionEnabled = !1, Qe.set(this, (0, Fe.k)(this, lQ, !1)), this._isTranslucencyEnabled = ((0, Fe.k)(this, MQ), !1), je.set(this, (0, Fe.k)(this, aQ, !1)), this._isDispersionEnabled = ((0, Fe.k)(this, RQ), !1), le.set(this, (0, Fe.k)(this, YQ, !1)), this._isScatteringEnabled = ((0, Fe.k)(this, rQ), !1), Me.set(this, (0, Fe.k)(this, oQ, !1)), this._scatteringDiffusionProfileIndex = ((0, Fe.k)(this, KQ), (0, Fe.k)(this, iQ, 0)), this.refractionIntensity = ((0, Fe.k)(this, AQ), (0, Fe.k)(this, wQ, 1)), this.translucencyIntensity = ((0, Fe.k)(this, fQ), (0, Fe.k)(this, NQ, 1)), this._useAlbedoToTintRefraction = ((0, Fe.k)(this, PQ), !1), ae.set(this, (0, Fe.k)(this, mQ, !1)), this._useAlbedoToTintTranslucency = ((0, Fe.k)(this, pQ), !1), Re.set(this, (0, Fe.k)(this, cQ, !1)), this._thicknessTexture = ((0, Fe.k)(this, vQ), null), ne.set(this, (0, Fe.k)(this, SQ, null)), this._refractionTexture = ((0, Fe.k)(this, hQ), null), Ye.set(this, (0, Fe.k)(this, GQ, null)), this._indexOfRefraction = ((0, Fe.k)(this, FQ), 1.5), re.set(this, (0, Fe.k)(this, gQ, 1.5)), this._volumeIndexOfRefraction = ((0, Fe.k)(this, tQ), (0, Fe.k)(this, BQ, -1)), this._invertRefractionY = ((0, Fe.k)(this, zQ), !1), oe.set(this, (0, Fe.k)(this, LQ, !1)), this._linkRefractionWithTransparency = ((0, Fe.k)(this, TQ), !1), Ke.set(this, (0, Fe.k)(this, UQ, !1)), this.minimumThickness = ((0, Fe.k)(this, qQ), (0, Fe.k)(this, JQ, 0)), this.maximumThickness = ((0, Fe.k)(this, WQ), (0, Fe.k)(this, CQ, 1)), this.useThicknessAsDepth = ((0, Fe.k)(this, yQ), (0, Fe.k)(this, IQ, !1)), this.tintColor = ((0, Fe.k)(this, HQ), (0, Fe.k)(this, sQ, Oe.d.White())), this.tintColorAtDistance = ((0, Fe.k)(this, bQ), (0, Fe.k)(this, dQ, 1)), this.dispersion = ((0, Fe.k)(this, kQ), (0, Fe.k)(this, OQ, 0)), this.diffusionDistance = ((0, Fe.k)(this, XQ), (0, Fe.k)(this, xQ, Oe.d.White())), this._useMaskFromThicknessTexture = ((0, Fe.k)(this, EQ), !1), ie.set(this, (0, Fe.k)(this, VQ, !1)), this._refractionIntensityTexture = ((0, Fe.k)(this, uQ), null), Ae.set(this, (0, Fe.k)(this, ZQ, null)), this._translucencyIntensityTexture = ((0, Fe.k)(this, DQ), null), we.set(this, (0, Fe.k)(this, ej, null)), this.translucencyColor = ((0, Fe.k)(this, Qj), (0, Fe.k)(this, jj, null)), this._translucencyColorTexture = ((0, Fe.k)(this, lj), null), fe.set(this, (0, Fe.k)(this, Mj, null)), this._useGltfStyleTextures = ((0, Fe.k)(this, aj), !0), Ne.set(this, (0, Fe.k)(this, Rj, !0)), this.applyAlbedoAfterSubSurface = ((0, Fe.k)(this, nj), (0, Fe.k)(this, Yj, ee.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, Fe.k)(this, rj), (0, Fe.k)(this, oj, ee.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, Fe.k)(this, Kj), this._scene = Pe.yE(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Pe._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Pe._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ee, Qe) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ee._areTexturesDirty && Qe.texturesEnabled) {
            if (this._thicknessTexture && Ve.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && Ve.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && Ve.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && Ve.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ee = this._getRefractionTexture(Qe);
            if (ee && Ve.e.RefractionTextureEnabled && !ee.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ee, Qe) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ee.SUBSURFACE = !1, ee.SS_DISPERSION = !1, ee.SS_TRANSLUCENCY = !1, ee.SS_SCATTERING = !1, ee.SS_REFRACTION = !1, ee.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_THICKNESSANDMASK_TEXTURE = !1, ee.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ee.SS_HAS_THICKNESS = !1, ee.SS_REFRACTIONINTENSITY_TEXTURE = !1, ee.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ee.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ee.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ee.SS_REFRACTIONMAP_3D = !1, ee.SS_REFRACTIONMAP_OPPOSITEZ = !1, ee.SS_LODINREFRACTIONALPHA = !1, ee.SS_GAMMAREFRACTION = !1, ee.SS_RGBDREFRACTION = !1, ee.SS_LINEARSPECULARREFRACTION = !1, ee.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ee.SS_ALBEDOFORREFRACTIONTINT = !1, ee.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ee.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ee.SS_USE_THICKNESS_AS_DEPTH = !1, ee.SS_USE_GLTF_TEXTURES = !1, ee.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ee.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ee.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ee.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ee._areTexturesDirty) {
            if (ee.SUBSURFACE = !0, ee.SS_DISPERSION = this._isDispersionEnabled, ee.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ee.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ee.SS_SCATTERING = this._isScatteringEnabled, ee.SS_THICKNESSANDMASK_TEXTURE = !1, ee.SS_REFRACTIONINTENSITY_TEXTURE = !1, ee.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ee.SS_HAS_THICKNESS = !1, ee.SS_USE_GLTF_TEXTURES = !1, ee.SS_REFRACTION = !1, ee.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_REFRACTIONMAP_3D = !1, ee.SS_GAMMAREFRACTION = !1, ee.SS_RGBDREFRACTION = !1, ee.SS_LINEARSPECULARREFRACTION = !1, ee.SS_REFRACTIONMAP_OPPOSITEZ = !1, ee.SS_LODINREFRACTIONALPHA = !1, ee.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ee.SS_ALBEDOFORREFRACTIONTINT = !1, ee.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ee.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ee.SS_USE_THICKNESS_AS_DEPTH = !1, ee.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ee.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ee._areTexturesDirty && Qe.texturesEnabled && (this._thicknessTexture && Ve.e.ThicknessTextureEnabled && (0, Ze.R)(this._thicknessTexture, ee, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && Ve.e.RefractionIntensityTextureEnabled && (0, Ze.R)(this._refractionIntensityTexture, ee, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && Ve.e.TranslucencyIntensityTextureEnabled && (0, Ze.R)(this._translucencyIntensityTexture, ee, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && Ve.e.TranslucencyColorTextureEnabled && ((0, Ze.R)(this._translucencyColorTexture, ee, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ee.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ee.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ee.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ee.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ee.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Qe.texturesEnabled) {
              const je = this._getRefractionTexture(Qe);
              je && Ve.e.RefractionTextureEnabled && (ee.SS_REFRACTION = !0, ee.SS_REFRACTIONMAP_3D = je.isCube, ee.SS_GAMMAREFRACTION = je.gammaSpace, ee.SS_RGBDREFRACTION = je.isRGBD, ee.SS_LINEARSPECULARREFRACTION = je.linearSpecularLOD, ee.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && je.isCube ? !je.invertZ : je.invertZ, ee.SS_LODINREFRACTIONALPHA = je.lodLevelInAlpha, ee.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ee.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ee.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = je.isCube && je.boundingBoxSize, ee.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ee.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ee, Qe, je, le) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ee.updateFloat2("vThicknessParam", 0, 0);
            else {
              le.getRenderingMesh().getWorldMatrix().decompose(ye.m.Qf[0]);
              const Qe = Math.max(Math.abs(ye.m.Qf[0].x), Math.abs(ye.m.Qf[0].y), Math.abs(ye.m.Qf[0].z));
              ee.updateFloat2("vThicknessParam", this.minimumThickness * Qe, (this.maximumThickness - this.minimumThickness) * Qe)
            }
        }
        bindForSubMesh(ee, Qe, je, le) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const Me = le.materialDefines,
            ae = this._material.isFrozen,
            Re = this._material.realTimeFiltering,
            ne = Me.LODBASEDMICROSFURACE,
            Ye = this._getRefractionTexture(Qe);
          if (!ee.useUbo || !ae || !ee.isSync) {
            if (this._thicknessTexture && Ve.e.ThicknessTextureEnabled && (ee.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, Ze.s)(this._thicknessTexture, ee, "thickness")), this._refractionIntensityTexture && Ve.e.RefractionIntensityTextureEnabled && Me.SS_REFRACTIONINTENSITY_TEXTURE && (ee.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, Ze.s)(this._refractionIntensityTexture, ee, "refractionIntensity")), this._translucencyColorTexture && Ve.e.TranslucencyColorTextureEnabled && Me.SS_TRANSLUCENCYCOLOR_TEXTURE && (ee.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, Ze.s)(this._translucencyColorTexture, ee, "translucencyColor")), this._translucencyIntensityTexture && Ve.e.TranslucencyIntensityTextureEnabled && Me.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ee.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, Ze.s)(this._translucencyIntensityTexture, ee, "translucencyIntensity")), Ye && Ve.e.RefractionTextureEnabled) {
              ee.Zje("refractionMatrix", Ye.getRefractionTextureMatrix());
              let Qe = 1;
              Ye.isCube || Ye.depth && (Qe = Ye.depth);
              const je = Ye.getSize().width,
                le = this.volumeIndexOfRefraction;
              if (ee.updateFloat4("vRefractionInfos", Ye.level, 1 / le, Qe, this._invertRefractionY ? -1 : 1), ee.updateFloat4("vRefractionMicrosurfaceInfos", je, Ye.lodGenerationScale, Ye.lodGenerationOffset, 1 / this.indexOfRefraction), Re && ee.updateFloat2("vRefractionFilteringInfo", je, Math.log2(je)), Ye.boundingBoxSize) {
                const Qe = Ye;
                ee.updateVector3("vRefractionPosition", Qe.boundingBoxPosition), ee.updateVector3("vRefractionSize", Qe.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ee.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ee.updateColor3("vDiffusionDistance", this.diffusionDistance), ee.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ee.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ee.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ee.updateFloat("dispersion", this.dispersion)
          }
          Qe.texturesEnabled && (this._thicknessTexture && Ve.e.ThicknessTextureEnabled && ee.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && Ve.e.RefractionIntensityTextureEnabled && Me.SS_REFRACTIONINTENSITY_TEXTURE && ee.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && Ve.e.TranslucencyIntensityTextureEnabled && Me.SS_TRANSLUCENCYINTENSITY_TEXTURE && ee.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && Ve.e.TranslucencyColorTextureEnabled && Me.SS_TRANSLUCENCYCOLOR_TEXTURE && ee.setTexture("translucencyColorSampler", this._translucencyColorTexture), Ye && Ve.e.RefractionTextureEnabled && (ne ? ee.setTexture("refractionSampler", Ye) : (ee.setTexture("refractionSampler", Ye._lodTextureMid || Ye), ee.setTexture("refractionSamplerLow", Ye._lodTextureLow || Ye), ee.setTexture("refractionSamplerHigh", Ye._lodTextureHigh || Ye))))
        }
        _getRefractionTexture(ee) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ee.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ee) {
          Ve.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ee.push(this._refractionTexture)
        }
        hasTexture(ee) {
          return this._thicknessTexture === ee || (this._refractionTexture === ee || (this._refractionIntensityTexture === ee || (this._translucencyIntensityTexture === ee || this._translucencyColorTexture === ee)))
        }
        hasRenderTargetTextures() {
          return !!(Ve.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(ee) {
          this._thicknessTexture && ee.push(this._thicknessTexture), this._refractionTexture && ee.push(this._refractionTexture), this._refractionIntensityTexture && ee.push(this._refractionIntensityTexture), this._translucencyColorTexture && ee.push(this._translucencyColorTexture), this._translucencyIntensityTexture && ee.push(this._translucencyIntensityTexture)
        }
        getAnimatables(ee) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && ee.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && ee.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && ee.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && ee.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && ee.push(this._translucencyIntensityTexture)
        }
        dispose(ee) {
          ee && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(ee, Qe, je) {
          return ee.SS_SCATTERING && Qe.addFallback(je++, "SS_SCATTERING"), ee.SS_TRANSLUCENCY && Qe.addFallback(je++, "SS_TRANSLUCENCY"), je
        }
        getSamplers(ee) {
          ee.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, Me = new WeakMap, ae = new WeakMap, Re = new WeakMap, ne = new WeakMap, Ye = new WeakMap, re = new WeakMap, oe = new WeakMap, Ke = new WeakMap, ie = new WeakMap, Ae = new WeakMap, we = new WeakMap, fe = new WeakMap, Ne = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(jQ[Symbol.metadata] ?? null) : void 0;
        Pe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], me = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ce = [(0, ge.J)(), (0, ge.d)("_markScenePrePassDirty")], ve = [(0, ge.J)()], Se = [(0, ge.J)()], he = [(0, ge.J)()], Ge = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], te = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Be = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ze = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Le = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Te = [(0, ge.J)()], Ue = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], qe = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Je = [(0, ge.J)()], We = [(0, ge.J)()], Ce = [(0, ge.J)()], Ie = [(0, ge.l)()], He = [(0, ge.J)()], be = [(0, ge.J)()], de = [(0, ge.l)()], ke = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Xe = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], xe = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Ee = [(0, ge.l)()], ue = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], De = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], eQ = [(0, ge.J)()], QQ = [(0, ge.J)()], (0, Fe.h)(ee, null, Pe, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isRefractionEnabled" in ee,
            get: ee => ee.isRefractionEnabled,
            set: (ee, Qe) => {
              ee.isRefractionEnabled = Qe
            }
          },
          metadata: Qe
        }, lQ, MQ), (0, Fe.h)(ee, null, me, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isTranslucencyEnabled" in ee,
            get: ee => ee.isTranslucencyEnabled,
            set: (ee, Qe) => {
              ee.isTranslucencyEnabled = Qe
            }
          },
          metadata: Qe
        }, aQ, RQ), (0, Fe.h)(ee, null, pe, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isDispersionEnabled" in ee,
            get: ee => ee.isDispersionEnabled,
            set: (ee, Qe) => {
              ee.isDispersionEnabled = Qe
            }
          },
          metadata: Qe
        }, YQ, rQ), (0, Fe.h)(ee, null, ce, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isScatteringEnabled" in ee,
            get: ee => ee.isScatteringEnabled,
            set: (ee, Qe) => {
              ee.isScatteringEnabled = Qe
            }
          },
          metadata: Qe
        }, oQ, KQ), (0, Fe.h)(ee, null, Ge, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlbedoToTintRefraction" in ee,
            get: ee => ee.useAlbedoToTintRefraction,
            set: (ee, Qe) => {
              ee.useAlbedoToTintRefraction = Qe
            }
          },
          metadata: Qe
        }, mQ, pQ), (0, Fe.h)(ee, null, te, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlbedoToTintTranslucency" in ee,
            get: ee => ee.useAlbedoToTintTranslucency,
            set: (ee, Qe) => {
              ee.useAlbedoToTintTranslucency = Qe
            }
          },
          metadata: Qe
        }, cQ, vQ), (0, Fe.h)(ee, null, Be, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "thicknessTexture" in ee,
            get: ee => ee.thicknessTexture,
            set: (ee, Qe) => {
              ee.thicknessTexture = Qe
            }
          },
          metadata: Qe
        }, SQ, hQ), (0, Fe.h)(ee, null, ze, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "refractionTexture" in ee,
            get: ee => ee.refractionTexture,
            set: (ee, Qe) => {
              ee.refractionTexture = Qe
            }
          },
          metadata: Qe
        }, GQ, FQ), (0, Fe.h)(ee, null, Le, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "indexOfRefraction" in ee,
            get: ee => ee.indexOfRefraction,
            set: (ee, Qe) => {
              ee.indexOfRefraction = Qe
            }
          },
          metadata: Qe
        }, gQ, tQ), (0, Fe.h)(ee, null, Ue, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertRefractionY" in ee,
            get: ee => ee.invertRefractionY,
            set: (ee, Qe) => {
              ee.invertRefractionY = Qe
            }
          },
          metadata: Qe
        }, LQ, TQ), (0, Fe.h)(ee, null, qe, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ee => "linkRefractionWithTransparency" in ee,
            get: ee => ee.linkRefractionWithTransparency,
            set: (ee, Qe) => {
              ee.linkRefractionWithTransparency = Qe
            }
          },
          metadata: Qe
        }, UQ, qQ), (0, Fe.h)(ee, null, ke, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useMaskFromThicknessTexture" in ee,
            get: ee => ee.useMaskFromThicknessTexture,
            set: (ee, Qe) => {
              ee.useMaskFromThicknessTexture = Qe
            }
          },
          metadata: Qe
        }, VQ, uQ), (0, Fe.h)(ee, null, Xe, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "refractionIntensityTexture" in ee,
            get: ee => ee.refractionIntensityTexture,
            set: (ee, Qe) => {
              ee.refractionIntensityTexture = Qe
            }
          },
          metadata: Qe
        }, ZQ, DQ), (0, Fe.h)(ee, null, xe, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyIntensityTexture" in ee,
            get: ee => ee.translucencyIntensityTexture,
            set: (ee, Qe) => {
              ee.translucencyIntensityTexture = Qe
            }
          },
          metadata: Qe
        }, ej, Qj), (0, Fe.h)(ee, null, ue, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyColorTexture" in ee,
            get: ee => ee.translucencyColorTexture,
            set: (ee, Qe) => {
              ee.translucencyColorTexture = Qe
            }
          },
          metadata: Qe
        }, Mj, aj), (0, Fe.h)(ee, null, De, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ee => "useGltfStyleTextures" in ee,
            get: ee => ee.useGltfStyleTextures,
            set: (ee, Qe) => {
              ee.useGltfStyleTextures = Qe
            }
          },
          metadata: Qe
        }, Rj, nj), (0, Fe.h)(null, null, ve, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ee => "_scatteringDiffusionProfileIndex" in ee,
            get: ee => ee._scatteringDiffusionProfileIndex,
            set: (ee, Qe) => {
              ee._scatteringDiffusionProfileIndex = Qe
            }
          },
          metadata: Qe
        }, iQ, AQ), (0, Fe.h)(null, null, Se, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "refractionIntensity" in ee,
            get: ee => ee.refractionIntensity,
            set: (ee, Qe) => {
              ee.refractionIntensity = Qe
            }
          },
          metadata: Qe
        }, wQ, fQ), (0, Fe.h)(null, null, he, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyIntensity" in ee,
            get: ee => ee.translucencyIntensity,
            set: (ee, Qe) => {
              ee.translucencyIntensity = Qe
            }
          },
          metadata: Qe
        }, NQ, PQ), (0, Fe.h)(null, null, Te, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "_volumeIndexOfRefraction" in ee,
            get: ee => ee._volumeIndexOfRefraction,
            set: (ee, Qe) => {
              ee._volumeIndexOfRefraction = Qe
            }
          },
          metadata: Qe
        }, BQ, zQ), (0, Fe.h)(null, null, Je, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "minimumThickness" in ee,
            get: ee => ee.minimumThickness,
            set: (ee, Qe) => {
              ee.minimumThickness = Qe
            }
          },
          metadata: Qe
        }, JQ, WQ), (0, Fe.h)(null, null, We, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "maximumThickness" in ee,
            get: ee => ee.maximumThickness,
            set: (ee, Qe) => {
              ee.maximumThickness = Qe
            }
          },
          metadata: Qe
        }, CQ, yQ), (0, Fe.h)(null, null, Ce, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ee => "useThicknessAsDepth" in ee,
            get: ee => ee.useThicknessAsDepth,
            set: (ee, Qe) => {
              ee.useThicknessAsDepth = Qe
            }
          },
          metadata: Qe
        }, IQ, HQ), (0, Fe.h)(null, null, Ie, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColor" in ee,
            get: ee => ee.tintColor,
            set: (ee, Qe) => {
              ee.tintColor = Qe
            }
          },
          metadata: Qe
        }, sQ, bQ), (0, Fe.h)(null, null, He, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColorAtDistance" in ee,
            get: ee => ee.tintColorAtDistance,
            set: (ee, Qe) => {
              ee.tintColorAtDistance = Qe
            }
          },
          metadata: Qe
        }, dQ, kQ), (0, Fe.h)(null, null, be, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ee => "dispersion" in ee,
            get: ee => ee.dispersion,
            set: (ee, Qe) => {
              ee.dispersion = Qe
            }
          },
          metadata: Qe
        }, OQ, XQ), (0, Fe.h)(null, null, de, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "diffusionDistance" in ee,
            get: ee => ee.diffusionDistance,
            set: (ee, Qe) => {
              ee.diffusionDistance = Qe
            }
          },
          metadata: Qe
        }, xQ, EQ), (0, Fe.h)(null, null, Ee, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyColor" in ee,
            get: ee => ee.translucencyColor,
            set: (ee, Qe) => {
              ee.translucencyColor = Qe
            }
          },
          metadata: Qe
        }, jj, lj), (0, Fe.h)(null, null, eQ, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ee => "applyAlbedoAfterSubSurface" in ee,
            get: ee => ee.applyAlbedoAfterSubSurface,
            set: (ee, Qe) => {
              ee.applyAlbedoAfterSubSurface = Qe
            }
          },
          metadata: Qe
        }, Yj, rj), (0, Fe.h)(null, null, QQ, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ee => "legacyTranslucency" in ee,
            get: ee => ee.legacyTranslucency,
            set: (ee, Qe) => {
              ee.legacyTranslucency = Qe
            }
          },
          metadata: Qe
        }, oj, Kj), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ee.DEFAULT_LEGACY_TRANSLUCENCY = !1, ee
    })();
    var rQ = je(44778),
      oQ = je(44756),
      KQ = je(44788),
      iQ = je(44794),
      AQ = je(44801),
      wQ = je(44810),
      fQ = je(44819),
      NQ = je(44826),
      PQ = je(44307);
    const mQ = {
      effect: null,
      subMesh: null
    };
    class pQ extends((0, fQ.e)((0, wQ.c)(He.b))) {}
    class cQ extends((0, Xe.g)(pQ)) {
      constructor(ee) {
        super(ee), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class vQ extends((0, NQ.e)(Ee.e)) {}
    let SQ = (() => {
      var ee, Qe;
      let le, Me = vQ,
        Re = [],
        ne = [];
      return ee = class extends Me {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ee) {
          this._realTimeFiltering = ee, this.Yae(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ee) {
          this._realTimeFilteringQuality = ee, this.Yae(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set debugMode(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        constructor(je, le) {
          super(je, le, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ee.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new ye.u(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = Oe.d.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new Oe.d(0, 0, 0), this._albedoColor = new Oe.d(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new Oe.d(1, 1, 1), this._reflectionColor = new Oe.d(1, 1, 1), this._emissiveColor = new Oe.d(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ee.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Be.i(16), this._globalAmbientColor = new Oe.d(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Qe.set(this, (0, Fe.k)(this, Re, 0)), this.debugLimit = ((0, Fe.k)(this, ne), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new de(this), this.clearCoat = new eQ(this), this.iridescence = new jQ(this), this.anisotropy = new MQ(this), this.sheen = new RQ(this), this.subSurface = new YQ(this), this.detailMap = new rQ.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Ve.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = qe(this.yE()), this.prePassConfiguration = new ke.b
        }
        get hasRenderTargetTextures() {
          return !!(Ve.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === ee.PBRMATERIAL_OPAQUE || this._transparencyMode === ee.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === ee.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== ee.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(ee, Qe, je) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const le = Qe._drawWrapper;
          if (le.effect && this.isFrozen && le._wasPreviouslyReady && le._wasPreviouslyUsingInstances === je) return !0;
          Qe.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Qe.materialDefines = new cQ(this._eventInfo.defineNames));
          const Me = Qe.materialDefines;
          if (this._isReadyForSubMesh(Qe)) return !0;
          const ae = this.yE(),
            Re = ae.Dw();
          if (Me._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, ae.texturesEnabled)) {
            if (this._albedoTexture && Ve.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && Ve.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && Ve.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && Ve.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && Ve.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ee = this._getReflectionTexture();
            if (ee && Ve.e.ReflectionTextureEnabled) {
              if (!ee.isReadyOrNotBlocking()) return !1;
              if (ee.irradianceTexture) {
                if (!ee.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ee.sphericalPolynomial && ee.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && Ve.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && Ve.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (Ve.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Re.getCaps().standardDerivatives && this._bumpTexture && Ve.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && Ve.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Me, this._eventInfo.subMesh = Qe, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (Me._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (Me.AREALIGHTUSED || Me.CLUSTLIGHT_BATCH)
            for (let Ke = 0; Ke < ee.lightSources.length; Ke++)
              if (!ee.lightSources[Ke]._isReady()) return !1;
          if (Re.getCaps().standardDerivatives || ee.isVerticesDataPresent(Ie.m.NormalKind) || (ee.createNormals(!0), te.d.Warn("PBRMaterial: Normals have been created for the mesh: " + ee.name)), !(0, Ze.c)(ae, ee, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const ne = Qe.effect,
            Ye = Me._areLightsDisposed,
            re = this._prepareEffect(ee, Qe.getRenderingMesh(), Me, this.onCompiled, this.onError, je, null);
          let oe = !1;
          if (re)
            if (this._onEffectCreatedObservable && (mQ.effect = re, mQ.subMesh = Qe, this._onEffectCreatedObservable.notifyObservers(mQ)), this.allowShaderHotSwapping && ne && !re.isReady()) {
              if (Me.markAsUnprocessed(), oe = this.isFrozen, Ye) return Me._areLightsDisposed = !0, !1
            } else ae.resetCachedMaterial(), Qe.setEffect(re, Me, this._materialContext);
          return !(!Qe.effect || !Qe.effect.isReady()) && (Me._renderId = ae.getRenderId(), le._wasPreviouslyReady = !oe, le._wasPreviouslyUsingInstances = !!je, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Qe, je, le) {
          let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Qe, je, le, Re, ne), !le.isDirty) return null;
          le.markAsProcessed();
          const Ye = this.yE().Dw(),
            re = new ue.c;
          let oe = 0;
          le.USESPHERICALINVERTEX && re.addFallback(oe++, "USESPHERICALINVERTEX"), le.FOG && re.addFallback(oe, "FOG"), le.SPECULARAA && re.addFallback(oe, "SPECULARAA"), le.POINTSIZE && re.addFallback(oe, "POINTSIZE"), le.LOGARITHMICDEPTH && re.addFallback(oe, "LOGARITHMICDEPTH"), le.PARALLAX && re.addFallback(oe, "PARALLAX"), le.PARALLAX_RHS && re.addFallback(oe, "PARALLAX_RHS"), le.PARALLAXOCCLUSION && re.addFallback(oe++, "PARALLAXOCCLUSION"), le.ENVIRONMENTBRDF && re.addFallback(oe++, "ENVIRONMENTBRDF"), le.TANGENT && re.addFallback(oe++, "TANGENT"), le.BUMP && re.addFallback(oe++, "BUMP"), oe = (0, Ze.w)(le, re, this._maxSimultaneousLights, oe), le.SPECULARTERM && re.addFallback(oe++, "SPECULARTERM"), le.USESPHERICALFROMREFLECTIONMAP && re.addFallback(oe++, "USESPHERICALFROMREFLECTIONMAP"), le.USEIRRADIANCEMAP && re.addFallback(oe++, "USEIRRADIANCEMAP"), le.LIGHTMAP && re.addFallback(oe++, "LIGHTMAP"), le.NORMAL && re.addFallback(oe++, "NORMAL"), le.AMBIENT && re.addFallback(oe++, "AMBIENT"), le.EMISSIVE && re.addFallback(oe++, "EMISSIVE"), le.VERTEXCOLOR && re.addFallback(oe++, "VERTEXCOLOR"), le.MORPHTARGETS && re.addFallback(oe++, "MORPHTARGETS"), le.MULTIVIEW && re.addFallback(0, "MULTIVIEW");
          const Ke = [Ie.m.PositionKind];
          le.NORMAL && Ke.push(Ie.m.NormalKind), le.TANGENT && Ke.push(Ie.m.TangentKind);
          for (let ee = 1; ee <= 6; ++ee) le["UV" + ee] && Ke.push(`uv${1===ee?"":ee}`);
          le.VERTEXCOLOR && Ke.push(Ie.m.ColorKind), (0, Ze.A)(Ke, Qe, le, re), (0, Ze.B)(Ke, le), (0, Ze.D)(Ke, Qe, le), (0, Ze.z)(Ke, Qe, le);
          let ie = "pbr";
          const Ae = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            we = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, Ze.fb)(Ae, we, !0);
          const fe = ["Material", "Scene", "Mesh"],
            Ne = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: le.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = re, this._eventInfo.fallbackRank = oe, this._eventInfo.defines = le, this._eventInfo.uniforms = Ae, this._eventInfo.attributes = Ke, this._eventInfo.samplers = we, this._eventInfo.uniformBuffersNames = fe, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Qe, this._eventInfo.indexParameters = Ne, this._callbackPluginEventGeneric(128, this._eventInfo), AQ.b.AddUniformsAndSamplers(Ae, we), ke.b.AddUniforms(Ae), ke.b.AddSamplers(we), (0, oQ.d)(Ae), this._useVertexPulling) {
            const ee = je?.geometry;
            ee && (this._vertexPullingMetadata = (0, KQ.f)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Qe) => {
              Ae.push(`vp_${Qe}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          xe.c && (xe.c.PrepareUniforms(Ae, le), xe.c.PrepareSamplers(we, le)), (0, Ze.ib)({
            uniformsNames: Ae,
            uniformBuffersNames: fe,
            samplers: we,
            defines: le,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Pe = {};
          this.customShaderNameResolve && (ie = this.customShaderNameResolve(ie, Ae, fe, we, le, Ke, Pe));
          const me = le.toString(),
            pe = Ye.createEffect(ie, {
              attributes: Ke,
              uniformsNames: Ae,
              uniformBuffersNames: fe,
              samplers: we,
              defines: me,
              fallbacks: re,
              onCompiled: Me,
              onError: ae,
              indexParameters: Ne,
              processFinalCode: Pe.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: le.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Ye);
          return this._eventInfo.customCode = void 0, pe
        }
        _prepareDefines(Qe, je, le) {
          let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Re = je.hasThinInstances,
            ne = this.yE(),
            Ye = ne.Dw();
          (0, Ze.Q)(ne, Qe, le, !0, this._maxSimultaneousLights, this._disableLighting), le._needNormals = !0, (0, Ze.X)(ne, le);
          const re = this.needAlphaBlendingForMesh(Qe) && this.yE().useOrderIndependentTransparency;
          if ((0, Ze.ab)(ne, le, this.canRenderToMRT && !re), (0, Ze._)(ne, le, re), AQ.b.PrepareDefines(Ye.currentRenderPassId, Qe, le), le.METALLICWORKFLOW = this.isMetallicWorkflow(), le._areTexturesDirty) {
            le._needUVs = !1;
            for (let ee = 1; ee <= 6; ++ee) le["MAINUV" + ee] = !1;
            if (ne.texturesEnabled) {
              le.ALBEDODIRECTUV = 0, le.BASE_WEIGHTDIRECTUV = 0, le.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, le.AMBIENTDIRECTUV = 0, le.OPACITYDIRECTUV = 0, le.EMISSIVEDIRECTUV = 0, le.REFLECTIVITYDIRECTUV = 0, le.MICROSURFACEMAPDIRECTUV = 0, le.METALLIC_REFLECTANCEDIRECTUV = 0, le.REFLECTANCEDIRECTUV = 0, le.BUMPDIRECTUV = 0, le.LIGHTMAPDIRECTUV = 0, Ye.getCaps().textureLOD && (le.LODBASEDMICROSFURACE = !0), this._albedoTexture && Ve.e.DiffuseTextureEnabled ? ((0, Ze.R)(this._albedoTexture, le, "ALBEDO"), le.GAMMAALBEDO = this._albedoTexture.gammaSpace) : le.ALBEDO = !1, this._baseWeightTexture && Ve.e.BaseWeightTextureEnabled ? (0, Ze.R)(this._baseWeightTexture, le, "BASE_WEIGHT") : le.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && Ve.e.BaseDiffuseRoughnessTextureEnabled ? (0, Ze.R)(this._baseDiffuseRoughnessTexture, le, "BASE_DIFFUSE_ROUGHNESS") : le.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && Ve.e.AmbientTextureEnabled ? ((0, Ze.R)(this._ambientTexture, le, "AMBIENT"), le.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : le.AMBIENT = !1, this._opacityTexture && Ve.e.OpacityTextureEnabled ? ((0, Ze.R)(this._opacityTexture, le, "OPACITY"), le.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : le.OPACITY = !1;
              const ee = this._getReflectionTexture(),
                Qe = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Ye.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, Ze.O)(ne, ee, le, this.realTimeFiltering, this.realTimeFilteringQuality, !Qe), this._lightmapTexture && Ve.e.LightmapTextureEnabled ? ((0, Ze.R)(this._lightmapTexture, le, "LIGHTMAP"), le.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, le.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, le.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : le.LIGHTMAP = !1, this._emissiveTexture && Ve.e.EmissiveTextureEnabled ? ((0, Ze.R)(this._emissiveTexture, le, "EMISSIVE"), le.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : le.EMISSIVE = !1, Ve.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, Ze.R)(this._metallicTexture, le, "REFLECTIVITY"), le.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, le.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, le.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, le.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, le.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, Ze.R)(this._reflectivityTexture, le, "REFLECTIVITY"), le.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, le.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, le.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : le.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (le.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, Ze.R)(this._metallicReflectanceTexture, le, "METALLIC_REFLECTANCE"), le.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : le.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, Ze.R)(this._reflectanceTexture, le, "REFLECTANCE"), le.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : le.REFLECTANCE = !1) : (le.METALLIC_REFLECTANCE = !1, le.REFLECTANCE = !1), this._microSurfaceTexture ? (0, Ze.R)(this._microSurfaceTexture, le, "MICROSURFACEMAP") : le.MICROSURFACEMAP = !1) : (le.REFLECTIVITY = !1, le.MICROSURFACEMAP = !1), Ye.getCaps().standardDerivatives && this._bumpTexture && Ve.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, Ze.R)(this._bumpTexture, le, "BUMP"), this._useParallax && this._albedoTexture && Ve.e.DiffuseTextureEnabled ? (le.PARALLAX = !0, le.PARALLAX_RHS = ne.useRightHandedSystem, le.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : le.PARALLAX = !1, le.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (le.BUMP = !1, le.PARALLAX = !1, le.PARALLAX_RHS = !1, le.PARALLAXOCCLUSION = !1, le.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Ve.e.ReflectionTextureEnabled ? (le.ENVIRONMENTBRDF = !0, le.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (le.ENVIRONMENTBRDF = !1, le.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? le.ALPHAFROMALBEDO = !0 : le.ALPHAFROMALBEDO = !1
            }
            le.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ee.LIGHTFALLOFF_STANDARD ? (le.USEPHYSICALLIGHTFALLOFF = !1, le.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ee.LIGHTFALLOFF_GLTF ? (le.USEPHYSICALLIGHTFALLOFF = !1, le.USEGLTFLIGHTFALLOFF = !0) : (le.USEPHYSICALLIGHTFALLOFF = !0, le.USEGLTFLIGHTFALLOFF = !1), le.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? le.TWOSIDEDLIGHTING = !0 : le.TWOSIDEDLIGHTING = !1, le.MIRRORED = !!ne._mirroredCameraPosition, le.SPECULARAA = Ye.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(le._areTexturesDirty || le._areMiscDirty) && (le.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, le.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, le.ALPHABLEND = this.needAlphaBlendingForMesh(Qe), le.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, le.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), le._areTexturesDirty && (le.TEXTURE_REPETITION_MODE = Ye.version > 1 || Ye.isWebGPU ? this.textureRepetitionMode : 0), le._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(le), le.FORCENORMALFORWARD = this._forceNormalForward, le.RADIANCEOCCLUSION = this._useRadianceOcclusion, le.HORIZONOCCLUSION = this._useHorizonOcclusion, le._areMiscDirty && ((0, Ze.V)(Qe, ne, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Qe), le, this._applyDecalMapAfterDetailMap, this._useVertexPulling, je, this._isVertexOutputInvariant), le.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Qe.isVerticesDataPresent(Ie.m.NormalKind), le.DEBUGMODE = this._debugMode), (0, Ze.N)(ne, Ye, this, le, !!Me, ae, Re), this._eventInfo.defines = le, this._eventInfo.mesh = Qe, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Ze.L)(Qe, le, !0, !0, !0, this._transparencyMode !== ee.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ee, Qe, je) {
          const le = {
            clipPlane: !1,
            useInstances: !1,
            ...je
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const je = new cQ(this._eventInfo.defineNames),
              Me = this._prepareEffect(ee, ee, je, void 0, void 0, le.useInstances, le.clipPlane);
            this._onEffectCreatedObservable && (mQ.effect = Me, mQ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(mQ)), Me.isReady() ? Qe && Qe(this) : Me.onCompileObservable.add((() => {
              Qe && Qe(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ee = this._uniformBuffer;
          ee.addUniform("vAlbedoInfos", 2), ee.addUniform("vBaseWeightInfos", 2), ee.addUniform("vBaseDiffuseRoughnessInfos", 2), ee.addUniform("vAmbientInfos", 4), ee.addUniform("vOpacityInfos", 2), ee.addUniform("vEmissiveInfos", 2), ee.addUniform("vLightmapInfos", 2), ee.addUniform("vReflectivityInfos", 3), ee.addUniform("vMicroSurfaceSamplerInfos", 2), ee.addUniform("vBumpInfos", 3), ee.addUniform("albedoMatrix", 16), ee.addUniform("baseWeightMatrix", 16), ee.addUniform("baseDiffuseRoughnessMatrix", 16), ee.addUniform("ambientMatrix", 16), ee.addUniform("opacityMatrix", 16), ee.addUniform("emissiveMatrix", 16), ee.addUniform("lightmapMatrix", 16), ee.addUniform("reflectivityMatrix", 16), ee.addUniform("microSurfaceSamplerMatrix", 16), ee.addUniform("bumpMatrix", 16), ee.addUniform("vTangentSpaceParams", 2), ee.addUniform("vAlbedoColor", 4), ee.addUniform("baseWeight", 1), ee.addUniform("baseDiffuseRoughness", 1), ee.addUniform("vLightingIntensity", 4), ee.addUniform("pointSize", 1), ee.addUniform("vReflectivityColor", 4), ee.addUniform("vEmissiveColor", 3), ee.addUniform("vAmbientColor", 3), ee.addUniform("vDebugMode", 2), ee.addUniform("vMetallicReflectanceFactors", 4), ee.addUniform("vMetallicReflectanceInfos", 2), ee.addUniform("metallicReflectanceMatrix", 16), ee.addUniform("vReflectanceInfos", 2), ee.addUniform("reflectanceMatrix", 16), ee.addUniform("cameraInfo", 4), ee.addUniform("vTextureRepetitionHexTilingParams", 4), (0, Ze.bb)(ee, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ee, Qe, je) {
          const le = this.yE(),
            Me = je.materialDefines;
          if (!Me) return;
          const ae = je.effect;
          if (!ae) return;
          this._activeEffect = ae, Qe.getMeshUniformBuffer().bindToEffect(ae, "Mesh"), Qe.transferToEffect(ee);
          const Re = le.Dw();
          this._uniformBuffer.bindToEffect(ae, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, le, Qe, ee, this.isFrozen), AQ.b.Bind(Re.currentRenderPassId, this._activeEffect, Qe, ee, this);
          const ne = le.activeCamera;
          ne ? this._uniformBuffer.updateFloat4("cameraInfo", ne.minZ, ne.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const Ye = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Ye[0], Ye[1], Ye[2], Ye[3]), this._eventInfo.subMesh = je, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Me.OBJECTSPACE_NORMALMAP && (ee.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const re = this._mustRebind(le, ae, je, Qe.visibility),
            oe = Re._features.needToAlwaysBindUniformBuffers;
          (0, Ze.d)(Qe, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, KQ.d)(this._activeEffect, this._vertexPullingMetadata);
          let Ke = null;
          const ie = this._uniformBuffer;
          if (re) {
            if (this.bindViewProjection(ae), Ke = this._getReflectionTexture(), !ie.useUbo || !this.isFrozen || !ie.isSync || je._drawWrapper._forceRebindOnNextCall) {
              if (le.texturesEnabled && (this._albedoTexture && Ve.e.DiffuseTextureEnabled && (ie.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, Ze.s)(this._albedoTexture, ie, "albedo")), this._baseWeightTexture && Ve.e.BaseWeightTextureEnabled && (ie.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, Ze.s)(this._baseWeightTexture, ie, "baseWeight")), this._baseDiffuseRoughnessTexture && Ve.e.BaseDiffuseRoughnessTextureEnabled && (ie.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, Ze.s)(this._baseDiffuseRoughnessTexture, ie, "baseDiffuseRoughness")), this._ambientTexture && Ve.e.AmbientTextureEnabled && (ie.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, Ze.s)(this._ambientTexture, ie, "ambient")), this._opacityTexture && Ve.e.OpacityTextureEnabled && (ie.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, Ze.s)(this._opacityTexture, ie, "opacity")), this._emissiveTexture && Ve.e.EmissiveTextureEnabled && (ie.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, Ze.s)(this._emissiveTexture, ie, "emissive")), this._lightmapTexture && Ve.e.LightmapTextureEnabled && (ie.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, Ze.s)(this._lightmapTexture, ie, "lightmap")), Ve.e.SpecularTextureEnabled && (this._metallicTexture ? (ie.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, Ze.s)(this._metallicTexture, ie, "reflectivity")) : this._reflectivityTexture && (ie.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, Ze.s)(this._reflectivityTexture, ie, "reflectivity")), this._metallicReflectanceTexture && (ie.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, Ze.s)(this._metallicReflectanceTexture, ie, "metallicReflectance")), this._reflectanceTexture && Me.REFLECTANCE && (ie.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, Ze.s)(this._reflectanceTexture, ie, "reflectance")), this._microSurfaceTexture && (ie.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, Ze.s)(this._microSurfaceTexture, ie, "microSurfaceSampler"))), this._bumpTexture && Re.getCaps().standardDerivatives && Ve.e.BumpTextureEnabled && !this._disableBumpMap && (ie.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, Ze.s)(this._bumpTexture, ie, "bump"), le._mirroredCameraPosition ? ie.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ie.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Ze.i)(le, Me, ie, this._reflectionColor, Ke, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && ie.updateFloat("pointSize", this.pointSize), Me.METALLICWORKFLOW) {
                Oe.m.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, Oe.m.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ee = this.subSurface?._indexOfRefraction ?? 1.5,
                  Qe = 1;
                Oe.m.Color4[0].b = ee;
                const je = Math.pow((ee - Qe) / (ee + Qe), 2);
                Oe.m.Color4[0].a = je, ie.updateDirectColor4("vReflectivityColor", Oe.m.Color4[0]), ie.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else ie.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              ie.updateColor3("vEmissiveColor", Ve.e.EmissiveTextureEnabled ? this._emissiveColor : Oe.d.BlackReadOnly), !Me.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? ie.updateColor4("vAlbedoColor", this._albedoColor, 1) : ie.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), ie.updateFloat("baseWeight", this._baseWeight), ie.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * le.environmentIntensity, this._lightingInfos.w = this._specularIntensity, ie.updateVector4("vLightingIntensity", this._lightingInfos), le.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), ie.updateColor3("vAmbientColor", this._globalAmbientColor), ie.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            le.texturesEnabled && (this._albedoTexture && Ve.e.DiffuseTextureEnabled && ie.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && Ve.e.BaseWeightTextureEnabled && ie.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && Ve.e.BaseDiffuseRoughnessTextureEnabled && ie.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && Ve.e.AmbientTextureEnabled && ie.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && Ve.e.OpacityTextureEnabled && ie.setTexture("opacitySampler", this._opacityTexture), (0, Ze.j)(le, Me, ie, Ke, this.realTimeFiltering), Me.ENVIRONMENTBRDF && ie.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && Ve.e.EmissiveTextureEnabled && ie.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && Ve.e.LightmapTextureEnabled && ie.setTexture("lightmapSampler", this._lightmapTexture), Ve.e.SpecularTextureEnabled && (this._metallicTexture ? ie.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && ie.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && ie.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && Me.REFLECTANCE && ie.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && ie.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Re.getCaps().standardDerivatives && Ve.e.BumpTextureEnabled && !this._disableBumpMap && ie.setTexture("bumpSampler", this._bumpTexture)), this.yE().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Qe) && this.yE().depthPeelingRenderer.bind(ae), this._eventInfo.subMesh = je, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, oQ.h)(this._activeEffect, this, le), this.bindEyePosition(ae)
          } else oe && (this._needToBindSceneUbo = !0);
          !re && this.isFrozen && !oe || !le.lightsEnabled || this._disableLighting || (0, Ze.l)(le, Qe, this._activeEffect, Me, this._maxSimultaneousLights), !re && this.isFrozen || ((le.fogEnabled && Qe.applyFog && le.fogMode !== Ce.i.FOGMODE_NONE || Ke || this.subSurface.refractionTexture || Qe.receiveShadows || Me.PREPASS || Me.CLUSTLIGHT_BATCH) && this.bindView(ae), (0, Ze.f)(le, Qe, this._activeEffect, !0), Me.NUM_MORPH_INFLUENCERS && (0, Ze.q)(Qe, this._activeEffect), Me.BAKED_VERTEX_ANIMATION_TEXTURE && Qe.bakedVertexAnimationManager?.bind(ae, Me.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Ze.m)(Me, this._activeEffect, le)), this._afterBind(Qe, this._activeEffect, je), ie.update()
        }
        getAnimatables() {
          const ee = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ee.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ee.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ee.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ee.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ee.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ee.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ee.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ee.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ee.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ee.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ee.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ee.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ee.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ee.push(this._microSurfaceTexture), ee
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.yE().environmentTexture
        }
        getActiveTextures() {
          const ee = super.getActiveTextures();
          return this._albedoTexture && ee.push(this._albedoTexture), this._baseWeightTexture && ee.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && ee.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && ee.push(this._ambientTexture), this._opacityTexture && ee.push(this._opacityTexture), this._reflectionTexture && ee.push(this._reflectionTexture), this._emissiveTexture && ee.push(this._emissiveTexture), this._reflectivityTexture && ee.push(this._reflectivityTexture), this._metallicTexture && ee.push(this._metallicTexture), this._metallicReflectanceTexture && ee.push(this._metallicReflectanceTexture), this._reflectanceTexture && ee.push(this._reflectanceTexture), this._microSurfaceTexture && ee.push(this._microSurfaceTexture), this._bumpTexture && ee.push(this._bumpTexture), this._lightmapTexture && ee.push(this._lightmapTexture), ee
        }
        hasTexture(ee) {
          return !!super.hasTexture(ee) || (this._albedoTexture === ee || (this._baseWeightTexture === ee || (this._baseDiffuseRoughnessTexture === ee || (this._ambientTexture === ee || (this._opacityTexture === ee || (this._reflectionTexture === ee || (this._emissiveTexture === ee || (this._reflectivityTexture === ee || (this._metallicTexture === ee || (this._metallicReflectanceTexture === ee || (this._reflectanceTexture === ee || (this._microSurfaceTexture === ee || (this._bumpTexture === ee || this._lightmapTexture === ee)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const ee = this.yE().enableSubSurfaceForPrePass();
          return ee && (ee.enabled = !0), !0
        }
        dispose(ee, Qe) {
          this._breakShaderLoadedCheck = !0, Qe && (this._environmentBRDFTexture && this.yE().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ee, Qe)
        }
      }, Qe = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Me[Symbol.metadata] ?? null) : void 0;
        le = [(0, ge.d)("_markAllSubMeshesAsMiscDirty")], (0, Fe.h)(ee, null, le, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "debugMode" in ee,
            get: ee => ee.debugMode,
            set: (ee, Qe) => {
              ee.debugMode = Qe
            }
          },
          metadata: Qe
        }, Re, ne), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee.PBRMATERIAL_OPAQUE = ae.b.MATERIAL_OPAQUE, ee.PBRMATERIAL_ALPHATEST = ae.b.MATERIAL_ALPHATEST, ee.PBRMATERIAL_ALPHABLEND = ae.b.MATERIAL_ALPHABLEND, ee.PBRMATERIAL_ALPHATESTANDBLEND = ae.b.MATERIAL_ALPHATESTANDBLEND, ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ee.LIGHTFALLOFF_PHYSICAL = 0, ee.LIGHTFALLOFF_GLTF = 1, ee.LIGHTFALLOFF_STANDARD = 2, ee.ForceGLSL = !1, ee._ShaderLoader = new iQ.e((() => [Promise.all([je.e(679), je.e(690)]).then((() => je(68425))), Promise.all([je.e(684), je.e(680), je.e(742), je.e(693), je.e(741)]).then((() => je(68445)))]), (() => [Promise.all([je.e(698), je.e(700), je.e(707)]).then((() => je(68510))), Promise.all([je.e(698), je.e(701), je.e(745), je.e(711), je.e(744)]).then((() => je(68538)))])), ee
    })();
    Object.getOwnPropertyDescriptor(SQ.prototype, "decalMap") || Object.defineProperty(SQ.prototype, "decalMap", (0, PQ.h)("PBRBaseMaterial", "decalMap")), (0, je(57638).b)();
    var hQ = je(44441);
    var GQ = je(44522),
      FQ = je(57627),
      gQ = je(44266),
      tQ = je(44273),
      BQ = je(44369);
    let zQ = !1;
    const LQ = new Oe.h,
      TQ = new Oe.h;
    class UQ extends FQ.b {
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
      set wrapU(ee) {
        if (this._textures)
          for (let Qe = 0; Qe < this._textures.length; Qe++) this._textures[Qe].wrapU = ee
      }
      set wrapV(ee) {
        if (this._textures)
          for (let Qe = 0; Qe < this._textures.length; Qe++) this._textures[Qe].wrapV = ee
      }
      constructor(ee, Qe, je, le, Me, ae) {
        const Re = !(!Me || !Me.generateMipMaps) && Me.generateMipMaps,
          ne = !(!Me || !Me.generateDepthTexture) && Me.generateDepthTexture,
          Ye = Me && Me.depthTextureFormat ? Me.depthTextureFormat : 15,
          re = !Me || void 0 === Me.doNotChangeAspectRatio || Me.doNotChangeAspectRatio,
          oe = !(!Me || !Me.drawOnlyOnFirstAttachmentByDefault) && Me.drawOnlyOnFirstAttachmentByDefault;
        if (super(ee, Qe, le, Re, re, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), zQ || (zQ = !0, tQ.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ee = this._gl;
            this.bindAttachments([ee.BACK])
          }, tQ.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ee = this._gl;
            this.bindAttachments([ee.COLOR_ATTACHMENT0])
          }, tQ.ThinEngine.prototype.buildTextureLayout = function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const je = this._gl,
              le = [];
            if (Qe) le.push(je.BACK);
            else
              for (let Me = 0; Me < ee.length; Me++) ee[Me] ? le.push(je["COLOR_ATTACHMENT" + Me]) : le.push(je.NONE);
            return le
          }, tQ.ThinEngine.prototype.bindAttachments = function(ee) {
            const Qe = this._gl,
              je = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, je)
              for (let le = 0; le < ee.length; le++) ee[le] !== Qe.NONE && je[le] && (0, BQ.g)(je[le].format) && (this._integerMRTAttachmentsMask |= 1 << le);
            Qe.drawBuffers(ee)
          }, tQ.ThinEngine.prototype.clearAttachments = function(ee, Qe, je, le) {
            let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Re = this._currentRenderTarget?.textures;
            let ne = !1;
            if (je && ee && Re)
              for (let Ye = 0; Ye < Qe.length; Ye++) {
                const ee = Re[Ye];
                if (Qe[Ye] !== this._gl.NONE && ee && (0, BQ.g)(ee.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  ne = !0;
                  break
                }
              }
            if (!ne || !ee || !Re) return this.bindAttachments(Qe), void this.clear(ee, je, le, Me, ae);
            this.bindAttachments(Qe), this._applyColorWriteState();
            for (let Ye = 0; Ye < Qe.length; Ye++) {
              const je = Re[Ye];
              if (Qe[Ye] !== this._gl.NONE && je) {
                let Qe = ee;
                if ((0, BQ.g)(je.format)) {
                  const le = (0, BQ.h)(je.type);
                  Qe = le ? LQ : TQ;
                  const Me = le ? 255 : 1;
                  Qe.r = Math.round(ee.r * Me), Qe.g = Math.round(ee.g * Me), Qe.b = Math.round(ee.b * Me), Qe.a = Math.round(ee.a * Me)
                }
                this._clearColorAttachment(Ye, Qe, je.format, je.type)
              }
            }
            if (le || Me) {
              const ee = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, le, Me, ae)
              } finally {
                this._integerMRTAttachmentsMask = ee
              }
            }
          }, tQ.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              je = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ee.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ee), Qe || this.generateMipMapsMultiFramebuffer(ee), je && (ee._MSAAFramebuffer && this._bindUnboundFramebuffer(ee._framebuffer), je()), this._bindUnboundFramebuffer(null)
          }, tQ.ThinEngine.prototype.createMultipleRenderTarget = function(ee, Qe) {
            let je, le = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              Me = !1,
              ae = !0,
              Re = !1,
              ne = !1,
              Ye = 1,
              re = 1,
              oe = [],
              Ke = [],
              ie = [],
              Ae = [],
              we = [],
              fe = [],
              Ne = [],
              Pe = [],
              me = [],
              pe = !1;
            const ce = this._createHardwareRenderTargetWrapper(!0, !1, ee);
            void 0 !== Qe && (Me = void 0 !== Qe.generateMipMaps && Qe.generateMipMaps, ae = void 0 === Qe.generateDepthBuffer || Qe.generateDepthBuffer, Re = void 0 !== Qe.generateStencilBuffer && Qe.generateStencilBuffer, ne = void 0 !== Qe.generateDepthTexture && Qe.generateDepthTexture, Ye = Qe.Loe ?? 1, re = Qe.samples ?? re, oe = Qe.types || oe, Ke = Qe.samplingModes || Ke, ie = Qe.useSRGBBuffers || ie, Ae = Qe.formats || Ae, we = Qe.targetTypes || we, fe = Qe.faceIndex || fe, Ne = Qe.layerIndex || Ne, Pe = Qe.layerCounts || Pe, me = Qe.labels || me, pe = Qe.dontCreateTextures ?? !1, this.Lf > 1 && (13 === Qe.depthTextureFormat || 17 === Qe.depthTextureFormat || 16 === Qe.depthTextureFormat || 14 === Qe.depthTextureFormat || 18 === Qe.depthTextureFormat) && (je = Qe.depthTextureFormat)), void 0 === je && (je = Re ? 13 : 14);
            const ve = this._gl,
              Se = this._currentFramebuffer,
              he = ve.createFramebuffer();
            this._bindUnboundFramebuffer(he);
            const Ge = ee.width ?? ee,
              Fe = ee.height ?? ee,
              ge = [],
              Be = [],
              ze = this.Lf > 1 && (13 === je || 17 === je || 18 === je);
            ce.label = Qe?.label ?? "MultiRenderTargetWrapper", ce._framebuffer = he, ce._generateDepthBuffer = ne || ae, ce._generateStencilBuffer = ne ? ze : Re, ce._depthStencilBuffer = this._setupFramebufferDepthAttachments(ce._generateStencilBuffer, ce._generateDepthBuffer, Ge, Fe, 1, je), ce._attachments = Be;
            for (let Le = 0; Le < Ye; Le++) {
              let ee = Ke[Le] || 3,
                Qe = oe[Le] || 0,
                je = ie[Le] || !1;
              const le = Ae[Le] || 5,
                ae = we[Le] || 3553,
                Re = Pe[Le] ?? 1;
              (1 !== Qe || this._caps.textureFloatLinearFiltering) && (2 !== Qe || this._caps.textureHalfFloatLinearFiltering) || (ee = 1);
              const ne = this._getSamplingParameters(ee, Me);
              1 !== Qe || this._caps.textureFloat || (Qe = 0, te.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), je = je && this._caps.supportSRGBBuffers && (this.Lf > 1 || this.isWebGPU);
              const Ye = this.Lf > 1,
                re = ve[Ye ? "COLOR_ATTACHMENT" + Le : "COLOR_ATTACHMENT" + Le + "_WEBGL"];
              if (Be.push(re), -1 === ae || pe) continue;
              const fe = new gQ.c(this, 6);
              ge[Le] = fe, ve.activeTexture(ve["TEXTURE" + Le]), ve.bindTexture(ae, fe._hardwareTexture.underlyingResource), ve.texParameteri(ae, ve.TEXTURE_MAG_FILTER, ne.mag), ve.texParameteri(ae, ve.TEXTURE_MIN_FILTER, ne.min), ve.texParameteri(ae, ve.TEXTURE_WRAP_S, ve.CLAMP_TO_EDGE), ve.texParameteri(ae, ve.TEXTURE_WRAP_T, ve.CLAMP_TO_EDGE);
              const Ne = this._getRGBABufferInternalSizedFormat(Qe, le, je),
                Se = this._getInternalFormat(le),
                he = this._getWebGLTextureType(Qe);
              if (!Ye || 35866 !== ae && 32879 !== ae)
                if (34067 === ae) {
                  for (let ee = 0; ee < 6; ee++) ve.texImage2D(ve.TEXTURE_CUBE_MAP_POSITIVE_X + ee, 0, Ne, Ge, Fe, 0, Se, he, null);
                  fe.isCube = !0
                } else ve.texImage2D(ve.TEXTURE_2D, 0, Ne, Ge, Fe, 0, Se, he, null);
              else 35866 === ae ? fe.is2DArray = !0 : fe.is3D = !0, fe.baseDepth = fe.depth = Re, ve.texImage3D(ae, 0, Ne, Ge, Fe, Re, 0, Se, he, null);
              Me && ve.generateMipmap(ae), this._bindTextureDirectly(ae, null), fe.baseWidth = Ge, fe.baseHeight = Fe, fe.width = Ge, fe.height = Fe, fe.isReady = !0, fe.samples = 1, fe.generateMipMaps = Me, fe.samplingMode = ee, fe.type = Qe, fe._useSRGBBuffer = je, fe.format = le, fe.label = me[Le] ?? ce.label + "-Texture" + Le, this._internalTexturesCache.push(fe)
            }
            if (ne && this._caps.depthTextureExtension && !pe) {
              const ee = new gQ.c(this, 14);
              let Qe = 5,
                le = ve.DEPTH_COMPONENT16,
                ae = ve.DEPTH_COMPONENT,
                Re = ve.UNSIGNED_SHORT,
                ne = ve.DEPTH_ATTACHMENT;
              this.Lf < 2 ? le = ve.DEPTH_COMPONENT : 14 === je ? (Qe = 1, Re = ve.FLOAT, le = ve.DEPTH_COMPONENT32F) : 18 === je ? (Qe = 0, Re = ve.FLOAT_32_UNSIGNED_INT_24_8_REV, le = ve.DEPTH32F_STENCIL8, ae = ve.DEPTH_STENCIL, ne = ve.DEPTH_STENCIL_ATTACHMENT) : 16 === je ? (Qe = 0, Re = ve.UNSIGNED_INT, le = ve.DEPTH_COMPONENT24, ne = ve.DEPTH_ATTACHMENT) : 13 !== je && 17 !== je || (Qe = 12, Re = ve.UNSIGNED_INT_24_8, le = ve.DEPTH24_STENCIL8, ae = ve.DEPTH_STENCIL, ne = ve.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(ve.TEXTURE_2D, ee, !0), ve.texParameteri(ve.TEXTURE_2D, ve.TEXTURE_MAG_FILTER, ve.NEAREST), ve.texParameteri(ve.TEXTURE_2D, ve.TEXTURE_MIN_FILTER, ve.NEAREST), ve.texParameteri(ve.TEXTURE_2D, ve.TEXTURE_WRAP_S, ve.CLAMP_TO_EDGE), ve.texParameteri(ve.TEXTURE_2D, ve.TEXTURE_WRAP_T, ve.CLAMP_TO_EDGE), ve.texImage2D(ve.TEXTURE_2D, 0, le, Ge, Fe, 0, ae, Re, null), ve.framebufferTexture2D(ve.FRAMEBUFFER, ne, ve.TEXTURE_2D, ee._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(ve.TEXTURE_2D, null), ce._depthStencilTexture = ee, ce._depthStencilTextureWithStencil = ze, ee.baseWidth = Ge, ee.baseHeight = Fe, ee.width = Ge, ee.height = Fe, ee.isReady = !0, ee.samples = 1, ee.generateMipMaps = Me, ee.samplingMode = 1, ee.format = je, ee.type = Qe, ee.label = ce.label + "-DepthStencil", ge[Ye] = ee, this._internalTexturesCache.push(ee)
            }
            if (ce.setTextures(ge), le && ve.drawBuffers(Be), this._bindUnboundFramebuffer(Se), ce.setLayerAndFaceIndices(Ne, fe), this.resetTextureCache(), pe) {
              if (re > 1) {
                const ee = ve.createFramebuffer();
                if (!ee) throw new Error("Unable to create multi sampled framebuffer");
                ce._samples = re, ce._MSAAFramebuffer = ee, Ye > 0 && le && (this._bindUnboundFramebuffer(ee), ve.drawBuffers(Be), this._bindUnboundFramebuffer(Se))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(ce, re, le);
            return ce
          }, tQ.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ee, Qe) {
            let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Lf < 2 || !ee) return 1;
            if (ee.samples === Qe) return Qe;
            const le = this._gl;
            Qe = Math.min(Qe, this.getCaps().maxMSAASamples), ee._depthStencilBuffer && (le.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = null), ee._MSAAFramebuffer && (le.deleteFramebuffer(ee._MSAAFramebuffer), ee._MSAAFramebuffer = null);
            const Me = ee._attachments.length;
            for (let Re = 0; Re < Me; Re++) {
              const Qe = ee.textures[Re]._hardwareTexture;
              Qe?.releaseMSAARenderBuffers()
            }
            if (Qe > 1 && "function" === typeof le.renderbufferStorageMultisample) {
              const ae = le.createFramebuffer();
              if (!ae) throw new Error("Unable to create multi sampled framebuffer");
              ee._MSAAFramebuffer = ae, this._bindUnboundFramebuffer(ae);
              const Re = [];
              for (let je = 0; je < Me; je++) {
                const Me = ee.textures[je],
                  ae = Me._hardwareTexture,
                  ne = le[this.Lf > 1 ? "COLOR_ATTACHMENT" + je : "COLOR_ATTACHMENT" + je + "_WEBGL"],
                  Ye = this._createRenderBuffer(Me.width, Me.height, Qe, -1, this._getRGBABufferInternalSizedFormat(Me.type, Me.format, Me._useSRGBBuffer), ne);
                if (!Ye) throw new Error("Unable to create multi sampled framebuffer");
                ae.addMSAARenderBuffer(Ye), Me.samples = Qe, Re.push(ne)
              }
              je && le.drawBuffers(Re)
            } else this._bindUnboundFramebuffer(ee._framebuffer);
            const ae = ee._depthStencilTexture ? ee._depthStencilTexture.format : void 0;
            return ee._depthStencilBuffer = this._setupFramebufferDepthAttachments(ee._generateStencilBuffer, ee._generateDepthBuffer, ee.width, ee.height, Qe, ae), this._bindUnboundFramebuffer(null), ee._samples = Qe, Qe
          }, tQ.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ee) {
            const Qe = ee,
              je = this._gl;
            if (Qe.isMulti)
              for (let le = 0; le < Qe._attachments.length; le++) {
                const ee = Qe.textures[le];
                !ee?.generateMipMaps || ee?.isCube || ee?.is3D || (this._bindTextureDirectly(je.TEXTURE_2D, ee, !0), je.generateMipmap(je.TEXTURE_2D), this._bindTextureDirectly(je.TEXTURE_2D, null))
              }
          }, tQ.ThinEngine.prototype.resolveMultiFramebuffer = function(ee) {
            const Qe = ee,
              je = this._gl;
            if (!Qe._MSAAFramebuffer || !Qe.isMulti) return;
            let le = Qe.resolveMSAAColors ? je.COLOR_BUFFER_BIT : 0;
            le |= Qe._generateDepthBuffer && Qe.resolveMSAADepth ? je.DEPTH_BUFFER_BIT : 0, le |= Qe._generateStencilBuffer && Qe.resolveMSAAStencil ? je.STENCIL_BUFFER_BIT : 0;
            const Me = Qe._attachments,
              ae = Me.length;
            je.bindFramebuffer(je.READ_FRAMEBUFFER, Qe._MSAAFramebuffer), je.bindFramebuffer(je.DRAW_FRAMEBUFFER, Qe._framebuffer);
            for (let Re = 0; Re < ae; Re++) {
              const ee = Qe.textures[Re];
              for (let Qe = 0; Qe < ae; Qe++) Me[Qe] = je.NONE;
              Me[Re] = je[this.Lf > 1 ? "COLOR_ATTACHMENT" + Re : "COLOR_ATTACHMENT" + Re + "_WEBGL"], je.readBuffer(Me[Re]), je.drawBuffers(Me), je.blitFramebuffer(0, 0, ee.width, ee.height, 0, 0, ee.width, ee.height, le, je.NEAREST)
            }
            for (let Re = 0; Re < ae; Re++) Me[Re] = je[this.Lf > 1 ? "COLOR_ATTACHMENT" + Re : "COLOR_ATTACHMENT" + Re + "_WEBGL"];
            je.drawBuffers(Me), je.bindFramebuffer(this._gl.FRAMEBUFFER, Qe._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = ae;
        const Ke = [],
          ie = [],
          Ae = [],
          we = [],
          fe = [],
          Ne = [],
          Pe = [],
          me = [];
        this._initTypes(je, Ke, ie, Ae, we, fe, Ne, Pe, me, Me);
        const pe = !Me || void 0 === Me.generateDepthBuffer || Me.generateDepthBuffer,
          ce = !(!Me || void 0 === Me.generateStencilBuffer) && Me.generateStencilBuffer,
          ve = Me && Me.samples ? Me.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: ie,
          generateMipMaps: Re,
          generateDepthBuffer: pe,
          generateStencilBuffer: ce,
          generateDepthTexture: ne,
          depthTextureFormat: Ye,
          types: Ke,
          Loe: je,
          useSRGBBuffers: Ae,
          samples: ve,
          formats: we,
          targetTypes: fe,
          faceIndex: Ne,
          layerIndex: Pe,
          layerCounts: me,
          labels: ae,
          label: ee
        }, this._count = je, this._drawOnlyOnFirstAttachmentByDefault = oe, je > 0 && (this._createInternalTextures(), this._createTextures(ae))
      }
      _initTypes(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        for (let oe = 0; oe < ee; oe++) re && re.types && void 0 !== re.types[oe] ? Qe.push(re.types[oe]) : Qe.push(re && re.defaultType ? re.defaultType : 0), re && re.samplingModes && void 0 !== re.samplingModes[oe] ? je.push(re.samplingModes[oe]) : je.push(ze.d.BILINEAR_SAMPLINGMODE), re && re.useSRGBBuffers && void 0 !== re.useSRGBBuffers[oe] ? le.push(re.useSRGBBuffers[oe]) : le.push(!1), re && re.formats && void 0 !== re.formats[oe] ? Me.push(re.formats[oe]) : Me.push(5), re && re.targetTypes && void 0 !== re.targetTypes[oe] ? ae.push(re.targetTypes[oe]) : ae.push(3553), re && re.faceIndex && void 0 !== re.faceIndex[oe] ? Re.push(re.faceIndex[oe]) : Re.push(0), re && re.layerIndex && void 0 !== re.layerIndex[oe] ? ne.push(re.layerIndex[oe]) : ne.push(0), re && re.layerCounts && void 0 !== re.layerCounts[oe] ? Ye.push(re.layerCounts[oe]) : Ye.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ee = {},
          Qe = [];
        if (!this._renderTarget) return Qe;
        const je = this._renderTarget.textures;
        for (let le = 0; le < je.length; le++) {
          const Me = je[le];
          if (!Me) continue;
          const ae = ee[Me.uniqueId];
          void 0 !== ae ? Qe[le] = ae : ee[Me.uniqueId] = le
        }
        return Qe
      }
      _rebuild() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ee) return;
        const le = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Qe && (this._releaseTextures(), this._createTextures(je));
        const Me = this._renderTarget.textures;
        for (let ae = 0; ae < Me.length; ae++) {
          const ee = this._textures[ae];
          void 0 !== le[ae] && this._renderTarget.setTexture(Me[le[ae]], ae), ee._texture = Me[ae], ee._texture && (ee._noMipmap = !ee._texture.useMipMaps, ee._useSRGBBuffer = ee._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let ee = 0; ee < this._textures.length; ee++) this._textures[ee]._texture = null, this._textures[ee].dispose()
      }
      _createTextures(ee) {
        const Qe = this._renderTarget.textures;
        this._textures = [];
        for (let je = 0; je < Qe.length; je++) {
          const le = new ze.d(null, this.yE());
          ee?.[je] && (le.name = ee[je]), le._texture = Qe[je], le._texture && (le._noMipmap = !le._texture.useMipMaps, le._useSRGBBuffer = le._texture._useSRGBBuffer), this._textures.push(le)
        }
      }
      setInternalTexture(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Qe && (this._texture = ee), this.renderTarget.setTexture(ee, Qe, je), this.textures[Qe] || (this.textures[Qe] = new ze.d(null, this.yE()), this.textures[Qe].name = this._textureNames?.[Qe] ?? this.textures[Qe].name), this.textures[Qe]._texture = ee, this.textures[Qe]._noMipmap = !ee.useMipMaps, this.textures[Qe]._useSRGBBuffer = ee._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Qe] = ee.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Qe] = ee.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Qe] = ee._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Qe])) {
          let je;
          je = ee.is2DArray ? 35866 : ee.isCube ? 34067 : ee.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Qe] = je
        }
      }
      setLayerAndFaceIndex(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ee] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ee] = Qe), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ee] = je), this.renderTarget.setLayerAndFaceIndex(ee, Qe, je))
      }
      setLayerAndFaceIndices(ee, Qe) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ee, this._multiRenderTargetOptions.faceIndex = Qe, this.renderTarget.setLayerAndFaceIndices(ee, Qe))
      }
      get samples() {
        return this._samples
      }
      set samples(ee) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(ee) : this._samples = ee
      }
      resize(ee) {
        this._processSizeParameter(ee), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(ee, Qe, je) {
        this._multiRenderTargetOptions.Loe = ee, this._count = ee;
        const le = [],
          Me = [],
          ae = [],
          Re = [],
          ne = [],
          Ye = [],
          re = [],
          oe = [];
        this._textureNames = je, this._initTypes(ee, le, Me, ae, Re, ne, Ye, re, oe, Qe), this._multiRenderTargetOptions.types = le, this._multiRenderTargetOptions.samplingModes = Me, this._multiRenderTargetOptions.useSRGBBuffers = ae, this._multiRenderTargetOptions.formats = Re, this._multiRenderTargetOptions.targetTypes = ne, this._multiRenderTargetOptions.faceIndex = Ye, this._multiRenderTargetOptions.layerIndex = re, this._multiRenderTargetOptions.layerCounts = oe, this._multiRenderTargetOptions.labels = je, this._rebuild(!1, !0, je)
      }
      _unbindFrameBuffer(ee, Qe) {
        this._renderTarget && ee.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Qe)
        }))
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ee ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ee = this._renderTarget?.textures;
        if (ee) {
          for (let Qe = ee.length - 1; Qe >= 0; Qe--) this._textures[Qe]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var qQ = je(44587);
    class JQ {
      constructor(ee) {
        this.name = qQ.b.NAME_GEOMETRYBUFFERRENDERER, this.KN = ee
      }
      register() {
        this.KN._gatherRenderTargetsStage.registerStep(qQ.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ee) {
        this.KN._geometryBufferRenderer && ee.push(this.KN._geometryBufferRenderer.getGBuffer())
      }
    }
    let WQ = !1;
    var CQ;
    ! function(ee) {
      ee[ee.Small = 0] = "Small", ee[ee.Medium = 1] = "Medium", ee[ee.Large = 2] = "Large", ee[ee.ExtraLarge = 3] = "ExtraLarge"
    }(CQ || (CQ = {}));
    const yQ = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      IQ = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class HQ {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ee) {
        if (ee && this._enableMeshBlendTag && !this._scene.Dw().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = ee
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(ee) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = ee, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(ee, Qe) {
        ee === HQ.POSITION_TEXTURE_TYPE ? (this._positionIndex = Qe, this._enablePosition = !0) : ee === HQ.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Qe, this._enableVelocity = !0) : ee === HQ.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Qe, this._enableVelocityLinear = !0) : ee === HQ.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Qe, this._enableReflectivity = !0) : ee === HQ.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Qe, this._enableDepth = !0) : ee === HQ.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Qe, this._enableNormal = !0) : ee === HQ.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Qe, this._enableScreenspaceDepth = !0) : ee === HQ.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Qe, this._enableIrradiance = !0) : ee === HQ.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Qe, this._enableObjectId = !0) : ee === HQ.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Qe, this._enableMeshBlendTag = !0)
      }
      _setAttachments(ee) {
        this._attachmentsFromPrePass = ee
      }
      _linkInternalTexture(ee) {
        this._multiRenderTarget.setInternalTexture(ee, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(ee) {
        this._multiRenderTarget.renderList = ee
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(ee) {
        switch (ee) {
          case HQ.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case HQ.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case HQ.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case HQ.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case HQ.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case HQ.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case HQ.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case HQ.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case HQ.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case HQ.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(ee) {
        this._enableDepth = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(ee) {
        this._enableNormal = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(ee) {
        this._enablePosition = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(ee) {
        this._enableVelocity = ee, ee || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = ee
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(ee) {
        this._enableVelocityLinear = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(ee) {
        this._enableReflectivity = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(ee) {
        this._enableScreenspaceDepth = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(ee) {
        this._enableIrradiance = ee, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(ee) {
        if (ee && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (ee && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (ee && !this._enableObjectId && !this._linkedWithPrePass) {
          const ee = this._scene.Dw(),
            Qe = Math.min(ee.getCaps().maxDrawBuffers ?? 1, 8),
            je = this._assignRenderTargetIndices()[0] + 1;
          if (ee.getCaps().drawBuffersExtension && je > Qe) throw new Error(`GeometryBufferRenderer: ${je} color attachments were requested, but this engine supports at most ${Qe}`)
        }
        this._enableObjectId = ee, ee || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ee) {
        if (this._enableMeshBlendTag !== ee) {
          if (ee) {
            const ee = this._scene.Dw();
            if (! function(ee) {
                return "NATIVE" !== ee.shaderPlatformName && (ee.isWebGPU || 2 === ee.Lf)
              }(ee)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ee.isWebGPU && !ee.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Qe = Math.min(ee.getCaps().maxDrawBuffers ?? 1, 8),
                je = this._assignRenderTargetIndices()[0] + 1;
              if (ee.getCaps().drawBuffersExtension && je > Qe) throw new Error(`GeometryBufferRenderer: ${je} color attachments were requested, but this engine supports at most ${Qe}`)
            }
          }
          this._enableMeshBlendTag = ee, ee || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get KN() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          le = arguments.length > 3 ? arguments[3] : void 0;
        var Me;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new Oe.h(0, 0, 0, 0), this._clearDepthColor = new Oe.h(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ee, this._ratioOrDimensions = Qe, this._useUbo = ee.Dw().supportsUniformBuffers, this._depthFormat = je, this._textureTypesAndFormats = le || {}, this._initShaderSourceAsync(), Me = HQ, WQ || (WQ = !0, Object.defineProperty(Ce.i.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ee) {
            ee && ee.isSupported && (this._geometryBufferRenderer = ee)
          },
          enumerable: !0,
          configurable: !0
        }), Ce.i.prototype.enableGeometryBufferRenderer = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            je = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new Me(this, ee, Qe, je), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, Ce.i.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, Me._SceneComponentInitialization = ee => {
          let Qe = ee._getComponent(qQ.b.NAME_GEOMETRYBUFFERRENDERER);
          Qe || (Qe = new JQ(ee), ee.pRe(Qe))
        }), HQ._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.Dw().isWebGPU && !HQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([je.e(699).then((() => je(68718))), Promise.all([je.e(698), je.e(710)]).then((() => je(68724)))])) : await Promise.all([je.e(682).then((() => je(68731))), je.e(681).then((() => je(68740)))]), this._shadersLoaded = !0
      }
      isReady(ee, Qe) {
        if (!this._shadersLoaded) return !1;
        const je = ee.Mf();
        if (je && je.disableDepthWrite) return !1;
        if (function(ee) {
            return ee._isGaussianSplatting || "GaussianSplattingMesh" === (Qe = ee.getClassName()) || "GaussianSplattingStream" === Qe;
            var Qe
          }(ee.getMesh())) return !1;
        const le = [],
          Me = [Ie.m.PositionKind],
          ae = ee.getMesh();
        ae.isVerticesDataPresent(Ie.m.NormalKind) && (le.push("#define HAS_NORMAL_ATTRIBUTE"), Me.push(Ie.m.NormalKind));
        let Re = !1,
          ne = !1;
        if (je) {
          let ee = !1;
          if (je.needAlphaTestingForMesh(ae) && je.getAlphaTestTexture() && (le.push("#define ALPHATEST"), le.push(`#define ALPHATEST_UV${je.getAlphaTestTexture().coordinatesIndex+1}`), ee = !0), (je.bumpTexture || je.normalTexture || je.geometryNormalTexture) && Ve.e.BumpTextureEnabled) {
            const Qe = je.bumpTexture || je.normalTexture || je.geometryNormalTexture;
            le.push("#define BUMP"), le.push(`#define BUMP_UV${Qe.coordinatesIndex+1}`), ee = !0
          }
          if (this._enableReflectivity) {
            let Qe = !1;
            if ("PBRMetallicRoughnessMaterial" === je.getClassName()) je.metallicRoughnessTexture && (le.push("#define ORMTEXTURE"), le.push(`#define REFLECTIVITY_UV${je.metallicRoughnessTexture.coordinatesIndex+1}`), le.push("#define METALLICWORKFLOW"), ee = !0, Qe = !0), null != je.metallic && (le.push("#define METALLIC"), le.push("#define METALLICWORKFLOW"), Qe = !0), null != je.roughness && (le.push("#define ROUGHNESS"), le.push("#define METALLICWORKFLOW"), Qe = !0), Qe && (je.baseTexture && (le.push("#define ALBEDOTEXTURE"), le.push(`#define ALBEDO_UV${je.baseTexture.coordinatesIndex+1}`), je.baseTexture.gammaSpace && le.push("#define GAMMAALBEDO"), ee = !0), je.baseColor && le.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === je.getClassName()) je.specularGlossinessTexture ? (le.push("#define SPECULARGLOSSINESSTEXTURE"), le.push(`#define REFLECTIVITY_UV${je.specularGlossinessTexture.coordinatesIndex+1}`), ee = !0, je.specularGlossinessTexture.gammaSpace && le.push("#define GAMMAREFLECTIVITYTEXTURE")) : je.specularColor && le.push("#define REFLECTIVITYCOLOR"), null != je.glossiness && le.push("#define GLOSSINESS");
            else if ("PBRMaterial" === je.getClassName()) je.metallicTexture && (le.push("#define ORMTEXTURE"), le.push(`#define REFLECTIVITY_UV${je.metallicTexture.coordinatesIndex+1}`), le.push("#define METALLICWORKFLOW"), ee = !0, Qe = !0), null != je.metallic && (le.push("#define METALLIC"), le.push("#define METALLICWORKFLOW"), Qe = !0), null != je.roughness && (le.push("#define ROUGHNESS"), le.push("#define METALLICWORKFLOW"), Qe = !0), Qe ? (je.albedoTexture && (le.push("#define ALBEDOTEXTURE"), le.push(`#define ALBEDO_UV${je.albedoTexture.coordinatesIndex+1}`), je.albedoTexture.gammaSpace && le.push("#define GAMMAALBEDO"), ee = !0), je.albedoColor && le.push("#define ALBEDOCOLOR")) : (je.reflectivityTexture ? (le.push("#define SPECULARGLOSSINESSTEXTURE"), le.push(`#define REFLECTIVITY_UV${je.reflectivityTexture.coordinatesIndex+1}`), je.reflectivityTexture.gammaSpace && le.push("#define GAMMAREFLECTIVITYTEXTURE"), ee = !0) : je.reflectivityColor && le.push("#define REFLECTIVITYCOLOR"), null != je.microSurface && le.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === je.getClassName()) je.specularTexture && (le.push("#define REFLECTIVITYTEXTURE"), le.push(`#define REFLECTIVITY_UV${je.specularTexture.coordinatesIndex+1}`), je.specularTexture.gammaSpace && le.push("#define GAMMAREFLECTIVITYTEXTURE"), ee = !0), je.specularColor && le.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === je.getClassName()) {
              const Qe = je;
              le.push("#define METALLIC"), le.push("#define ROUGHNESS"), Qe._useRoughnessFromMetallicTextureGreen && Qe.baseMetalnessTexture ? (le.push("#define ORMTEXTURE"), le.push(`#define REFLECTIVITY_UV${Qe.baseMetalnessTexture.coordinatesIndex+1}`), ee = !0) : Qe.baseMetalnessTexture ? (le.push("#define METALLIC_TEXTURE"), le.push(`#define METALLIC_UV${Qe.baseMetalnessTexture.coordinatesIndex+1}`), ee = !0) : Qe.specularRoughnessTexture && (le.push("#define ROUGHNESS_TEXTURE"), le.push(`#define ROUGHNESS_UV${Qe.specularRoughnessTexture.coordinatesIndex+1}`), ee = !0), Qe.baseColorTexture && (le.push("#define ALBEDOTEXTURE"), le.push(`#define ALBEDO_UV${Qe.baseColorTexture.coordinatesIndex+1}`), Qe.baseColorTexture.gammaSpace && le.push("#define GAMMAALBEDO"), ee = !0), Qe.baseColor && le.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (le.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === je.getClassName())) {
            const Qe = je;
            Qe.subsurfaceWeight > 0 && Qe.subsurfaceWeightTexture && (le.push("#define SUBSURFACE_WEIGHT"), le.push(`#define SUBSURFACEWEIGHT_UV${Qe.subsurfaceWeightTexture.coordinatesIndex+1}`), ee = !0), Qe.transmissionWeight > 0 && Qe.transmissionWeightTexture && (le.push("#define TRANSMISSION_WEIGHT"), le.push(`#define TRANSMISSIONWEIGHT_UV${Qe.transmissionWeightTexture.coordinatesIndex+1}`), ee = !0)
          }
          ee && (le.push("#define NEED_UV"), ae.isVerticesDataPresent(Ie.m.UVKind) && (Me.push(Ie.m.UVKind), le.push("#define UV1"), Re = !0), ae.isVerticesDataPresent(Ie.m.UV2Kind) && (Me.push(Ie.m.UV2Kind), le.push("#define UV2"), ne = !0))
        }
        if (this._enableDepth && (le.push("#define DEPTH"), le.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (le.push("#define NORMAL"), le.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (le.push("#define POSITION"), le.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (le.push("#define VELOCITY"), le.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(ae) && le.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (le.push("#define VELOCITY_LINEAR"), le.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(ae) && le.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (le.push("#define REFLECTIVITY"), le.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (le.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), le.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          le.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), le.push("#define IRRADIANCE");
          const ee = this._scene;
          if (ee.environmentTexture) {
            const Qe = {};
            let Me = !1,
              ae = 0;
            "OpenPBRMaterial" !== je.getClassName() && "StandardMaterial" !== je.getClassName() && "PBRMetallicRoughnessMaterial" !== je.getClassName() && "PBRSpecularGlossinessMaterial" !== je.getClassName() && "PBRMaterial" !== je.getClassName() || (Me = !!je.realtimeFiltering, ae = je.realtimeFilteringQuality || 0), (0, Ze.O)(ee, ee.environmentTexture, Qe, Me, ae, !0);
            for (const ee in Qe) Qe[ee] && le.push("#define " + ee);
            Qe.USEIRRADIANCEMAP || le.push("#define SPHERICAL_HARMONICS");
            const Re = ee.postProcessRenderPipelineManager.supportedPipelines.find((ee => "IBLShadowsRenderPipeline" === ee.getClassName()));
            if (Re) {
              const ee = Re;
              ee._getAccumulatedTexture() && (le.push("#define IBL_SHADOW_TEXTURE"), ee.coloredShadows && le.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (le.push("#define OBJECT_ID"), le.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (le.push("#define MESH_BLEND_TAG"), le.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && le.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && le.push("#define ENCODE_NORMAL"), ae.useBones && ae.computeBonesUsingShaders && ae.skeleton ? (Me.push(Ie.m.MatricesIndicesKind), Me.push(Ie.m.MatricesWeightsKind), ae.numBoneInfluencers > 4 && (Me.push(Ie.m.MatricesIndicesExtraKind), Me.push(Ie.m.MatricesWeightsExtraKind)), le.push("#define NUM_BONE_INFLUENCERS " + ae.numBoneInfluencers), le.push("#define BONETEXTURE " + ae.skeleton.isUsingTextureForMatrices), le.push("#define BonesPerMesh " + (ae.skeleton.bones.length + 1))) : (le.push("#define NUM_BONE_INFLUENCERS 0"), le.push("#define BONETEXTURE false"), le.push("#define BonesPerMesh 0"));
        const Ye = ae.morphTargetManager ? (0, Ze.H)(ae.morphTargetManager, le, Me, ae, !0, !0, !1, Re, ne, !1) : 0;
        Qe && (le.push("#define INSTANCES"), (0, Ze.mb)(Me, this._enableVelocity || this._enableVelocityLinear), ee.getRenderingMesh().hasThinInstances && le.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? le.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : le.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, oQ.j)(je, this._scene, le);
        const re = this._scene.Dw(),
          oe = ee._getDrawWrapper(void 0, !0),
          Ke = oe.defines,
          ie = le.join("\n");
        return Ke !== ie && oe.setEffect(re.createEffect("geometry", {
          attributes: Me,
          uniformsNames: IQ,
          samplers: yQ,
          defines: ie,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: Ye
          },
          shaderLanguage: this.shaderLanguage
        }, re), ie), oe.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(ee) {
        if (this._enableObjectId && 1 !== ee) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== ee) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = ee
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.Dw().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.KN.Dw()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.KN.Dw().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ee = [],
          Qe = [];
        let je = 0;
        return this._enableDepth && (this._depthIndex = je, je++, ee.push("gBuffer_Depth"), Qe.push(this._textureTypesAndFormats[HQ.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = je, je++, ee.push("gBuffer_Normal"), Qe.push(this._textureTypesAndFormats[HQ.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = je, je++, ee.push("gBuffer_Position"), Qe.push(this._textureTypesAndFormats[HQ.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = je, je++, ee.push("gBuffer_Velocity"), Qe.push(this._textureTypesAndFormats[HQ.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = je, je++, ee.push("gBuffer_VelocityLinear"), Qe.push(this._textureTypesAndFormats[HQ.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = je, je++, ee.push("gBuffer_Reflectivity"), Qe.push(this._textureTypesAndFormats[HQ.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = je, je++, ee.push("gBuffer_ScreenspaceDepth"), Qe.push(this._textureTypesAndFormats[HQ.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = je, je++, ee.push("gBuffer_Irradiance"), Qe.push(this._textureTypesAndFormats[HQ.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = je, je++, ee.push("gBuffer_ObjectId"), Qe.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = je, je++, ee.push("gBuffer_MeshBlendTag"), Qe.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [je, ee, Qe]
      }
      _createRenderTargets() {
        const ee = this._scene.Dw(),
          [Qe, je, le] = this._assignRenderTargetIndices(),
          Me = Math.min(ee.getCaps().maxDrawBuffers ?? 1, 8);
        if (ee.getCaps().drawBuffersExtension && Qe > Me) throw new Error(`GeometryBufferRenderer: ${Qe} color attachments were requested, but this engine supports at most ${Me}`);
        let Re = 0;
        ee._caps.textureFloat && ee._caps.textureFloatLinearFiltering ? Re = 1 : ee._caps.textureHalfFloat && ee._caps.textureHalfFloatLinearFiltering && (Re = 2);
        const ne = this._getRenderTargetDimensions(),
          Ye = [],
          re = [],
          oe = [];
        for (const ae of le) ae ? (Ye.push(ae.textureType), re.push(ae.textureFormat), oe.push(ae.samplingMode ?? 2)) : (Ye.push(Re), re.push(5), oe.push(2));
        if (this._normalsAreUnsigned = 11 === Ye[HQ.NORMAL_TEXTURE_TYPE] || 13 === Ye[HQ.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new UQ("gBuffer", ne, Qe, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: Ye,
            formats: re,
            samplingModes: oe,
            depthTextureFormat: this._depthFormat
          }, je.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = ze.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = ze.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Ke = [!0],
          ie = [!1],
          Ae = [!0];
        for (let ae = 1; ae < Qe; ++ae) Ke.push(!0), Ae.push(!1), ie.push(!0);
        const we = ee.buildTextureLayout(Ke),
          fe = ee.buildTextureLayout(ie),
          Ne = ee.buildTextureLayout(Ae);
        this._multiRenderTarget.onClearObservable.add((ee => {
          const Qe = this.useSpecificClearForDepthTexture ? fe : we;
          ee.clearAttachments(this._clearColor, Qe, !0, !0, !0), this.useSpecificClearForDepthTexture && ee.clearAttachments(this._clearDepthColor, Ne, !0, !1, !1), ee.bindAttachments(we)
        })), this._resizeObserver = ee.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Pe = ee => {
          const Qe = ee.getRenderingMesh(),
            je = ee.getEffectiveMesh(),
            le = this._scene,
            Me = le.Dw(),
            Re = ee.Mf();
          if (!Re) return;
          if (je._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[je.uniqueId] && (this._previousTransformationMatrices[je.uniqueId] = {
              dK: ye.b.Identity(),
              viewProjection: le.getTransformMatrix()
            }, Qe.skeleton)) {
            const ee = Qe.skeleton.getTransformMatrices(Qe);
            this._previousBonesTransformationMatrices[Qe.uniqueId] = this._copyBonesTransformationMatrices(ee, new Float32Array(ee.length))
          }
          const ne = Qe._getInstancesRenderList(ee._id, !!ee.getReplacementMesh());
          if (ne.mustReturn) return;
          const Ye = Me.getCaps().instancedArrays && (null !== ne.visibleInstances[ee._id] || Qe.hasThinInstances),
            re = je.getWorldMatrix();
          if (this.isReady(ee, Ye)) {
            const oe = ee._getDrawWrapper();
            if (!oe) return;
            const Ke = oe.effect;
            let ie;
            Me.enableEffect(oe), Ye || Qe._bind(ee, Ke, Re.fillMode), this._useUbo ? ((0, Ze.r)(Ke, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Ke.setMatrix("viewProjection", le.getTransformMatrix()), Ke.setMatrix("view", le.getViewMatrix()), this._scene.bindEyePosition(Ke, "vEyePosition"));
            if (Qe._instanceDataStorage.isFrozen || !Re.backFaceCulling && null === Re.sideOrientation) ie = Qe._effectiveSideOrientation;
            else {
              const ee = je._getWorldMatrixDeterminant();
              ie = Re._getEffectiveOrientation(Qe), ee < 0 && (ie = ie === ae.b.ClockWiseSideOrientation ? ae.b.CounterClockWiseSideOrientation : ae.b.ClockWiseSideOrientation)
            }
            if (Re._preBind(oe, ie), Re.needAlphaTestingForMesh(je)) {
              const ee = Re.getAlphaTestTexture();
              ee && (Ke.setTexture("diffuseSampler", ee), Ke.setMatrix("diffuseMatrix", ee.getTextureMatrix()), Ke.setFloat("alphaCutOff", Re.alphaCutOff ?? .4))
            }
            if ((Re.bumpTexture || Re.normalTexture || Re.geometryNormalTexture) && le.Dw().getCaps().standardDerivatives && Ve.e.BumpTextureEnabled) {
              const ee = Re.bumpTexture || Re.normalTexture || Re.geometryNormalTexture;
              Ke.setFloat3("vBumpInfos", ee.coordinatesIndex, 1 / ee.level, Re.parallaxScaleBias), Ke.setMatrix("bumpMatrix", ee.getTextureMatrix()), Ke.setTexture("bumpSampler", ee), Ke.setFloat2("vTangentSpaceParams", Re.invertNormalMapX ? -1 : 1, Re.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Re.getClassName()) null !== Re.metallicRoughnessTexture && (Ke.setTexture("reflectivitySampler", Re.metallicRoughnessTexture), Ke.setMatrix("reflectivityMatrix", Re.metallicRoughnessTexture.getTextureMatrix())), null !== Re.metallic && Ke.setFloat("metallic", Re.metallic), null !== Re.roughness && Ke.setFloat("glossiness", 1 - Re.roughness), null !== Re.baseTexture && (Ke.setTexture("albedoSampler", Re.baseTexture), Ke.setMatrix("albedoMatrix", Re.baseTexture.getTextureMatrix())), null !== Re.baseColor && Ke.setColor3("albedoColor", Re.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Re.getClassName()) null !== Re.specularGlossinessTexture ? (Ke.setTexture("reflectivitySampler", Re.specularGlossinessTexture), Ke.setMatrix("reflectivityMatrix", Re.specularGlossinessTexture.getTextureMatrix())) : null !== Re.specularColor && Ke.setColor3("reflectivityColor", Re.specularColor), null !== Re.glossiness && Ke.setFloat("glossiness", Re.glossiness);
            else if ("PBRMaterial" === Re.getClassName()) null !== Re.metallicTexture && (Ke.setTexture("reflectivitySampler", Re.metallicTexture), Ke.setMatrix("reflectivityMatrix", Re.metallicTexture.getTextureMatrix())), null !== Re.metallic && Ke.setFloat("metallic", Re.metallic), null !== Re.roughness && Ke.setFloat("glossiness", 1 - Re.roughness), null !== Re.roughness || null !== Re.metallic || null !== Re.metallicTexture ? (null !== Re.albedoTexture && (Ke.setTexture("albedoSampler", Re.albedoTexture), Ke.setMatrix("albedoMatrix", Re.albedoTexture.getTextureMatrix())), null !== Re.albedoColor && Ke.setColor3("albedoColor", Re.albedoColor)) : (null !== Re.reflectivityTexture ? (Ke.setTexture("reflectivitySampler", Re.reflectivityTexture), Ke.setMatrix("reflectivityMatrix", Re.reflectivityTexture.getTextureMatrix())) : null !== Re.reflectivityColor && Ke.setColor3("reflectivityColor", Re.reflectivityColor), null !== Re.microSurface && Ke.setFloat("glossiness", Re.microSurface));
            else if ("StandardMaterial" === Re.getClassName()) null !== Re.specularTexture && (Ke.setTexture("reflectivitySampler", Re.specularTexture), Ke.setMatrix("reflectivityMatrix", Re.specularTexture.getTextureMatrix())), null !== Re.specularColor && Ke.setColor3("reflectivityColor", Re.specularColor);
            else if ("OpenPBRMaterial" === Re.getClassName()) {
              const ee = Re;
              ee._useRoughnessFromMetallicTextureGreen && ee.baseMetalnessTexture ? (Ke.setTexture("reflectivitySampler", ee.baseMetalnessTexture), Ke.setMatrix("reflectivityMatrix", ee.baseMetalnessTexture.getTextureMatrix())) : ee.baseMetalnessTexture ? (Ke.setTexture("metallicSampler", ee.baseMetalnessTexture), Ke.setMatrix("metallicMatrix", ee.baseMetalnessTexture.getTextureMatrix())) : ee.specularRoughnessTexture && (Ke.setTexture("roughnessSampler", ee.specularRoughnessTexture), Ke.setMatrix("roughnessMatrix", ee.specularRoughnessTexture.getTextureMatrix())), Ke.setFloat("metallic", ee.baseMetalness), Ke.setFloat("glossiness", 1 - ee.specularRoughness), null !== ee.baseColorTexture && (Ke.setTexture("albedoSampler", ee.baseColorTexture), Ke.setMatrix("albedoMatrix", ee.baseColorTexture.getTextureMatrix())), null !== ee.baseColor && Ke.setColor3("albedoColor", ee.baseColor)
            }
            if (this._enableIrradiance && le.environmentTexture) {
              const ee = le.environmentTexture,
                Qe = le.postProcessRenderPipelineManager.supportedPipelines.find((ee => "IBLShadowsRenderPipeline" === ee.getClassName()));
              if (Qe) {
                const ee = Qe._getAccumulatedTexture();
                ee && (Ke.setTexture("iblShadowSampler", ee), Ke.setFloat2("shadowTextureSize", ee.getSize().width, ee.getSize().height))
              }
              if (Ke.setMatrix("reflectionMatrix", ee.getReflectionTextureMatrix()), Ke.setFloat2("vReflectionInfos", ee.level * le.iblIntensity, 0), Ke.setTexture("reflectionSampler", ee), ee.irradianceTexture && (Ke.setTexture("irradianceSampler", ee.irradianceTexture), ee.irradianceTexture._dominantDirection && Ke.setVector3("vReflectionDominantDirection", ee.irradianceTexture._dominantDirection)), ee.sphericalPolynomial) {
                const Qe = ee.sphericalPolynomial;
                if (Qe.preScaledHarmonics) {
                  const ee = Qe.preScaledHarmonics;
                  Ke.setVector3("vSphericalL00", ee.l00), Ke.setVector3("vSphericalL1_1", ee.l1_1), Ke.setVector3("vSphericalL10", ee.l10), Ke.setVector3("vSphericalL11", ee.l11), Ke.setVector3("vSphericalL2_2", ee.l2_2), Ke.setVector3("vSphericalL2_1", ee.l2_1), Ke.setVector3("vSphericalL20", ee.l20), Ke.setVector3("vSphericalL21", ee.l21), Ke.setVector3("vSphericalL22", ee.l22)
                } else Ke.setFloat3("vSphericalX", Qe.x.x, Qe.x.y, Qe.x.z), Ke.setFloat3("vSphericalY", Qe.y.x, Qe.y.y, Qe.y.z), Ke.setFloat3("vSphericalZ", Qe.z.x, Qe.z.y, Qe.z.z), Ke.setFloat3("vSphericalXX_ZZ", Qe.xx.x - Qe.zz.x, Qe.xx.y - Qe.zz.y, Qe.xx.z - Qe.zz.z), Ke.setFloat3("vSphericalYY_ZZ", Qe.yy.x - Qe.zz.x, Qe.yy.y - Qe.zz.y, Qe.yy.z - Qe.zz.z), Ke.setFloat3("vSphericalZZ", Qe.zz.x, Qe.zz.y, Qe.zz.z), Ke.setFloat3("vSphericalXY", Qe.xy.x, Qe.xy.y, Qe.xy.z), Ke.setFloat3("vSphericalYZ", Qe.yz.x, Qe.yz.y, Qe.yz.z), Ke.setFloat3("vSphericalZX", Qe.zx.x, Qe.zx.y, Qe.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Re.getClassName()) {
                const ee = Re;
                Ke.setFloat("vSubsurfaceWeight", ee.subsurfaceWeight), ee.subsurfaceWeightTexture && (Ke.setTexture("subsurfaceWeightSampler", ee.subsurfaceWeightTexture), Ke.setMatrix("subsurfaceWeightMatrix", ee.subsurfaceWeightTexture.getTextureMatrix())), Ke.setFloat("vTransmissionWeight", ee.transmissionWeight), ee.transmissionWeightTexture && (Ke.setTexture("transmissionWeightSampler", ee.transmissionWeightTexture), Ke.setMatrix("transmissionWeightMatrix", ee.transmissionWeightTexture.getTextureMatrix())), Ke.setFloat("vTransmissionScatterAnisotropy", ee.transmissionScatterAnisotropy), Ke.setFloat("vSubsurfaceScatterAnisotropy", ee.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, oQ.h)(Ke, Re, this._scene), Qe.useBones && Qe.computeBonesUsingShaders && Qe.skeleton) {
              const ee = Qe.skeleton;
              if (ee.isUsingTextureForMatrices && Ke.getUniformIndex("boneTextureInfo") > -1) {
                const je = ee.getTransformMatrixTexture(Qe);
                Ke.setTexture("boneSampler", je), Ke.setFloat2("boneTextureInfo", ee._textureWidth, ee._textureHeight)
              } else Ke.setMatrices("mBones", Qe.skeleton.getTransformMatrices(Qe));
              (this._enableVelocity || this._enableVelocityLinear) && Ke.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Qe.uniqueId])
            }
            if ((0, Ze.q)(Qe, Ke), Qe.morphTargetManager && Qe.morphTargetManager.isUsingTextureForTargets && Qe.morphTargetManager._bind(Ke), (this._enableVelocity || this._enableVelocityLinear) && (Ke.setMatrix("previousWorld", this._previousTransformationMatrices[je.uniqueId].dK), Ke.setMatrix("previousViewProjection", this._previousTransformationMatrices[je.uniqueId].viewProjection)), this._enableObjectId) {
              let ee = Qe.uniqueId;
              if (this.objectIdProvider) ee = (0, AQ.d)(Qe, this.objectIdProvider);
              else if (ee > 16777215) throw new Error(`Invalid geometry object ID ${ee} for mesh "${Qe.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Ke.setFloat("objectId", ee)
            }
            if (this._enableMeshBlendTag) {
              const ee = this.meshBlendTagProvider ? (0, AQ.c)(Qe, this.meshBlendTagProvider) : Qe.meshBlendingTag;
              Ke.setInt("meshBlendTag", ee)
            }
            Ye && Qe.hasThinInstances && Ke.setMatrix("world", re), Qe._processRendering(je, ee, Ke, Re.fillMode, ne, Ye, ((ee, Qe) => {
              ee || Ke.setMatrix("world", Qe)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[je.uniqueId].dK = re.clone(), this._previousTransformationMatrices[je.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Qe.skeleton && this._copyBonesTransformationMatrices(Qe.skeleton.getTransformMatrices(Qe), this._previousBonesTransformationMatrices[je.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Qe, je, le) => {
          if ((le || 0 === je) && Qe.fT)
            for (let Me = 0; Me < Qe.fT.length; ++Me) {
              const je = Qe.fT[Me],
                le = je.Mf(),
                ae = je.getRenderingMesh();
              if (!le) continue;
              const Re = ae._getInstancesRenderList(je._id, !!je.getReplacementMesh()),
                ne = ee.getCaps().instancedArrays && (null !== Re.visibleInstances[je._id] || ae.hasThinInstances);
              if (!this.isReady(je, ne)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Qe, je, le, Me) => {
          let ae;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.Dw().bindAttachments(this._attachmentsFromPrePass)
          }
          if (Me.length) {
            for (ee.setColorWrite(!1), ae = 0; ae < Me.length; ae++) Pe(Me.data[ae]);
            ee.setColorWrite(!0)
          }
          for (ae = 0; ae < Qe.length; ae++) Pe(Qe.data[ae]);
          for (ee.setDepthWrite(!1), ae = 0; ae < je.length; ae++) Pe(je.data[ae]);
          if (this.renderTransparentMeshes)
            for (ae = 0; ae < le.length; ae++) Pe(le.data[ae]);
          ee.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ee = this._scene.Dw();
        return {
          width: Math.max(1, Math.floor(ee.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ee.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ee, Qe) {
        for (let je = 0; je < ee.length; je++) Qe[je] = ee[je];
        return Qe
      }
    }
    HQ.ForceGLSL = !1, HQ.DEPTH_TEXTURE_TYPE = 0, HQ.NORMAL_TEXTURE_TYPE = 1, HQ.POSITION_TEXTURE_TYPE = 2, HQ.VELOCITY_TEXTURE_TYPE = 3, HQ.REFLECTIVITY_TEXTURE_TYPE = 4, HQ.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, HQ.VELOCITY_LINEAR_TEXTURE_TYPE = 6, HQ.IRRADIANCE_TEXTURE_TYPE = 7, HQ.OBJECT_ID_TEXTURE_TYPE = 8, HQ.MESH_BLEND_TAG_TEXTURE_TYPE = 9, HQ._SceneComponentInitialization = ee => {
      throw (0, PQ.m)("GeometryBufferRendererSceneComponent")
    };
    var sQ = je(40959);
    const bQ = {
      effect: null,
      subMesh: null
    };

    function dQ(ee) {
      if ("number" === typeof ee) return 1;
      if (ee instanceof ye.o) return 2;
      if (ee instanceof ye.q || ee instanceof Oe.d) return 3;
      if (ee instanceof ye.u || ee instanceof Oe.h) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class kQ {
      populateVectorFromLinkedProperties(ee) {
        const Qe = dQ(ee);
        for (const je in this.linkedProperties) {
          const ee = this.linkedProperties[je],
            le = ee.numComponents;
          if (Qe < le || ee.targetUniformComponentOffset > Qe - le) return void(1 == le ? te.d.Error(`Float property ${ee.name} has an offset that is too large.`) : te.d.Error(`Vector${le} property ${ee.name} won't fit in Vector${Qe} or has an offset that is too large.`));
          "number" === typeof ee.value ? kQ._tmpArray[ee.targetUniformComponentOffset] = ee.value : ee.value.toArray(kQ._tmpArray, ee.targetUniformComponentOffset)
        }
        ee.wK(kQ._tmpArray)
      }
      constructor(ee, Qe) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ee, this.numComponents = Qe
      }
    }
    kQ._tmpArray = [0, 0, 0, 0];
    class OQ {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ee, this.targetUniformName = je, this.defaultValue = Qe, this.value = Qe, this.targetUniformComponentNum = le, this.targetUniformComponentOffset = Me, this.requiredDefine = ae
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : dQ(this.defaultValue)
      }
    }
    class XQ {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ee, Qe, je) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ee, this.samplerPrefix = Qe, this.textureDefine = je
      }
    }
    class xQ extends((0, fQ.e)((0, wQ.c)(He.b))) {}
    class EQ extends(function(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(xQ)) {}
    class VQ extends((0, Xe.g)(EQ)) {
      constructor(ee) {
        super(ee), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class uQ extends((0, NQ.e)(Ee.e)) {}
    let ZQ = (() => {
        var ee, Qe, le, Me, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Le, Te, Ue, qe, Ce, He, se, be, de, Xe, Ee, De, eQ, QQ, jQ, lQ, MQ, aQ, RQ, nQ, YQ, rQ, wQ, fQ, NQ, PQ, mQ, pQ, cQ, vQ, SQ, FQ, gQ, tQ, BQ, zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ, IQ, sQ, dQ, xQ, EQ, ZQ, DQ, ej, Qj, jj, lj, Mj, aj, Rj, nj, Yj, rj, oj, Kj, ij, Aj, wj, fj, Nj, Pj, mj, pj, cj, vj, Sj, hj, Gj, Fj, gj, tj, Bj;
        let zj, Lj, Tj, Uj, qj, Jj, Wj, Cj, yj, Ij, Hj, sj, bj, dj, kj, Oj, Xj, xj, Ej, Vj, uj, Zj, Dj, el, Ql, jl, ll, Ml, al, Rl, nl, Yl, rl, ol, Kl, il, Al, wl, fl, Nl, Pl, ml, pl, cl, vl, Sl, hl, Gl, Fl, gl, tl, Bl, zl, Ll, Tl, Ul, ql, Jl, Wl, Cl, yl, Il, Hl, sl, bl, dl, kl, Ol, Xl, xl, El, Vl, ul, Zl, Dl, eM, QM, jM, lM, MM, aM, RM, nM, YM, rM, oM, KM, iM, AM, wM, fM, NM, PM, mM, pM, cM, vM, SM, hM, GM, FM, gM, tM, BM, zM, LM = uQ,
          TM = [],
          UM = [],
          qM = [],
          JM = [],
          WM = [],
          CM = [],
          yM = [],
          IM = [],
          HM = [],
          sM = [],
          bM = [],
          dM = [],
          kM = [],
          OM = [],
          XM = [],
          xM = [],
          EM = [],
          VM = [],
          uM = [],
          ZM = [],
          DM = [],
          ea = [],
          Qa = [],
          ja = [],
          la = [],
          Ma = [],
          aa = [],
          Ra = [],
          na = [],
          Ya = [],
          ra = [],
          oa = [],
          Ka = [],
          ia = [],
          Aa = [],
          wa = [],
          fa = [],
          Na = [],
          Pa = [],
          ma = [],
          pa = [],
          ca = [],
          va = [],
          Sa = [],
          ha = [],
          Ga = [],
          Fa = [],
          ga = [],
          ta = [],
          Ba = [],
          za = [],
          La = [],
          Ta = [],
          Ua = [],
          qa = [],
          Ja = [],
          Wa = [],
          Ca = [],
          ya = [],
          Ia = [],
          Ha = [],
          sa = [],
          ba = [],
          da = [],
          ka = [],
          Oa = [],
          Xa = [],
          xa = [],
          Ea = [],
          Va = [],
          ua = [],
          Za = [],
          Da = [],
          eR = [],
          QR = [],
          jR = [],
          lR = [],
          MR = [],
          aR = [],
          RR = [],
          nR = [],
          YR = [],
          rR = [],
          oR = [],
          KR = [],
          iR = [],
          AR = [],
          wR = [],
          fR = [],
          NR = [],
          PR = [],
          mR = [],
          pR = [],
          cR = [],
          vR = [],
          SR = [],
          hR = [],
          GR = [],
          FR = [],
          gR = [],
          tR = [],
          BR = [],
          zR = [],
          LR = [],
          TR = [],
          UR = [],
          qR = [],
          JR = [],
          WR = [],
          CR = [],
          yR = [],
          IR = [],
          HR = [],
          sR = [],
          bR = [],
          dR = [],
          kR = [],
          OR = [],
          XR = [],
          xR = [],
          ER = [],
          VR = [],
          uR = [],
          ZR = [],
          DR = [],
          en = [],
          Qn = [],
          jn = [],
          Mn = [],
          an = [],
          Rn = [],
          nn = [],
          Yn = [],
          rn = [],
          Kn = [],
          An = [],
          wn = [],
          fn = [],
          Nn = [],
          Pn = [],
          mn = [],
          pn = [],
          cn = [],
          vn = [],
          Sn = [],
          hn = [],
          Gn = [],
          Fn = [],
          gn = [],
          tn = [],
          Bn = [],
          zn = [],
          Ln = [],
          Tn = [],
          Un = [],
          qn = [],
          Jn = [],
          Wn = [],
          Cn = [],
          yn = [],
          In = [],
          Hn = [],
          sn = [],
          bn = [],
          dn = [],
          kn = [],
          On = [],
          Xn = [],
          xn = [],
          En = [],
          Vn = [],
          un = [],
          Zn = [],
          Dn = [],
          eY = [],
          QY = [],
          jY = [],
          lY = [],
          MY = [],
          aY = [],
          RY = [],
          nY = [],
          YY = [],
          rY = [],
          oY = [],
          KY = [],
          iY = [],
          AY = [],
          wY = [],
          fY = [],
          NY = [],
          PY = [],
          mY = [],
          pY = [],
          cY = [],
          vY = [],
          SY = [],
          hY = [],
          GY = [],
          FY = [],
          gY = [],
          tY = [],
          BY = [],
          zY = [],
          LY = [];
        return ee = class extends LM {
          get baseWeight() {
            return (0, Fe.b)(this, Qe, "f")
          }
          set baseWeight(ee) {
            (0, Fe.d)(this, Qe, ee, "f")
          }
          get baseWeightTexture() {
            return (0, Fe.b)(this, le, "f")
          }
          set baseWeightTexture(ee) {
            (0, Fe.d)(this, le, ee, "f")
          }
          get baseColor() {
            return (0, Fe.b)(this, Me, "f")
          }
          set baseColor(ee) {
            (0, Fe.d)(this, Me, ee, "f")
          }
          get baseColorTexture() {
            return (0, Fe.b)(this, Re, "f")
          }
          set baseColorTexture(ee) {
            (0, Fe.d)(this, Re, ee, "f")
          }
          get baseDiffuseRoughness() {
            return (0, Fe.b)(this, ne, "f")
          }
          set baseDiffuseRoughness(ee) {
            (0, Fe.d)(this, ne, ee, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, Fe.b)(this, Ye, "f")
          }
          set baseDiffuseRoughnessTexture(ee) {
            (0, Fe.d)(this, Ye, ee, "f")
          }
          get baseMetalness() {
            return (0, Fe.b)(this, re, "f")
          }
          set baseMetalness(ee) {
            (0, Fe.d)(this, re, ee, "f")
          }
          get baseMetalnessTexture() {
            return (0, Fe.b)(this, oe, "f")
          }
          set baseMetalnessTexture(ee) {
            (0, Fe.d)(this, oe, ee, "f")
          }
          get specularWeight() {
            return (0, Fe.b)(this, Ke, "f")
          }
          set specularWeight(ee) {
            (0, Fe.d)(this, Ke, ee, "f")
          }
          get specularWeightTexture() {
            return (0, Fe.b)(this, ie, "f")
          }
          set specularWeightTexture(ee) {
            (0, Fe.d)(this, ie, ee, "f")
          }
          get specularColor() {
            return (0, Fe.b)(this, Ae, "f")
          }
          set specularColor(ee) {
            (0, Fe.d)(this, Ae, ee, "f")
          }
          get specularColorTexture() {
            return (0, Fe.b)(this, we, "f")
          }
          set specularColorTexture(ee) {
            (0, Fe.d)(this, we, ee, "f")
          }
          get specularRoughness() {
            return (0, Fe.b)(this, fe, "f")
          }
          set specularRoughness(ee) {
            (0, Fe.d)(this, fe, ee, "f")
          }
          get specularRoughnessTexture() {
            return (0, Fe.b)(this, Ne, "f")
          }
          set specularRoughnessTexture(ee) {
            (0, Fe.d)(this, Ne, ee, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, Fe.b)(this, Pe, "f")
          }
          set specularRoughnessAnisotropy(ee) {
            (0, Fe.d)(this, Pe, ee, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, Fe.b)(this, me, "f")
          }
          set specularRoughnessAnisotropyTexture(ee) {
            (0, Fe.d)(this, me, ee, "f")
          }
          get specularIor() {
            return (0, Fe.b)(this, pe, "f")
          }
          set specularIor(ee) {
            (0, Fe.d)(this, pe, ee, "f")
          }
          get transmissionWeight() {
            return (0, Fe.b)(this, ce, "f")
          }
          set transmissionWeight(ee) {
            (0, Fe.d)(this, ce, ee, "f")
          }
          get transmissionWeightTexture() {
            return (0, Fe.b)(this, ve, "f")
          }
          set transmissionWeightTexture(ee) {
            (0, Fe.d)(this, ve, ee, "f")
          }
          get transmissionColor() {
            return (0, Fe.b)(this, Se, "f")
          }
          set transmissionColor(ee) {
            (0, Fe.d)(this, Se, ee, "f")
          }
          get transmissionColorTexture() {
            return (0, Fe.b)(this, he, "f")
          }
          set transmissionColorTexture(ee) {
            (0, Fe.d)(this, he, ee, "f")
          }
          get transmissionDepth() {
            return (0, Fe.b)(this, Ge, "f")
          }
          set transmissionDepth(ee) {
            (0, Fe.d)(this, Ge, ee, "f")
          }
          get transmissionDepthTexture() {
            return (0, Fe.b)(this, Le, "f")
          }
          set transmissionDepthTexture(ee) {
            (0, Fe.d)(this, Le, ee, "f")
          }
          get transmissionScatter() {
            return (0, Fe.b)(this, Te, "f")
          }
          set transmissionScatter(ee) {
            (0, Fe.d)(this, Te, ee, "f")
          }
          get transmissionScatterTexture() {
            return (0, Fe.b)(this, Ue, "f")
          }
          set transmissionScatterTexture(ee) {
            (0, Fe.d)(this, Ue, ee, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, Fe.b)(this, qe, "f")
          }
          set transmissionScatterAnisotropy(ee) {
            (0, Fe.d)(this, qe, ee, "f")
          }
          get transmissionDispersionScale() {
            return (0, Fe.b)(this, Ce, "f")
          }
          set transmissionDispersionScale(ee) {
            (0, Fe.d)(this, Ce, ee, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, Fe.b)(this, He, "f")
          }
          set transmissionDispersionScaleTexture(ee) {
            (0, Fe.d)(this, He, ee, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, Fe.b)(this, se, "f")
          }
          set transmissionDispersionAbbeNumber(ee) {
            (0, Fe.d)(this, se, ee, "f")
          }
          get subsurfaceWeight() {
            return (0, Fe.b)(this, be, "f")
          }
          set subsurfaceWeight(ee) {
            (0, Fe.d)(this, be, ee, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, Fe.b)(this, de, "f")
          }
          set subsurfaceWeightTexture(ee) {
            (0, Fe.d)(this, de, ee, "f")
          }
          get subsurfaceColor() {
            return (0, Fe.b)(this, Xe, "f")
          }
          set subsurfaceColor(ee) {
            (0, Fe.d)(this, Xe, ee, "f")
          }
          get subsurfaceColorTexture() {
            return (0, Fe.b)(this, Ee, "f")
          }
          set subsurfaceColorTexture(ee) {
            (0, Fe.d)(this, Ee, ee, "f")
          }
          get subsurfaceRadius() {
            return (0, Fe.b)(this, De, "f")
          }
          set subsurfaceRadius(ee) {
            (0, Fe.d)(this, De, ee, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, Fe.b)(this, eQ, "f")
          }
          set subsurfaceRadiusScale(ee) {
            (0, Fe.d)(this, eQ, ee, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, Fe.b)(this, QQ, "f")
          }
          set subsurfaceRadiusScaleTexture(ee) {
            (0, Fe.d)(this, QQ, ee, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, Fe.b)(this, jQ, "f")
          }
          set subsurfaceScatterAnisotropy(ee) {
            (0, Fe.d)(this, jQ, ee, "f")
          }
          get coatWeight() {
            return (0, Fe.b)(this, lQ, "f")
          }
          set coatWeight(ee) {
            (0, Fe.d)(this, lQ, ee, "f")
          }
          get coatWeightTexture() {
            return (0, Fe.b)(this, MQ, "f")
          }
          set coatWeightTexture(ee) {
            (0, Fe.d)(this, MQ, ee, "f")
          }
          get coatColor() {
            return (0, Fe.b)(this, aQ, "f")
          }
          set coatColor(ee) {
            (0, Fe.d)(this, aQ, ee, "f")
          }
          get coatColorTexture() {
            return (0, Fe.b)(this, RQ, "f")
          }
          set coatColorTexture(ee) {
            (0, Fe.d)(this, RQ, ee, "f")
          }
          get coatRoughness() {
            return (0, Fe.b)(this, nQ, "f")
          }
          set coatRoughness(ee) {
            (0, Fe.d)(this, nQ, ee, "f")
          }
          get coatRoughnessTexture() {
            return (0, Fe.b)(this, YQ, "f")
          }
          set coatRoughnessTexture(ee) {
            (0, Fe.d)(this, YQ, ee, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, Fe.b)(this, rQ, "f")
          }
          set coatRoughnessAnisotropy(ee) {
            (0, Fe.d)(this, rQ, ee, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, Fe.b)(this, wQ, "f")
          }
          set coatRoughnessAnisotropyTexture(ee) {
            (0, Fe.d)(this, wQ, ee, "f")
          }
          get coatIor() {
            return (0, Fe.b)(this, fQ, "f")
          }
          set coatIor(ee) {
            (0, Fe.d)(this, fQ, ee, "f")
          }
          get coatDarkening() {
            return (0, Fe.b)(this, NQ, "f")
          }
          set coatDarkening(ee) {
            (0, Fe.d)(this, NQ, ee, "f")
          }
          get coatDarkeningTexture() {
            return (0, Fe.b)(this, PQ, "f")
          }
          set coatDarkeningTexture(ee) {
            (0, Fe.d)(this, PQ, ee, "f")
          }
          get fuzzWeight() {
            return (0, Fe.b)(this, mQ, "f")
          }
          set fuzzWeight(ee) {
            (0, Fe.d)(this, mQ, ee, "f")
          }
          get fuzzWeightTexture() {
            return (0, Fe.b)(this, pQ, "f")
          }
          set fuzzWeightTexture(ee) {
            (0, Fe.d)(this, pQ, ee, "f")
          }
          get fuzzColor() {
            return (0, Fe.b)(this, cQ, "f")
          }
          set fuzzColor(ee) {
            (0, Fe.d)(this, cQ, ee, "f")
          }
          get fuzzColorTexture() {
            return (0, Fe.b)(this, vQ, "f")
          }
          set fuzzColorTexture(ee) {
            (0, Fe.d)(this, vQ, ee, "f")
          }
          get fuzzRoughness() {
            return (0, Fe.b)(this, SQ, "f")
          }
          set fuzzRoughness(ee) {
            (0, Fe.d)(this, SQ, ee, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, Fe.b)(this, FQ, "f")
          }
          set fuzzRoughnessTexture(ee) {
            (0, Fe.d)(this, FQ, ee, "f")
          }
          get geometryThinWalled() {
            return (0, Fe.b)(this, gQ, "f")
          }
          set geometryThinWalled(ee) {
            (0, Fe.d)(this, gQ, ee, "f")
          }
          get geometryNormalTexture() {
            return (0, Fe.b)(this, tQ, "f")
          }
          set geometryNormalTexture(ee) {
            (0, Fe.d)(this, tQ, ee, "f")
          }
          get geometryTangent() {
            return (0, Fe.b)(this, BQ, "f")
          }
          set geometryTangent(ee) {
            (0, Fe.d)(this, BQ, ee, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ee) {
            this.geometryTangent = new ye.o(Math.cos(ee), Math.sin(ee))
          }
          get geometryTangentTexture() {
            return (0, Fe.b)(this, zQ, "f")
          }
          set geometryTangentTexture(ee) {
            (0, Fe.d)(this, zQ, ee, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, Fe.b)(this, LQ, "f")
          }
          set geometryCoatNormalTexture(ee) {
            (0, Fe.d)(this, LQ, ee, "f")
          }
          get geometryCoatTangent() {
            return (0, Fe.b)(this, TQ, "f")
          }
          set geometryCoatTangent(ee) {
            (0, Fe.d)(this, TQ, ee, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ee) {
            this.geometryCoatTangent = new ye.o(Math.cos(ee), Math.sin(ee))
          }
          get geometryCoatTangentTexture() {
            return (0, Fe.b)(this, UQ, "f")
          }
          set geometryCoatTangentTexture(ee) {
            (0, Fe.d)(this, UQ, ee, "f")
          }
          get geometryOpacity() {
            return (0, Fe.b)(this, qQ, "f")
          }
          set geometryOpacity(ee) {
            (0, Fe.d)(this, qQ, ee, "f")
          }
          get geometryOpacityTexture() {
            return (0, Fe.b)(this, JQ, "f")
          }
          set geometryOpacityTexture(ee) {
            (0, Fe.d)(this, JQ, ee, "f")
          }
          get geometryThickness() {
            return (0, Fe.b)(this, WQ, "f")
          }
          set geometryThickness(ee) {
            (0, Fe.d)(this, WQ, ee, "f")
          }
          get geometryThicknessTexture() {
            return (0, Fe.b)(this, CQ, "f")
          }
          set geometryThicknessTexture(ee) {
            (0, Fe.d)(this, CQ, ee, "f")
          }
          get emissionLuminance() {
            return (0, Fe.b)(this, yQ, "f")
          }
          set emissionLuminance(ee) {
            (0, Fe.d)(this, yQ, ee, "f")
          }
          get emissionColor() {
            return (0, Fe.b)(this, IQ, "f")
          }
          set emissionColor(ee) {
            (0, Fe.d)(this, IQ, ee, "f")
          }
          get emissionColorTexture() {
            return (0, Fe.b)(this, sQ, "f")
          }
          set emissionColorTexture(ee) {
            (0, Fe.d)(this, sQ, ee, "f")
          }
          get thinFilmWeight() {
            return (0, Fe.b)(this, dQ, "f")
          }
          set thinFilmWeight(ee) {
            (0, Fe.d)(this, dQ, ee, "f")
          }
          get thinFilmWeightTexture() {
            return (0, Fe.b)(this, xQ, "f")
          }
          set thinFilmWeightTexture(ee) {
            (0, Fe.d)(this, xQ, ee, "f")
          }
          get thinFilmThickness() {
            return (0, Fe.b)(this, EQ, "f")
          }
          set thinFilmThickness(ee) {
            (0, Fe.d)(this, EQ, ee, "f")
          }
          get thinFilmThicknessMin() {
            return (0, Fe.b)(this, ZQ, "f")
          }
          set thinFilmThicknessMin(ee) {
            (0, Fe.d)(this, ZQ, ee, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, Fe.b)(this, DQ, "f")
          }
          set thinFilmThicknessTexture(ee) {
            (0, Fe.d)(this, DQ, ee, "f")
          }
          get thinFilmIor() {
            return (0, Fe.b)(this, ej, "f")
          }
          set thinFilmIor(ee) {
            (0, Fe.d)(this, ej, ee, "f")
          }
          get ambientOcclusionTexture() {
            return (0, Fe.b)(this, Qj, "f")
          }
          set ambientOcclusionTexture(ee) {
            (0, Fe.d)(this, Qj, ee, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ee) {
            this._sssQuality !== ee && (this._sssQuality = ee, this.Yae(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(ee) {
            this._sssIrradianceTexture !== ee && (this._sssIrradianceTexture = ee, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(ee) {
            this._sssDepthTexture !== ee && (this._sssDepthTexture = ee, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, Fe.b)(this, jj, "f")
          }
          set directIntensity(ee) {
            (0, Fe.d)(this, jj, ee, "f")
          }
          get environmentIntensity() {
            return (0, Fe.b)(this, lj, "f")
          }
          set environmentIntensity(ee) {
            (0, Fe.d)(this, lj, ee, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, Fe.b)(this, Mj, "f")
          }
          set useSpecularWeightFromTextureAlpha(ee) {
            (0, Fe.d)(this, Mj, ee, "f")
          }
          get forceAlphaTest() {
            return (0, Fe.b)(this, aj, "f")
          }
          set forceAlphaTest(ee) {
            (0, Fe.d)(this, aj, ee, "f")
          }
          get alphaCutOff() {
            return (0, Fe.b)(this, Rj, "f")
          }
          set alphaCutOff(ee) {
            (0, Fe.d)(this, Rj, ee, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, Fe.b)(this, nj, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ee) {
            (0, Fe.d)(this, nj, ee, "f")
          }
          get useAmbientInGrayScale() {
            return (0, Fe.b)(this, Yj, "f")
          }
          set useAmbientInGrayScale(ee) {
            (0, Fe.d)(this, Yj, ee, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(Oe.d.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === ae.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ee) {
            ee !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? ae.b.LIGHTFALLOFF_PHYSICAL : ae.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === ae.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ee) {
            ee !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? ae.b.LIGHTFALLOFF_GLTF : ae.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, Fe.b)(this, rj, "f")
          }
          set useObjectSpaceNormalMap(ee) {
            (0, Fe.d)(this, rj, ee, "f")
          }
          get useParallax() {
            return (0, Fe.b)(this, oj, "f")
          }
          set useParallax(ee) {
            (0, Fe.d)(this, oj, ee, "f")
          }
          get useParallaxOcclusion() {
            return (0, Fe.b)(this, Kj, "f")
          }
          set useParallaxOcclusion(ee) {
            (0, Fe.d)(this, Kj, ee, "f")
          }
          get parallaxScaleBias() {
            return (0, Fe.b)(this, ij, "f")
          }
          set parallaxScaleBias(ee) {
            (0, Fe.d)(this, ij, ee, "f")
          }
          get disableLighting() {
            return (0, Fe.b)(this, Aj, "f")
          }
          set disableLighting(ee) {
            (0, Fe.d)(this, Aj, ee, "f")
          }
          get forceIrradianceInFragment() {
            return (0, Fe.b)(this, wj, "f")
          }
          set forceIrradianceInFragment(ee) {
            (0, Fe.d)(this, wj, ee, "f")
          }
          get maxSimultaneousLights() {
            return (0, Fe.b)(this, fj, "f")
          }
          set maxSimultaneousLights(ee) {
            (0, Fe.d)(this, fj, ee, "f")
          }
          get invertNormalMapX() {
            return (0, Fe.b)(this, Nj, "f")
          }
          set invertNormalMapX(ee) {
            (0, Fe.d)(this, Nj, ee, "f")
          }
          get invertNormalMapY() {
            return (0, Fe.b)(this, Pj, "f")
          }
          set invertNormalMapY(ee) {
            (0, Fe.d)(this, Pj, ee, "f")
          }
          get twoSidedLighting() {
            return (0, Fe.b)(this, mj, "f")
          }
          set twoSidedLighting(ee) {
            (0, Fe.d)(this, mj, ee, "f")
          }
          get useAlphaFresnel() {
            return (0, Fe.b)(this, pj, "f")
          }
          set useAlphaFresnel(ee) {
            (0, Fe.d)(this, pj, ee, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, Fe.b)(this, cj, "f")
          }
          set useLinearAlphaFresnel(ee) {
            (0, Fe.d)(this, cj, ee, "f")
          }
          get environmentBRDFTexture() {
            return (0, Fe.b)(this, vj, "f")
          }
          set environmentBRDFTexture(ee) {
            (0, Fe.d)(this, vj, ee, "f")
          }
          get forceNormalForward() {
            return (0, Fe.b)(this, Sj, "f")
          }
          set forceNormalForward(ee) {
            (0, Fe.d)(this, Sj, ee, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, Fe.b)(this, hj, "f")
          }
          set enableSpecularAntiAliasing(ee) {
            (0, Fe.d)(this, hj, ee, "f")
          }
          get useHorizonOcclusion() {
            return (0, Fe.b)(this, Gj, "f")
          }
          set useHorizonOcclusion(ee) {
            (0, Fe.d)(this, Gj, ee, "f")
          }
          get useRadianceOcclusion() {
            return (0, Fe.b)(this, Fj, "f")
          }
          set useRadianceOcclusion(ee) {
            (0, Fe.d)(this, Fj, ee, "f")
          }
          get unlit() {
            return (0, Fe.b)(this, gj, "f")
          }
          set unlit(ee) {
            (0, Fe.d)(this, gj, ee, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, Fe.b)(this, tj, "f")
          }
          set applyDecalMapAfterDetailMap(ee) {
            (0, Fe.d)(this, tj, ee, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(ee) {
            this._backgroundRefractionTexture = ee, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(ee) {
            this._refractionHighQualityBlur !== ee && (this._refractionHighQualityBlur = ee, this.Yae(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ee) {
            this._realTimeFiltering = ee, this.Yae(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ee) {
            this._realTimeFilteringQuality = ee, this.Yae(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ee) {
            this._fuzzSampleNumber = ee, this.Yae(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, Fe.b)(this, Bj, "f")
          }
          set debugMode(ee) {
            (0, Fe.d)(this, Bj, ee, "f")
          }
          constructor(je, ge) {
            super(je, ge, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ee.ForceGLSL), Qe.set(this, ((0, Fe.k)(this, TM), (0, Fe.k)(this, UM, void 0))), this._baseWeight = ((0, Fe.k)(this, qM), new OQ("base_weight", 1, "vBaseWeight", 1)), le.set(this, (0, Fe.k)(this, JM, void 0)), this._baseWeightTexture = ((0, Fe.k)(this, WM), new XQ("base_weight", "baseWeight", "BASE_WEIGHT")), Me.set(this, (0, Fe.k)(this, CM, void 0)), this._baseColor = ((0, Fe.k)(this, yM), new OQ("base_color", Oe.d.White(), "vBaseColor", 4)), Re.set(this, (0, Fe.k)(this, IM, void 0)), this._baseColorTexture = ((0, Fe.k)(this, HM), new XQ("base_color", "baseColor", "BASE_COLOR")), ne.set(this, (0, Fe.k)(this, sM, void 0)), this._baseDiffuseRoughness = ((0, Fe.k)(this, bM), new OQ("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), Ye.set(this, (0, Fe.k)(this, dM, void 0)), this._baseDiffuseRoughnessTexture = ((0, Fe.k)(this, kM), new XQ("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), re.set(this, (0, Fe.k)(this, OM, void 0)), this._baseMetalness = ((0, Fe.k)(this, XM), new OQ("base_metalness", 0, "vReflectanceInfo", 4, 0)), oe.set(this, (0, Fe.k)(this, xM, void 0)), this._baseMetalnessTexture = ((0, Fe.k)(this, EM), new XQ("base_metalness", "baseMetalness", "BASE_METALNESS")), Ke.set(this, (0, Fe.k)(this, VM, void 0)), this._specularWeight = ((0, Fe.k)(this, uM), new OQ("specular_weight", 1, "vReflectanceInfo", 4, 3)), ie.set(this, (0, Fe.k)(this, ZM, void 0)), this._specularWeightTexture = ((0, Fe.k)(this, DM), new XQ("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), Ae.set(this, (0, Fe.k)(this, ea, void 0)), this._specularColor = ((0, Fe.k)(this, Qa), new OQ("specular_color", Oe.d.White(), "vSpecularColor", 4)), we.set(this, (0, Fe.k)(this, ja, void 0)), this._specularColorTexture = ((0, Fe.k)(this, la), new XQ("specular_color", "specularColor", "SPECULAR_COLOR")), fe.set(this, (0, Fe.k)(this, Ma, void 0)), this._specularRoughness = ((0, Fe.k)(this, aa), new OQ("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Ne.set(this, (0, Fe.k)(this, Ra, void 0)), this._specularRoughnessTexture = ((0, Fe.k)(this, na), new XQ("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Pe.set(this, (0, Fe.k)(this, Ya, void 0)), this._specularRoughnessAnisotropy = ((0, Fe.k)(this, ra), new OQ("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), me.set(this, (0, Fe.k)(this, oa, void 0)), this._specularRoughnessAnisotropyTexture = ((0, Fe.k)(this, Ka), new XQ("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), pe.set(this, (0, Fe.k)(this, ia, void 0)), this._specularIor = ((0, Fe.k)(this, Aa), new OQ("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), ce.set(this, (0, Fe.k)(this, wa, void 0)), this._transmissionWeight = ((0, Fe.k)(this, fa), new OQ("transmission_weight", 0, "vTransmissionWeight", 1)), ve.set(this, (0, Fe.k)(this, Na, void 0)), this._transmissionWeightTexture = ((0, Fe.k)(this, Pa), new XQ("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), Se.set(this, (0, Fe.k)(this, ma, void 0)), this._transmissionColor = ((0, Fe.k)(this, pa), new OQ("transmission_color", Oe.d.White(), "vTransmissionColor", 3, 0)), he.set(this, (0, Fe.k)(this, ca, void 0)), this._transmissionColorTexture = ((0, Fe.k)(this, va), new XQ("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), Ge.set(this, (0, Fe.k)(this, Sa, void 0)), this._transmissionDepth = ((0, Fe.k)(this, ha), new OQ("transmission_depth", 0, "vTransmissionDepth", 1, 0)), Le.set(this, (0, Fe.k)(this, Ga, void 0)), this._transmissionDepthTexture = ((0, Fe.k)(this, Fa), new XQ("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Te.set(this, (0, Fe.k)(this, ga, void 0)), this._transmissionScatter = ((0, Fe.k)(this, ta), new OQ("transmission_scatter", Oe.d.Black(), "vTransmissionScatter", 3, 0)), Ue.set(this, (0, Fe.k)(this, Ba, void 0)), this._transmissionScatterTexture = ((0, Fe.k)(this, za), new XQ("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), qe.set(this, (0, Fe.k)(this, La, void 0)), this._transmissionScatterAnisotropy = ((0, Fe.k)(this, Ta), new OQ("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), Ce.set(this, (0, Fe.k)(this, Ua, void 0)), this._transmissionDispersionScale = ((0, Fe.k)(this, qa), new OQ("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), He.set(this, (0, Fe.k)(this, Ja, void 0)), this._transmissionDispersionScaleTexture = ((0, Fe.k)(this, Wa), new XQ("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), se.set(this, (0, Fe.k)(this, Ca, void 0)), this._transmissionDispersionAbbeNumber = ((0, Fe.k)(this, ya), new OQ("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), be.set(this, (0, Fe.k)(this, Ia, void 0)), this._subsurfaceWeight = ((0, Fe.k)(this, Ha), new OQ("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), de.set(this, (0, Fe.k)(this, sa, void 0)), this._subsurfaceWeightTexture = ((0, Fe.k)(this, ba), new XQ("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), Xe.set(this, (0, Fe.k)(this, da, void 0)), this._subsurfaceColor = ((0, Fe.k)(this, ka), new OQ("subsurface_color", new Oe.d(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), Ee.set(this, (0, Fe.k)(this, Oa, void 0)), this._subsurfaceColorTexture = ((0, Fe.k)(this, Xa), new XQ("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), De.set(this, (0, Fe.k)(this, xa, void 0)), this._subsurfaceRadius = ((0, Fe.k)(this, Ea), new OQ("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), eQ.set(this, (0, Fe.k)(this, Va, void 0)), this._subsurfaceRadiusScale = ((0, Fe.k)(this, ua), new OQ("subsurface_radius_scale", new Oe.d(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), QQ.set(this, (0, Fe.k)(this, Za, void 0)), this._subsurfaceRadiusScaleTexture = ((0, Fe.k)(this, Da), new XQ("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), jQ.set(this, (0, Fe.k)(this, eR, void 0)), this._subsurfaceScatterAnisotropy = ((0, Fe.k)(this, QR), new OQ("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), lQ.set(this, (0, Fe.k)(this, jR, void 0)), this._coatWeight = ((0, Fe.k)(this, lR), new OQ("coat_weight", 0, "vCoatWeight", 1, 0)), MQ.set(this, (0, Fe.k)(this, MR, void 0)), this._coatWeightTexture = ((0, Fe.k)(this, aR), new XQ("coat_weight", "coatWeight", "COAT_WEIGHT")), aQ.set(this, (0, Fe.k)(this, RR, void 0)), this._coatColor = ((0, Fe.k)(this, nR), new OQ("coat_color", Oe.d.White(), "vCoatColor", 3, 0)), RQ.set(this, (0, Fe.k)(this, YR, void 0)), this._coatColorTexture = ((0, Fe.k)(this, rR), new XQ("coat_color", "coatColor", "COAT_COLOR")), nQ.set(this, (0, Fe.k)(this, oR, void 0)), this._coatRoughness = ((0, Fe.k)(this, KR), new OQ("coat_roughness", 0, "vCoatRoughness", 1, 0)), YQ.set(this, (0, Fe.k)(this, iR, void 0)), this._coatRoughnessTexture = ((0, Fe.k)(this, AR), new XQ("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), rQ.set(this, (0, Fe.k)(this, wR, void 0)), this._coatRoughnessAnisotropy = ((0, Fe.k)(this, fR), new OQ("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), wQ.set(this, (0, Fe.k)(this, NR, void 0)), this._coatRoughnessAnisotropyTexture = ((0, Fe.k)(this, PR), new XQ("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), fQ.set(this, (0, Fe.k)(this, mR, void 0)), this._coatIor = ((0, Fe.k)(this, pR), new OQ("coat_ior", 1.5, "vCoatIor", 1, 0)), NQ.set(this, (0, Fe.k)(this, cR, void 0)), this._coatDarkening = ((0, Fe.k)(this, vR), new OQ("coat_darkening", 1, "vCoatDarkening", 1, 0)), PQ.set(this, (0, Fe.k)(this, SR, void 0)), this._coatDarkeningTexture = ((0, Fe.k)(this, hR), new XQ("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, mQ.set(this, (0, Fe.k)(this, GR, void 0)), this._fuzzWeight = ((0, Fe.k)(this, FR), new OQ("fuzz_weight", 0, "vFuzzWeight", 1, 0)), pQ.set(this, (0, Fe.k)(this, gR, void 0)), this._fuzzWeightTexture = ((0, Fe.k)(this, tR), new XQ("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), cQ.set(this, (0, Fe.k)(this, BR, void 0)), this._fuzzColor = ((0, Fe.k)(this, zR), new OQ("fuzz_color", Oe.d.White(), "vFuzzColor", 3, 0)), vQ.set(this, (0, Fe.k)(this, LR, void 0)), this._fuzzColorTexture = ((0, Fe.k)(this, TR), new XQ("fuzz_color", "fuzzColor", "FUZZ_COLOR")), SQ.set(this, (0, Fe.k)(this, UR, void 0)), this._fuzzRoughness = ((0, Fe.k)(this, qR), new OQ("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), FQ.set(this, (0, Fe.k)(this, JR, void 0)), this._fuzzRoughnessTexture = ((0, Fe.k)(this, WR), new XQ("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), gQ.set(this, (0, Fe.k)(this, CR, void 0)), this._geometryThinWalled = ((0, Fe.k)(this, yR), new OQ("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), tQ.set(this, (0, Fe.k)(this, IR, void 0)), this._geometryNormalTexture = ((0, Fe.k)(this, HR), new XQ("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), BQ.set(this, (0, Fe.k)(this, sR, void 0)), this._geometryTangent = ((0, Fe.k)(this, bR), new OQ("geometry_tangent", new ye.o(1, 0), "vSpecularAnisotropy", 3, 0)), zQ.set(this, (0, Fe.k)(this, dR, void 0)), this._geometryTangentTexture = ((0, Fe.k)(this, kR), new XQ("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), LQ.set(this, (0, Fe.k)(this, OR, void 0)), this._geometryCoatNormalTexture = ((0, Fe.k)(this, XR), new XQ("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), TQ.set(this, (0, Fe.k)(this, xR, void 0)), this._geometryCoatTangent = ((0, Fe.k)(this, ER), new OQ("geometry_coat_tangent", new ye.o(1, 0), "vGeometryCoatTangent", 2, 0)), UQ.set(this, (0, Fe.k)(this, VR, void 0)), this._geometryCoatTangentTexture = ((0, Fe.k)(this, uR), new XQ("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), qQ.set(this, (0, Fe.k)(this, ZR, void 0)), this._geometryOpacity = ((0, Fe.k)(this, DR), new OQ("geometry_opacity", 1, "vBaseColor", 4, 3)), JQ.set(this, (0, Fe.k)(this, en, void 0)), this._geometryOpacityTexture = ((0, Fe.k)(this, Qn), new XQ("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), WQ.set(this, (0, Fe.k)(this, jn, void 0)), this._geometryThickness = ((0, Fe.k)(this, Mn), new OQ("geometry_thickness", 0, "vGeometryThickness", 1, 0)), CQ.set(this, (0, Fe.k)(this, an, void 0)), this._geometryThicknessTexture = ((0, Fe.k)(this, Rn), new XQ("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), yQ.set(this, (0, Fe.k)(this, nn, void 0)), this._emissionLuminance = ((0, Fe.k)(this, Yn), new OQ("emission_luminance", 1, "vLightingIntensity", 4, 1)), IQ.set(this, (0, Fe.k)(this, rn, void 0)), this._emissionColor = ((0, Fe.k)(this, Kn), new OQ("emission_color", Oe.d.Black(), "vEmissionColor", 3)), sQ.set(this, (0, Fe.k)(this, An, void 0)), this._emissionColorTexture = ((0, Fe.k)(this, wn), new XQ("emission_color", "emissionColor", "EMISSION_COLOR")), dQ.set(this, (0, Fe.k)(this, fn, void 0)), this._thinFilmWeight = ((0, Fe.k)(this, Nn), new OQ("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), xQ.set(this, (0, Fe.k)(this, Pn, void 0)), this._thinFilmWeightTexture = ((0, Fe.k)(this, mn), new XQ("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), EQ.set(this, (0, Fe.k)(this, pn, void 0)), this._thinFilmThickness = ((0, Fe.k)(this, cn), new OQ("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), ZQ.set(this, (0, Fe.k)(this, vn, void 0)), this._thinFilmThicknessMin = ((0, Fe.k)(this, Sn), new OQ("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), DQ.set(this, (0, Fe.k)(this, hn, void 0)), this._thinFilmThicknessTexture = ((0, Fe.k)(this, Gn), new XQ("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), ej.set(this, (0, Fe.k)(this, Fn, void 0)), this._thinFilmIor = ((0, Fe.k)(this, gn), new OQ("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Qj.set(this, (0, Fe.k)(this, tn, void 0)), this._ambientOcclusionTexture = ((0, Fe.k)(this, Bn), new XQ("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ee.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, jj.set(this, (0, Fe.k)(this, zn, 1)), lj.set(this, ((0, Fe.k)(this, Ln), (0, Fe.k)(this, Tn, 1))), Mj.set(this, ((0, Fe.k)(this, Un), (0, Fe.k)(this, qn, !1))), aj.set(this, ((0, Fe.k)(this, Jn), (0, Fe.k)(this, Wn, !1))), Rj.set(this, ((0, Fe.k)(this, Cn), (0, Fe.k)(this, yn, .4))), nj.set(this, ((0, Fe.k)(this, In), (0, Fe.k)(this, Hn, !1))), Yj.set(this, ((0, Fe.k)(this, sn), (0, Fe.k)(this, bn, !1))), rj.set(this, ((0, Fe.k)(this, dn), (0, Fe.k)(this, kn, !1))), oj.set(this, ((0, Fe.k)(this, On), (0, Fe.k)(this, Xn, !1))), Kj.set(this, ((0, Fe.k)(this, xn), (0, Fe.k)(this, En, !1))), ij.set(this, ((0, Fe.k)(this, Vn), (0, Fe.k)(this, un, .05))), Aj.set(this, ((0, Fe.k)(this, Zn), (0, Fe.k)(this, Dn, !1))), wj.set(this, ((0, Fe.k)(this, eY), (0, Fe.k)(this, QY, !1))), fj.set(this, ((0, Fe.k)(this, jY), (0, Fe.k)(this, lY, 4))), Nj.set(this, ((0, Fe.k)(this, MY), (0, Fe.k)(this, aY, !1))), Pj.set(this, ((0, Fe.k)(this, RY), (0, Fe.k)(this, nY, !1))), mj.set(this, ((0, Fe.k)(this, YY), (0, Fe.k)(this, rY, !1))), pj.set(this, ((0, Fe.k)(this, oY), (0, Fe.k)(this, KY, !1))), cj.set(this, ((0, Fe.k)(this, iY), (0, Fe.k)(this, AY, !1))), vj.set(this, ((0, Fe.k)(this, wY), (0, Fe.k)(this, fY, null))), Sj.set(this, ((0, Fe.k)(this, NY), (0, Fe.k)(this, PY, !1))), hj.set(this, ((0, Fe.k)(this, mY), (0, Fe.k)(this, pY, !1))), Gj.set(this, ((0, Fe.k)(this, cY), (0, Fe.k)(this, vY, !0))), Fj.set(this, ((0, Fe.k)(this, SY), (0, Fe.k)(this, hY, !0))), gj.set(this, ((0, Fe.k)(this, GY), (0, Fe.k)(this, FY, !1))), tj.set(this, ((0, Fe.k)(this, gY), (0, Fe.k)(this, tY, !1))), this._lightingInfos = ((0, Fe.k)(this, BY), new ye.u(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = ae.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new Be.i(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Bj.set(this, (0, Fe.k)(this, zY, 0)), this.debugLimit = ((0, Fe.k)(this, LY), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = ae.b.MATERIAL_OPAQUE, this.yE() && !this.yE()?.Dw().isWebGPU && this.yE().Dw().Lf < 2 && te.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ee._noiseTextures[this.yE().uniqueId] || (ee._noiseTextures[this.yE().uniqueId] = new ze.d(GQ.f.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.yE(), !1, !0, 1), this.yE().sE.addOnce((() => {
              ee._noiseTextures[this.yE().uniqueId]?.dispose(), delete ee._noiseTextures[this.yE().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), Ve.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), Ve.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = We(this.yE()), this._environmentFuzzBRDFTexture = Je(this.yE()), this.prePassConfiguration = new ke.b, this._propertyList = {};
            for (const ee of Object.getOwnPropertyNames(this)) {
              const Qe = this[ee];
              Qe instanceof OQ && (this._propertyList[ee] = Qe)
            }
            Object.keys(this._propertyList).forEach((ee => {
              const Qe = this._propertyList[ee];
              let je = this._uniformsList[Qe.targetUniformName];
              je ? je.numComponents !== Qe.targetUniformComponentNum ? te.d.Error(`Uniform ${Qe.targetUniformName} already exists of size ${je.numComponents}, but trying to set it to ${Qe.targetUniformComponentNum}.`) : je.requiredDefine !== Qe.requiredDefine && (je.requiredDefine = void 0) : (je = new kQ(Qe.targetUniformName, Qe.targetUniformComponentNum), je.requiredDefine = Qe.requiredDefine, this._uniformsList[Qe.targetUniformName] = je), "" === je.firstLinkedKey && (je.firstLinkedKey = Qe.name), je.linkedProperties[Qe.name] = Qe
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ee of Object.getOwnPropertyNames(this)) {
              const Qe = this[ee];
              Qe instanceof XQ && (this._samplersList[ee] = Qe)
            }
            for (const ee in this._samplersList) {
              const Qe = this._samplersList[ee].textureDefine;
              this._samplerDefines[Qe] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Qe + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Qe + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(Ve.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(Ve.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(ee) {
            this._transparencyMode !== ee && (this._transparencyMode = ee, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== ae.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(ee) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(ee)
          }
          clone(Qe) {
            let je = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const Me = hQ.c.Clone((() => new ee(Qe, this.yE())), this, {
              cloneTexturesOnlyOnce: je
            });
            return Me.id = Qe, Me.name = Qe, this.stencil.copyTo(Me.stencil), this._clonePlugins(Me, le), Me
          }
          serialize() {
            const ee = super.serialize();
            return ee.customType = "BABYLON.OpenPBRMaterial", ee
          }
          static Parse(Qe, je, le) {
            const Me = hQ.c.Parse((() => new ee(Qe.name, je)), Qe, je, le);
            return Qe.stencil && Me.stencil.parse(Qe.stencil, je, le), ae.b._ParsePlugins(Qe, Me, je, le), Me
          }
          forceCompilation(ee, Qe, je) {
            const le = {
              clipPlane: !1,
              useInstances: !1,
              ...je
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const je = new VQ({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                Me = this._prepareEffect(ee, ee, je, void 0, void 0, le.useInstances, le.clipPlane);
              this._onEffectCreatedObservable && (bQ.effect = Me, bQ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(bQ)), Me.isReady() ? Qe && Qe(this) : Me.onCompileObservable.add((() => {
                Qe && Qe(this)
              }))
            })()
          }
          isReadyForSubMesh(Qe, je, le) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const Me = je._drawWrapper;
            if (Me.effect && this.isFrozen && Me._wasPreviouslyReady && Me._wasPreviouslyUsingInstances === le) return !0;
            je.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), je.materialDefines = new VQ({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const ae = je.materialDefines;
            if (this._isReadyForSubMesh(je)) return !0;
            const Re = this.yE(),
              ne = Re.Dw();
            if (ae._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Re.texturesEnabled)) {
              for (const ee in this._samplersList) {
                const Qe = this._samplersList[ee];
                if (Qe.value && !Qe.value.isReadyOrNotBlocking()) return !1
              }
              const Qe = this._getRadianceTexture();
              if (Qe && Ve.e.ReflectionTextureEnabled) {
                if (!Qe.isReadyOrNotBlocking()) return !1;
                if (Qe.irradianceTexture) {
                  if (!Qe.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Qe.sphericalPolynomial && Qe.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && Ve.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && Ve.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && Ve.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ee._noiseTextures[Re.uniqueId] && !ee._noiseTextures[Re.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = ae, this._eventInfo.subMesh = je, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (ae._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (ae.AREALIGHTUSED)
              for (let ee = 0; ee < Qe.lightSources.length; ee++)
                if (!Qe.lightSources[ee]._isReady()) return !1;
            if (ne.getCaps().standardDerivatives || Qe.isVerticesDataPresent(Ie.m.NormalKind) || (Qe.createNormals(!0), te.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Qe.name)), !(0, Ze.c)(Re, Qe, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const Ye = je.effect,
              re = ae._areLightsDisposed,
              oe = this._prepareEffect(Qe, je.getRenderingMesh(), ae, this.onCompiled, this.onError, le, null);
            let Ke = !1;
            if (oe)
              if (this._onEffectCreatedObservable && (bQ.effect = oe, bQ.subMesh = je, this._onEffectCreatedObservable.notifyObservers(bQ)), this.allowShaderHotSwapping && Ye && !oe.isReady()) {
                if (ae.markAsUnprocessed(), Ke = this.isFrozen, re) return ae._areLightsDisposed = !0, !1
              } else Re.resetCachedMaterial(), je.setEffect(oe, ae, this._materialContext);
            return !(!je.effect || !je.effect.isReady()) && (ae._renderId = Re.getRenderId(), Me._wasPreviouslyReady = !Ke, Me._wasPreviouslyUsingInstances = !!le, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ee = this._uniformBuffer;
            ee.addUniform("vTangentSpaceParams", 2), ee.addUniform("vLightingIntensity", 4), ee.addUniform("pointSize", 1), ee.addUniform("vDebugMode", 2), ee.addUniform("renderTargetSize", 2), ee.addUniform("cameraInfo", 4), ee.addUniform("vTextureRepetitionHexTilingParams", 4), ee.addUniform("backgroundRefractionMatrix", 16), ee.addUniform("vBackgroundRefractionInfos", 3), (0, Ze.bb)(ee, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Qe => {
              ee.addUniform(Qe.name, Qe.numComponents)
            })), Object.values(this._samplersList).forEach((Qe => {
              ee.addUniform(Qe.samplerInfoName, 2), ee.addUniform(Qe.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ee, Qe, je, le) {
            if (0 === this.geometryThickness) ee.updateFloat("vGeometryThickness", 0);
            else {
              le.getRenderingMesh().getWorldMatrix().decompose(ye.m.Qf[0]);
              const Qe = Math.max(Math.abs(ye.m.Qf[0].x), Math.abs(ye.m.Qf[0].y), Math.abs(ye.m.Qf[0].z));
              ee.updateFloat("vGeometryThickness", this.geometryThickness * Qe)
            }
          }
          bindForSubMesh(Qe, je, le) {
            const Me = this.yE(),
              ae = le.materialDefines;
            if (!ae) return;
            const Re = le.effect;
            if (!Re) return;
            this._activeEffect = Re, je.getMeshUniformBuffer().bindToEffect(Re, "Mesh"), je.transferToEffect(Qe);
            const ne = Me.Dw();
            this._uniformBuffer.bindToEffect(Re, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Me, je, Qe, this.isFrozen), AQ.b.Bind(ne.currentRenderPassId, this._activeEffect, je, Qe, this);
            const Ye = Me.activeCamera;
            Ye ? this._uniformBuffer.updateFloat4("cameraInfo", Ye.minZ, Ye.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const re = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", re[0], re[1], re[2], re[3]), this._eventInfo.subMesh = le, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), ae.OBJECTSPACE_NORMALMAP && (Qe.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const oe = this._mustRebind(Me, Re, le, je.visibility),
              Ke = ne._features.needToAlwaysBindUniformBuffers;
            (0, Ze.d)(je, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, KQ.d)(this._activeEffect, this._vertexPullingMetadata);
            const ie = this._uniformBuffer;
            if (oe) {
              this.bindViewProjection(Re);
              const Qe = this._getRadianceTexture();
              if (!ie.useUbo || !this.isFrozen || !ie.isSync || le._drawWrapper._forceRebindOnNextCall) {
                if (Me.texturesEnabled) {
                  for (const ee in this._samplersList) {
                    const Qe = this._samplersList[ee];
                    Qe.value && (ie.updateFloat2(Qe.samplerInfoName, Qe.value.coordinatesIndex, Qe.value.level), (0, Ze.s)(Qe.value, ie, Qe.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (Me._mirroredCameraPosition ? ie.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ie.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, Ze.i)(Me, ae, ie, Oe.d.White(), Qe, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && ie.updateFloat("pointSize", this.pointSize);
                const ee = this._uniformsArray;
                for (let Qe = 0, je = ee.length; Qe < je; Qe++) {
                  const je = ee[Qe];
                  (void 0 === je.requiredDefine || ae[je.requiredDefine]) && (4 === je.numComponents ? (je.populateVectorFromLinkedProperties(ye.m.Vector4[0]), ie.updateVector4(je.name, ye.m.Vector4[0])) : 3 === je.numComponents ? (je.populateVectorFromLinkedProperties(ye.m.Qf[0]), ie.updateVector3(je.name, ye.m.Qf[0])) : 2 === je.numComponents ? (je.populateVectorFromLinkedProperties(ye.m.Vector2[0]), ie.updateFloat2(je.name, ye.m.Vector2[0].x, ye.m.Vector2[0].y)) : 1 === je.numComponents && ie.updateFloat(je.name, je.linkedProperties[je.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * Me.environmentIntensity, this._lightingInfos.w = 1, ie.updateVector4("vLightingIntensity", this._lightingInfos), ie.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (Me.texturesEnabled) {
                for (const ee in this._samplersList) {
                  const Qe = this._samplersList[ee];
                  Qe.value && ie.setTexture(Qe.samplerName, Qe.value)
                }
                if ((0, Ze.j)(Me, ae, ie, Qe, this.realTimeFiltering), ae.ENVIRONMENTBRDF && ie.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), ae.FUZZENVIRONMENTBRDF && ie.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), ae.REFRACTED_BACKGROUND && (ie.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), ie.Zje("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), ye.m.Qf[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), ie.updateVector3("vBackgroundRefractionInfos", ye.m.Qf[1])), (ae.ANISOTROPIC || ae.FUZZ || ae.REFRACTED_BACKGROUND || ae.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && ie.setTexture("blueNoiseSampler", ee._noiseTextures[this.yE().uniqueId]), ae.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ee = this.sssIrradianceTexture.getSize().width,
                    Qe = this.sssIrradianceTexture.getSize().height;
                  ie.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), ie.setTexture("sceneDepthSampler", this.sssDepthTexture), ie.updateFloat2("renderTargetSize", ee, Qe)
                }
              }
              this.yE().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(je) && this.yE().depthPeelingRenderer.bind(Re), this._eventInfo.subMesh = le, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, oQ.h)(this._activeEffect, this, Me), this.bindEyePosition(Re)
            } else Ke && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, Me, Me.Dw(), le), !oe && this.isFrozen && !Ke || !Me.lightsEnabled || this._disableLighting || (0, Ze.l)(Me, je, this._activeEffect, ae, this._maxSimultaneousLights), !oe && this.isFrozen || (this.bindView(Re), (0, Ze.f)(Me, je, this._activeEffect, !0), ae.NUM_MORPH_INFLUENCERS && (0, Ze.q)(je, this._activeEffect), ae.BAKED_VERTEX_ANIMATION_TEXTURE && je.bakedVertexAnimationManager?.bind(Re, ae.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, Ze.m)(ae, this._activeEffect, Me)), this._afterBind(je, this._activeEffect, le), ie.update()
          }
          getAnimatables() {
            const ee = super.getAnimatables();
            for (const Qe in this._samplersList) {
              const je = this._samplersList[Qe];
              je.value && je.value.animations && je.value.animations.length > 0 && ee.push(je.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ee.push(this._radianceTexture), ee
          }
          getActiveTextures() {
            const ee = super.getActiveTextures();
            for (const Qe in this._samplersList) {
              const je = this._samplersList[Qe];
              je.value && ee.push(je.value)
            }
            return this._radianceTexture && ee.push(this._radianceTexture), ee
          }
          hasTexture(ee) {
            if (super.hasTexture(ee)) return !0;
            for (const Qe in this._samplersList) {
              if (this._samplersList[Qe].value === ee) return !0
            }
            return this._radianceTexture === ee
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ee, Qe) {
            if (this._breakShaderLoadedCheck = !0, Qe) {
              this._environmentBRDFTexture && this.yE().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.yE().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ee in this._samplersList) {
                const Qe = this._samplersList[ee];
                Qe.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ee, Qe)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.yE().environmentTexture
          }
          _prepareEffect(Qe, je, le) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Qe, je, le, Re, ne), !le.isDirty) return null;
            le.markAsProcessed();
            const Ye = this.yE().Dw(),
              re = new ue.c;
            let oe = 0;
            le.USESPHERICALINVERTEX && re.addFallback(oe++, "USESPHERICALINVERTEX"), le.FOG && re.addFallback(oe, "FOG"), le.SPECULARAA && re.addFallback(oe, "SPECULARAA"), le.POINTSIZE && re.addFallback(oe, "POINTSIZE"), le.LOGARITHMICDEPTH && re.addFallback(oe, "LOGARITHMICDEPTH"), le.PARALLAX && re.addFallback(oe, "PARALLAX"), le.PARALLAX_RHS && re.addFallback(oe, "PARALLAX_RHS"), le.PARALLAXOCCLUSION && re.addFallback(oe++, "PARALLAXOCCLUSION"), le.ENVIRONMENTBRDF && re.addFallback(oe++, "ENVIRONMENTBRDF"), le.TANGENT && re.addFallback(oe++, "TANGENT"), oe = (0, Ze.w)(le, re, this._maxSimultaneousLights, oe), le.SPECULARTERM && re.addFallback(oe++, "SPECULARTERM"), le.USESPHERICALFROMREFLECTIONMAP && re.addFallback(oe++, "USESPHERICALFROMREFLECTIONMAP"), le.USEIRRADIANCEMAP && re.addFallback(oe++, "USEIRRADIANCEMAP"), le.NORMAL && re.addFallback(oe++, "NORMAL"), le.VERTEXCOLOR && re.addFallback(oe++, "VERTEXCOLOR"), le.MORPHTARGETS && re.addFallback(oe++, "MORPHTARGETS"), le.MULTIVIEW && re.addFallback(0, "MULTIVIEW");
            const Ke = [Ie.m.PositionKind];
            le.NORMAL && Ke.push(Ie.m.NormalKind), le.TANGENT && Ke.push(Ie.m.TangentKind);
            for (let ee = 1; ee <= 6; ++ee) le["UV" + ee] && Ke.push(`uv${1===ee?"":ee}`);
            le.VERTEXCOLOR && Ke.push(Ie.m.ColorKind), (0, Ze.A)(Ke, Qe, le, re), (0, Ze.B)(Ke, le), (0, Ze.D)(Ke, Qe, le), (0, Ze.z)(Ke, Qe, le);
            let ie = "openpbr";
            const Ae = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ee in this._uniformsList) Ae.push(ee);
            const we = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            le.FUZZENVIRONMENTBRDF && we.push("environmentFuzzBrdfSampler"), le.REFRACTED_BACKGROUND && we.push("backgroundRefractionSampler"), (le.ANISOTROPIC || le.FUZZ || le.REFRACTED_BACKGROUND || le.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && we.push("blueNoiseSampler"), le.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (we.push("sceneIrradianceSampler"), we.push("sceneDepthSampler"));
            for (const ee in this._samplersList) {
              const Qe = this._samplersList[ee];
              we.push(Qe.samplerName), Ae.push(Qe.samplerInfoName), Ae.push(Qe.samplerMatrixName)
            }(0, Ze.fb)(Ae, we, !0);
            const fe = ["Material", "Scene", "Mesh"],
              Ne = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: le.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = re, this._eventInfo.fallbackRank = oe, this._eventInfo.defines = le, this._eventInfo.uniforms = Ae, this._eventInfo.attributes = Ke, this._eventInfo.samplers = we, this._eventInfo.uniformBuffersNames = fe, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Qe, this._eventInfo.indexParameters = Ne, this._callbackPluginEventGeneric(128, this._eventInfo), AQ.b.AddUniformsAndSamplers(Ae, we), ke.b.AddUniforms(Ae), ke.b.AddSamplers(we), (0, oQ.d)(Ae), this._useVertexPulling) {
              const ee = je?.geometry;
              ee && (this._vertexPullingMetadata = (0, KQ.f)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Qe) => {
                Ae.push(`vp_${Qe}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            xe.c && (xe.c.PrepareUniforms(Ae, le), xe.c.PrepareSamplers(we, le)), (0, Ze.ib)({
              uniformsNames: Ae,
              uniformBuffersNames: fe,
              samplers: we,
              defines: le,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Pe = {};
            this.customShaderNameResolve && (ie = this.customShaderNameResolve(ie, Ae, fe, we, le, Ke, Pe));
            const me = le.toString(),
              pe = Ye.createEffect(ie, {
                attributes: Ke,
                uniformsNames: Ae,
                uniformBuffersNames: fe,
                samplers: we,
                defines: me,
                fallbacks: re,
                onCompiled: Me,
                onError: ae,
                indexParameters: Ne,
                processFinalCode: Pe.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: le.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, Ye);
            return this._eventInfo.customCode = void 0, pe
          }
          _prepareDefines(Qe, je, le) {
            let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const ne = je.hasThinInstances,
              Ye = this.yE(),
              re = Ye.Dw();
            (0, Ze.Q)(Ye, Qe, le, !0, this._maxSimultaneousLights, this._disableLighting), le._needNormals = !0, (0, Ze.X)(Ye, le);
            const oe = this.needAlphaBlendingForMesh(Qe) && this.yE().useOrderIndependentTransparency;
            if ((0, Ze.ab)(Ye, le, this.canRenderToMRT && !oe), (0, Ze._)(Ye, le, oe), AQ.b.PrepareDefines(re.currentRenderPassId, Qe, le), le._areTexturesDirty) {
              le._needUVs = !1;
              for (let ee = 1; ee <= 6; ++ee) le["MAINUV" + ee] = !1;
              if (Ye.texturesEnabled) {
                for (const je in this._samplersList) {
                  const ee = this._samplersList[je];
                  ee.value ? ((0, Ze.R)(ee.value, le, ee.textureDefine), le[ee.textureDefine + "_GAMMA"] = ee.value.gammaSpace) : le[ee.textureDefine] = !1
                }
                const ee = this._getRadianceTexture(),
                  Qe = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || re.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, Ze.O)(Ye, ee, le, this.realTimeFiltering, this.realTimeFilteringQuality, !Qe), this._baseMetalnessTexture && (le.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), le.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, le.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, le.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, le.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, le.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, le.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, le.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, le.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, le.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, le.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, le.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && Ve.e.DiffuseTextureEnabled ? (le.PARALLAX = !0, le.PARALLAX_RHS = Ye.useRightHandedSystem, le.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : le.PARALLAX = !1, le.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (le.PARALLAX = !1, le.PARALLAX_RHS = !1, le.PARALLAXOCCLUSION = !1, le.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && Ve.e.ReflectionTextureEnabled ? (le.ENVIRONMENTBRDF = !0, le.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (le.ENVIRONMENTBRDF = !1, le.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? le.FUZZENVIRONMENTBRDF = !0 : le.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  le.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && Ve.e.RefractionTextureEnabled, le.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, le.REFRACTED_LIGHTS = !0;
                  const ee = this._getRadianceTexture();
                  ee ? (le.REFRACTED_ENVIRONMENT = Ve.e.RefractionTextureEnabled, le.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.yE().useRightHandedSystem ? !ee.invertZ : ee.invertZ, le.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ee.isCube && ee.boundingBoxSize) : le.REFRACTED_ENVIRONMENT = !1
                } else le.REFRACTED_BACKGROUND = !1, le.REFRACTED_LIGHTS = !1, le.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? le.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : le.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === ae.b.LIGHTFALLOFF_STANDARD ? (le.USEPHYSICALLIGHTFALLOFF = !1, le.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ae.b.LIGHTFALLOFF_GLTF ? (le.USEPHYSICALLIGHTFALLOFF = !1, le.USEGLTFLIGHTFALLOFF = !0) : (le.USEPHYSICALLIGHTFALLOFF = !0, le.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? le.TWOSIDEDLIGHTING = !0 : le.TWOSIDEDLIGHTING = !1, le.MIRRORED = !!Ye._mirroredCameraPosition, le.SPECULARAA = re.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(le._areTexturesDirty || le._areMiscDirty) && (le.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, le.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, le.ALPHABLEND = this.needAlphaBlendingForMesh(Qe)), le._areTexturesDirty && (le.TEXTURE_REPETITION_MODE = re.version > 1 || re.isWebGPU ? this.textureRepetitionMode : 0), le._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(le), le.FORCENORMALFORWARD = this._forceNormalForward, le.RADIANCEOCCLUSION = this._useRadianceOcclusion, le.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ee._noiseTextures[Ye.uniqueId] && Ve.e.ReflectionTextureEnabled ? (le.ANISOTROPIC = !0, Qe.isVerticesDataPresent(Ie.m.TangentKind) || (le._needUVs = !0, le.MAINUV1 = !0), this._useGltfStyleAnisotropy && (le.USE_GLTF_STYLE_ANISOTROPY = !0), le.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, le.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (le.ANISOTROPIC = !1, le.USE_GLTF_STYLE_ANISOTROPY = !1, le.ANISOTROPIC_BASE = !1, le.ANISOTROPIC_COAT = !1), le.THIN_FILM = this.thinFilmWeight > 0, le.IRIDESCENCE = this.thinFilmWeight > 0, le.DISPERSION = this.transmissionDispersionScale > 0, le.SCATTERING = this.hasScattering;
            if (le.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, le.TRANSMISSION_SLAB = this.transmissionWeight > 0, le.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, le.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !le.PREPASS && (le.SUBSURFACE_SLAB || le.TRANSMISSION_SLAB_VOLUME)) {
              let ee = !1;
              if (!this.sssIrradianceTexture && Ye.geometryBufferRenderer) {
                const Qe = Ye.geometryBufferRenderer.getTextureIndex(HQ.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = Ye.geometryBufferRenderer.getGBuffer().textures[Qe], ee = !0
              }
              if (!this.sssDepthTexture && Ye.geometryBufferRenderer) {
                const Qe = Ye.geometryBufferRenderer.getTextureIndex(HQ.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = Ye.geometryBufferRenderer.getGBuffer().textures[Qe], ee = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (le.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ee && (le.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            le.FUZZ = this.fuzzWeight > 0 && Ve.e.ReflectionTextureEnabled, le.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, le.FUZZ ? (Qe.isVerticesDataPresent(Ie.m.TangentKind) || (le._needUVs = !0, le.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Je(this.yE()), le.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, le.FUZZENVIRONMENTBRDF = !1, le.FUZZ_IBL_SAMPLES = 0), le._areMiscDirty && ((0, Ze.V)(Qe, Ye, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Qe), le, this._applyDecalMapAfterDetailMap, this._useVertexPulling, je, this._isVertexOutputInvariant), le.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Qe.isVerticesDataPresent(Ie.m.NormalKind), le.DEBUGMODE = this._debugMode), (0, Ze.N)(Ye, re, this, le, !!Me, Re, ne), this._eventInfo.defines = le, this._eventInfo.mesh = Qe, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, Ze.L)(Qe, le, !0, !0, !0, this._transparencyMode !== ae.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Qe = new WeakMap, le = new WeakMap, Me = new WeakMap, Re = new WeakMap, ne = new WeakMap, Ye = new WeakMap, re = new WeakMap, oe = new WeakMap, Ke = new WeakMap, ie = new WeakMap, Ae = new WeakMap, we = new WeakMap, fe = new WeakMap, Ne = new WeakMap, Pe = new WeakMap, me = new WeakMap, pe = new WeakMap, ce = new WeakMap, ve = new WeakMap, Se = new WeakMap, he = new WeakMap, Ge = new WeakMap, Le = new WeakMap, Te = new WeakMap, Ue = new WeakMap, qe = new WeakMap, Ce = new WeakMap, He = new WeakMap, se = new WeakMap, be = new WeakMap, de = new WeakMap, Xe = new WeakMap, Ee = new WeakMap, De = new WeakMap, eQ = new WeakMap, QQ = new WeakMap, jQ = new WeakMap, lQ = new WeakMap, MQ = new WeakMap, aQ = new WeakMap, RQ = new WeakMap, nQ = new WeakMap, YQ = new WeakMap, rQ = new WeakMap, wQ = new WeakMap, fQ = new WeakMap, NQ = new WeakMap, PQ = new WeakMap, mQ = new WeakMap, pQ = new WeakMap, cQ = new WeakMap, vQ = new WeakMap, SQ = new WeakMap, FQ = new WeakMap, gQ = new WeakMap, tQ = new WeakMap, BQ = new WeakMap, zQ = new WeakMap, LQ = new WeakMap, TQ = new WeakMap, UQ = new WeakMap, qQ = new WeakMap, JQ = new WeakMap, WQ = new WeakMap, CQ = new WeakMap, yQ = new WeakMap, IQ = new WeakMap, sQ = new WeakMap, dQ = new WeakMap, xQ = new WeakMap, EQ = new WeakMap, ZQ = new WeakMap, DQ = new WeakMap, ej = new WeakMap, Qj = new WeakMap, jj = new WeakMap, lj = new WeakMap, Mj = new WeakMap, aj = new WeakMap, Rj = new WeakMap, nj = new WeakMap, Yj = new WeakMap, rj = new WeakMap, oj = new WeakMap, Kj = new WeakMap, ij = new WeakMap, Aj = new WeakMap, wj = new WeakMap, fj = new WeakMap, Nj = new WeakMap, Pj = new WeakMap, mj = new WeakMap, pj = new WeakMap, cj = new WeakMap, vj = new WeakMap, Sj = new WeakMap, hj = new WeakMap, Gj = new WeakMap, Fj = new WeakMap, gj = new WeakMap, tj = new WeakMap, Bj = new WeakMap, (() => {
          const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(LM[Symbol.metadata] ?? null) : void 0;
          zj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Lj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Uj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], qj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Jj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Wj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Cj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], yj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ij = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Hj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], sj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], bj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], dj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], kj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Oj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Xj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], xj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ej = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Vj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], uj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Zj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Dj = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], el = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ql = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], jl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], ll = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ml = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], al = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Rl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], nl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Yl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], rl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], ol = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Kl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], il = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Al = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], wl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], fl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Nl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Pl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], ml = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], pl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], cl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], vl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Sl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], hl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Gl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Fl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], gl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], tl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Bl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], zl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ll = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Tl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ul = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], ql = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Jl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Wl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Cl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], yl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Il = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Hl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], sl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], bl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], dl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], kl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Ol = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Xl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], xl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], El = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Vl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], ul = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Zl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], Dl = [(0, ge.b)("_markAllSubMeshesAsTexturesDirty")], eM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], QM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], jM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], lM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], MM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], aM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], RM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], nM = [(0, ge.J)()], YM = [(0, ge.J)()], rM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], oM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], KM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], iM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], AM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsLightsDirty")], wM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], fM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsLightsDirty")], NM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], PM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], mM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], pM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], cM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], vM = [(0, ge.d)("_markAllSubMeshesAsTexturesDirty")], SM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], hM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], GM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], FM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], gM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], tM = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], BM = [(0, ge.d)("_markAllSubMeshesAsMiscDirty")], zM = [(0, ge.J)()], (0, Fe.h)(ee, null, zj, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseWeight" in ee,
              get: ee => ee.baseWeight,
              set: (ee, Qe) => {
                ee.baseWeight = Qe
              }
            },
            metadata: Qe
          }, UM, qM), (0, Fe.h)(ee, null, Lj, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseWeightTexture" in ee,
              get: ee => ee.baseWeightTexture,
              set: (ee, Qe) => {
                ee.baseWeightTexture = Qe
              }
            },
            metadata: Qe
          }, JM, WM), (0, Fe.h)(ee, null, Tj, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseColor" in ee,
              get: ee => ee.baseColor,
              set: (ee, Qe) => {
                ee.baseColor = Qe
              }
            },
            metadata: Qe
          }, CM, yM), (0, Fe.h)(ee, null, Uj, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseColorTexture" in ee,
              get: ee => ee.baseColorTexture,
              set: (ee, Qe) => {
                ee.baseColorTexture = Qe
              }
            },
            metadata: Qe
          }, IM, HM), (0, Fe.h)(ee, null, qj, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseDiffuseRoughness" in ee,
              get: ee => ee.baseDiffuseRoughness,
              set: (ee, Qe) => {
                ee.baseDiffuseRoughness = Qe
              }
            },
            metadata: Qe
          }, sM, bM), (0, Fe.h)(ee, null, Jj, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseDiffuseRoughnessTexture" in ee,
              get: ee => ee.baseDiffuseRoughnessTexture,
              set: (ee, Qe) => {
                ee.baseDiffuseRoughnessTexture = Qe
              }
            },
            metadata: Qe
          }, dM, kM), (0, Fe.h)(ee, null, Wj, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseMetalness" in ee,
              get: ee => ee.baseMetalness,
              set: (ee, Qe) => {
                ee.baseMetalness = Qe
              }
            },
            metadata: Qe
          }, OM, XM), (0, Fe.h)(ee, null, Cj, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseMetalnessTexture" in ee,
              get: ee => ee.baseMetalnessTexture,
              set: (ee, Qe) => {
                ee.baseMetalnessTexture = Qe
              }
            },
            metadata: Qe
          }, xM, EM), (0, Fe.h)(ee, null, yj, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularWeight" in ee,
              get: ee => ee.specularWeight,
              set: (ee, Qe) => {
                ee.specularWeight = Qe
              }
            },
            metadata: Qe
          }, VM, uM), (0, Fe.h)(ee, null, Ij, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularWeightTexture" in ee,
              get: ee => ee.specularWeightTexture,
              set: (ee, Qe) => {
                ee.specularWeightTexture = Qe
              }
            },
            metadata: Qe
          }, ZM, DM), (0, Fe.h)(ee, null, Hj, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularColor" in ee,
              get: ee => ee.specularColor,
              set: (ee, Qe) => {
                ee.specularColor = Qe
              }
            },
            metadata: Qe
          }, ea, Qa), (0, Fe.h)(ee, null, sj, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularColorTexture" in ee,
              get: ee => ee.specularColorTexture,
              set: (ee, Qe) => {
                ee.specularColorTexture = Qe
              }
            },
            metadata: Qe
          }, ja, la), (0, Fe.h)(ee, null, bj, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughness" in ee,
              get: ee => ee.specularRoughness,
              set: (ee, Qe) => {
                ee.specularRoughness = Qe
              }
            },
            metadata: Qe
          }, Ma, aa), (0, Fe.h)(ee, null, dj, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughnessTexture" in ee,
              get: ee => ee.specularRoughnessTexture,
              set: (ee, Qe) => {
                ee.specularRoughnessTexture = Qe
              }
            },
            metadata: Qe
          }, Ra, na), (0, Fe.h)(ee, null, kj, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughnessAnisotropy" in ee,
              get: ee => ee.specularRoughnessAnisotropy,
              set: (ee, Qe) => {
                ee.specularRoughnessAnisotropy = Qe
              }
            },
            metadata: Qe
          }, Ya, ra), (0, Fe.h)(ee, null, Oj, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughnessAnisotropyTexture" in ee,
              get: ee => ee.specularRoughnessAnisotropyTexture,
              set: (ee, Qe) => {
                ee.specularRoughnessAnisotropyTexture = Qe
              }
            },
            metadata: Qe
          }, oa, Ka), (0, Fe.h)(ee, null, Xj, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularIor" in ee,
              get: ee => ee.specularIor,
              set: (ee, Qe) => {
                ee.specularIor = Qe
              }
            },
            metadata: Qe
          }, ia, Aa), (0, Fe.h)(ee, null, xj, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionWeight" in ee,
              get: ee => ee.transmissionWeight,
              set: (ee, Qe) => {
                ee.transmissionWeight = Qe
              }
            },
            metadata: Qe
          }, wa, fa), (0, Fe.h)(ee, null, Ej, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionWeightTexture" in ee,
              get: ee => ee.transmissionWeightTexture,
              set: (ee, Qe) => {
                ee.transmissionWeightTexture = Qe
              }
            },
            metadata: Qe
          }, Na, Pa), (0, Fe.h)(ee, null, Vj, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionColor" in ee,
              get: ee => ee.transmissionColor,
              set: (ee, Qe) => {
                ee.transmissionColor = Qe
              }
            },
            metadata: Qe
          }, ma, pa), (0, Fe.h)(ee, null, uj, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionColorTexture" in ee,
              get: ee => ee.transmissionColorTexture,
              set: (ee, Qe) => {
                ee.transmissionColorTexture = Qe
              }
            },
            metadata: Qe
          }, ca, va), (0, Fe.h)(ee, null, Zj, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDepth" in ee,
              get: ee => ee.transmissionDepth,
              set: (ee, Qe) => {
                ee.transmissionDepth = Qe
              }
            },
            metadata: Qe
          }, Sa, ha), (0, Fe.h)(ee, null, Dj, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDepthTexture" in ee,
              get: ee => ee.transmissionDepthTexture,
              set: (ee, Qe) => {
                ee.transmissionDepthTexture = Qe
              }
            },
            metadata: Qe
          }, Ga, Fa), (0, Fe.h)(ee, null, el, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionScatter" in ee,
              get: ee => ee.transmissionScatter,
              set: (ee, Qe) => {
                ee.transmissionScatter = Qe
              }
            },
            metadata: Qe
          }, ga, ta), (0, Fe.h)(ee, null, Ql, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionScatterTexture" in ee,
              get: ee => ee.transmissionScatterTexture,
              set: (ee, Qe) => {
                ee.transmissionScatterTexture = Qe
              }
            },
            metadata: Qe
          }, Ba, za), (0, Fe.h)(ee, null, jl, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionScatterAnisotropy" in ee,
              get: ee => ee.transmissionScatterAnisotropy,
              set: (ee, Qe) => {
                ee.transmissionScatterAnisotropy = Qe
              }
            },
            metadata: Qe
          }, La, Ta), (0, Fe.h)(ee, null, ll, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDispersionScale" in ee,
              get: ee => ee.transmissionDispersionScale,
              set: (ee, Qe) => {
                ee.transmissionDispersionScale = Qe
              }
            },
            metadata: Qe
          }, Ua, qa), (0, Fe.h)(ee, null, Ml, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDispersionScaleTexture" in ee,
              get: ee => ee.transmissionDispersionScaleTexture,
              set: (ee, Qe) => {
                ee.transmissionDispersionScaleTexture = Qe
              }
            },
            metadata: Qe
          }, Ja, Wa), (0, Fe.h)(ee, null, al, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDispersionAbbeNumber" in ee,
              get: ee => ee.transmissionDispersionAbbeNumber,
              set: (ee, Qe) => {
                ee.transmissionDispersionAbbeNumber = Qe
              }
            },
            metadata: Qe
          }, Ca, ya), (0, Fe.h)(ee, null, Rl, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceWeight" in ee,
              get: ee => ee.subsurfaceWeight,
              set: (ee, Qe) => {
                ee.subsurfaceWeight = Qe
              }
            },
            metadata: Qe
          }, Ia, Ha), (0, Fe.h)(ee, null, nl, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceWeightTexture" in ee,
              get: ee => ee.subsurfaceWeightTexture,
              set: (ee, Qe) => {
                ee.subsurfaceWeightTexture = Qe
              }
            },
            metadata: Qe
          }, sa, ba), (0, Fe.h)(ee, null, Yl, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceColor" in ee,
              get: ee => ee.subsurfaceColor,
              set: (ee, Qe) => {
                ee.subsurfaceColor = Qe
              }
            },
            metadata: Qe
          }, da, ka), (0, Fe.h)(ee, null, rl, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceColorTexture" in ee,
              get: ee => ee.subsurfaceColorTexture,
              set: (ee, Qe) => {
                ee.subsurfaceColorTexture = Qe
              }
            },
            metadata: Qe
          }, Oa, Xa), (0, Fe.h)(ee, null, ol, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceRadius" in ee,
              get: ee => ee.subsurfaceRadius,
              set: (ee, Qe) => {
                ee.subsurfaceRadius = Qe
              }
            },
            metadata: Qe
          }, xa, Ea), (0, Fe.h)(ee, null, Kl, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceRadiusScale" in ee,
              get: ee => ee.subsurfaceRadiusScale,
              set: (ee, Qe) => {
                ee.subsurfaceRadiusScale = Qe
              }
            },
            metadata: Qe
          }, Va, ua), (0, Fe.h)(ee, null, il, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceRadiusScaleTexture" in ee,
              get: ee => ee.subsurfaceRadiusScaleTexture,
              set: (ee, Qe) => {
                ee.subsurfaceRadiusScaleTexture = Qe
              }
            },
            metadata: Qe
          }, Za, Da), (0, Fe.h)(ee, null, Al, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceScatterAnisotropy" in ee,
              get: ee => ee.subsurfaceScatterAnisotropy,
              set: (ee, Qe) => {
                ee.subsurfaceScatterAnisotropy = Qe
              }
            },
            metadata: Qe
          }, eR, QR), (0, Fe.h)(ee, null, wl, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatWeight" in ee,
              get: ee => ee.coatWeight,
              set: (ee, Qe) => {
                ee.coatWeight = Qe
              }
            },
            metadata: Qe
          }, jR, lR), (0, Fe.h)(ee, null, fl, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatWeightTexture" in ee,
              get: ee => ee.coatWeightTexture,
              set: (ee, Qe) => {
                ee.coatWeightTexture = Qe
              }
            },
            metadata: Qe
          }, MR, aR), (0, Fe.h)(ee, null, Nl, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatColor" in ee,
              get: ee => ee.coatColor,
              set: (ee, Qe) => {
                ee.coatColor = Qe
              }
            },
            metadata: Qe
          }, RR, nR), (0, Fe.h)(ee, null, Pl, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatColorTexture" in ee,
              get: ee => ee.coatColorTexture,
              set: (ee, Qe) => {
                ee.coatColorTexture = Qe
              }
            },
            metadata: Qe
          }, YR, rR), (0, Fe.h)(ee, null, ml, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughness" in ee,
              get: ee => ee.coatRoughness,
              set: (ee, Qe) => {
                ee.coatRoughness = Qe
              }
            },
            metadata: Qe
          }, oR, KR), (0, Fe.h)(ee, null, pl, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughnessTexture" in ee,
              get: ee => ee.coatRoughnessTexture,
              set: (ee, Qe) => {
                ee.coatRoughnessTexture = Qe
              }
            },
            metadata: Qe
          }, iR, AR), (0, Fe.h)(ee, null, cl, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughnessAnisotropy" in ee,
              get: ee => ee.coatRoughnessAnisotropy,
              set: (ee, Qe) => {
                ee.coatRoughnessAnisotropy = Qe
              }
            },
            metadata: Qe
          }, wR, fR), (0, Fe.h)(ee, null, vl, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughnessAnisotropyTexture" in ee,
              get: ee => ee.coatRoughnessAnisotropyTexture,
              set: (ee, Qe) => {
                ee.coatRoughnessAnisotropyTexture = Qe
              }
            },
            metadata: Qe
          }, NR, PR), (0, Fe.h)(ee, null, Sl, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatIor" in ee,
              get: ee => ee.coatIor,
              set: (ee, Qe) => {
                ee.coatIor = Qe
              }
            },
            metadata: Qe
          }, mR, pR), (0, Fe.h)(ee, null, hl, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatDarkening" in ee,
              get: ee => ee.coatDarkening,
              set: (ee, Qe) => {
                ee.coatDarkening = Qe
              }
            },
            metadata: Qe
          }, cR, vR), (0, Fe.h)(ee, null, Gl, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatDarkeningTexture" in ee,
              get: ee => ee.coatDarkeningTexture,
              set: (ee, Qe) => {
                ee.coatDarkeningTexture = Qe
              }
            },
            metadata: Qe
          }, SR, hR), (0, Fe.h)(ee, null, Fl, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzWeight" in ee,
              get: ee => ee.fuzzWeight,
              set: (ee, Qe) => {
                ee.fuzzWeight = Qe
              }
            },
            metadata: Qe
          }, GR, FR), (0, Fe.h)(ee, null, gl, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzWeightTexture" in ee,
              get: ee => ee.fuzzWeightTexture,
              set: (ee, Qe) => {
                ee.fuzzWeightTexture = Qe
              }
            },
            metadata: Qe
          }, gR, tR), (0, Fe.h)(ee, null, tl, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzColor" in ee,
              get: ee => ee.fuzzColor,
              set: (ee, Qe) => {
                ee.fuzzColor = Qe
              }
            },
            metadata: Qe
          }, BR, zR), (0, Fe.h)(ee, null, Bl, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzColorTexture" in ee,
              get: ee => ee.fuzzColorTexture,
              set: (ee, Qe) => {
                ee.fuzzColorTexture = Qe
              }
            },
            metadata: Qe
          }, LR, TR), (0, Fe.h)(ee, null, zl, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzRoughness" in ee,
              get: ee => ee.fuzzRoughness,
              set: (ee, Qe) => {
                ee.fuzzRoughness = Qe
              }
            },
            metadata: Qe
          }, UR, qR), (0, Fe.h)(ee, null, Ll, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzRoughnessTexture" in ee,
              get: ee => ee.fuzzRoughnessTexture,
              set: (ee, Qe) => {
                ee.fuzzRoughnessTexture = Qe
              }
            },
            metadata: Qe
          }, JR, WR), (0, Fe.h)(ee, null, Tl, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryThinWalled" in ee,
              get: ee => ee.geometryThinWalled,
              set: (ee, Qe) => {
                ee.geometryThinWalled = Qe
              }
            },
            metadata: Qe
          }, CR, yR), (0, Fe.h)(ee, null, Ul, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryNormalTexture" in ee,
              get: ee => ee.geometryNormalTexture,
              set: (ee, Qe) => {
                ee.geometryNormalTexture = Qe
              }
            },
            metadata: Qe
          }, IR, HR), (0, Fe.h)(ee, null, ql, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryTangent" in ee,
              get: ee => ee.geometryTangent,
              set: (ee, Qe) => {
                ee.geometryTangent = Qe
              }
            },
            metadata: Qe
          }, sR, bR), (0, Fe.h)(ee, null, Jl, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryTangentTexture" in ee,
              get: ee => ee.geometryTangentTexture,
              set: (ee, Qe) => {
                ee.geometryTangentTexture = Qe
              }
            },
            metadata: Qe
          }, dR, kR), (0, Fe.h)(ee, null, Wl, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryCoatNormalTexture" in ee,
              get: ee => ee.geometryCoatNormalTexture,
              set: (ee, Qe) => {
                ee.geometryCoatNormalTexture = Qe
              }
            },
            metadata: Qe
          }, OR, XR), (0, Fe.h)(ee, null, Cl, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryCoatTangent" in ee,
              get: ee => ee.geometryCoatTangent,
              set: (ee, Qe) => {
                ee.geometryCoatTangent = Qe
              }
            },
            metadata: Qe
          }, xR, ER), (0, Fe.h)(ee, null, yl, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryCoatTangentTexture" in ee,
              get: ee => ee.geometryCoatTangentTexture,
              set: (ee, Qe) => {
                ee.geometryCoatTangentTexture = Qe
              }
            },
            metadata: Qe
          }, VR, uR), (0, Fe.h)(ee, null, Il, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryOpacity" in ee,
              get: ee => ee.geometryOpacity,
              set: (ee, Qe) => {
                ee.geometryOpacity = Qe
              }
            },
            metadata: Qe
          }, ZR, DR), (0, Fe.h)(ee, null, Hl, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryOpacityTexture" in ee,
              get: ee => ee.geometryOpacityTexture,
              set: (ee, Qe) => {
                ee.geometryOpacityTexture = Qe
              }
            },
            metadata: Qe
          }, en, Qn), (0, Fe.h)(ee, null, sl, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryThickness" in ee,
              get: ee => ee.geometryThickness,
              set: (ee, Qe) => {
                ee.geometryThickness = Qe
              }
            },
            metadata: Qe
          }, jn, Mn), (0, Fe.h)(ee, null, bl, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryThicknessTexture" in ee,
              get: ee => ee.geometryThicknessTexture,
              set: (ee, Qe) => {
                ee.geometryThicknessTexture = Qe
              }
            },
            metadata: Qe
          }, an, Rn), (0, Fe.h)(ee, null, dl, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissionLuminance" in ee,
              get: ee => ee.emissionLuminance,
              set: (ee, Qe) => {
                ee.emissionLuminance = Qe
              }
            },
            metadata: Qe
          }, nn, Yn), (0, Fe.h)(ee, null, kl, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissionColor" in ee,
              get: ee => ee.emissionColor,
              set: (ee, Qe) => {
                ee.emissionColor = Qe
              }
            },
            metadata: Qe
          }, rn, Kn), (0, Fe.h)(ee, null, Ol, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissionColorTexture" in ee,
              get: ee => ee.emissionColorTexture,
              set: (ee, Qe) => {
                ee.emissionColorTexture = Qe
              }
            },
            metadata: Qe
          }, An, wn), (0, Fe.h)(ee, null, Xl, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmWeight" in ee,
              get: ee => ee.thinFilmWeight,
              set: (ee, Qe) => {
                ee.thinFilmWeight = Qe
              }
            },
            metadata: Qe
          }, fn, Nn), (0, Fe.h)(ee, null, xl, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmWeightTexture" in ee,
              get: ee => ee.thinFilmWeightTexture,
              set: (ee, Qe) => {
                ee.thinFilmWeightTexture = Qe
              }
            },
            metadata: Qe
          }, Pn, mn), (0, Fe.h)(ee, null, El, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmThickness" in ee,
              get: ee => ee.thinFilmThickness,
              set: (ee, Qe) => {
                ee.thinFilmThickness = Qe
              }
            },
            metadata: Qe
          }, pn, cn), (0, Fe.h)(ee, null, Vl, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmThicknessMin" in ee,
              get: ee => ee.thinFilmThicknessMin,
              set: (ee, Qe) => {
                ee.thinFilmThicknessMin = Qe
              }
            },
            metadata: Qe
          }, vn, Sn), (0, Fe.h)(ee, null, ul, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmThicknessTexture" in ee,
              get: ee => ee.thinFilmThicknessTexture,
              set: (ee, Qe) => {
                ee.thinFilmThicknessTexture = Qe
              }
            },
            metadata: Qe
          }, hn, Gn), (0, Fe.h)(ee, null, Zl, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmIor" in ee,
              get: ee => ee.thinFilmIor,
              set: (ee, Qe) => {
                ee.thinFilmIor = Qe
              }
            },
            metadata: Qe
          }, Fn, gn), (0, Fe.h)(ee, null, Dl, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "ambientOcclusionTexture" in ee,
              get: ee => ee.ambientOcclusionTexture,
              set: (ee, Qe) => {
                ee.ambientOcclusionTexture = Qe
              }
            },
            metadata: Qe
          }, tn, Bn), (0, Fe.h)(ee, null, eM, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ee => "directIntensity" in ee,
              get: ee => ee.directIntensity,
              set: (ee, Qe) => {
                ee.directIntensity = Qe
              }
            },
            metadata: Qe
          }, zn, Ln), (0, Fe.h)(ee, null, QM, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ee => "environmentIntensity" in ee,
              get: ee => ee.environmentIntensity,
              set: (ee, Qe) => {
                ee.environmentIntensity = Qe
              }
            },
            metadata: Qe
          }, Tn, Un), (0, Fe.h)(ee, null, jM, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useSpecularWeightFromTextureAlpha" in ee,
              get: ee => ee.useSpecularWeightFromTextureAlpha,
              set: (ee, Qe) => {
                ee.useSpecularWeightFromTextureAlpha = Qe
              }
            },
            metadata: Qe
          }, qn, Jn), (0, Fe.h)(ee, null, lM, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceAlphaTest" in ee,
              get: ee => ee.forceAlphaTest,
              set: (ee, Qe) => {
                ee.forceAlphaTest = Qe
              }
            },
            metadata: Qe
          }, Wn, Cn), (0, Fe.h)(ee, null, MM, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaCutOff" in ee,
              get: ee => ee.alphaCutOff,
              set: (ee, Qe) => {
                ee.alphaCutOff = Qe
              }
            },
            metadata: Qe
          }, yn, In), (0, Fe.h)(ee, null, aM, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAmbientOcclusionFromMetallicTextureRed" in ee,
              get: ee => ee.useAmbientOcclusionFromMetallicTextureRed,
              set: (ee, Qe) => {
                ee.useAmbientOcclusionFromMetallicTextureRed = Qe
              }
            },
            metadata: Qe
          }, Hn, sn), (0, Fe.h)(ee, null, RM, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAmbientInGrayScale" in ee,
              get: ee => ee.useAmbientInGrayScale,
              set: (ee, Qe) => {
                ee.useAmbientInGrayScale = Qe
              }
            },
            metadata: Qe
          }, bn, dn), (0, Fe.h)(ee, null, nM, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ee => "usePhysicalLightFalloff" in ee,
              get: ee => ee.usePhysicalLightFalloff
            },
            metadata: Qe
          }, null, TM), (0, Fe.h)(ee, null, YM, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ee => "useGLTFLightFalloff" in ee,
              get: ee => ee.useGLTFLightFalloff
            },
            metadata: Qe
          }, null, TM), (0, Fe.h)(ee, null, rM, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "useObjectSpaceNormalMap" in ee,
              get: ee => ee.useObjectSpaceNormalMap,
              set: (ee, Qe) => {
                ee.useObjectSpaceNormalMap = Qe
              }
            },
            metadata: Qe
          }, kn, On), (0, Fe.h)(ee, null, oM, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallax" in ee,
              get: ee => ee.useParallax,
              set: (ee, Qe) => {
                ee.useParallax = Qe
              }
            },
            metadata: Qe
          }, Xn, xn), (0, Fe.h)(ee, null, KM, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallaxOcclusion" in ee,
              get: ee => ee.useParallaxOcclusion,
              set: (ee, Qe) => {
                ee.useParallaxOcclusion = Qe
              }
            },
            metadata: Qe
          }, En, Vn), (0, Fe.h)(ee, null, iM, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ee => "parallaxScaleBias" in ee,
              get: ee => ee.parallaxScaleBias,
              set: (ee, Qe) => {
                ee.parallaxScaleBias = Qe
              }
            },
            metadata: Qe
          }, un, Zn), (0, Fe.h)(ee, null, AM, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "disableLighting" in ee,
              get: ee => ee.disableLighting,
              set: (ee, Qe) => {
                ee.disableLighting = Qe
              }
            },
            metadata: Qe
          }, Dn, eY), (0, Fe.h)(ee, null, wM, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceIrradianceInFragment" in ee,
              get: ee => ee.forceIrradianceInFragment,
              set: (ee, Qe) => {
                ee.forceIrradianceInFragment = Qe
              }
            },
            metadata: Qe
          }, QY, jY), (0, Fe.h)(ee, null, fM, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ee => "maxSimultaneousLights" in ee,
              get: ee => ee.maxSimultaneousLights,
              set: (ee, Qe) => {
                ee.maxSimultaneousLights = Qe
              }
            },
            metadata: Qe
          }, lY, MY), (0, Fe.h)(ee, null, NM, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapX" in ee,
              get: ee => ee.invertNormalMapX,
              set: (ee, Qe) => {
                ee.invertNormalMapX = Qe
              }
            },
            metadata: Qe
          }, aY, RY), (0, Fe.h)(ee, null, PM, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapY" in ee,
              get: ee => ee.invertNormalMapY,
              set: (ee, Qe) => {
                ee.invertNormalMapY = Qe
              }
            },
            metadata: Qe
          }, nY, YY), (0, Fe.h)(ee, null, mM, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "twoSidedLighting" in ee,
              get: ee => ee.twoSidedLighting,
              set: (ee, Qe) => {
                ee.twoSidedLighting = Qe
              }
            },
            metadata: Qe
          }, rY, oY), (0, Fe.h)(ee, null, pM, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAlphaFresnel" in ee,
              get: ee => ee.useAlphaFresnel,
              set: (ee, Qe) => {
                ee.useAlphaFresnel = Qe
              }
            },
            metadata: Qe
          }, KY, iY), (0, Fe.h)(ee, null, cM, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ee => "useLinearAlphaFresnel" in ee,
              get: ee => ee.useLinearAlphaFresnel,
              set: (ee, Qe) => {
                ee.useLinearAlphaFresnel = Qe
              }
            },
            metadata: Qe
          }, AY, wY), (0, Fe.h)(ee, null, vM, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "environmentBRDFTexture" in ee,
              get: ee => ee.environmentBRDFTexture,
              set: (ee, Qe) => {
                ee.environmentBRDFTexture = Qe
              }
            },
            metadata: Qe
          }, fY, NY), (0, Fe.h)(ee, null, SM, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceNormalForward" in ee,
              get: ee => ee.forceNormalForward,
              set: (ee, Qe) => {
                ee.forceNormalForward = Qe
              }
            },
            metadata: Qe
          }, PY, mY), (0, Fe.h)(ee, null, hM, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ee => "enableSpecularAntiAliasing" in ee,
              get: ee => ee.enableSpecularAntiAliasing,
              set: (ee, Qe) => {
                ee.enableSpecularAntiAliasing = Qe
              }
            },
            metadata: Qe
          }, pY, cY), (0, Fe.h)(ee, null, GM, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useHorizonOcclusion" in ee,
              get: ee => ee.useHorizonOcclusion,
              set: (ee, Qe) => {
                ee.useHorizonOcclusion = Qe
              }
            },
            metadata: Qe
          }, vY, SY), (0, Fe.h)(ee, null, FM, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useRadianceOcclusion" in ee,
              get: ee => ee.useRadianceOcclusion,
              set: (ee, Qe) => {
                ee.useRadianceOcclusion = Qe
              }
            },
            metadata: Qe
          }, hY, GY), (0, Fe.h)(ee, null, gM, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ee => "unlit" in ee,
              get: ee => ee.unlit,
              set: (ee, Qe) => {
                ee.unlit = Qe
              }
            },
            metadata: Qe
          }, FY, gY), (0, Fe.h)(ee, null, tM, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyDecalMapAfterDetailMap" in ee,
              get: ee => ee.applyDecalMapAfterDetailMap,
              set: (ee, Qe) => {
                ee.applyDecalMapAfterDetailMap = Qe
              }
            },
            metadata: Qe
          }, tY, BY), (0, Fe.h)(ee, null, BM, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "debugMode" in ee,
              get: ee => ee.debugMode,
              set: (ee, Qe) => {
                ee.debugMode = Qe
              }
            },
            metadata: Qe
          }, zY, LY), (0, Fe.h)(ee, null, zM, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "transparencyMode" in ee,
              get: ee => ee.transparencyMode
            },
            metadata: Qe
          }, null, TM), Qe && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qe
          })
        })(), ee.SSS_QUALITY_LOW = 0, ee.SSS_QUALITY_MEDIUM = 1, ee.SSS_QUALITY_HIGH = 2, ee._noiseTextures = {}, ee.ForceGLSL = !1, ee._ShaderLoader = new iQ.e((() => [Promise.all([je.e(679), je.e(743)]).then((() => je(68626))), Promise.all([je.e(684), je.e(680), je.e(742), je.e(747)]).then((() => je(68637)))]), (() => [Promise.all([je.e(698), je.e(700), je.e(746)]).then((() => je(68666))), Promise.all([je.e(698), je.e(701), je.e(745), je.e(748)]).then((() => je(68679)))])), ee
      })(),
      DQ = !1;
    DQ || (DQ = !0, (0, xe.e)(), (0, sQ.e)("BABYLON.OpenPBRMaterial", ZQ));
    var ej = je(40942);
    class Qj {
      constructor(ee) {
        this.name = qQ.b.NAME_PROCEDURALTEXTURE, this.KN = ee
      }
      register() {
        this.KN._beforeClearStage.registerStep(qQ.b.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.KN.proceduralTexturesEnabled) {
          GQ.f.StartPerformanceCounter("Procedural textures", this.KN.proceduralTextures.length > 0);
          for (let ee = 0; ee < this.KN.proceduralTextures.length; ee++) {
            const Qe = this.KN.proceduralTextures[ee];
            Qe._shouldRender() && Qe.render()
          }
          GQ.f.EndPerformanceCounter("Procedural textures", this.KN.proceduralTextures.length > 0)
        }
      }
    }
    var jj = je(44746);
    let lj = (() => {
      var ee;
      let Qe, le, Me, Re, ne, Ye = ze.d,
        re = [],
        oe = [],
        Ke = [],
        ie = [],
        Ae = [],
        we = [],
        Ne = [],
        Pe = [],
        me = [];
      return ee = class extends Ye {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ee, Qe, je, le) {
          let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, le, !ae), this.isEnabled = ((0, Fe.k)(this, re), (0, Fe.k)(this, oe, !0)), this.autoClear = ((0, Fe.k)(this, Ke), (0, Fe.k)(this, ie, !0)), this.onGenerated = (0, Fe.k)(this, Ae), this.onGeneratedObservable = new ej.e, this.onBeforeGenerationObservable = new ej.e, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, Fe.k)(this, we, void 0), this._drawWrapper = (0, Fe.k)(this, Ne), this._textures = {}, this._size = (0, Fe.k)(this, Pe, void 0), this._textureType = (0, Fe.k)(this, me), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === Me || Me instanceof ze.d ? (this._options = {}, this._fallbackTexture = Me) : (this._options = Me, this._fallbackTexture = Me.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let Ye = (le = this.yE() || fe.b.LastCreatedScene)._getComponent(qQ.b.NAME_PROCEDURALTEXTURE);
          Ye || (Ye = new Qj(le), le.pRe(Ye)), this._options.skipSceneRegistration || le.proceduralTextures.push(this), this._fullEngine = le.Dw(), this.name = ee, this.isRenderTarget = !0, this._size = Qe, this._textureType = ne, this._generateMipMaps = ae, this._drawWrapper = new jj.d(this._fullEngine), this.setFragment(je);
          const pe = this._createRtWrapper(Re, Qe, ae, ne);
          this._texture = pe.texture;
          const ce = [];
          ce.push(1, 1), ce.push(-1, 1), ce.push(-1, -1), ce.push(1, -1), this._vertexBuffers[Ie.m.PositionKind] = new Ie.m(this._fullEngine, ce, Ie.m.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ee, Qe, je, le) {
          return ee ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Qe, {
            generateMipMaps: je,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: le,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Qe, {
            generateMipMaps: je,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: le,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(ee) {
          this._drawWrapper.effect = ee
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((ee => {
            this._contentData = this.readPixels(0, 0, ee), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const ee = this._fullEngine,
            Qe = [];
          Qe.push(0), Qe.push(1), Qe.push(2), Qe.push(0), Qe.push(2), Qe.push(3), this._indexBuffer = ee.createIndexBuffer(Qe)
        }
        _rebuild() {
          const ee = this._vertexBuffers[Ie.m.PositionKind];
          ee && ee._rebuild(), this._createIndexBuffer(), this.refreshRate === FQ.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = FQ.b.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ee) {
          if (this.isReady()) return void ee(this);
          const Qe = this.getEffect();
          Qe && Qe.executeWhenCompiled((() => {
            ee(this)
          }))
        }
        isReady() {
          const ee = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Qe = this._getDefines();
          if (this._drawWrapper.effect && Qe === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const le = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Qe && (this._cachedDefines = Qe, this._drawWrapper.effect = ee.createEffect(le, [Ie.m.PositionKind], this._uniforms, this._samplers, Qe, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([je.e(751).then((() => je(68759))), this._options.extraInitializationsAsync()]) : await Promise.all([je.e(752).then((() => je(68766))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await je.e(751).then((() => je(68759))) : await je.e(752).then((() => je(68766)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(ee) {
          this._fragment = ee
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(ee) {
          this._refreshRate = ee, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(ee, Qe) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const je = this._texture.isCube;
          this._rtWrapper.dispose();
          const le = this._createRtWrapper(je, ee, Qe, this._textureType);
          this._texture = le.texture, this._size = ee, this._generateMipMaps = Qe
        }
        _checkUniform(ee) {
          -1 === this._uniforms.indexOf(ee) && this._uniforms.push(ee)
        }
        setTexture(ee, Qe) {
          return -1 === this._samplers.indexOf(ee) && this._samplers.push(ee), this._textures[ee] = Qe, this
        }
        setFloat(ee, Qe) {
          return this._checkUniform(ee), this._floats[ee] = Qe, this
        }
        setInt(ee, Qe) {
          return this._checkUniform(ee), this._ints[ee] = Qe, this
        }
        setFloats(ee, Qe) {
          return this._checkUniform(ee), this._floatsArrays[ee] = Qe, this
        }
        setColor3(ee, Qe) {
          return this._checkUniform(ee), this._colors3[ee] = Qe, this
        }
        setColor4(ee, Qe) {
          return this._checkUniform(ee), this._colors4[ee] = Qe, this
        }
        setVector2(ee, Qe) {
          return this._checkUniform(ee), this._vectors2[ee] = Qe, this
        }
        setVector3(ee, Qe) {
          return this._checkUniform(ee), this._vectors3[ee] = Qe, this
        }
        setVector4(ee, Qe) {
          return this._checkUniform(ee), this._vectors4[ee] = Qe, this
        }
        setMatrix(ee, Qe) {
          return this._checkUniform(ee), this._matrices[ee] = Qe, this
        }
        render(ee) {
          const Qe = this.yE();
          if (!Qe) return;
          const je = this._fullEngine;
          if (je.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), je.setState(!1), !this.nodeMaterialSource) {
            for (const ee in this._textures) this._drawWrapper.effect.setTexture(ee, this._textures[ee]);
            for (const ee in this._ints) this._drawWrapper.effect.setInt(ee, this._ints[ee]);
            for (const ee in this._floats) this._drawWrapper.effect.setFloat(ee, this._floats[ee]);
            for (const ee in this._floatsArrays) this._drawWrapper.effect.setArray(ee, this._floatsArrays[ee]);
            for (const ee in this._colors3) this._drawWrapper.effect.setColor3(ee, this._colors3[ee]);
            for (const ee in this._colors4) {
              const Qe = this._colors4[ee];
              this._drawWrapper.effect.setFloat4(ee, Qe.r, Qe.g, Qe.b, Qe.a)
            }
            for (const ee in this._vectors2) this._drawWrapper.effect.setVector2(ee, this._vectors2[ee]);
            for (const ee in this._vectors3) this._drawWrapper.effect.setVector3(ee, this._vectors3[ee]);
            for (const ee in this._vectors4) this._drawWrapper.effect.setVector4(ee, this._vectors4[ee]);
            for (const ee in this._matrices) this._drawWrapper.effect.setMatrix(ee, this._matrices[ee])
          }
          if (!this._texture || !this._rtWrapper) return;
          je._enableGPUDebugMarkers && je._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const le = je.currentViewport;
          if (this.isCube)
            for (let Me = 0; Me < 6; Me++) je.bindFramebuffer(this._rtWrapper, Me, void 0, void 0, !0), je.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", Me), this.autoClear && je.clear(Qe.clearColor, !0, !1, !1), je.drawElementsType(ae.b.TriangleFillMode, 0, 6), je.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ee = 1;
            this._rtWrapper.is3D ? ee = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ee = this._rtWrapper.layers);
            for (let le = 0; le < ee; le++) {
              if (je.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, le), je.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ee ? le / (ee - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", le);
                for (const ee in this._textures) this._drawWrapper.effect.setTexture(ee, this._textures[ee])
              }
              this.autoClear && je.clear(Qe.clearColor, !0, !1, !1), je.drawElementsType(ae.b.TriangleFillMode, 0, 6), je.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          le && je.setViewport(le), this.isCube && je.generateMipMapsForCubemap(this._texture, !0), je._enableGPUDebugMarkers && je._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Qe = this.getSize(),
            je = new ee(this.name, Qe.width, this._fragment, this.yE(), this._fallbackTexture, this._generateMipMaps);
          return je.hasAlpha = this.hasAlpha, je.level = this.level, je.coordinatesMode = this.coordinatesMode, je
        }
        dispose() {
          const ee = this.yE();
          if (!ee) return;
          const Qe = ee.proceduralTextures.indexOf(this);
          Qe >= 0 && ee.proceduralTextures.splice(Qe, 1);
          const je = this._vertexBuffers[Ie.m.PositionKind];
          je && (je.dispose(), this._vertexBuffers[Ie.m.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const je = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ye[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, ge.J)()], le = [(0, ge.J)()], Me = [(0, ge.J)()], Re = [(0, ge.J)()], ne = [(0, ge.J)()], (0, Fe.h)(ee, null, ne, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ee => "refreshRate" in ee,
            get: ee => ee.refreshRate
          },
          metadata: je
        }, null, re), (0, Fe.h)(null, null, Qe, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Qe) => {
              ee.isEnabled = Qe
            }
          },
          metadata: je
        }, oe, Ke), (0, Fe.h)(null, null, le, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ee => "autoClear" in ee,
            get: ee => ee.autoClear,
            set: (ee, Qe) => {
              ee.autoClear = Qe
            }
          },
          metadata: je
        }, ie, Ae), (0, Fe.h)(null, null, Me, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ee => "_generateMipMaps" in ee,
            get: ee => ee._generateMipMaps,
            set: (ee, Qe) => {
              ee._generateMipMaps = Qe
            }
          },
          metadata: je
        }, we, Ne), (0, Fe.h)(null, null, Re, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ee => "_size" in ee,
            get: ee => ee._size,
            set: (ee, Qe) => {
              ee._size = Qe
            }
          },
          metadata: je
        }, Pe, me), je && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: je
        })
      })(), ee
    })();

    function Mj(ee) {
      return "texture" in ee
    }

    function aj(ee) {
      return "value" in ee
    }
    async function Rj(ee, Qe, le) {
      const Me = [Qe.red, Qe.green, Qe.blue, Qe.alpha],
        ae = [],
        Re = [];
      for (let je = 0; je < 4; je++) {
        const ee = Me[je];
        if (ee)
          if (Mj(ee)) {
            if (ee.sourceChannel < 0 || ee.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Qe = ae.indexOf(ee.texture); - 1 === Qe && (Qe = ae.length, ae.push(ee.texture)), Re[je] = Qe
          } else {
            if (!aj(ee)) throw new Error("Invalid channel input configuration");
            if (ee.value < 0 || ee.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Re[je] = -1
          }
        else Re[je] = -1
      }
      let ne = Qe.outputSize;
      if (!ne && ae.length > 0) {
        let ee = 0;
        for (const Qe of ae) {
          const je = Qe.getSize(),
            le = Math.max(je.width, je.height);
          le > ee && (ee = le, ne = je.width === je.height ? ee : je)
        }
      }
      ne = ne || 512;
      const Ye = [],
        re = new Set;
      for (let je = 0; je < 4; je++) {
        const ee = Me[je],
          Qe = ["RED", "GREEN", "BLUE", "ALPHA"][je];
        if (ee && Mj(ee)) {
          Ye.push(`${Qe}_FROM_TEXTURE`);
          const ee = Re[je];
          re.add(ee)
        }
      }
      re.forEach((ee => {
        Ye.push(`USE_TEXTURE${ee}`)
      }));
      const oe = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: le.Dw().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            le.Dw().isWebGPU ? await Promise.all([je.e(749).then((() => je(68743)))]) : await Promise.all([je.e(750).then((() => je(68750)))])
          },
          skipSceneRegistration: !0
        },
        Ke = new lj(ee, ne, "textureMerger", le, oe);
      Ke.refreshRate = -1, Ke.defines = Ye.length > 0 ? "#define " + Ye.join("\n#define ") + "\n" : "";
      for (let je = 0; je < ae.length; je++) ie = ae[je], (Ae = Ke).uOffset = ie.uOffset, Ae.vOffset = ie.vOffset, Ae.uScale = ie.uScale, Ae.vScale = ie.vScale, Ae.uAng = ie.uAng, Ae.vAng = ie.vAng, Ae.wAng = ie.wAng, Ae.uRotationCenter = ie.uRotationCenter, Ae.vRotationCenter = ie.vRotationCenter, Ke.setTexture(`inputTexture${je}`, ae[je]);
      var ie, Ae;
      for (let je = 0; je < 4; je++) {
        const ee = Me[je],
          Qe = ["red", "green", "blue", "alpha"][je];
        if (ee && Mj(ee)) {
          const le = Re[je];
          Ke.setInt(`${Qe}TextureIndex`, le), Ke.setInt(`${Qe}SourceChannel`, ee.sourceChannel)
        } else {
          let le;
          le = ee && aj(ee) ? ee.value : 3 === je ? 1 : 0, Ke.setFloat(`${Qe}ConstantValue`, le)
        }
      }
      return await new Promise(((ee, Qe) => {
        Ke.executeWhenReady((() => {
          try {
            Ke.render(), ee(Ke)
          } catch (je) {
            Qe(je instanceof Error ? je : new Error(String(je)))
          }
        }))
      }))
    }

    function nj(ee, Qe) {
      return {
        texture: ee,
        sourceChannel: Qe
      }
    }

    function Yj(ee) {
      return {
        value: ee
      }
    }

    function rj(ee, Qe, je, le) {
      return {
        red: ee,
        green: Qe,
        blue: je,
        alpha: le
      }
    }
    var oj = je(44261),
      Kj = je(44355),
      ij = je(40930),
      Aj = je(44400),
      wj = je(44346);
    class fj {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class Nj extends oj.d {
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
        return !!this._options?.enableMultiview || this.Lf > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new fj;
        super(null), void 0 === ee.deterministicLockstep && (ee.deterministicLockstep = !1), void 0 !== ee.timeStep && (this._timeStep = ee.timeStep), void 0 === ee.lockstepMaxSteps && (ee.lockstepMaxSteps = 4), this._options = ee, ij.e.SetMatrixPrecision(!!ee.useHighPrecisionMatrix), this._caps = {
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
        }, ee.enableMultiview && (this._caps.multiview = {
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
        }, ee.renderingCanvas && (this._renderingCanvas = ee.renderingCanvas), te.d.Log(`Babylon.js v${oj.d.Version} - Null engine`);
        const Qe = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Qe.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Qe.Blob = function() {})
      }
      createVertexBuffer(ee) {
        const Qe = new Kj.e;
        return Qe.references = 1, Qe
      }
      createIndexBuffer(ee) {
        const Qe = new Kj.e;
        return Qe.references = 1, Qe
      }
      clear(ee, Qe, je) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ee, Qe, je) {
        this._cachedViewport = ee
      }
      createUniformBuffer(ee) {
        const Qe = new Kj.e;
        return Qe.references = 1, Qe.capacity = ee instanceof Array ? ee.length * Float32Array.BYTES_PER_ELEMENT : ee.byteLength, Qe
      }
      createDynamicUniformBuffer(ee) {
        return this.createUniformBuffer(ee)
      }
      updateUniformBuffer(ee, Qe, je, le) {}
      bindUniformBufferBase(ee, Qe, je) {}
      bindUniformBlock(ee, Qe, je) {}
      createShaderProgram(ee, Qe, je, le, Me) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ee, Qe) {
        return []
      }
      getAttributes(ee, Qe) {
        return []
      }
      bindSamplers(ee) {
        this._currentEffect = null
      }
      enableEffect(ee) {
        ee = null !== ee && (0, wj.d)(ee) ? ee.effect : ee, this._currentEffect = ee, ee && (ee.onBind && ee.onBind(ee), ee._onBindObservable && ee._onBindObservable.notifyObservers(ee))
      }
      setStateCullFaceType(ee, Qe) {}
      setState(ee) {}
      setIntArray(ee, Qe) {
        return !0
      }
      setIntArray2(ee, Qe) {
        return !0
      }
      setIntArray3(ee, Qe) {
        return !0
      }
      setIntArray4(ee, Qe) {
        return !0
      }
      setFloatArray(ee, Qe) {
        return !0
      }
      setFloatArray2(ee, Qe) {
        return !0
      }
      setFloatArray3(ee, Qe) {
        return !0
      }
      setFloatArray4(ee, Qe) {
        return !0
      }
      setArray(ee, Qe) {
        return !0
      }
      setArray2(ee, Qe) {
        return !0
      }
      setArray3(ee, Qe) {
        return !0
      }
      setArray4(ee, Qe) {
        return !0
      }
      setMatrices(ee, Qe) {
        return !0
      }
      setMatrix3x3(ee, Qe) {
        return !0
      }
      setMatrix2x2(ee, Qe) {
        return !0
      }
      setFloat(ee, Qe) {
        return !0
      }
      setFloat2(ee, Qe, je) {
        return !0
      }
      setFloat3(ee, Qe, je, le) {
        return !0
      }
      setBool(ee, Qe) {
        return !0
      }
      setFloat4(ee, Qe, je, le, Me) {
        return !0
      }
      setAlphaMode(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[je] !== ee && (this.alphaState.setAlphaBlend(0 !== ee, 0), Qe || this.setDepthWrite(0 === ee), this._alphaMode[je] = ee)
      }
      bindBuffers(ee, Qe, je) {}
      wipeCaches(ee) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ee && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ee, Qe, je, le) {}
      drawElementsType(ee, Qe, je, le) {}
      drawArraysType(ee, Qe, je, le) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ee) {}
      createTexture(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Re = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          ne = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const Ye = new gQ.c(this, 1),
          re = String(ee);
        return Ye.url = re, Ye.generateMipMaps = !Qe, Ye.samplingMode = Me, Ye.invertY = je, Ye.baseWidth = this._options.textureSize, Ye.baseHeight = this._options.textureSize, Ye.width = this._options.textureSize, Ye.height = this._options.textureSize, ne && (Ye.format = ne), Re && (Ye._buffer = Re), Ye.isReady = !0, ae && setTimeout((() => {
          ae(Ye)
        })), this._internalTexturesCache.push(Ye), Ye
      }
      _createHardwareRenderTargetWrapper(ee, Qe, je) {
        const le = new Aj.e(ee, Qe, je, this);
        return this._renderTargetWrapperCache.push(le), le
      }
      createRenderTargetTexture(ee, Qe) {
        const je = this._createHardwareRenderTargetWrapper(!1, !1, ee),
          le = {};
        void 0 !== Qe && "object" === typeof Qe ? (le.generateMipMaps = Qe.generateMipMaps, le.generateDepthBuffer = void 0 === Qe.generateDepthBuffer || Qe.generateDepthBuffer, le.generateStencilBuffer = le.generateDepthBuffer && Qe.generateStencilBuffer, le.type = void 0 === Qe.type ? 0 : Qe.type, le.samplingMode = void 0 === Qe.samplingMode ? 3 : Qe.samplingMode) : (le.generateMipMaps = Qe, le.generateDepthBuffer = !0, le.generateStencilBuffer = !1, le.type = 0, le.samplingMode = 3);
        const Me = new gQ.c(this, 5);
        je.setTexture(Me);
        const ae = ee.width || ee,
          Re = ee.height || ee;
        return je._generateDepthBuffer = le.generateDepthBuffer, je._generateStencilBuffer = !!le.generateStencilBuffer, Me.baseWidth = ae, Me.baseHeight = Re, Me.width = ae, Me.height = Re, Me.isReady = !0, Me.samples = 1, Me.generateMipMaps = !!le.generateMipMaps, Me.samplingMode = le.samplingMode, Me.type = le.type, this._internalTexturesCache.push(Me), je
      }
      createMultiviewRenderTargetTexture(ee, Qe) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const je = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ee,
            height: Qe
          }),
          le = new gQ.c(this, 5, !0);
        return le.baseWidth = ee, le.baseHeight = Qe, le.width = ee, le.height = Qe, le.isMultiview = !0, le.isReady = !0, le.format = 5, le.samples = 1, je.setTextures(le), je
      }
      bindMultiviewFramebuffer(ee) {
        this.bindFramebuffer(ee, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ee, Qe) {
        const je = this._createHardwareRenderTargetWrapper(!1, !0, ee),
          le = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Qe
          };
        le.generateStencilBuffer = le.generateDepthBuffer && le.generateStencilBuffer, (1 !== le.type || this._caps.textureFloatLinearFiltering) && (2 !== le.type || this._caps.textureHalfFloatLinearFiltering) || (le.samplingMode = 1), je._generateDepthBuffer = le.generateDepthBuffer, je._generateStencilBuffer = !!le.generateStencilBuffer;
        const Me = new gQ.c(this, 5);
        return Me.baseWidth = ee, Me.baseHeight = ee, Me.width = ee, Me.height = ee, Me.isReady = !0, Me.isCube = !0, Me.samples = 1, Me.generateMipMaps = !!le.generateMipMaps, Me.samplingMode = le.samplingMode, Me.type = le.type, this._internalTexturesCache.push(Me), je
      }
      updateTextureSamplingMode(ee, Qe) {
        Qe.samplingMode = ee
      }
      createRawTexture(ee, Qe, je, le, Me, ae, Re) {
        let ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ye = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          re = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const oe = new gQ.c(this, 3);
        return oe.baseWidth = Qe, oe.baseHeight = je, oe.width = Qe, oe.height = je, oe.format = le, oe.generateMipMaps = Me, oe.samplingMode = Re, oe.invertY = ae, oe._compression = ne, oe.type = Ye, oe._useSRGBBuffer = re, this._doNotHandleContextLost || (oe._bufferView = ee), oe
      }
      updateRawTexture(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ee && (ee._bufferView = Qe, ee.format = je, ee.invertY = le, ee._compression = Me, ee.type = ae, ee._useSRGBBuffer = Re)
      }
      bindFramebuffer(ee, Qe, je, le, Me) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ee, this._currentFramebuffer = null, this._cachedViewport && !Me && this.setViewport(this._cachedViewport, je, le)
      }
      unBindFramebuffer(ee) {
        let Qe = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Qe && Qe(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ee) {
        const Qe = new Kj.e;
        return Qe.references = 1, Qe.capacity = 1, Qe
      }
      updateDynamicTexture(ee, Qe, je) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(ee) {}
      updateDynamicIndexBuffer(ee, Qe) {}
      updateDynamicVertexBuffer(ee, Qe, je, le) {}
      _bindTextureDirectly(ee, Qe) {
        return this._boundTexturesCache[this._activeChannel] !== Qe && (this._boundTexturesCache[this._activeChannel] = Qe, !0)
      }
      _bindTexture(ee, Qe) {
        ee < 0 || this._bindTextureDirectly(0, Qe)
      }
      _deleteBuffer(ee) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ee) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ee, Qe, je, le, Me) {}
      _uploadDataToTextureDirectly(ee, Qe) {}
      _uploadArrayBufferViewToTexture(ee, Qe) {}
      _uploadImageToTexture(ee, Qe) {}
    }
    je(44460), je(44497), je(44453);
    async function Pj(ee) {
      const Qe = ee.getInternalTexture();
      if (!Qe || 1 !== Qe.source) return null;
      if (Qe.invertY) {
        const Qe = ee.yE()?.Dw();
        if (!(Qe instanceof Nj)) return null
      }
      const je = Qe._buffer;
      let le, ae = ee.mimeType;
      try {
        je ? ArrayBuffer.isView(je) ? le = je.buffer.slice(je.byteOffset, je.byteOffset + je.byteLength) : je instanceof ArrayBuffer ? le = je : je instanceof Blob ? (le = await je.arrayBuffer(), ae = je.type || ae) : "string" === typeof je ? (le = await Me.Tools.LoadFileAsync(je), ae = (0, Ye.c)(je) || ae) : "undefined" !== typeof HTMLImageElement && je instanceof HTMLImageElement && (le = await Me.Tools.LoadFileAsync(je.src), ae = (0, Ye.c)(je.src) || ae) : (le = await Me.Tools.LoadFileAsync(Qe.url), ae = (0, Ye.c)(Qe.url) || ae)
      } catch {
        return null
      }
      if (le && !ae && Qe.url) {
        const ee = Qe.url.match(/^data:([^;,]+)/);
        ae = ee ? ee[1] : (0, Ye.c)(Qe.url)
      }
      return le && ae ? {
        data: le,
        mimeType: ae
      } : null
    }
    const mj = 1e-6,
      pj = new Ne.Color3(.04, .04, .04),
      cj = 1024,
      vj = Ne.Color3.White(),
      Sj = Ne.Color3.BlackReadOnly;

    function hj(ee) {
      switch (ee) {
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

    function Gj(ee, Qe, je) {
      if (Qe < pj.r) return 0;
      const le = pj.r,
        Me = ee * je / (1 - pj.r) + Qe - 2 * pj.r,
        ae = Me * Me - 4 * le * (pj.r - Qe);
      return pe.Clamp((-Me + Math.sqrt(ae)) / (2 * le), 0, 1)
    }

    function Fj(ee) {
      const Qe = ee.diffuseColor.toLinearSpace(ee.yE().Dw().useExactSrgbConversions).scale(.5),
        je = ee.alpha,
        le = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ye.o(0, 1),
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.o(0, .1),
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.o(0, .1),
            Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ye.o(1300, .1);
          return function(ee, Qe, je, le, Me) {
            return (1 - ee) * (1 - ee) * (1 - ee) * Qe + 3 * (1 - ee) * (1 - ee) * ee * je + 3 * (1 - ee) * ee * ee * le + ee * ee * ee * Me
          }(Math.pow(ee / Me.x, .333333), Qe.y, je.y, le.y, Me.y)
        }(pe.Clamp(ee.specularPower, 0, cj));
      return {
        baseColorFactor: [Qe.r, Qe.g, Qe.b, je],
        metallicFactor: 0,
        roughnessFactor: le
      }
    }

    function gj(ee, Qe) {
      Qe.needAlphaBlending() ? ee.alphaMode = "BLEND" : Qe.needAlphaTesting() && (ee.alphaMode = "MASK", ee.alphaCutoff = Qe.alphaCutOff)
    }

    function tj(ee, Qe, je) {
      const le = new Uint8Array(ee * Qe * 4);
      for (let Me = 0; Me < le.length; Me += 4) le[Me] = le[Me + 1] = le[Me + 2] = le[Me + 3] = 255;
      return Se.e.CreateRGBATexture(le, ee, Qe, je)
    }

    function Bj(ee) {
      if (ee instanceof Uint8Array) {
        const Qe = ee.length,
          je = new Float32Array(ee.length);
        for (let le = 0; le < Qe; ++le) je[le] = ee[le] / 255;
        return je
      }
      if (ee instanceof Float32Array) return ee;
      throw new Error("Unsupported pixel format!")
    }
    class zj {
      constructor(ee) {
        this._exporter = ee, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ee) {
        return ee ? this._textureMap.get(ee.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ee, Qe) {
        const je = Fj(ee),
          le = {
            name: ee.name
          };
        if (null == ee.backFaceCulling || ee.backFaceCulling || (ee.twoSidedLighting || Me.Tools.Warn(ee.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), le.doubleSided = !0), Qe) {
          const Qe = [],
            Me = ee.diffuseTexture;
          Me && Qe.push(this.exportTextureAsync(Me).then((ee => {
            ee && (je.baseColorTexture = ee)
          })));
          const ae = ee.bumpTexture;
          ae && Qe.push(this.exportTextureAsync(ae).then((ee => {
            ee && (le.normalTexture = ee, 1 !== ae.level && (le.normalTexture.scale = ae.level))
          })));
          const Re = ee.emissiveTexture;
          Re && (le.emissiveFactor = [1, 1, 1], Qe.push(this.exportTextureAsync(Re).then((ee => {
            ee && (le.emissiveTexture = ee)
          }))));
          const ne = ee.ambientTexture;
          ne && Qe.push(this.exportTextureAsync(ne).then((ee => {
            if (ee) {
              const Qe = {
                index: ee.index
              };
              le.occlusionTexture = Qe
            }
          }))), Qe.length > 0 && (this._exporter._materialNeedsUVsSet.add(ee), await Promise.all(Qe))
        }(ee.alpha < 1 || ee.opacityTexture) && (ee.alphaMode === he.c.ALPHA_COMBINE ? le.alphaMode = "BLEND" : Me.Tools.Warn(ee.name + ": glTF 2.0 does not support alpha mode: " + ee.alphaMode.toString())), ee.emissiveColor && !ee.emissiveColor.equalsWithEpsilon(Sj, mj) && (le.emissiveFactor = ee.emissiveColor.XRe()), le.pbrMetallicRoughness = je, gj(le, ee), await this._finishMaterialAsync(le, ee);
        const ae = this._exporter._materials;
        return ae.push(le), ae.length - 1
      }
      async _finishMaterialAsync(ee, Qe) {
        const je = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ee, Qe),
          le = [];
        for (const Me of je) le.push(this.exportTextureAsync(Me));
        await Promise.all(le), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ee, Qe)
      }
      _resizeTexturesToSameDimensions(ee, Qe, je) {
        const le = ee ? ee.getSize() : {
            width: 0,
            height: 0
          },
          Me = Qe ? Qe.getSize() : {
            width: 0,
            height: 0
          };
        let ae, Re;
        return le.width < Me.width ? (ae = ee && ee instanceof ve.c ? ce.i.CreateResizedCopy(ee, Me.width, Me.height, !0) : tj(Me.width, Me.height, je), Re = Qe) : le.width > Me.width ? (Re = Qe && Qe instanceof ve.c ? ce.i.CreateResizedCopy(Qe, le.width, le.height, !0) : tj(le.width, le.height, je), ae = ee) : (ae = ee, Re = Qe), {
          texture1: ae,
          texture2: Re
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ee, Qe, je) {
        const le = new Array;
        if (!ee && !Qe) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const Me = ee ? ee.yE() : Qe ? Qe.yE() : null;
        if (Me) {
          const ae = this._resizeTexturesToSameDimensions(ee, Qe, Me),
            Re = ae.texture1?.getSize();
          let ne, Ye;
          const re = Re.width,
            oe = Re.height,
            Ke = await ae.texture1.readPixels(),
            ie = await ae.texture2.readPixels();
          if (!Ke) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (ne = Bj(Ke), !ie) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          Ye = Bj(ie);
          const Ae = Ye.byteLength,
            we = new Uint8Array(Ae),
            fe = new Uint8Array(Ae),
            Pe = 4,
            me = new Ne.Color3(0, 0, 0);
          let pe = 0,
            ce = 0;
          for (let ee = 0; ee < oe; ++ee)
            for (let Qe = 0; Qe < re; ++Qe) {
              const le = (re * ee + Qe) * Pe,
                Re = {
                  diffuseColor: new Ne.Color3(ne[le], ne[le + 1], ne[le + 2]).toLinearSpace(Me.Dw().useExactSrgbConversions).multiply(je.diffuseColor),
                  specularColor: new Ne.Color3(Ye[le], Ye[le + 1], Ye[le + 2]).toLinearSpace(Me.Dw().useExactSrgbConversions).multiply(je.specularColor),
                  glossiness: Ye[le + 3] * je.glossiness
                },
                oe = this._convertSpecularGlossinessToMetallicRoughness(Re);
              me.r = Math.max(me.r, oe.baseColor.r), me.g = Math.max(me.g, oe.baseColor.g), me.b = Math.max(me.b, oe.baseColor.b), pe = Math.max(pe, oe.metallic), ce = Math.max(ce, oe.roughness), fe[le] = 255 * oe.baseColor.r, fe[le + 1] = 255 * oe.baseColor.g, fe[le + 2] = 255 * oe.baseColor.b, fe[le + 3] = ae.texture1.hasAlpha ? 255 * ne[le + 3] : 255, we[le] = 0, we[le + 1] = 255 * oe.roughness, we[le + 2] = 255 * oe.metallic, we[le + 3] = 255
            }
          const ve = {
            baseColor: me,
            metallic: pe,
            roughness: ce
          };
          let Se = !1,
            he = !1;
          for (let ee = 0; ee < oe; ++ee)
            for (let Qe = 0; Qe < re; ++Qe) {
              const je = (re * ee + Qe) * Pe;
              fe[je] /= ve.baseColor.r > mj ? ve.baseColor.r : 1, fe[je + 1] /= ve.baseColor.g > mj ? ve.baseColor.g : 1, fe[je + 2] /= ve.baseColor.b > mj ? ve.baseColor.b : 1;
              const le = Ne.Color3.FromInts(fe[je], fe[je + 1], fe[je + 2]).toGammaSpace(Me.Dw().useExactSrgbConversions);
              fe[je] = 255 * le.r, fe[je + 1] = 255 * le.g, fe[je + 2] = 255 * le.b, le.equalsWithEpsilon(vj, mj) || (he = !0), we[je + 1] /= ve.roughness > mj ? ve.roughness : 1, we[je + 2] /= ve.metallic > mj ? ve.metallic : 1;
              Ne.Color3.FromInts(255, we[je + 1], we[je + 2]).equalsWithEpsilon(vj, mj) || (Se = !0)
            }
          return Se && le.push((0, Ge.EncodeImageAsync)(we, re, oe).then((ee => {
            ve.metallicRoughnessTextureData = ee
          }))), he && le.push((0, Ge.EncodeImageAsync)(fe, re, oe).then((ee => {
            ve.baseColorTextureData = ee
          }))), await Promise.all(le).then((() => ve))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ee) {
        const Qe = this._getPerceivedBrightness(ee.diffuseColor),
          je = this._getPerceivedBrightness(ee.specularColor),
          le = 1 - this._getMaxComponent(ee.specularColor),
          Me = Gj(Qe, je, le),
          ae = ee.diffuseColor.scale(le / (1 - pj.r) / Math.max(1 - Me, mj)),
          Re = ee.specularColor.subtract(pj.scale(1 - Me)).scale(1 / Math.max(Me, mj));
        let ne = Ne.Color3.Lerp(ae, Re, Me * Me);
        ne = ne.clampToRef(0, 1, ne);
        return {
          baseColor: ne,
          metallic: Me,
          roughness: 1 - ee.glossiness
        }
      }
      _getPerceivedBrightness(ee) {
        return Math.sqrt(.299 * ee.r * ee.r + .587 * ee.g * ee.g + .114 * ee.b * ee.b)
      }
      _getMaxComponent(ee) {
        return Math.max(ee.r, Math.max(ee.g, ee.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = [],
          oe = {
            baseColor: ee,
            metallic: Qe,
            roughness: je
          };
        if (Ye)
          if (Re instanceof ZQ) {
            if (Re.geometryOpacityTexture) {
              const ee = le && le.getInternalTexture() ? le.getInternalTexture().uniqueId : 0,
                Qe = Re.geometryOpacityTexture && Re.geometryOpacityTexture.getInternalTexture() ? Re.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                je = Number(`${ee}${Qe}`),
                Me = this._textureMap.get(je);
              Me ? ne.baseColorTexture = Me : re.push(Rj("baseColorOpacityTexture", rj(le ? nj(le, 0) : Yj(1), le ? nj(le, 1) : Yj(1), le ? nj(le, 2) : Yj(1), nj(Re.geometryOpacityTexture, 0)), Re.yE()).then((async ee => {
                const Qe = await this.exportTextureAsync(ee, je);
                Qe && (ne.baseColorTexture = Qe)
              })))
            } else le && re.push(this.exportTextureAsync(le).then((ee => {
              ee && (ne.baseColorTexture = ee)
            })));
            if (Re._useMetallicFromMetallicTextureBlue && Me) re.push(this.exportTextureAsync(Me).then((ee => {
              ee && (ne.metallicRoughnessTexture = ee)
            })));
            else if (ae || Me) {
              const ee = Me && Me.getInternalTexture() ? Me.getInternalTexture().uniqueId : 0,
                Qe = ae && ae.getInternalTexture() ? ae.getInternalTexture().uniqueId : 0,
                je = Number(`${ee}${Qe}`),
                le = this._textureMap.get(je);
              le ? ne.metallicRoughnessTexture = le : re.push(Rj("MetalRoughTexture", rj(Re.ambientOcclusionTexture ? nj(Re.ambientOcclusionTexture, 0) : Yj(1), ae ? nj(ae, 0) : Yj(1), Me ? nj(Me, 0) : Yj(1)), Re.yE()).then((async ee => {
                const Qe = await this.exportTextureAsync(ee, je);
                Qe && (ne.metallicRoughnessTexture = Qe)
              })))
            }
          } else le && re.push(this.exportTextureAsync(le).then((ee => {
            ee && (ne.baseColorTexture = ee)
          }))), Me && re.push(this.exportTextureAsync(Me).then((ee => {
            ee && (ne.metallicRoughnessTexture = ee)
          })));
        return re.length > 0 && (this._exporter._materialNeedsUVsSet.add(Re), await Promise.all(re)), oe
      }
      _getTextureSampler(ee) {
        const Qe = {};
        if (!ee || !(ee instanceof ve.c)) return Qe;
        const je = this._getGLTFTextureWrapMode(ee.wrapU);
        10497 !== je && (Qe.wrapS = je);
        const le = this._getGLTFTextureWrapMode(ee.wrapV);
        switch (10497 !== le && (Qe.wrapT = le), ee.samplingMode) {
          case ve.c.LINEAR_LINEAR:
            Qe.magFilter = 9729, Qe.minFilter = 9729;
            break;
          case ve.c.LINEAR_NEAREST:
            Qe.magFilter = 9729, Qe.minFilter = 9728;
            break;
          case ve.c.NEAREST_LINEAR:
            Qe.magFilter = 9728, Qe.minFilter = 9729;
            break;
          case ve.c.NEAREST_LINEAR_MIPLINEAR:
            Qe.magFilter = 9728, Qe.minFilter = 9987;
            break;
          case ve.c.NEAREST_NEAREST:
            Qe.magFilter = 9728, Qe.minFilter = 9728;
            break;
          case ve.c.NEAREST_LINEAR_MIPNEAREST:
            Qe.magFilter = 9728, Qe.minFilter = 9985;
            break;
          case ve.c.LINEAR_NEAREST_MIPNEAREST:
            Qe.magFilter = 9729, Qe.minFilter = 9984;
            break;
          case ve.c.LINEAR_NEAREST_MIPLINEAR:
            Qe.magFilter = 9729, Qe.minFilter = 9986;
            break;
          case ve.c.NEAREST_NEAREST_MIPLINEAR:
            Qe.magFilter = 9728, Qe.minFilter = 9986;
            break;
          case ve.c.LINEAR_LINEAR_MIPLINEAR:
            Qe.magFilter = 9729, Qe.minFilter = 9987;
            break;
          case ve.c.LINEAR_LINEAR_MIPNEAREST:
            Qe.magFilter = 9729, Qe.minFilter = 9985;
            break;
          case ve.c.NEAREST_NEAREST_MIPNEAREST:
            Qe.magFilter = 9728, Qe.minFilter = 9984
        }
        return Qe
      }
      _getGLTFTextureWrapMode(ee) {
        switch (ee) {
          case ve.c.WRAP_ADDRESSMODE:
            return 10497;
          case ve.c.CLAMP_ADDRESSMODE:
            return 33071;
          case ve.c.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return Me.Tools.Error(`Unsupported Texture Wrap Mode ${ee}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ee, Qe, je) {
        const le = {
            diffuseColor: ee._albedoColor,
            specularColor: ee._reflectivityColor,
            glossiness: ee._microSurface
          },
          Me = ee._albedoTexture,
          ae = ee._reflectivityTexture,
          Re = ee._useMicroSurfaceFromReflectivityMapAlpha;
        if (ae && !Re) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((Me || ae) && je) {
          this._exporter._materialNeedsUVsSet.add(ee);
          const je = this._exportTextureSampler(Me || ae),
            Re = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(Me, ae, le),
            ne = this._exporter._textures;
          if (Re.baseColorTextureData) {
            const ee = await this._exportImageAsync(`baseColor${ne.length}`, Re.baseColorTextureData);
            Qe.baseColorTexture = this._exportTextureInfo(ee, je, Me?.coordinatesIndex)
          }
          if (Re.metallicRoughnessTextureData) {
            const ee = await this._exportImageAsync(`metallicRoughness${ne.length}`, Re.metallicRoughnessTextureData);
            Qe.metallicRoughnessTexture = this._exportTextureInfo(ee, je, ae?.coordinatesIndex)
          }
          return Re
        }
        return this._convertSpecularGlossinessToMetallicRoughness(le)
      }
      async exportPBRMaterialAsync(ee, Qe) {
        const je = {},
          le = {
            name: ee.name
          },
          Me = ee.isMetallicWorkflow();
        if (Me) {
          const Qe = ee._albedoColor,
            le = ee.alpha;
          Qe && (je.baseColorFactor = [Qe.r, Qe.g, Qe.b, le])
        }
        const ae = Me ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ee._albedoColor, ee._metallic, ee._roughness, ee._albedoTexture, ee._metallicTexture, ee._metallicTexture, ee, je, Qe) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ee, je, Qe);
        await this._setMetallicRoughnessPbrMaterialAsync(ae, ee, le, je, Qe), await this._finishMaterialAsync(le, ee);
        const Re = this._exporter._materials;
        return Re.push(le), Re.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ee, Qe, je, le, ae) {
        if (gj(je, Qe), ee.baseColor.equalsWithEpsilon(vj, mj) && pe.WithinEpsilon(Qe.alpha, 1, mj) || (le.baseColorFactor = [ee.baseColor.r, ee.baseColor.g, ee.baseColor.b, Qe.alpha]), null != ee.metallic && 1 !== ee.metallic && (le.metallicFactor = ee.metallic), null != ee.roughness && 1 !== ee.roughness && (le.roughnessFactor = ee.roughness), null == Qe.backFaceCulling || Qe.backFaceCulling || (Qe._twoSidedLighting || Me.Tools.Warn(Qe.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), je.doubleSided = !0), ae) {
          const ee = [],
            Me = Qe instanceof SQ ? Qe._bumpTexture : Qe.geometryNormalTexture;
          Me && ee.push(this.exportTextureAsync(Me).then((ee => {
            ee && (je.normalTexture = ee, 1 !== Me.level && (je.normalTexture.scale = Me.level))
          })));
          const ae = Qe instanceof SQ ? Qe._ambientTexture : Qe.ambientOcclusionTexture;
          ae && ee.push(new Promise((async ee => {
            if (Qe instanceof ZQ && le.metallicRoughnessTexture) {
              const Qe = this._exportTextureSampler(ae),
                je = this._exporter._textures[le.metallicRoughnessTexture.index].source,
                Me = this._exportTextureInfo(je, Qe, ae.coordinatesIndex);
              return this._textureMap.set(ae.uniqueId, Me), this._exporter._extensionsPostExportTextures("exporter", Me, ae), ee(Me)
            }
            return ee(await this.exportTextureAsync(ae))
          })).then((async ee => {
            if (ee) {
              const le = {
                index: ee.index,
                texCoord: ee.texCoord,
                extensions: ee.extensions
              };
              je.occlusionTexture = le, le.strength = Qe instanceof SQ ? Qe._ambientTextureStrength : Qe.ambientOcclusionTexture.level
            }
          })));
          const Re = Qe instanceof SQ ? Qe._emissiveTexture : Qe.emissionColorTexture;
          Re && ee.push(this.exportTextureAsync(Re).then((ee => {
            ee && (je.emissiveTexture = ee)
          }))), ee.length > 0 && (this._exporter._materialNeedsUVsSet.add(Qe), await Promise.all(ee))
        }
        const Re = Qe instanceof SQ ? Qe._emissiveColor : Qe.emissionColor;
        Re.equalsWithEpsilon(Sj, mj) || (je.emissiveFactor = Re.XRe()), je.pbrMetallicRoughness = le
      }
      async exportOpenPBRMaterialAsync(ee, Qe) {
        const je = {},
          le = {
            name: ee.name
          },
          Me = ee.baseColor,
          ae = ee.geometryOpacity;
        Me && (je.baseColorFactor = [Me.r, Me.g, Me.b, ae]);
        const Re = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ee.baseColor, ee.baseMetalness, ee.specularRoughness, ee.baseColorTexture, ee.baseMetalnessTexture, ee.specularRoughnessTexture, ee, je, Qe);
        await this._setMetallicRoughnessPbrMaterialAsync(Re, ee, le, je, Qe), await this._finishMaterialAsync(le, ee);
        const ne = this._exporter._materials;
        return ne.push(le), ne.length - 1
      }
      async exportTextureAsync(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = this._textureMap.get(Qe ?? ee.uniqueId);
        if (je) return je;
        const le = this._exportTextureSampler(ee),
          Me = await this._exportTextureImageAsync(ee);
        return je = this._exportTextureInfo(Me, le, ee.coordinatesIndex), this._textureMap.set(Qe ?? ee.uniqueId, je), this._exporter._extensionsPostExportTextures("exporter", je, ee), je
      }
      async _exportTextureImageAsync(ee) {
        const Qe = ee.mimeType ?? "none",
          je = this._internalTextureToImage,
          le = ee.getInternalTexture().uniqueId;
        je[le] = je[le] || {};
        let ae = je[le][Qe];
        return void 0 === ae && (ae = (async () => {
          const je = await Pj(ee);
          if (je && hj(je.mimeType) && ("none" === Qe || je.mimeType === Qe)) return await this._exportImageAsync(ee.name, new Blob([je.data], {
            type: je.mimeType
          }));
          let le = "image/png";
          "none" !== Qe && (hj(Qe) ? le = Qe : (le = "image/png", Me.Tools.Warn(`Unsupported media type: ${Qe}. Exporting texture as PNG.`)));
          const ae = ee.getSize(),
            Re = await (0, ce.h)(ee),
            ne = await (0, Ge.EncodeImageAsync)(Re, ae.width, ae.height, le);
          return await this._exportImageAsync(ee.name, ne)
        })(), je[le][Qe] = ae), await ae
      }
      async _exportImageAsync(ee, Qe) {
        const je = this._exporter._images;
        let le;
        if (this._exporter._shouldUseGlb) {
          le = {
            name: ee,
            mimeType: Qe.type,
            bufferView: void 0
          };
          const je = await Qe.arrayBuffer(),
            Me = this._exporter._bufferManager.createBufferView(new Uint8Array(je));
          this._exporter._bufferManager.setBufferView(le, Me)
        } else {
          const ae = ee.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Re = function(ee) {
              switch (ee) {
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
            }(Qe.type);
          let ne = ae + Re;
          je.some((ee => ee.uri === ne)) && (ne = `${ae}_${Me.Tools.RandomId()}${Re}`), le = {
            name: ee,
            uri: ne
          }, this._exporter._imageData[ne] = Qe
        }
        return je.push(le), je.length - 1
      }
      _exportTextureInfo(ee, Qe, je) {
        const le = this._exporter._textures;
        let Me = le.findIndex((je => je.sampler == Qe && je.source === ee)); - 1 === Me && (Me = le.length, le.push({
          source: ee,
          sampler: Qe
        }));
        const ae = {
          index: Me
        };
        return je && (ae.texCoord = je), ae
      }
      _exportTextureSampler(ee) {
        const Qe = this._getTextureSampler(ee),
          je = this._exporter._samplers,
          le = je.findIndex((ee => ee.minFilter === Qe.minFilter && ee.magFilter === Qe.magFilter && ee.wrapS === Qe.wrapS && ee.wrapT === Qe.wrapT));
        return -1 !== le ? le : (je.push(Qe), je.length - 1)
      }
    }
    var Lj = je(44487),
      Tj = je(44632);
    (0, Tj.e)();
    var Uj = je(40920);
    const qj = le.Matrix.Compose(new le.Qf(-1, 1, 1), le.Quaternion.Identity(), le.Qf.Zero());

    function Jj(ee, Qe) {
      if (!(ee instanceof Ke.c)) return !1;
      if (Qe) {
        if (!ee.getWorldMatrix().equalsWithEpsilon(le.Matrix.IdentityReadOnly, Uj.c)) return !1
      } else {
        if (!ee.getWorldMatrix().multiplyToRef(qj, le.TmpVectors.Matrix[0]).equalsWithEpsilon(le.Matrix.IdentityReadOnly, Uj.c)) return !1
      }
      return !(ee instanceof ie.e && ee.geometry)
    }
    const Wj = le.Qf.ZeroReadOnly,
      Cj = le.Quaternion.Identity(),
      yj = le.Qf.OneReadOnly,
      Ij = new le.Qf(-1, 1, 1);

    function Hj(ee, Qe) {
      const {
        byteOffset: je,
        byteStride: le,
        type: Me,
        normalized: ae
      } = ee, Re = ee.getSize(), ne = Qe.reduce(((ee, Qe) => Qe.getTotalVertices() > ee ? Qe.getTotalVertices() : ee), -Number.MAX_VALUE);
      return {
        byteOffset: je,
        byteStride: le,
        componentCount: Re,
        type: Me,
        count: ne * Re,
        normalized: ae,
        totalVertices: ne,
        kind: ee.getKind()
      }
    }

    function sj(ee) {
      switch (ee) {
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

    function bj(ee) {
      switch (ee) {
        case oe.d.PositionKind:
        case oe.d.NormalKind:
        case oe.d.TangentKind:
        case oe.d.ColorKind:
        case oe.d.MatricesIndicesKind:
        case oe.d.MatricesIndicesExtraKind:
        case oe.d.MatricesWeightsKind:
        case oe.d.MatricesWeightsExtraKind:
        case oe.d.UVKind:
        case oe.d.UV2Kind:
        case oe.d.UV3Kind:
        case oe.d.UV4Kind:
        case oe.d.UV5Kind:
        case oe.d.UV6Kind:
          return !0
      }
      return !1
    }

    function dj(ee) {
      const Qe = Math.sqrt(ee.x * ee.x + ee.y * ee.y + ee.z * ee.z);
      Qe > 0 && (ee.x /= Qe, ee.y /= Qe, ee.z /= Qe)
    }

    function kj(ee) {
      return ee.x *= -1, ee
    }

    function Oj(ee) {
      if (ee.x * ee.x + ee.y * ee.y > .5) {
        const Qe = Math.abs(ee.x),
          je = Math.abs(ee.y);
        if (Qe > je) {
          const je = Math.sign(ee.x);
          ee.x = Qe, ee.y *= -je, ee.z *= -je, ee.w *= je
        } else {
          const Qe = Math.sign(ee.y);
          ee.x *= -Qe, ee.y = je, ee.z *= Qe, ee.w *= -Qe
        }
      } else {
        const Qe = Math.abs(ee.z),
          je = Math.abs(ee.w);
        if (Qe > je) {
          const je = Math.sign(ee.z);
          ee.x *= -je, ee.y *= je, ee.z = Qe, ee.w *= -je
        } else {
          const Qe = Math.sign(ee.w);
          ee.x *= Qe, ee.y *= -Qe, ee.z *= -Qe, ee.w = je
        }
      }
      return ee
    }

    function Xj(ee) {
      ee.fle(-ee.z, ee.w, ee.x, -ee.y)
    }

    function xj(ee, Qe) {
      const je = le.Qf.FromArrayToRef(Qe.translation || [0, 0, 0], 0, le.TmpVectors.Qf[0]),
        Me = le.Quaternion.FromArrayToRef(Qe.rotation || [0, 0, 0, 1], 0, le.TmpVectors.Quaternion[0]),
        ae = le.Matrix.ComposeToRef(yj, Me, je, le.TmpVectors.Matrix[0]),
        Re = le.Qf.FromArrayToRef(ee.translation || [0, 0, 0], 0, le.TmpVectors.Qf[2]),
        ne = le.Quaternion.FromArrayToRef(ee.rotation || [0, 0, 0, 1], 0, le.TmpVectors.Quaternion[1]),
        Ye = le.Matrix.ComposeToRef(yj, ne, Re, le.TmpVectors.Matrix[1]);
      ae.multiplyToRef(Ye, Ye), Ye.decompose(void 0, Me, je), je.equalsWithEpsilon(Wj, Uj.c) ? delete Qe.translation : Qe.translation = je.XRe(), Me.equalsWithEpsilon(Cj, Uj.c) ? delete Qe.rotation : Qe.rotation = Me.XRe(), Qe.scale && delete Qe.scale
    }

    function Ej(ee, Qe) {
      if (!(Qe instanceof Ke.c)) return !1;
      if (!(1 === Qe.getChildren().length && 0 === ee.getChildren().length && ee.parent === Qe)) return !1;
      const je = ee.yE(),
        le = ee instanceof Tj.h && !je.useRightHandedSystem ? Ij : yj;
      return !!Qe.JK.equalsWithEpsilon(le, Uj.c) || (te.d.Warn(`Cannot collapse node ${ee.name} into parent node ${Qe.name} with modified scaling.`), !1)
    }

    function Vj(ee) {
      if (ee instanceof Array) {
        const Qe = new Float32Array(ee);
        return new Uint8Array(Qe.buffer, Qe.byteOffset, Qe.byteLength)
      }
      return ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee)
    }

    function uj(ee, Qe) {
      for (const [je, le] of Object.entries(ee)) {
        const Me = Qe[je];
        (Array.isArray(le) && Array.isArray(Me) && Zj(le, Me) || le === Me) && delete ee[je]
      }
      return ee
    }

    function Zj(ee, Qe) {
      return ee.length === Qe.length && ee.every(((ee, je) => ee === Qe[je]))
    }
    const Dj = new Map([
      [Int8Array, (ee, Qe, je) => ee.setInt8(Qe, je)],
      [Uint8Array, (ee, Qe, je) => ee.setUint8(Qe, je)],
      [Uint8ClampedArray, (ee, Qe, je) => ee.setUint8(Qe, je)],
      [Int16Array, (ee, Qe, je) => ee.setInt16(Qe, je, !0)],
      [Uint16Array, (ee, Qe, je) => ee.setUint16(Qe, je, !0)],
      [Int32Array, (ee, Qe, je) => ee.setInt32(Qe, je, !0)],
      [Uint32Array, (ee, Qe, je) => ee.setUint32(Qe, je, !0)],
      [Float32Array, (ee, Qe, je) => ee.setFloat32(Qe, je, !0)],
      [Float64Array, (ee, Qe, je) => ee.setFloat64(Qe, je, !0)]
    ]);
    class el {
      writeTypedArray(ee) {
        this._checkGrowBuffer(ee.byteLength);
        const Qe = Dj.get(ee.constructor);
        for (let je = 0; je < ee.length; je++) Qe(this._dataView, this._byteOffset, ee[je]), this._byteOffset += ee.BYTES_PER_ELEMENT
      }
      constructor(ee) {
        this._data = new Uint8Array(ee), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(ee) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, ee), this._byteOffset++
      }
      writeInt8(ee) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, ee), this._byteOffset++
      }
      writeInt16(ee) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, ee, !0), this._byteOffset += 2
      }
      writeUInt16(ee) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, ee, !0), this._byteOffset += 2
      }
      writeInt32(ee) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, ee, !0), this._byteOffset += 4
      }
      writeUInt32(ee) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, ee, !0), this._byteOffset += 4
      }
      writeFloat32(ee) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, ee, !0), this._byteOffset += 4
      }
      writeFloat64(ee) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, ee, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(ee) {
        const Qe = this.byteOffset + ee;
        if (Qe > this._data.byteLength) {
          const ee = new Uint8Array(2 * Qe);
          ee.set(this._data), this._data = ee, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Ql(ee) {
      return ee % 4 === 0 ? 4 : ee % 2 === 0 ? 2 : 1
    }
    class jl {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ee) {
        let Qe = 0;
        this._bufferViewToData.forEach((ee => {
          Qe += ee.byteLength
        }));
        const je = new el(Qe),
          le = Array.from(this._bufferViewToData.keys()).sort(((ee, Qe) => Ql(Qe.byteLength) - Ql(ee.byteLength)));
        for (const Me of le) {
          Me.byteOffset = je.byteOffset, ee.push(Me);
          const Qe = ee.length - 1,
            le = this.getPropertiesWithBufferView(Me);
          for (const ee of le) ee.bufferView = Qe;
          je.writeTypedArray(this._bufferViewToData.get(Me)), this._bufferViewToData.delete(Me)
        }
        return je.getOutputData()
      }
      createBufferView(ee, Qe) {
        const je = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ee.byteLength,
          byteStride: Qe
        };
        return this._bufferViewToData.set(je, ee), je
      }
      createAccessor(ee, Qe, je, le, Me, ae, Re) {
        this._verifyBufferView(ee);
        const ne = {
          bufferView: void 0,
          componentType: je,
          count: le,
          type: Qe,
          min: ae?.min,
          max: ae?.max,
          normalized: Re,
          byteOffset: Me
        };
        return this.setBufferView(ne, ee), this._accessorToBufferView.set(ne, ee), ne
      }
      setBufferView(ee, Qe) {
        this._verifyBufferView(Qe);
        this.getPropertiesWithBufferView(Qe).push(ee)
      }
      removeBufferView(ee) {
        const Qe = this.getPropertiesWithBufferView(ee);
        for (const je of Qe) void 0 !== je.bufferView && delete je.bufferView;
        this._bufferViewToData.delete(ee), this._bufferViewToProperties.delete(ee), this._accessorToBufferView.forEach(((Qe, je) => {
          Qe === ee && (void 0 !== je.byteOffset && delete je.byteOffset, this._accessorToBufferView.delete(je))
        }))
      }
      getBufferView(ee) {
        const Qe = this._accessorToBufferView.get(ee);
        return this._verifyBufferView(Qe), Qe
      }
      getPropertiesWithBufferView(ee) {
        return this._verifyBufferView(ee), this._bufferViewToProperties.set(ee, this._bufferViewToProperties.get(ee) ?? []), this._bufferViewToProperties.get(ee)
      }
      getData(ee) {
        return this._verifyBufferView(ee), this._bufferViewToData.get(ee)
      }
      _verifyBufferView(ee) {
        if (void 0 === ee || !this._bufferViewToData.has(ee)) throw new Error(`BufferView ${ee} not found in BufferManager.`)
      }
    }
    var ll = je(44635);
    (0, ll.d)();
    var Ml = je(44886);
    (0, Ml.g)();
    var al = je(44687),
      Rl = je(45513);
    (0, Rl.e)();
    let nl = (() => {
      var ee;
      let Qe, je, le = [],
        Me = [],
        ae = [],
        Re = [];
      return ee = class {
        get influence() {
          return this._influence
        }
        set influence(ee) {
          if (this._influence === ee) return;
          const Qe = this._influence;
          this._influence = ee, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Qe || 0 === ee)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ee) {
          this._animationPropertiesOverride = ee
        }
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ee, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new ej.e, this._onDataLayoutChanged = new ej.e, this.id = (0, Fe.k)(this, le, void 0), this.morphTargetManager = ((0, Fe.k)(this, Me), (0, Fe.k)(this, ae, null)), this._animationPropertiesOverride = ((0, Fe.k)(this, Re), null), this.id = ee, this.morphTargetManager = ne, this._scene = je || fe.b.LastCreatedScene, this.influence = Qe, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        Uoe(ee) {
          const Qe = this.hasPositions;
          this._positions = ee, Qe !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ee) {
          const Qe = this.hasNormals;
          this._normals = ee, Qe !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ee) {
          const Qe = this.hasTangents;
          this._tangents = ee, Qe !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ee) {
          const Qe = this.hasUVs;
          this._uvs = ee, Qe !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ee) {
          const Qe = this.hasUV2s;
          this._uv2s = ee, Qe !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ee) {
          const Qe = this.hasColors;
          this._colors = ee, Qe !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Qe = hQ.c.Clone((() => new ee(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Qe._positions = this._positions, Qe._normals = this._normals, Qe._tangents = this._tangents, Qe._uvs = this._uvs, Qe._uv2s = this._uv2s, Qe._colors = this._colors, Qe
        }
        serialize() {
          const ee = {};
          return ee.name = this.name, ee.influence = this.influence, null != this.id && (ee.id = this.id), ee.uniqueId = this.uniqueId, ee.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ee.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ee.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ee.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ee.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ee.colors = Array.prototype.slice.call(this.getColors())), hQ.c.AppendSerializedAnimations(this, ee), ee
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Qe, je) {
          let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const Me = new ee(Qe.name, Qe.influence, je, le);
          if (Me.Uoe(Qe.positions), null != Qe.id && (Me.id = Qe.id), Qe.normals && Me.setNormals(Qe.normals), Qe.tangents && Me.setTangents(Qe.tangents), Qe.uvs && Me.setUVs(Qe.uvs), Qe.uv2s && Me.setUV2s(Qe.uv2s), Qe.colors && Me.setColors(Qe.colors), Qe.animations) {
            for (let ee = 0; ee < Qe.animations.length; ee++) {
              const je = Qe.animations[ee],
                le = (0, sQ.c)("BABYLON.Animation");
              le && Me.animations.push(le.Parse(je))
            }
            Qe.autoAnimate && je && je.beginAnimation(Me, Qe.autoAnimateFrom, Qe.autoAnimateTo, Qe.autoAnimateLoop, Qe.autoAnimateSpeed || 1)
          }
          return Me
        }
        static FromMesh(Qe, je, le) {
          je || (je = Qe.name);
          const Me = new ee(je, le, Qe.yE(), Qe.morphTargetManager);
          return Me.Uoe(Qe.getVerticesData(Ie.m.PositionKind)), Qe.isVerticesDataPresent(Ie.m.NormalKind) && Me.setNormals(Qe.getVerticesData(Ie.m.NormalKind)), Qe.isVerticesDataPresent(Ie.m.TangentKind) && Me.setTangents(Qe.getVerticesData(Ie.m.TangentKind)), Qe.isVerticesDataPresent(Ie.m.UVKind) && Me.setUVs(Qe.getVerticesData(Ie.m.UVKind)), Qe.isVerticesDataPresent(Ie.m.UV2Kind) && Me.setUV2s(Qe.getVerticesData(Ie.m.UV2Kind)), Qe.isVerticesDataPresent(Ie.m.ColorKind) && Me.setColors(Qe.getVerticesData(Ie.m.ColorKind)), Me
        }
      }, (() => {
        const ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, ge.J)()], je = [(0, ge.J)()], (0, Fe.h)(null, null, Qe, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ee => "id" in ee,
            get: ee => ee.id,
            set: (ee, Qe) => {
              ee.id = Qe
            }
          },
          metadata: ne
        }, le, Me), (0, Fe.h)(null, null, je, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ee => "morphTargetManager" in ee,
            get: ee => ee.morphTargetManager,
            set: (ee, Qe) => {
              ee.morphTargetManager = Qe
            }
          },
          metadata: ne
        }, ae, Re), ne && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ne
        })
      })(), ee
    })();
    var Yl, rl = je(45580),
      ol = je(44679);
    ! function(ee) {
      ee[ee.INTANGENT = 0] = "INTANGENT", ee[ee.OUTTANGENT = 1] = "OUTTANGENT"
    }(Yl || (Yl = {}));
    class Kl {
      static _IsTransformable(ee) {
        return ee && (ee instanceof Ke.c || ee instanceof ll.b || ee instanceof ol.b)
      }
      static _CreateNodeAnimation(ee, Qe, je, le, ae) {
        if (this._IsTransformable(ee)) {
          const Re = [],
            ne = [],
            Ye = Qe.getKeys(),
            re = Kl._CalculateMinMaxKeyFrames(Ye),
            oe = Kl._DeduceInterpolation(Ye, je, le),
            Ke = oe.interpolationType,
            ie = oe.shouldBakeAnimation;
          if (ie ? Kl._CreateBakedAnimation(ee, Qe, je, re.min, re.max, Qe.framePerSecond, ae, Re, ne, re, le) : "LINEAR" === Ke || "STEP" === Ke ? Kl._CreateLinearOrStepAnimation(ee, Qe, je, Re, ne, le) : "CUBICSPLINE" === Ke ? Kl._CreateCubicSplineAnimation(ee, Qe, je, Re, ne, le) : Kl._CreateBakedAnimation(ee, Qe, je, re.min, re.max, Qe.framePerSecond, ae, Re, ne, re, le), Re.length && ne.length) {
            return {
              inputs: Re,
              outputs: ne,
              samplerInterpolation: Ke,
              inputsMin: ie ? re.min : Me.Tools.FloatRound(re.min / Qe.framePerSecond),
              inputsMax: ie ? re.max : Me.Tools.FloatRound(re.max / Qe.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ee) {
        let Qe = null,
          je = "VEC3",
          le = !1;
        const ae = ee.targetProperty.split(".");
        switch (ae[0]) {
          case "JK":
            Qe = "scale";
            break;
          case "position":
            Qe = "translation";
            break;
          case "rotation":
            je = "VEC4", Qe = "rotation";
            break;
          case "rotationQuaternion":
            je = "VEC4", le = !0, Qe = "rotation";
            break;
          case "influence":
            je = "SCALAR", Qe = "weights";
            break;
          default:
            Me.Tools.Error(`Unsupported animatable property ${ae[0]}`)
        }
        return Qe ? {
          animationChannelTargetPath: Qe,
          dataAccessorType: je,
          useQuaternion: le
        } : (Me.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        let Ke;
        if (Kl._IsTransformable(ee) && ee.animations)
          for (const ie of ee.animations) {
            if (oe && !oe(ie)) continue;
            const Me = Kl._DeduceAnimationInfo(ie);
            Me && (Ke = {
              name: ie.name,
              samplers: [],
              channels: []
            }, Kl._AddAnimation(`${ie.name}`, ie.hasRunningRuntimeAnimations ? Qe : Ke, ee, ie, Me.dataAccessorType, Me.animationChannelTargetPath, le, ae, Re, ne, Me.useQuaternion, Ye, re), Ke.samplers.length && Ke.channels.length && je.push(Ke))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        let Ke;
        if (ee instanceof rl.e) {
          const Me = ee.morphTargetManager;
          if (Me)
            for (let ie = 0; ie < Me.numTargets; ++ie) {
              const Ae = Me.getTarget(ie);
              for (const we of Ae.animations) {
                if (oe && !oe(we)) continue;
                const Ae = new Rl.c(`${we.name}`, "influence", we.framePerSecond, we.dataType, we.ge, we.enableBlending),
                  fe = [],
                  Ne = we.getKeys();
                for (let ee = 0; ee < Ne.length; ++ee) {
                  const Qe = Ne[ee];
                  for (let ee = 0; ee < Me.numTargets; ++ee) ee == ie ? fe.push(Qe) : fe.push({
                    frame: Qe.frame,
                    value: 0
                  })
                }
                Ae.setKeys(fe, !0);
                const Pe = Kl._DeduceAnimationInfo(Ae);
                Pe && (Ke = {
                  name: Ae.name,
                  samplers: [],
                  channels: []
                }, Kl._AddAnimation(we.name, we.hasRunningRuntimeAnimations ? Qe : Ke, ee, Ae, Pe.dataAccessorType, Pe.animationChannelTargetPath, le, ae, Re, ne, Pe.useQuaternion, Ye, re, Me.numTargets), Ke.samplers.length && Ke.channels.length && je.push(Ke))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        let oe;
        if (ee.animationGroups) {
          const Ke = ee.animationGroups;
          for (const ie of Ke) {
            const Ke = new Map,
              Ae = new Map,
              we = new Set,
              fe = ie.to - ie.from;
            oe = {
              name: ie.name,
              channels: [],
              samplers: []
            };
            for (let Qe = 0; Qe < ie.targetedAnimations.length; ++Qe) {
              const re = ie.targetedAnimations[Qe],
                fe = re.target,
                Ne = re.animation;
              if (Ye && !Ye(Ne)) continue;
              const Pe = ne.has(fe);
              if (this._IsTransformable(fe) || 1 === fe.length && this._IsTransformable(fe[0])) {
                const ee = Kl._DeduceAnimationInfo(re.animation);
                if (ee) {
                  const Qe = this._IsTransformable(fe) ? fe : this._IsTransformable(fe[0]) ? fe[0] : null;
                  Qe && Kl._AddAnimation(`${Ne.name}`, oe, Qe, Ne, ee.dataAccessorType, ee.animationChannelTargetPath, je, le, Me, ae, ee.useQuaternion, Re, Pe)
                }
              } else if (fe instanceof nl || 1 === fe.length && fe[0] instanceof nl) {
                if (Kl._DeduceAnimationInfo(re.animation)) {
                  const Qe = fe instanceof nl ? fe : fe[0];
                  if (Qe) {
                    const je = ee.morphTargetManagers.find((ee => {
                      for (let je = 0; je < ee.numTargets; ++je)
                        if (ee.getTarget(je) === Qe) return !0;
                      return !1
                    }));
                    if (je) {
                      const le = ee.meshes.find((ee => ee.morphTargetManager === je));
                      le && (Ke.has(le) || Ke.set(le, new Map), Ke.get(le)?.set(Qe, Ne), we.add(le), Ae.set(le, Ne))
                    }
                  }
                }
              }
            }
            we.forEach((ee => {
              const Qe = ee.morphTargetManager;
              let ne = null;
              const Ye = [],
                re = Ae.get(ee).getKeys(),
                we = re.length;
              for (let je = 0; je < we; ++je)
                for (let le = 0; le < Qe.numTargets; ++le) {
                  const Me = Qe.getTarget(le),
                    ae = Ke.get(ee);
                  if (ae) {
                    const Qe = ae.get(Me);
                    Qe ? (ne || (ne = new Rl.c(`${ie.name}_${ee.name}_MorphWeightAnimation`, "influence", Qe.framePerSecond, Rl.c.ANIMATIONTYPE_FLOAT, Qe.ge, Qe.enableBlending)), Ye.push(Qe.getKeys()[je])) : Ye.push({
                      frame: ie.from + fe / we * je,
                      value: Me.influence,
                      inTangent: re[0].inTangent ? 0 : void 0,
                      outTangent: re[0].outTangent ? 0 : void 0
                    })
                  }
                }
              ne.setKeys(Ye, !0);
              const Ne = Kl._DeduceAnimationInfo(ne);
              Ne && Kl._AddAnimation(`${ie.name}_${ee.name}_MorphWeightAnimation`, oe, ee, ne, Ne.dataAccessorType, Ne.animationChannelTargetPath, je, le, Me, ae, Ne.useQuaternion, Re, !1, Qe?.numTargets)
            })), oe.channels.length && oe.samplers.length && (re?.set(ie, Qe.length), Qe.push(oe))
          }
        }
      }
      static _AddAnimation(ee, Qe, je, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we) {
        const fe = Kl._CreateNodeAnimation(je, Me, Re, Ke, ie);
        let Ne, Pe, me, pe, ce, ve;
        if (fe) {
          if (we) {
            let ee, Qe = 0;
            const je = [];
            for (; fe.inputs.length > 0;) ee = fe.inputs.shift(), Qe % we == 0 && je.push(ee), Qe++;
            fe.inputs = je
          }
          const ee = ne.get(je),
            Me = new Float32Array(fe.inputs);
          Ne = Ye.createBufferView(Me), Pe = Ye.createAccessor(Ne, "SCALAR", 5126, fe.inputs.length, void 0, {
            min: [fe.inputsMin],
            max: [fe.inputsMax]
          }), oe.push(Pe), me = oe.length - 1;
          const re = new le.Quaternion,
            Ke = new le.Qf,
            ie = new le.Qf,
            Se = je instanceof ll.b,
            he = sj(ae),
            Ge = new Float32Array(fe.outputs.length * he);
          fe.outputs.forEach((function(ee, Qe) {
            let je = ee;
            switch (Re) {
              case "translation":
                Ae && (le.Qf.FromArrayToRef(ee, 0, ie), kj(ie), ie.toArray(je));
                break;
              case "rotation":
                4 === ee.length ? le.Quaternion.FromArrayToRef(ee, 0, re) : (je = new Array(4), le.Qf.FromArrayToRef(ee, 0, Ke), le.Quaternion.FromEulerVectorToRef(Ke, re)), Ae && (Oj(re), Se && Xj(re)), re.toArray(je)
            }
            Ge.set(je, Qe * he)
          })), Ne = Ye.createBufferView(Ge), Pe = Ye.createAccessor(Ne, ae, 5126, fe.outputs.length), oe.push(Pe), pe = oe.length - 1, ce = {
            interpolation: fe.samplerInterpolation,
            input: me,
            output: pe
          }, Qe.samplers.push(ce), ve = {
            sampler: Qe.samplers.length - 1,
            target: {
              node: ee,
              path: Re
            }
          }, Qe.channels.push(ve)
        }
      }
      static _CreateBakedAnimation(ee, Qe, je, ae, Re, ne, Ye, re, oe, Ke, ie) {
        let Ae;
        const we = le.Quaternion.Identity();
        let fe, Ne, Pe, me, pe, ce = null,
          ve = null;
        Ke.min = Me.Tools.FloatRound(ae / ne);
        const Se = Qe.getKeys();
        for (let le = 0, he = Se.length; le < he; ++le) {
          if (Ne = Se[le], le + 1 < he)
            if (Pe = Se[le + 1], Ne.value.equals && Ne.value.equals(Pe.value) || Ne.value === Pe.value) {
              if (0 !== le) continue;
              pe = Ne.frame
            } else pe = Pe.frame;
          else {
            if (me = Se[le - 1], Ne.value.equals && Ne.value.equals(me.value) || Ne.value === me.value) continue;
            pe = Re
          }
          if (pe)
            for (let le = Ne.frame; le <= pe; le += Ye) {
              if (fe = Me.Tools.FloatRound(le / ne), fe === ce) continue;
              ce = fe, ve = fe;
              const ae = {
                key: 0,
                repeatCount: 0,
                ge: Qe.ge
              };
              Ae = Qe._interpolate(le, ae), Kl._SetInterpolatedValue(ee, Ae, fe, Qe, je, we, re, oe, ie)
            }
        }
        ve && (Ke.max = ve)
      }
      static _ConvertFactorToVector3OrQuaternion(ee, Qe, je, ae, Re) {
        const ne = Kl._GetBasePositionRotationOrScale(Qe, ae, Re),
          Ye = je.targetProperty.split("."),
          re = Ye ? Ye[1] : "",
          oe = Re ? le.Quaternion.FromArray(ne).normalize() : le.Qf.FromArray(ne);
        switch (re) {
          case "x":
          case "y":
          case "z":
            oe[re] = ee;
            break;
          case "w":
            oe.w = ee;
            break;
          default:
            Me.Tools.Error(`glTFAnimation: Unsupported component name "${re}"!`)
        }
        return oe
      }
      static _SetInterpolatedValue(ee, Qe, je, Me, ae, Re, ne, Ye, re) {
        let oe;
        ne.push(je), "weights" !== ae ? (Me.dataType === Rl.c.ANIMATIONTYPE_FLOAT && (Qe = this._ConvertFactorToVector3OrQuaternion(Qe, ee, Me, ae, re)), "rotation" === ae ? (re ? Re = Qe : (oe = Qe, le.Quaternion.RotationYawPitchRollToRef(oe.y, oe.x, oe.z, Re)), Ye.push(Re.XRe())) : (oe = Qe, Ye.push(oe.XRe()))) : Ye.push([Qe])
      }
      static _CreateLinearOrStepAnimation(ee, Qe, je, le, Me, ae) {
        for (const Re of Qe.getKeys()) le.push(Re.frame / Qe.framePerSecond), Kl._AddKeyframeValue(Re, Qe, Me, je, ee, ae)
      }
      static _CreateCubicSplineAnimation(ee, Qe, je, le, Me, ae) {
        Qe.getKeys().forEach((function(Re) {
          le.push(Re.frame / Qe.framePerSecond), Kl._AddSplineTangent(Yl.INTANGENT, Me, je, "CUBICSPLINE", Re, ae), Kl._AddKeyframeValue(Re, Qe, Me, je, ee, ae), Kl._AddSplineTangent(Yl.OUTTANGENT, Me, je, "CUBICSPLINE", Re, ae)
        }))
      }
      static _GetBasePositionRotationOrScale(ee, Qe, je) {
        let Me;
        if ("rotation" === Qe)
          if (je) {
            Me = (ee.rotationQuaternion ?? le.Quaternion.Identity()).XRe()
          } else {
            Me = (ee.rotation ?? le.Qf.Zero()).XRe()
          }
        else if ("translation" === Qe) {
          Me = (ee.position ?? le.Qf.Zero()).XRe()
        } else {
          Me = (ee.JK ?? le.Qf.One()).XRe()
        }
        return Me
      }
      static _AddKeyframeValue(ee, Qe, je, ae, Re, ne) {
        let Ye;
        const re = Qe.dataType;
        if (re === Rl.c.ANIMATIONTYPE_VECTOR3) {
          let Qe = ee.value.XRe();
          if ("rotation" === ae) {
            const ee = le.Qf.FromArray(Qe);
            Qe = le.Quaternion.RotationYawPitchRoll(ee.y, ee.x, ee.z).XRe()
          }
          je.push(Qe)
        } else if (re === Rl.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === ae) je.push([ee.value]);
          else if (Ye = this._ConvertFactorToVector3OrQuaternion(ee.value, Re, Qe, ae, ne), Ye) {
            if ("rotation" === ae) {
              const ee = ne ? Ye : le.Quaternion.RotationYawPitchRoll(Ye.y, Ye.x, Ye.z).normalize();
              je.push(ee.XRe())
            }
            je.push(Ye.XRe())
          }
        } else re === Rl.c.ANIMATIONTYPE_QUATERNION ? je.push(ee.value.normalize().XRe()) : Me.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ee, Qe, je) {
        let le, Me, ae = !1;
        if ("rotation" === Qe && !je) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Re = 0, ne = ee.length; Re < ne; ++Re)
          if (Me = ee[Re], Me.inTangent || Me.outTangent)
            if (le) {
              if ("CUBICSPLINE" !== le) {
                le = "LINEAR", ae = !0;
                break
              }
            } else le = "CUBICSPLINE";
        else if (le) {
          if ("CUBICSPLINE" === le || Me.interpolation && 1 === Me.interpolation && "STEP" !== le) {
            le = "LINEAR", ae = !0;
            break
          }
        } else le = Me.interpolation && 1 === Me.interpolation ? "STEP" : "LINEAR";
        return le || (le = "LINEAR"), {
          interpolationType: le,
          shouldBakeAnimation: ae
        }
      }
      static _AddSplineTangent(ee, Qe, je, Me, ae, Re) {
        let ne;
        const Ye = ee === Yl.INTANGENT ? ae.inTangent : ae.outTangent;
        if ("CUBICSPLINE" === Me) {
          if ("rotation" === je)
            if (Ye)
              if (Re) ne = Ye.XRe();
              else {
                const ee = Ye;
                ne = le.Quaternion.RotationYawPitchRoll(ee.y, ee.x, ee.z).XRe()
              }
          else ne = [0, 0, 0, 0];
          else ne = "weights" === je ? Ye ? [Ye] : [0] : Ye ? Ye.XRe() : [0, 0, 0];
          Qe.push(ne)
        }
      }
      static _CalculateMinMaxKeyFrames(ee) {
        let Qe = 1 / 0,
          je = -1 / 0;
        return ee.forEach((function(ee) {
          Qe = Math.min(Qe, ee.frame), je = Math.max(je, ee.frame)
        })), {
          min: Qe,
          max: je
        }
      }
    }

    function il(ee, Qe, je, ae, Re, ne) {
      const Ye = {
          attributes: {},
          influence: ee.influence,
          name: ee.name
        },
        re = Qe.geometry;
      if (!re) return Me.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), Ye;
      const Ke = ne ? -1 : 1,
        ie = le.Qf.Zero();
      let Ae, we;
      if (ee.hasPositions) {
        const ae = ee.getPositions(),
          ne = re.getVerticesData(oe.d.PositionKind);
        if (ne) {
          const ee = new Float32Array(ne.length),
            Qe = [1 / 0, 1 / 0, 1 / 0],
            Me = [-1 / 0, -1 / 0, -1 / 0];
          we = ne.length / 3, Ae = 0;
          for (let je = Ae; je < we; ++je) {
            const Re = le.Qf.FromArray(ne, 3 * je);
            le.Qf.FromArray(ae, 3 * je).subtractToRef(Re, ie), ie.x *= Ke, Qe[0] = Math.min(Qe[0], ie.x), Me[0] = Math.max(Me[0], ie.x), Qe[1] = Math.min(Qe[1], ie.y), Me[1] = Math.max(Me[1], ie.y), Qe[2] = Math.min(Qe[2], ie.z), Me[2] = Math.max(Me[2], ie.z), ee[3 * je] = ie.x, ee[3 * je + 1] = ie.y, ee[3 * je + 2] = ie.z
          }
          const re = je.createBufferView(ee, 12),
            oe = je.createAccessor(re, "VEC3", 5126, ae.length / 3, 0, {
              min: Qe,
              max: Me
            });
          Re.push(oe), Ye.attributes.POSITION = Re.length - 1
        } else Me.Tools.Warn(`Morph target positions for mesh ${Qe.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ee.hasNormals) {
        const ae = ee.getNormals(),
          ne = re.getVerticesData(oe.d.NormalKind);
        if (ne) {
          const ee = new Float32Array(ne.length);
          we = ne.length / 3, Ae = 0;
          for (let je = Ae; je < we; ++je) {
            const Qe = le.Qf.FromArray(ne, 3 * je).normalize();
            le.Qf.FromArray(ae, 3 * je).normalize().subtractToRef(Qe, ie), ee[3 * je] = ie.x * Ke, ee[3 * je + 1] = ie.y, ee[3 * je + 2] = ie.z
          }
          const Qe = je.createBufferView(ee, 12),
            Me = je.createAccessor(Qe, "VEC3", 5126, ae.length / 3, 0);
          Re.push(Me), Ye.attributes.NORMAL = Re.length - 1
        } else Me.Tools.Warn(`Morph target normals for mesh ${Qe.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ee.hasTangents) {
        const ae = ee.getTangents(),
          ne = re.getVerticesData(oe.d.TangentKind);
        if (ne) {
          we = ne.length / 4;
          const ee = new Float32Array(3 * we);
          Ae = 0;
          for (let je = Ae; je < we; ++je) {
            const Qe = le.Qf.FromArray(ne, 4 * je);
            dj(Qe);
            const Me = le.Qf.FromArray(ae, 3 * je);
            dj(Me), Me.subtractToRef(Qe, ie), ee[3 * je] = ie.x * Ke, ee[3 * je + 1] = ie.y, ee[3 * je + 2] = ie.z
          }
          const Qe = je.createBufferView(ee, 12),
            Me = je.createAccessor(Qe, "VEC3", 5126, we, 0);
          Re.push(Me), Ye.attributes.TANGENT = Re.length - 1
        } else Me.Tools.Warn(`Morph target tangents for mesh ${Qe.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ee.hasColors) {
        const ae = ee.getColors(),
          ne = re.getVerticesData(oe.d.ColorKind),
          Ke = re.getVertexBuffer(oe.d.ColorKind);
        if (ne && Ke) {
          const ee = Ke.getSize();
          we = ne.length / ee;
          const Qe = new Float32Array(we * ee);
          Ae = 0;
          for (let je = Ae; je < we; ++je)
            if (3 === ee) {
              const Me = le.Qf.FromArray(ne, je * ee);
              le.Qf.FromArray(ae, je * ee).subtractToRef(Me, ie), Qe[3 * je] = ie.x, Qe[3 * je + 1] = ie.y, Qe[3 * je + 2] = ie.z
            } else if (4 === ee) {
            const Me = new le.Vector4,
              Re = le.Vector4.FromArray(ne, je * ee);
            le.Vector4.FromArray(ae, je * ee).subtractToRef(Re, Me), Qe[4 * je] = Me.x, Qe[4 * je + 1] = Me.y, Qe[4 * je + 2] = Me.z, Qe[4 * je + 3] = Me.w
          } else Me.Tools.Warn(`Unsupported number of components for color attribute: ${ee}`);
          const re = je.createBufferView(Qe, 4 * ee),
            oe = je.createAccessor(re, 3 === ee ? "VEC3" : "VEC4", 5126, we, 0);
          Re.push(oe), Ye.attributes.COLOR_0 = Re.length - 1
        } else Me.Tools.Warn(`Morph target colors for mesh ${Qe.name} were not exported. Mesh does not have colors vertex data`)
      }
      return Ye
    }
    var Al = je(57410);
    class wl {}
    wl.DEFAULT_COLOR = Oe.d.White(), wl.DEFAULT_WIDTH_ATTENUATED = 1, wl.DEFAULT_WIDTH = .1;
    var fl = je(45509);
    class Nl {
      constructor(ee) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ee
      }
      moveTo(ee, Qe) {
        this._currentPath = new fl.j(ee, Qe), this._tempPaths.push(this._currentPath)
      }
      lineTo(ee, Qe) {
        this._currentPath.addLineTo(ee, Qe)
      }
      quadraticCurveTo(ee, Qe, je, le) {
        this._currentPath.addQuadraticCurveTo(ee, Qe, je, le, this._resolution)
      }
      bezierCurveTo(ee, Qe, je, le, Me, ae) {
        this._currentPath.addBezierCurveTo(ee, Qe, je, le, Me, ae, this._resolution)
      }
      extractHoles() {
        for (const ee of this._tempPaths) ee.area() > 0 ? this._holes.push(ee) : this._paths.push(ee);
        if (!this._paths.length && this._holes.length) {
          const ee = this._holes;
          this._holes = this._paths, this._paths = ee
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

    function Pl(ee, Qe, je, le, Me, ae) {
      const Re = ae.glyphs[ee] || ae.glyphs["?"];
      if (!Re) return null;
      const ne = new Nl(Me);
      if (Re.o) {
        const ee = Re.o.split(" ");
        for (let Me = 0, ae = ee.length; Me < ae;) {
          switch (ee[Me++]) {
            case "m": {
              const ae = parseInt(ee[Me++]) * Qe + je,
                Re = parseInt(ee[Me++]) * Qe + le;
              ne.moveTo(ae, Re);
              break
            }
            case "l": {
              const ae = parseInt(ee[Me++]) * Qe + je,
                Re = parseInt(ee[Me++]) * Qe + le;
              ne.lineTo(ae, Re);
              break
            }
            case "q": {
              const ae = parseInt(ee[Me++]) * Qe + je,
                Re = parseInt(ee[Me++]) * Qe + le,
                Ye = parseInt(ee[Me++]) * Qe + je,
                re = parseInt(ee[Me++]) * Qe + le;
              ne.quadraticCurveTo(Ye, re, ae, Re);
              break
            }
            case "b": {
              const ae = parseInt(ee[Me++]) * Qe + je,
                Re = parseInt(ee[Me++]) * Qe + le,
                Ye = parseInt(ee[Me++]) * Qe + je,
                re = parseInt(ee[Me++]) * Qe + le,
                oe = parseInt(ee[Me++]) * Qe + je,
                Ke = parseInt(ee[Me++]) * Qe + le;
              ne.bezierCurveTo(Ye, re, oe, Ke, ae, Re);
              break
            }
          }
        }
      }
      return ne.extractHoles(), {
        offsetX: Re.ha * Qe,
        shapePath: ne
      }
    }

    function ml(ee, Qe, je, le) {
      const Me = Array.from(ee),
        ae = Qe / le.resolution,
        Re = (le.boundingBox.yMax - le.boundingBox.yMin + le.underlineThickness) * ae,
        ne = [];
      let Ye = 0,
        re = 0;
      for (let oe = 0; oe < Me.length; oe++) {
        const ee = Me[oe];
        if ("\n" === ee) Ye = 0, re -= Re;
        else {
          const Qe = Pl(ee, ae, Ye, re, je, le);
          Qe && (Ye += Qe.offsetX, ne.push(Qe.shapePath))
        }
      }
      return ne
    }
    class pl {
      static ConvertPoints(ee, Qe) {
        if (ee.length && Array.isArray(ee) && "number" === typeof ee[0]) return [ee];
        if (ee.length && Array.isArray(ee[0]) && "number" === typeof ee[0][0]) return ee;
        if (ee.length && !Array.isArray(ee[0]) && ee[0] instanceof ye.q) {
          const Qe = [];
          for (let je = 0; je < ee.length; je++) {
            const le = ee[je];
            Qe.push(le.x, le.y, le.z)
          }
          return [Qe]
        }
        if (ee.length > 0 && Array.isArray(ee[0]) && ee[0].length > 0 && ee[0][0] instanceof ye.q) {
          const Qe = [],
            je = ee;
          for (const ee of je) Qe.push(ee.flatMap((ee => [ee.x, ee.y, ee.z])));
          return Qe
        }
        if (ee instanceof Float32Array) {
          if (Qe?.floatArrayStride) {
            const je = [],
              le = 3 * Qe.floatArrayStride;
            for (let Qe = 0; Qe < ee.length; Qe += le) {
              const Me = new Array(le);
              for (let je = 0; je < le; je++) Me[je] = ee[Qe + je];
              je.push(Me)
            }
            return je
          }
          return [Array.from(ee)]
        }
        if (ee.length && ee[0] instanceof Float32Array) {
          const Qe = [];
          for (const je of ee) Qe.push(Array.from(je));
          return Qe
        }
        return []
      }
      static OmitZeroLengthPredicate(ee, Qe, je) {
        const le = [];
        return Qe.subtract(ee).lengthSquared() > 0 && le.push([ee, Qe]), je.subtract(Qe).lengthSquared() > 0 && le.push([Qe, je]), ee.subtract(je).lengthSquared() > 0 && le.push([je, ee]), 0 === le.length ? null : le
      }
      static OmitDuplicatesPredicate(ee, Qe, je, le) {
        const Me = [];
        return pl._SearchInPoints(ee, Qe, le) || Me.push([ee, Qe]), pl._SearchInPoints(Qe, je, le) || Me.push([Qe, je]), pl._SearchInPoints(je, ee, le) || Me.push([je, ee]), 0 === Me.length ? null : Me
      }
      static _SearchInPoints(ee, Qe, je) {
        for (const le of je)
          for (let je = 0; je < le.length; je++)
            if (le[je]?.equals(ee) && (le[je + 1]?.equals(Qe) || le[je - 1]?.equals(Qe))) return !0;
        return !1
      }
      static MeshesToLines(ee, Qe) {
        const je = [];
        for (let le = 0; le < ee.length; le++) {
          const Me = ee[le],
            ae = Me.getVerticesData(Ie.m.PositionKind),
            Re = Me.xRe();
          if (ae && Re)
            for (let ee = 0, ne = 0; ee < Re.length; ee++) {
              const Ye = 3 * Re[ne++],
                re = 3 * Re[ne++],
                oe = 3 * Re[ne++],
                Ke = new ye.q(ae[Ye], ae[Ye + 1], ae[Ye + 2]),
                ie = new ye.q(ae[re], ae[re + 1], ae[re + 2]),
                Ae = new ye.q(ae[oe], ae[oe + 1], ae[oe + 2]);
              if (Qe) {
                const ne = Qe(Ke, ie, Ae, je, ee, Ye, Me, le, ae, Re);
                if (ne)
                  for (const ee of ne) je.push(ee)
              } else je.push([Ke, ie], [ie, Ae], [Ae, Ke])
            }
        }
        return je
      }
      static ToVector3Array(ee) {
        if (Array.isArray(ee[0])) {
          const Qe = [],
            je = ee;
          for (const ee of je) {
            const je = [];
            for (let Qe = 0; Qe < ee.length; Qe += 3) je.push(new ye.q(ee[Qe], ee[Qe + 1], ee[Qe + 2]));
            Qe.push(je)
          }
          return Qe
        }
        const Qe = ee,
          je = [];
        for (let le = 0; le < Qe.length; le += 3) je.push(new ye.q(Qe[le], Qe[le + 1], Qe[le + 2]));
        return je
      }
      static ToNumberArray(ee) {
        return ee.flatMap((ee => [ee.x, ee.y, ee.z]))
      }
      static GetPointsCountInfo(ee) {
        const Qe = new Array(ee.length);
        let je = 0;
        for (let le = ee.length; le--;) Qe[le] = ee[le].length / 3, je += Qe[le];
        return {
          total: je,
          counts: Qe
        }
      }
      static GetLineLength(ee) {
        if (0 === ee.length) return 0;
        let Qe;
        Qe = "number" === typeof ee[0] ? pl.ToVector3Array(ee) : ee;
        const je = ye.m.Qf[0];
        let le = 0;
        for (let Me = 0; Me < Qe.length - 1; Me++) {
          const ee = Qe[Me];
          le += Qe[Me + 1].subtractToRef(ee, je).length()
        }
        return le
      }
      static GetLineLengthArray(ee, Qe) {
        const je = Qe ? new Float32Array(Qe, 0, ee.length / 3) : new Float32Array(ee.length / 3);
        let le = 0;
        for (let Me = 0, ae = ee.length / 3 - 1; Me < ae; Me++) {
          let Qe = ee[3 * Me + 0],
            ae = ee[3 * Me + 1],
            Re = ee[3 * Me + 2];
          Qe -= ee[3 * Me + 3], ae -= ee[3 * Me + 4], Re -= ee[3 * Me + 5];
          le += Math.sqrt(Qe * Qe + ae * ae + Re * Re), je[Me + 1] = le
        }
        return je
      }
      static SegmentizeSegmentByCount(ee, Qe, je) {
        const le = [],
          Me = Qe.subtract(ee),
          ae = ye.m.Qf[0];
        ae.yje(je);
        const Re = ye.m.Qf[1];
        Me.divideToRef(ae, Re);
        let ne = ee.clone();
        le.push(ne);
        for (let Ye = 0; Ye < je; Ye++) ne = ne.clone(), le.push(ne.addInPlace(Re));
        return le
      }
      static SegmentizeLineBySegmentLength(ee, Qe) {
        const je = ee[0] instanceof ye.q ? pl.GetLineSegments(ee) : "number" === typeof ee[0] ? pl.GetLineSegments(pl.ToVector3Array(ee)) : ee,
          le = [];
        for (const Me of je)
          if (Me.length > Qe) {
            const ee = pl.SegmentizeSegmentByCount(Me.point1, Me.point2, Math.ceil(Me.length / Qe));
            for (const Qe of ee) le.push(Qe)
          } else le.push(Me.point1), le.push(Me.point2);
        return le
      }
      static SegmentizeLineBySegmentCount(ee, Qe) {
        const je = "number" === typeof ee[0] ? pl.ToVector3Array(ee) : ee,
          le = pl.GetLineLength(je) / Qe;
        return pl.SegmentizeLineBySegmentLength(je, le)
      }
      static GetLineSegments(ee) {
        const Qe = [];
        for (let je = 0; je < ee.length - 1; je++) {
          const le = ee[je],
            Me = ee[je + 1],
            ae = Me.subtract(le).length();
          Qe.push({
            point1: le,
            point2: Me,
            length: ae
          })
        }
        return Qe
      }
      static GetMinMaxSegmentLength(ee) {
        const Qe = pl.GetLineSegments(ee).sort((ee => ee.length));
        return {
          min: Qe[0].length,
          max: Qe[Qe.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Me = Qe * je;
        let ae = 0,
          Re = 0;
        const ne = ee.length;
        for (let re = 0; re < ne; re++) {
          if (Me <= ae + ee[re].length) {
            Re = re;
            break
          }
          ae += ee[re].length
        }
        const Ye = (Me - ae) / ee[Re].length;
        return ee[Re].point2.subtractToRef(ee[Re].point1, ye.m.Qf[0]), ye.m.Qf[0].scaleToRef(Ye, ye.m.Qf[1]), le || ye.m.Qf[1].addInPlace(ee[Re].point1), ye.m.Qf[1].clone()
      }
      static GetCircleLinePoints(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Qe;
        const ae = [];
        for (let Re = 0; Re <= Qe; Re++) ae.push(new ye.q(Math.cos(Re * Me) * ee, Math.sin(Re * Me) * le, je));
        return ae
      }
      static GetBezierLinePoints(ee, Qe, je, le) {
        return fl.f.CreateQuadraticBezier(ee, Qe, je, le).getPoints().flatMap((ee => [ee.x, ee.y, ee.z]))
      }
      static GetArrowCap(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ee.clone(), ee.add(Qe.multiplyByFloats(je, je, je))],
          widths: [le, Me, ae, Re]
        }
      }
      static GetPointsFromText(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Re = [],
          ne = ml(ee, Qe, je, le);
        for (const Ye of ne) {
          for (const ee of Ye.paths) {
            const Qe = [],
              je = ee.getPoints();
            for (const ee of je) Qe.push(ee.x, ee.y, Me);
            Re.push(Qe)
          }
          if (ae)
            for (const ee of Ye.holes) {
              const Qe = [],
                je = ee.getPoints();
              for (const ee of je) Qe.push(ee.x, ee.y, Me);
              Re.push(Qe)
            }
        }
        return Re
      }
      static Color3toRGBAUint8(ee) {
        const Qe = new Uint8Array(4 * ee.length);
        for (let je = 0, le = 0; je < ee.length; je++) Qe[le++] = 255 * ee[je].r, Qe[le++] = 255 * ee[je].g, Qe[le++] = 255 * ee[je].b, Qe[le++] = 255;
        return Qe
      }
      static CreateColorsTexture(ee, Qe, je, le) {
        const Me = le.Dw().getCaps().maxTextureSize ?? 1,
          ae = Qe.length > Me ? Me : Qe.length,
          Re = Math.ceil(Qe.length / Me);
        Re > 1 && (Qe = [...Qe, ...Array(ae * Re - Qe.length).fill(Qe[0])]);
        const ne = pl.Color3toRGBAUint8(Qe),
          Ye = new Se.e(ne, ae, Re, oj.d.TEXTUREFORMAT_RGBA, le, !1, !0, je);
        return Ye.name = ee, Ye
      }
      static PrepareEmptyColorsTexture(ee) {
        if (!wl.EmptyColorsTexture) {
          const Qe = new Uint8Array(4);
          wl.EmptyColorsTexture = new Se.e(Qe, 1, 1, oj.d.TEXTUREFORMAT_RGBA, ee, !1, !1, Se.e.NEAREST_NEAREST), wl.EmptyColorsTexture.name = "grlEmptyColorsTexture", wl.EmptyColorsTexture.sE.addOnce((() => {
            wl.EmptyColorsTexture = null
          }))
        }
        return wl.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        wl.EmptyColorsTexture?.dispose(), wl.EmptyColorsTexture = null
      }
      static BooleanToNumber(ee) {
        return ee ? 1 : 0
      }
    }
    class cl extends He.b {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class vl extends se.c {
      isCompatible(ee) {
        return !0
      }
      constructor(ee, Qe, je) {
        je = je || {
          color: wl.DEFAULT_COLOR
        };
        const le = new cl;
        le.GREASED_LINE_HAS_COLOR = !!je.color && !je.useColors, le.GREASED_LINE_SIZE_ATTENUATION = je.sizeAttenuation ?? !1, le.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === je.colorDistributionType, le.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Qe ?? ee.yE()).useRightHandedSystem, le.GREASED_LINE_CAMERA_FACING = je.cameraFacing ?? !0, super(ee, vl.GREASED_LINE_MATERIAL_NAME, 200, le, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = je?.forceGLSL || vl.ForceGLSL, this._scene = Qe ?? ee.yE(), this._engine = this._scene.Dw(), this._cameraFacing = je.cameraFacing ?? !0, this.visibility = je.visibility ?? 1, this.useDash = je.useDash ?? !1, this.dashRatio = je.dashRatio ?? .5, this.dashOffset = je.dashOffset ?? 0, this.width = je.width ? je.width : je.sizeAttenuation ? wl.DEFAULT_WIDTH_ATTENUATED : wl.DEFAULT_WIDTH, this._sizeAttenuation = je.sizeAttenuation ?? !1, this.colorMode = je.colorMode ?? 0, this._color = je.color ?? null, this.useColors = je.useColors ?? !1, this._colorsDistributionType = je.colorDistributionType ?? 0, this.colorsSampling = je.colorsSampling ?? Se.e.NEAREST_NEAREST, this._colors = je.colors ?? null, this.dashCount = je.dashCount ?? 1, this.resolution = je.resolution ?? new ye.o(this._engine.getRenderWidth(), this._engine.getRenderHeight()), je.colorsTexture ? this.colorsTexture = je.colorsTexture : this._colors ? this.colorsTexture = pl.CreateColorsTexture(`${ee.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? wl.DEFAULT_COLOR, pl.PrepareEmptyColorsTexture(this._scene)), this._engine.sE.add((() => {
          pl.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(ee) {
        ee.push("grl_offsets"), ee.push("grl_widths"), ee.push("grl_colorPointers"), ee.push("grl_counters"), this._cameraFacing ? (ee.push("grl_previousAndSide"), ee.push("grl_nextAndCounters")) : ee.push("grl_slopes")
      }
      getSamplers(ee) {
        ee.push("grl_colors")
      }
      getActiveTextures(ee) {
        this.colorsTexture && ee.push(this.colorsTexture)
      }
      getUniforms() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Qe = [{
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
        return this._cameraFacing && Qe.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ee && Qe.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Qe,
          vertex: this._cameraFacing && this._isGLSL(ee) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ee) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ee) {
        if (this._cameraFacing) {
          ee.Zje("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ee.Zje("viewProjection", this._scene.getTransformMatrix());
          const Qe = ye.m.Vector4[0];
          Qe.x = this._aspect, Qe.y = this._resolution.x, Qe.z = this._resolution.y, Qe.w = this.width, ee.updateVector4("grl_aspect_resolution_lineWidth", Qe)
        }
        const Qe = ye.m.Vector4[0];
        Qe.x = pl.BooleanToNumber(this.useDash), Qe.y = this._dashArray, Qe.z = this.dashOffset, Qe.w = this.dashRatio, ee.updateVector4("grl_dashOptions", Qe);
        const je = ye.m.Vector4[1];
        je.x = this.colorMode, je.y = this.visibility, je.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, je.w = pl.BooleanToNumber(this.useColors), ee.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", je), this._color && ee.updateColor3("grl_singleColor", this._color);
        const le = this.colorsTexture ?? wl.EmptyColorsTexture;
        ee.setTexture("grl_colors", le), ee.updateFloat2("grl_textureSize", le?.getSize().width ?? 1, le?.getSize().height ?? 1)
      }
      prepareDefines(ee, Qe, je) {
        ee.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ee.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ee.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ee.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Qe.useRightHandedSystem, ee.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ee.GREASED_LINE_USE_OFFSETS = !!je.offsets
      }
      getClassName() {
        return vl.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Qe) ? function(ee, Qe) {
          if ("vertex" === ee) {
            const ee = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Qe && (ee["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ee
          }
          return "fragment" === ee ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ee, this._cameraFacing) : function(ee, Qe) {
          if ("vertex" === ee) {
            const ee = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Qe && (ee["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ee
          }
          return "fragment" === ee ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(ee, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(ee) {
        this.setColors(ee)
      }
      setColors(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = this._colors?.length ?? 0;
        if (this._colors = ee, null !== ee && 0 !== ee.length) {
          if (!Qe || je)
            if (this.colorsTexture && le === ee.length && !je) {
              const Qe = pl.Color3toRGBAUint8(ee);
              this.colorsTexture.update(Qe)
            } else this.colorsTexture?.dispose(), this.colorsTexture = pl.CreateColorsTexture(`${this._material.name}-colors-texture`, ee, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(ee) {
        this._dashCount = ee, this._dashArray = 1 / ee
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(ee) {
        this._sizeAttenuation = ee, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(ee) {
        this.setColor(ee)
      }
      setColor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ee || null !== this._color && null === ee ? (this._color = ee, Qe || this.markAllDefinesAsDirty()) : this._color = ee
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(ee) {
        this._colorsDistributionType = ee, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(ee) {
        this._aspect = ee.x / ee.y, this._resolution = ee
      }
      serialize() {
        const ee = super.serialize(),
          Qe = {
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
        return this._colors && (Qe.colors = this._colors), this._color && (Qe.color = this._color), ee.greasedLineMaterialOptions = Qe, ee
      }
      parse(ee, Qe, je) {
        super.parse(ee, Qe, je);
        const le = ee.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), le.color && this.setColor(le.color, !0), le.colorDistributionType && (this.colorsDistributionType = le.colorDistributionType), le.colors && (this.colors = le.colors), le.colorsSampling && (this.colorsSampling = le.colorsSampling), le.colorMode && (this.colorMode = le.colorMode), le.useColors && (this.useColors = le.useColors), le.visibility && (this.visibility = le.visibility), le.useDash && (this.useDash = le.useDash), le.dashCount && (this.dashCount = le.dashCount), le.dashRatio && (this.dashRatio = le.dashRatio), le.dashOffset && (this.dashOffset = le.dashOffset), le.width && (this.width = le.width), le.sizeAttenuation && (this.sizeAttenuation = le.sizeAttenuation), le.resolution && (this.resolution = le.resolution), this.colors ? this.colorsTexture = pl.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Qe) : pl.PrepareEmptyColorsTexture(Qe), this.markAllDefinesAsDirty()
      }
      copyTo(ee) {
        const Qe = ee;
        Qe.colorsTexture?.dispose(), this._colors && (Qe.colorsTexture = pl.CreateColorsTexture(`${Qe._material.name}-colors-texture`, this._colors, Qe.colorsSampling, this._scene)), Qe.setColor(this.color, !0), Qe.colorsDistributionType = this.colorsDistributionType, Qe.colorsSampling = this.colorsSampling, Qe.colorMode = this.colorMode, Qe.useColors = this.useColors, Qe.visibility = this.visibility, Qe.useDash = this.useDash, Qe.dashCount = this.dashCount, Qe.dashRatio = this.dashRatio, Qe.dashOffset = this.dashOffset, Qe.width = this.width, Qe.sizeAttenuation = this.sizeAttenuation, Qe.resolution = this.resolution, Qe.markAllDefinesAsDirty()
      }
      _isGLSL(ee) {
        return 0 === ee || this._forceGLSL
      }
    }
    vl.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", vl.ForceGLSL = !1;
    var Sl = je(44840),
      hl = je(44852),
      Gl = je(42664),
      Fl = je(44909),
      gl = je(44269);
    class tl extends Fl.t {
      constructor(ee, Qe, le) {
        const Me = Qe.Dw(),
          ae = Me.isWebGPU && !(le.forceGLSL || tl.ForceGLSL),
          Re = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Qe.useRightHandedSystem && Re.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const ne = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        le.cameraFacing ? (Re.push("GREASED_LINE_CAMERA_FACING"), ne.push("grl_previousAndSide", "grl_nextAndCounters")) : (ne.push("grl_slopes"), ne.push("grl_counters"));
        const Ye = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (ae || Ye.push("world", "viewProjection", "view", "projection"), super(ee, Qe, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: ae ? ["Scene", "Mesh"] : void 0,
            attributes: ne,
            uniforms: Ye,
            samplers: ae ? [] : ["grlColors"],
            defines: Re,
            extraInitializationsAsync: async () => {
              ae ? await Promise.all([je.e(696).then((() => je(68769))), je.e(753).then((() => je(68776)))]) : await Promise.all([je.e(689).then((() => je(68783))), je.e(754).then((() => je(68785)))])
            },
            shaderLanguage: ae ? 1 : 0
          }), this._color = Oe.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, le = le || {
            color: wl.DEFAULT_COLOR
          }, this.visibility = le.visibility ?? 1, this.useDash = le.useDash ?? !1, this.dashRatio = le.dashRatio ?? .5, this.dashOffset = le.dashOffset ?? 0, this.dashCount = le.dashCount ?? 1, this.width = le.width ? le.width : le.sizeAttenuation && le.cameraFacing ? wl.DEFAULT_WIDTH_ATTENUATED : wl.DEFAULT_WIDTH, this.sizeAttenuation = le.sizeAttenuation ?? !1, this.color = le.color ?? Oe.d.White(), this.useColors = le.useColors ?? !1, this.colorsDistributionType = le.colorDistributionType ?? 0, this.colorsSampling = le.colorsSampling ?? Se.e.NEAREST_NEAREST, this.colorMode = le.colorMode ?? 0, this._colors = le.colors ?? null, this._cameraFacing = le.cameraFacing ?? !0, this.resolution = le.resolution ?? new ye.o(Me.getRenderWidth(), Me.getRenderHeight()), le.colorsTexture ? this.colorsTexture = le.colorsTexture : this._colors ? this.colorsTexture = pl.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Qe) : (this._color = this._color ?? wl.DEFAULT_COLOR, this.colorsTexture = pl.PrepareEmptyColorsTexture(Qe)), ae) {
          const ee = new gl.e;
          ee.setParameters(), ee.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ee)
        }
        Me.sE.add((() => {
          pl.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== wl.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new ye.o(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(ee) {
        this.setColors(ee)
      }
      setColors(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = this._colors?.length ?? 0;
        if (this._colors = ee, null !== ee && 0 !== ee.length) {
          if (!Qe || je)
            if (this._colorsTexture && le === ee.length && !je) {
              const Qe = pl.Color3toRGBAUint8(ee);
              this._colorsTexture.update(Qe)
            } else this._colorsTexture && this._colorsTexture !== wl.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = pl.CreateColorsTexture(`${this.name}-colors-texture`, ee, this.colorsSampling, this.yE())
        } else {
          this._colorsTexture && this._colorsTexture !== wl.EmptyColorsTexture && this._colorsTexture.dispose();
          const ee = this.yE();
          ee && (this.colorsTexture = pl.PrepareEmptyColorsTexture(ee))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(ee) {
        this._colorsTexture = ee, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(ee) {
        this._width = ee, this.setFloat("grlWidth", ee)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(ee) {
        this._useColors = ee, this.setFloat("grlUseColors", pl.BooleanToNumber(ee))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(ee) {
        this._colorsSampling = ee
      }
      get visibility() {
        return this._visibility
      }
      set visibility(ee) {
        this._visibility = ee, this.setFloat("grlVisibility", ee)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(ee) {
        this._useDash = ee, this.setFloat("grlUseDash", pl.BooleanToNumber(ee))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(ee) {
        this._dashOffset = ee, this.setFloat("grlDashOffset", ee)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(ee) {
        this._dashRatio = ee, this.setFloat("grlDashRatio", ee)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(ee) {
        this._dashCount = ee, this._dashArray = 1 / ee, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(ee) {
        this._sizeAttenuation = ee, this.setFloat("grlSizeAttenuation", pl.BooleanToNumber(ee))
      }
      get color() {
        return this._color
      }
      set color(ee) {
        this.setColor(ee)
      }
      setColor(ee) {
        ee = ee ?? wl.DEFAULT_COLOR, this._color = ee, this.setColor3("grlColor", ee)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(ee) {
        this._colorsDistributionType = ee, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(ee) {
        this._colorMode = ee, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(ee) {
        this._resolution = ee, this.setVector2("grlResolution", ee), this.setFloat("grlAspect", ee.x / ee.y)
      }
      serialize() {
        const ee = super.serialize(),
          Qe = {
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
        return this._colors && (Qe.colors = this._colors), ee.greasedLineMaterialOptions = Qe, ee
      }
      parse(ee, Qe, je) {
        const le = ee.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), le.color && (this.color = le.color), le.colorDistributionType && (this.colorsDistributionType = le.colorDistributionType), le.colorsSampling && (this.colorsSampling = le.colorsSampling), le.colorMode && (this.colorMode = le.colorMode), le.useColors && (this.useColors = le.useColors), le.visibility && (this.visibility = le.visibility), le.useDash && (this.useDash = le.useDash), le.dashCount && (this.dashCount = le.dashCount), le.dashRatio && (this.dashRatio = le.dashRatio), le.dashOffset && (this.dashOffset = le.dashOffset), le.width && (this.width = le.width), le.sizeAttenuation && (this.sizeAttenuation = le.sizeAttenuation), le.resolution && (this.resolution = le.resolution), le.colors ? this.colorsTexture = pl.CreateColorsTexture(`${this.name}-colors-texture`, le.colors, this.colorsSampling, this.yE()) : this.colorsTexture = pl.PrepareEmptyColorsTexture(Qe), this._cameraFacing = le.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var Bl, zl, Ll;
    tl.ForceGLSL = !1,
      function(ee) {
        ee[ee.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ee[ee.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(Bl || (Bl = {})),
      function(ee) {
        ee[ee.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ee[ee.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ee[ee.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(zl || (zl = {})),
      function(ee) {
        ee[ee.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ee[ee.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ee[ee.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ee[ee.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ee[ee.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(Ll || (Ll = {}));
    class Tl extends Sl.b {
      constructor(ee, Qe, je) {
        super(ee, Qe, null, null, !1, !1), this.name = ee, this._options = je, this._lazy = !1, this._updatable = !1, this._engine = Qe.Dw(), this._lazy = je.lazy ?? !1, this._updatable = je.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = je.colorPointers ?? [], this._widths = je.widths ?? new Array(je.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ee) {
        let Qe = 0;
        for (const le of this._points) Qe += le.length;
        const je = Qe / 3 * 2 - this._widths.length;
        for (let le = 0; le < je; le++) this._widths.push(ee)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.lf && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ee, Qe) {
        for (const je of ee) this._points.push(je);
        this._lazy || this.setPoints(this._points, Qe)
      }
      dispose(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ee, Qe)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(ee) {
        this._uvs = ee instanceof Float32Array ? ee : new Float32Array(ee), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(ee) {
        this.material instanceof tl && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ee?.length > 0), this._offsets = ee, this._offsetsBuffer ? this._offsetsBuffer.update(ee) : this._createOffsetsBuffer(ee)
      }
      get widths() {
        return this._widths
      }
      set widths(ee) {
        this._widths = ee, this._lazy || this._widthsBuffer && this._widthsBuffer.update(ee)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(ee) {
        this._colorPointers = ee, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(ee)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof tl) return this.material;
        const ee = this.material?.pluginManager?.getPlugin(vl.GREASED_LINE_MATERIAL_NAME);
        return ee || void 0
      }
      get points() {
        const ee = [];
        return Gl.c.DeepCopy(this._points, ee), ee
      }
      setPoints(ee, Qe) {
        this._points = pl.ConvertPoints(ee, Qe?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Qe?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Qe)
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
      serialize(ee) {
        super.serialize(ee), ee.type = this.getClassName(), ee.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = new hl.b;
        return Qe.positions = this._vertexPositions, Qe.indices = this._indices, Qe.uvs = this._uvs, ee && (Qe.normals = [], hl.b.ComputeNormals(this._vertexPositions, this._indices, Qe.normals)), Qe.applyToMesh(this, this._options.updatable), Qe
      }
      _createOffsetsBuffer(ee) {
        const Qe = this._scene.Dw(),
          je = new Ie.e(Qe, ee, this._updatable, 3);
        this.setVerticesBuffer(je.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = je
      }
    }
    class Ul {
      constructor(ee, Qe) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ee, this.wasAddedByNoopNode = Qe
      }
      getIndicesAccessor(ee, Qe, je, le, Me) {
        return this._indicesAccessorMap.get(ee)?.get(Qe)?.get(je)?.get(le)?.get(Me)
      }
      setIndicesAccessor(ee, Qe, je, le, Me, ae) {
        let Re = this._indicesAccessorMap.get(ee);
        Re || (Re = new Map, this._indicesAccessorMap.set(ee, Re));
        let ne = Re.get(Qe);
        ne || (ne = new Map, Re.set(Qe, ne));
        let Ye = ne.get(je);
        Ye || (Ye = new Map, ne.set(je, Ye));
        let re = Ye.get(le);
        re || (re = new Map, Ye.set(le, re)), re.set(Me, ae)
      }
      pushExportedNode(ee) {
        this._exportedNodes.has(ee) || this._exportedNodes.add(ee)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(ee) {
        return this._vertexBufferViewMap.get(ee)
      }
      setVertexBufferView(ee, Qe) {
        this._vertexBufferViewMap.set(ee, Qe)
      }
      setRemappedBufferView(ee, Qe, je) {
        this._remappedBufferView.set(ee, new Map), this._remappedBufferView.get(ee).set(Qe, je)
      }
      getRemappedBufferView(ee, Qe) {
        return this._remappedBufferView.get(ee)?.get(Qe)
      }
      getVertexAccessor(ee, Qe, je) {
        return this._vertexAccessorMap.get(ee)?.get(Qe)?.get(je)
      }
      setVertexAccessor(ee, Qe, je, le) {
        let Me = this._vertexAccessorMap.get(ee);
        Me || (Me = new Map, this._vertexAccessorMap.set(ee, Me));
        let ae = Me.get(Qe);
        ae || (ae = new Map, Me.set(Qe, ae)), ae.set(je, le)
      }
      hasVertexColorAlpha(ee) {
        return this._vertexMapColorAlpha.get(ee) || !1
      }
      setHasVertexColorAlpha(ee, Qe) {
        return this._vertexMapColorAlpha.set(ee, Qe)
      }
      getMesh(ee) {
        return this._meshMap.get(ee)
      }
      setMesh(ee, Qe) {
        this._meshMap.set(ee, Qe)
      }
      bindMorphDataToMesh(ee, Qe) {
        const je = this._meshMorphTargetMap.get(ee) || [];
        this._meshMorphTargetMap.set(ee, je), -1 === je.indexOf(Qe) && je.push(Qe)
      }
      getMorphTargetsFromMesh(ee) {
        return this._meshMorphTargetMap.get(ee)
      }
    }
    class ql {
      _ApplyExtension(ee, Qe, je, le) {
        if (je >= Qe.length) return Promise.resolve(ee);
        const Me = le(Qe[je], ee);
        return Me ? Me.then((async ee => ee ? await this._ApplyExtension(ee, Qe, je + 1, le) : null)) : this._ApplyExtension(ee, Qe, je + 1, le)
      }
      _ApplyExtensions(ee, Qe) {
        const je = [];
        for (const le of ql._ExtensionNames) je.push(this._extensions[le]);
        return this._ApplyExtension(ee, je, 0, Qe)
      }
      _extensionsPostExportNodeAsync(ee, Qe, je, le, Me) {
        return this._ApplyExtensions(Qe, ((Qe, ae) => Qe.postExportNodeAsync && Qe.postExportNodeAsync(ee, ae, je, le, Me, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ee, Qe, je) {
        return this._ApplyExtensions(Qe, ((Qe, le) => Qe.postExportMaterialAsync && Qe.postExportMaterialAsync(ee, le, je)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        return await Promise.all(ql._ExtensionNames.map((async Me => {
          const ae = this._extensions[Me];
          if (ae.postExportMaterialAdditionalTexturesAsync) {
            const Me = await ae.postExportMaterialAdditionalTexturesAsync(ee, Qe, je);
            le.push(...Me)
          }
        }))), le
      }
      _extensionsPostExportTextures(ee, Qe, je) {
        for (const le of ql._ExtensionNames) {
          const Me = this._extensions[le];
          Me.postExportTexture && Me.postExportTexture(ee, Qe, je)
        }
      }
      _extensionsPostExportMeshPrimitive(ee) {
        for (const Qe of ql._ExtensionNames) {
          const je = this._extensions[Qe];
          je.postExportMeshPrimitive && je.postExportMeshPrimitive(ee, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ee of ql._ExtensionNames) {
          const Qe = this._extensions[ee];
          Qe.preGenerateBinaryAsync && await Qe.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ee) {
        for (const Qe of ql._ExtensionNames) {
          const je = this._extensions[Qe];
          je.enabled && ee(je)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ee => {
          var Qe, je, le;
          ee.wasUsed && ((Qe = this._glTF).extensionsUsed || (Qe.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ee.name) && this._glTF.extensionsUsed.push(ee.name), ee.required && ((je = this._glTF).extensionsRequired || (je.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ee.name) && this._glTF.extensionsRequired.push(ee.name)), (le = this._glTF).extensions || (le.extensions = {}), ee.onExporting && ee.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ee of ql._ExtensionNames) {
          const Qe = ql._ExtensionFactories[ee](this);
          this._extensions[ee] = Qe
        }
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe.b.LastCreatedScene,
          Qe = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${we.b.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new zj(this), this._extensions = {}, this._bufferManager = new jl, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ee) throw new Error("No scene available to export");
        this._babylonScene = ee, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ee => ee?.Rk?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Qe
        }, this._loadExtensions()
      }
      dispose() {
        for (const ee in this._extensions) {
          this._extensions[ee].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        ql.UnregisterExtension(ee) && Me.Tools.Warn(`Extension with the name ${ee} already exists`), ql._ExtensionFactories[ee] = Qe;
        const le = je ?? 0;
        ql._ExtensionOrders[ee] = le;
        let ae = ql._ExtensionNames.length;
        for (let Me = 0; Me < ql._ExtensionNames.length; Me++) {
          const ee = ql._ExtensionNames[Me];
          if (le < ql._ExtensionOrders[ee]) {
            ae = Me;
            break
          }
        }
        ql._ExtensionNames.splice(ae, 0, ee)
      }
      static UnregisterExtension(ee) {
        if (!ql._ExtensionFactories[ee]) return !1;
        delete ql._ExtensionFactories[ee], delete ql._ExtensionOrders[ee];
        const Qe = ql._ExtensionNames.indexOf(ee);
        return -1 !== Qe && ql._ExtensionNames.splice(Qe, 1), !0
      }
      _generateJSON(ee, Qe, je) {
        const le = {
          byteLength: ee
        };
        return le.byteLength && (this._glTF.buffers = [le]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.KN = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (le.uri = Qe + ".bin"), je ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ee) {
        const Qe = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const je = this._generateJSON(Qe.byteLength, ee, !0),
          le = new Blob([Qe], {
            type: "application/octet-stream"
          }),
          Me = ee + ".gltf",
          ae = ee + ".bin",
          Re = new re;
        if (Re.files[Me] = je, Re.files[ae] = le, this._imageData)
          for (const ne in this._imageData) Re.files[ne] = this._imageData[ne];
        return Re
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ee) {
        const Qe = ee % 4;
        return 0 === Qe ? Qe : 4 - Qe
      }
      async generateGLBAsync(ee) {
        this._shouldUseGlb = !0;
        const Qe = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const je = this._generateJSON(Qe.byteLength),
          le = ee + ".glb";
        let Me, ae = je.length;
        if ("undefined" !== typeof TextEncoder) {
          Me = (new TextEncoder).encode(je), ae = Me.length
        }
        const Re = this._getPadding(ae),
          ne = this._getPadding(Qe.byteLength),
          Ye = 28 + ae + Re + Qe.byteLength + ne,
          oe = new el(Ye);
        if (oe.writeUInt32(1179937895), oe.writeUInt32(2), oe.writeUInt32(Ye), oe.writeUInt32(ae + Re), oe.writeUInt32(1313821514), Me) oe.writeTypedArray(Me);
        else {
          const ee = "_".charCodeAt(0);
          for (let Qe = 0; Qe < ae; ++Qe) {
            const le = je.charCodeAt(Qe);
            le != je.codePointAt(Qe) ? oe.writeUInt8(ee) : oe.writeUInt8(le)
          }
        }
        for (let re = 0; re < Re; ++re) oe.writeUInt8(32);
        oe.writeUInt32(Qe.byteLength + ne), oe.writeUInt32(5130562), oe.writeTypedArray(Qe);
        for (let re = 0; re < ne; ++re) oe.writeUInt8(0);
        const Ke = new re;
        return Ke.files[le] = new Blob([oe.getOutputData()], {
          type: "application/octet-stream"
        }), Ke
      }
      _setNodeTransformation(ee, Qe, je) {
        if (Qe.getPivotPoint().equalsWithEpsilon(Wj, Uj.c) || Me.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Qe.position.equalsWithEpsilon(Wj, Uj.c)) {
          const Me = le.TmpVectors.Qf[0].fC(Qe.position);
          je && kj(Me), ee.translation = Me.XRe()
        }
        Qe.JK.equalsWithEpsilon(yj, Uj.c) || (ee.scale = Qe.JK.XRe());
        const ae = Qe.rotationQuaternion?.clone() || le.Quaternion.FromEulerAngles(Qe.rotation.x, Qe.rotation.y, Qe.rotation.z);
        ae.equalsWithEpsilon(Cj, Uj.c) || (je && Oj(ae), ee.rotation = ae.normalize().XRe())
      }
      _setCameraTransformation(ee, Qe, je) {
        const Me = le.TmpVectors.Qf[0],
          ae = le.TmpVectors.Quaternion[0],
          Re = Qe.getWorldMatrix();
        if (Qe.parent) {
          const ee = Qe.parent.getWorldMatrix().invertToRef(le.TmpVectors.Matrix[0]);
          Re.multiplyToRef(ee, le.TmpVectors.Matrix[1]).decompose(void 0, ae, Me)
        } else Re.decompose(void 0, ae, Me);
        Me.equalsWithEpsilon(Wj, Uj.c) || (je && kj(Me), ee.translation = Me.XRe()), je && Oj(ae), this._babylonScene.useRightHandedSystem || Xj(ae), ae.equalsWithEpsilon(Cj, Uj.c) || (ee.rotation = ae.XRe())
      }
      _listAvailableCameras() {
        for (const ee of this._babylonScene.cameras) {
          const Qe = {
            type: ee.mode === ll.b.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ee.name && (Qe.name = ee.name), "perspective" === Qe.type) Qe.perspective = {
            aspectRatio: ee.Dw().getAspectRatio(ee),
            yfov: ee.fovMode === ll.b.FOVMODE_VERTICAL_FIXED ? ee.fov : ee.fov * ee.Dw().getAspectRatio(ee),
            znear: ee.minZ,
            zfar: ee.maxZ
          };
          else if ("orthographic" === Qe.type) {
            const je = ee.orthoLeft && ee.orthoRight ? .5 * (ee.orthoRight - ee.orthoLeft) : .5 * ee.Dw().getRenderWidth(),
              le = ee.orthoBottom && ee.orthoTop ? .5 * (ee.orthoTop - ee.orthoBottom) : .5 * ee.Dw().getRenderHeight();
            Qe.orthographic = {
              xmag: je,
              ymag: le,
              znear: ee.minZ,
              zfar: ee.maxZ
            }
          }
          this._camerasMap.set(ee, Qe)
        }
      }
      _exportAndAssignCameras() {
        const ee = Array.from(this._camerasMap.values());
        for (const Qe of ee) {
          const ee = this._nodesCameraMap.get(Qe);
          if (void 0 !== ee) {
            this._cameras.push(Qe);
            for (const Qe of ee) Qe.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ee of this._babylonScene.skeletons) {
          if (ee.bones.length <= 0) continue;
          const Qe = {
            joints: []
          };
          this._skinMap.set(ee, Qe)
        }
      }
      _exportAndAssignSkeletons(ee) {
        for (const je of this._babylonScene.skeletons) {
          if (je.bones.length <= 0) continue;
          const ae = this._skinMap.get(je);
          if (void 0 == ae) continue;
          const Re = {};
          let ne = -1;
          for (let ee = 0; ee < je.bones.length; ++ee) {
            const Qe = je.bones[ee],
              le = Qe.getIndex() ?? ee; - 1 !== le && (Re[le] = Qe, le > ne && (ne = le))
          }
          const Ye = [];
          for (let je = 0; je <= ne; ++je) {
            const ne = Re[je],
              re = ne.getTransformNode(),
              oe = re ? this._nodeMap.get(re) : void 0;
            if (void 0 === oe) {
              Me.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            ae.joints.push(oe);
            const Ke = ne.getAbsoluteInverseBindMatrix().clone();
            ee.has(re) && (Qe = Ke, qj.invertToRef(le.TmpVectors.Matrix[0]).multiplyToRef(Qe, Qe).multiplyToRef(qj, Qe)), Ye.push(Ke)
          }
          const re = this._nodesSkinMap.get(ae);
          if (ae.joints.length > 0 && void 0 !== re) {
            const ee = new Float32Array(16 * Ye.length);
            Ye.forEach(((Qe, je) => {
              ee.set(Qe.m, 16 * je)
            }));
            const Qe = this._bufferManager.createBufferView(ee);
            this._accessors.push(this._bufferManager.createAccessor(Qe, "MAT4", 5126, Ye.length)), ae.inverseBindMatrices = this._accessors.length - 1, this._skins.push(ae);
            const je = this._skins.length - 1;
            for (const le of re) le.skin = je
          }
        }
        var Qe
      }
      async _exportSceneAsync() {
        const ee = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Qe = this._options.metadataSelector(this._babylonScene.metadata);
          Qe && (ee.extras = Qe)
        }
        const Qe = new Array,
          je = new Array,
          le = new Array,
          Me = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let ae;
        if (Me && !this._options.includeCoordinateSystemConversionNodes)
          for (const re of this._babylonScene.animationGroups)
            for (const ee of re.targetedAnimations) {
              const Qe = ee.target;
              Qe instanceof Ke.c && !Qe.parent && (ae ?? (ae = new Set)).add(Qe)
            }
        for (const re of this._babylonScene.rootNodes) {
          const ee = re.animations,
            Re = !!ee && ee.length > 0 || ae?.has(re);
          Me && !this._options.includeCoordinateSystemConversionNodes && Jj(re, this._babylonScene.useRightHandedSystem) && !Re ? le.push(...re.getChildren()) : this._babylonScene.useRightHandedSystem ? Qe.push(re) : je.push(re)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Re = new Ul(!0, !1);
        ee.nodes.push(...await this._exportNodesAsync(je, Re));
        const ne = new Ul(!1, !1);
        ee.nodes.push(...await this._exportNodesAsync(Qe, ne));
        const Ye = new Ul(!1, !0);
        ee.nodes.push(...await this._exportNodesAsync(le, Ye)), ee.nodes.length && this._scenes.push(ee), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Re.getNodesSet()), this._babylonScene.animationGroups.length && Kl._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Re.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ee) {
        return this._nodeMap.get(ee)
      }
      _getAnimationIndex(ee) {
        return this._animationGroupMap.get(ee)
      }
      _getCameraIndex(ee) {
        const Qe = this._camerasMap.get(ee);
        if (!Qe) return;
        const je = this._cameras.indexOf(Qe);
        return je >= 0 ? je : void 0
      }
      _getMaterialIndex(ee) {
        return this._materialMap.get(ee)
      }
      _getRootIndex(ee, Qe) {
        switch (ee) {
          case "nodes":
            return this._getNodeIndex(Qe);
          case "animations":
            return this._getAnimationIndex(Qe);
          case "cameras":
            return this._getCameraIndex(Qe);
          case "materials":
            return this._getMaterialIndex(Qe);
          case "meshes": {
            const ee = this._getNodeIndex(Qe);
            return void 0 === ee ? void 0 : this._nodes[ee]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Qe)?.index;
          case "images": {
            const ee = this._materialExporter.getTextureInfo(Qe)?.index;
            if (void 0 === ee) return;
            const je = this._textures[ee];
            for (const Qe of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ee = je?.extensions?.[Qe]?.source;
              if ("number" === typeof ee) return ee
            }
            return je?.source
          }
          case "samplers": {
            const ee = this._materialExporter.getTextureInfo(Qe)?.index;
            return void 0 === ee ? void 0 : this._textures[ee]?.sampler
          }
          case "skins": {
            const ee = this._skinMap.get(Qe),
              je = ee ? this._skins.indexOf(ee) : -1;
            return je >= 0 ? je : void 0
          }
          case "scenes":
            return Qe === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ee, Qe, je) {
        const le = this._nodes[ee];
        if (!le) throw new Error(`Cannot write ${Qe}: glTF node ${ee} does not exist.`);
        le.extensions || (le.extensions = {}), le.extensions[Qe] = je
      }
      _shouldExportNode(ee) {
        let Qe = this._shouldExportNodeMap.get(ee);
        return void 0 === Qe && (Qe = this._options.shouldExportNode(ee), this._shouldExportNodeMap.set(ee, Qe)), Qe
      }
      async _exportNodesAsync(ee, Qe) {
        const je = new Array;
        this._exportBuffers(ee, Qe);
        for (const le of ee) await this._exportNodeAsync(le, je, Qe);
        return je
      }
      _collectBuffers(ee, Qe, je, le, Me) {
        if (this._shouldExportNode(ee) && ee instanceof ie.e && ee.geometry) {
          const ae = ee.geometry.getVertexBuffers();
          if (ae)
            for (const le in ae) {
              if (!bj(le)) continue;
              const Re = ae[le];
              Me.setHasVertexColorAlpha(Re, ee.hasVertexAlpha);
              const ne = Re._buffer,
                Ye = Qe.get(ne) || [];
              Qe.set(ne, Ye), -1 === Ye.indexOf(Re) && Ye.push(Re);
              const re = je.get(Re) || [];
              je.set(Re, re), -1 === re.indexOf(ee) && re.push(ee)
            }
          const Re = ee.morphTargetManager;
          if (Re)
            for (let Qe = 0; Qe < Re.numTargets; Qe++) {
              const je = Re.getTarget(Qe),
                Me = le.get(je) || [];
              le.set(je, Me), -1 === Me.indexOf(ee) && Me.push(ee)
            }
        }
        for (const ae of ee.getChildren()) this._collectBuffers(ae, Qe, je, le, Me)
      }
      _exportBuffers(ee, Qe) {
        const je = new Map,
          le = new Map,
          Me = new Map;
        for (const ne of ee) this._collectBuffers(ne, je, le, Me, Qe);
        const ae = Array.from(je.keys());
        for (const ne of ae) {
          const ee = ne.getData();
          if (!ee) throw new Error("Buffer data is not available");
          const Me = je.get(ne);
          if (!Me) continue;
          const ae = Me[0].byteStride;
          if (Me.some((ee => ee.byteStride !== ae))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Re = Vj(ee).slice();
          for (const Qe of Me) {
            const ee = le.get(Qe),
              {
                byteOffset: je,
                byteStride: Me,
                componentCount: ae,
                type: ne,
                count: Ye,
                normalized: re,
                kind: Ke
              } = Hj(Qe, ee);
            switch (Ke) {
              case oe.d.NormalKind:
              case oe.d.TangentKind:
                (0, Lj.i)(Re, je, Me, ae, ne, Ye, re, (ee => {
                  const Qe = Math.sqrt(ee[0] * ee[0] + ee[1] * ee[1] + ee[2] * ee[2]);
                  if (Qe > 0) {
                    const je = 1 / Qe;
                    ee[0] *= je, ee[1] *= je, ee[2] *= je
                  }
                }));
                break;
              case oe.d.ColorKind: {
                const Qe = ee.filter((ee => ee.material instanceof al.StandardMaterial || null == ee.material)).length;
                if (0 == Qe) break;
                if (Qe != ee.length) {
                  te.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                ne == oe.d.UNSIGNED_BYTE && te.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const le = new Ne.Color3,
                  Ke = new Ne.e,
                  ie = this._babylonScene.Dw().useExactSrgbConversions;
                (0, Lj.i)(Re, je, Me, ae, ne, Ye, re, (ee => {
                  3 === ee.length ? (le.wK(ee, 0), le.toLinearSpaceToRef(le, ie), le.toArray(ee, 0)) : (Ke.wK(ee, 0), Ke.toLinearSpaceToRef(Ke, ie), Ke.toArray(ee, 0))
                }))
              }
            }
          }
          if (Qe.convertToRightHanded) {
            for (const ee of Me) {
              const Qe = le.get(ee),
                {
                  byteOffset: je,
                  byteStride: Me,
                  componentCount: ae,
                  type: ne,
                  count: Ye,
                  normalized: re,
                  kind: Ke
                } = Hj(ee, Qe);
              switch (Ke) {
                case oe.d.PositionKind:
                case oe.d.NormalKind:
                case oe.d.TangentKind:
                  (0, Lj.i)(Re, je, Me, ae, ne, Ye, re, (ee => {
                    ee[0] = -ee[0]
                  }))
              }
            }
            Qe.convertedToRightHandedBuffers.set(ne, Re)
          }
          const Ye = this._bufferManager.createBufferView(Re, ae);
          Qe.setVertexBufferView(ne, Ye);
          const re = new Map;
          for (const Qe of Me) {
            const ee = le.get(Qe),
              {
                kind: je,
                totalVertices: Me
              } = Hj(Qe, ee);
            switch (je) {
              case oe.d.MatricesIndicesKind:
              case oe.d.MatricesIndicesExtraKind:
                if (Qe.type == oe.d.FLOAT) {
                  const ee = Qe.getFloatData(Me);
                  null !== ee && re.set(Qe, ee)
                }
            }
          }
          0 !== re.size && te.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Ke = Array.from(re.keys());
          for (const je of Ke) {
            const ee = re.get(je);
            if (!ee) continue;
            const le = ee.some((ee => ee >= 256)),
              Me = new(le ? Uint16Array : Uint8Array)(ee.length);
            for (let Qe = 0; Qe < ee.length; Qe++) Me[Qe] = ee[Qe];
            const ae = this._bufferManager.createBufferView(Me, 4 * (le ? 2 : 1));
            Qe.setRemappedBufferView(ne, je, ae)
          }
        }
        const Re = Array.from(Me.keys());
        for (const ne of Re) {
          const ee = Me.get(ne);
          if (!ee) continue;
          const je = il(ne, ee[0], this._bufferManager, this._bufferViews, this._accessors, Qe.convertToRightHanded);
          for (const le of ee) Qe.bindMorphDataToMesh(le, je)
        }
      }
      async _exportNodeAsync(ee, Qe, je) {
        let le = this._nodeMap.get(ee);
        if (void 0 !== le) return void(Qe.includes(le) || Qe.push(le));
        const Me = await this._createNodeAsync(ee, je);
        if (Me) {
          le = this._nodes.length, this._nodes.push(Me), this._nodeMap.set(ee, le), je.pushExportedNode(ee), Qe.push(le);
          const ae = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Re = [];
          this._babylonScene.animationGroups.length || (Kl._CreateMorphTargetAnimationFromMorphTargetAnimations(ee, ae, Re, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, je.convertToRightHanded, this._options.shouldExportAnimation), ee.animations.length && Kl._CreateNodeAnimationFromNodeAnimations(ee, ae, Re, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, je.convertToRightHanded, this._options.shouldExportAnimation)), ae.channels.length && ae.samplers.length && this._animations.push(ae), Re.forEach((ee => {
            ee.channels.length && ee.samplers.length && this._animations.push(ee)
          }))
        }
        const ae = Me ? [] : Qe;
        for (const Re of ee.getChildren()) await this._exportNodeAsync(Re, ae, je);
        Me && ae.length && (Me.children = ae)
      }
      async _createNodeAsync(ee, Qe) {
        if (!this._shouldExportNode(ee)) return null;
        const je = {};
        if (ee.name && (je.name = ee.name), ee.metadata) {
          const Qe = this._options.metadataSelector(ee.metadata);
          Qe && (je.extras = Qe)
        }
        if (ee instanceof Ke.c && (this._setNodeTransformation(je, ee, Qe.convertToRightHanded), ee instanceof ie.e)) {
          const le = ee instanceof Ae.c ? ee.Foe : ee;
          if (le.fT && le.fT.length > 0 && (je.mesh = await this._exportMeshAsync(le, Qe)), ee.skeleton) {
            const Qe = this._skinMap.get(ee.skeleton);
            void 0 !== Qe && (void 0 === this._nodesSkinMap.get(Qe) && this._nodesSkinMap.set(Qe, []), this._nodesSkinMap.get(Qe)?.push(je))
          }
        }
        if (ee instanceof Tj.h) {
          const le = this._camerasMap.get(ee);
          if (le) {
            void 0 === this._nodesCameraMap.get(le) && this._nodesCameraMap.set(le, []), this._setCameraTransformation(je, ee, Qe.convertToRightHanded);
            const Me = ee.parent;
            if (null !== Me && Ej(ee, Me)) {
              const ee = this._nodeMap.get(Me);
              if (void 0 !== ee) {
                const Qe = this._nodes[ee];
                return xj(je, Qe), this._nodesCameraMap.get(le)?.push(Qe), null
              }
            }
            this._nodesCameraMap.get(le)?.push(je)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", je, ee, this._nodeMap, Qe.convertToRightHanded) ? je : (te.d.Warn(`Not exporting node ${ee.name}`), null)
      }
      _exportIndices(ee, Qe, je, le, Me, Re, ne, Ye, re) {
        let oe = null;
        re.mode = function(ee) {
          switch (ee) {
            case ae.b.TriangleFillMode:
              return 4;
            case ae.b.TriangleStripDrawMode:
              return 5;
            case ae.b.TriangleFanDrawMode:
              return 6;
            case ae.b.PointListDrawMode:
            case ae.b.PointFillMode:
              return 0;
            case ae.b.LineLoopDrawMode:
              return 2;
            case ae.b.LineListDrawMode:
              return 1;
            case ae.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ee}`)
        }(Re);
        const Ke = ne !== ae.b.CounterClockWiseSideOrientation && function(ee) {
          switch (ee) {
            case ae.b.TriangleFillMode:
            case ae.b.TriangleStripDrawMode:
            case ae.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Re);
        if (Ke) {
          if (Re === ae.b.TriangleStripDrawMode || Re === ae.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const ne = Qe ? new Uint32Array(le) : new Uint16Array(le);
          if (ee)
            for (let Qe = 0; Qe + 2 < le; Qe += 3) ne[Qe] = ee[je + Qe] + Me, ne[Qe + 1] = ee[je + Qe + 2] + Me, ne[Qe + 2] = ee[je + Qe + 1] + Me;
          else
            for (let ee = 0; ee + 2 < le; ee += 3) ne[ee] = ee, ne[ee + 1] = ee + 2, ne[ee + 2] = ee + 1;
          oe = ne
        } else if (ee && 0 !== Me) {
          const ae = Qe ? new Uint32Array(le) : new Uint16Array(le);
          for (let Qe = 0; Qe < le; Qe++) ae[Qe] = ee[je + Qe] + Me;
          oe = ae
        } else ee && (oe = function(ee, Qe, je, le) {
          let Me = ee;
          return 0 === Qe && je === ee.length || (Me = Array.isArray(ee) ? ee.slice(Qe, Qe + je) : ee.subarray(Qe, Qe + je)), Me instanceof Int32Array ? new Uint32Array(Me.buffer, Me.byteOffset, Me.length) : Array.isArray(Me) ? le ? new Uint32Array(Me) : new Uint16Array(Me) : Me
        }(ee, je, le, Qe));
        if (oe) {
          let ae = Ye.getIndicesAccessor(ee, je, le, Me, Ke);
          if (void 0 === ae) {
            const Re = this._bufferManager.createBufferView(oe),
              ne = Qe ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Re, "SCALAR", ne, le, 0)), ae = this._accessors.length - 1, Ye.setIndicesAccessor(ee, je, le, Me, Ke, ae)
          }
          re.indices = ae
        }
      }
      _exportVertexBuffer(ee, Qe, je, le, Me, ae) {
        const Re = ee.getKind();
        if (!bj(Re)) return;
        if (Re.startsWith("uv") && !this._options.exportUnusedUVs && (!Qe || !this._materialNeedsUVsSet.has(Qe))) return;
        let ne = Me.getVertexAccessor(ee, je, le);
        if (void 0 === ne) {
          const Qe = Me.convertedToRightHandedBuffers.get(ee._buffer) || ee._buffer.getData(),
            ae = Re === oe.d.PositionKind ? function(ee, Qe, je, le) {
              const {
                byteOffset: Me,
                byteStride: ae,
                type: Re,
                normalized: ne
              } = Qe, Ye = Qe.getSize(), re = new Array(Ye).fill(1 / 0), oe = new Array(Ye).fill(-1 / 0);
              return (0, Lj.i)(ee, Me + je * ae, ae, Ye, Re, le * Ye, ne, (ee => {
                for (let Qe = 0; Qe < Ye; Qe++) re[Qe] = Math.min(re[Qe], ee[Qe]), oe[Qe] = Math.max(oe[Qe], ee[Qe])
              })), {
                min: re,
                max: oe
              }
            }(Qe, ee, je, le) : void 0,
            Ye = (Re === oe.d.MatricesIndicesKind || Re === oe.d.MatricesIndicesExtraKind) && ee.type === oe.d.FLOAT,
            re = Ye ? oe.d.UNSIGNED_BYTE : ee.type,
            Ke = Ye ? void 0 : ee.normalized,
            ie = Ye ? Me.getRemappedBufferView(ee._buffer, ee) : Me.getVertexBufferView(ee._buffer),
            Ae = ee.byteOffset + je * ee.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(ie, function(ee, Qe) {
            if (ee == oe.d.ColorKind) return Qe ? "VEC4" : "VEC3";
            switch (ee) {
              case oe.d.PositionKind:
              case oe.d.NormalKind:
                return "VEC3";
              case oe.d.TangentKind:
              case oe.d.MatricesIndicesKind:
              case oe.d.MatricesIndicesExtraKind:
              case oe.d.MatricesWeightsKind:
              case oe.d.MatricesWeightsExtraKind:
                return "VEC4";
              case oe.d.UVKind:
              case oe.d.UV2Kind:
              case oe.d.UV3Kind:
              case oe.d.UV4Kind:
              case oe.d.UV5Kind:
              case oe.d.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ee}`)
          }(Re, Me.hasVertexColorAlpha(ee)), re, le, Ae, ae, Ke)), ne = this._accessors.length - 1, Me.setVertexAccessor(ee, je, le, ne)
        }
        ae.attributes[function(ee) {
          switch (ee) {
            case oe.d.PositionKind:
              return "POSITION";
            case oe.d.NormalKind:
              return "NORMAL";
            case oe.d.TangentKind:
              return "TANGENT";
            case oe.d.ColorKind:
              return "COLOR_0";
            case oe.d.UVKind:
              return "TEXCOORD_0";
            case oe.d.UV2Kind:
              return "TEXCOORD_1";
            case oe.d.UV3Kind:
              return "TEXCOORD_2";
            case oe.d.UV4Kind:
              return "TEXCOORD_3";
            case oe.d.UV5Kind:
              return "TEXCOORD_4";
            case oe.d.UV6Kind:
              return "TEXCOORD_5";
            case oe.d.MatricesIndicesKind:
              return "JOINTS_0";
            case oe.d.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case oe.d.MatricesWeightsKind:
              return "WEIGHTS_0";
            case oe.d.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ee}`)
        }(Re)] = ne
      }
      async _exportMaterialAsync(ee, Qe, je, le) {
        let Me = this._materialMap.get(ee);
        if (void 0 === Me) {
          const le = Qe && Object.keys(Qe).some((ee => ee.startsWith("uv")));
          if ((ee = ee instanceof Ml.e ? ee.ole[je.materialIndex] : ee) instanceof SQ) Me = await this._materialExporter.exportPBRMaterialAsync(ee, le);
          else if (ee instanceof al.StandardMaterial) Me = await this._materialExporter.exportStandardMaterialAsync(ee, le);
          else {
            if (!(ee instanceof ZQ)) return void te.d.Warn(`Unsupported material '${ee.name}' with type ${ee.getClassName()}`);
            Me = await this._materialExporter.exportOpenPBRMaterialAsync(ee, le)
          }
          this._materialMap.set(ee, Me)
        }
        le.material = Me
      }
      async _exportMeshAsync(ee, Qe) {
        let je = Qe.getMesh(ee);
        if (void 0 !== je) return je;
        const le = {
          primitives: []
        };
        je = this._meshes.length, this._meshes.push(le), Qe.setMesh(ee, je);
        const Me = ee.isUnIndexed ? null : ee.xRe(),
          Re = ee.geometry?.getVertexBuffers(),
          ne = Qe.getMorphTargetsFromMesh(ee),
          Ye = ee instanceof Al.e,
          re = ee instanceof Tl,
          oe = ee.fT;
        if (Re && oe && oe.length > 0)
          for (const Ke of oe) {
            const je = {
                attributes: {}
              },
              oe = Ke.Mf() || this._babylonScene.defaultMaterial;
            if (re) {
              const Qe = {
                  name: oe.name
                },
                le = ee,
                Me = Ne.Color3.White(),
                ae = le.material?.alpha ?? 1,
                Re = le.greasedLineMaterial?.color ?? Me;
              (!Re.equalsWithEpsilon(Me, Uj.c) || ae < 1) && (Qe.pbrMetallicRoughness = {
                baseColorFactor: [...Re.XRe(), ae]
              }), this._materials.push(Qe), je.material = this._materials.length - 1
            } else if (Ye) {
              const Qe = {
                  name: oe.name
                },
                le = ee;
              (!le.color.equalsWithEpsilon(Ne.Color3.White(), Uj.c) || le.alpha < 1) && (Qe.pbrMetallicRoughness = {
                baseColorFactor: [...le.color.XRe(), le.alpha]
              }), this._materials.push(Qe), je.material = this._materials.length - 1
            } else await this._exportMaterialAsync(oe, Re, Ke, je);
            const ie = Ye || re ? ae.b.LineListDrawMode : ee.overrideRenderingFillMode ?? oe.fillMode;
            let Ae = oe._getEffectiveOrientation(ee);
            Qe.wasAddedByNoopNode && !ee.yE().useRightHandedSystem && (Ae = Ae === ae.b.ClockWiseSideOrientation ? ae.b.CounterClockWiseSideOrientation : ae.b.ClockWiseSideOrientation), this._exportIndices(Me, Me ? (0, Lj.e)(Me, Ke.indexCount, Ke.indexStart, Ke.verticesStart) : Ke.verticesCount > 65535, Me ? Ke.indexStart : Ke.verticesStart, Me ? Ke.indexCount : Ke.verticesCount, -Ke.verticesStart, ie, Ae, Qe, je);
            for (const ee of Object.values(Re)) this._exportVertexBuffer(ee, oe, Ke.verticesStart, Ke.verticesCount, Qe, je);
            if (ne) {
              je.targets = [];
              for (const ee of ne) je.targets.push(ee.attributes)
            }
            le.primitives.push(je), this._extensionsPostExportMeshPrimitive(je)
          }
        if (ne) {
          le.weights = [], le.extras || (le.extras = {}), le.extras.targetNames = [];
          for (const ee of ne) le.weights.push(ee.influence), le.extras.targetNames.push(ee.name)
        }
        return je
      }
    }
    ql._ExtensionNames = new Array, ql._ExtensionFactories = {}, ql._ExtensionOrders = {};
    class Jl {
      static async GLTFAsync(ee, Qe, je) {
        je && je.exportWithoutWaitingForScene || await ee.whenReadyAsync();
        const le = new ql(ee, je),
          Me = await le.generateGLTFAsync(Qe.replace(/\.[^/.]+$/, ""));
        return le.dispose(), Me
      }
      static async GLBAsync(ee, Qe, je) {
        je && je.exportWithoutWaitingForScene || await ee.whenReadyAsync();
        const le = new ql(ee, je),
          Me = await le.generateGLBAsync(Qe.replace(/\.[^/.]+$/, ""));
        return le.dispose(), Me
      }
    }
    const Wl = "EXT_mesh_gpu_instancing";

    function Cl(ee, Qe) {
      const je = new Float32Array(3 * Qe);
      for (let le = 0; le < Qe; le++) je[3 * le + 0] = ee[4 * le + 0], je[3 * le + 1] = ee[4 * le + 1], je[3 * le + 2] = ee[4 * le + 2];
      return je
    }
    class yl {
      constructor(ee) {
        this.name = Wl, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ee, Qe, je, le, Me, ae) {
        return await new Promise((ee => {
          if (Qe && je instanceof Sl.b && je.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ee = ye.q.Zero(),
              le = ye.f.Identity(),
              Re = ye.q.One(),
              ne = je.thinInstanceGetWorldMatrices(),
              Ye = ye.m.Qf[2],
              re = ye.m.Quaternion[1],
              oe = ye.m.Qf[3];
            let Ke = !1,
              ie = !1,
              Ae = !1;
            const we = new Float32Array(3 * je.kje),
              fe = new Float32Array(4 * je.kje),
              Ne = new Float32Array(3 * je.kje);
            let Pe = 0;
            for (const Qe of ne) Qe.decompose(oe, re, Ye), Me && (kj(Ye), Oj(re)), we.set(Ye.XRe(), 3 * Pe), fe.set(re.normalize().XRe(), 4 * Pe), Ne.set(oe.XRe(), 3 * Pe), Ke = Ke || !Ye.equalsWithEpsilon(ee), ie = ie || !re.equalsWithEpsilon(le), Ae = Ae || !oe.equalsWithEpsilon(Re), Pe++;
            const me = {
              attributes: {}
            };
            Ke && (me.attributes.TRANSLATION = this._buildAccessor(we, "VEC3", je.kje, ae)), ie && (me.attributes.ROTATION = this._buildAccessor(fe, "VEC4", je.kje, ae)), Ae && (me.attributes.SCALE = this._buildAccessor(Ne, "VEC3", je.kje, ae));
            let pe = je._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (pe) {
              const ee = je.kje,
                Qe = "VEC3";
              je.hasVertexAlpha && pe.length === 4 * ee ? (this._instanceColorWarned || (te.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), pe = Cl(pe, ee)) : pe.length === 4 * ee && (pe = Cl(pe, ee)), pe.length === 3 * ee && (me.attributes._COLOR_0 = this._buildAccessor(pe, Qe, ee, ae))
            }
            Qe.extensions = Qe.extensions || {}, Qe.extensions[Wl] = me
          }
          ee(Qe)
        }))
      }
      _buildAccessor(ee, Qe, je, le) {
        const Me = le.createBufferView(ee),
          ae = le.createAccessor(Me, Qe, 5126, je);
        return this._exporter._accessors.push(ae), this._exporter._accessors.length - 1
      }
    }
    let Il = !1;

    function Hl() {
      Il || (Il = !0, ql.RegisterExtension(Wl, (ee => new yl(ee))))
    }
    je(44920);
    Hl();
    var sl = je(57658);

    function bl(ee, Qe, je, le) {
      const Me = ee;
      let ae = null,
        Re = null,
        ne = null,
        Ye = null;
      const re = {},
        oe = Qe.find((ee => "POSITION" === ee.dracoName));
      if (!oe) throw new Error("Draco: Missing position attribute for encoding.");
      if (!je) {
        const ee = oe.data.length / oe.size;
        je = new(ee > 65535 ? Uint32Array : Uint16Array)(ee);
        for (let Qe = 0; Qe < ee; Qe++) je[Qe] = Qe
      }
      try {
        ae = new Me.Encoder, Re = new Me.MeshBuilder, ne = new Me.Mesh, Re.AddFacesToMesh(ne, je.length / 3, je);
        const ee = new Map([
          [Float32Array, (ee, Qe, je, le, Me, ae) => ee.AddFloatAttribute(Qe, je, le, Me, ae)],
          [Uint32Array, (ee, Qe, je, le, Me, ae) => ee.AddUInt32Attribute(Qe, je, le, Me, ae)],
          [Uint16Array, (ee, Qe, je, le, Me, ae) => ee.AddUInt16Attribute(Qe, je, le, Me, ae)],
          [Uint8Array, (ee, Qe, je, le, Me, ae) => ee.AddUInt8Attribute(Qe, je, le, Me, ae)],
          [Int32Array, (ee, Qe, je, le, Me, ae) => ee.AddInt32Attribute(Qe, je, le, Me, ae)],
          [Int16Array, (ee, Qe, je, le, Me, ae) => ee.AddInt16Attribute(Qe, je, le, Me, ae)],
          [Int8Array, (ee, Qe, je, le, Me, ae) => ee.AddInt8Attribute(Qe, je, le, Me, ae)]
        ]);
        for (const je of Qe) {
          je.data instanceof Uint8ClampedArray && (je.data = new Uint8Array(je.data));
          const Qe = ee.get(je.data.constructor),
            Ye = je.data.length / je.size;
          re[je.kind] = Qe(Re, ne, Me[je.dracoName], Ye, je.size, je.data), le.quantizationBits && le.quantizationBits[je.dracoName] && ae.SetAttributeQuantization(Me[je.dracoName], le.quantizationBits[je.dracoName])
        }
        le.method && ae.SetEncodingMethod(Me[le.method]), void 0 !== le.encodeSpeed && void 0 !== le.decodeSpeed && ae.SetSpeedOptions(le.encodeSpeed, le.decodeSpeed), Ye = new Me.DracoInt8Array;
        const oe = ae.EncodeMeshToDracoBuffer(ne, Ye);
        if (oe <= 0) throw new Error("Draco: Failed to encode.");
        const Ke = new Int8Array(oe);
        for (let Qe = 0; Qe < oe; Qe++) Ke[Qe] = Ye.GetValue(Qe);
        return {
          data: Ke,
          attributeIds: re
        }
      } finally {
        ne && Me.destroy(ne), Re && Me.destroy(Re), ae && Me.destroy(ae), Ye && Me.destroy(Ye)
      }
    }

    function dl() {
      let ee;
      onmessage = Qe => {
        const je = Qe.data;
        switch (je.id) {
          case "init": {
            je.url && importScripts(je.url);
            const Qe = je.wasmBinary ? {
              wasmBinary: je.wasmBinary
            } : {};
            ee = DracoEncoderModule(Qe), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ee) throw new Error("Draco: Encoder module is not available.");
            ee.then((ee => {
              const Qe = bl(ee, je.attributes, je.indices, je.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Qe
              }, Qe ? [Qe.data.buffer] : void 0)
            })).catch((ee => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ee.message
              })
            }))
        }
      }
    }
    class kl {
      constructor(ee) {
        if (ee.workerPool) return void(this._workerPoolPromise = Promise.resolve(ee.workerPool));
        const Qe = ee.wasmBinary,
          je = ee.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          le = je && "function" === typeof Worker && "function" === typeof URL,
          Me = le || !ee.jsModule,
          ae = ee.wasmUrl && ee.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: Me ? GQ.f.GetBabylonScriptURL(ee.wasmUrl, !0) : "",
            wasmBinaryPromise: Qe ? Promise.resolve(Qe) : GQ.f.LoadFileAsync(GQ.f.GetBabylonScriptURL(ee.wasmBinaryUrl, !0))
          } : {
            url: Me ? GQ.f.GetBabylonScriptURL(ee.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        le ? this._workerPoolPromise = ae.wasmBinaryPromise.then((ee => {
          const Qe = this._getWorkerContent(),
            le = URL.createObjectURL(new Blob([Qe], {
              type: "application/javascript"
            }));
          return new sl.b(je, (() => async function(ee, Qe, je) {
            return await new Promise(((le, Me) => {
              const ae = Qe => {
                  ee.removeEventListener("error", ae), ee.removeEventListener("message", Re), Me(Qe)
                },
                Re = Qe => {
                  "initDone" === Qe.data.id && (ee.removeEventListener("error", ae), ee.removeEventListener("message", Re), le(ee))
                };
              if (ee.addEventListener("error", ae), ee.addEventListener("message", Re), Qe) {
                const le = Qe.slice(0);
                ee.postMessage({
                  id: "init",
                  url: je,
                  wasmBinary: le
                }, [le])
              } else ee.postMessage({
                id: "init",
                url: je
              })
            }))
          }(new Worker(le), ee, ae.url)))
        })) : this._modulePromise = ae.wasmBinaryPromise.then((async Qe => {
          if (!this._isModuleAvailable() && !ee.jsModule) {
            if (!ae.url) throw new Error("Draco codec module is not available");
            await GQ.f.LoadBabylonScriptAsync(ae.url)
          }
          return await this._createModuleAsync(Qe, ee.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((ee => {
          ee.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Ol() {
      const ee = ee => !!ee && "object" === typeof ee;
      for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
      return je.reduce(((Qe, je) => {
        const le = Object.keys(je);
        for (const Me of le) {
          const le = Qe[Me],
            ae = je[Me];
          Array.isArray(le) && Array.isArray(ae) ? Qe[Me] = le.concat(ae) : ee(le) && ee(ae) ? Qe[Me] = Ol(le, ae) : Qe[Me] = ae
        }
        return Qe
      }), {})
    }

    function Xl(ee) {
      return ee === Ie.m.PositionKind ? "POSITION" : ee === Ie.m.NormalKind ? "NORMAL" : ee === Ie.m.ColorKind ? "COLOR" : ee.startsWith(Ie.m.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const xl = {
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
    class El extends kl {
      static get DefaultAvailable() {
        return !!((ee = El.DefaultConfiguration).wasmUrl && (ee.wasmBinary || ee.wasmBinaryUrl) && "object" === typeof WebAssembly || ee.fallbackUrl);
        var ee
      }
      static get Default() {
        return El._Default ?? (El._Default = new El), El._Default
      }
      static ResetDefault(ee) {
        El._Default && (ee || El._Default.dispose(), El._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ee, Qe) {
        return {
          module: await (Qe || DracoEncoderModule)({
            wasmBinary: ee
          })
        }
      }
      _getWorkerContent() {
        return `${bl}(${dl})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : El.DefaultConfiguration)
      }
      async _encodeAsync(ee, Qe, je) {
        const le = je ? Ol(xl, je) : xl;
        if (this._workerPoolPromise) {
          const je = await this._workerPoolPromise;
          return await new Promise(((Me, ae) => {
            je.push(((je, Re) => {
              const ne = ee => {
                  je.removeEventListener("error", ne), je.removeEventListener("message", Ye), ae(ee), Re()
                },
                Ye = ee => {
                  "encodeMeshSuccess" === ee.data.id ? (je.removeEventListener("error", ne), je.removeEventListener("message", Ye), Me(ee.data.encodedMeshData), Re()) : "encodeMeshError" === ee.data.id && (je.removeEventListener("error", ne), je.removeEventListener("message", Ye), ae(new Error(ee.data.errorMessage)), Re())
                };
              je.addEventListener("error", ne), je.addEventListener("message", Ye);
              const re = [];
              for (const Qe of ee) re.push(Qe.data.buffer);
              Qe && re.push(Qe.buffer), je.postMessage({
                id: "encodeMesh",
                attributes: ee,
                indices: Qe,
                options: le
              }, re)
            }))
          }))
        }
        if (this._modulePromise) {
          return bl((await this._modulePromise).module, ee, Qe, le)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ee, Qe) {
        if (0 == ee.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ee instanceof Sl.b && ee.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Qe?.method && (te.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Qe.method = "MESH_SEQUENTIAL_ENCODING");
        const je = function(ee) {
            let Qe = ee.xRe(void 0, !0);
            return !Qe || Qe instanceof Uint32Array || Qe instanceof Uint16Array || (Qe = ((0, Lj.e)(Qe, Qe.length) ? Uint32Array : Uint16Array).from(Qe)), Qe
          }(ee),
          le = function(ee, Qe) {
            const je = [];
            for (const le of ee.getVerticesDataKinds()) {
              if (Qe?.includes(le)) {
                if (le === Ie.m.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const Me = ee.getVertexBuffer(le),
                ae = Me.getSize(),
                Re = (0, Lj.q)(Me.getData(), ae, Me.type, Me.byteOffset, Me.byteStride, ee.getTotalVertices(), !0);
              je.push({
                kind: le,
                dracoName: Xl(le),
                size: ae,
                data: Re
              })
            }
            return je
          }(ee, Qe?.excludedAttributes);
        return await this._encodeAsync(le, je, Qe)
      }
    }
    El.DefaultConfiguration = {
      wasmUrl: `${GQ.f._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${GQ.f._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${GQ.f._DefaultCdnUrl}/draco_encoder.js`
    }, El._Default = null;
    const Vl = "KHR_draco_mesh_compression";
    class ul {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = Vl, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ee.options.meshCompressionMethod && El.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ee, Qe, je) {
        if (!this.enabled) return;
        if (4 !== ee.mode && 5 !== ee.mode) return void te.d.Warn("Cannot compress primitive with mode " + ee.mode + ".");
        const le = [],
          Me = [];
        let ae = null;
        if (void 0 !== ee.indices) {
          const Re = je[ee.indices],
            ne = Qe.getBufferView(Re);
          ae = Qe.getData(ne).slice(), le.push(ne), Me.push(Re)
        }
        const Re = [];
        for (const [oe, Ke] of Object.entries(ee.attributes)) {
          const ee = je[Ke],
            ae = Qe.getBufferView(ee),
            Ye = sj(ee.type),
            re = (0, Lj.q)(Qe.getData(ae), Ye, ee.componentType, ee.byteOffset || 0, ae.byteStride || (0, Lj.p)(ee.componentType) * Ye, ee.count, !0);
          Re.push({
            kind: oe,
            dracoName: (ne = oe, "POSITION" === ne ? "POSITION" : "NORMAL" === ne ? "NORMAL" : ne.startsWith("COLOR") ? "COLOR" : ne.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: sj(ee.type),
            data: re
          }), le.push(ae), Me.push(ee)
        }
        var ne;
        const Ye = {
            method: ee.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          re = El.Default._encodeAsync(Re, ae, Ye).then((je => {
            const ae = {
                bufferView: -1,
                attributes: je.attributeIds
              },
              Re = Qe.createBufferView(je.data);
            Qe.setBufferView(ae, Re);
            for (const ee of le) this._bufferViewsUsed.add(ee);
            for (const ee of Me) this._accessorsUsed.add(ee);
            ee.extensions || (ee.extensions = {}), ee.extensions[Vl] = ae
          })).catch((ee => {
            te.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ee.message)
          }));
        this._encodePromises.push(re), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ee) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Qe => {
          ee.getPropertiesWithBufferView(Qe).every((ee => this._accessorsUsed.has(ee))) && ee.removeBufferView(Qe)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let Zl = !1;

    function Dl() {
      Zl || (Zl = !0, ql.RegisterExtension(Vl, (ee => new ul(ee))))
    }
    Dl();
    var eM = je(57406);
    const QM = "KHR_lights_punctual",
      jM = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      lM = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      MM = ye.q.Backward();
    class aM {
      constructor(ee) {
        this.name = QM, this.enabled = !0, this.required = !1, this._exporter = ee
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[QM] = this._lights
      }
      async postExportNodeAsync(ee, Qe, je, le, Me) {
        return await new Promise((ae => {
          if (!(je instanceof ol.b)) return void ae(Qe);
          const Re = je.getTypeID() == ol.b.LIGHTTYPEID_POINTLIGHT ? "point" : je.getTypeID() == ol.b.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : je.getTypeID() == ol.b.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Re || !(je instanceof eM.b)) return te.d.Warn(`${ee}: Light ${je.name} is not supported in ${QM}`), void ae(Qe);
          if (je.falloffType !== ol.b.FALLOFF_GLTF && te.d.Warn(`${ee}: Light falloff for ${je.name} does not match the ${QM} specification!`), !je.position.qoe(0, 0, 0)) {
            const ee = ye.m.Qf[0].fC(je.position);
            Me && kj(ee), Qe.translation = ee.XRe()
          }
          if ("point" !== Re) {
            const ee = je.direction.normalizeToRef(ye.m.Qf[0]);
            Me && kj(ee);
            const le = ye.f.FromUnitVectorsToRef(MM, ee, ye.m.Quaternion[0]);
            ye.f.IsIdentity(le) || (Qe.rotation = le.XRe())
          }
          const ne = {
            type: Re,
            name: je.name,
            color: je.diffuse.XRe(),
            intensity: je.intensity,
            range: je.range
          };
          if (uj(ne, jM), "spot" === Re) {
            const ee = je;
            ne.spot = {
              innerConeAngle: ee.innerAngle / 2,
              outerConeAngle: ee.angle / 2
            }, uj(ne.spot, lM)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(ne);
          const Ye = {
              light: this._lights.lights.length - 1
            },
            re = je.parent;
          if (re && Ej(je, re)) {
            const ee = le.get(re);
            if (ee) {
              const je = this._exporter._nodes[ee];
              return xj(Qe, je), je.extensions || (je.extensions = {}), je.extensions[QM] = Ye, void ae(null)
            }
          }
          Qe.extensions || (Qe.extensions = {}), Qe.extensions[QM] = Ye, ae(Qe)
        }))
      }
    }
    let RM = !1;

    function nM() {
      RM || (RM = !0, ql.RegisterExtension(QM, (ee => new aM(ee))))
    }
    nM();
    const YM = "KHR_interactivity";
    class rM {
      constructor(ee) {
        this._exporter = ee, this.name = YM, this.enabled = !!ee.options.khrInteractivity, this.required = ee.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ee, Qe, je;
        const le = this._exporter.options.khrInteractivity;
        if (!le) return;
        const Me = le.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ee => this._exporter._getNodeIndex(ee),
          getAnimationIndex: ee => this._exporter._getAnimationIndex(ee),
          getCameraIndex: ee => this._exporter._getCameraIndex(ee),
          getMaterialIndex: ee => this._exporter._getMaterialIndex(ee),
          getRootIndex: (ee, Qe) => this._exporter._getRootIndex(ee, Qe),
          setNodeExtension: (ee, Qe, je) => this._exporter._setNodeExtension(ee, Qe, je)
        });
        this._exporter._glTF.extensions[YM] = Me;
        for (const ae of le.additionalExtensionsUsed)(ee = this._exporter._glTF).extensionsUsed || (ee.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(ae) && this._exporter._glTF.extensionsUsed.push(ae);
        for (const ae of le.additionalExtensionsRequired)(Qe = this._exporter._glTF).extensionsUsed || (Qe.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(ae) && this._exporter._glTF.extensionsUsed.push(ae), (je = this._exporter._glTF).extensionsRequired || (je.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(ae) && this._exporter._glTF.extensionsRequired.push(ae)
      }
    }
    let oM = !1;

    function KM() {
      oM || (oM = !0, ql.RegisterExtension(YM, (ee => new rM(ee)), 200))
    }
    KM();
    const iM = "EXT_lights_area",
      AM = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      wM = {
        aspect: 1
      },
      fM = ye.q.Backward();
    class NM {
      constructor(ee) {
        this.name = iM, this.enabled = !0, this.required = !1, this._exporter = ee
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[iM] = this._lights
      }
      async postExportNodeAsync(ee, Qe, je, le, Me) {
        return await new Promise((ae => {
          if (!(je instanceof ol.b)) return void ae(Qe);
          const Re = je.getTypeID() == ol.b.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Re) return te.d.Warn(`${ee}: Light ${je.name} is not supported in ${iM}`), void ae(Qe);
          const ne = je;
          if (ne.falloffType !== ol.b.FALLOFF_GLTF && te.d.Warn(`${ee}: Light falloff for ${je.name} does not match the ${iM} specification!`), !ne.position.qoe(0, 0, 0)) {
            const ee = ye.m.Qf[0].fC(ne.position);
            Me && kj(ee), Qe.translation = ee.XRe()
          }
          const Ye = ye.q.Forward();
          Me && kj(Ye);
          const re = ye.f.FromUnitVectorsToRef(fM, Ye, ye.m.Quaternion[0]);
          ye.f.IsIdentity(re) || (Qe.rotation = re.XRe());
          const oe = {
            type: Re,
            name: ne.name,
            color: ne.diffuse.XRe(),
            intensity: ne.intensity,
            size: ne.height,
            rect: {
              aspect: ne.width / ne.height
            }
          };
          uj(oe, AM), oe.rect && uj(oe.rect, wM), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(oe);
          const Ke = {
              light: this._lights.lights.length - 1
            },
            ie = je.parent;
          if (ie && Ej(ne, ie)) {
            const ee = le.get(ie);
            if (ee) {
              const je = this._exporter._nodes[ee];
              return xj(Qe, je), je.extensions || (je.extensions = {}), je.extensions[iM] = Ke, void ae(null)
            }
          }
          Qe.extensions || (Qe.extensions = {}), Qe.extensions[iM] = Ke, ae(Qe)
        }))
      }
    }
    let PM = !1;

    function mM() {
      PM || (PM = !0, ql.RegisterExtension(iM, (ee => new NM(ee))))
    }
    mM();
    const pM = "KHR_materials_anisotropy";
    class cM {
      constructor(ee) {
        this.name = pM, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof SQ) {
          if (je.anisotropy.isEnabled && !je.anisotropy.legacy) return je.anisotropy.texture && le.push(je.anisotropy.texture), le
        } else if (je instanceof ZQ && je.specularRoughnessAnisotropy > 0) {
          const ee = function(ee) {
            const Qe = ee.specularRoughnessAnisotropyTexture,
              je = ee.geometryTangentTexture;
            return `${Qe&&Qe.getInternalTexture()?Qe.getInternalTexture().uniqueId:"NoStrength"}_${je&&je.getInternalTexture()?je.getInternalTexture().uniqueId:"NoTangent"}`
          }(je);
          if (this._anisoTexturesMap[ee]) le.push(this._anisoTexturesMap[ee]);
          else {
            const Qe = await async function(ee) {
              const Qe = ee.yE(),
                je = ee.specularRoughnessAnisotropyTexture,
                le = ee.geometryTangentTexture;
              return je || le ? await Rj("AnisotropyTexture", rj(le ? nj(le, 0) : Yj(1), le ? nj(le, 1) : Yj(0), je ? nj(je, 0) : Yj(1)), Qe) : null
            }(je);
            Qe && (le.push(Qe), this._anisoTexturesMap[ee] = Qe)
          }
          return le
        }
        return []
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          var le;
          if (je instanceof SQ) {
            if (!je.anisotropy.isEnabled || je.anisotropy.legacy) return void ee(Qe);
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            const le = this._exporter._materialExporter.getTextureInfo(je.anisotropy.texture),
              Me = {
                anisotropyStrength: je.anisotropy.intensity,
                anisotropyRotation: je.anisotropy.angle,
                anisotropyTexture: le ?? void 0
              };
            null !== Me.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[pM] = Me
          } else if (je instanceof ZQ && je.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            let Me = je.specularRoughnessTexture;
            je._useRoughnessFromMetallicTextureGreen && (Me = je.baseMetalnessTexture);
            const ae = this._anisoTexturesMap[je.id];
            if (!Me && !ae) {
              let le = je.specularRoughness,
                Me = je.specularRoughnessAnisotropy;
              if (!je._useGltfStyleAnisotropy) {
                const ee = function(ee, Qe) {
                  const je = ee * ee,
                    le = je * Math.sqrt(2 / (1 + (1 - Qe) * (1 - Qe))),
                    Me = (1 - Qe) * le;
                  return {
                    newBaseRoughness: Math.sqrt(Me),
                    newAnisotropyStrength: Math.min(Math.sqrt((le - je) / Math.max(1 - je, 1e-4)), 1)
                  }
                }(je.specularRoughness, je.specularRoughnessAnisotropy);
                le = ee.newBaseRoughness, Me = ee.newAnisotropyStrength
              }
              Qe.pbrMetallicRoughness && (Qe.pbrMetallicRoughness.roughnessFactor = le);
              const ae = {
                anisotropyStrength: Me,
                anisotropyRotation: je.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Qe.extensions[pM] = ae, ee(Qe)
            }
            const Re = ae ? this._exporter._materialExporter.getTextureInfo(ae) : null,
              ne = {
                anisotropyStrength: je.specularRoughnessAnisotropy,
                anisotropyRotation: je.geometryTangentAngle,
                anisotropyTexture: Re || void 0,
                extensions: {}
              };
            je._useGltfStyleAnisotropy || (Qe.extensions.KHR_materials_openpbr = {}, (le = this._exporter._glTF).extensionsUsed || (le.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[pM] = ne
          }
          ee(Qe)
        }))
      }
    }
    let vM = !1;

    function SM() {
      vM || (vM = !0, ql.RegisterExtension(pM, (ee => new cM(ee))))
    }
    SM();
    const hM = "KHR_materials_clearcoat";

    function GM(ee, Qe) {
      const je = new ze.d(Qe.name, Qe.yE());
      return je._texture = ee, je.coordinatesIndex = Qe.coordinatesIndex, Qe instanceof ze.d && (je.uOffset = Qe.uOffset, je.vOffset = Qe.vOffset, je.uScale = Qe.uScale, je.vScale = Qe.vScale, je.wAng = Qe.wAng), je.wrapU = Qe.wrapU, je.wrapV = Qe.wrapV, je
    }
    class FM {
      constructor(ee) {
        this.name = hM, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ee
      }
      dispose() {
        for (const ee of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[ee].dispose()
        }
        this._mergedTexturesMap = {};
        for (const ee of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[ee].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof SQ) {
          if (je.clearCoat.isEnabled) return je.clearCoat.texture && le.push(je.clearCoat.texture), !je.clearCoat.useRoughnessFromMainTexture && je.clearCoat.textureRoughness && le.push(je.clearCoat.textureRoughness), je.clearCoat.bumpTexture && le.push(je.clearCoat.bumpTexture), le
        } else if (je instanceof ZQ && je.coatWeight > 0) {
          let ee = !1;
          if (je.coatWeightTexture ? je.coatRoughnessTexture ? je._useCoatRoughnessFromGreenChannel && je.coatWeightTexture.getInternalTexture() === je.coatRoughnessTexture.getInternalTexture() ? (le.push(je.coatWeightTexture), le.push(je.coatRoughnessTexture)) : ee = !0 : le.push(je.coatWeightTexture) : je.coatRoughnessTexture && (je._useCoatRoughnessFromGreenChannel ? le.push(je.coatRoughnessTexture) : ee = !0), ee) {
            const ee = function(ee) {
              const Qe = ee.coatWeightTexture,
                je = Qe && Qe.getInternalTexture() ? Qe.getInternalTexture().uniqueId : "NoCoat",
                le = ee.coatRoughnessTexture;
              return `${je}_${le&&le.getInternalTexture()?le.getInternalTexture().uniqueId:"NoRoughness"}`
            }(je);
            if (!this._cachedInternalTexturesMap[ee]) {
              const Qe = await async function(ee) {
                const Qe = ee.yE(),
                  je = ee.coatWeightTexture,
                  le = ee.coatRoughnessTexture;
                return je || le ? (await Rj("CoatTexture", rj(je ? nj(je, 0) : Yj(1), le ? nj(le, ee._useCoatRoughnessFromGreenChannel ? 1 : 0) : Yj(1)), Qe)).getInternalTexture() : null
              }(je);
              Qe && (this._cachedInternalTexturesMap[ee] = Qe)
            }
            this._cachedInternalTexturesMap[ee] && (je.coatWeightTexture && (this._mergedTexturesMap[je.coatWeightTexture.uniqueId] = GM(this._cachedInternalTexturesMap[ee], je.coatWeightTexture), le.push(this._mergedTexturesMap[je.coatWeightTexture.uniqueId])), je.coatRoughnessTexture && (this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId] = GM(this._cachedInternalTexturesMap[ee], je.coatRoughnessTexture), le.push(this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId])))
          }
          return je.geometryCoatNormalTexture && le.push(je.geometryCoatNormalTexture), le
        }
        return []
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          if (je instanceof SQ) {
            if (!je.clearCoat.isEnabled) return void ee(Qe);
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            const le = this._exporter._materialExporter.getTextureInfo(je.clearCoat.texture);
            let Me;
            Me = je.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(je.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(je.clearCoat.textureRoughness), je.clearCoat.isTintEnabled && GQ.f.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${je.name}`), je.clearCoat.remapF0OnInterfaceChange && GQ.f.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${je.name}`);
            const ae = this._exporter._materialExporter.getTextureInfo(je.clearCoat.bumpTexture),
              Re = {
                clearcoatFactor: je.clearCoat.intensity,
                clearcoatTexture: le ?? void 0,
                clearcoatRoughnessFactor: je.clearCoat.roughness,
                clearcoatRoughnessTexture: Me ?? void 0,
                clearcoatNormalTexture: ae ?? void 0
              };
            null === Re.clearcoatTexture && null === Re.clearcoatRoughnessTexture && null === Re.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[hM] = Re
          } else if (je instanceof ZQ) {
            if (0 == je.coatWeight) return void ee(Qe);
            let le, Me, ae, Re;
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {}, je.coatWeightTexture && (le = this._mergedTexturesMap[je.coatWeightTexture.uniqueId], Me = this._exporter._materialExporter.getTextureInfo(le)), je.coatRoughnessTexture && (ae = this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId], Re = this._exporter._materialExporter.getTextureInfo(ae)), je.coatColorTexture && GQ.f.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${je.name}`);
            const ne = this._exporter._materialExporter.getTextureInfo(je.geometryCoatNormalTexture),
              Ye = {
                clearcoatFactor: je.coatWeight,
                clearcoatTexture: Me ?? void 0,
                clearcoatRoughnessFactor: je.coatRoughness,
                clearcoatRoughnessTexture: Re ?? void 0,
                clearcoatNormalTexture: ne ?? void 0
              };
            null === Ye.clearcoatTexture && null === Ye.clearcoatRoughnessTexture && null === Ye.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[hM] = Ye
          }
          ee(Qe)
        }))
      }
    }
    let gM = !1;

    function tM() {
      gM || (gM = !0, ql.RegisterExtension(hM, (ee => new FM(ee))))
    }
    tM();
    const BM = "KHR_materials_coat";

    function zM(ee) {
      const Qe = ee.coatRoughnessAnisotropyTexture,
        je = ee.geometryCoatTangentTexture;
      return `${Qe&&Qe.getInternalTexture()?Qe.getInternalTexture().uniqueId:"NoStrength"}_${je&&je.getInternalTexture()?je.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function LM(ee, Qe) {
      const je = new ze.d(Qe.name, Qe.yE());
      return je._texture = ee, je.coordinatesIndex = Qe.coordinatesIndex, Qe instanceof ze.d && (je.uOffset = Qe.uOffset, je.vOffset = Qe.vOffset, je.uScale = Qe.uScale, je.vScale = Qe.vScale, je.wAng = Qe.wAng), je.wrapU = Qe.wrapU, je.wrapV = Qe.wrapV, je
    }
    class TM {
      constructor(ee) {
        this.name = BM, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ee
      }
      dispose() {
        for (const ee of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[ee].dispose()
        }
        this._mergedTexturesMap = {};
        for (const ee of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[ee].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof SQ) {
          if (je.clearCoat.isEnabled) return je.clearCoat.texture && le.push(je.clearCoat.texture), !je.clearCoat.useRoughnessFromMainTexture && je.clearCoat.textureRoughness && le.push(je.clearCoat.textureRoughness), je.clearCoat.bumpTexture && le.push(je.clearCoat.bumpTexture), je.clearCoat.tintTexture && le.push(je.clearCoat.tintTexture), le
        } else if (je instanceof ZQ && je.coatWeight > 0) {
          let ee = !1;
          if (je.coatWeightTexture ? je.coatRoughnessTexture ? je._useCoatRoughnessFromGreenChannel && je.coatWeightTexture.getInternalTexture() === je.coatRoughnessTexture.getInternalTexture() ? (le.push(je.coatWeightTexture), le.push(je.coatRoughnessTexture)) : ee = !0 : le.push(je.coatWeightTexture) : je.coatRoughnessTexture && (je._useCoatRoughnessFromGreenChannel ? le.push(je.coatRoughnessTexture) : ee = !0), ee) {
            const ee = function(ee) {
              const Qe = ee.coatWeightTexture,
                je = Qe && Qe.getInternalTexture() ? Qe.getInternalTexture().uniqueId : "NoCoat",
                le = ee.coatRoughnessTexture;
              return `${je}_${le&&le.getInternalTexture()?le.getInternalTexture().uniqueId:"NoRoughness"}`
            }(je);
            if (!this._cachedInternalTexturesMap[ee]) {
              const Qe = await async function(ee) {
                const Qe = ee.yE(),
                  je = ee.coatWeightTexture,
                  le = ee.coatRoughnessTexture;
                return je || le ? (await Rj("CoatTexture", rj(je ? nj(je, 0) : Yj(1), le ? nj(le, ee._useCoatRoughnessFromGreenChannel ? 1 : 0) : Yj(1)), Qe)).getInternalTexture() : null
              }(je);
              Qe && (this._cachedInternalTexturesMap[ee] = Qe)
            }
            this._cachedInternalTexturesMap[ee] && (je.coatWeightTexture && (this._mergedTexturesMap[je.coatWeightTexture.uniqueId] = LM(this._cachedInternalTexturesMap[ee], je.coatWeightTexture), le.push(this._mergedTexturesMap[je.coatWeightTexture.uniqueId])), je.coatRoughnessTexture && (this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId] = LM(this._cachedInternalTexturesMap[ee], je.coatRoughnessTexture), le.push(this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId])))
          }
          if (je.geometryCoatNormalTexture && le.push(je.geometryCoatNormalTexture), je.coatColorTexture && le.push(je.coatColorTexture), je.coatRoughnessAnisotropy > 0) {
            const ee = zM(je);
            if (this._mergedTexturesMap[ee]) le.push(this._mergedTexturesMap[ee]);
            else {
              const Qe = await async function(ee) {
                const Qe = ee.yE(),
                  je = ee.coatRoughnessAnisotropyTexture,
                  le = ee.geometryCoatTangentTexture;
                return je || le ? await Rj("AnisotropyTexture", rj(le ? nj(le, 0) : Yj(1), le ? nj(le, 1) : Yj(0), je ? nj(je, 0) : Yj(1)), Qe) : null
              }(je);
              Qe && (le.push(Qe), this._mergedTexturesMap[ee] = Qe)
            }
            return le
          }
          return le
        }
        return []
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          var le;
          if (je instanceof SQ) {
            if (!je.clearCoat.isEnabled) return void ee(Qe);
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            const le = this._exporter._materialExporter.getTextureInfo(je.clearCoat.texture);
            let Me, ae;
            Me = je.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(je.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(je.clearCoat.textureRoughness), je.clearCoat.isTintEnabled && (ae = this._exporter._materialExporter.getTextureInfo(je.clearCoat.tintTexture));
            const Re = this._exporter._materialExporter.getTextureInfo(je.clearCoat.bumpTexture),
              ne = je.clearCoat.indexOfRefraction,
              Ye = {
                coatFactor: je.clearCoat.intensity,
                coatTexture: le ?? void 0,
                coatRoughnessFactor: je.clearCoat.roughness,
                coatRoughnessTexture: Me ?? void 0,
                coatNormalTexture: Re ?? void 0,
                coatColorFactor: je.clearCoat.tintColor.XRe(),
                coatColorTexture: ae ?? void 0,
                coatIor: 1.5 !== ne ? ne : void 0
              };
            null === Ye.coatTexture && null === Ye.coatRoughnessTexture && null === Ye.coatRoughnessTexture && null === Ye.coatColorTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[BM] = Ye
          } else if (je instanceof ZQ) {
            if (0 == je.coatWeight) return void ee(Qe);
            let Me, ae, Re, ne;
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {}, je.coatWeightTexture && (Me = this._mergedTexturesMap[je.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[je.coatWeightTexture.uniqueId] : je.coatWeightTexture, ae = this._exporter._materialExporter.getTextureInfo(Me)), je.coatRoughnessTexture && (Re = this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[je.coatRoughnessTexture.uniqueId] : je.coatRoughnessTexture, ne = this._exporter._materialExporter.getTextureInfo(Re));
            const Ye = this._exporter._materialExporter.getTextureInfo(je.geometryCoatNormalTexture),
              re = this._exporter._materialExporter.getTextureInfo(je.coatColorTexture),
              oe = je.coatIor,
              Ke = je.coatDarkening,
              ie = je.coatRoughnessTexture,
              Ae = zM(je),
              we = this._mergedTexturesMap[Ae];
            let fe, Ne = 0,
              Pe = 0;
            if (je.coatRoughnessAnisotropy > 0) {
              if (ie || we) {
                const ee = we ? this._exporter._materialExporter.getTextureInfo(we) : null;
                Ne = je.coatRoughnessAnisotropy, Pe = je.geometryCoatTangentAngle, fe = ee || void 0
              } else {
                let ee = je.coatRoughness,
                  le = je.coatRoughnessAnisotropy;
                if (!je._useGltfStyleAnisotropy) {
                  const Qe = function(ee, Qe) {
                    const je = ee * ee,
                      le = je * Math.sqrt(2 / (1 + (1 - Qe) * (1 - Qe))),
                      Me = (1 - Qe) * le;
                    return {
                      newBaseRoughness: Math.sqrt(Me),
                      newAnisotropyStrength: Math.min(Math.sqrt((le - je) / Math.max(1 - je, 1e-4)), 1)
                    }
                  }(je.coatRoughness, je.coatRoughnessAnisotropy);
                  ee = Qe.newBaseRoughness, le = Qe.newAnisotropyStrength
                }
                Qe.pbrMetallicRoughness && (Qe.pbrMetallicRoughness.roughnessFactor = ee), Ne = le, Pe = je.geometryCoatTangentAngle + .5 * Math.PI, fe = void 0
              }
              je._useGltfStyleAnisotropy || (Qe.extensions.KHR_materials_openpbr = {}, (le = this._exporter._glTF).extensionsUsed || (le.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const me = {
              coatFactor: je.coatWeight,
              coatTexture: ae ?? void 0,
              coatRoughnessFactor: je.coatRoughness,
              coatRoughnessTexture: ne ?? void 0,
              coatNormalTexture: Ye ?? void 0,
              coatColorFactor: je.coatColor.XRe(),
              coatColorTexture: re ?? void 0,
              coatIor: 1.5 !== oe ? oe : void 0,
              coatDarkeningFactor: 1 !== Ke ? Ke : void 0,
              coatAnisotropyRotation: Pe,
              coatAnisotropyStrength: Ne,
              coatAnisotropyTexture: fe
            };
            null === me.coatTexture && null === me.coatRoughnessTexture && null === me.coatRoughnessTexture && null === me.coatAnisotropyTexture && null === me.coatColorTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[BM] = me
          }
          ee(Qe)
        }))
      }
    }
    let UM = !1;

    function qM() {
      UM || (UM = !0, ql.RegisterExtension(BM, (ee => new TM(ee))))
    }
    qM();
    let JM = (() => {
      var ee, Qe, je, le, Me, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, te, Be, ze, Le, Te, Ue, Je, We, Ce, ye, Ie, He, se, be, de, ke, Xe, xe, Ee, Ve, ue, Ze, De, eQ, QQ, jQ, lQ, MQ, aQ, RQ, nQ, YQ, rQ, oQ, KQ, iQ, AQ, wQ, fQ, NQ, PQ, mQ, pQ;
      let cQ, vQ, GQ, FQ, gQ, tQ, BQ, zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ, IQ, HQ, sQ, bQ, dQ, kQ, OQ, XQ, xQ, EQ, VQ, uQ, ZQ, DQ, ej, Qj, jj, lj, Mj, aj, Rj, nj, Yj, rj, oj, Kj, ij, Aj, wj, fj, Nj, Pj, mj, pj, cj, vj, Sj, hj, Gj, Fj, gj, tj, Bj, zj, Lj, Tj, Uj, qj, Jj, Wj, Cj, yj, Ij = SQ,
        Hj = [],
        sj = [],
        bj = [],
        dj = [],
        kj = [],
        Oj = [],
        Xj = [],
        xj = [],
        Ej = [],
        Vj = [],
        uj = [],
        Zj = [],
        Dj = [],
        el = [],
        Ql = [],
        jl = [],
        ll = [],
        Ml = [],
        al = [],
        Rl = [],
        nl = [],
        Yl = [],
        rl = [],
        ol = [],
        Kl = [],
        il = [],
        Al = [],
        wl = [],
        fl = [],
        Nl = [],
        Pl = [],
        ml = [],
        pl = [],
        cl = [],
        vl = [],
        Sl = [],
        hl = [],
        Gl = [],
        Fl = [],
        gl = [],
        tl = [],
        Bl = [],
        zl = [],
        Ll = [],
        Tl = [],
        Ul = [],
        ql = [],
        Jl = [],
        Wl = [],
        Cl = [],
        yl = [],
        Il = [],
        Hl = [],
        sl = [],
        bl = [],
        dl = [],
        kl = [],
        Ol = [],
        Xl = [],
        xl = [],
        El = [],
        Vl = [],
        ul = [],
        Zl = [],
        Dl = [],
        eM = [],
        QM = [],
        jM = [],
        lM = [],
        MM = [],
        aM = [],
        RM = [],
        nM = [],
        YM = [],
        rM = [],
        oM = [],
        KM = [],
        iM = [],
        AM = [],
        wM = [],
        fM = [],
        NM = [],
        PM = [],
        mM = [],
        pM = [],
        cM = [],
        vM = [],
        SM = [],
        hM = [],
        GM = [],
        FM = [],
        gM = [],
        tM = [],
        BM = [],
        zM = [],
        LM = [],
        TM = [],
        UM = [],
        qM = [],
        JM = [],
        WM = [],
        CM = [],
        yM = [],
        IM = [],
        HM = [],
        sM = [],
        bM = [],
        dM = [],
        kM = [],
        OM = [],
        XM = [],
        xM = [],
        EM = [],
        VM = [],
        uM = [],
        ZM = [],
        DM = [],
        ea = [],
        Qa = [],
        ja = [],
        la = [],
        Ma = [],
        aa = [],
        Ra = [],
        na = [],
        Ya = [],
        ra = [],
        oa = [],
        Ka = [],
        ia = [],
        Aa = [],
        wa = [],
        fa = [];
      return ee = class extends Ij {
        get directIntensity() {
          return (0, Fe.b)(this, Qe, "f")
        }
        set directIntensity(ee) {
          (0, Fe.d)(this, Qe, ee, "f")
        }
        get emissiveIntensity() {
          return (0, Fe.b)(this, je, "f")
        }
        set emissiveIntensity(ee) {
          (0, Fe.d)(this, je, ee, "f")
        }
        get environmentIntensity() {
          return (0, Fe.b)(this, le, "f")
        }
        set environmentIntensity(ee) {
          (0, Fe.d)(this, le, ee, "f")
        }
        get specularIntensity() {
          return (0, Fe.b)(this, Me, "f")
        }
        set specularIntensity(ee) {
          (0, Fe.d)(this, Me, ee, "f")
        }
        get disableBumpMap() {
          return (0, Fe.b)(this, Re, "f")
        }
        set disableBumpMap(ee) {
          (0, Fe.d)(this, Re, ee, "f")
        }
        get albedoTexture() {
          return (0, Fe.b)(this, ne, "f")
        }
        set albedoTexture(ee) {
          (0, Fe.d)(this, ne, ee, "f")
        }
        get baseWeightTexture() {
          return (0, Fe.b)(this, Ye, "f")
        }
        set baseWeightTexture(ee) {
          (0, Fe.d)(this, Ye, ee, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, Fe.b)(this, re, "f")
        }
        set baseDiffuseRoughnessTexture(ee) {
          (0, Fe.d)(this, re, ee, "f")
        }
        get ambientTexture() {
          return (0, Fe.b)(this, oe, "f")
        }
        set ambientTexture(ee) {
          (0, Fe.d)(this, oe, ee, "f")
        }
        get ambientTextureStrength() {
          return (0, Fe.b)(this, Ke, "f")
        }
        set ambientTextureStrength(ee) {
          (0, Fe.d)(this, Ke, ee, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, Fe.b)(this, ie, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ee) {
          (0, Fe.d)(this, ie, ee, "f")
        }
        get opacityTexture() {
          return (0, Fe.b)(this, Ae, "f")
        }
        set opacityTexture(ee) {
          (0, Fe.d)(this, Ae, ee, "f")
        }
        get reflectionTexture() {
          return (0, Fe.b)(this, we, "f")
        }
        set reflectionTexture(ee) {
          (0, Fe.d)(this, we, ee, "f")
        }
        get emissiveTexture() {
          return (0, Fe.b)(this, fe, "f")
        }
        set emissiveTexture(ee) {
          (0, Fe.d)(this, fe, ee, "f")
        }
        get reflectivityTexture() {
          return (0, Fe.b)(this, Ne, "f")
        }
        set reflectivityTexture(ee) {
          (0, Fe.d)(this, Ne, ee, "f")
        }
        get metallicTexture() {
          return (0, Fe.b)(this, Pe, "f")
        }
        set metallicTexture(ee) {
          (0, Fe.d)(this, Pe, ee, "f")
        }
        get metallic() {
          return (0, Fe.b)(this, me, "f")
        }
        set metallic(ee) {
          (0, Fe.d)(this, me, ee, "f")
        }
        get roughness() {
          return (0, Fe.b)(this, pe, "f")
        }
        set roughness(ee) {
          (0, Fe.d)(this, pe, ee, "f")
        }
        get metallicF0Factor() {
          return (0, Fe.b)(this, ce, "f")
        }
        set metallicF0Factor(ee) {
          (0, Fe.d)(this, ce, ee, "f")
        }
        get metallicReflectanceColor() {
          return (0, Fe.b)(this, ve, "f")
        }
        set metallicReflectanceColor(ee) {
          (0, Fe.d)(this, ve, ee, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, Fe.b)(this, Se, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ee) {
          (0, Fe.d)(this, Se, ee, "f")
        }
        get metallicReflectanceTexture() {
          return (0, Fe.b)(this, he, "f")
        }
        set metallicReflectanceTexture(ee) {
          (0, Fe.d)(this, he, ee, "f")
        }
        get reflectanceTexture() {
          return (0, Fe.b)(this, Ge, "f")
        }
        set reflectanceTexture(ee) {
          (0, Fe.d)(this, Ge, ee, "f")
        }
        get microSurfaceTexture() {
          return (0, Fe.b)(this, te, "f")
        }
        set microSurfaceTexture(ee) {
          (0, Fe.d)(this, te, ee, "f")
        }
        get bumpTexture() {
          return (0, Fe.b)(this, Be, "f")
        }
        set bumpTexture(ee) {
          (0, Fe.d)(this, Be, ee, "f")
        }
        get lightmapTexture() {
          return (0, Fe.b)(this, ze, "f")
        }
        set lightmapTexture(ee) {
          (0, Fe.d)(this, ze, ee, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ee) {
          this.subSurface.refractionTexture = ee, ee ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, Fe.b)(this, Le, "f")
        }
        set ambientColor(ee) {
          (0, Fe.d)(this, Le, ee, "f")
        }
        get albedoColor() {
          return (0, Fe.b)(this, Te, "f")
        }
        set albedoColor(ee) {
          (0, Fe.d)(this, Te, ee, "f")
        }
        get baseWeight() {
          return (0, Fe.b)(this, Ue, "f")
        }
        set baseWeight(ee) {
          (0, Fe.d)(this, Ue, ee, "f")
        }
        get baseDiffuseRoughness() {
          return (0, Fe.b)(this, Je, "f")
        }
        set baseDiffuseRoughness(ee) {
          (0, Fe.d)(this, Je, ee, "f")
        }
        get reflectivityColor() {
          return (0, Fe.b)(this, We, "f")
        }
        set reflectivityColor(ee) {
          (0, Fe.d)(this, We, ee, "f")
        }
        get reflectionColor() {
          return (0, Fe.b)(this, Ce, "f")
        }
        set reflectionColor(ee) {
          (0, Fe.d)(this, Ce, ee, "f")
        }
        get emissiveColor() {
          return (0, Fe.b)(this, ye, "f")
        }
        set emissiveColor(ee) {
          (0, Fe.d)(this, ye, ee, "f")
        }
        get microSurface() {
          return (0, Fe.b)(this, Ie, "f")
        }
        set microSurface(ee) {
          (0, Fe.d)(this, Ie, ee, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(ee) {
          this.subSurface.indexOfRefraction = ee
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(ee) {
          this.subSurface.invertRefractionY = ee
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(ee) {
          this.subSurface.linkRefractionWithTransparency = ee, ee && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, Fe.b)(this, He, "f")
        }
        set useLightmapAsShadowmap(ee) {
          (0, Fe.d)(this, He, ee, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, Fe.b)(this, se, "f")
        }
        set useAlphaFromAlbedoTexture(ee) {
          (0, Fe.d)(this, se, ee, "f")
        }
        get forceAlphaTest() {
          return (0, Fe.b)(this, be, "f")
        }
        set forceAlphaTest(ee) {
          (0, Fe.d)(this, be, ee, "f")
        }
        get alphaCutOff() {
          return (0, Fe.b)(this, de, "f")
        }
        set alphaCutOff(ee) {
          (0, Fe.d)(this, de, ee, "f")
        }
        get useSpecularOverAlpha() {
          return (0, Fe.b)(this, ke, "f")
        }
        set useSpecularOverAlpha(ee) {
          (0, Fe.d)(this, ke, ee, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, Fe.b)(this, Xe, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ee) {
          (0, Fe.d)(this, Xe, ee, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, Fe.b)(this, xe, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ee) {
          (0, Fe.d)(this, xe, ee, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, Fe.b)(this, Ee, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ee) {
          (0, Fe.d)(this, Ee, ee, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, Fe.b)(this, Ve, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ee) {
          (0, Fe.d)(this, Ve, ee, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, Fe.b)(this, ue, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ee) {
          (0, Fe.d)(this, ue, ee, "f")
        }
        get useAmbientInGrayScale() {
          return (0, Fe.b)(this, Ze, "f")
        }
        set useAmbientInGrayScale(ee) {
          (0, Fe.d)(this, Ze, ee, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, Fe.b)(this, De, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ee) {
          (0, Fe.d)(this, De, ee, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === SQ.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ee) {
          ee !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? SQ.LIGHTFALLOFF_PHYSICAL : SQ.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === SQ.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ee) {
          ee !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? SQ.LIGHTFALLOFF_GLTF : SQ.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, Fe.b)(this, eQ, "f")
        }
        set useRadianceOverAlpha(ee) {
          (0, Fe.d)(this, eQ, ee, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, Fe.b)(this, QQ, "f")
        }
        set useObjectSpaceNormalMap(ee) {
          (0, Fe.d)(this, QQ, ee, "f")
        }
        get useParallax() {
          return (0, Fe.b)(this, jQ, "f")
        }
        set useParallax(ee) {
          (0, Fe.d)(this, jQ, ee, "f")
        }
        get useParallaxOcclusion() {
          return (0, Fe.b)(this, lQ, "f")
        }
        set useParallaxOcclusion(ee) {
          (0, Fe.d)(this, lQ, ee, "f")
        }
        get parallaxScaleBias() {
          return (0, Fe.b)(this, MQ, "f")
        }
        set parallaxScaleBias(ee) {
          (0, Fe.d)(this, MQ, ee, "f")
        }
        get disableLighting() {
          return (0, Fe.b)(this, aQ, "f")
        }
        set disableLighting(ee) {
          (0, Fe.d)(this, aQ, ee, "f")
        }
        get forceIrradianceInFragment() {
          return (0, Fe.b)(this, RQ, "f")
        }
        set forceIrradianceInFragment(ee) {
          (0, Fe.d)(this, RQ, ee, "f")
        }
        get maxSimultaneousLights() {
          return (0, Fe.b)(this, nQ, "f")
        }
        set maxSimultaneousLights(ee) {
          (0, Fe.d)(this, nQ, ee, "f")
        }
        get invertNormalMapX() {
          return (0, Fe.b)(this, YQ, "f")
        }
        set invertNormalMapX(ee) {
          (0, Fe.d)(this, YQ, ee, "f")
        }
        get invertNormalMapY() {
          return (0, Fe.b)(this, rQ, "f")
        }
        set invertNormalMapY(ee) {
          (0, Fe.d)(this, rQ, ee, "f")
        }
        get twoSidedLighting() {
          return (0, Fe.b)(this, oQ, "f")
        }
        set twoSidedLighting(ee) {
          (0, Fe.d)(this, oQ, ee, "f")
        }
        get useAlphaFresnel() {
          return (0, Fe.b)(this, KQ, "f")
        }
        set useAlphaFresnel(ee) {
          (0, Fe.d)(this, KQ, ee, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, Fe.b)(this, iQ, "f")
        }
        set useLinearAlphaFresnel(ee) {
          (0, Fe.d)(this, iQ, ee, "f")
        }
        get environmentBRDFTexture() {
          return (0, Fe.b)(this, AQ, "f")
        }
        set environmentBRDFTexture(ee) {
          (0, Fe.d)(this, AQ, ee, "f")
        }
        get forceNormalForward() {
          return (0, Fe.b)(this, wQ, "f")
        }
        set forceNormalForward(ee) {
          (0, Fe.d)(this, wQ, ee, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, Fe.b)(this, fQ, "f")
        }
        set enableSpecularAntiAliasing(ee) {
          (0, Fe.d)(this, fQ, ee, "f")
        }
        get useHorizonOcclusion() {
          return (0, Fe.b)(this, NQ, "f")
        }
        set useHorizonOcclusion(ee) {
          (0, Fe.d)(this, NQ, ee, "f")
        }
        get useRadianceOcclusion() {
          return (0, Fe.b)(this, PQ, "f")
        }
        set useRadianceOcclusion(ee) {
          (0, Fe.d)(this, PQ, ee, "f")
        }
        get unlit() {
          return (0, Fe.b)(this, mQ, "f")
        }
        set unlit(ee) {
          (0, Fe.d)(this, mQ, ee, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, Fe.b)(this, pQ, "f")
        }
        set applyDecalMapAfterDetailMap(ee) {
          (0, Fe.d)(this, pQ, ee, "f")
        }
        constructor(ae, ge) {
          super(ae, ge, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Qe.set(this, ((0, Fe.k)(this, Hj), (0, Fe.k)(this, sj, 1))), je.set(this, ((0, Fe.k)(this, bj), (0, Fe.k)(this, dj, 1))), le.set(this, ((0, Fe.k)(this, kj), (0, Fe.k)(this, Oj, 1))), Me.set(this, ((0, Fe.k)(this, Xj), (0, Fe.k)(this, xj, 1))), Re.set(this, ((0, Fe.k)(this, Ej), (0, Fe.k)(this, Vj, !1))), ne.set(this, ((0, Fe.k)(this, uj), (0, Fe.k)(this, Zj, void 0))), Ye.set(this, ((0, Fe.k)(this, Dj), (0, Fe.k)(this, el, void 0))), re.set(this, ((0, Fe.k)(this, Ql), (0, Fe.k)(this, jl, void 0))), oe.set(this, ((0, Fe.k)(this, ll), (0, Fe.k)(this, Ml, void 0))), Ke.set(this, ((0, Fe.k)(this, al), (0, Fe.k)(this, Rl, 1))), ie.set(this, ((0, Fe.k)(this, nl), (0, Fe.k)(this, Yl, ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), Ae.set(this, ((0, Fe.k)(this, rl), (0, Fe.k)(this, ol, void 0))), we.set(this, ((0, Fe.k)(this, Kl), (0, Fe.k)(this, il, void 0))), fe.set(this, ((0, Fe.k)(this, Al), (0, Fe.k)(this, wl, void 0))), Ne.set(this, ((0, Fe.k)(this, fl), (0, Fe.k)(this, Nl, void 0))), Pe.set(this, ((0, Fe.k)(this, Pl), (0, Fe.k)(this, ml, void 0))), me.set(this, ((0, Fe.k)(this, pl), (0, Fe.k)(this, cl, void 0))), pe.set(this, ((0, Fe.k)(this, vl), (0, Fe.k)(this, Sl, void 0))), ce.set(this, ((0, Fe.k)(this, hl), (0, Fe.k)(this, Gl, 1))), ve.set(this, ((0, Fe.k)(this, Fl), (0, Fe.k)(this, gl, Oe.d.White()))), Se.set(this, ((0, Fe.k)(this, tl), (0, Fe.k)(this, Bl, !1))), he.set(this, ((0, Fe.k)(this, zl), (0, Fe.k)(this, Ll, void 0))), Ge.set(this, ((0, Fe.k)(this, Tl), (0, Fe.k)(this, Ul, void 0))), te.set(this, ((0, Fe.k)(this, ql), (0, Fe.k)(this, Jl, void 0))), Be.set(this, ((0, Fe.k)(this, Wl), (0, Fe.k)(this, Cl, void 0))), ze.set(this, ((0, Fe.k)(this, yl), (0, Fe.k)(this, Il, void 0))), Le.set(this, ((0, Fe.k)(this, Hl), (0, Fe.k)(this, sl, new Oe.d(0, 0, 0)))), Te.set(this, ((0, Fe.k)(this, bl), (0, Fe.k)(this, dl, new Oe.d(1, 1, 1)))), Ue.set(this, ((0, Fe.k)(this, kl), (0, Fe.k)(this, Ol, 1))), Je.set(this, ((0, Fe.k)(this, Xl), (0, Fe.k)(this, xl, void 0))), We.set(this, ((0, Fe.k)(this, El), (0, Fe.k)(this, Vl, new Oe.d(1, 1, 1)))), Ce.set(this, ((0, Fe.k)(this, ul), (0, Fe.k)(this, Zl, new Oe.d(1, 1, 1)))), ye.set(this, ((0, Fe.k)(this, Dl), (0, Fe.k)(this, eM, new Oe.d(0, 0, 0)))), Ie.set(this, ((0, Fe.k)(this, QM), (0, Fe.k)(this, jM, 1))), He.set(this, ((0, Fe.k)(this, lM), (0, Fe.k)(this, MM, !1))), se.set(this, ((0, Fe.k)(this, aM), (0, Fe.k)(this, RM, !1))), be.set(this, ((0, Fe.k)(this, nM), (0, Fe.k)(this, YM, !1))), de.set(this, ((0, Fe.k)(this, rM), (0, Fe.k)(this, oM, .4))), ke.set(this, ((0, Fe.k)(this, KM), (0, Fe.k)(this, iM, !0))), Xe.set(this, ((0, Fe.k)(this, AM), (0, Fe.k)(this, wM, !1))), xe.set(this, ((0, Fe.k)(this, fM), (0, Fe.k)(this, NM, !0))), Ee.set(this, ((0, Fe.k)(this, PM), (0, Fe.k)(this, mM, !1))), Ve.set(this, ((0, Fe.k)(this, pM), (0, Fe.k)(this, cM, !1))), ue.set(this, ((0, Fe.k)(this, vM), (0, Fe.k)(this, SM, !1))), Ze.set(this, ((0, Fe.k)(this, hM), (0, Fe.k)(this, GM, !1))), De.set(this, ((0, Fe.k)(this, FM), (0, Fe.k)(this, gM, !1))), eQ.set(this, ((0, Fe.k)(this, tM), (0, Fe.k)(this, BM, !0))), QQ.set(this, ((0, Fe.k)(this, zM), (0, Fe.k)(this, LM, !1))), jQ.set(this, ((0, Fe.k)(this, TM), (0, Fe.k)(this, UM, !1))), lQ.set(this, ((0, Fe.k)(this, qM), (0, Fe.k)(this, JM, !1))), MQ.set(this, ((0, Fe.k)(this, WM), (0, Fe.k)(this, CM, .05))), aQ.set(this, ((0, Fe.k)(this, yM), (0, Fe.k)(this, IM, !1))), RQ.set(this, ((0, Fe.k)(this, HM), (0, Fe.k)(this, sM, !1))), nQ.set(this, ((0, Fe.k)(this, bM), (0, Fe.k)(this, dM, 4))), YQ.set(this, ((0, Fe.k)(this, kM), (0, Fe.k)(this, OM, !1))), rQ.set(this, ((0, Fe.k)(this, XM), (0, Fe.k)(this, xM, !1))), oQ.set(this, ((0, Fe.k)(this, EM), (0, Fe.k)(this, VM, !1))), KQ.set(this, ((0, Fe.k)(this, uM), (0, Fe.k)(this, ZM, !1))), iQ.set(this, ((0, Fe.k)(this, DM), (0, Fe.k)(this, ea, !1))), AQ.set(this, ((0, Fe.k)(this, Qa), (0, Fe.k)(this, ja, null))), wQ.set(this, ((0, Fe.k)(this, la), (0, Fe.k)(this, Ma, !1))), fQ.set(this, ((0, Fe.k)(this, aa), (0, Fe.k)(this, Ra, !1))), NQ.set(this, ((0, Fe.k)(this, na), (0, Fe.k)(this, Ya, !0))), PQ.set(this, ((0, Fe.k)(this, ra), (0, Fe.k)(this, oa, !0))), mQ.set(this, ((0, Fe.k)(this, Ka), (0, Fe.k)(this, ia, !1))), pQ.set(this, ((0, Fe.k)(this, Aa), (0, Fe.k)(this, wa, !1))), (0, Fe.k)(this, fa), this._environmentBRDFTexture = qe(this.yE())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Qe) {
          let je = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Me = hQ.c.Clone((() => new ee(Qe, this.yE())), this, {
            cloneTexturesOnlyOnce: je
          });
          return Me.id = Qe, Me.name = Qe, this.stencil.copyTo(Me.stencil), this._clonePlugins(Me, le), Me
        }
        serialize() {
          const ee = super.serialize();
          return ee.customType = "BABYLON.PBRMaterial", ee
        }
        static Parse(Qe, je, le) {
          const Me = hQ.c.Parse((() => new ee(Qe.name, je)), Qe, je, le);
          return Qe.stencil && Me.stencil.parse(Qe.stencil, je, le), ae.b._ParsePlugins(Qe, Me, je, le), Qe.clearCoat && Me.clearCoat.parse(Qe.clearCoat, je, le), Qe.anisotropy && Me.anisotropy.parse(Qe.anisotropy, je, le), Qe.brdf && Me.brdf.parse(Qe.brdf, je, le), Qe.sheen && Me.sheen.parse(Qe.sheen, je, le), Qe.subSurface && Me.subSurface.parse(Qe.subSurface, je, le), Qe.iridescence && Me.iridescence.parse(Qe.iridescence, je, le), Me
        }
      }, Qe = new WeakMap, je = new WeakMap, le = new WeakMap, Me = new WeakMap, Re = new WeakMap, ne = new WeakMap, Ye = new WeakMap, re = new WeakMap, oe = new WeakMap, Ke = new WeakMap, ie = new WeakMap, Ae = new WeakMap, we = new WeakMap, fe = new WeakMap, Ne = new WeakMap, Pe = new WeakMap, me = new WeakMap, pe = new WeakMap, ce = new WeakMap, ve = new WeakMap, Se = new WeakMap, he = new WeakMap, Ge = new WeakMap, te = new WeakMap, Be = new WeakMap, ze = new WeakMap, Le = new WeakMap, Te = new WeakMap, Ue = new WeakMap, Je = new WeakMap, We = new WeakMap, Ce = new WeakMap, ye = new WeakMap, Ie = new WeakMap, He = new WeakMap, se = new WeakMap, be = new WeakMap, de = new WeakMap, ke = new WeakMap, Xe = new WeakMap, xe = new WeakMap, Ee = new WeakMap, Ve = new WeakMap, ue = new WeakMap, Ze = new WeakMap, De = new WeakMap, eQ = new WeakMap, QQ = new WeakMap, jQ = new WeakMap, lQ = new WeakMap, MQ = new WeakMap, aQ = new WeakMap, RQ = new WeakMap, nQ = new WeakMap, YQ = new WeakMap, rQ = new WeakMap, oQ = new WeakMap, KQ = new WeakMap, iQ = new WeakMap, AQ = new WeakMap, wQ = new WeakMap, fQ = new WeakMap, NQ = new WeakMap, PQ = new WeakMap, mQ = new WeakMap, pQ = new WeakMap, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ij[Symbol.metadata] ?? null) : void 0;
        cQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], vQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], GQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], FQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], gQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], tQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], BQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], zQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], LQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], TQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], UQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], qQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], JQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], WQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], CQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], yQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], IQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], HQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], sQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], bQ = [(0, ge.l)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], dQ = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], kQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], OQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], XQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], xQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], EQ = [(0, ge.B)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty", null)], VQ = [(0, ge.l)("ambient"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], uQ = [(0, ge.l)("albedo"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ZQ = [(0, ge.J)("baseWeight"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], DQ = [(0, ge.J)("baseDiffuseRoughness"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ej = [(0, ge.l)("reflectivity"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Qj = [(0, ge.l)("reflection"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], jj = [(0, ge.l)("emissive"), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], lj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Mj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], aj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Rj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], nj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], Yj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], rj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], oj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Kj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], ij = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Aj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], wj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], fj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Nj = [(0, ge.J)()], Pj = [(0, ge.J)()], mj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], pj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], cj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], vj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Sj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], hj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsLightsDirty")], Gj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Fj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsLightsDirty")], gj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], tj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Bj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], zj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Lj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Uj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], qj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Jj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Wj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsTexturesDirty")], Cj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], yj = [(0, ge.J)(), (0, ge.d)("_markAllSubMeshesAsMiscDirty")], (0, Fe.h)(ee, null, cQ, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "directIntensity" in ee,
            get: ee => ee.directIntensity,
            set: (ee, Qe) => {
              ee.directIntensity = Qe
            }
          },
          metadata: Qe
        }, sj, bj), (0, Fe.h)(ee, null, vQ, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "emissiveIntensity" in ee,
            get: ee => ee.emissiveIntensity,
            set: (ee, Qe) => {
              ee.emissiveIntensity = Qe
            }
          },
          metadata: Qe
        }, dj, kj), (0, Fe.h)(ee, null, GQ, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "environmentIntensity" in ee,
            get: ee => ee.environmentIntensity,
            set: (ee, Qe) => {
              ee.environmentIntensity = Qe
            }
          },
          metadata: Qe
        }, Oj, Xj), (0, Fe.h)(ee, null, FQ, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "specularIntensity" in ee,
            get: ee => ee.specularIntensity,
            set: (ee, Qe) => {
              ee.specularIntensity = Qe
            }
          },
          metadata: Qe
        }, xj, Ej), (0, Fe.h)(ee, null, gQ, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableBumpMap" in ee,
            get: ee => ee.disableBumpMap,
            set: (ee, Qe) => {
              ee.disableBumpMap = Qe
            }
          },
          metadata: Qe
        }, Vj, uj), (0, Fe.h)(ee, null, tQ, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "albedoTexture" in ee,
            get: ee => ee.albedoTexture,
            set: (ee, Qe) => {
              ee.albedoTexture = Qe
            }
          },
          metadata: Qe
        }, Zj, Dj), (0, Fe.h)(ee, null, BQ, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseWeightTexture" in ee,
            get: ee => ee.baseWeightTexture,
            set: (ee, Qe) => {
              ee.baseWeightTexture = Qe
            }
          },
          metadata: Qe
        }, el, Ql), (0, Fe.h)(ee, null, zQ, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseDiffuseRoughnessTexture" in ee,
            get: ee => ee.baseDiffuseRoughnessTexture,
            set: (ee, Qe) => {
              ee.baseDiffuseRoughnessTexture = Qe
            }
          },
          metadata: Qe
        }, jl, ll), (0, Fe.h)(ee, null, LQ, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientTexture" in ee,
            get: ee => ee.ambientTexture,
            set: (ee, Qe) => {
              ee.ambientTexture = Qe
            }
          },
          metadata: Qe
        }, Ml, al), (0, Fe.h)(ee, null, TQ, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientTextureStrength" in ee,
            get: ee => ee.ambientTextureStrength,
            set: (ee, Qe) => {
              ee.ambientTextureStrength = Qe
            }
          },
          metadata: Qe
        }, Rl, nl), (0, Fe.h)(ee, null, UQ, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientTextureImpactOnAnalyticalLights" in ee,
            get: ee => ee.ambientTextureImpactOnAnalyticalLights,
            set: (ee, Qe) => {
              ee.ambientTextureImpactOnAnalyticalLights = Qe
            }
          },
          metadata: Qe
        }, Yl, rl), (0, Fe.h)(ee, null, qQ, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "opacityTexture" in ee,
            get: ee => ee.opacityTexture,
            set: (ee, Qe) => {
              ee.opacityTexture = Qe
            }
          },
          metadata: Qe
        }, ol, Kl), (0, Fe.h)(ee, null, JQ, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectionTexture" in ee,
            get: ee => ee.reflectionTexture,
            set: (ee, Qe) => {
              ee.reflectionTexture = Qe
            }
          },
          metadata: Qe
        }, il, Al), (0, Fe.h)(ee, null, WQ, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "emissiveTexture" in ee,
            get: ee => ee.emissiveTexture,
            set: (ee, Qe) => {
              ee.emissiveTexture = Qe
            }
          },
          metadata: Qe
        }, wl, fl), (0, Fe.h)(ee, null, CQ, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectivityTexture" in ee,
            get: ee => ee.reflectivityTexture,
            set: (ee, Qe) => {
              ee.reflectivityTexture = Qe
            }
          },
          metadata: Qe
        }, Nl, Pl), (0, Fe.h)(ee, null, yQ, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicTexture" in ee,
            get: ee => ee.metallicTexture,
            set: (ee, Qe) => {
              ee.metallicTexture = Qe
            }
          },
          metadata: Qe
        }, ml, pl), (0, Fe.h)(ee, null, IQ, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallic" in ee,
            get: ee => ee.metallic,
            set: (ee, Qe) => {
              ee.metallic = Qe
            }
          },
          metadata: Qe
        }, cl, vl), (0, Fe.h)(ee, null, HQ, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughness" in ee,
            get: ee => ee.roughness,
            set: (ee, Qe) => {
              ee.roughness = Qe
            }
          },
          metadata: Qe
        }, Sl, hl), (0, Fe.h)(ee, null, sQ, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicF0Factor" in ee,
            get: ee => ee.metallicF0Factor,
            set: (ee, Qe) => {
              ee.metallicF0Factor = Qe
            }
          },
          metadata: Qe
        }, Gl, Fl), (0, Fe.h)(ee, null, bQ, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicReflectanceColor" in ee,
            get: ee => ee.metallicReflectanceColor,
            set: (ee, Qe) => {
              ee.metallicReflectanceColor = Qe
            }
          },
          metadata: Qe
        }, gl, tl), (0, Fe.h)(ee, null, dQ, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useOnlyMetallicFromMetallicReflectanceTexture" in ee,
            get: ee => ee.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ee, Qe) => {
              ee.useOnlyMetallicFromMetallicReflectanceTexture = Qe
            }
          },
          metadata: Qe
        }, Bl, zl), (0, Fe.h)(ee, null, kQ, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicReflectanceTexture" in ee,
            get: ee => ee.metallicReflectanceTexture,
            set: (ee, Qe) => {
              ee.metallicReflectanceTexture = Qe
            }
          },
          metadata: Qe
        }, Ll, Tl), (0, Fe.h)(ee, null, OQ, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectanceTexture" in ee,
            get: ee => ee.reflectanceTexture,
            set: (ee, Qe) => {
              ee.reflectanceTexture = Qe
            }
          },
          metadata: Qe
        }, Ul, ql), (0, Fe.h)(ee, null, XQ, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "microSurfaceTexture" in ee,
            get: ee => ee.microSurfaceTexture,
            set: (ee, Qe) => {
              ee.microSurfaceTexture = Qe
            }
          },
          metadata: Qe
        }, Jl, Wl), (0, Fe.h)(ee, null, xQ, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "bumpTexture" in ee,
            get: ee => ee.bumpTexture,
            set: (ee, Qe) => {
              ee.bumpTexture = Qe
            }
          },
          metadata: Qe
        }, Cl, yl), (0, Fe.h)(ee, null, EQ, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "lightmapTexture" in ee,
            get: ee => ee.lightmapTexture,
            set: (ee, Qe) => {
              ee.lightmapTexture = Qe
            }
          },
          metadata: Qe
        }, Il, Hl), (0, Fe.h)(ee, null, VQ, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientColor" in ee,
            get: ee => ee.ambientColor,
            set: (ee, Qe) => {
              ee.ambientColor = Qe
            }
          },
          metadata: Qe
        }, sl, bl), (0, Fe.h)(ee, null, uQ, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "albedoColor" in ee,
            get: ee => ee.albedoColor,
            set: (ee, Qe) => {
              ee.albedoColor = Qe
            }
          },
          metadata: Qe
        }, dl, kl), (0, Fe.h)(ee, null, ZQ, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseWeight" in ee,
            get: ee => ee.baseWeight,
            set: (ee, Qe) => {
              ee.baseWeight = Qe
            }
          },
          metadata: Qe
        }, Ol, Xl), (0, Fe.h)(ee, null, DQ, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseDiffuseRoughness" in ee,
            get: ee => ee.baseDiffuseRoughness,
            set: (ee, Qe) => {
              ee.baseDiffuseRoughness = Qe
            }
          },
          metadata: Qe
        }, xl, El), (0, Fe.h)(ee, null, ej, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectivityColor" in ee,
            get: ee => ee.reflectivityColor,
            set: (ee, Qe) => {
              ee.reflectivityColor = Qe
            }
          },
          metadata: Qe
        }, Vl, ul), (0, Fe.h)(ee, null, Qj, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectionColor" in ee,
            get: ee => ee.reflectionColor,
            set: (ee, Qe) => {
              ee.reflectionColor = Qe
            }
          },
          metadata: Qe
        }, Zl, Dl), (0, Fe.h)(ee, null, jj, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "emissiveColor" in ee,
            get: ee => ee.emissiveColor,
            set: (ee, Qe) => {
              ee.emissiveColor = Qe
            }
          },
          metadata: Qe
        }, eM, QM), (0, Fe.h)(ee, null, lj, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ee => "microSurface" in ee,
            get: ee => ee.microSurface,
            set: (ee, Qe) => {
              ee.microSurface = Qe
            }
          },
          metadata: Qe
        }, jM, lM), (0, Fe.h)(ee, null, Mj, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLightmapAsShadowmap" in ee,
            get: ee => ee.useLightmapAsShadowmap,
            set: (ee, Qe) => {
              ee.useLightmapAsShadowmap = Qe
            }
          },
          metadata: Qe
        }, MM, aM), (0, Fe.h)(ee, null, aj, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlphaFromAlbedoTexture" in ee,
            get: ee => ee.useAlphaFromAlbedoTexture,
            set: (ee, Qe) => {
              ee.useAlphaFromAlbedoTexture = Qe
            }
          },
          metadata: Qe
        }, RM, nM), (0, Fe.h)(ee, null, Rj, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceAlphaTest" in ee,
            get: ee => ee.forceAlphaTest,
            set: (ee, Qe) => {
              ee.forceAlphaTest = Qe
            }
          },
          metadata: Qe
        }, YM, rM), (0, Fe.h)(ee, null, nj, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ee => "alphaCutOff" in ee,
            get: ee => ee.alphaCutOff,
            set: (ee, Qe) => {
              ee.alphaCutOff = Qe
            }
          },
          metadata: Qe
        }, oM, KM), (0, Fe.h)(ee, null, Yj, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSpecularOverAlpha" in ee,
            get: ee => ee.useSpecularOverAlpha,
            set: (ee, Qe) => {
              ee.useSpecularOverAlpha = Qe
            }
          },
          metadata: Qe
        }, iM, AM), (0, Fe.h)(ee, null, rj, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useMicroSurfaceFromReflectivityMapAlpha" in ee,
            get: ee => ee.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ee, Qe) => {
              ee.useMicroSurfaceFromReflectivityMapAlpha = Qe
            }
          },
          metadata: Qe
        }, wM, fM), (0, Fe.h)(ee, null, oj, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMetallicTextureAlpha" in ee,
            get: ee => ee.useRoughnessFromMetallicTextureAlpha,
            set: (ee, Qe) => {
              ee.useRoughnessFromMetallicTextureAlpha = Qe
            }
          },
          metadata: Qe
        }, NM, PM), (0, Fe.h)(ee, null, Kj, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMetallicTextureGreen" in ee,
            get: ee => ee.useRoughnessFromMetallicTextureGreen,
            set: (ee, Qe) => {
              ee.useRoughnessFromMetallicTextureGreen = Qe
            }
          },
          metadata: Qe
        }, mM, pM), (0, Fe.h)(ee, null, ij, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ee => "useMetallnessFromMetallicTextureBlue" in ee,
            get: ee => ee.useMetallnessFromMetallicTextureBlue,
            set: (ee, Qe) => {
              ee.useMetallnessFromMetallicTextureBlue = Qe
            }
          },
          metadata: Qe
        }, cM, vM), (0, Fe.h)(ee, null, Aj, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAmbientOcclusionFromMetallicTextureRed" in ee,
            get: ee => ee.useAmbientOcclusionFromMetallicTextureRed,
            set: (ee, Qe) => {
              ee.useAmbientOcclusionFromMetallicTextureRed = Qe
            }
          },
          metadata: Qe
        }, SM, hM), (0, Fe.h)(ee, null, wj, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAmbientInGrayScale" in ee,
            get: ee => ee.useAmbientInGrayScale,
            set: (ee, Qe) => {
              ee.useAmbientInGrayScale = Qe
            }
          },
          metadata: Qe
        }, GM, FM), (0, Fe.h)(ee, null, fj, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAutoMicroSurfaceFromReflectivityMap" in ee,
            get: ee => ee.useAutoMicroSurfaceFromReflectivityMap,
            set: (ee, Qe) => {
              ee.useAutoMicroSurfaceFromReflectivityMap = Qe
            }
          },
          metadata: Qe
        }, gM, tM), (0, Fe.h)(ee, null, Nj, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ee => "usePhysicalLightFalloff" in ee,
            get: ee => ee.usePhysicalLightFalloff
          },
          metadata: Qe
        }, null, Hj), (0, Fe.h)(ee, null, Pj, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ee => "useGLTFLightFalloff" in ee,
            get: ee => ee.useGLTFLightFalloff
          },
          metadata: Qe
        }, null, Hj), (0, Fe.h)(ee, null, mj, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRadianceOverAlpha" in ee,
            get: ee => ee.useRadianceOverAlpha,
            set: (ee, Qe) => {
              ee.useRadianceOverAlpha = Qe
            }
          },
          metadata: Qe
        }, BM, zM), (0, Fe.h)(ee, null, pj, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "useObjectSpaceNormalMap" in ee,
            get: ee => ee.useObjectSpaceNormalMap,
            set: (ee, Qe) => {
              ee.useObjectSpaceNormalMap = Qe
            }
          },
          metadata: Qe
        }, LM, TM), (0, Fe.h)(ee, null, cj, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ee => "useParallax" in ee,
            get: ee => ee.useParallax,
            set: (ee, Qe) => {
              ee.useParallax = Qe
            }
          },
          metadata: Qe
        }, UM, qM), (0, Fe.h)(ee, null, vj, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ee => "useParallaxOcclusion" in ee,
            get: ee => ee.useParallaxOcclusion,
            set: (ee, Qe) => {
              ee.useParallaxOcclusion = Qe
            }
          },
          metadata: Qe
        }, JM, WM), (0, Fe.h)(ee, null, Sj, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ee => "parallaxScaleBias" in ee,
            get: ee => ee.parallaxScaleBias,
            set: (ee, Qe) => {
              ee.parallaxScaleBias = Qe
            }
          },
          metadata: Qe
        }, CM, yM), (0, Fe.h)(ee, null, hj, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableLighting" in ee,
            get: ee => ee.disableLighting,
            set: (ee, Qe) => {
              ee.disableLighting = Qe
            }
          },
          metadata: Qe
        }, IM, HM), (0, Fe.h)(ee, null, Gj, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceIrradianceInFragment" in ee,
            get: ee => ee.forceIrradianceInFragment,
            set: (ee, Qe) => {
              ee.forceIrradianceInFragment = Qe
            }
          },
          metadata: Qe
        }, sM, bM), (0, Fe.h)(ee, null, Fj, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ee => "maxSimultaneousLights" in ee,
            get: ee => ee.maxSimultaneousLights,
            set: (ee, Qe) => {
              ee.maxSimultaneousLights = Qe
            }
          },
          metadata: Qe
        }, dM, kM), (0, Fe.h)(ee, null, gj, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertNormalMapX" in ee,
            get: ee => ee.invertNormalMapX,
            set: (ee, Qe) => {
              ee.invertNormalMapX = Qe
            }
          },
          metadata: Qe
        }, OM, XM), (0, Fe.h)(ee, null, tj, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertNormalMapY" in ee,
            get: ee => ee.invertNormalMapY,
            set: (ee, Qe) => {
              ee.invertNormalMapY = Qe
            }
          },
          metadata: Qe
        }, xM, EM), (0, Fe.h)(ee, null, Bj, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ee => "twoSidedLighting" in ee,
            get: ee => ee.twoSidedLighting,
            set: (ee, Qe) => {
              ee.twoSidedLighting = Qe
            }
          },
          metadata: Qe
        }, VM, uM), (0, Fe.h)(ee, null, zj, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlphaFresnel" in ee,
            get: ee => ee.useAlphaFresnel,
            set: (ee, Qe) => {
              ee.useAlphaFresnel = Qe
            }
          },
          metadata: Qe
        }, ZM, DM), (0, Fe.h)(ee, null, Lj, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLinearAlphaFresnel" in ee,
            get: ee => ee.useLinearAlphaFresnel,
            set: (ee, Qe) => {
              ee.useLinearAlphaFresnel = Qe
            }
          },
          metadata: Qe
        }, ea, Qa), (0, Fe.h)(ee, null, Tj, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "environmentBRDFTexture" in ee,
            get: ee => ee.environmentBRDFTexture,
            set: (ee, Qe) => {
              ee.environmentBRDFTexture = Qe
            }
          },
          metadata: Qe
        }, ja, la), (0, Fe.h)(ee, null, Uj, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceNormalForward" in ee,
            get: ee => ee.forceNormalForward,
            set: (ee, Qe) => {
              ee.forceNormalForward = Qe
            }
          },
          metadata: Qe
        }, Ma, aa), (0, Fe.h)(ee, null, qj, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ee => "enableSpecularAntiAliasing" in ee,
            get: ee => ee.enableSpecularAntiAliasing,
            set: (ee, Qe) => {
              ee.enableSpecularAntiAliasing = Qe
            }
          },
          metadata: Qe
        }, Ra, na), (0, Fe.h)(ee, null, Jj, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ee => "useHorizonOcclusion" in ee,
            get: ee => ee.useHorizonOcclusion,
            set: (ee, Qe) => {
              ee.useHorizonOcclusion = Qe
            }
          },
          metadata: Qe
        }, Ya, ra), (0, Fe.h)(ee, null, Wj, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRadianceOcclusion" in ee,
            get: ee => ee.useRadianceOcclusion,
            set: (ee, Qe) => {
              ee.useRadianceOcclusion = Qe
            }
          },
          metadata: Qe
        }, oa, Ka), (0, Fe.h)(ee, null, Cj, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ee => "unlit" in ee,
            get: ee => ee.unlit,
            set: (ee, Qe) => {
              ee.unlit = Qe
            }
          },
          metadata: Qe
        }, ia, Aa), (0, Fe.h)(ee, null, yj, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "applyDecalMapAfterDetailMap" in ee,
            get: ee => ee.applyDecalMapAfterDetailMap,
            set: (ee, Qe) => {
              ee.applyDecalMapAfterDetailMap = Qe
            }
          },
          metadata: Qe
        }, wa, fa), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee.PBRMATERIAL_OPAQUE = SQ.PBRMATERIAL_OPAQUE, ee.PBRMATERIAL_ALPHATEST = SQ.PBRMATERIAL_ALPHATEST, ee.PBRMATERIAL_ALPHABLEND = SQ.PBRMATERIAL_ALPHABLEND, ee.PBRMATERIAL_ALPHATESTANDBLEND = SQ.PBRMATERIAL_ALPHATESTANDBLEND, ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = SQ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ee
    })();
    const WM = "KHR_materials_diffuse_transmission";

    function CM(ee, Qe) {
      const je = Qe.subSurface;
      let le = null;
      return je.translucencyIntensityTexture ? le = je.translucencyIntensityTexture : je.thicknessTexture && je.useMaskFromThicknessTexture && (le = je.thicknessTexture), le && !je.useGltfStyleTextures ? (te.d.Warn(`${ee}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Qe.name}`, 1), null) : le
    }
    class yM {
      constructor(ee) {
        this.name = WM, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof JM && this._isExtensionEnabled(je)) {
          const Qe = CM(ee, je);
          return Qe && le.push(Qe), je.subSurface.translucencyColorTexture && le.push(je.subSurface.translucencyColorTexture), le
        }
        return le
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Qe = ee.subSurface;
        return !!Qe.isTranslucencyEnabled && (!ee.unlit && !Qe.useAlbedoToTintTranslucency && Qe.useGltfStyleTextures && 1 === Qe.volumeIndexOfRefraction && 0 === Qe.minimumThickness && 0 === Qe.maximumThickness)
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((le => {
          if (je instanceof JM && this._isExtensionEnabled(je)) {
            this._wasUsed = !0;
            const le = je.subSurface,
              Me = CM(ee, je),
              ae = 0 == le.translucencyIntensity ? void 0 : le.translucencyIntensity,
              Re = this._exporter._materialExporter.getTextureInfo(Me) ?? void 0,
              ne = !le.translucencyColor || le.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : le.translucencyColor.XRe(),
              Ye = this._exporter._materialExporter.getTextureInfo(le.translucencyColorTexture) ?? void 0,
              re = {
                diffuseTransmissionFactor: ae,
                diffuseTransmissionTexture: Re,
                diffuseTransmissionColorFactor: ne,
                diffuseTransmissionColorTexture: Ye
              };
            (Re || Ye) && this._exporter._materialNeedsUVsSet.add(je), Qe.extensions = Qe.extensions || {}, Qe.extensions[WM] = re
          }
          le(Qe)
        }))
      }
    }
    let IM = !1;

    function HM() {
      IM || (IM = !0, ql.RegisterExtension(WM, (ee => new yM(ee))))
    }
    HM();
    const sM = "KHR_materials_dispersion";
    class bM {
      constructor() {
        this.name = sM, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Qe = ee.subSurface;
        return !(!Qe.isRefractionEnabled && !Qe.isDispersionEnabled)
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          if (je instanceof JM && this._isExtensionEnabled(je)) {
            this._wasUsed = !0;
            const ee = {
              dispersion: je.subSurface.dispersion
            };
            Qe.extensions = Qe.extensions || {}, Qe.extensions[sM] = ee
          }
          ee(Qe)
        }))
      }
    }
    let dM = !1;

    function kM() {
      dM || (dM = !0, ql.RegisterExtension(sM, (() => new bM)))
    }
    kM();
    const OM = "KHR_materials_emissive_strength";
    class XM {
      constructor() {
        this.name = OM, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ee, Qe, je) {
        return await new Promise((ee => {
          if (!(je instanceof JM)) return ee(Qe);
          const le = je.emissiveColor.scale(je.emissiveIntensity),
            Me = Math.max(...le.XRe());
          if (Me > 1) {
            Qe.emissiveFactor = le.scale(1 / Me).XRe(), this._wasUsed = !0;
            const ee = {
              emissiveStrength: Me
            };
            Qe.extensions || (Qe.extensions = {}), Qe.extensions[OM] = ee
          } else Qe.emissiveFactor = le.XRe();
          return ee(Qe)
        }))
      }
    }
    let xM = !1;

    function EM() {
      xM || (xM = !0, ql.RegisterExtension(OM, (() => new XM)))
    }
    EM();
    const VM = "KHR_materials_ior";
    class uM {
      constructor() {
        this.name = VM, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ee) {
        return !ee.unlit && (ee instanceof ZQ ? 1.5 != ee.specularIor : ee instanceof JM && (void 0 != ee.indexOfRefraction && 1.5 != ee.indexOfRefraction))
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          if (je instanceof JM && this._isExtensionEnabled(je)) {
            this._wasUsed = !0;
            const ee = {
              ior: je.indexOfRefraction
            };
            Qe.extensions = Qe.extensions || {}, Qe.extensions[VM] = ee
          } else if (je instanceof ZQ && this._isExtensionEnabled(je)) {
            this._wasUsed = !0;
            const ee = {
              ior: je.specularIor
            };
            Qe.extensions = Qe.extensions || {}, Qe.extensions[VM] = ee
          }
          ee(Qe)
        }))
      }
    }
    let ZM = !1;

    function DM() {
      ZM || (ZM = !0, ql.RegisterExtension(VM, (() => new uM)))
    }
    DM();
    const ea = "KHR_materials_iridescence";
    class Qa {
      constructor(ee) {
        this.name = ea, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof SQ) {
          if (je.iridescence.isEnabled) return je.iridescence.texture && le.push(je.iridescence.texture), je.iridescence.thicknessTexture && je.iridescence.thicknessTexture !== je.iridescence.texture && le.push(je.iridescence.thicknessTexture), le
        } else if (je instanceof ZQ && je.thinFilmWeight > 0) return je.thinFilmWeightTexture && le.push(je.thinFilmWeightTexture), je.thinFilmThicknessTexture && je.thinFilmThicknessTexture !== je.thinFilmWeightTexture && le.push(je.thinFilmThicknessTexture), le;
        return []
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          if (je instanceof SQ) {
            if (!je.iridescence.isEnabled) return void ee(Qe);
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            const le = this._exporter._materialExporter.getTextureInfo(je.iridescence.texture),
              Me = this._exporter._materialExporter.getTextureInfo(je.iridescence.thicknessTexture),
              ae = {
                iridescenceFactor: je.iridescence.intensity,
                iridescenceIor: je.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: je.iridescence.minimumThickness,
                iridescenceThicknessMaximum: je.iridescence.maximumThickness,
                iridescenceTexture: le ?? void 0,
                iridescenceThicknessTexture: Me ?? void 0
              };
            null === ae.iridescenceTexture && null === ae.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[ea] = ae
          } else if (je instanceof ZQ) {
            if (je.thinFilmWeight <= 0) return void ee(Qe);
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            const le = this._exporter._materialExporter.getTextureInfo(je.thinFilmWeightTexture),
              Me = this._exporter._materialExporter.getTextureInfo(je.thinFilmThicknessTexture),
              ae = {
                iridescenceFactor: je.thinFilmWeight,
                iridescenceIor: je.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * je.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * je.thinFilmThickness,
                iridescenceTexture: le ?? void 0,
                iridescenceThicknessTexture: Me ?? void 0
              };
            null === ae.iridescenceTexture && null === ae.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[ea] = ae
          }
          ee(Qe)
        }))
      }
    }
    let ja = !1;

    function la() {
      ja || (ja = !0, ql.RegisterExtension(ea, (ee => new Qa(ee))))
    }
    la();
    const Ma = "KHR_materials_sheen";
    class aa {
      constructor(ee) {
        this.name = Ma, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        return je instanceof JM && je.sheen.isEnabled && je.sheen.texture ? [je.sheen.texture] : []
      }
      async postExportMaterialAsync(ee, Qe, je) {
        return await new Promise((ee => {
          if (je instanceof JM) {
            if (!je.sheen.isEnabled) return void ee(Qe);
            this._wasUsed = !0, null == Qe.extensions && (Qe.extensions = {});
            const le = {
              sheenColorFactor: je.sheen.color.XRe(),
              sheenRoughnessFactor: je.sheen.roughness ?? 0
            };
            null === le.sheenColorTexture && null === le.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(je), je.sheen.texture && (le.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(je.sheen.texture) ?? void 0), je.sheen.textureRoughness && !je.sheen.useRoughnessFromMainTexture ? le.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(je.sheen.textureRoughness) ?? void 0 : je.sheen.texture && je.sheen.useRoughnessFromMainTexture && (le.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(je.sheen.texture) ?? void 0), Qe.extensions[Ma] = le
          }
          ee(Qe)
        }))
      }
    }
    let Ra = !1;

    function na() {
      Ra || (Ra = !0, ql.RegisterExtension(Ma, (ee => new aa(ee))))
    }
    na();
    const Ya = "KHR_materials_fuzz";

    function ra(ee, Qe) {
      const je = new ze.d(Qe.name, Qe.yE());
      return je._texture = ee, je.coordinatesIndex = Qe.coordinatesIndex, Qe instanceof ze.d && (je.uOffset = Qe.uOffset, je.vOffset = Qe.vOffset, je.uScale = Qe.uScale, je.vScale = Qe.vScale, je.wAng = Qe.wAng), je.wrapU = Qe.wrapU, je.wrapV = Qe.wrapV, je
    }
    class oa {
      constructor(ee) {
        this.name = Ya, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ee
      }
      dispose() {
        for (const ee of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[ee].dispose()
        }
        this._mergedTexturesMap = {};
        for (const ee of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[ee].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        if (je instanceof ZQ) {
          const ee = [];
          if (je.fuzzWeight > 0) {
            je.fuzzWeightTexture && ee.push(je.fuzzWeightTexture);
            let Qe = !1;
            if (je.fuzzRoughnessTexture && (je._useFuzzRoughnessFromTextureAlpha ? ee.push(je.fuzzRoughnessTexture) : Qe = !0), je.fuzzColorTexture && !Qe && ee.push(je.fuzzColorTexture), Qe) {
              const Qe = function(ee) {
                const Qe = ee.fuzzColorTexture,
                  je = Qe && Qe.getInternalTexture() ? Qe.getInternalTexture().uniqueId : "NoFuzzColor",
                  le = ee.fuzzRoughnessTexture;
                return `FuzzColor_${je}_FuzzRoughness_${le&&le.getInternalTexture()?le.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(je);
              if (!this._cachedInternalTexturesMap[Qe]) {
                const ee = await async function(ee) {
                  const Qe = ee.yE(),
                    je = ee.fuzzColorTexture,
                    le = ee.fuzzRoughnessTexture;
                  return je || le ? (await Rj("FuzzTexture", rj(je ? nj(je, 0) : Yj(1), je ? nj(je, 1) : Yj(1), je ? nj(je, 2) : Yj(1), le ? nj(le, ee._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : Yj(1)), Qe)).getInternalTexture() : null
                }(je);
                ee && (this._cachedInternalTexturesMap[Qe] = ee)
              }
              this._cachedInternalTexturesMap[Qe] && (je.fuzzColorTexture && (this._mergedTexturesMap[je.fuzzColorTexture.uniqueId] = ra(this._cachedInternalTexturesMap[Qe], je.fuzzColorTexture), ee.push(this._mergedTexturesMap[je.fuzzColorTexture.uniqueId])), je.fuzzRoughnessTexture && (this._mergedTexturesMap[je.fuzzRoughnessTexture.uniqueId] = ra(this._cachedInternalTexturesMap[Qe], je.fuzzRoughnessTexture), ee.push(this._mergedTexturesMap[je.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ee
        }
        return []
      }
      async postExportMaterialAsync(ee, Qe, je) {
        return await new Promise((ee => {
          if (je instanceof ZQ) {
            if (0 == je.fuzzWeight) return void ee(Qe);
            this._wasUsed = !0, null == Qe.extensions && (Qe.extensions = {});
            const le = {
              fuzzFactor: je.fuzzWeight,
              fuzzColorFactor: je.fuzzColor.XRe(),
              fuzzRoughnessFactor: je.fuzzRoughness
            };
            let Me, ae;
            je.fuzzWeightTexture && (le.fuzzTexture = this._exporter._materialExporter.getTextureInfo(je.fuzzWeightTexture) ?? void 0), je.fuzzColorTexture && (Me = this._mergedTexturesMap[je.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[je.fuzzColorTexture.uniqueId] : je.fuzzColorTexture, le.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(Me) ?? void 0), je.fuzzRoughnessTexture && (ae = this._mergedTexturesMap[je.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[je.fuzzRoughnessTexture.uniqueId] : je.fuzzRoughnessTexture, le.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(ae) ?? void 0), null === le.fuzzColorTexture && null === le.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[Ya] = le
          }
          ee(Qe)
        }))
      }
    }
    let Ka = !1;

    function ia() {
      Ka || (Ka = !0, ql.RegisterExtension(Ya, (ee => new oa(ee))))
    }
    ia();
    const Aa = "KHR_materials_specular";
    class wa {
      constructor(ee) {
        this.name = Aa, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        return je instanceof JM && this._isExtensionEnabled(je) ? (je.metallicReflectanceTexture && le.push(je.metallicReflectanceTexture), je.reflectanceTexture && le.push(je.reflectanceTexture), le) : le
      }
      _isExtensionEnabled(ee) {
        return !ee.unlit && (void 0 != ee.metallicF0Factor && 1 != ee.metallicF0Factor || void 0 != ee.metallicReflectanceColor && !ee.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ee))
      }
      _hasTexturesExtension(ee) {
        return null != ee.metallicReflectanceTexture || null != ee.reflectanceTexture
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          var le;
          if (je instanceof JM && this._isExtensionEnabled(je)) {
            this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
            const ee = this._exporter._materialExporter.getTextureInfo(je.metallicReflectanceTexture) ?? void 0,
              le = this._exporter._materialExporter.getTextureInfo(je.reflectanceTexture) ?? void 0,
              Me = {
                specularFactor: 1 == je.metallicF0Factor ? void 0 : je.metallicF0Factor,
                specularTexture: ee,
                specularColorFactor: je.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : je.metallicReflectanceColor.XRe(),
                specularColorTexture: le
              };
            this._hasTexturesExtension(je) && this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[Aa] = Me
          } else if (je instanceof ZQ) {
            Qe.extensions = Qe.extensions || {};
            const Me = this._exporter._materialExporter.getTextureInfo(je.specularWeightTexture) ?? void 0,
              ae = this._exporter._materialExporter.getTextureInfo(je.specularColorTexture) ?? void 0,
              Re = 1 == je.specularWeight ? void 0 : je.specularWeight,
              ne = je.specularColor.equalsFloats(1, 1, 1) ? void 0 : je.specularColor.XRe();
            if (!ae && !Me && void 0 === Re && void 0 === ne) return ee(Qe);
            this._wasUsed = !0;
            const Ye = {
                specularEdgeColorEnabled: !0
              },
              re = {
                specularFactor: Re,
                specularTexture: Me,
                specularColorFactor: ne,
                specularColorTexture: ae,
                extensions: {}
              };
            re.extensions.EXT_materials_specular_edge_color = Ye, (le = this._exporter._glTF).extensionsUsed || (le.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (Me || ae) && this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[Aa] = re
          }
          ee(Qe)
        }))
      }
    }
    let fa = !1;

    function Na() {
      fa || (fa = !0, ql.RegisterExtension(Aa, (ee => new wa(ee))))
    }
    Na();
    const Pa = "KHR_materials_transmission";
    class ma {
      constructor(ee) {
        this.name = Pa, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof JM) {
          if (this._isExtensionEnabled(je)) return je.subSurface.refractionIntensityTexture && je.subSurface.useGltfStyleTextures && le.push(je.subSurface.refractionIntensityTexture), le
        } else je instanceof ZQ && (je.transmissionWeight > 0 && je.transmissionWeightTexture && (le.push(je.transmissionWeightTexture), je.transmissionColorTexture && le.push(je.transmissionColorTexture)), je.subsurfaceWeight > 0 && je.subsurfaceWeightTexture && le.push(je.subsurfaceWeightTexture));
        return le
      }
      _isExtensionEnabled(ee) {
        if (ee instanceof ZQ && !ee.unlit) return ee.transmissionWeight > 0 || ee.subsurfaceWeight > 0;
        if (ee instanceof JM && !ee.unlit) {
          const Qe = ee.subSurface;
          return Qe.isRefractionEnabled && void 0 != Qe.refractionIntensity && 0 != Qe.refractionIntensity || null != Qe.refractionIntensityTexture && Qe.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ee, Qe, je) {
        if (!this._isExtensionEnabled(je)) return Qe;
        if (je instanceof JM) {
          this._wasUsed = !0;
          const le = je.subSurface,
            Me = {
              transmissionFactor: 0 === le.refractionIntensity ? void 0 : le.refractionIntensity
            };
          if (le.refractionIntensityTexture)
            if (le.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(je);
              const ee = this._exporter._materialExporter.getTextureInfo(le.refractionIntensityTexture);
              ee && (Me.transmissionTexture = ee)
            } else te.d.Warn(`${ee}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Qe.extensions || (Qe.extensions = {}), Qe.extensions[Pa] = Me
        } else if (je instanceof ZQ) {
          this._wasUsed = !0;
          const ee = {
            transmissionFactor: (1 - je.transmissionWeight) * je.subsurfaceWeight + je.transmissionWeight
          };
          if (je.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(je);
            const Qe = this._exporter._materialExporter.getTextureInfo(je.transmissionWeightTexture);
            Qe && (ee.transmissionTexture = Qe)
          } else if (je.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(je);
            const Qe = this._exporter._materialExporter.getTextureInfo(je.subsurfaceWeightTexture);
            Qe && (ee.transmissionTexture = Qe)
          }
          if (0 == je.transmissionDepth && (!je.transmissionColor.equals(Oe.d.White()) || je.transmissionColorTexture) && Qe.pbrMetallicRoughness && (Qe.pbrMetallicRoughness.baseColorFactor || (Qe.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Qe.pbrMetallicRoughness.baseColorFactor[0] *= je.transmissionColor.r, Qe.pbrMetallicRoughness.baseColorFactor[1] *= je.transmissionColor.g, Qe.pbrMetallicRoughness.baseColorFactor[2] *= je.transmissionColor.b, je.transmissionColorTexture && !Qe.pbrMetallicRoughness.baseColorTexture)) {
            const ee = this._exporter._materialExporter.getTextureInfo(je.transmissionColorTexture);
            ee && (Qe.pbrMetallicRoughness.baseColorTexture = ee, this._exporter._materialNeedsUVsSet.add(je))
          }
          Qe.extensions || (Qe.extensions = {}), Qe.extensions[Pa] = ee
        }
        return Qe
      }
    }
    let pa = !1;

    function ca() {
      pa || (pa = !0, ql.RegisterExtension(Pa, (ee => new ma(ee))))
    }
    ca();
    var va = je(44690);
    const Sa = "KHR_materials_unlit";
    class ha {
      constructor() {
        this.name = Sa, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          let le = !1;
          je instanceof JM ? le = je.unlit : je instanceof va.f && (le = je.disableLighting), le && (this._wasUsed = !0, null == Qe.extensions && (Qe.extensions = {}), Qe.extensions[Sa] = {}), ee(Qe)
        }))
      }
    }
    let Ga = !1;

    function Fa() {
      Ga || (Ga = !0, ql.RegisterExtension(Sa, (() => new ha)))
    }
    Fa();
    const ga = "KHR_materials_volume";
    class ta {
      constructor(ee) {
        this.name = ga, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof JM) {
          if (this._isExtensionEnabled(je)) return je.subSurface.thicknessTexture && le.push(je.subSurface.thicknessTexture), le
        } else je instanceof ZQ && (je.transmissionWeight > 0 || je.subsurfaceWeight > 0) && je.geometryThicknessTexture && le.push(je.geometryThicknessTexture);
        return le
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Qe = ee.subSurface;
        return !(!Qe.isRefractionEnabled && !Qe.isTranslucencyEnabled) && (void 0 != Qe.maximumThickness && 0 != Qe.maximumThickness || void 0 != Qe.tintColorAtDistance && Qe.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Qe.tintColor && Qe.tintColor != Oe.d.White() || this._hasTexturesExtension(ee))
      }
      _hasTexturesExtension(ee) {
        return null != ee.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          if (je instanceof JM && this._isExtensionEnabled(je)) {
            this._wasUsed = !0;
            const ee = je.subSurface,
              le = {
                thicknessFactor: 0 == ee.maximumThickness ? void 0 : ee.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ee.thicknessTexture) ?? void 0,
                attenuationDistance: ee.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ee.tintColorAtDistance,
                attenuationColor: ee.tintColor.equalsFloats(1, 1, 1) ? void 0 : ee.tintColor.XRe()
              };
            this._hasTexturesExtension(je) && this._exporter._materialNeedsUVsSet.add(je), Qe.extensions = Qe.extensions || {}, Qe.extensions[ga] = le
          } else if (je instanceof ZQ) {
            const ee = je.transmissionWeight > 0 && !je.geometryThinWalled,
              le = je.subsurfaceWeight > 0 && !je.geometryThinWalled;
            if (ee || le) {
              this._wasUsed = !0;
              const Me = je.geometryThickness,
                ae = this._exporter._materialExporter.getTextureInfo(je.geometryThicknessTexture) ?? void 0;
              let Re;
              ae && this._exporter._materialNeedsUVsSet.add(je);
              const ne = Oe.d.White().XRe();
              if (ee && je.transmissionDepth > 0) {
                const ee = 1 / je.transmissionDepth;
                let Qe = new ye.q(-Math.log(je.transmissionColor.r) * ee, -Math.log(je.transmissionColor.g) * ee, -Math.log(je.transmissionColor.b) * ee);
                const le = new ye.q(je.transmissionScatter.r * ee, je.transmissionScatter.g * ee, je.transmissionScatter.b * ee),
                  Me = Qe.subtract(le),
                  ae = Math.min(Me.x, Me.y, Me.z);
                ae < 0 && (Me.x = Me.x - ae, Me.y = Me.y - ae, Me.z = Me.z - ae), Qe = Me.add(le);
                Re = 1 / Math.max(Qe.x, Qe.y, Qe.z), ne[0] = Math.exp(-Qe.x * Re), ne[1] = Math.exp(-Qe.y * Re), ne[2] = Math.exp(-Qe.z * Re)
              } else Re = Number.MAX_VALUE, ne[0] = 1, ne[1] = 1, ne[2] = 1;
              let Ye = 1;
              const re = Oe.d.White().XRe();
              if (le) {
                const ee = je.subsurfaceRadius,
                  Qe = je.subsurfaceRadiusScale,
                  le = new ye.q(Qe.r, Qe.g, Qe.b).multiplyByFloats(ee, ee, ee),
                  Me = new ye.q(1 / Math.max(le.x, 1e-6), 1 / Math.max(le.y, 1e-6), 1 / Math.max(le.z, 1e-6));
                Ye = 1 / Math.max(Me.x, Me.y, Me.z), re[0] = Math.exp(-Me.x * Ye), re[1] = Math.exp(-Me.y * Ye), re[2] = Math.exp(-Me.z * Ye)
              }
              const oe = (1 - je.transmissionWeight) * je.subsurfaceWeight,
                Ke = oe + je.transmissionWeight,
                ie = 1 / Math.max(Ke, 1e-6),
                Ae = je.transmissionWeight * ie,
                we = oe * ie,
                fe = ne.map(((ee, Qe) => ee * Ae + re[Qe] * we)),
                Ne = {
                  thicknessFactor: Me,
                  thicknessTexture: ae,
                  attenuationDistance: Re * Ae + Ye * we,
                  attenuationColor: fe
                };
              Qe.extensions = Qe.extensions || {}, Qe.extensions[ga] = Ne
            }
          }
          ee(Qe)
        }))
      }
    }
    let Ba = !1;

    function za() {
      Ba || (Ba = !0, ql.RegisterExtension(ga, (ee => new ta(ee))))
    }
    za();
    const La = "KHR_materials_volume_scatter";
    class Ta {
      constructor(ee) {
        this.name = La, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        return je instanceof ZQ && (je.transmissionWeight > 0 && je.transmissionScatterTexture && le.push(je.transmissionScatterTexture), je.subsurfaceWeight > 0 && je.subsurfaceColorTexture && le.push(je.subsurfaceColorTexture)), le
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Qe = ee.transmissionWeight > 0 && !ee.geometryThinWalled && ee.transmissionDepth > 0 && !ee.transmissionScatter.equals(Oe.d.Black()),
          je = ee.subsurfaceWeight > 0 && !ee.geometryThinWalled;
        return !(!Qe && !je)
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          if (je instanceof ZQ && this._isExtensionEnabled(je)) {
            this._wasUsed = !0;
            let ee = ye.q.Zero(),
              le = 0;
            if (je.transmissionWeight > 0) {
              ee = function(ee) {
                const Qe = new ye.q(Math.sqrt(1 - ee.x), Math.sqrt(1 - ee.y), Math.sqrt(1 - ee.z)),
                  je = new ye.q(1, 1, 1),
                  le = je.subtract(Qe),
                  Me = je.subtract(new ye.q(.139, .139, .139).multiplyInPlace(Qe)),
                  ae = je.add(new ye.q(1.17, 1.17, 1.17).multiplyInPlace(Qe));
                return le.multiplyInPlace(Me).divideInPlace(ae)
              }(new ye.q(je.transmissionScatter.r, je.transmissionScatter.g, je.transmissionScatter.b)), le = je.transmissionScatterAnisotropy
            }
            const Me = ye.q.Zero();
            let ae = 0;
            je.subsurfaceWeight > 0 && (Me.set(je.subsurfaceColor.r, je.subsurfaceColor.g, je.subsurfaceColor.b), ae = je.subsurfaceScatterAnisotropy);
            const Re = (1 - je.transmissionWeight) * je.subsurfaceWeight,
              ne = Re + je.transmissionWeight,
              Ye = 1 / Math.max(ne, 1e-6),
              re = je.transmissionWeight * Ye,
              oe = Re * Ye,
              Ke = {
                multiscatterColorFactor: ee.multiplyByFloats(re, re, re).addInPlace(Me.multiplyByFloats(oe, oe, oe)).XRe(),
                scatterAnisotropy: le * re + ae * oe
              };
            if (je.subsurfaceWeight > 0 && je.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(je);
              const ee = this._exporter._materialExporter.getTextureInfo(je.subsurfaceColorTexture);
              ee && (Ke.multiscatterColorTexture = ee)
            } else if (je.transmissionWeight > 0 && je.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(je);
              const ee = this._exporter._materialExporter.getTextureInfo(je.transmissionScatterTexture);
              ee && (Ke.multiscatterColorTexture = ee)
            }
            Qe.extensions = Qe.extensions || {}, Qe.extensions[La] = Ke
          }
          ee(Qe)
        }))
      }
    }
    let Ua = !1;

    function qa() {
      Ua || (Ua = !0, ql.RegisterExtension(La, (ee => new Ta(ee)), 101))
    }
    qa();
    const Ja = "KHR_materials_diffuse_roughness";
    class Wa {
      constructor(ee) {
        this.name = Ja, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Qe, je) {
        const le = [];
        if (je instanceof SQ) {
          if (je._baseDiffuseRoughness) return je._baseDiffuseRoughnessTexture && le.push(je._baseDiffuseRoughnessTexture), le
        } else if (je instanceof ZQ && je.baseDiffuseRoughness) return je.baseDiffuseRoughnessTexture && le.push(je.baseDiffuseRoughnessTexture), le;
        return []
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          let le = null,
            Me = null;
          if (je instanceof SQ ? (le = je._baseDiffuseRoughness, Me = je._baseDiffuseRoughnessTexture) : je instanceof ZQ && (le = je.baseDiffuseRoughness, Me = je.baseDiffuseRoughnessTexture), !le) return void ee(Qe);
          this._wasUsed = !0, Qe.extensions = Qe.extensions || {};
          const ae = {
            diffuseRoughnessFactor: le,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(Me) ?? void 0
          };
          null !== ae.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(je), Qe.extensions[Ja] = ae, ee(Qe)
        }))
      }
    }
    let Ca = !1;

    function ya() {
      Ca || (Ca = !0, ql.RegisterExtension(Ja, (ee => new Wa(ee))))
    }
    ya();
    const Ia = "KHR_materials_openpbr";
    class Ha {
      constructor() {
        this.name = Ia, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ee, Qe, je) {
        return new Promise((ee => {
          je instanceof ZQ && (this._wasUsed = !0, Qe.extensions = Qe.extensions || {}, Qe.extensions[Ia] = {}), ee(Qe)
        }))
      }
    }
    let sa = !1;

    function ba() {
      sa || (sa = !0, ql.RegisterExtension(Ia, (() => new Ha)))
    }
    ba();
    const da = "KHR_texture_transform";
    class ka {
      constructor() {
        this.name = da, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ee, Qe, je) {
        if (je.yE() || GQ.f.Warn(`${ee}: "scene" is not defined for Babylon texture ${je.name}!`), (0 !== je.uAng || 0 !== je.vAng) && (GQ.f.Warn(`${ee}: Texture ${je.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== je.uRotationCenter || 0 !== je.vRotationCenter)) return;
        const le = {};
        let Me = !1;
        if (0 === je.uOffset && 0 === je.vOffset || (le.offset = [je.uOffset, je.vOffset], Me = !0), 1 === je.uScale && 1 === je.vScale || (le.scale = [je.uScale, je.vScale], Me = !0), 0 !== je.wAng) {
          if (0 !== je.uRotationCenter || 0 !== je.vRotationCenter) {
            if (je.homogeneousRotationInUVTransform && je.uScale !== je.vScale) return void GQ.f.Warn(`${ee}: Texture ${je.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${da}.`);
            GQ.f.Warn(`${ee}: Texture ${je.name} with non-origin rotation center will be exported using an adjusted offset with ${da}.`), le.offset = function(ee) {
              const {
                uOffset: Qe,
                vOffset: je,
                uRotationCenter: le,
                vRotationCenter: Me,
                uScale: ae,
                vScale: Re,
                wAng: ne
              } = ee, Ye = Math.cos(ne), re = Math.sin(ne), oe = le * ae, Ke = Me * Re;
              return [Qe + (oe * (1 - Ye) + Ke * re), je + (Ke * (1 - Ye) - oe * re)]
            }(je)
          }
          le.rotation = -je.wAng, Me = !0
        }
        0 !== je.coordinatesIndex && (le.texCoord = je.coordinatesIndex, Me = !0), Me && (this._wasUsed = !0, Qe.extensions || (Qe.extensions = {}), Qe.extensions[da] = le)
      }
    }
    let Oa = !1;

    function Xa() {
      Oa || (Oa = !0, ql.RegisterExtension(da, (() => new ka)))
    }
    Xa();
    var xa = je(44462);
    const Ea = "KHR_texture_basisu";
    class Va {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = Ea, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      postExportTexture(ee, Qe) {
        const je = this._exporter._textures[Qe.index],
          le = je.source;
        if (void 0 === le) return;
        const Me = this._exporter._images[le];
        "image/ktx2" === (Me.mimeType || (0, xa.j)(Me.uri)) && (je.source = void 0, je.extensions || (je.extensions = {}), je.extensions[Ea] = {
          source: le
        }, this._wasUsed = !0)
      }
    }
    let ua = !1;

    function Za() {
      ua || (ua = !0, ql.RegisterExtension(Ea, (ee => new Va(ee))))
    }
    Za();
    const Da = "EXT_texture_webp";
    class eR {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = Da, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      postExportTexture(ee, Qe) {
        const je = this._exporter._textures[Qe.index],
          le = je.source;
        if (void 0 === le) return;
        const Me = this._exporter._images[le];
        "image/webp" === (Me.mimeType || (0, xa.j)(Me.uri)) && (je.source = void 0, je.extensions || (je.extensions = {}), je.extensions[Da] = {
          source: le
        }, this._wasUsed = !0)
      }
    }
    let QR = !1;

    function jR() {
      QR || (QR = !0, ql.RegisterExtension(Da, (ee => new eR(ee))))
    }
    jR();
    const lR = "EXT_texture_avif";
    class MR {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = lR, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      postExportTexture(ee, Qe) {
        const je = this._exporter._textures[Qe.index],
          le = je.source;
        if (void 0 === le) return;
        const Me = this._exporter._images[le];
        "image/avif" === (Me.mimeType || (0, xa.j)(Me.uri)) && (je.source = void 0, je.extensions || (je.extensions = {}), je.extensions[lR] = {
          source: le
        }, this._wasUsed = !0)
      }
    }
    let aR = !1;

    function RR() {
      aR || (aR = !0, ql.RegisterExtension(lR, (ee => new MR(ee))))
    }
    RR();
    class nR {
      static CreateSTL(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ye = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const re = function(ee, Qe, je) {
            const Me = [3 * ee[je], 3 * ee[je + 1], 3 * ee[je + 2]],
              ae = [new le.Qf(Qe[Me[0]], Qe[Me[0] + 2], Qe[Me[0] + 1]), new le.Qf(Qe[Me[1]], Qe[Me[1] + 2], Qe[Me[1] + 1]), new le.Qf(Qe[Me[2]], Qe[Me[2] + 2], Qe[Me[2] + 1])],
              Re = ae[0].subtract(ae[1]),
              ne = ae[2].subtract(ae[1]);
            return {
              v: ae,
              n: le.Qf.Cross(ne, Re).normalize()
            }
          },
          Ke = function(ee, Qe, je, le) {
            return Qe = ie(ee, Qe, je.x, le), Qe = ie(ee, Qe, je.y, le), ie(ee, Qe, je.z, le)
          },
          ie = function(ee, Qe, je, le) {
            return ee.setFloat32(Qe, je, le), Qe + 4
          },
          we = function(ee) {
            if (ne) {
              let Qe = ee;
              ee instanceof Ae.c && (Qe = ee.Foe);
              const je = Qe.getVerticesData(oe.d.PositionKind, !0, !0);
              if (!je) return [];
              const Me = le.Qf.Zero();
              let ae;
              for (ae = 0; ae < je.length; ae += 3) le.Qf.TransformCoordinatesFromFloatsToRef(je[ae], je[ae + 1], je[ae + 2], ee.computeWorldMatrix(!0), Me).toArray(je, ae);
              return je
            }
            return ee.getVerticesData(oe.d.PositionKind) || []
          };
        ne && (Re = !0);
        let fe = "",
          Ne = 0,
          Pe = 0;
        if (Me) {
          for (let je = 0; je < ee.length; je++) {
            const Qe = ee[je].xRe();
            Ne += Qe ? Qe.length / 3 : 0
          }
          const Qe = new ArrayBuffer(84 + 50 * Ne);
          fe = new DataView(Qe), Pe += 80, fe.setUint32(Pe, Ne, ae), Pe += 4
        } else Ye || (fe = "solid stlmesh\r\n");
        for (let le = 0; le < ee.length; le++) {
          const Qe = ee[le];
          !Me && Ye && (fe += "solid " + Qe.name + "\r\n"), !Re && Qe instanceof rl.e && Qe.bakeCurrentTransformIntoVertices();
          const je = we(Qe),
            ne = Qe.xRe() || [];
          for (let ee = 0; ee < ne.length; ee += 3) {
            const Qe = re(ne, je, ee);
            Me ? (Pe = Ke(fe, Pe, Qe.n, ae), Pe = Ke(fe, Pe, Qe.v[0], ae), Pe = Ke(fe, Pe, Qe.v[1], ae), Pe = Ke(fe, Pe, Qe.v[2], ae), Pe += 2) : (fe += "\tfacet normal " + Qe.n.x + " " + Qe.n.y + " " + Qe.n.z + "\r\n", fe += "\t\touter loop\r\n", fe += "\t\t\tvertex " + Qe.v[0].x + " " + Qe.v[0].y + " " + Qe.v[0].z + "\r\n", fe += "\t\t\tvertex " + Qe.v[1].x + " " + Qe.v[1].y + " " + Qe.v[1].z + "\r\n", fe += "\t\t\tvertex " + Qe.v[2].x + " " + Qe.v[2].y + " " + Qe.v[2].z + "\r\n", fe += "\t\tendloop\r\n", fe += "\tendfacet\r\n")
          }!Me && Ye && (fe += "endsolid " + name + "\r\n")
        }
        if (Me || Ye || (fe += "endsolid stlmesh"), Qe) {
          const ee = document.createElement("a"),
            Qe = new Blob([fe], {
              type: "application/octet-stream"
            });
          ee.href = window.URL.createObjectURL(Qe), ee.download = je + ".stl", ee.click()
        }
        return fe
      }
    }

    function YR(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Me = [];
      for (let ae = 0; ae < ee.length / je; ae++) {
        const Re = ee[ae * je] * (le ? -1 : 1),
          ne = ee[ae * je + 1],
          Ye = ee[ae * je + 2];
        Me.push(`(${Re.toPrecision(Qe.precision)}, ${ne.toPrecision(Qe.precision)}, ${Ye.toPrecision(Qe.precision)})`)
      }
      return Me.join(", ")
    }

    function rR(ee, Qe) {
      const je = [];
      for (let le = 0; le < ee.length / 2; le++) {
        const Me = ee[2 * le],
          ae = ee[2 * le + 1];
        je.push(`(${Me.toPrecision(Qe.precision)}, ${(1-ae).toPrecision(Qe.precision)})`)
      }
      return je.join(", ")
    }

    function oR(ee, Qe, je, le) {
      const Me = ee.getVerticesData(oe.d.PositionKind),
        ae = ee.getVerticesData(oe.d.NormalKind);
      if (Me && ae) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${je}"\n\t\tint[] faceVertexCounts = [${function(ee){const Qe=ee.xRe()?.length?ee.getTotalIndices():ee.getTotalVertices();return Array(Qe/3).fill(3).join(", ")}(ee)}]\n\t\tint[] faceVertexIndices = [${function(ee){const Qe=ee.xRe(),je=Qe?.length??ee.getTotalVertices(),le=[];if(null!==Qe)for(let Me=0;Me<je;Me++)le.push(Qe[Me]);else for(let Me=0;Me<je;Me++)le.push(Me);return le.join(", ")}(ee)}]\n\t\tnormal3f[] normals = [${YR(ae,Qe,void 0,le)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${YR(Me,Qe,void 0,le)}]\n        ${function(ee,Qe){let je="";for(let Me=0;Me<4;Me++){const le=Me>0?Me:"",ae=ee.getVerticesData(oe.d.UVKind+(le?le+1:""));ae&&(je+=`\n\t\ttexCoord2f[] primvars:st${le} = [${rR(ae,Qe)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const le=ee.getVerticesData(oe.d.ColorKind);return le&&(je+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        YR(le, Qe, le.length / ee.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),je}(ee,Qe)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function KR(ee, Qe, je, le) {
      return `\n        def "Geometry"\n        {\n        ${oR(ee,Qe,je,le)}\n        }\n        `
    }

    function iR(ee) {
      let Qe = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Qe += ee, fflate.strToU8(Qe)
    }

    function AR(ee) {
      const Qe = ee.m;
      return `( ${wR(Qe,0)}, ${wR(Qe,4)}, ${wR(Qe,8)}, ${wR(Qe,12)} )`
    }

    function wR(ee, Qe) {
      return `(${ee[Qe+0]}, ${ee[Qe+1]}, ${ee[Qe+2]}, ${ee[Qe+3]})`
    }

    function fR(ee, Qe) {
      const je = "Object_" + ee.uniqueId,
        le = AR(Qe);
      return `def Xform "${je}" (\n\tprepend references = @./geometries/Geometry_${ee.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${le}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ee.material.uniqueId}>\n}\n\n`
    }

    function NR(ee) {
      switch (ee) {
        case he.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case he.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case he.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function PR(ee) {
      return `(${ee.x}, ${ee.y})`
    }

    function mR(ee) {
      return `(${ee.r}, ${ee.g}, ${ee.b})`
    }

    function pR(ee) {
      return "image/jpeg" === ee || "image/png" === ee
    }

    function cR(ee, Qe, je, Me, ae, Re) {
      const ne = ee.getInternalTexture().uniqueId + "_" + ee.invertY,
        re = ee.mimeType || (0, Ye.c)(ee.getInternalTexture()?.url ?? ""),
        oe = pR(re) ? re : "image/png",
        Ke = "image/jpeg" === oe ? "jpg" : "png";
      ae[ne] = {
        texture: ee,
        mimeType: oe,
        ext: Ke
      };
      const ie = ee.coordinatesIndex > 0 ? "st" + ee.coordinatesIndex : "st",
        Ae = new le.Vector2(ee.uScale, ee.vScale),
        we = new le.Vector2(ee.uOffset, ee.vOffset),
        fe = ee.wAng,
        Ne = Math.sin(fe),
        Pe = Math.cos(fe);
      return we.y = 1 - we.y - Ae.y, we.x += Ne * Ae.x, we.y += (1 - Pe) * Ae.y, `\n    def Shader "PrimvarReader_${je}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${ie}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${je}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Qe.uniqueId}/PrimvarReader_${je}.outputs:result>\n        float inputs:rotation = ${(fe*(180/Math.PI)).toFixed(Re.precision)}\n        float2 inputs:scale = ${PR(Ae)}\n        float2 inputs:translation = ${PR(we)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ee.uniqueId}_${je}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${ne}.${Ke}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Qe.uniqueId}/Transform2d_${je}.outputs:result>\n        ${Me?"float4 inputs:scale = "+function(ee){return`(${ee.r}, ${ee.g}, ${ee.b}, 1.0)`}(Me):""}\n        token inputs:sourceColorSpace = "${ee.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${NR(ee.wrapU)}"\n        token inputs:wrapT = "${NR(ee.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Qe.needAlphaBlending()||Qe.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function vR(ee, Qe, je) {
      const le = "\t\t\t",
        Me = [],
        ae = [],
        {
          diffuseMap: Re,
          diffuse: ne,
          alphaCutOff: Ye,
          emissiveMap: re,
          emissive: oe,
          normalMap: Ke,
          roughnessMap: ie,
          roughnessChannel: Ae,
          roughness: we,
          metalnessMap: fe,
          metalnessChannel: Pe,
          metalness: me,
          aoMap: pe,
          aoMapChannel: ce,
          aoMapIntensity: ve,
          alphaMap: Se,
          ior: he,
          clearCoatEnabled: Ge,
          clearCoat: Fe,
          clearCoatMap: ge,
          clearCoatRoughness: te,
          clearCoatRoughnessMap: Be
        } = function(ee) {
          const Qe = {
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
          return ee instanceof al.StandardMaterial ? {
            ...Qe,
            diffuseMap: ee.diffuseTexture,
            diffuse: ee.diffuseColor,
            alphaCutOff: ee.alphaCutOff,
            emissiveMap: ee.emissiveTexture,
            emissive: ee.emissiveColor,
            roughness: 1,
            alphaMap: ee.opacityTexture
          } : ee instanceof SQ ? {
            ...Qe,
            diffuseMap: ee._albedoTexture,
            diffuse: ee._albedoColor,
            alphaCutOff: ee._alphaCutOff,
            emissiveMap: ee._emissiveTexture,
            emissive: ee._emissiveColor,
            normalMap: ee._bumpTexture,
            roughnessMap: ee._metallicTexture,
            roughnessChannel: ee._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: ee._roughness ?? 1,
            metalnessMap: ee._metallicTexture,
            metalnessChannel: ee._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: ee._metallic ?? 0,
            aoMap: ee._ambientTexture,
            aoMapChannel: ee._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: ee._ambientTextureStrength,
            alphaMap: ee._opacityTexture,
            ior: ee.subSurface.indexOfRefraction,
            clearCoatEnabled: ee.clearCoat.isEnabled,
            clearCoat: ee.clearCoat.intensity,
            clearCoatMap: ee.clearCoat.texture,
            clearCoatRoughness: ee.clearCoat.roughness,
            clearCoatRoughnessMap: ee.clearCoat.useRoughnessFromMainTexture ? ee.clearCoat.texture : ee.clearCoat.textureRoughness
          } : Qe
        }(ee);
      return null !== Re ? (Me.push(`${le}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Re.uniqueId}_diffuse.outputs:rgb>`), ee.needAlphaBlending() ? Me.push(`${le}float inputs:opacity.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Re.uniqueId}_diffuse.outputs:a>`) : ee.needAlphaTesting() && (Me.push(`${le}float inputs:opacity.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Re.uniqueId}_diffuse.outputs:a>`), Me.push(`${le}float inputs:opacityThreshold = ${Ye}`)), ae.push(cR(Re, ee, "diffuse", ne, Qe, je))) : Me.push(`${le}color3f inputs:diffuseColor = ${mR(ne||Ne.Color3.White())}`), null !== re ? (Me.push(`${le}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${re.uniqueId}_emissive.outputs:rgb>`), ae.push(cR(re, ee, "emissive", oe, Qe, je))) : oe && oe.toLuminance() > 0 && Me.push(`${le}color3f inputs:emissiveColor = ${mR(oe)}`), null !== Ke && (Me.push(`${le}normal3f inputs:normal.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ke.uniqueId}_normal.outputs:rgb>`), ae.push(cR(Ke, ee, "normal", null, Qe, je))), null !== pe && (Me.push(`${le}float inputs:occlusion.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${pe.uniqueId}_occlusion.outputs:${ce}>`), ae.push(cR(pe, ee, "occlusion", new Ne.Color3(ve, ve, ve), Qe, je))), null !== ie ? (Me.push(`${le}float inputs:roughness.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${ie.uniqueId}_roughness.outputs:${Ae}>`), ae.push(cR(ie, ee, "roughness", new Ne.Color3(we, we, we), Qe, je))) : Me.push(`${le}float inputs:roughness = ${we}`), null !== fe ? (Me.push(`${le}float inputs:metallic.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${fe.uniqueId}_metallic.outputs:${Pe}>`), ae.push(cR(fe, ee, "metallic", new Ne.Color3(me, me, me), Qe, je))) : Me.push(`${le}float inputs:metallic = ${me}`), null !== Se ? (Me.push(`${le}float inputs:opacity.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Se.uniqueId}_opacity.outputs:r>`), Me.push(`${le}float inputs:opacityThreshold = 0.0001`), ae.push(cR(Se, ee, "opacity", null, Qe, je))) : Me.push(`${le}float inputs:opacity = ${ee.alpha}`), Ge && (null !== ge ? (Me.push(`${le}float inputs:clearcoat.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${ge.uniqueId}_clearcoat.outputs:r>`), ae.push(cR(ge, ee, "clearcoat", new Ne.Color3(Fe, Fe, Fe), Qe, je))) : Me.push(`${le}float inputs:clearcoat = ${Fe}`), null !== Be ? (Me.push(`${le}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Be.uniqueId}_clearcoatRoughness.outputs:g>`), ae.push(cR(Be, ee, "clearcoatRoughness", new Ne.Color3(te, te, te), Qe, je))) : Me.push(`${le}float inputs:clearcoatRoughness = ${te}`)), Me.push(`${le}float inputs:ior = ${he}`), `\n\tdef Material "Material_${ee.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${Me.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ee.uniqueId}/PreviewSurface.outputs:surface>\n\n${ae.join("\n")}\n\n\t}\n`
    }

    function SR(ee) {
      ee.computeWorldMatrix(!0);
      const Qe = ee.getWorldMatrix().clone(),
        je = ee.yE().useRightHandedSystem;
      let le = ee.material?._getEffectiveOrientation(ee) ?? ee.sideOrientation,
        Re = !je,
        ne = ee.parent;
      for (; ne;) {
        if (Jj(ne, je) && null === ne.parent) {
          je || (Qe.multiplyToRef(ne.getWorldMatrix().invert(), Qe), le = le === ae.b.ClockWiseSideOrientation ? ae.b.CounterClockWiseSideOrientation : ae.b.ClockWiseSideOrientation), Re = !1;
          break
        }
        ne = ne.parent
      }
      return Qe.determinant() < 0 && Me.Tools.Warn(`Mesh ${ee.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Qe,
        windingOrder: le === ae.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Re
      }
    }
    async function hR(ee, Qe, je) {
      const ae = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Qe
      };
      "undefined" === typeof fflate && await Me.Tools.LoadScriptAsync(ae.fflateUrl);
      const Re = {};
      Re[ae.modelFileName] = null;
      let ne = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      ne += function(ee) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ee.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ee.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ee.planeAnchoringAlignment}"`:""}\n            `
      }(ae);
      const Ye = {};
      for (const le of ee.meshes) {
        if (0 === le.getTotalVertices()) continue;
        const ee = le,
          Qe = ee.geometry,
          re = ee.material;
        if (!re || !Qe || je && !je(ee)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(re.getClassName())) {
          const je = "geometries/Geometry_" + Qe.uniqueId + ".usda",
            {
              matrix: le,
              windingOrder: Me,
              convertToRightHanded: oe
            } = SR(ee);
          if (!(je in Re)) {
            const ee = KR(Qe, ae, Me, oe);
            Re[je] = iR(ee)
          }
          re.uniqueId in Ye || (Ye[re.uniqueId] = re), ne += fR(ee, le)
        } else Me.Tools.Warn("USDZExportAsync does not support this material type: " + re.getClassName())
      }
      ee.activeCamera && ae.exportCamera && (ne += function(ee, Qe) {
        const je = "Camera_" + ee.uniqueId,
          Me = AR(le.Matrix.RotationY(Math.PI).multiply(ee.getWorldMatrix()));
        if (ee.mode === he.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${je}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Me}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ee.minZ.toPrecision(Qe.precision)}, ${ee.maxZ.toPrecision(Qe.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ee.orthoLeft||1)+Math.abs(ee.orthoRight||1))).toPrecision(Qe.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ee.orthoTop||1)+Math.abs(ee.orthoBottom||1))).toPrecision(Qe.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const le = ee.Dw().getAspectRatio(ee),
            ae = Qe.cameraSensorWidth || 35;
          return `def Camera "${je}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${Me}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ee.minZ.toPrecision(Qe.precision)}, ${ee.maxZ.toPrecision(Qe.precision)})\n\t\t\tfloat focalLength = ${(ae/(2*Math.tan(.5*ee.fov))).toPrecision(Qe.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(ae*le).toPrecision(Qe.precision)}\n\t\t\tfloat verticalAperture = ${(ae/le).toPrecision(Qe.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ee.activeCamera, ae)), ne += "\n            }\n        }";
      const re = {};
      ne += function(ee, Qe, je) {
        const le = [];
        for (const Me in ee) {
          const ae = ee[Me];
          le.push(vR(ae, Qe, je))
        }
        return `\n    def "Materials"\n{\n${le.join("")}\n}\n\n`
      }(Ye, re, ae), ne += "\n    }", Re[ae.modelFileName] = fflate.strToU8(ne);
      for (const le in re) {
        const {
          texture: ee,
          ext: Qe,
          mimeType: je
        } = re[le], Me = await Pj(ee);
        if (Me && pR(Me.mimeType) && Me.mimeType === je) Re[`textures/Texture_${le}.${Qe}`] = new Uint8Array(Me.data);
        else {
          const Me = ee.getSize(),
            ae = await (0, ce.h)(ee),
            ne = await Ge.DumpTools.DumpDataAsync(Me.width, Me.height, ae, je, void 0, !1, !0);
          Re[`textures/Texture_${le}.${Qe}`] = new Uint8Array(ne).slice()
        }
      }
      let oe = 0;
      for (const le in Re) {
        const ee = Re[le];
        if (!ee) continue;
        oe += 34 + le.length;
        const Qe = 63 & oe;
        if (4 !== Qe) {
          const je = new Uint8Array(64 - Qe);
          Re[le] = [ee, {
            extra: {
              12345: je
            }
          }]
        }
        oe = ee.length
      }
      return fflate.zipSync(Re, {
        level: 0
      })
    }
    var GR = je(45518);
    class FR {
      static Export(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (!ee || 0 === ee.bones.length) throw new Error("Invalid or empty skeleton provided");
        let le = Qe;
        Qe && 0 !== Qe.length || (le = ee.animations.map((ee => ee.name)));
        let Me = null;
        for (const re of le) {
          const Qe = ee.getAnimationRange(re);
          Qe && (Me = Me ? new GR.e("animation-range", Math.min(Me.from, Qe.from), Math.max(Me.to, Qe.to)) : Qe)
        }
        if (!Me && (ee.animations.length > 0 && (Me = ee.getAnimationRange(ee.animations[0].name)), !Me)) throw new Error("No animation range found in skeleton");
        const ae = je || 1 / (ee.animations[0]?.framePerSecond || 30),
          Re = this._BuildBoneHierarchy(ee, le);
        let ne = 0;
        for (const re of Re) re.positionKeys.length > 0 && (ne = Math.max(ne, re.positionKeys.length)), re.rotationKeys.length > 0 && (ne = Math.max(ne, re.rotationKeys.length));
        0 === ne && (ne = Math.floor((Me.to - Me.from) / ae) + 1);
        let Ye = "";
        return Ye += "HIERARCHY\n", Ye += this._ExportHierarchy(Re, 0), Ye += "MOTION\n", Ye += `Frames: ${ne}\n`, Ye += `Frame Time: ${ae.toFixed(6)}\n`, Ye += this._ExportMotionData(Re, ne, 0, le), Ye
      }
      static _BuildBoneHierarchy(ee, Qe) {
        const je = new Map,
          le = [];
        for (const Me of ee.bones) {
          const ee = {
            bone: Me,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          je.set(Me, ee)
        }
        for (const Me of ee.bones) {
          const ee = je.get(Me);
          if (Me.animations.length > 0)
            for (const je of Me.animations) Qe.includes(je.name) && ("position" === je.targetProperty ? (ee.hasPositionChannels = !0, ee.positionKeys.push(...je.getKeys())) : "rotationQuaternion" === je.targetProperty && (ee.hasRotationChannels = !0, ee.rotationKeys.push(...je.getKeys())));
          if (Me.getParent()) {
            const Qe = je.get(Me.getParent());
            Qe && Qe.children.push(ee)
          } else le.push(ee)
        }
        return le
      }
      static _ExportHierarchy(ee, Qe) {
        let je = "";
        const le = "    ".repeat(Qe);
        for (const Me of ee) {
          const ee = Me.bone;
          if (this._IsEndSite(Me)) {
            je += `${le}End Site\n`, je += `${le}{\n`;
            const Qe = this._GetBoneOffset(ee);
            je += `${le}    OFFSET ${Qe.x.toFixed(6)} ${Qe.y.toFixed(6)} ${Qe.z.toFixed(6)}\n`, je += `${le}}\n`
          } else {
            je += `${0===Qe?"ROOT":`${le}JOINT`} ${ee.name}\n`, je += `${le}{\n`;
            const ae = this._GetBoneOffset(ee);
            je += `${le}    OFFSET ${ae.x.toFixed(6)} ${ae.y.toFixed(6)} ${ae.z.toFixed(6)}\n`;
            const Re = [];
            Me.hasPositionChannels && Re.push("Xposition", "Yposition", "Zposition"), Me.hasRotationChannels && Re.push("Zrotation", "Xrotation", "Yrotation"), Re.length > 0 && (je += `${le}    CHANNELS ${Re.length} ${Re.join(" ")}\n`), Me.children.length > 0 && (je += this._ExportHierarchy(Me.children, Qe + 1)), je += `${le}}\n`
          }
        }
        return je
      }
      static _IsEndSite(ee) {
        return 0 === ee.children.length
      }
      static _GetBoneOffset(ee) {
        try {
          if (!ee.getParent()) return ee.getRestMatrix().getTranslation();
          return ee.getLocalMatrix().getTranslation()
        } catch (Qe) {
          return le.Qf.Zero()
        }
      }
      static _ExportMotionData(ee, Qe, je, le) {
        let Me = "";
        for (let ae = 0; ae < Qe; ae++) {
          const Qe = [];
          this._CollectFrameValues(ee, ae + je, Qe, le), Me += Qe.map((ee => ee.toFixed(6))).join(" ") + "\n"
        }
        return Me
      }
      static _CollectFrameValues(ee, Qe, je, le) {
        for (const Me of ee)
          if (!this._IsEndSite(Me)) {
            if (Me.hasPositionChannels) {
              const ee = this._GetPositionAtFrameIndex(Me.positionKeys, Qe);
              je.push(ee.x, ee.y, ee.z)
            }
            if (Me.hasRotationChannels) {
              const ee = this._GetRotationAtFrameIndex(Me.rotationKeys, Qe),
                le = this._QuaternionToEuler(ee);
              je.push(le.z, le.x, le.y)
            }
            Me.children.length > 0 && this._CollectFrameValues(Me.children, Qe, je, le)
          }
      }
      static _GetPositionAtFrameIndex(ee, Qe) {
        if (0 === ee.length) return le.Qf.Zero();
        return ee[Math.max(0, Math.min(Qe, ee.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ee, Qe) {
        if (0 === ee.length) return le.Quaternion.Identity();
        return ee[Math.max(0, Math.min(Qe, ee.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ee) {
        const Qe = new le.Matrix;
        ee.toRotationMatrix(Qe);
        const je = Qe.m;
        let ae, Re, ne;
        const Ye = Math.sqrt(je[0] * je[0] + je[1] * je[1]);
        return Ye > Uj.c ? (ae = Math.atan2(je[6], je[10]), Re = Math.atan2(-je[2], Ye), ne = Math.atan2(je[1], je[0])) : (ae = Math.atan2(-je[9], je[5]), Re = Math.atan2(-je[2], Ye), ne = 0), new le.Qf(Me.Tools.ToDegrees(ae), Me.Tools.ToDegrees(Re), Me.Tools.ToDegrees(ne))
      }
    }

    function gR(ee) {
      return "string" === typeof ee?.name
    }
    const tR = Symbol("__xml:meta$__"),
      BR = Symbol("__xml:name$__");

    function zR(ee, Qe) {
      Object.prototype.hasOwnProperty.call(ee.metadata, tR) || (ee.metadata[tR] = []), ee.metadata[tR].push(Qe)
    }

    function LR(ee) {
      return (Qe, je) => {
        Qe[BR] = ee
      }
    }

    function TR() {
      return (ee, Qe) => zR(Qe, {
        kind: "none",
        prop: String(Qe.name),
        ignore: !0
      })
    }

    function UR(ee) {
      return (Qe, je) => zR(je, {
        kind: "attr",
        prop: String(je.name),
        ...ee
      })
    }

    function qR(ee) {
      return (Qe, je) => zR(je, {
        kind: "elem",
        prop: String(je.name),
        ...ee
      })
    }

    function JR(ee) {
      const Qe = "function" === typeof ee ? ee : ee?.constructor,
        je = Qe?.[Symbol.metadata];
      if (!je) return [];
      const le = [];
      let Me = je;
      for (; Me;) Object.prototype.hasOwnProperty.call(Me, tR) && le.push(...Me[tR]), Me = Object.getPrototypeOf(Me);
      return le
    }

    function WR(ee) {
      const Qe = ee?.constructor?.[BR];
      return Qe || void 0
    }

    function CR(ee) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ee)
    }

    function yR(ee) {
      if (gR(ee)) return ee;
      const Qe = (ee ?? "").trim();
      if (!Qe) return {
        name: ""
      };
      const je = Qe.indexOf(":");
      if (-1 === je) return {
        name: Qe
      };
      if (-1 !== Qe.indexOf(":", je + 1)) return {
        name: Qe
      };
      const le = Qe.slice(0, je),
        Me = Qe.slice(je + 1);
      return CR(le) && CR(Me) ? {
        ns: le,
        name: Me
      } : {
        name: Qe
      }
    }

    function IR(ee, Qe) {
      return Qe ? `${Qe}:${ee}` : ee
    }
    const HR = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      sR = Object.freeze({
        number: HR
      });

    function bR(ee) {
      const Qe = ee?.eps ?? HR.eps;
      return {
        eps: Qe,
        maxDecimalsCap: ee?.maxDecimalsCap ?? HR.maxDecimalsCap,
        trimTrailingZeros: ee?.trimTrailingZeros ?? HR.trimTrailingZeros,
        fixedDecimals: ee?.fixedDecimals,
        allowScientific: ee?.allowScientific ?? HR.allowScientific,
        snapNearZero: ee?.snapNearZero ?? HR.snapNearZero,
        zeroThreshold: ee?.zeroThreshold ?? Qe,
        perAttributeEps: ee?.perAttributeEps
      }
    }

    function dR(ee) {
      return {
        number: bR(ee?.number)
      }
    }
    class kR {
      constructor(ee) {
        if (this.o = ee, this._o = ee.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ee) {
        if (!Number.isFinite(ee)) throw new Error(`Cannot format non-finite number: ${ee}`);
        const Qe = this._o,
          je = this._clampInt(Qe.maxDecimalsCap ?? 15, 0, 20),
          le = Qe.trimTrailingZeros ?? !0,
          Me = Qe.snapNearZero ?? !0,
          ae = Qe.zeroThreshold ?? Qe.eps,
          Re = 1 / Qe.eps;
        let ne, Ye = Math.round(ee * Re) / Re;
        if (Object.is(Ye, -0) && (Ye = 0), Me && Math.abs(Ye) <= ae && (Ye = 0), ne = void 0 !== Qe.fixedDecimals ? this._clampInt(Qe.fixedDecimals, 0, je) : this._clampInt(Math.ceil(-Math.log10(Qe.eps)), 0, je), Qe.allowScientific, 0 === ne) return String(Math.trunc(Ye));
        let re = Ye.toFixed(ne);
        if (le && void 0 === Qe.fixedDecimals && (re = re.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(re)) throw new Error(`Scientific notation not allowed in XML output: ${re}`);
        return re
      }
      _clampInt(ee, Qe, je) {
        return Number.isFinite(ee) ? (ee = Math.trunc(ee), Math.max(Qe, Math.min(je, ee))) : Qe
      }
    }

    function OR(ee) {
      return ee instanceof Date
    }

    function XR(ee) {
      return "string" === typeof ee
    }

    function xR(ee) {
      return "string" === typeof ee || "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || OR(ee)
    }

    function ER(ee) {
      return "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || OR(ee)
    }
    class VR {
      constructor(ee, Qe) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ee, this._format = dR(Qe), this._nFmt = new kR(this._format)
      }
      withNamespace() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        for (const le of Qe) this._assignNamespace(le);
        return this
      }
      serialize(ee, Qe) {
        if (!(Qe = Qe ?? WR(ee))) throw new Error("can not find name for given object");
        const je = yR(Qe);
        je.ns && this._assignNamespace(je.ns, "xmlns"), this._gatherNamespaces(ee, new WeakSet);
        const le = this._builder.ele(null, je.name);
        for (const [Me, ae] of Array.from(this._ns.entries())) le.att("xmlns", ae, Me);
        this._writeObjectContent(le, ee, (new WeakSet).add(ee)), this._builder.end()
      }
      _writeObject(ee, Qe, je) {
        if (je.has(Qe)) return;
        if (je.add(Qe), Array.isArray(Qe)) {
          for (const le of Qe) ER(le) || (XR(le) ? this._builder.text(le) : this._writeObject(ee, le, je));
          return
        }
        const le = WR(Qe);
        if (!le) return;
        const Me = yR(le),
          ae = this._getPrefix(Me),
          Re = IR(Me.name, ae);
        ee.ele(null, Re), this._writeObjectContent(ee, Qe, je), this._builder.end()
      }
      _getPrefix(ee) {
        if (ee.ns) {
          const Qe = this._ns.get(ee.ns.toLowerCase());
          if ("xmlns" !== Qe) return Qe
        }
      }
      _writeObjectContent(ee, Qe, je) {
        const le = JR(Qe) ?? [],
          Me = new Map;
        for (const Re of le) {
          const ee = Me.get(Re.prop) ?? [];
          ee.push(Re), Me.set(Re.prop, ee)
        }
        const ae = Object.keys(Qe).sort(((ee, Qe) => {
          const je = (Me.get(ee) ?? []).some((ee => "attr" === ee.kind));
          return je === (Me.get(Qe) ?? []).some((ee => "attr" === ee.kind)) ? 0 : je ? -1 : 1
        }));
        for (const Re of ae) {
          const le = Qe[Re];
          if (null === le || void 0 === le) continue;
          const ae = Me.get(Re);
          if (ae) {
            if (ae.some((ee => !0 === ee.ignore || "none" === ee.kind))) continue;
            for (const Qe of ae) {
              const je = Qe.name ?? Qe.prop.toLowerCase();
              if (je) switch (Qe.kind) {
                case "attr": {
                  let Me = null;
                  if ("number" === typeof le && this._nFmt && (Me = this._nFmt.toString(le)), Qe.formatter) {
                    Me = new Qe.formatter(this._format).toString(le)
                  }
                  if (Me = Me ?? le.toString(), Me) {
                    const Qe = yR(je),
                      le = this._getPrefix(Qe),
                      ae = IR(Qe.name, le);
                    ee.att(null, ae, Me)
                  }
                  break
                }
              }
            }
          } else ER(le) || (XR(le) ? this._builder.text(le) : this._writeObject(ee, le, je))
        }
      }
      _gatherNamespaces(ee, Qe) {
        if (Qe.has(ee)) return;
        if (Qe.add(ee), Array.isArray(ee)) {
          for (const je of ee) xR(je) || this._gatherNamespaces(je, Qe);
          return
        }
        const je = WR(ee);
        je && this._assignNamespace(je);
        const le = JR(ee) ?? [],
          Me = new Map;
        for (const Re of le) {
          const ee = Me.get(Re.prop) ?? [];
          ee.push(Re), Me.set(Re.prop, ee)
        }
        const ae = [];
        for (const Re of Object.keys(ee)) {
          const Qe = ee[Re];
          if (null === Qe || void 0 === Qe) continue;
          const je = Me.get(Re);
          if (je) {
            if (je.some((ee => !0 === ee.ignore || "none" === ee.kind))) continue;
            for (const ee of je) ee.name && this._assignNamespace(ee.name)
          }
          ae.push(Qe)
        }
        for (const Re of ae) xR(Re) || this._gatherNamespaces(Re, Qe)
      }
      _assignNamespace(ee, Qe) {
        const je = yR(ee);
        if (je?.ns) {
          const ee = je.ns.toLowerCase();
          this._ns.get(ee) || this._ns.set(ee, Qe ?? this._buildNsPrefix(ee))
        } else if ("xmlns" === Qe) {
          const ee = je.name.toLowerCase();
          this._ns.get(ee) || this._ns.set(ee, Qe ?? this._buildNsPrefix(ee))
        }
      }
      _buildNsPrefix(ee) {
        let Qe, je = !1;
        do {
          Qe = "ns" + this._prefixCount++;
          for (const ee of Array.from(this._ns.values()))
            if (ee === Qe) {
              je = !0;
              break
            }
        } while (je);
        return Qe
      }
    }
    class uR {}
    var ZR;
    uR.OpenTag = "<", uR.CloseTag = ">", uR.Slash = "/", uR.Question = "?", uR.Quote = '"', uR.Equal = "=", uR.Space = " ", uR.Semicolon = ":", uR.Dec = "<?xml", uR.Xml = "xml", uR.Xmlns = "xmlns", uR.Xsi = "xsi", uR.VersionKeyword = "version", uR.EncodingKeyword = "encoding", uR.StandaloneKeyword = "standalone",
      function(ee) {
        ee[ee.Declaration = 0] = "Declaration", ee[ee.Tag = 1] = "Tag", ee[ee.Attribute = 2] = "Attribute", ee[ee.Text = 3] = "Text"
      }(ZR || (ZR = {}));
    class DR {
      constructor(ee) {
        this._ctxStack = [], this._d = 0, this._w = ee
      }
      dec(ee, Qe, je) {
        return this._w.write(uR.Dec), this._writeAttStr(uR.VersionKeyword, ee), Qe && this._writeAttStr(uR.EncodingKeyword, Qe), void 0 !== je && this._writeAttStr(uR.StandaloneKeyword, je ? "yes" : "no"), this._w.write(uR.Question, uR.CloseTag), this
      }
      att(ee, Qe, je) {
        const le = this._peekContext();
        if (!le) throw new Error("att() without open element");
        if (le.closed) throw new Error(`att() after start tag closed for <${le.name}>`);
        if (this._isXmlnsDecl(ee, Qe)) {
          if (Qe === uR.Xmlns) le.defaultNs = je, this._registerNamespace(le, "", je), this._writeAttStr(uR.Xmlns, je);
          else if (ee) this._registerNamespace(le, Qe, je), this._writeAttStr(`${ee}:${Qe}`, je);
          else {
            const ee = Qe.slice(6);
            this._registerNamespace(le, ee, je), this._writeAttStr(Qe, je)
          }
          return le.lastToken = ZR.Attribute, this
        }
        let Me = Qe;
        if (ee) {
          Me = `${this._ensurePrefixDeclared(le,ee)}:${Qe}`
        }
        return le.lastToken = ZR.Attribute, this._writeAttStr(Me, je), this
      }
      ele(ee, Qe) {
        const je = this._peekContext();
        je && this._closeOpenTagIfNeeded(je);
        let le = Qe;
        if (ee) {
          le = `${this._lookupPrefix(ee)??ee}:${Qe}`
        }
        return this._pushContext(le, ++this._d), this._w.write(uR.OpenTag, le), this
      }
      text(ee) {
        const Qe = this._peekContext();
        if (!Qe) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Qe), Qe.lastToken = ZR.Text, this._w.write(this._escText(ee)), this
      }
      end() {
        const ee = this._popContext();
        return ee && (this._d--, ee.closed ? this._w.write(uR.OpenTag, uR.Slash, ee.name, uR.CloseTag) : this._w.write(uR.Slash, uR.CloseTag)), this
      }
      _pushContext(ee, Qe) {
        const je = new DR.Context(ee, Qe);
        return this._ctxStack.push(je), je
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
      _writeAttStr(ee, Qe) {
        this._w.write(uR.Space, ee, uR.Equal, uR.Quote, this._escAttr(Qe), uR.Quote)
      }
      _lookupPrefix(ee) {
        let Qe = this._ctxStack.length - 1;
        if (Qe >= 0)
          do {
            const je = this._ctxStack[Qe--],
              le = je.ns2prefix?.get(ee);
            if (le) return le
          } while (Qe >= 0)
      }
      _escText(ee) {
        return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ee) {
        return this._escText(ee).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ee, Qe) {
        if (ee) return ee === uR.Xmlns;
        const je = Qe.length,
          le = uR.Xmlns.length;
        return je >= le && (Qe.startsWith(uR.Xmlns) && (Qe.length == le || Qe[le] == uR.Semicolon))
      }
      _registerNamespace(ee, Qe, je) {
        if (Qe === uR.Xml || Qe === uR.Xmlns) throw new Error(`reserved prefix '${Qe}'`);
        const le = ee.prefix2ns.get(Qe);
        if (le && le !== je) throw new Error(`prefix '${Qe}' already bound to a different namespace`);
        ee.ns2prefix.get(je) || ee.ns2prefix.set(je, Qe), ee.prefix2ns.set(Qe, je)
      }
      _allocPrefix(ee) {
        let Qe = 1;
        for (;;) {
          const je = "ns" + Qe++;
          if (!ee.prefix2ns.has(je)) return je
        }
      }
      _ensurePrefixDeclared(ee, Qe) {
        const je = this._lookupPrefix(Qe);
        if (je) return je;
        if (ee.closed) throw new Error(`can not declare namespace after start tag closed for <${ee.name}>`);
        const le = this._allocPrefix(ee);
        return this._writeAttStr(`${uR.Xmlns}:${le}`, Qe), this._registerNamespace(ee, le, Qe), le
      }
      _closeOpenTagIfNeeded(ee) {
        ee.closed || (this._w.write(uR.CloseTag), ee.closed = !0)
      }
    }
    DR.Context = class {
      constructor(ee, Qe) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ee, this.depth = Qe
      }
    };
    class en {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        if (0 === Qe.length) return this;
        const le = Qe.join("");
        return this._chunks.push(le), this.count += le.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class Qn {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ee, this._opts = Qe, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        if (0 === Qe.length) return this;
        const le = Qe.join("");
        if (0 === le.length) return this;
        this._pending += le, this._pendingChars += le.length;
        const Me = this._opts.flushChars ?? 65536;
        return this._pendingChars >= Me && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const ee = this._encoder.encode(this._pending);
        return this._sink.push(ee), this.count += ee.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const jn = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      Mn = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var an, Rn;
    ! function(ee) {
      ee.micron = "micron", ee.millimeter = "millimeter", ee.centimeter = "centimeter", ee.inch = "inch", ee.foot = "foot", ee.meter = "meter"
    }(an || (an = {})),
    function(ee) {
      ee.model = "model", ee.solidsupport = "solidsupport", ee.support = "support", ee.surface = "surface", ee.other = "other"
    }(Rn || (Rn = {}));
    const nn = "http://schemas.openxmlformats.org/package/2006/content-types",
      Yn = "http://schemas.openxmlformats.org/package/2006/relationships";
    var rn;
    ! function(ee) {
      ee.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ee.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ee.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ee.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ee.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ee.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ee.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ee.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ee.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ee.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ee.Png = "image/png", ee.Jpeg = "image/jpeg", ee.Tiff = "image/tiff", ee.Xml = "application/xml"
    }(rn || (rn = {}));
    const Kn = "_rels/",
      An = "3D/",
      wn = "3dmodel.model",
      fn = ".rels",
      Nn = "[Content_Types].xml";
    class Pn {
      static IsKnown(ee) {
        return Pn.Known.has(ee)
      }
      static IsThreeDimModel(ee) {
        return ee === Pn.ThreeDimModel
      }
    }
    Pn.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", Pn.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", Pn.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", Pn.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", Pn.Known = new Set([Pn.ThreeDimModel, Pn.Thumbnail, Pn.PrintTicket, Pn.MustPreserve]);
    let mn = (() => {
        let ee, Qe, je = [LR({
            ns: nn,
            name: "Types"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfContentTypes"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      pn = (() => {
        let ee, Qe, je, le, Me = [LR({
            ns: nn,
            name: "Default"
          })],
          ae = [],
          Re = [],
          ne = [],
          Ye = [],
          re = [];
        Qe = class {
          constructor(ee, Qe) {
            this.ext = (0, Fe.k)(this, Re, void 0), this.ct = ((0, Fe.k)(this, ne), (0, Fe.k)(this, Ye, void 0)), (0, Fe.k)(this, re), this.ext = ee, this.ct = Qe
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfContentType"), (() => {
          const oe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: {
              ns: nn,
              name: "Extension"
            }
          })], le = [UR({
            name: {
              ns: nn,
              name: "ContentType"
            }
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ee => "ext" in ee,
              get: ee => ee.ext,
              set: (ee, Qe) => {
                ee.ext = Qe
              }
            },
            metadata: oe
          }, Re, ne), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ee => "ct" in ee,
              get: ee => ee.ct,
              set: (ee, Qe) => {
                ee.ct = Qe
              }
            },
            metadata: oe
          }, Ye, re), (0, Fe.h)(null, ee = {
            value: Qe
          }, Me, {
            kind: "class",
            name: Qe.name,
            metadata: oe
          }, null, ae), Qe = ee.value, oe && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oe
          }), (0, Fe.k)(Qe, ae)
        })(), Qe
      })(),
      cn = (() => {
        let ee, Qe, je = [LR({
            ns: Yn,
            name: "Relationships"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.items = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfRelationships"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      vn = (() => {
        let ee, Qe, je, le, Me, ae = [LR({
            ns: Yn,
            name: "Relationship"
          })],
          Re = [],
          ne = [],
          Ye = [],
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        Qe = class {
          constructor(ee, Qe, je) {
            this.id = (0, Fe.k)(this, ne, void 0), this.type = ((0, Fe.k)(this, Ye), (0, Fe.k)(this, re, void 0)), this.target = ((0, Fe.k)(this, oe), (0, Fe.k)(this, Ke, void 0)), (0, Fe.k)(this, ie), this.id = ee, this.type = Qe, this.target = je
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfRelationship"), (() => {
          const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "Id"
          })], le = [UR({
            name: "Type"
          })], Me = [UR({
            name: "Target"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ee => "id" in ee,
              get: ee => ee.id,
              set: (ee, Qe) => {
                ee.id = Qe
              }
            },
            metadata: Ae
          }, ne, Ye), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ee => "type" in ee,
              get: ee => ee.type,
              set: (ee, Qe) => {
                ee.type = Qe
              }
            },
            metadata: Ae
          }, re, oe), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ee => "target" in ee,
              get: ee => ee.target,
              set: (ee, Qe) => {
                ee.target = Qe
              }
            },
            metadata: Ae
          }, Ke, ie), (0, Fe.h)(null, ee = {
            value: Qe
          }, ae, {
            kind: "class",
            name: Qe.name,
            metadata: Ae
          }, null, Re), Qe = ee.value, Ae && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ae
          }), (0, Fe.k)(Qe, Re)
        })(), Qe
      })();
    class Sn {
      constructor(ee, Qe, je) {
        this.contentTypes = ee, this.relationships = Qe, this.model = je
      }
    }
    class hn {
      static Zero() {
        return new hn([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ee) {
        this.values = ee
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class Gn {
      constructor(ee) {
        this.o = ee, this._f = new kR(ee)
      }
      toString(ee) {
        return ee.values.map((ee => this._f.toString(ee))).join(" ")
      }
    }
    let Fn = (() => {
        let ee, Qe, je, le, Me, ae = [LR({
            ns: jn,
            name: "model"
          })],
          Re = [],
          ne = [],
          Ye = [],
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        Qe = class {
          constructor() {
            this.unit = (0, Fe.k)(this, ne, an.millimeter), this.requiredextensions = ((0, Fe.k)(this, Ye), (0, Fe.k)(this, re, void 0)), this.recommendedextensions = ((0, Fe.k)(this, oe), (0, Fe.k)(this, Ke, void 0)), this.metadata = (0, Fe.k)(this, ie)
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfModel"), (() => {
          const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "unit"
          })], le = [UR({
            name: "requiredextensions"
          })], Me = [UR({
            name: "recommendedextensions"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ee => "unit" in ee,
              get: ee => ee.unit,
              set: (ee, Qe) => {
                ee.unit = Qe
              }
            },
            metadata: Ae
          }, ne, Ye), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "requiredextensions" in ee,
              get: ee => ee.requiredextensions,
              set: (ee, Qe) => {
                ee.requiredextensions = Qe
              }
            },
            metadata: Ae
          }, re, oe), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "recommendedextensions" in ee,
              get: ee => ee.recommendedextensions,
              set: (ee, Qe) => {
                ee.recommendedextensions = Qe
              }
            },
            metadata: Ae
          }, Ke, ie), (0, Fe.h)(null, ee = {
            value: Qe
          }, ae, {
            kind: "class",
            name: Qe.name,
            metadata: Ae
          }, null, Re), Qe = ee.value, Ae && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ae
          })
        })(), Qe.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, Fe.k)(Qe, Re), Qe
      })(),
      gn = (() => {
        let ee, Qe, je, le, Me, ae = [LR({
            ns: jn,
            name: "meta"
          })],
          Re = [],
          ne = [],
          Ye = [],
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        Qe = class {
          constructor(ee, Qe, je, le) {
            this.name = (0, Fe.k)(this, ne, void 0), this.preserve = ((0, Fe.k)(this, Ye), (0, Fe.k)(this, re, void 0)), this.type = ((0, Fe.k)(this, oe), (0, Fe.k)(this, Ke, void 0)), this.value = (0, Fe.k)(this, ie), this.name = ee, this.value = Qe, this.preserve = je, this.type = le
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfMeta"), (() => {
          const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "name"
          })], le = [UR({
            name: "preserve"
          })], Me = [UR({
            name: "type"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Qe) => {
                ee.name = Qe
              }
            },
            metadata: Ae
          }, ne, Ye), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ee => "preserve" in ee,
              get: ee => ee.preserve,
              set: (ee, Qe) => {
                ee.preserve = Qe
              }
            },
            metadata: Ae
          }, re, oe), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ee => "type" in ee,
              get: ee => ee.type,
              set: (ee, Qe) => {
                ee.type = Qe
              }
            },
            metadata: Ae
          }, Ke, ie), (0, Fe.h)(null, ee = {
            value: Qe
          }, ae, {
            kind: "class",
            name: Qe.name,
            metadata: Ae
          }, null, Re), Qe = ee.value, Ae && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ae
          }), (0, Fe.k)(Qe, Re)
        })(), Qe
      })(),
      tn = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "metadatagroup"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfMetadataGroup"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      Bn = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "resources"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.object = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfResources"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      zn = (() => {
        let ee, Qe, je, le, Me, ae, Re, ne, Ye, re = [LR({
            ns: jn,
            name: "object"
          })],
          oe = [],
          Ke = [],
          ie = [],
          Ae = [],
          we = [],
          fe = [],
          Ne = [],
          Pe = [],
          me = [],
          pe = [],
          ce = [],
          ve = [],
          Se = [],
          he = [],
          Ge = [];
        Qe = class {
          constructor(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rn.model;
            this.id = (0, Fe.k)(this, Ke, void 0), this.type = ((0, Fe.k)(this, ie), (0, Fe.k)(this, Ae, void 0)), this.thumbnail = ((0, Fe.k)(this, we), (0, Fe.k)(this, fe, void 0)), this.partnumber = ((0, Fe.k)(this, Ne), (0, Fe.k)(this, Pe, void 0)), this.name = ((0, Fe.k)(this, me), (0, Fe.k)(this, pe, void 0)), this.pid = ((0, Fe.k)(this, ce), (0, Fe.k)(this, ve, void 0)), this.pindex = ((0, Fe.k)(this, Se), (0, Fe.k)(this, he, void 0)), this.metadatagroup = (0, Fe.k)(this, Ge), this.id = ee, this.type = Qe
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfObject"), (() => {
          const ge = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "id"
          })], le = [UR({
            name: "type"
          })], Me = [UR({
            name: "thumbnail"
          })], ae = [UR({
            name: "partnumber"
          })], Re = [UR({
            name: "name"
          })], ne = [UR({
            name: "pid"
          })], Ye = [UR({
            name: "pindex"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ee => "id" in ee,
              get: ee => ee.id,
              set: (ee, Qe) => {
                ee.id = Qe
              }
            },
            metadata: ge
          }, Ke, ie), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ee => "type" in ee,
              get: ee => ee.type,
              set: (ee, Qe) => {
                ee.type = Qe
              }
            },
            metadata: ge
          }, Ae, we), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ee => "thumbnail" in ee,
              get: ee => ee.thumbnail,
              set: (ee, Qe) => {
                ee.thumbnail = Qe
              }
            },
            metadata: ge
          }, fe, Ne), (0, Fe.h)(null, null, ae, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ee => "partnumber" in ee,
              get: ee => ee.partnumber,
              set: (ee, Qe) => {
                ee.partnumber = Qe
              }
            },
            metadata: ge
          }, Pe, me), (0, Fe.h)(null, null, Re, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Qe) => {
                ee.name = Qe
              }
            },
            metadata: ge
          }, pe, ce), (0, Fe.h)(null, null, ne, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ee => "pid" in ee,
              get: ee => ee.pid,
              set: (ee, Qe) => {
                ee.pid = Qe
              }
            },
            metadata: ge
          }, ve, Se), (0, Fe.h)(null, null, Ye, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ee => "pindex" in ee,
              get: ee => ee.pindex,
              set: (ee, Qe) => {
                ee.pindex = Qe
              }
            },
            metadata: ge
          }, he, Ge), (0, Fe.h)(null, ee = {
            value: Qe
          }, re, {
            kind: "class",
            name: Qe.name,
            metadata: ge
          }, null, oe), Qe = ee.value, ge && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ge
          }), (0, Fe.k)(Qe, oe)
        })(), Qe
      })(),
      Ln = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "mesh"
          })],
          le = [];
        Qe = class {
          constructor(ee, Qe) {
            this.vertices = ee ?? new Tn, this.triangles = Qe ?? new qn
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfMesh"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      Tn = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "vertices"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfVertices"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      Un = (() => {
        let ee, Qe, je, le, Me, ae = [LR({
            ns: jn,
            name: "vertex"
          })],
          Re = [],
          ne = [],
          Ye = [],
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        Qe = class {
          constructor() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, Fe.k)(this, ne, void 0), this.y = ((0, Fe.k)(this, Ye), (0, Fe.k)(this, re, void 0)), this.z = ((0, Fe.k)(this, oe), (0, Fe.k)(this, Ke, void 0)), (0, Fe.k)(this, ie), this.x = ee, this.y = Qe, this.z = je
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfVertex"), (() => {
          const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "x"
          })], le = [UR({
            name: "y"
          })], Me = [UR({
            name: "z"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ee => "x" in ee,
              get: ee => ee.x,
              set: (ee, Qe) => {
                ee.x = Qe
              }
            },
            metadata: Ae
          }, ne, Ye), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ee => "y" in ee,
              get: ee => ee.y,
              set: (ee, Qe) => {
                ee.y = Qe
              }
            },
            metadata: Ae
          }, re, oe), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ee => "z" in ee,
              get: ee => ee.z,
              set: (ee, Qe) => {
                ee.z = Qe
              }
            },
            metadata: Ae
          }, Ke, ie), (0, Fe.h)(null, ee = {
            value: Qe
          }, ae, {
            kind: "class",
            name: Qe.name,
            metadata: Ae
          }, null, Re), Qe = ee.value, Ae && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ae
          }), (0, Fe.k)(Qe, Re)
        })(), Qe
      })(),
      qn = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "triangles"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfTriangles"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      Jn = (() => {
        let ee, Qe, je, le, Me, ae, Re, ne, Ye, re = [LR({
            ns: jn,
            name: "triangle"
          })],
          oe = [],
          Ke = [],
          ie = [],
          Ae = [],
          we = [],
          fe = [],
          Ne = [],
          Pe = [],
          me = [],
          pe = [],
          ce = [],
          ve = [],
          Se = [],
          he = [],
          Ge = [];
        Qe = class {
          constructor(ee, Qe, je) {
            this.v1 = (0, Fe.k)(this, Ke, void 0), this.v2 = ((0, Fe.k)(this, ie), (0, Fe.k)(this, Ae, void 0)), this.v3 = ((0, Fe.k)(this, we), (0, Fe.k)(this, fe, void 0)), this.p1 = ((0, Fe.k)(this, Ne), (0, Fe.k)(this, Pe, void 0)), this.p2 = ((0, Fe.k)(this, me), (0, Fe.k)(this, pe, void 0)), this.p3 = ((0, Fe.k)(this, ce), (0, Fe.k)(this, ve, void 0)), this.pid = ((0, Fe.k)(this, Se), (0, Fe.k)(this, he, void 0)), (0, Fe.k)(this, Ge), this.v1 = ee, this.v2 = Qe, this.v3 = je
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfTriangle"), (() => {
          const ge = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "v1"
          })], le = [UR({
            name: "v2"
          })], Me = [UR({
            name: "v3"
          })], ae = [UR({
            name: "p1"
          })], Re = [UR({
            name: "p2"
          })], ne = [UR({
            name: "p3"
          })], Ye = [UR({
            name: "pid"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ee => "v1" in ee,
              get: ee => ee.v1,
              set: (ee, Qe) => {
                ee.v1 = Qe
              }
            },
            metadata: ge
          }, Ke, ie), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ee => "v2" in ee,
              get: ee => ee.v2,
              set: (ee, Qe) => {
                ee.v2 = Qe
              }
            },
            metadata: ge
          }, Ae, we), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ee => "v3" in ee,
              get: ee => ee.v3,
              set: (ee, Qe) => {
                ee.v3 = Qe
              }
            },
            metadata: ge
          }, fe, Ne), (0, Fe.h)(null, null, ae, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ee => "p1" in ee,
              get: ee => ee.p1,
              set: (ee, Qe) => {
                ee.p1 = Qe
              }
            },
            metadata: ge
          }, Pe, me), (0, Fe.h)(null, null, Re, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ee => "p2" in ee,
              get: ee => ee.p2,
              set: (ee, Qe) => {
                ee.p2 = Qe
              }
            },
            metadata: ge
          }, pe, ce), (0, Fe.h)(null, null, ne, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ee => "p3" in ee,
              get: ee => ee.p3,
              set: (ee, Qe) => {
                ee.p3 = Qe
              }
            },
            metadata: ge
          }, ve, Se), (0, Fe.h)(null, null, Ye, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ee => "pid" in ee,
              get: ee => ee.pid,
              set: (ee, Qe) => {
                ee.pid = Qe
              }
            },
            metadata: ge
          }, he, Ge), (0, Fe.h)(null, ee = {
            value: Qe
          }, re, {
            kind: "class",
            name: Qe.name,
            metadata: ge
          }, null, oe), Qe = ee.value, ge && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ge
          }), (0, Fe.k)(Qe, oe)
        })(), Qe
      })(),
      Wn = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "components"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.component = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfComponents"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      Cn = (() => {
        let ee, Qe, je, le, Me = [LR({
            ns: jn,
            name: "component"
          })],
          ae = [],
          Re = [],
          ne = [],
          Ye = [],
          re = [];
        Qe = class {
          constructor(ee, Qe) {
            this.objectid = (0, Fe.k)(this, Re, void 0), this.transform = ((0, Fe.k)(this, ne), (0, Fe.k)(this, Ye, void 0)), (0, Fe.k)(this, re), this.objectid = ee, this.transform = Qe
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfComponent"), (() => {
          const oe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "objectid"
          })], le = [UR({
            name: "transform",
            formatter: Gn
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ee => "objectid" in ee,
              get: ee => ee.objectid,
              set: (ee, Qe) => {
                ee.objectid = Qe
              }
            },
            metadata: oe
          }, Re, ne), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ee => "transform" in ee,
              get: ee => ee.transform,
              set: (ee, Qe) => {
                ee.transform = Qe
              }
            },
            metadata: oe
          }, Ye, re), (0, Fe.h)(null, ee = {
            value: Qe
          }, Me, {
            kind: "class",
            name: Qe.name,
            metadata: oe
          }, null, ae), Qe = ee.value, oe && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oe
          }), (0, Fe.k)(Qe, ae)
        })(), Qe
      })(),
      yn = (() => {
        let ee, Qe, je, le = [LR({
            ns: jn,
            name: "basematerials"
          })],
          Me = [],
          ae = [],
          Re = [];
        Qe = class {
          constructor(ee) {
            this.id = (0, Fe.k)(this, ae, void 0), this.base = ((0, Fe.k)(this, Re), []), this.id = ee
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfBaseMaterials"), (() => {
          const ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "id"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ee => "id" in ee,
              get: ee => ee.id,
              set: (ee, Qe) => {
                ee.id = Qe
              }
            },
            metadata: ne
          }, ae, Re), (0, Fe.h)(null, ee = {
            value: Qe
          }, le, {
            kind: "class",
            name: Qe.name,
            metadata: ne
          }, null, Me), Qe = ee.value, ne && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ne
          }), (0, Fe.k)(Qe, Me)
        })(), Qe
      })(),
      In = (() => {
        let ee, Qe, je, le, Me = [LR({
            ns: jn,
            name: "base"
          })],
          ae = [],
          Re = [],
          ne = [],
          Ye = [],
          re = [];
        Qe = class {
          constructor(ee, Qe) {
            this.name = (0, Fe.k)(this, Re, void 0), this.displaycolor = ((0, Fe.k)(this, ne), (0, Fe.k)(this, Ye, void 0)), (0, Fe.k)(this, re), this.name = ee, this.displaycolor = Qe
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfBase"), (() => {
          const oe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "name"
          })], le = [UR({
            name: "displaycolor"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Qe) => {
                ee.name = Qe
              }
            },
            metadata: oe
          }, Re, ne), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ee => "displaycolor" in ee,
              get: ee => ee.displaycolor,
              set: (ee, Qe) => {
                ee.displaycolor = Qe
              }
            },
            metadata: oe
          }, Ye, re), (0, Fe.h)(null, ee = {
            value: Qe
          }, Me, {
            kind: "class",
            name: Qe.name,
            metadata: oe
          }, null, ae), Qe = ee.value, oe && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: oe
          }), (0, Fe.k)(Qe, ae)
        })(), Qe
      })(),
      Hn = (() => {
        let ee, Qe, je = [LR({
            ns: jn,
            name: "build"
          })],
          le = [];
        Qe = class {
          constructor() {
            this.item = []
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfBuild"), (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, Fe.h)(null, ee = {
            value: Qe
          }, je, {
            kind: "class",
            name: Qe.name,
            metadata: Me
          }, null, le), Qe = ee.value, Me && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          }), (0, Fe.k)(Qe, le)
        })(), Qe
      })(),
      sn = (() => {
        let ee, Qe, je, le, Me, ae = [LR({
            ns: jn,
            name: "item"
          })],
          Re = [],
          ne = [],
          Ye = [],
          re = [],
          oe = [],
          Ke = [],
          ie = [];
        Qe = class {
          constructor(ee, Qe, je) {
            this.objectid = (0, Fe.k)(this, ne, void 0), this.transform = ((0, Fe.k)(this, Ye), (0, Fe.k)(this, re, void 0)), this.partnumber = ((0, Fe.k)(this, oe), (0, Fe.k)(this, Ke, void 0)), this.metadatagroup = (0, Fe.k)(this, ie), this.objectid = ee, this.transform = Qe, this.partnumber = je
          }
        };
        return (0, Fe.o)(Qe, "ThreeMfItem"), (() => {
          const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          je = [UR({
            name: "objectid"
          })], le = [UR({
            name: "transform",
            formatter: Gn
          })], Me = [UR({
            name: "partnumber"
          })], (0, Fe.h)(null, null, je, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ee => "objectid" in ee,
              get: ee => ee.objectid,
              set: (ee, Qe) => {
                ee.objectid = Qe
              }
            },
            metadata: Ae
          }, ne, Ye), (0, Fe.h)(null, null, le, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ee => "transform" in ee,
              get: ee => ee.transform,
              set: (ee, Qe) => {
                ee.transform = Qe
              }
            },
            metadata: Ae
          }, re, oe), (0, Fe.h)(null, null, Me, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ee => "partnumber" in ee,
              get: ee => ee.partnumber,
              set: (ee, Qe) => {
                ee.partnumber = Qe
              }
            },
            metadata: Ae
          }, Ke, ie), (0, Fe.h)(null, ee = {
            value: Qe
          }, ae, {
            kind: "class",
            name: Qe.name,
            metadata: Ae
          }, null, Re), Qe = ee.value, Ae && Object.defineProperty(Qe, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ae
          }), (0, Fe.k)(Qe, Re)
        })(), Qe
      })();
    class bn {
      constructor(ee, Qe) {
        this._object = new zn(ee, Qe)
      }
      withName(ee) {
        return this._object.name = ee, this
      }
      withThumbnail(ee) {
        return this._object.thumbnail = ee, this
      }
      withProperty(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ee, this._object.id = Qe, this
      }
      build() {
        return this._object
      }
      reset(ee, Qe) {
        this._object = new zn(ee, Qe)
      }
    }
    class dn extends bn {
      constructor(ee) {
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rn.model), this._object.content = new Wn
      }
      withComponent(ee, Qe) {
        return this._object.content.component.push(new Cn(ee, Qe)), this
      }
    }
    class kn extends bn {
      constructor(ee) {
        super(ee, Rn.model)
      }
      withPostProcessHandlers(ee, Qe) {
        return this._vh = ee, this._th = Qe, this
      }
      withData(ee) {
        return this._object.content = this._buildMesh(ee), this
      }
      withMaterial(ee, Qe) {
        return this._object.pid = ee, this._object.pindex = Qe, this
      }
      _buildMesh(ee) {
        const Qe = this._buildVertices(ee.positions),
          je = this._buildTriangle(ee.indices);
        return new Ln(Qe, je)
      }
      _buildVertices(ee) {
        const Qe = new Tn;
        if (ee)
          for (let je = 0; je < ee.length;) {
            const le = ee[je++],
              Me = ee[je++],
              ae = ee[je++];
            let Re = new Un(le, Me, ae);
            this._vh && (Re = this._vh(Re)), Qe.vertex.push(Re)
          }
        return Qe
      }
      _buildTriangle(ee) {
        const Qe = new qn;
        if (ee)
          for (let je = 0; je < ee.length;) {
            const le = ee[je++],
              Me = ee[je++],
              ae = ee[je++];
            let Re = new Jn(le, Me, ae);
            this._th && (Re = this._th(Re)), Qe.triangle.push(Re)
          }
        return Qe
      }
    }
    class On {
      constructor(ee) {
        this._m = new yn(ee)
      }
      withColor(ee, Qe) {
        this._m.base = this._m.base ?? [];
        let je = this._m.base.find((Qe => Qe.name.toLowerCase() === ee.toLowerCase()));
        return je ? (je.displaycolor = this._rgbaToHex(Qe), this) : (je = new In(ee, this._rgbaToHex(Qe)), this._m.base.push(je), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ee) {
        const Qe = ee => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ee, 1 / 2.2)))),
          je = Qe(ee.r).toString(16).padStart(2, "0").toUpperCase(),
          le = Qe(ee.g).toString(16).padStart(2, "0").toUpperCase(),
          Me = Qe(ee.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ee.a) {
          return `#${je}${le}${Me}${Math.round(Math.min(255,Math.max(0,255*ee.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${je}${le}${Me}`
      }
    }
    class Xn {
      constructor() {
        this._model = new Fn, this._objects = new Map
      }
      withMetaData(ee, Qe, je, le) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new gn(ee, Qe, je, le)), this
      }
      withMaterial(ee) {
        return ee instanceof On && (ee = ee.build()), ee && (this._model.resources = this._model.resources ?? new Bn, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ee)), this
      }
      withMesh(ee) {
        return ee instanceof kn && (ee = ee.build()), this._model.resources = this._model.resources ?? new Bn, this._model.resources.object.push(ee), this
      }
      withComponents(ee) {
        return ee instanceof dn && (ee = ee.build()), this._model.resources = this._model.resources ?? new Bn, this._model.resources.object.push(ee), this
      }
      withBuild(ee, Qe, je) {
        return this._model.build = this._model.build ?? new Hn, this._model.build.item?.push(new sn(ee, Qe, je)), this
      }
      withUnit(ee) {
        return this._model.unit = ee, this
      }
      reset() {
        return this._model = new Fn, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    Xn.KnownMetaSet = new Set(Fn.KnownMeta.map((ee => ee.toLowerCase())));
    class xn {
      withContentType(ee) {
        this._cts || (this._cts = new mn);
        const Qe = this._cts.items;
        return Qe.some((Qe => Qe.ext === ee.ext && Qe.ct === ee.ct)) || Qe.push(ee), this
      }
      withRelationship(ee) {
        this._rs || (this._rs = new cn);
        const Qe = this._rs.items;
        return Qe.some((Qe => Qe.id === ee.id)) || Qe.push(ee), this.withContentType(new pn("rels", rn.Relationships)), this
      }
      withModel(ee) {
        return ee instanceof Xn && (ee = ee.build()), this._m = ee, this.withContentType(new pn("model", rn.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ee = `${An}${wn}`;
        if (!this._rs) {
          const Qe = `/${ee}`;
          this.withRelationship(new vn("rel0", Pn.ThreeDimModel, Qe))
        }
        return new Sn(this._cts, this._rs, this._m)
      }
    }
    class En {
      constructor(ee) {
        this._o = ee
      }
      get options() {
        return this._o
      }
      async serializeAsync(ee) {
        const Qe = await this.ensureZipLibReadyAsync();
        if (!Qe) return;
        const je = Qe.Zip,
          le = Qe.ZipDeflate;
        if (!je || !le) throw new Error("fflate Zip / ZipDeflate not available");
        const Me = function(ee, Qe, je) {
          const Me = new le(Qe, {
            level: 6
          });
          ee.add(Me);
          const ae = function(ee) {
              return {
                push: (Qe, je) => ee.push(Qe, je)
              }
            }(Me),
            Re = new Qn(ae),
            ne = new DR(Re).dec("1.0", "UTF-8");
          new VR(ne).serialize(je), Re.finish()
        };
        for (var ae = arguments.length, Re = new Array(ae > 1 ? ae - 1 : 0), ne = 1; ne < ae; ne++) Re[ne - 1] = arguments[ne];
        const Ye = this.toDocument(...Re);
        if (!Ye) return;
        const re = new je(ee);
        Me(re, Nn, Ye.contentTypes), Me(re, `${Kn}${fn}`, Ye.relationships), Me(re, `${An}${wn}`, Ye.model), re.end()
      }
      toDocument() {
        const ee = (new Xn).withUnit(this._o?.unit ?? an.millimeter);
        if (this.options.metadata)
          for (const Me in this.options.metadata) ee.withMetaData(Me, this.options.metadata[Me]);
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return (new xn).withModel(this.toModel(ee, ...je)).build()
      }
    }
    class Vn {
      static async SerializeToMemoryAsync(ee) {
        const Qe = new Array;
        let je = 0;
        for (var le = arguments.length, Me = new Array(le > 1 ? le - 1 : 0), ae = 1; ae < le; ae++) Me[ae - 1] = arguments[ae];
        if (await ee.serializeAsync((function(ee, le, Me) {
            Qe.push(le), je += le.length
          }), ...Me), !je) return;
        const Re = new Uint8Array(je);
        let ne = 0;
        for (const Ye of Qe) Re.set(Ye, ne), ne += Ye.length;
        return Re
      }
    }
    class un {}
    un.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Zn {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ee, this._to = Qe, this._step = je, this._i = ee
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const ee = this._i;
        return this._i += this._step, ee
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class Dn extends En {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...Dn.DefaultOptions,
          ...ee
        })
      }
      toModel(ee) {
        for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
        je = je.filter((ee => ee instanceof rl.e || ee instanceof Ae.c));
        const Me = new Zn,
          ae = ee,
          Re = new Map,
          ne = this.options.exportInstances ? [] : null;
        for (let Ye = 0; Ye < je.length; Ye++) {
          const ee = je[Ye];
          if (ee instanceof Ae.c) {
            ne?.push(ee);
            continue
          }
          const Qe = ee.name || `mesh${Ye}`,
            le = ee.getWorldMatrix(),
            re = this._handleBabylonTo3mfMatrixTransformToRef(le, hn.Zero()),
            oe = ee.fT;
          if (void 0 === oe) continue;
          const Ke = 1 == oe.length;
          for (let je = 0; je < oe.length; je++) {
            const le = oe[je],
              ne = this._extractSubMesh(ee, le);
            if (ne) {
              const ee = Ke ? `${Qe}` : `${Qe}_${je}`,
                Ye = new kn(Me.next()).withData(ne).withName(ee).build();
              ae.withMesh(Ye), ae.withBuild(Ye.id, re), Re.set(le, Ye)
            }
          }
        }
        if (ne && ne.length) {
          const ee = this._groupBy(ne, (ee => ee.Foe));
          for (const [Qe, je] of Array.from(ee.entries()))
            if (je && je.length)
              for (let ee = 0; ee < je.length; ee++) {
                const le = je[ee].getWorldMatrix(),
                  Me = Qe.fT;
                for (let ee = 0; ee < Me.length; ee++) {
                  const Qe = Me[ee],
                    je = Re.get(Qe);
                  je && ae.withBuild(je.id, this._handleBabylonTo3mfMatrixTransformToRef(le, hn.Zero()))
                }
              }
        }
        return ae.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ee = globalThis;
          return ee.fflate || await Me.Tools.LoadScriptAsync(un.FFLATEUrl), ee.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ee, Qe) {
        const je = ee.xRe();
        if (!je) return;
        const le = ee.getVerticesData(Dn._PositionKind);
        if (!le) return;
        if (0 == Qe.indexStart && Qe.indexCount == je.length) return {
          positions: le,
          indices: je
        };
        const Me = Qe.indexStart,
          ae = new Map,
          Re = [],
          ne = new Uint32Array(Qe.indexCount);
        for (let Ye = 0; Ye < Qe.indexCount; Ye++) {
          const ee = je[Me + Ye];
          let Qe = ae.get(ee);
          if (void 0 === Qe) {
            Qe = ae.size, ae.set(ee, Qe);
            const je = 3 * ee;
            Re.push(le[je], le[je + 1], le[je + 2])
          }
          ne[Ye] = Qe
        }
        return {
          positions: new Float32Array(Re),
          indices: ne
        }
      }
      _groupBy(ee, Qe) {
        const je = new Map;
        for (const le of ee) {
          const ee = Qe(le),
            Me = je.get(ee);
          Me ? Me.push(le) : je.set(ee, [le])
        }
        return je
      }
      _handleBabylonTo3mfMatrixTransformToRef(ee, Qe) {
        const je = ee.multiplyToRef(Dn._R_BJS_TO_3MF, ye.b.Zero()).m;
        return Qe.values = [je[0], je[1], je[2], je[4], je[5], je[6], je[8], je[9], je[10], je[12], je[13], je[14]], Qe
      }
    }
    Dn.DefaultOptions = {
      unit: an.meter,
      exportInstances: !1
    }, Dn._PositionKind = "position", Dn._R_BJS_TO_3MF = ye.b.RotationX(Math.PI / 2).multiply(ye.b.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);